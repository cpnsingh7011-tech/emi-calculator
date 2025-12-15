"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface EMIInputProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    unit: string;
    onChange: (value: number) => void;
}

const EMIInput: React.FC<EMIInputProps> = ({
    label,
    value,
    min,
    max,
    step = 1,
    unit,
    onChange,
}) => {
    const rangeRef = useRef<HTMLInputElement>(null);

    // Calculate percentage for background fill
    const getBackgroundSize = () => {
        return { backgroundSize: `${((value - min) * 100) / (max - min)}% 100%` };
    };

    return (
        <div className="w-full mb-6">
            <div className="flex justify-between items-center mb-2">
                <label className="text-lg font-medium text-slate-700 dark:text-slate-200">
                    {label}
                </label>
                <div className="flex items-center bg-blue-50 dark:bg-slate-800 rounded-lg px-3 py-1 border border-blue-100 dark:border-slate-700 focus-within:ring-2 ring-blue-500 transition-all">
                    <span className="text-blue-600 dark:text-blue-400 font-semibold mr-1">
                        {unit === "₹" ? "₹" : ""}
                    </span>
                    <input
                        type="number"
                        value={value}
                        onChange={(e) => {
                            const val = Number(e.target.value);
                            // limit input to max/min strictly or leniently?
                            // Lenient typing, strict on blur or clamp?
                            // Let's just pass it up, but clamp visually in slider
                            onChange(val);
                        }}
                        className="w-24 bg-transparent outline-none text-right font-bold text-slate-800 dark:text-slate-100"
                    />
                    <span className="text-slate-500 dark:text-slate-400 text-sm ml-1 font-medium">
                        {unit !== "₹" ? unit : ""}
                    </span>
                </div>
            </div>

            <div className="relative w-full h-2 rounded-lg bg-gray-200 dark:bg-slate-700">
                <input
                    ref={rangeRef}
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="w-full h-full absolute top-0 left-0 opacity-0 cursor-pointer z-20"
                />
                {/* Custom Track Fill */}
                <motion.div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg z-10 pointer-events-none"
                    style={{ width: `${Math.min(100, Math.max(0, ((value - min) * 100) / (max - min)))}%` }}
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-400 dark:text-slate-500 font-medium">
                <span>{min} {unit}</span>
                <span>{max} {unit}</span>
            </div>
        </div>
    );
};

export default EMIInput;
