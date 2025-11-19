"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AlertCircle } from 'lucide-react'

interface TradingPanelProps {
  pair?: string
}

export function TradingPanel({ pair = "ETH/USDC" }: TradingPanelProps) {
  const [buyAmount, setBuyAmount] = useState("")
  const [buyPrice, setBuyPrice] = useState("2450.50")
  const [sellAmount, setSellAmount] = useState("")
  const [sellPrice, setSellPrice] = useState("2450.50")
  const [leverage, setLeverage] = useState(1)
  const [orderType, setOrderType] = useState<"market" | "limit">("market")

  const handleBuyPercentage = (percentage: number) => {
    const balance = 8450.20
    const available = (balance * percentage) / 100
    setBuyAmount((available / parseFloat(buyPrice || "1")).toFixed(4))
  }

  const handleSellPercentage = (percentage: number) => {
    const balance = 2.45
    setSellAmount((balance * percentage / 100).toFixed(4))
  }

  const buyTotal = (parseFloat(buyAmount || "0") * parseFloat(buyPrice || "0")).toFixed(2)
  const sellTotal = (parseFloat(sellAmount || "0") * parseFloat(sellPrice || "0")).toFixed(2)

  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Trade {pair}</h3>
        <div className="flex items-center gap-4">
          <div className="text-2xl font-bold text-success">$2,450.50</div>
          <Badge className="bg-success/10 text-success border-0">+2.35%</Badge>
        </div>
      </div>

      <Tabs defaultValue="buy" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-secondary">
          <TabsTrigger value="buy" className="data-[state=active]:bg-success data-[state=active]:text-success-foreground">
            Buy
          </TabsTrigger>
          <TabsTrigger value="sell" className="data-[state=active]:bg-error data-[state=active]:text-error-foreground">
            Sell
          </TabsTrigger>
        </TabsList>

        <TabsContent value="buy" className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label className="text-foreground">Order Type</Label>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={orderType === "market" ? "default" : "outline"}
                onClick={() => setOrderType("market")}
                className={orderType === "market" ? "bg-primary" : "border-border"}
              >
                Market
              </Button>
              <Button
                size="sm"
                variant={orderType === "limit" ? "default" : "outline"}
                onClick={() => setOrderType("limit")}
                className={orderType === "limit" ? "bg-primary" : "border-border"}
              >
                Limit
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="buy-amount" className="text-foreground">Amount ({pair.split("/")[0]})</Label>
            <Input 
              id="buy-amount" 
              placeholder="0.00" 
              value={buyAmount}
              onChange={(e) => setBuyAmount(e.target.value)}
              className="bg-background border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {orderType === "limit" && (
            <div className="space-y-2">
              <Label htmlFor="buy-price" className="text-foreground">Price ({pair.split("/")[1]})</Label>
              <Input 
                id="buy-price" 
                placeholder={buyPrice}
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="buy-total" className="text-foreground">Total ({pair.split("/")[1]})</Label>
            <Input 
              id="buy-total" 
              placeholder="0.00" 
              value={buyTotal}
              disabled 
              className="bg-secondary border-border text-foreground opacity-60"
            />
          </div>

          <div>
            <Label className="text-foreground text-xs mb-2 block">Quick Allocation</Label>
            <div className="flex gap-2">
              {[25, 50, 75, 100].map((pct) => (
                <Button 
                  key={pct}
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-border hover:bg-secondary text-foreground text-xs"
                  onClick={() => handleBuyPercentage(pct)}
                >
                  {pct}%
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-foreground">Leverage</Label>
              <span className="text-sm font-bold text-primary">{leverage}x</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={leverage}
              onChange={(e) => setLeverage(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <Button className="w-full bg-success hover:bg-success/90 text-success-foreground font-semibold">
            Buy {pair.split("/")[0]}
          </Button>
        </TabsContent>

        <TabsContent value="sell" className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label className="text-foreground">Order Type</Label>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={orderType === "market" ? "default" : "outline"}
                onClick={() => setOrderType("market")}
                className={orderType === "market" ? "bg-primary" : "border-border"}
              >
                Market
              </Button>
              <Button
                size="sm"
                variant={orderType === "limit" ? "default" : "outline"}
                onClick={() => setOrderType("limit")}
                className={orderType === "limit" ? "bg-primary" : "border-border"}
              >
                Limit
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sell-amount" className="text-foreground">Amount ({pair.split("/")[0]})</Label>
            <Input 
              id="sell-amount" 
              placeholder="0.00"
              value={sellAmount}
              onChange={(e) => setSellAmount(e.target.value)}
              className="bg-background border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {orderType === "limit" && (
            <div className="space-y-2">
              <Label htmlFor="sell-price" className="text-foreground">Price ({pair.split("/")[1]})</Label>
              <Input 
                id="sell-price" 
                placeholder={sellPrice}
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="sell-total" className="text-foreground">Total ({pair.split("/")[1]})</Label>
            <Input 
              id="sell-total" 
              placeholder="0.00"
              value={sellTotal}
              disabled 
              className="bg-secondary border-border text-foreground opacity-60"
            />
          </div>

          <div>
            <Label className="text-foreground text-xs mb-2 block">Quick Allocation</Label>
            <div className="flex gap-2">
              {[25, 50, 75, 100].map((pct) => (
                <Button 
                  key={pct}
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-border hover:bg-secondary text-foreground text-xs"
                  onClick={() => handleSellPercentage(pct)}
                >
                  {pct}%
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-foreground">Leverage</Label>
              <span className="text-sm font-bold text-primary">{leverage}x</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={leverage}
              onChange={(e) => setLeverage(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <Button className="w-full bg-error hover:bg-error/90 text-error-foreground font-semibold">
            Sell {pair.split("/")[0]}
          </Button>
        </TabsContent>
      </Tabs>

      <div className="mt-6 pt-4 border-t border-border space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Available Balance:</span>
          <span className="text-foreground font-medium">2.45 {pair.split("/")[0]}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{pair.split("/")[1]} Balance:</span>
          <span className="text-foreground font-medium">$8,450.20</span>
        </div>
        <div className="flex items-center gap-2 pt-2 text-xs text-warning bg-warning/10 p-2 rounded border border-warning/20">
          <AlertCircle className="h-3 w-3 flex-shrink-0" />
          <span>Verify transaction details before confirming</span>
        </div>
      </div>
    </Card>
  )
}
