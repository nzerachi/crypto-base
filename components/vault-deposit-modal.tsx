import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Info } from "lucide-react"

interface VaultDepositModalProps {
  isOpen: boolean
  onClose: () => void
  vault: {
    name: string
    apy: number
    risk: string
    assets: string[]
    minDeposit: string
  }
}

export function VaultDepositModal({ isOpen, onClose, vault }: VaultDepositModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Deposit to {vault.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-4 bg-background/50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Current APY</span>
              <span className="text-green-500 font-bold">{vault.apy}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Risk Level</span>
              <Badge
                className={vault.risk === "Low" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"}
              >
                {vault.risk}
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="deposit" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="deposit">Deposit</TabsTrigger>
              <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
            </TabsList>

            <TabsContent value="deposit" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="deposit-amount">Amount ({vault.assets[0]})</Label>
                <div className="relative">
                  <Input id="deposit-amount" placeholder="0.00" type="number" />
                  <Button size="sm" variant="ghost" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    Max
                  </Button>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Available: 2.45 {vault.assets[0]}</span>
                  <span>Min: {vault.minDeposit}</span>
                </div>
              </div>

              <div className="p-3 bg-blue-500/10 rounded-lg">
                <div className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-blue-500 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium text-blue-500 mb-1">Deposit Info</div>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Deposits are locked for 24 hours</li>
                      <li>• Rewards are compounded automatically</li>
                      <li>• No deposit fees</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex justify-between text-sm mb-2">
                  <span>You're depositing:</span>
                  <span>0.00 {vault.assets[0]}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Estimated yearly earnings:</span>
                  <span className="text-green-500">0.00 {vault.assets[0]}</span>
                </div>
              </div>

              <Button className="w-full">Confirm Deposit</Button>
            </TabsContent>

            <TabsContent value="withdraw" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="withdraw-amount">Amount ({vault.assets[0]})</Label>
                <div className="relative">
                  <Input id="withdraw-amount" placeholder="0.00" type="number" />
                  <Button size="sm" variant="ghost" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    Max
                  </Button>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Deposited: 0.00 {vault.assets[0]}</span>
                  <span>Earned: 0.00 {vault.assets[0]}</span>
                </div>
              </div>

              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium text-yellow-500 mb-1">Withdrawal Notice</div>
                    <p className="text-muted-foreground">Early withdrawal within 24 hours incurs a 0.5% fee</p>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-transparent" variant="outline">
                Confirm Withdrawal
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
