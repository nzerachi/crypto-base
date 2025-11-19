"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MetricsCard } from "@/components/metrics-card"
import { StatsChart } from "@/components/stats-chart"
import { VaultTable } from "@/components/vault-table"
import { NetworkDropdown } from "@/components/network-dropdown"
import { useAppState } from "@/hooks/use-app-state"

export function OverviewPage() {
  const { currentNetwork, getNetworkConfig } = useAppState()
  const networkConfig = getNetworkConfig()
  const [activeTimePeriod, setActiveTimePeriod] = useState("1M")

  const timePeriods = [
    { id: "1D", label: "Today" },
    { id: "1W", label: "Last week" },
    { id: "1M", label: "Last month" },
    { id: "6M", label: "Last 6 months" },
    { id: "1Y", label: "Year" },
  ]

  return (
    <>
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground">📊 Overview</h1>
          <div className="text-sm text-muted-foreground">
            Connected to: <span className="font-semibold">{networkConfig.name}</span>
          </div>
        </div>
        <NetworkDropdown />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricsCard
          title="Your Balance"
          value="$74,892.50"
          change={{ value: "$1,340", percentage: "+2.1%", isPositive: true }}
        />
        <MetricsCard
          title="Your Deposits"
          value="$54,892.00"
          change={{ value: "$1,340", percentage: "+13.2%", isPositive: true }}
        />
        <MetricsCard
          title="Accrued Yield"
          value="$20,000.50"
          change={{ value: "$1,340", percentage: "+1.2%", isPositive: true }}
        />
      </div>

      <Card className="mt-6 p-6 bg-card border-border">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-foreground">General Statistics</h2>
          <div className="flex gap-2 flex-wrap">
            {timePeriods.map((period) => (
              <Button
                key={period.id}
                size="sm"
                variant={activeTimePeriod === period.id ? "default" : "outline"}
                onClick={() => setActiveTimePeriod(period.id)}
                className={
                  activeTimePeriod === period.id
                    ? "bg-primary text-primary-foreground"
                    : "border-border hover:bg-secondary"
                }
              >
                {period.label}
              </Button>
            ))}
          </div>
        </div>
        <StatsChart />
      </Card>

      <div className="mt-6">
        <VaultTable />
      </div>
    </>
  )
}
