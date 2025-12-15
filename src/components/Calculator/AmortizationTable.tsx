"use client";

import React, { useState } from "react";
import { AmortizationRow } from "@/lib/calculation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

interface AmortizationTableProps {
    schedule: AmortizationRow[];
}

const AmortizationTable: React.FC<AmortizationTableProps> = ({ schedule }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [yearFilter, setYearFilter] = useState<number | 'all'>('all');

    // Helper to group by year if needed, but for now flat list is fine or grouped by year logic. 
    // Let's do a simple flat list for MVP but collapsible.

    return (
        <div className="w-full mt-10">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center w-full py-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200 font-medium"
            >
                {isOpen ? "Hide Amortization Schedule" : "View Amortization Schedule"}
                {isOpen ? <ChevronUp className="ml-2 w-4 h-4" /> : <ChevronDown className="ml-2 w-4 h-4" />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="mt-6 overflow-x-auto rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                                <thead className="text-xs text-slate-700 uppercase bg-gray-50 dark:bg-slate-800 dark:text-slate-400">
                                    <tr>
                                        <th scope="col" className="px-6 py-4">Month</th>
                                        <th scope="col" className="px-6 py-4">Principal</th>
                                        <th scope="col" className="px-6 py-4">Interest</th>
                                        <th scope="col" className="px-6 py-4">Total Payment (EMI)</th>
                                        <th scope="col" className="px-6 py-4 text-right">Balance</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {schedule.map((row) => (
                                        <tr
                                            key={row.month}
                                            className="bg-white border-b dark:bg-slate-900 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50"
                                        >
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                                                {row.month}
                                            </td>
                                            <td className="px-6 py-4 text-emerald-600 dark:text-emerald-400">
                                                ₹ {row.principal.toLocaleString("en-IN")}
                                            </td>
                                            <td className="px-6 py-4 text-orange-500 dark:text-orange-400">
                                                ₹ {row.interest.toLocaleString("en-IN")}
                                            </td>
                                            <td className="px-6 py-4">
                                                ₹ {row.emi.toLocaleString("en-IN")}
                                            </td>
                                            <td className="px-6 py-4 text-right font-medium text-slate-900 dark:text-white">
                                                ₹ {row.balance.toLocaleString("en-IN")}
                                            </td>
                                        </tr>
                                    ))}
                                    {schedule.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                                No schedule data available.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AmortizationTable;
