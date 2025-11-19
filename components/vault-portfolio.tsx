import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, MoreHorizontal } from "lucide-react"

const userVaults = [
  {
    id: "1",
    name: "ETH Yield Optimizer",
    protocol: "Yearn Finance",
    deposited: "2.45 ETH",
    value: "$6,890.25",
    earned: "$245.80",
    apy: 8.5,
    change: 2.4,
    status: "Active",
  },
  {
    id: "2",
    name: "USDC Stable Yield",
    protocol: "Compound",
    deposited: "5,000 USDC",
    value: "$5,125.40",
    earned: "$125.40",
    apy: 12.3,
    change: 0.8,
    status: "Active",
  },
  {
    id: "3",
    name: "BTC Strategy Vault",
    protocol: "Harvest",
    deposited: "0.15 BTC",
    value: "$6,487.50",
    earned: "$87.50",
    apy: 6.2,
    change: -1.2,
    status: "Pending",
  },
]

export function VaultPortfolio() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Your Vault Positions</h3>
        <Button size="sm" variant="ghost">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {userVaults.map((vault) => (
          <div key={vault.id} className="flex items-center justify-between p-4 rounded-lg bg-background/50">
            <div className="flex items-center gap-4">
              <div>
                <div className="font-medium">{vault.name}</div>
                <div className="text-sm text-muted-foreground">{vault.protocol}</div>
              </div>
            </div>

            <div className="text-right">
              <div className="font-medium">{vault.deposited}</div>
              <div className="text-sm text-muted-foreground">{vault.value}</div>
            </div>

            <div className="text-right">
              <div className="font-medium text-green-500">+{vault.earned}</div>
              <div className="text-sm text-muted-foreground">{vault.apy}% APY</div>
            </div>

            <div className="text-right">
              <div className={`flex items-center gap-1 ${vault.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                {vault.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                <span>{Math.abs(vault.change)}%</span>
              </div>
              <Badge
                className={
                  vault.status === "Active" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                }
              >
                {vault.status}
              </Badge>
            </div>

            <Button size="sm" variant="ghost" className="p-2">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
