import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Clock } from "lucide-react"

interface VaultCardProps {
  vault: {
    id: string
    name: string
    protocol: string
    apy: number
    tvl: string
    risk: "Low" | "Medium" | "High"
    strategy: string
    assets: string[]
    capacity: number
    timelock: string
    userDeposit?: string
  }
}

export function VaultCard({ vault }: VaultCardProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low":
        return "bg-green-500/10 text-green-500"
      case "Medium":
        return "bg-yellow-500/10 text-yellow-500"
      case "High":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  return (
    <Card className="p-6 hover:bg-background/80 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg">{vault.name}</h3>
          <p className="text-sm text-muted-foreground">{vault.protocol}</p>
        </div>
        <Badge className={getRiskColor(vault.risk)}>{vault.risk} Risk</Badge>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-2xl font-bold text-green-500">{vault.apy}%</div>
            <div className="text-sm text-muted-foreground">APY</div>
          </div>
          <div>
            <div className="text-lg font-semibold">${vault.tvl}</div>
            <div className="text-sm text-muted-foreground">TVL</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Capacity</span>
            <span>{vault.capacity}%</span>
          </div>
          <Progress value={vault.capacity} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Strategy</div>
          <div className="text-sm text-muted-foreground">{vault.strategy}</div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{vault.assets.join(", ")}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{vault.timelock}</span>
          </div>
        </div>

        {vault.userDeposit && (
          <div className="p-3 bg-blue-500/10 rounded-lg">
            <div className="text-sm font-medium text-blue-500">Your Position</div>
            <div className="text-lg font-bold">{vault.userDeposit}</div>
          </div>
        )}

        <div className="flex gap-2">
          <Button className="flex-1">{vault.userDeposit ? "Manage" : "Deposit"}</Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            Details
          </Button>
        </div>
      </div>
    </Card>
  )
}
