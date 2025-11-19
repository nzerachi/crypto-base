"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useNavigation } from "@/hooks/use-navigation"
import { ThemeToggle } from "@/components/theme-toggle"

export function Sidebar() {
  const { currentSection, setCurrentSection } = useNavigation()

  const menuItems = [
    { id: "overview" as const, label: "📊 Dashboard" },
    { id: "statistics" as const, label: "📈 Statistics & Income" },
    { id: "market" as const, label: "🌐 Market" },
    { id: "funding" as const, label: "💰 Funding" },
    { id: "yield-vaults" as const, label: "🏦 Yield Vaults" },
    { id: "support" as const, label: "🆘 Support" },
    { id: "settings" as const, label: "⚙️ Settings" },
  ]

  return (
    <aside className="border-r border-border bg-card/50 backdrop-blur sticky top-0 h-screen overflow-y-auto">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-border px-6 sticky top-0 bg-card">
        <span className="text-2xl">💎</span>
        <span className="font-bold text-lg">Vaultify</span>
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <Input 
          placeholder="Search..." 
          className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {/* Navigation */}
      <nav className="space-y-2 px-2 pb-6">
        {menuItems.map((item) => {
          const isActive = currentSection === item.id

          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              className="w-full justify-start gap-2 text-foreground hover:bg-secondary"
              onClick={() => setCurrentSection(item.id)}
            >
              <span className="text-sm font-medium">{item.label}</span>
            </Button>
          )
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-card p-4 space-y-2">
        <ThemeToggle />
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-2 text-foreground hover:bg-destructive hover:text-destructive-foreground"
        >
          <span>🚪</span>
          <span className="text-sm">Logout</span>
        </Button>
      </div>
    </aside>
  )
}
