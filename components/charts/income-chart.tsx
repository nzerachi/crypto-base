"use client"

import { useMemo } from "react"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

type TimePeriod = "today" | "week" | "month" | "6months" | "year"

interface IncomeChartProps {
  timePeriod?: TimePeriod
}

const getChartData = (timePeriod: TimePeriod) => {
  const dataByPeriod: Record<TimePeriod, Array<{month: string; yield: number; staking: number; trading: number}>> = {
    today: [
      { month: "12am", yield: 200, staking: 150, trading: 50 },
      { month: "4am", yield: 240, staking: 180, trading: 60 },
      { month: "8am", yield: 280, staking: 210, trading: 70 },
      { month: "12pm", yield: 320, staking: 240, trading: 80 },
      { month: "4pm", yield: 280, staking: 220, trading: 60 },
      { month: "8pm", yield: 240, staking: 180, trading: 50 },
    ],
    week: [
      { month: "Mon", yield: 1800, staking: 1200, trading: 400 },
      { month: "Tue", yield: 2100, staking: 1500, trading: 450 },
      { month: "Wed", yield: 2400, staking: 1800, trading: 550 },
      { month: "Thu", yield: 2200, staking: 1600, trading: 500 },
      { month: "Fri", yield: 2600, staking: 1900, trading: 600 },
      { month: "Sat", yield: 2300, staking: 1700, trading: 550 },
      { month: "Sun", yield: 2100, staking: 1500, trading: 500 },
    ],
    month: [
      { month: "Jan", yield: 2400, staking: 1800, trading: 600 },
      { month: "Feb", yield: 2800, staking: 2100, trading: 700 },
      { month: "Mar", yield: 3200, staking: 2400, trading: 800 },
      { month: "Apr", yield: 2900, staking: 2200, trading: 700 },
      { month: "May", yield: 3500, staking: 2600, trading: 900 },
      { month: "Jun", yield: 3800, staking: 2800, trading: 1000 },
      { month: "Jul", yield: 4200, staking: 3100, trading: 1100 },
      { month: "Aug", yield: 3900, staking: 2900, trading: 1000 },
    ],
    "6months": [
      { month: "Jul", yield: 12400, staking: 9800, trading: 4600 },
      { month: "Aug", yield: 15200, staking: 11500, trading: 5200 },
      { month: "Sep", yield: 18900, staking: 14200, trading: 6800 },
      { month: "Oct", yield: 21300, staking: 16100, trading: 7900 },
      { month: "Nov", yield: 24600, staking: 18500, trading: 9100 },
      { month: "Dec", yield: 29800, staking: 22300, trading: 10900 },
    ],
    year: [
      { month: "Jan", yield: 8400, staking: 5800, trading: 2600 },
      { month: "Feb", yield: 12200, staking: 8900, trading: 3800 },
      { month: "Mar", yield: 15800, staking: 11200, trading: 4900 },
      { month: "Apr", yield: 19300, staking: 13700, trading: 6100 },
      { month: "May", yield: 22600, staking: 16000, trading: 7400 },
      { month: "Jun", yield: 28900, staking: 20400, trading: 9200 },
      { month: "Jul", yield: 32300, staking: 22900, trading: 10800 },
      { month: "Aug", yield: 35600, staking: 25200, trading: 11900 },
      { month: "Sep", yield: 38900, staking: 27600, trading: 13200 },
      { month: "Oct", yield: 42100, staking: 29800, trading: 14600 },
      { month: "Nov", yield: 45300, staking: 32100, trading: 15900 },
      { month: "Dec", yield: 48200, staking: 34100, trading: 17100 },
    ],
  }
  return dataByPeriod[timePeriod]
}

export function IncomeChart({ timePeriod = "month" }: IncomeChartProps) {
  const incomeData = useMemo(() => getChartData(timePeriod), [timePeriod])

  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={incomeData}>
          <XAxis dataKey="month" axisLine={false} tickLine={false} className="text-xs" />
          <YAxis axisLine={false} tickLine={false} className="text-xs" />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-3 shadow-sm">
                    <p className="font-medium mb-2">{label}</p>
                    <div className="space-y-1">
                      {payload.map((entry, index) => (
                        <div key={`tooltip-${index}`} className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                          <span className="text-sm capitalize">{entry.dataKey}:</span>
                          <span className="font-medium">${entry.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              }
              return null
            }}
          />
          <Area type="monotone" dataKey="yield" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
          <Area type="monotone" dataKey="staking" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
          <Area type="monotone" dataKey="trading" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
