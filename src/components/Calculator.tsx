"use client";

import { useState } from "react";

const Calculator = () => {
  const TAX_RATE = 0.2;
  const [amount, setAmount] = useState("10000");
  const [profitPercent, setProfitPercent] = useState("12.5");
  const [effectiveGain, setEffectiveGain] = useState("1000");
  const [driver, setDriver] = useState("profit"); // "profit" | "gain"

  const amt = parseFloat(amount) || 0;
  const pct = parseFloat(profitPercent) || 0;
  const gain = parseFloat(effectiveGain) || 0;

  let futureAmount = 0;
  let profit = 0;
  let tax = 0;
  let displayPercent = pct;
  let displayGain = gain;

  if (driver === "profit") {
    futureAmount = amt + amt * (pct / 100);
    profit = futureAmount - amt;
    tax = profit * TAX_RATE;
    displayGain = profit - tax;
  } else {
    profit = gain / (1 - TAX_RATE);
    futureAmount = amt + profit;
    tax = profit * TAX_RATE;
    displayPercent = amt !== 0 ? (profit / amt) * 100 : 0;
  }

  const handleAmountChange = (e:any) => {
    setAmount(e.target.value);
  };

  const handleProfitPercentChange = (e:any) => {
    setProfitPercent(e.target.value);
    setDriver("profit");
  };

  const handleEffectiveGainChange = (e:any) => {
    setEffectiveGain(e.target.value);
    setDriver("gain");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <main className="w-full max-w-lg">
        <div className="text-xs tracking-widest mb-4">PROFIT CALCULATOR</div>

        <h1 className="text-4xl font-semibold leading-tight mb-9">
          Net Return
        </h1>

        <div className="flex flex-col gap-6">
          <label className="flex flex-col gap-2">
            <span className="text-xs tracking-widest">AMOUNT</span>
            <input
              type="number"
              value={amount}
              onChange={handleAmountChange}
              className="border rounded-lg p-3 text-lg outline-none"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-xs tracking-widest">EFFECTIVE GAIN</span>
            <input
              type="number"
              value={driver === "gain" ? effectiveGain : displayGain.toFixed(2)}
              onChange={handleEffectiveGainChange}
              className="border rounded-lg p-3 text-lg outline-none"
            />
          </label>
          
          <label className="flex flex-col gap-2">
            <span className="text-xs tracking-widest">PROFIT %</span>
            <input
              type="number"
              value={
                driver === "profit" ? profitPercent : displayPercent.toFixed(2)
              }
              onChange={handleProfitPercentChange}
              className="border rounded-lg p-3 text-lg outline-none"
            />
          </label>

        </div>

        <div className="h-px w-full border-t border-dashed my-9" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border rounded-lg p-6 flex flex-col gap-2">
            <span className="text-xs tracking-widest">FUTURE AMOUNT</span>
            <span className="text-2xl font-semibold">
              {futureAmount.toFixed(2)}
            </span>
          </div>

          <div className="border rounded-lg p-6 flex flex-col gap-2">
            <span className="text-xs tracking-widest">PROFIT</span>
            <span className="text-2xl font-semibold">{profit.toFixed(2)}</span>
          </div>

          <div className="border rounded-lg p-6 flex flex-col gap-2">
            <span className="text-xs tracking-widest">TAX</span>
            <span className="text-2xl font-semibold">{tax.toFixed(2)}</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Calculator;
