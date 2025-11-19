import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DepositForm } from "@/components/deposit-form"
import { WithdrawalForm } from "@/components/withdrawal-form"
import { FundingHistory } from "@/components/funding-history"
import { PaymentMethods } from "@/components/payment-methods"
import { MetricsCard } from "@/components/metrics-card"

export function FundingPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-foreground">💰 Funding</h1>
        <div className="text-sm text-muted-foreground">Manage deposits and withdrawals securely</div>
      </div>

      {/* Funding Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <MetricsCard
          title="Available Balance"
          value="$74,892.50"
          change={{ value: "$5,340", percentage: "+7.7%", isPositive: true }}
        />
        <MetricsCard
          title="Pending Deposits"
          value="$2,500.00"
          change={{ value: "$2,500", percentage: "New", isPositive: true }}
        />
        <MetricsCard
          title="Total Deposited"
          value="$125,450.00"
          change={{ value: "$15,000", percentage: "+13.6%", isPositive: true }}
        />
      </div>

      {/* Main Funding Interface */}
      <Tabs defaultValue="deposit" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-secondary">
          <TabsTrigger value="deposit" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Deposit</TabsTrigger>
          <TabsTrigger value="withdraw" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Withdraw</TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">History</TabsTrigger>
          <TabsTrigger value="methods" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Payment Methods</TabsTrigger>
        </TabsList>

        <TabsContent value="deposit" className="space-y-6 mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <DepositForm />
            <div className="space-y-6">
              <PaymentMethods />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="withdraw" className="space-y-6 mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <WithdrawalForm />
            <div className="space-y-6">
              <FundingHistory />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6 mt-6">
          <FundingHistory />
        </TabsContent>

        <TabsContent value="methods" className="space-y-6 mt-6">
          <PaymentMethods />
        </TabsContent>
      </Tabs>
    </div>
  )
}
