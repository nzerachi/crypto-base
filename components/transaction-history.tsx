import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownLeft, Repeat } from "lucide-react"

const transactions = [
  {
    id: "1",
    type: "deposit",
    asset: "ETH",
    amount: "2.5",
    value: "$4,250",
    status: "completed",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    type: "yield",
    asset: "USDC",
    amount: "125.50",
    value: "$125.50",
    status: "completed",
    timestamp: "1 day ago",
  },
  {
    id: "3",
    type: "withdraw",
    asset: "BTC",
    amount: "0.15",
    value: "$6,450",
    status: "pending",
    timestamp: "2 days ago",
  },
  {
    id: "4",
    type: "deposit",
    asset: "MATIC",
    amount: "1,500",
    value: "$1,200",
    status: "completed",
    timestamp: "3 days ago",
  },
  {
    id: "5",
    type: "yield",
    asset: "DAI",
    amount: "89.25",
    value: "$89.25",
    status: "completed",
    timestamp: "5 days ago",
  },
]

export function TransactionHistory() {
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft className="h-4 w-4 text-green-500" />
      case "withdraw":
        return <ArrowUpRight className="h-4 w-4 text-red-500" />
      case "yield":
        return <Repeat className="h-4 w-4 text-blue-500" />
      default:
        return <Repeat className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500"
      case "failed":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
      <div className="space-y-4">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
            <div className="flex items-center gap-3">
              {getTransactionIcon(tx.type)}
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium capitalize">{tx.type}</span>
                  <span className="text-sm text-muted-foreground">{tx.asset}</span>
                </div>
                <div className="text-sm text-muted-foreground">{tx.timestamp}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium">
                {tx.amount} {tx.asset}
              </div>
              <div className="text-sm text-muted-foreground">{tx.value}</div>
            </div>
            <Badge className={getStatusColor(tx.status)}>{tx.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}
