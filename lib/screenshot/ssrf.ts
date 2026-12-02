import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "metadata.google.internal",
  "metadata.google",
  "kubernetes.default",
  "kubernetes.default.svc",
]);

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".").map((p) => Number(p));
  if (parts.length !== 4) return null;
  if (parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) return null;
  return (((parts[0]! << 24) | (parts[1]! << 16) | (parts[2]! << 8) | parts[3]!) >>>
    0) as number;
}

function inCidr(ipInt: number, base: string, prefix: number): boolean {
  const baseInt = ipv4ToInt(base);
  if (baseInt === null) return false;
  if (prefix <= 0) return true;
  if (prefix >= 32) return ipInt === baseInt;
  const mask = (0xffffffff << (32 - prefix)) >>> 0;
  return (ipInt & mask) === (baseInt & mask);
}

/** Private, loopback, link-local, CGNAT, cloud metadata, and other non-public IPv4. */
export function isBlockedIpv4(ip: string): boolean {
  const n = ipv4ToInt(ip);
  if (n === null) return true;

  const ranges: Array<[string, number]> = [
    ["0.0.0.0", 8],
    ["10.0.0.0", 8],
    ["100.64.0.0", 10], // CGNAT
    ["127.0.0.0", 8],
    ["169.254.0.0", 16], // link-local + cloud metadata
    ["172.16.0.0", 12],
    ["192.0.0.0", 24],
    ["192.0.2.0", 24],
    ["192.168.0.0", 16],
    ["198.18.0.0", 15],
    ["198.51.100.0", 24],
    ["203.0.113.0", 24],
    ["224.0.0.0", 4],
    ["240.0.0.0", 4],
  ];

  return ranges.some(([base, prefix]) => inCidr(n, base, prefix));
}

function expandIpv6(ip: string): number[] | null {
  const lower = ip.toLowerCase().trim();
  if (lower.includes(".")) {
    // IPv4-mapped handled separately
    return null;
  }
  const halves = lower.split("::");
  if (halves.length > 2) return null;

  let head = halves[0] ? halves[0].split(":").filter(Boolean) : [];
  let tail = halves.length === 2 && halves[1] ? halves[1].split(":").filter(Boolean) : [];

  if (halves.length === 1) {
    head = lower.split(":");
    tail = [];
  }

  const missing = 8 - (head.length + tail.length);
  if (missing < 0) return null;
  if (halves.length === 2 && missing === 0 && head.length + tail.length !== 8) {
    // "::" with no gap is only valid for all-zeros forms already covered
  }

  const parts = [
    ...head,
    ...Array(halves.length === 2 ? missing : 0).fill("0"),
    ...tail,
  ];
  if (parts.length !== 8) return null;

  const nums: number[] = [];
  for (const part of parts) {
    if (!/^[0-9a-f]{1,4}$/.test(part)) return null;
    nums.push(parseInt(part, 16));
  }
  return nums;
}

function ipv6InPrefix(addr: number[], prefixAddr: number[], prefixBits: number): boolean {
  let bits = prefixBits;
  for (let i = 0; i < 8 && bits > 0; i++) {
    const take = Math.min(16, bits);
    const mask = take === 16 ? 0xffff : (0xffff << (16 - take)) & 0xffff;
    if ((addr[i]! & mask) !== (prefixAddr[i]! & mask)) return false;
    bits -= take;
  }
  return true;
}

/** Private, loopback, link-local, ULA, multicast, and documentation IPv6. */
export function isBlockedIpv6(ip: string): boolean {
  const lower = ip.toLowerCase().trim();

  // IPv4-mapped IPv6 (::ffff:x.x.x.x)
  const v4mapped = lower.match(/^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/);
  if (v4mapped) return isBlockedIpv4(v4mapped[1]!);

  const v4mappedHex = lower.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (v4mappedHex) {
    const hi = parseInt(v4mappedHex[1]!, 16);
    const lo = parseInt(v4mappedHex[2]!, 16);
    const v4 = `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
    return isBlockedIpv4(v4);
  }

  const addr = expandIpv6(lower);
  if (!addr) return true;

  const prefixes: Array<[string, number]> = [
    ["::1", 128],
    ["::", 128],
    ["fc00::", 7], // ULA
    ["fe80::", 10], // link-local
    ["ff00::", 8], // multicast
    ["2001:db8::", 32], // documentation
    ["100::", 64], // discard-only
  ];

  for (const [prefix, bits] of prefixes) {
    const p = expandIpv6(prefix);
    if (p && ipv6InPrefix(addr, p, bits)) return true;
  }

  return false;
}

export function isBlockedIp(ip: string): boolean {
  const version = isIP(ip);
  if (version === 4) return isBlockedIpv4(ip);
  if (version === 6) return isBlockedIpv6(ip);
  return true;
}

export class SsrfError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SsrfError";
  }
}

/**
 * Validate URL scheme/host and resolve DNS; reject private / metadata targets.
 */
export async function assertUrlSafe(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new SsrfError("Invalid URL");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new SsrfError("Only http and https URLs are allowed");
  }

  const hostname = parsed.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (!hostname) {
    throw new SsrfError("URL hostname is required");
  }

  if (BLOCKED_HOSTNAMES.has(hostname) || hostname.endsWith(".localhost")) {
    throw new SsrfError("URL host is not allowed");
  }

  const literalVersion = isIP(hostname);
  if (literalVersion) {
    if (isBlockedIp(hostname)) {
      throw new SsrfError("URL resolves to a blocked address");
    }
    return parsed;
  }

  let addresses: Array<{ address: string; family: number }>;
  try {
    addresses = await lookup(hostname, { all: true, verbatim: true });
  } catch {
    throw new SsrfError("Failed to resolve hostname");
  }

  if (!addresses.length) {
    throw new SsrfError("Failed to resolve hostname");
  }

  for (const { address } of addresses) {
    if (isBlockedIp(address)) {
      throw new SsrfError("URL resolves to a blocked address");
    }
  }

  return parsed;
}
