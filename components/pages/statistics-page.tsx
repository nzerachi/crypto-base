"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MetricsCard } from "@/components/metrics-card"
import { IncomeChart } from "@/components/charts/income-chart"
import { PerformanceChart } from "@/components/charts/performance-chart"
import { TransactionHistory } from "@/components/transaction-history"
import { PortfolioAllocation } from "@/components/portfolio-allocation"

type TimePeriod = "today" | "week" | "month" | "6months" | "year"

export function StatisticsPage() {
  const [timePeriod, setTimePeriod] = useState<TimePeriod>("month")
  const [showFilter, setShowFilter] = useState(false)
  const [filterActive, setFilterActive] = useState(false)

  const getMetricsForPeriod = (period: TimePeriod) => {
    const metrics: Record<TimePeriod, { total: string; yield: string; staking: string; trading: string }> = {
      today: { total: "$1,240", yield: "$680", staking: "$380", trading: "$180" },
      week: { total: "$8,840", yield: "$4,850", staking: "$2,580", trading: "$1,410" },
      month: { total: "$31,240", yield: "$18,650", staking: "$8,920", trading: "$3,670" },
      "6months": { total: "$180,420", yield: "$108,250", staking: "$51,340", trading: "$20,830" },
      year: { total: "$385,200", yield: "$231,120", staking: "$109,540", trading: "$44,540" },
    }
    return metrics[period]
  }

  const currentMetrics = getMetricsForPeriod(timePeriod)

  const handleExport = () => {
    const data = JSON.stringify({
      timePeriod,
      metrics: currentMetrics,
      exportedAt: new Date().toISOString(),
    }, null, 2)
    
    const element = document.createElement("a")
    element.setAttribute("href", `data:text/plain;charset=utf-8,${encodeURIComponent(data)}`)
    element.setAttribute("download", `statistics-${timePeriod}.json`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Statistics & Income</h1>
          <div className="text-sm text-muted-foreground">Detailed analytics and income tracking</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 bg-transparent"
            onClick={() => setShowFilter(!showFilter)}
          >
            🔍 Filter {filterActive && "✓"}
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 bg-transparent"
            onClick={handleExport}
          >
            ⬇️ Export
          </Button>
          <div className="relative group">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 bg-transparent"
            >
              {timePeriod === "today" && "Today"}
              {timePeriod === "week" && "Last Week"}
              {timePeriod === "month" && "Last 30 Days"}
              {timePeriod === "6months" && "Last 6 Months"}
              {timePeriod === "year" && "Last Year"}
              {" ▼"}
            </Button>
            <div className="absolute right-0 mt-0 w-48 bg-card border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              {(["today", "week", "month", "6months", "year"] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setTimePeriod(period)}
                  className="w-full text-left px-4 py-2 hover:bg-secondary first:rounded-t-md last:rounded-b-md text-sm"
                >
                  {period === "today" && "Today"}
                  {period === "week" && "Last Week"}
                  {period === "month" && "Last 30 Days"}
                  {period === "6months" && "Last 6 Months"}
                  {period === "year" && "Last Year"}
                  {timePeriod === period && " ✓"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Income Metrics - Updates with time period */}
      <div className="grid gap-4 md:grid-cols-4">
        <MetricsCard
          title="Total Income"
          value={currentMetrics.total}
          change={{ value: `+$${parseInt(currentMetrics.total) / 10}`, percentage: "+10.0%", isPositive: true }}
        />
        <MetricsCard
          title="Yield Farming"
          value={currentMetrics.yield}
          change={{ value: "+$1,650", percentage: "+9.7%", isPositive: true }}
        />
        <MetricsCard
          title="Staking Rewards"
          value={currentMetrics.staking}
          change={{ value: "+$820", percentage: "+10.1%", isPositive: true }}
        />
        <MetricsCard
          title="Trading Profits"
          value={currentMetrics.trading}
          change={{ value: "+$370", percentage: "+11.2%", isPositive: true }}
        />
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Income Breakdown ({timePeriod})</h2>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span>Yield</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span>Staking</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span>Trading</span>
              </div>
            </div>
          </div>
          <IncomeChart timePeriod={timePeriod} />
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Asset Performance (APY)</h2>
            <Button size="sm" variant="ghost">
              View All
            </Button>
          </div>
          <PerformanceChart />
        </Card>
      </div>

      {/* Portfolio and Transactions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PortfolioAllocation />
        <TransactionHistory />
      </div>
    </div>
  )
}
