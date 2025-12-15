"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import EMIInput from "@/components/Calculator/EMIInput";
import EMIDisplay from "@/components/Calculator/EMIDisplay";
import EMIChart from "@/components/Calculator/EMIChart";
import AmortizationTable from "@/components/Calculator/AmortizationTable";
import { calculateEMI, generateAmortizationSchedule } from "@/lib/calculation";

export default function Home() {
  const [amount, setAmount] = useState(1000000); // 10 Lakhs
  const [rate, setRate] = useState(8.5); // 8.5%
  const [tenure, setTenure] = useState(120); // 10 Years

  const { emi, totalInterest, totalAmount } = useMemo(
    () => calculateEMI(amount, rate, tenure),
    [amount, rate, tenure]
  );

  const schedule = useMemo(
    () => generateAmortizationSchedule(amount, rate, tenure),
    [amount, rate, tenure]
  );

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4 sm:px-8">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 tracking-tight">
            Ultimate EMI Calculator
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Plan your loans with precision. The most advanced, yet simple to use financial tool.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Inputs Section */}
          <div className="lg:col-span-7 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-2xl border border-white/20 dark:border-slate-800">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Loan Details</h2>
              <div className="space-y-8">
                <EMIInput
                  label="Loan Amount"
                  value={amount}
                  min={10000}
                  max={10000000}
                  step={10000}
                  unit="₹"
                  onChange={setAmount}
                />
                <EMIInput
                  label="Interest Rate"
                  value={rate}
                  min={1}
                  max={30}
                  step={0.1}
                  unit="%"
                  onChange={setRate}
                />
                <EMIInput
                  label="Loan Tenure (Months)"
                  value={tenure}
                  min={1}
                  max={360}
                  step={1}
                  unit="Months"
                  onChange={setTenure}
                />
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-5 space-y-6">
            {/* Big EMI Display */}
            {/* Actually EMIDisplay is a grid of 3, maybe on Sidebar it should be stacked or just distinct?
                 Let's put the Chart here and the Summary Cards.
             */}
            <EMIChart principal={amount} totalInterest={totalInterest} />

            {/* Summary Cards stacked vertically or grid 2x2? 
                EMIDisplay component uses grid-cols-3. 
                Let's refactor EMIDisplay to be more flexible or just use it above the chart?
                Actually, the task list implies "Results Display" and "Charts".
                Let's put results BELOW inputs in mobile, but SIDEBAR in desktop?
                
                The design: 
                Left: Inputs
                Right: Chart + Key Metrics
                Let's use the EMIDisplay component, but maybe adjust its grid?
                Actually EMIDisplay is nice as a top bar or bottom bar. 
                Let's put EMIDisplay ABOVE the Split View? Or stick to the plan.
             */}
          </div>
        </div>

        {/* Results Cards (Full Width below Split View or integrated?) 
             Let's put EMIDisplay ABOVE the split view for immediate feedback? 
             Or put it in the Right Column?
             Let's try putting it in the Right Column but stack them vertically.
             But EMIDisplay is designed as row.
             
             Re-thinking Layout:
             Top: Header
             Middle: 
                Left (2/3): Inputs
                Right (1/3): Chart
             Bottom: Breakdown Cards (EMIDisplay)
             Bottom-er: Amortization Table
         */}

        <div className="mt-8">
          <EMIDisplay emi={emi} totalInterest={totalInterest} totalAmount={totalAmount} />
        </div>

        {/* Amortization Table */}
        <AmortizationTable schedule={schedule} />
      </div>
    </main>
  );
}
