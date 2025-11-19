"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface OrderBookProps {
  pair?: string
}

const orderBookData = {
  asks: [
    { price: 2825.5, amount: 0.45, total: 1271.48 },
    { price: 2824.75, amount: 0.82, total: 2316.3 },
    { price: 2824.0, amount: 1.25, total: 3530.0 },
    { price: 2823.25, amount: 0.67, total: 1891.58 },
    { price: 2822.5, amount: 2.15, total: 6068.38 },
  ],
  bids: [
    { price: 2820.75, amount: 1.85, total: 5218.39 },
    { price: 2820.0, amount: 0.95, total: 2679.0 },
    { price: 2819.25, amount: 1.45, total: 4087.91 },
    { price: 2818.5, amount: 0.75, total: 2113.88 },
    { price: 2817.75, amount: 2.25, total: 6339.94 },
  ],
}

export function OrderBook({ pair = "ETH/USDC" }: OrderBookProps) {
  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Order Book</h3>

      <div className="space-y-4">
        <div>
          <div className="grid grid-cols-3 gap-4 text-xs text-muted-foreground mb-2 font-semibold">
            <span>Price</span>
            <span className="text-right">Amount</span>
            <span className="text-right">Total</span>
          </div>
          <div className="space-y-1">
            {orderBookData.asks.reverse().map((ask, index) => (
              <div 
                key={index} 
                className="grid grid-cols-3 gap-4 text-sm py-2 px-2 hover:bg-secondary/50 rounded transition-colors cursor-pointer"
              >
                <span className="text-error font-medium">{ask.price.toFixed(2)}</span>
                <span className="text-right text-foreground">{ask.amount.toFixed(2)}</span>
                <span className="text-right text-muted-foreground">{ask.total.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="py-3 text-center border-y border-border">
          <div className="text-lg font-bold text-success">$2,820.75</div>
          <div className="text-xs text-muted-foreground">Last Price</div>
          <Badge variant="outline" className="mt-2 border-border text-success">
            +2.35%
          </Badge>
        </div>

        <div>
          <div className="space-y-1">
            {orderBookData.bids.map((bid, index) => (
              <div 
                key={index} 
                className="grid grid-cols-3 gap-4 text-sm py-2 px-2 hover:bg-secondary/50 rounded transition-colors cursor-pointer"
              >
                <span className="text-bullish font-medium">{bid.price.toFixed(2)}</span>
                <span className="text-right text-foreground">{bid.amount.toFixed(2)}</span>
                <span className="text-right text-muted-foreground">{bid.total.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
