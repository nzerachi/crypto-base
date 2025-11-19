"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MetricsCard } from "@/components/metrics-card"
import { VaultCard } from "@/components/vault-card"
import { VaultFilters } from "@/components/vault-filters"
import { VaultPortfolio } from "@/components/vault-portfolio"
import { VaultDepositModal } from "@/components/vault-deposit-modal"

const availableVaults = [
  {
    id: "1",
    name: "ETH Yield Optimizer",
    protocol: "Yearn Finance",
    apy: 8.5,
    tvl: "45.2M",
    risk: "Low" as const,
    strategy: "Automated yield farming across multiple DeFi protocols",
    assets: ["ETH"],
    capacity: 85,
    timelock: "24h",
    minDeposit: "0.01 ETH",
  },
  {
    id: "2",
    name: "USDC Stable Yield",
    protocol: "Compound",
    apy: 12.3,
    tvl: "28.7M",
    risk: "Low" as const,
    strategy: "Lending optimization with stable coin strategies",
    assets: ["USDC"],
    capacity: 65,
    timelock: "Instant",
    minDeposit: "100 USDC",
  },
  {
    id: "3",
    name: "BTC Strategy Vault",
    protocol: "Harvest",
    apy: 6.2,
    tvl: "32.1M",
    risk: "Medium" as const,
    strategy: "Bitcoin yield generation through wrapped BTC protocols",
    assets: ["BTC", "WBTC"],
    capacity: 92,
    timelock: "7 days",
    minDeposit: "0.001 BTC",
  },
  {
    id: "4",
    name: "Multi-Asset Vault",
    protocol: "Balancer",
    apy: 15.7,
    tvl: "18.9M",
    risk: "High" as const,
    strategy: "Liquidity provision across multiple asset pairs",
    assets: ["ETH", "USDC", "DAI"],
    capacity: 45,
    timelock: "3 days",
    minDeposit: "0.1 ETH",
  },
  {
    id: "5",
    name: "DAI Savings Vault",
    protocol: "MakerDAO",
    apy: 11.8,
    tvl: "22.4M",
    risk: "Low" as const,
    strategy: "DAI Savings Rate optimization with additional yield strategies",
    assets: ["DAI"],
    capacity: 78,
    timelock: "Instant",
    minDeposit: "50 DAI",
  },
  {
    id: "6",
    name: "MATIC Rewards Pool",
    protocol: "Aave",
    apy: 18.2,
    tvl: "15.6M",
    risk: "Medium" as const,
    strategy: "Polygon network staking and lending rewards",
    assets: ["MATIC"],
    capacity: 55,
    timelock: "14 days",
    minDeposit: "100 MATIC",
  },
]

const userVaults = [
  {
    ...availableVaults[0],
    userDeposit: "$6,890.25",
  },
  {
    ...availableVaults[1],
    userDeposit: "$5,125.40",
  },
]

export function YieldVaultsPage() {
  const [selectedVault, setSelectedVault] = useState<typeof availableVaults[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">🏦 Yield Vaults</h1>
          <div className="text-sm text-muted-foreground">Discover and invest in yield farming opportunities</div>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          ➕ New Vault
        </Button>
      </div>

      {/* Portfolio Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <MetricsCard
          title="Total Invested"
          value="$124,890"
          change={{ value: "$8,900", percentage: "+7.7%", isPositive: true }}
        />
        <MetricsCard
          title="Current APY"
          value="9.2%"
          change={{ value: "+0.5%", percentage: "vs last week", isPositive: true }}
        />
        <MetricsCard
          title="Accrued Yield"
          value="$12,450.50"
          change={{ value: "$1,340", percentage: "+12.1%", isPositive: true }}
        />
        <MetricsCard
          title="Active Vaults"
          value="5"
          change={{ value: "All healthy", percentage: "100%", isPositive: true }}
        />
      </div>

      <Tabs defaultValue="available" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="available">Available Vaults</TabsTrigger>
          <TabsTrigger value="portfolio">My Portfolio</TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-6">
          <VaultFilters />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {availableVaults.map((vault) => (
              <div
                key={vault.id}
                onClick={() => {
                  setSelectedVault(vault)
                  setIsModalOpen(true)
                }}
              >
                <VaultCard vault={vault} />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-6">
          <VaultPortfolio />

          <div className="grid gap-6 md:grid-cols-2">
            {userVaults.map((vault) => (
              <VaultCard key={vault.id} vault={vault} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {selectedVault && (
        <VaultDepositModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setSelectedVault(null)
          }}
          vault={selectedVault}
        />
      )}
    </div>
  )
}
