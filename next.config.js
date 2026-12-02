// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
  // Chromium's bin/ assets are non-JS; NFT won't include them unless listed.
  outputFileTracingIncludes: {
    "/api/screenshot": ["./node_modules/@sparticuz/chromium/bin/**"],
  },
};

module.exports = nextConfig;
