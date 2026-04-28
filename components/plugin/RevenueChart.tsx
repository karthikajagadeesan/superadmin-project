"use client"

import React from 'react'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts"

const data = [
    { name: "Apr", total: 4000 },
    { name: "May", total: 3000 },
    { name: "Jun", total: 2000 },
    { name: "Jul", total: 2780 },
    { name: "Aug", total: 1890 },
    { name: "Sep", total: 2390 },
    { name: "Oct", total: 3490 },
    { name: "Nov", total: 3000 },
    { name: "Dec", total: 4000 },
    { name: "Jan", total: 4500 },
    { name: "Feb", total: 3200 },
    { name: "Mar", total: 5000 },
]

export default function RevenueChart() {
    return (
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
                <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'var(--card)' }}
                    itemStyle={{ color: 'var(--foreground)' }}
                    cursor={{ fill: 'var(--muted)', opacity: 0.1 }}
                />
                <Bar 
                    dataKey="total" 
                    fill="currentColor" 
                    radius={[4, 4, 0, 0]} 
                    className="fill-primary"
                >
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    )
}
