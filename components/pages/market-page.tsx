"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MarketStats } from "@/components/market-stats"
import { MarketTable } from "@/components/market-table"
import { PriceChart } from "@/components/charts/price-chart"
import { TradingPanel } from "@/components/trading-panel"
import { OrderBook } from "@/components/order-book"

type Timeframe = "15M" | "1H" | "4H" | "1D" | "1W" | "1M";
export function MarketPage() {
  const [selectedPair, setSelectedPair] = useState("ETH/USDC")
  const [activeTimeframe, setActiveTimeframe] = useState<Timeframe>("1D")
  const [refreshing, setRefreshing] = useState(false)

  const timeframes: Timeframe[] = ["15M", "1H", "4H", "1D", "1W", "1M"]

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground">Market</h1>
          <div className="text-sm text-muted-foreground">Real-time trading data and charts</div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground">🔍</span>
            <Input 
              placeholder="Search pairs..." 
              className="pl-10 w-full sm:w-64 bg-background border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 border-border hover:bg-secondary"
          >
            🔽 Filter
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 border-border hover:bg-secondary"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <span className={refreshing ? "animate-spin" : ""}>🔄</span>
            Refresh
          </Button>
        </div>
      </div>

      <MarketStats />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 bg-card border-border">
            <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-foreground">{selectedPair}</h2>
              <div className="flex gap-2 flex-wrap">
                {timeframes.map((tf) => (
                  <Button
                    key={tf}
                    size="sm"
                    variant={activeTimeframe === tf ? "default" : "outline"}
                    onClick={() => setActiveTimeframe(tf)}
                    className={
                      activeTimeframe === tf
                        ? "bg-primary text-primary-foreground"
                        : "border-border hover:bg-secondary"
                    }
                  >
                    {tf}
                  </Button>
                ))}
              </div>
            </div>
            <PriceChart symbol={selectedPair} timeframe={activeTimeframe} />
          </Card>

          <MarketTable onSelectPair={setSelectedPair} />
        </div>

        {/* Trading Panel and Order Book */}
        <div className="space-y-6">
          <TradingPanel pair={selectedPair} />
          <OrderBook pair={selectedPair} />
        </div>
      </div>
    </div>
  )
}
