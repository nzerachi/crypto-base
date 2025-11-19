import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const allocations = [
  { asset: "Ethereum (ETH)", percentage: 35, value: "$26,212", color: "bg-blue-500" },
  { asset: "Bitcoin (BTC)", percentage: 25, value: "$18,723", color: "bg-orange-500" },
  { asset: "USDC Stablecoin", percentage: 20, value: "$14,978", color: "bg-green-500" },
  { asset: "Polygon (MATIC)", percentage: 12, value: "$8,987", color: "bg-purple-500" },
  { asset: "Avalanche (AVAX)", percentage: 8, value: "$5,992", color: "bg-red-500" },
]

export function PortfolioAllocation() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Portfolio Allocation</h3>
      <div className="space-y-4">
        {allocations.map((allocation, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${allocation.color}`} />
                <span className="font-medium">{allocation.asset}</span>
              </div>
              <div className="text-right">
                <div className="font-medium">{allocation.percentage}%</div>
                <div className="text-sm text-muted-foreground">{allocation.value}</div>
              </div>
            </div>
            <Progress value={allocation.percentage} className="h-2" />
          </div>
        ))}
      </div>
    </Card>
  )
}
