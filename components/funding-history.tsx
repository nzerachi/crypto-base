import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle } from "lucide-react"

const fundingHistory = [
  {
    id: "1",
    type: "deposit",
    method: "Credit Card",
    asset: "USD",
    amount: "5,000.00",
    fee: "125.00",
    status: "completed",
    timestamp: "2024-01-15 14:30",
    txHash: "0x1234...5678",
  },
  {
    id: "2",
    type: "withdrawal",
    method: "Ethereum",
    asset: "ETH",
    amount: "1.25",
    fee: "0.005",
    status: "pending",
    timestamp: "2024-01-14 09:15",
    txHash: "0xabcd...efgh",
  },
  {
    id: "3",
    type: "deposit",
    method: "Bank Transfer",
    asset: "USD",
    amount: "10,000.00",
    fee: "0.00",
    status: "completed",
    timestamp: "2024-01-12 16:45",
    txHash: null,
  },
  {
    id: "4",
    type: "withdrawal",
    method: "Bitcoin",
    asset: "BTC",
    amount: "0.5",
    fee: "0.0005",
    status: "failed",
    timestamp: "2024-01-10 11:20",
    txHash: "0x9876...5432",
  },
  {
    id: "5",
    type: "deposit",
    method: "Crypto",
    asset: "USDC",
    amount: "2,500.00",
    fee: "0.00",
    status: "completed",
    timestamp: "2024-01-08 13:10",
    txHash: "0xdef0...1234",
  },
]

export function FundingHistory() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4" />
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

  const getTypeIcon = (type: string) => {
    return type === "deposit" ? (
      <ArrowDownLeft className="h-4 w-4 text-green-500" />
    ) : (
      <ArrowUpRight className="h-4 w-4 text-red-500" />
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Funding History</h3>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost">
            All
          </Button>
          <Button size="sm" variant="ghost">
            Deposits
          </Button>
          <Button size="sm" variant="ghost">
            Withdrawals
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {fundingHistory.map((transaction) => (
          <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg bg-background/50">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {getTypeIcon(transaction.type)}
                {getStatusIcon(transaction.status)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium capitalize">{transaction.type}</span>
                  <span className="text-sm text-muted-foreground">via {transaction.method}</span>
                </div>
                <div className="text-sm text-muted-foreground">{transaction.timestamp}</div>
                {transaction.txHash && (
                  <div className="text-xs text-muted-foreground font-mono">{transaction.txHash}</div>
                )}
              </div>
            </div>

            <div className="text-right">
              <div className="font-medium">
                {transaction.amount} {transaction.asset}
              </div>
              <div className="text-sm text-muted-foreground">
                Fee: {transaction.fee} {transaction.asset}
              </div>
            </div>

            <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <Button variant="ghost" size="sm">
          Load More
        </Button>
      </div>
    </Card>
  )
}
