import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react"

const marketStats = [
  {
    title: "Market Cap",
    value: "$1.85T",
    change: "+2.4%",
    isPositive: true,
    icon: DollarSign,
  },
  {
    title: "24h Volume",
    value: "$89.2B",
    change: "+15.7%",
    isPositive: true,
    icon: Activity,
  },
  {
    title: "BTC Dominance",
    value: "45.8%",
    change: "-0.3%",
    isPositive: false,
    icon: TrendingUp,
  },
  {
    title: "Fear & Greed",
    value: "72",
    change: "Greed",
    isPositive: true,
    icon: TrendingDown,
  },
]

export function MarketStats() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {marketStats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Icon className="h-5 w-5 text-muted-foreground" />
              <div className={`text-sm ${stat.isPositive ? "text-green-500" : "text-red-500"}`}>{stat.change}</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.title}</div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
