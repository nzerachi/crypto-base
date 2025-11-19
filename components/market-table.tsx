"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, TrendingUp, TrendingDown } from 'lucide-react'

interface MarketTableProps {
  onSelectPair?: (pair: string) => void
}

const marketData = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 43250.5,
    change24h: 2.45,
    volume: "28.5B",
    marketCap: "847.2B",
    isWatched: true,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 2820.75,
    change24h: 4.12,
    volume: "15.2B",
    marketCap: "339.1B",
    isWatched: true,
  },
  {
    symbol: "BNB",
    name: "BNB",
    price: 315.2,
    change24h: -1.23,
    volume: "1.8B",
    marketCap: "48.5B",
    isWatched: false,
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 98.45,
    change24h: 6.78,
    volume: "2.1B",
    marketCap: "42.8B",
    isWatched: false,
  },
  {
    symbol: "ADA",
    name: "Cardano",
    price: 0.485,
    change24h: -2.15,
    volume: "890M",
    marketCap: "17.2B",
    isWatched: true,
  },
  {
    symbol: "AVAX",
    name: "Avalanche",
    price: 36.82,
    change24h: 3.45,
    volume: "654M",
    marketCap: "13.8B",
    isWatched: false,
  },
]

export function MarketTable({ onSelectPair }: MarketTableProps) {
  const [filter, setFilter] = useState<"all" | "watchlist" | "gainers" | "losers">("all")
  const [watched, setWatched] = useState<Set<string>>(
    new Set(marketData.filter(a => a.isWatched).map(a => a.symbol))
  )

  const filteredData = marketData.filter((asset) => {
    if (filter === "watchlist") return watched.has(asset.symbol)
    if (filter === "gainers") return asset.change24h > 0
    if (filter === "losers") return asset.change24h < 0
    return true
  })

  const toggleWatch = (symbol: string) => {
    const newWatched = new Set(watched)
    if (newWatched.has(symbol)) {
      newWatched.delete(symbol)
    } else {
      newWatched.add(symbol)
    }
    setWatched(newWatched)
  }

  const handleTrade = (symbol: string) => {
    if (onSelectPair) {
      onSelectPair(`${symbol}/USDC`)
    }
  }

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-semibold text-foreground">Market Overview</h3>
        <div className="flex gap-2 flex-wrap">
          {(["all", "watchlist", "gainers", "losers"] as const).map((f) => (
            <Button
              key={f}
              size="sm"
              variant={filter === f ? "default" : "outline"}
              onClick={() => setFilter(f)}
              className={
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "border-border hover:bg-secondary text-foreground"
              }
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="pb-3 text-left text-xs font-semibold text-muted-foreground">Asset</th>
              <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">Price</th>
              <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">24h Change</th>
              <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">Volume</th>
              <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">Market Cap</th>
              <th className="pb-3 text-center text-xs font-semibold text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((asset) => (
              <tr 
                key={asset.symbol} 
                className="border-b border-border last:border-b-0 hover:bg-secondary/30 transition-colors"
              >
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="p-0 h-auto hover:bg-transparent"
                      onClick={() => toggleWatch(asset.symbol)}
                    >
                      <Star
                        className={`h-4 w-4 ${
                          watched.has(asset.symbol)
                            ? "fill-warning text-warning"
                            : "text-muted-foreground hover:text-warning"
                        } transition-colors`}
                      />
                    </Button>
                    <div>
                      <div className="font-semibold text-foreground">{asset.symbol}</div>
                      <div className="text-xs text-muted-foreground">{asset.name}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-right">
                  <div className="font-semibold text-foreground">
                    ${typeof asset.price === 'number' && asset.price > 1 
                      ? asset.price.toLocaleString(undefined, { maximumFractionDigits: 2 })
                      : asset.price.toFixed(3)
                    }
                  </div>
                </td>
                <td className="py-4 text-right">
                  <div
                    className={`flex items-center justify-end gap-1 font-semibold ${
                      asset.change24h >= 0 ? "text-success" : "text-error"
                    }`}
                  >
                    {asset.change24h >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span>{Math.abs(asset.change24h).toFixed(2)}%</span>
                  </div>
                </td>
                <td className="py-4 text-right">
                  <div className="text-muted-foreground">${asset.volume}</div>
                </td>
                <td className="py-4 text-right">
                  <div className="text-muted-foreground">${asset.marketCap}</div>
                </td>
                <td className="py-4 text-center">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    onClick={() => handleTrade(asset.symbol)}
                  >
                    Trade
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No assets found in this filter</p>
        </div>
      )}
    </Card>
  )
}
