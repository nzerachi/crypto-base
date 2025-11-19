"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Shield, Clock } from 'lucide-react'

export function WithdrawalForm() {
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [selectedAsset, setSelectedAsset] = useState("")
  const [twoFACode, setTwoFACode] = useState("")

  const assetBalances: Record<string, { amount: string; value: string }> = {
    eth: { amount: "2.45", value: "$6,890.25" },
    btc: { amount: "0.15", value: "$6,487.50" },
    usdc: { amount: "8,450", value: "$8,450.00" },
  }

  const networkFees: Record<string, { network: string; fee: string }> = {
    ethereum: { network: "Ethereum (ERC-20)", fee: "~$15" },
    polygon: { network: "Polygon", fee: "~$0.01" },
    arbitrum: { network: "Arbitrum", fee: "~$2" },
  }

  const handleMaxClick = () => {
    if (selectedAsset === "eth") setWithdrawAmount("2.45")
    else if (selectedAsset === "btc") setWithdrawAmount("0.15")
    else if (selectedAsset === "usdc") setWithdrawAmount("8450")
  }

  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Withdraw Funds</h3>
        <p className="text-sm text-muted-foreground">Transfer funds from your Vaultify account</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="withdraw-asset" className="text-foreground">Select Asset</Label>
          <Select value={selectedAsset} onValueChange={setSelectedAsset}>
            <SelectTrigger className="bg-background border-border text-foreground">
              <SelectValue placeholder="Choose asset to withdraw" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="eth">Ethereum (ETH) - 2.45 ETH</SelectItem>
              <SelectItem value="btc">Bitcoin (BTC) - 0.15 BTC</SelectItem>
              <SelectItem value="usdc">USD Coin (USDC) - 8,450 USDC</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="withdraw-address" className="text-foreground">Withdrawal Address</Label>
          <Input 
            id="withdraw-address" 
            placeholder="Enter wallet address"
            className="bg-background border-border text-foreground placeholder:text-muted-foreground"
          />
          <div className="text-xs text-muted-foreground">
            Double-check the address. Transactions cannot be reversed.
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="withdraw-amount" className="text-foreground">Amount</Label>
          <div className="relative">
            <Input 
              id="withdraw-amount" 
              placeholder="0.00" 
              type="number"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="bg-background border-border text-foreground placeholder:text-muted-foreground pr-12"
            />
            <Button 
              size="sm" 
              variant="ghost" 
              onClick={handleMaxClick}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 text-primary hover:bg-secondary"
            >
              Max
            </Button>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Available: {selectedAsset && assetBalances[selectedAsset]?.amount} {selectedAsset?.toUpperCase()}</span>
            <span>{selectedAsset && assetBalances[selectedAsset]?.value}</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="network" className="text-foreground">Network</Label>
          <Select>
            <SelectTrigger className="bg-background border-border text-foreground">
              <SelectValue placeholder="Select network" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(networkFees).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  {value.network} - Fee: {value.fee}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <div className="font-semibold text-warning mb-1">Important Notice</div>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Minimum withdrawal: 0.01 {selectedAsset?.toUpperCase() || "ETH"}</li>
                <li>• Processing time: 10-30 minutes</li>
                <li>• Network fee will be deducted from withdrawal amount</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="2fa-code" className="text-foreground">2FA Code</Label>
          <Input 
            id="2fa-code" 
            placeholder="Enter 6-digit code" 
            maxLength={6}
            value={twoFACode}
            onChange={(e) => setTwoFACode(e.target.value)}
            className="bg-background border-border text-foreground placeholder:text-muted-foreground"
          />
          <div className="flex items-center gap-2 text-xs text-info">
            <Shield className="h-3 w-3" />
            <span>Two-factor authentication required for withdrawals</span>
          </div>
        </div>

        <div className="pt-4 border-t border-border space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Amount:</span>
            <span className="text-foreground font-medium">{withdrawAmount || "0.00"} {selectedAsset?.toUpperCase() || "ETH"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Network Fee:</span>
            <span className="text-foreground font-medium">~0.005 {selectedAsset?.toUpperCase() || "ETH"}</span>
          </div>
          <div className="flex justify-between font-semibold text-foreground">
            <span>You'll Receive:</span>
            <span>{(parseFloat(withdrawAmount || "0") - 0.005).toFixed(4)} {selectedAsset?.toUpperCase() || "ETH"}</span>
          </div>
        </div>

        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          disabled={!withdrawAmount || !selectedAsset || twoFACode.length !== 6}
        >
          <Clock className="h-4 w-4 mr-2" />
          Confirm Withdrawal
        </Button>
      </div>
    </Card>
  )
}
