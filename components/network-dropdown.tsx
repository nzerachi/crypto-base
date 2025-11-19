"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useAppState, NETWORKS } from "@/hooks/use-app-state"

export function NetworkDropdown() {
  const { currentNetwork, setCurrentNetwork } = useAppState()
  const [isOpen, setIsOpen] = useState(false)

  const networkList = Object.values(NETWORKS)
  const selectedNetwork = NETWORKS[currentNetwork]

  const handleNetworkChange = (networkId: typeof currentNetwork) => {
    setCurrentNetwork(networkId)
    setIsOpen(false)
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          className="gap-2 bg-card hover:bg-secondary border-border"
        >
          <span className="text-lg">{selectedNetwork.icon}</span>
          <span className="hidden sm:inline text-sm font-medium">{selectedNetwork.name}</span>
          <span className="text-sm">▼</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {networkList.map((network) => (
          <DropdownMenuItem
            key={`network-${network.id}`}
            onClick={() => handleNetworkChange(network.id)}
            className="flex items-center justify-between cursor-pointer py-2 px-2"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg w-6">{network.icon}</span>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{network.name}</span>
                <span className="text-xs text-muted-foreground">Chain ID: {network.chainId}</span>
              </div>
            </div>
            {currentNetwork === network.id && (
              <span className="text-primary text-lg">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
