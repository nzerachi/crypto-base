import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, SlidersHorizontal } from "lucide-react"

export function VaultFilters() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search vaults..." className="pl-10 bg-transparent" />
      </div>

      <div className="flex gap-2">
        <Select>
          <SelectTrigger className="w-32 bg-transparent">
            <SelectValue placeholder="Risk" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risk</SelectItem>
            <SelectItem value="low">Low Risk</SelectItem>
            <SelectItem value="medium">Medium Risk</SelectItem>
            <SelectItem value="high">High Risk</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-32 bg-transparent">
            <SelectValue placeholder="Asset" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Assets</SelectItem>
            <SelectItem value="eth">ETH</SelectItem>
            <SelectItem value="btc">BTC</SelectItem>
            <SelectItem value="usdc">USDC</SelectItem>
            <SelectItem value="dai">DAI</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-32 bg-transparent">
            <SelectValue placeholder="APY" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All APY</SelectItem>
            <SelectItem value="high">High to Low</SelectItem>
            <SelectItem value="low">Low to High</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <SlidersHorizontal className="h-4 w-4" />
          More
        </Button>
      </div>
    </div>
  )
}
