import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Banknote, Plus, MoreHorizontal } from "lucide-react"

const paymentMethods = [
  {
    id: "1",
    type: "card",
    name: "Visa ****1234",
    details: "Expires 12/25",
    isDefault: true,
    isVerified: true,
  },
  {
    id: "2",
    type: "card",
    name: "Mastercard ****5678",
    details: "Expires 08/26",
    isDefault: false,
    isVerified: true,
  },
  {
    id: "3",
    type: "bank",
    name: "Chase Bank ****9012",
    details: "Checking Account",
    isDefault: false,
    isVerified: true,
  },
  {
    id: "4",
    type: "bank",
    name: "Bank of America ****3456",
    details: "Savings Account",
    isDefault: false,
    isVerified: false,
  },
]

export function PaymentMethods() {
  const getMethodIcon = (type: string) => {
    return type === "card" ? <CreditCard className="h-5 w-5" /> : <Banknote className="h-5 w-5" />
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Payment Methods</h3>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Add Method
        </Button>
      </div>

      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <div key={method.id} className="flex items-center justify-between p-4 rounded-lg bg-background/50">
            <div className="flex items-center gap-4">
              {getMethodIcon(method.type)}
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{method.name}</span>
                  {method.isDefault && (
                    <Badge variant="secondary" className="text-xs">
                      Default
                    </Badge>
                  )}
                  {method.isVerified ? (
                    <Badge className="bg-green-500/10 text-green-500 text-xs">Verified</Badge>
                  ) : (
                    <Badge className="bg-yellow-500/10 text-yellow-500 text-xs">Pending</Badge>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{method.details}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!method.isDefault && (
                <Button size="sm" variant="ghost">
                  Set Default
                </Button>
              )}
              <Button size="sm" variant="ghost" className="p-2">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
