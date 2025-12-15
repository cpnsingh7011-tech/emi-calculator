"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface EMIChartProps {
    principal: number;
    totalInterest: number;
}

const EMIChart: React.FC<EMIChartProps> = ({ principal, totalInterest }) => {
    const data = [
        { name: "Principal", value: principal },
        { name: "Total Interest", value: totalInterest },
    ];

    const COLORS = ["#d1d5db", "#4f46e5"]; // Gray-300 for principal, Indigo-600 for interest (Visual hierarchy: focus on interest cost)
    // Actually, usually Principal is a big chunk, Interest is the pain.
    // Principal: Blue/Indigo (Positive asset value kind of)
    // Interest: Orange/Red or just distinct.
    // Let's go with Blue (Principal) and Emerald (Interest) to match the Display cars.
    // Principal -> Slate-400/Blue-500
    // Interest -> Emerald-500

    const CHART_COLORS = ["#6366f1", "#10b981"]; // Indigo-500, Emerald-500

    return (
        <div className="w-full h-64 md:h-80 bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-4">Break-up of Total Payment</h3>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: number) => `₹ ${value.toLocaleString("en-IN")}`}
                        itemStyle={{ color: 'black' }}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default EMIChart;
