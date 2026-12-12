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
    pct > 0 ? "text-green-600" : pct < 0 ? "text-red-600" : "text-gray-700";
  const gainTone =
    effectiveGainValue > 0
      ? "text-green-600"
      : effectiveGainValue < 0
        ? "text-red-600"
        : "text-gray-700";
  const profitTone =
    profit > 0
      ? "text-green-600"
      : profit < 0
        ? "text-red-600"
        : "text-gray-700";

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newAmount = e.target.value;
    setAmount(newAmount);

    const newAmt = parseFloat(newAmount) || 0;
    const newProfit = newAmt * (pct / 100);
    setEffectiveGain(calculateEffectiveGain(newProfit).toFixed(2));
  };

  const handleProfitPercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPercent = e.target.value;
    setProfitPercent(newPercent);

    const newPct = parseFloat(newPercent) || 0;
    const newProfit = amt * (newPct / 100);
    setEffectiveGain(calculateEffectiveGain(newProfit).toFixed(2));
  };

  const handleEffectiveGainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newGain = e.target.value;
    setEffectiveGain(newGain);

    const gainValue = parseFloat(newGain) || 0;
    const newProfit = gainValue > 0 ? gainValue / (1 - TAX_RATE) : gainValue;
    const newPct = amt !== 0 ? (newProfit / amt) * 100 : 0;
    setProfitPercent(newPct.toFixed(2));
  };

  const handleStockPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStockPrice = e.target.value;
    setStockPrice(newStockPrice);
  };

  return (
    <div className="flex items-center justify-center">
      <main className="w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 md:p-8">
        <div className="mb-2 text-xs font-medium tracking-[0.18em] text-gray-500">
          PROFIT CALCULATOR
        </div>

        <h1 className="mb-6 text-2xl font-semibold leading-tight text-gray-900 sm:mb-8 sm:text-3xl">
          Net Return
        </h1>

        <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
          <div className="flex flex-1 flex-col gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium tracking-[0.16em] text-gray-600">INVESTMENT AMOUNT</span>
              <span className="text-sm text-gray-500">Total amount invested</span>
              <input
                type="number"
                value={amount}
                onChange={handleAmountChange}
                className="min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-lg text-gray-900 tabular-nums outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className={`text-xs font-medium tracking-[0.16em] ${gainTone}`}>
                {effectiveGainValue > 0
                  ? "EFFECTIVE GAIN REQUIRED"
                  : effectiveGainValue < 0
                  ? "EFFECTIVE LOSS REQUIRED"
                  : "EFFECTIVE CHANGE REQUIRED"}
              </span>
              <span className="text-sm text-gray-500">Target gain after tax</span>
              <input
                type="number"
                value={effectiveGain}
                onChange={handleEffectiveGainChange}
                className="min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-lg text-gray-900 tabular-nums outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium tracking-[0.16em] text-gray-600">
                CURRENT STOCK PRICE
              </span>
              <span className="text-sm text-gray-500">One stock market price</span>
              <input
                type="number"
                min={0}
                value={stockPrice}
                onChange={handleStockPriceChange}
                className="min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-lg text-gray-900 tabular-nums outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className={`text-xs font-medium tracking-[0.16em] ${percentTone}`}>
                {pct > 0 ? "PROFIT % (BEFORE TAX)" : pct < 0 ? "LOSS % (BEFORE TAX)" : "CHANGE % (BEFORE TAX)"}
              </span>
              <span className="text-sm text-gray-500">Expected pre-tax percentage</span>
              <input
                type="number"
                value={profitPercent}
                onChange={handleProfitPercentChange}
                className="min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-lg text-gray-900 tabular-nums outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
          </div>

          <div className="grid flex-1 grid-cols-1 content-start gap-3 min-[420px]:grid-cols-2 sm:gap-4 2xl:grid-cols-3">
            <div className="flex min-w-0 flex-col justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <span className="text-xs font-medium tracking-[0.16em] text-gray-600">FUTURE AMOUNT</span>
              <span className="text-xl font-semibold wrap-break-word tabular-nums text-gray-900 sm:text-2xl">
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

            <div className="flex min-w-0 flex-col justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <span className={`text-xs font-medium tracking-[0.16em] ${gainTone}`}>
                {effectiveGainValue > 0
                  ? "EFFECTIVE GAIN"
                  : effectiveGainValue < 0
                    ? "EFFECTIVE LOSS"
                    : "EFFECTIVE CHANGE"}
              </span>
              <span className={`text-xl font-semibold wrap-break-word tabular-nums sm:text-2xl ${gainTone}`}>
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

            <div className="flex min-w-0 flex-col justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <span className="text-xs font-medium tracking-[0.16em] text-gray-600">TAX</span>
              <span className="text-xl font-semibold wrap-break-word tabular-nums text-gray-900 sm:text-2xl">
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

            <div className="flex min-w-0 flex-col justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <span className={`text-xs font-medium tracking-[0.16em] ${profitTone}`}>
                {profit > 0 ? "PROFIT" : profit < 0 ? "LOSS" : "BREAK EVEN"}
              </span>
              <span className={`text-xl font-semibold wrap-break-word tabular-nums sm:text-2xl ${profitTone}`}>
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

            <div className="flex min-w-0 flex-col justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <span className="text-xs font-medium tracking-[0.16em] text-gray-600">
                FUTURE STOCK PRICE
              </span>
              <span className="text-xl font-semibold wrap-break-word tabular-nums text-gray-900 sm:text-2xl">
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

            <div className="flex min-w-0 flex-col justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <span className="text-xs font-medium tracking-[0.16em] text-gray-600">NO OF STOCKS</span>
              
              <span className="text-xl font-semibold wrap-break-word tabular-nums text-gray-900 sm:text-2xl">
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
