"use client";

import { useState, useMemo } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChartBarIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

export default function LeverageMarginCalculatorPage() {
  const [positionSize, setPositionSize] = useState("");
  const [leverage, setLeverage] = useState("10");
  const [entryPrice, setEntryPrice] = useState("");

  const result = useMemo(() => {
    const size = parseFloat(positionSize) || 0;
    const lev = parseFloat(leverage) || 1;
    const price = parseFloat(entryPrice) || 0;

    if (size <= 0 || lev <= 0) return null;

    const totalValue = price > 0 ? size * price : size;
    const requiredMargin = totalValue / lev;
    const marginPercent = (1 / lev) * 100;

    return {
      totalValue,
      requiredMargin,
      marginPercent,
      leverage: lev,
    };
  }, [positionSize, leverage, entryPrice]);

  const FAQ_ITEMS = [
    {
      q: "How do I calculate leverage?",
      a: "Divide position value by the margin (capital) you post: Leverage = Position Value ÷ Margin. Example (illustrative): $20,000 position with $2,000 margin = 10:1 leverage. Or rearrange: Required Margin = Position Value ÷ Leverage.",
    },
    {
      q: "What is the formula for leverage and margin?",
      a: "Leverage = position size (or position value) ÷ margin. Margin = position size (or position value) ÷ leverage. Margin % = (1 ÷ leverage) × 100. If you trade by quantity, position value = size × entry price first.",
    },
    {
      q: "What is a leverage ratio calculator?",
      a: "A leverage ratio calculator divides position value by margin (or rearranges to required margin = value ÷ leverage). This free tool is that calculator for forex, CFDs, crypto, and stock margin—same identity, different broker rules.",
    },
    {
      q: "What is the difference between leverage ratio and margin?",
      a: "Leverage ratio (e.g. 10:1) describes how large the position is relative to your capital. Margin is the cash you must deposit. They are inverses: higher leverage means a lower margin percentage for the same position.",
    },
    {
      q: "How do I calculate leveraged profit or loss?",
      a: "Dollar P&L follows the full position (price change % × position value). Return on margin = P&L ÷ margin posted. Leverage magnifies percentage returns on your capital—not the chance of being right.",
    },
    {
      q: "How do I back into leverage if I only know margin?",
      a: "Leverage = position value ÷ margin. Example (illustrative): $15,000 position with $3,000 margin → leverage = 5:1. Enter position size (and optional price) above, then adjust leverage until required margin matches what you plan to post.",
    },
    {
      q: "Can I use this as a CFD or forex leverage calculator?",
      a: "Yes for a first-pass estimate: enter notional position value and leverage (or back into the ratio from margin). CFD and forex margin schedules differ by instrument and broker—confirm with your platform.",
    },
    {
      q: "Can I use this as a stock leverage calculator?",
      a: "Yes as a margin-ratio check: treat the stock position’s market value as position value and divide by the cash (margin) you post. Regulated stock margin rates, maintenance margin, and “Reg T”-style rules vary by broker and country—this tool does not replace those account rules.",
    },
    {
      q: "Is this leverage calculator free?",
      a: "Yes. It runs in your browser with no signup or payment. Pair it with our position size and risk tools when sizing trades.",
    },
    {
      q: "What leverage should beginners use?",
      a: "Prefer low leverage (or none) until you size trades from risk limits rather than maximum buying power. Broker “up to” leverage is a product ceiling, not a recommendation.",
    },
  ];

  return (
    <DashboardLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_ITEMS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="size-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
            <ChartBarIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Leverage Calculator: Forex, Crypto &amp; Stock Margin
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Free leverage calculator—required margin and leverage ratio for forex, CFDs, crypto,
              and stocks. No signup.
            </p>
          </div>
        </div>

        <p className="mb-8 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          <strong>How to calculate leverage:</strong> leverage = position size ÷ margin; margin =
          position size ÷ leverage. Use this free <strong>leverage calculator</strong> for forex,
          crypto, CFD, and stock margin ratios—also useful if you searched for a{" "}
          <em>leverage rechner</em> or <em>hefboom berekenen</em>. Guides:{" "}
          <Link
            href="/blog/how-to-calculate-leverage-in-trading"
            className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
          >
            how to calculate leverage in trading
          </Link>{" "}
          and{" "}
          <Link
            href="/blog/leverage-ratio-stocks-forex-crypto"
            className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
          >
            stock vs forex vs crypto leverage ratio
          </Link>
          .
        </p>

        <ToolGuideLinks toolPath="leverage-margin-calculator" linkClassName="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700" />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="position">Position Size</Label>
              <Input
                id="position"
                type="number"
                min="0"
                step="0.01"
                placeholder="10000"
                value={positionSize}
                onChange={(e) => setPositionSize(e.target.value)}
                className="rounded-xl h-11"
              />
              <p className="text-xs text-slate-500">Units or base currency</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="leverage">Leverage</Label>
              <Input
                id="leverage"
                type="number"
                min="1"
                step="1"
                placeholder="10"
                value={leverage}
                onChange={(e) => setLeverage(e.target.value)}
                className="rounded-xl h-11"
              />
              <p className="text-xs text-slate-500">e.g., 10 for 10:1</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Entry Price (optional)</Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="50000"
                value={entryPrice}
                onChange={(e) => setEntryPrice(e.target.value)}
                className="rounded-xl h-11"
              />
              <p className="text-xs text-slate-500">Price per unit</p>
            </div>
          </div>

          {result && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-4">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Required Margin</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  ${result.requiredMargin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {result.marginPercent.toFixed(2)}% of position value
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Total Position Value</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">
                    ${result.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Leverage Ratio</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">
                    {result.leverage}:1
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* How It Works Section */}
        <div className="mt-12 prose prose-slate dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold mb-4">How to Calculate Leverage</h2>
          <p className="text-slate-600 dark:text-slate-300">
            To <strong>calculate leverage</strong>, divide position size (or position value) by the
            margin you post. Rearrange the same identity for required margin: margin = position size ÷
            leverage. This free <strong>leverage calculator</strong> applies that formula for forex,
            crypto, CFD, and stock margin checks—broker maximums still apply.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Leverage and Margin Formulas</h3>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4 space-y-2 not-prose">
            <div>Leverage = Position Size ÷ Margin</div>
            <div>Margin = Position Size ÷ Leverage</div>
            <div>Margin % = (1 ÷ Leverage) × 100</div>
            <div>(When price is known: use Position Value = Size × Entry Price in place of Size.)</div>
          </div>

          <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Worked example (illustrative inputs only)</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li>
                <strong>Position size / value:</strong> $20,000
              </li>
              <li>
                <strong>Margin posted:</strong> $2,000
              </li>
            </ul>
            <div className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <p>
                Leverage = $20,000 ÷ $2,000 = <strong>10:1</strong>
              </p>
              <p>
                Or: margin = $20,000 ÷ 10 = <strong>$2,000</strong> (margin % = 10%)
              </p>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Example only—not market data or a recommendation. Enter your own size and leverage above
              to see required margin.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Leverage-to-Margin % Table</h3>
          <p className="text-slate-600 dark:text-slate-300 mb-3">
            Margin percentage is the inverse of leverage. These are illustrative ratios only—broker
            product rules still apply.
          </p>
          <div className="overflow-x-auto not-prose my-4">
            <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="text-left px-3 py-2 font-semibold">Leverage</th>
                  <th className="text-left px-3 py-2 font-semibold">Margin %</th>
                  <th className="text-left px-3 py-2 font-semibold">Example: $10,000 position</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                <tr className="border-t border-slate-200 dark:border-slate-700">
                  <td className="px-3 py-2">1:2</td>
                  <td className="px-3 py-2">50%</td>
                  <td className="px-3 py-2">$5,000 margin</td>
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/30">
                  <td className="px-3 py-2">1:10</td>
                  <td className="px-3 py-2">10%</td>
                  <td className="px-3 py-2">$1,000 margin</td>
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-700">
                  <td className="px-3 py-2">1:30</td>
                  <td className="px-3 py-2">≈ 3.33%</td>
                  <td className="px-3 py-2">≈ $333 margin</td>
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/30">
                  <td className="px-3 py-2">1:50</td>
                  <td className="px-3 py-2">2%</td>
                  <td className="px-3 py-2">$200 margin</td>
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-700">
                  <td className="px-3 py-2">1:100</td>
                  <td className="px-3 py-2">1%</td>
                  <td className="px-3 py-2">$100 margin</td>
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/30">
                  <td className="px-3 py-2">1:500</td>
                  <td className="px-3 py-2">0.2%</td>
                  <td className="px-3 py-2">$20 margin</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            Higher leverage means less cash posted up front and a shorter distance to a margin call
            when price moves against you. Prefer lower leverage until risk limits—not maximum buying
            power—drive position size.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Leverage Ratio vs Margin</h3>
          <p className="text-slate-600 dark:text-slate-300">
            <strong>Leverage ratio</strong> (for example 10:1) answers: how large is the position relative to
            my capital? <strong>Margin</strong> answers: how much cash must I deposit? They are inverses of
            each other for a given position:
          </p>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4 space-y-2 not-prose">
            <div>Leverage = Position Value / Margin</div>
            <div>Required Margin = Position Value / Leverage</div>
            <div>Margin % = (1 / Leverage) × 100</div>
            <div>Position Value = Position Size × Entry Price</div>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Enter position size and leverage above to see required margin. Optional entry price converts
            units × price into position value when you trade by quantity rather than notional currency.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Worked Example: Calculate Leverage from Margin (illustrative)</h3>
          <div className="bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Example: Known position value and posted margin</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li><strong>Position value:</strong> $12,000</li>
              <li><strong>Margin posted:</strong> $1,500</li>
            </ul>
            <div className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <p>Leverage = $12,000 / $1,500 = <strong>8:1</strong></p>
              <p>Margin % = (1 / 8) × 100 = <strong>12.5%</strong></p>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Illustrative only. Use the same division whenever you already know cash posted and notional size.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Worked Example: Crypto (illustrative)</h3>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Example: 1 unit at $50,000 with 10:1 leverage</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li><strong>Position size:</strong> 1 unit</li>
              <li><strong>Entry price:</strong> $50,000</li>
              <li><strong>Leverage:</strong> 10:1</li>
            </ul>
            <div className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <p>Position value = 1 × $50,000 = $50,000</p>
              <p>Required margin = $50,000 / 10 = <strong>$5,000</strong></p>
              <p>Margin % = 10%</p>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Illustrative only. A 3% move on the position is about $1,500 of P&amp;L—roughly 30% of the
              $5,000 margin—before fees and funding.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Worked Example: Forex (illustrative)</h3>
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Example: EUR/USD 1 standard lot at 50:1</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li><strong>Position size:</strong> 100,000 EUR</li>
              <li><strong>Entry price:</strong> 1.1000 USD</li>
              <li><strong>Leverage:</strong> 50:1</li>
            </ul>
            <div className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <p>Position value = 100,000 × 1.10 = $110,000</p>
              <p>Required margin = $110,000 / 50 = <strong>$2,200</strong></p>
              <p>Margin % = 2%</p>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Illustrative only. Higher forex leverage reduces cash up front and shortens the distance to
              a margin call when price moves against you.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Worked Example: CFD Leverage Ratio (illustrative)</h3>
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Example: Index CFD notional $8,000 at 20:1</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li><strong>Notional CFD position:</strong> $8,000</li>
              <li><strong>Allowed leverage:</strong> 20:1</li>
            </ul>
            <div className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <p>Required margin = $8,000 / 20 = <strong>$400</strong></p>
              <p>Or: leverage ratio = $8,000 / $400 = <strong>20:1</strong></p>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              CFD leverage ratio calculators use the same margin formula; asset class and jurisdiction set
              the maximum ratio your broker allows.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Leverage Profit Calculator (Illustrative)</h3>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4 space-y-2">
            <div>P&amp;L = Position Value × Price Change %</div>
            <div>Return on Margin = P&amp;L / Required Margin</div>
          </div>
          <div className="bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 rounded-lg p-4 my-4">
            <p className="font-semibold mb-2">Example: 10:1 leverage, 2% favorable move</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li><strong>Position value:</strong> $10,000</li>
              <li><strong>Margin at 10:1:</strong> $1,000</li>
              <li><strong>Price move:</strong> +2%</li>
            </ul>
            <div className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <p>P&amp;L = $10,000 × 2% = <strong>$200</strong></p>
              <p>Return on margin = $200 / $1,000 = <strong>20%</strong></p>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Illustrative only. A 2% adverse move would lose $200 (−20% on margin). Leverage does not change the dollar P&amp;L on the position—it changes how large that P&amp;L is relative to your capital.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Portfolio, CFD, and Options-Style Exposure</h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-300">
            <li><strong>Portfolio leverage:</strong> Total market exposure ÷ equity. Example: $40,000 exposure on $10,000 equity ≈ 4:1. Use the calculator with position value = exposure and leverage = exposure / equity (or enter leverage and read required margin as equity needed).</li>
            <li><strong>CFD leverage ratio:</strong> Same margin formula—notional CFD position ÷ posted margin. Asset class and broker rules set the maximum ratio.</li>
            <li><strong>Options leverage:</strong> Often thought of as notional controlled ÷ premium paid, but true risk depends on delta and time decay. This tool is a rough notional check, not a substitute for options Greeks.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-3">Understanding Leverage (Hebelwirkung / Hefboom)</h3>
          <p className="text-slate-600 dark:text-slate-300">
            Leverage (German: Hebelwirkung / Hebel; Dutch: hefboom) amplifies both gains and losses. The math is the same in any currency: convert position value to your account currency, then divide by leverage for required margin. We keep explanations in English rather than machine-translated pages so the formulas stay clear.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Forex vs CFD vs Crypto vs Stocks</h3>
          <p className="text-slate-600 dark:text-slate-300 mb-4">
            The ratio math (position value ÷ margin) is shared. Product rules are not. Use this calculator for a
            first-pass number, then confirm margin schedules with your broker:
          </p>
          <ul className="space-y-2 text-slate-600 dark:text-slate-300">
            <li>
              <strong>Forex:</strong> Often quoted as max leverage or margin %. Lot size × price gives notional;
              divide by leverage for required margin. Retail caps differ sharply by jurisdiction.
            </li>
            <li>
              <strong>CFDs:</strong> Same margin formula on notional CFD exposure. Maximum ratios usually vary by
              asset class (indices, commodities, shares) and account type.
            </li>
            <li>
              <strong>Crypto:</strong> Perpetuals and margin products may use isolated or cross margin, funding,
              and liquidation engines that go beyond a simple initial-margin ratio—treat the output as an estimate.
            </li>
            <li>
              <strong>Stocks (margin / stock leverage calculator):</strong> Enter share position market value and
              the cash you post. Stock margin is typically lower than retail FX and follows broker + regulator
              maintenance rules—not an open-ended “max leverage” marketing number.
            </li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-3">Worked Example: Stock Margin (illustrative)</h3>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Example: 100 shares at $80 with 2:1 effective leverage</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li><strong>Position size:</strong> 100 shares</li>
              <li><strong>Entry price:</strong> $80</li>
              <li><strong>Leverage:</strong> 2:1</li>
            </ul>
            <div className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <p>Position value = 100 × $80 = $8,000</p>
              <p>Required margin = $8,000 / 2 = <strong>$4,000</strong></p>
              <p>Margin % = 50%</p>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Illustrative only. Real stock margin accounts may require different initial and maintenance rates;
              this is a ratio check, not account advice.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Leverage Varies by Market and Jurisdiction</h3>
          <p className="text-slate-600 dark:text-slate-300 mb-4">
            Available leverage depends on your market, jurisdiction, broker, and account type. Futures and other
            products add their own margin tables. Always check your broker&apos;s offerings and local regulations
            before trading.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Risk Warning</h3>
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg p-4 my-4">
            <p className="font-semibold text-amber-900 dark:text-amber-200 mb-2">⚠️ Important Risk Considerations</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-sm">
              <li>Higher leverage = Higher risk of liquidation</li>
              <li>You can lose more than your initial margin in volatile markets</li>
              <li>Leverage does not increase the probability of profit—only the magnitude</li>
              <li>Always use stop losses when trading with leverage</li>
              <li>Start with lower leverage (2:1 to 5:1) until you understand the risks</li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 space-y-6">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group bg-slate-50 dark:bg-slate-900/40 rounded-lg p-4 border border-slate-200 dark:border-slate-700"
              >
                <summary className="font-semibold cursor-pointer text-slate-900 dark:text-white">
                  {item.q}
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-12 border-t border-slate-200 dark:border-slate-700 pt-8">
          <h2 className="text-xl font-bold mb-4">Related Tools &amp; Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/position-size-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Position Size Calculator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calculate optimal position size based on risk tolerance
              </p>
            </Link>
            <Link
              href="/risk-reward-ratio-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Risk/Reward Ratio Calculator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calculate risk/reward ratio for trades
              </p>
            </Link>
            <Link
              href="/forex-position-size-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Forex Position Size Calculator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calculate lot size for forex trading
              </p>
            </Link>
            <Link
              href="/risk-per-trade-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Risk Per Trade Calculator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calculate how much to risk per trade
              </p>
            </Link>
            <Link
              href="/blog/how-to-calculate-leverage-in-trading"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Guide: How to Calculate Leverage</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Formulas, margin examples, CFD and portfolio leverage explained
              </p>
            </Link>
            <Link
              href="/blog/leverage-ratio-stocks-forex-crypto"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: Stock vs Forex vs Crypto Leverage
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Leverage ratio, margin, and position size compared across markets
              </p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
