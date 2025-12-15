"use client";

import React from "react";
import { motion } from "framer-motion";

interface EMIDisplayProps {
    emi: number;
    totalInterest: number;
    totalAmount: number;
}

const EMIDisplay: React.FC<EMIDisplayProps> = ({
    emi,
    totalInterest,
    totalAmount,
}) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center relative overflow-hidden group"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                <p className="text-slate-500 dark:text-slate-400 font-medium mb-2 uppercase tracking-wide text-xs">
                    Monthly EMI
                </p>
                <h3 className="text-4xl font-bold text-slate-800 dark:text-white mb-1">
                    ₹ {emi.toLocaleString("en-IN")}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-600 text-center px-4">
                    Your monthly payment
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-600"></div>
                <p className="text-slate-500 dark:text-slate-400 font-medium mb-2 uppercase tracking-wide text-xs">
                    Total Interest
                </p>
                <h3 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                    ₹ {totalInterest.toLocaleString("en-IN")}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-600 text-center px-4">
                    Total interest payable
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-amber-600"></div>
                <p className="text-slate-500 dark:text-slate-400 font-medium mb-2 uppercase tracking-wide text-xs">
                    Total Amount
                </p>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-1">
                    ₹ {totalAmount.toLocaleString("en-IN")}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-600 text-center px-4">
                    Principal + Interest
                </p>
            </motion.div>
        </div>
    );
};

export default EMIDisplay;
