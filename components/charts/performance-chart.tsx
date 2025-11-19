"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const performanceData = [
  { asset: "ETH", apy: 8.5, tvl: 45000 },
  { asset: "BTC", apy: 6.2, tvl: 32000 },
  { asset: "USDC", apy: 12.3, tvl: 28000 },
  { asset: "DAI", apy: 11.8, tvl: 22000 },
  { asset: "MATIC", apy: 15.2, tvl: 18000 },
  { asset: "AVAX", apy: 13.7, tvl: 15000 },
]

export function PerformanceChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={performanceData}>
          <XAxis dataKey="asset" axisLine={false} tickLine={false} className="text-xs" />
          <YAxis axisLine={false} tickLine={false} className="text-xs" />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-3 shadow-sm">
                    <p className="font-medium mb-2">{label}</p>
                    <div className="space-y-1">
                      <div className="flex justify-between gap-4">
                        <span className="text-sm">APY:</span>
                        <span className="font-medium">{payload[0]?.value}%</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-sm">TVL:</span>
                        <span className="font-medium">${payload[0]?.payload.tvl.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )
              }
              return null
            }}
          />
          <Bar dataKey="apy" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
