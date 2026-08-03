"use client";

import { useState } from "react";
import CountUp from "./CountUp";

const TAX_RATE = 0.2;

const calculateTax = (profitValue: number) =>
  profitValue > 0 ? profitValue * TAX_RATE : 0;
const calculateEffectiveGain = (profitValue: number) =>
  profitValue - calculateTax(profitValue);

const Calculator = () => {
  const [amount, setAmount] = useState("10000");
  const [profitPercent, setProfitPercent] = useState("12.5");
  const [effectiveGain, setEffectiveGain] = useState("1000");
  const [stockPrice, setStockPrice] = useState("100");

  const amt = parseFloat(amount) || 0;
  const pct = parseFloat(profitPercent) || 0;
  const stk = parseFloat(stockPrice) || 0;

  const futureAmount = amt + amt * (pct / 100);
  const profit = futureAmount - amt;
  const tax = calculateTax(profit);
  const futureStockPrice = (stk * pct) / 100 + stk;
  const qty = stk > 0 ? Math.floor(amt / stk) : 0;
  const effectiveGainValue = parseFloat(effectiveGain) || 0;

  const percentTone =
    pct > 0 ? "text-green-600" : pct < 0 ? "text-red-600" : "text-slate-700";
  const gainTone =
    effectiveGainValue > 0
      ? "text-green-600"
      : effectiveGainValue < 0
        ? "text-red-600"
        : "text-slate-700";
  const profitTone =
    profit > 0
      ? "text-green-600"
      : profit < 0
        ? "text-red-600"
        : "text-slate-700";

  const handleAmountChange = (e: any) => {
    const newAmount = e.target.value;
    setAmount(newAmount);

    const newAmt = parseFloat(newAmount) || 0;
    const newProfit = newAmt * (pct / 100);
    setEffectiveGain(calculateEffectiveGain(newProfit).toFixed(2));
  };

  const handleProfitPercentChange = (e: any) => {
    const newPercent = e.target.value;
    setProfitPercent(newPercent);

    const newPct = parseFloat(newPercent) || 0;
    const newProfit = amt * (newPct / 100);
    setEffectiveGain(calculateEffectiveGain(newProfit).toFixed(2));
  };

  const handleEffectiveGainChange = (e: any) => {
    const newGain = e.target.value;
    setEffectiveGain(newGain);

    const gainValue = parseFloat(newGain) || 0;
    const newProfit = gainValue > 0 ? gainValue / (1 - TAX_RATE) : gainValue;
    const newPct = amt !== 0 ? (newProfit / amt) * 100 : 0;
    setProfitPercent(newPct.toFixed(2));
  };

  const handleStockPriceChange = (e: any) => {
    const newStockPrice = e.target.value;
    setStockPrice(newStockPrice);
  };

  return (
    <div className="flex items-center justify-center">
      <main className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 p-5 md:p-7">
        <div className="mb-4 text-xs tracking-[0.18em] text-slate-600">
          PROFIT CALCULATOR
        </div>

        <h1 className="mb-9 text-4xl font-semibold leading-tight text-slate-800">
          Net Return
        </h1>

        <div className="flex flex-col gap-8 xl:flex-row xl:gap-10">
          <div className="flex flex-col gap-6 flex-1">
            <label className="flex flex-col gap-2">
              <span className="text-xl tracking-[0.16em] text-slate-600">INVESTMENT AMOUNT</span>
              <span className="text-s text-slate-500">Total amount invested</span>
              <input
                type="number"
                value={amount}
                onChange={handleAmountChange}
                className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-3 text-lg text-slate-800 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className={`text-s tracking-[0.16em] ${gainTone}`}>
                {effectiveGainValue > 0
                  ? "EFFECTIVE GAIN REQUIRED"
                  : effectiveGainValue < 0
                  ? "EFFECTIVE LOSS REQUIRED"
                  : "EFFECTIVE CHANGE REQUIRED"}
              </span>
              <span className="text-s text-slate-500">Target gain after tax</span>
              <input
                type="number"
                value={effectiveGain}
                onChange={handleEffectiveGainChange}
                className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-3 text-lg text-slate-800 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xl tracking-[0.16em] text-slate-600">
                CURRENT STOCK PRICE
              </span>
              <span className="text-s text-slate-500">One stock market price</span>
              <input
                type="number"
                min={0}
                value={stockPrice}
                onChange={handleStockPriceChange}
                className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-3 text-lg text-slate-800 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className={`text-xl tracking-[0.16em] ${percentTone}`}>
                {pct > 0 ? "PROFIT % (BEFORE TAX)" : pct < 0 ? "LOSS % (BEFORE TAX)" : "CHANGE % (BEFORE TAX)"}
              </span>
              <span className="text-s text-slate-500">Expected pre-tax percentage</span>
              <input
                type="number"
                value={profitPercent}
                onChange={handleProfitPercentChange}
                className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-3 text-lg text-slate-800 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </label>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            <div className="flex flex-col justify-center gap-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm ">
              <span className="text-xl tracking-[0.16em] text-slate-600">FUTURE AMOUNT</span>
              <span className="text-2xl font-semibold text-slate-800">
                ₹
                <CountUp
                  from={0}
                  to={Number(futureAmount.toFixed(2))}
                  separator=","
                  direction="up"
                  duration={0.1}
                  className="count-up-text"
                  delay={0}
                />
              </span>
            </div>

            <div className="flex flex-col justify-center gap-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm ">
              <span className={`text-s tracking-[0.16em] ${gainTone}`}>
                {effectiveGainValue > 0
                  ? "EFFECTIVE GAIN"
                  : effectiveGainValue < 0
                    ? "EFFECTIVE LOSS"
                    : "EFFECTIVE CHANGE"}
              </span>
              <span className={`text-2xl font-semibold ${gainTone}`}>
                ₹
                <CountUp
                  from={0}
                  to={Number(effectiveGain)}
                  separator=","
                  direction="up"
                  duration={0.1}
                  className="count-up-text"
                  delay={0}
                />
              </span>
            </div>

            <div className="flex flex-col justify-center gap-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm ">
              <span className="text-xl tracking-[0.16em] text-slate-600">TAX</span>
              <span className="text-2xl font-semibold text-slate-800">
                ₹
                <CountUp
                  from={0}
                  to={tax > 0 ? Number(tax.toFixed(2)) : 0}
                  separator=","
                  direction="up"
                  duration={0.1}
                  className="count-up-text"
                  delay={0}
                />
              </span>
            </div>

            <div className="flex flex-col justify-center gap-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm ">
              <span className={`text-s tracking-[0.16em] ${profitTone}`}>
                {profit > 0 ? "PROFIT" : profit < 0 ? "LOSS" : "BREAK EVEN"}
              </span>
              <span className={`text-2xl font-semibold ${profitTone}`}>
                ₹
                <CountUp
                  from={0}
                  to={Number(profit.toFixed(2))}
                  separator=","
                  direction="up"
                  duration={0.1}
                  className="count-up-text"
                  delay={0}
                />
              </span>
            </div>

            <div className="flex flex-col justify-center gap-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm ">
              <span className="text-xl tracking-[0.16em] text-slate-600">
                FUTURE STOCK PRICE
              </span>
              <span className="text-2xl font-semibold text-slate-800">
                ₹
                <CountUp
                  from={0}
                  to={Number(futureStockPrice.toFixed(2))}
                  separator=","
                  direction="up"
                  duration={0.1}
                  className="count-up-text"
                  delay={0}
                />
              </span>
            </div>

            <div className="flex flex-col justify-center gap-2 rounded-lg border border-slate-200 bg-white p-6 shadow-sm ">
              <span className="text-xl tracking-[0.16em] text-slate-600">NO OF STOCKS</span>
              
              <span className="text-2xl font-semibold text-slate-800">
                <CountUp
                  from={0}
                  to={qty}
                  separator=","
                  direction="up"
                  duration={0.1}
                  className="count-up-text"
                  delay={0}
                />
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Calculator;
