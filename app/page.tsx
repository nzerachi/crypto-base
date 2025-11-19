"use client"

import { useNavigation } from "@/hooks/use-navigation"
import { Sidebar } from "@/components/sidebar"
import { OverviewPage } from "@/components/pages/overview-page"
import { StatisticsPage } from "@/components/pages/statistics-page"
import { MarketPage } from "@/components/pages/market-page"
import { FundingPage } from "@/components/pages/funding-page"
import { YieldVaultsPage } from "@/components/pages/yield-vaults-page"
import { SupportPage } from "@/components/pages/support-page"
import { SettingsPage } from "@/components/pages/settings-page"

export default function Page() {
  const { currentSection } = useNavigation()

  const renderCurrentPage = () => {
    switch (currentSection) {
      case "overview":
        return <OverviewPage />
      case "statistics":
        return <StatisticsPage />
      case "market":
        return <MarketPage />
      case "funding":
        return <FundingPage />
      case "yield-vaults":
        return <YieldVaultsPage />
      case "support":
        return <SupportPage />
      case "settings":
        return <SettingsPage />
      default:
        return <OverviewPage />
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="p-6">
          {renderCurrentPage()}
        </main>
      </div>
    </div>
  )
}
