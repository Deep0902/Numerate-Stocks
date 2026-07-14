"use client";

import { useState } from "react";
import CountUp from "./CountUp";

const TAX_RATE = 0.2;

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
  const tax = profit * TAX_RATE;
  const futureStockPrice = (stk * pct) / 100 + stk;
  const qty = stk > 0 ? Math.ceil(amt / stk) : 0;

  const handleAmountChange = (e: any) => {
    const newAmount = e.target.value;
    setAmount(newAmount);

    const newAmt = parseFloat(newAmount) || 0;
    const newProfit = newAmt * (pct / 100);
    const newTax = newProfit * TAX_RATE;
    setEffectiveGain((newProfit - newTax).toFixed(2));
  };

  const handleProfitPercentChange = (e: any) => {
    const newPercent = e.target.value;
    setProfitPercent(newPercent);

    const newPct = parseFloat(newPercent) || 0;
    const newProfit = amt * (newPct / 100);
    const newTax = newProfit * TAX_RATE;
    setEffectiveGain((newProfit - newTax).toFixed(2));
  };

  const handleEffectiveGainChange = (e: any) => {
    const newGain = e.target.value;
    setEffectiveGain(newGain);

    const gainValue = parseFloat(newGain) || 0;
    const newProfit = gainValue / (1 - TAX_RATE);
    const newPct = amt !== 0 ? (newProfit / amt) * 100 : 0;
    setProfitPercent(newPct.toFixed(2));
  };

  const handleStockPriceChange = (e: any) => {
    const newStockPrice = e.target.value;
    setStockPrice(newStockPrice);
  };

  return (
    <div className="flex items-center justify-center">
      <main className="w-full">
        <div className="text-xs tracking-widest mb-4">PROFIT CALCULATOR</div>

        <h1 className="text-4xl font-semibold leading-tight mb-9">
          Net Return
        </h1>

        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex flex-col gap-6 flex-1">
            <label className="flex flex-col gap-2">
              <span className="text-xs tracking-widest">
                CURRENT STOCK PRICE
              </span>
              <input
                type="number"
                value={stockPrice}
                onChange={handleStockPriceChange}
                className="border rounded-lg p-3 text-lg outline-none"
              />
            </label>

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
                value={effectiveGain}
                onChange={handleEffectiveGainChange}
                className="border rounded-lg p-3 text-lg outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs tracking-widest">
                {pct > 0 ? "PROFIT" : "LOSS"} %
              </span>
              <input
                type="number"
                value={profitPercent}
                onChange={handleProfitPercentChange}
                className="border rounded-lg p-3 text-lg outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
            <div className="border rounded-lg p-6 flex flex-col gap-2 justify-center">
              <span className="text-xs tracking-widest">FUTURE AMOUNT</span>
              <span className="text-2xl font-semibold">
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

            <div className="border rounded-lg p-6 flex flex-col gap-2 justify-center">
              <span className="text-xs tracking-widest">EFFECTIVE GAIN</span>
              <span className="text-2xl font-semibold">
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

            <div className="border rounded-lg p-6 flex flex-col gap-2 justify-center">
              <span className="text-xs tracking-widest">TAX</span>
              <span className="text-2xl font-semibold">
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

            <div className="border rounded-lg p-6 flex flex-col gap-2 justify-center">
              <span className="text-xs tracking-widest">
                {profit > 0 ? "PROFIT" : "LOSS"}
              </span>
              <span className="text-2xl font-semibold">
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

            <div className="border rounded-lg p-6 flex flex-col gap-2 justify-center">
              <span className="text-xs tracking-widest">
                FUTURE STOCK PRICE
              </span>
              <span className="text-2xl font-semibold">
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

            <div className="border rounded-lg p-6 flex flex-col gap-2 justify-center">
              <span className="text-xs tracking-widest">NO OF STOCKS</span>
              <span className="text-2xl font-semibold">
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
