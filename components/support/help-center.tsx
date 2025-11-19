import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, MessageCircle, Book, Shield, CreditCard, Users, ChevronRight } from "lucide-react"

const helpCategories = [
  {
    icon: CreditCard,
    title: "Deposits & Withdrawals",
    description: "Learn about funding your account",
    articles: 12,
  },
  {
    icon: Shield,
    title: "Security & Verification",
    description: "Account security and KYC process",
    articles: 8,
  },
  {
    icon: Users,
    title: "Yield Vaults",
    description: "Understanding vault strategies",
    articles: 15,
  },
  {
    icon: Book,
    title: "Trading",
    description: "Market trading and orders",
    articles: 10,
  },
]

const popularArticles = [
  "How to deposit funds using a credit card",
  "Setting up two-factor authentication",
  "Understanding yield vault risks",
  "How to withdraw your earnings",
  "Troubleshooting failed transactions",
]

export function HelpCenter() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold">How can we help you?</h2>
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search for help..." className="pl-10 bg-transparent" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {helpCategories.map((category, index) => {
          const Icon = category.icon
          return (
            <Card key={index} className="p-6 hover:bg-background/80 transition-colors cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{category.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                  <div className="text-xs text-muted-foreground">{category.articles} articles</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </Card>
          )
        })}
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Popular Articles</h3>
        <div className="space-y-3">
          {popularArticles.map((article, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 hover:bg-background/50 rounded cursor-pointer"
            >
              <span className="text-sm">{article}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6 text-center">
          <MessageCircle className="h-8 w-8 mx-auto mb-3 text-blue-500" />
          <h3 className="font-semibold mb-2">Live Chat</h3>
          <p className="text-sm text-muted-foreground mb-4">Get instant help from our support team</p>
          <Button className="w-full">Start Chat</Button>
        </Card>

        <Card className="p-6 text-center">
          <Users className="h-8 w-8 mx-auto mb-3 text-green-500" />
          <h3 className="font-semibold mb-2">Community</h3>
          <p className="text-sm text-muted-foreground mb-4">Join our Discord community</p>
          <Button variant="outline" className="w-full bg-transparent">
            Join Discord
          </Button>
        </Card>
      </div>
    </div>
  )
}
