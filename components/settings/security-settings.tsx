import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Shield, Smartphone, Key, Globe, Clock } from "lucide-react"

const loginHistory = [
  { location: "New York, US", device: "Chrome on Windows", time: "2 hours ago", status: "current" },
  { location: "New York, US", device: "Mobile App", time: "1 day ago", status: "success" },
  { location: "London, UK", device: "Safari on Mac", time: "3 days ago", status: "failed" },
  { location: "New York, US", device: "Chrome on Windows", time: "1 week ago", status: "success" },
]

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Two-Factor Authentication</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5" />
              <div>
                <div className="font-medium">Authenticator App</div>
                <div className="text-sm text-muted-foreground">Use Google Authenticator or similar</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-green-500/10 text-green-500">Enabled</Badge>
              <Switch checked />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5" />
              <div>
                <div className="font-medium">SMS Authentication</div>
                <div className="text-sm text-muted-foreground">Receive codes via text message</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-gray-500/10 text-gray-500">Disabled</Badge>
              <Switch />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Key className="h-5 w-5" />
              <div>
                <div className="font-medium">Hardware Security Key</div>
                <div className="text-sm text-muted-foreground">Use YubiKey or similar device</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-gray-500/10 text-gray-500">Not Set</Badge>
              <Button size="sm" variant="outline" className="bg-transparent">
                Setup
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">API Keys</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div>
              <div className="font-medium">Trading API Key</div>
              <div className="text-sm text-muted-foreground font-mono">ak_live_***************4567</div>
              <div className="text-xs text-muted-foreground mt-1">Created: Jan 15, 2024</div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="bg-transparent">
                Edit
              </Button>
              <Button size="sm" variant="outline" className="bg-transparent text-red-500">
                Revoke
              </Button>
            </div>
          </div>

          <Button className="w-full">Generate New API Key</Button>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Login History</h3>
        <div className="space-y-3">
          {loginHistory.map((login, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="font-medium">{login.location}</div>
                  <div className="text-sm text-muted-foreground">{login.device}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-sm">{login.time}</span>
                </div>
                <Badge
                  className={
                    login.status === "current"
                      ? "bg-blue-500/10 text-blue-500"
                      : login.status === "success"
                        ? "bg-green-500/10 text-green-500"
                        : "bg-red-500/10 text-red-500"
                  }
                >
                  {login.status === "current" ? "Current" : login.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
