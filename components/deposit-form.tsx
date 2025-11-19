"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Banknote, Smartphone, Shield } from 'lucide-react'

const paymentMethods = [
  { id: "card", name: "Credit/Debit Card", icon: CreditCard, fee: "2.5%", time: "Instant" },
  { id: "bank", name: "Bank Transfer", icon: Banknote, fee: "Free", time: "1-3 days" },
  { id: "crypto", name: "Crypto Deposit", icon: Smartphone, fee: "Network fee", time: "10-30 min" },
]

export function DepositForm() {
  const [depositAmount, setDepositAmount] = useState("")
  const [selectedMethod, setSelectedMethod] = useState("card")

  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Deposit Funds</h3>
        <p className="text-sm text-muted-foreground">Add funds to your Vaultify account</p>
      </div>

      <Tabs defaultValue="card" value={selectedMethod} onValueChange={setSelectedMethod} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-secondary">
          {paymentMethods.map((method) => {
            const Icon = method.icon
            return (
              <TabsTrigger 
                key={method.id} 
                value={method.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2"
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline text-xs">{method.name.split(" ")[0]}</span>
              </TabsTrigger>
            )
          })}
        </TabsList>

        <TabsContent value="card" className="space-y-4 mt-4">
          <div className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">Credit/Debit Card</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">Fee: 2.5%</div>
              <div className="text-xs text-muted-foreground">Instant</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-foreground">Amount (USD)</Label>
              <Input 
                id="amount" 
                placeholder="0.00" 
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="card-number" className="text-foreground">Card Number</Label>
              <Input id="card-number" placeholder="1234 5678 9012 3456" className="bg-background border-border text-foreground placeholder:text-muted-foreground" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry" className="text-foreground">Expiry Date</Label>
                <Input id="expiry" placeholder="MM/YY" className="bg-background border-border text-foreground placeholder:text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv" className="text-foreground">CVV</Label>
                <Input id="cvv" placeholder="123" className="bg-background border-border text-foreground placeholder:text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardholder" className="text-foreground">Cardholder Name</Label>
              <Input id="cardholder" placeholder="John Doe" className="bg-background border-border text-foreground placeholder:text-muted-foreground" />
            </div>

            <div className="flex items-center gap-2 p-3 bg-info/10 rounded-lg border border-info/20">
              <Shield className="h-4 w-4 text-info flex-shrink-0" />
              <span className="text-sm text-info">Your payment is secured with 256-bit SSL encryption</span>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Deposit ${depositAmount || "0.00"}
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="bank" className="space-y-4 mt-4">
          <div className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border">
            <div className="flex items-center gap-2">
              <Banknote className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">Bank Transfer</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">Fee: Free</div>
              <div className="text-xs text-muted-foreground">1-3 business days</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bank-amount" className="text-foreground">Amount (USD)</Label>
              <Input 
                id="bank-amount" 
                placeholder="0.00" 
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bank-account" className="text-foreground">Select Bank Account</Label>
              <Select>
                <SelectTrigger className="bg-background border-border text-foreground">
                  <SelectValue placeholder="Choose bank account" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chase">Chase Bank ****1234</SelectItem>
                  <SelectItem value="bofa">Bank of America ****5678</SelectItem>
                  <SelectItem value="wells">Wells Fargo ****9012</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Initiate Bank Transfer</Button>
          </div>
        </TabsContent>

        <TabsContent value="crypto" className="space-y-4 mt-4">
          <div className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border">
            <div className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">Crypto Deposit</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">Fee: Network fee</div>
              <div className="text-xs text-muted-foreground">10-30 minutes</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="crypto-select" className="text-foreground">Select Cryptocurrency</Label>
              <Select>
                <SelectTrigger className="bg-background border-border text-foreground">
                  <SelectValue placeholder="Choose cryptocurrency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="btc">Bitcoin (BTC)</SelectItem>
                  <SelectItem value="eth">Ethereum (ETH)</SelectItem>
                  <SelectItem value="usdt">Tether (USDT)</SelectItem>
                  <SelectItem value="usdc">USD Coin (USDC)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="p-4 bg-secondary rounded-lg border border-border">
              <div className="text-sm font-semibold text-foreground mb-2">Deposit Address</div>
              <div className="font-mono text-xs break-all bg-background p-3 rounded border border-border text-muted-foreground">
                0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4
              </div>
              <div className="text-xs text-muted-foreground mt-2">
                Only send ETH to this address. Sending other tokens may result in permanent loss.
              </div>
            </div>

            <Button variant="outline" className="w-full border-border hover:bg-secondary text-foreground">Generate New Address</Button>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  )
}
