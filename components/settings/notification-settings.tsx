import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Bell, Mail, Smartphone, DollarSign, TrendingUp, Shield } from "lucide-react"

const notificationCategories = [
  {
    icon: DollarSign,
    title: "Trading & Orders",
    description: "Order fills, price alerts, and trading notifications",
    settings: [
      { id: "order-fills", label: "Order fills", email: true, push: true, sms: false },
      { id: "price-alerts", label: "Price alerts", email: true, push: true, sms: true },
      { id: "margin-calls", label: "Margin calls", email: true, push: true, sms: true },
    ],
  },
  {
    icon: TrendingUp,
    title: "Portfolio & Yields",
    description: "Vault performance, earnings, and portfolio updates",
    settings: [
      { id: "yield-earnings", label: "Yield earnings", email: true, push: false, sms: false },
      { id: "vault-updates", label: "Vault strategy updates", email: true, push: false, sms: false },
      { id: "portfolio-summary", label: "Weekly portfolio summary", email: true, push: false, sms: false },
    ],
  },
  {
    icon: Shield,
    title: "Security & Account",
    description: "Login alerts, security updates, and account changes",
    settings: [
      { id: "login-alerts", label: "New login detected", email: true, push: true, sms: true },
      { id: "security-updates", label: "Security updates", email: true, push: true, sms: false },
      { id: "account-changes", label: "Account changes", email: true, push: true, sms: false },
    ],
  },
]

export function NotificationSettings() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Choose how you want to receive notifications about your account activity.
        </p>

        <div className="space-y-6">
          {notificationCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <div key={categoryIndex} className="space-y-4">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5" />
                  <div>
                    <h4 className="font-medium">{category.title}</h4>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="ml-8 space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground">
                    <div>Notification</div>
                    <div className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      Email
                    </div>
                    <div className="flex items-center gap-1">
                      <Bell className="h-4 w-4" />
                      Push
                    </div>
                    <div className="flex items-center gap-1">
                      <Smartphone className="h-4 w-4" />
                      SMS
                    </div>
                  </div>

                  {category.settings.map((setting, settingIndex) => (
                    <div key={settingIndex} className="grid grid-cols-4 gap-4 items-center py-2">
                      <Label htmlFor={setting.id} className="text-sm">
                        {setting.label}
                      </Label>
                      <Switch id={`${setting.id}-email`} checked={setting.email} />
                      <Switch id={`${setting.id}-push`} checked={setting.push} />
                      <Switch id={`${setting.id}-sms`} checked={setting.sms} />
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
