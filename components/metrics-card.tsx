import { Card } from "@/components/ui/card"
import type React from "react"

interface MetricsCardProps {
  title: string
  value: string
  change: {
    value: string
    percentage: string
    isPositive: boolean
  }
  chart?: React.ReactNode
}

export function MetricsCard({ title, value, change, chart }: MetricsCardProps) {
  return (
    <Card className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <span className={change.isPositive ? "text-success text-lg" : "text-error text-lg"}>
          {change.isPositive ? "📈" : "📉"}
        </span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`text-sm font-medium ${change.isPositive ? "text-success" : "text-error"}`}>
              {change.isPositive ? "+" : ""}{change.percentage}
            </span>
            <span className="text-xs text-muted-foreground">{change.value}</span>
          </div>
        </div>
        {chart}
      </div>
    </Card>
  )
}
