"use client"

import { useMemo } from "react"
import {
  ComposedChart,
  Bar,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts"

interface CandleData {
  time: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

const candleDataByTimeframe: Record<string, CandleData[]> = {
  "15M": [
    { time: "10:00", open: 2420, high: 2450, low: 2410, close: 2445, volume: 1200 },
    { time: "10:15", open: 2445, high: 2465, low: 2440, close: 2460, volume: 1450 },
    { time: "10:30", open: 2460, high: 2480, low: 2455, close: 2470, volume: 1800 },
    { time: "10:45", open: 2470, high: 2495, low: 2465, close: 2490, volume: 2100 },
  ],
  "1H": [
    { time: "08:00", open: 2400, high: 2450, low: 2390, close: 2445, volume: 5000 },
    { time: "09:00", open: 2445, high: 2480, low: 2440, close: 2470, volume: 5200 },
    { time: "10:00", open: 2470, high: 2510, low: 2460, close: 2505, volume: 6100 },
    { time: "11:00", open: 2505, high: 2550, low: 2500, close: 2545, volume: 5800 },
  ],
  "4H": [
    { time: "00:00", open: 2350, high: 2420, low: 2340, close: 2410, volume: 18000 },
    { time: "04:00", open: 2410, high: 2470, low: 2400, close: 2450, volume: 19200 },
    { time: "08:00", open: 2450, high: 2520, low: 2445, close: 2515, volume: 21000 },
    { time: "12:00", open: 2515, high: 2580, low: 2510, close: 2570, volume: 20500 },
  ],
  "1D": [
    { time: "Day -3", open: 2380, high: 2450, low: 2370, close: 2440, volume: 78000 },
    { time: "Day -2", open: 2440, high: 2510, low: 2430, close: 2500, volume: 82000 },
    { time: "Day -1", open: 2500, high: 2580, low: 2495, close: 2570, volume: 89000 },
    { time: "Today", open: 2570, high: 2650, low: 2560, close: 2645, volume: 95000 },
  ],
  "1W": [
    { time: "Week 1", open: 2200, high: 2350, low: 2190, close: 2330, volume: 450000 },
    { time: "Week 2", open: 2330, high: 2480, low: 2320, close: 2460, volume: 520000 },
    { time: "Week 3", open: 2460, high: 2620, low: 2450, close: 2600, volume: 580000 },
    { time: "Week 4", open: 2600, high: 2700, low: 2580, close: 2680, volume: 610000 },
  ],
  "1M": [
    { time: "Jan", open: 2100, high: 2350, low: 2090, close: 2300, volume: 1800000 },
    { time: "Feb", open: 2300, high: 2480, low: 2280, close: 2450, volume: 2100000 },
    { time: "Mar", open: 2450, high: 2650, low: 2430, close: 2620, volume: 2400000 },
    { time: "Apr", open: 2620, high: 2750, low: 2600, close: 2700, volume: 2600000 },
  ],
}

interface PriceChartProps {
  symbol: string
  timeframe?: "15M" | "1H" | "4H" | "1D" | "1W" | "1M"
}

export function PriceChart({ symbol, timeframe = "1D" }: PriceChartProps) {
  const data = candleDataByTimeframe[timeframe]

  const stats = useMemo(() => {
    if (!data.length) return { min: 0, max: 0, avg: 0 }
    const prices = data.flatMap(d => [d.open, d.high, d.low, d.close])
    const min = Math.min(...prices)
    const max = Math.max(...prices)
    const avg = prices.reduce((a, b) => a + b, 0) / prices.length
    return { min, max, avg }
  }, [data])

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between px-2">
        <div className="text-xs text-muted-foreground space-y-1">
          <div>High: ${stats.max.toFixed(2)}</div>
          <div>Low: ${stats.min.toFixed(2)}</div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[400px] w-full bg-background/50 rounded-lg border border-border p-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="bullGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="bearGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--error))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--error))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              domain={[stats.min - 50, stats.max + 50]}
              width={60}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload as CandleData
                  const isGain = data.close >= data.open
                  return (
                    <div className="rounded-lg bg-card border border-border p-3 shadow-lg">
                      <p className="font-semibold text-foreground text-sm mb-2">{symbol}</p>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">O:</span>
                          <span className="text-foreground font-medium">${data.open.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">H:</span>
                          <span className="text-foreground font-medium">${data.high.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">L:</span>
                          <span className="text-foreground font-medium">${data.low.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between gap-4 pt-1 border-t border-border">
                          <span className={isGain ? "text-success" : "text-error"}>C:</span>
                          <span className={`font-semibold ${isGain ? "text-success" : "text-error"}`}>
                            ${data.close.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between gap-4 text-muted-foreground">
                          <span>Vol:</span>
                          <span>{(data.volume / 1000).toFixed(0)}K</span>
                        </div>
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Bar
              dataKey="volume"
              fill="hsl(var(--chart-3))"
              opacity={0.1}
              yAxisId="right"
              radius={[2, 2, 0, 0]}
            />
            <Line
              type="linear"
              dataKey="close"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
              yAxisId="left"
              isAnimationActive={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              width={50}
              label={{ value: "Vol", angle: 90, position: "insideRight", offset: -10 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="bg-secondary p-2 rounded text-center">
          <div className="text-muted-foreground">Open</div>
          <div className="font-semibold text-foreground">${data[0]?.open.toFixed(2)}</div>
        </div>
        <div className="bg-success/10 p-2 rounded text-center border border-success/20">
          <div className="text-muted-foreground">Close</div>
          <div className={`font-semibold ${data[data.length - 1]?.close >= data[0]?.open ? "text-success" : "text-error"}`}>
            ${data[data.length - 1]?.close.toFixed(2)}
          </div>
        </div>
        <div className="bg-secondary p-2 rounded text-center">
          <div className="text-muted-foreground">Change</div>
          <div className={`font-semibold ${data[data.length - 1]?.close >= data[0]?.open ? "text-success" : "text-error"}`}>
            {((data[data.length - 1]?.close - data[0]?.open) / data[0]?.open * 100).toFixed(2)}%
          </div>
        </div>
      </div>
    </div>
  )
}
