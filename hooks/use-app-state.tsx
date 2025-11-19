"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type NetworkType = "ethereum" | "polygon" | "bsc" | "arbitrum" | "optimism" | "avalanche"

export interface NetworkConfig {
  id: NetworkType
  name: string
  icon: string
  rpcUrl: string
  chainId: number
  explorer: string
  nativeToken: string
}

export const NETWORKS: Record<NetworkType, NetworkConfig> = {
  ethereum: {
    id: "ethereum",
    name: "Ethereum Mainnet",
    icon: "⟠",
    rpcUrl: "https://eth-mainnet.g.alchemy.com/v2/demo",
    chainId: 1,
    explorer: "https://etherscan.io",
    nativeToken: "ETH",
  },
  polygon: {
    id: "polygon",
    name: "Polygon Network",
    icon: "⬇",
    rpcUrl: "https://polygon-mainnet.g.alchemy.com/v2/demo",
    chainId: 137,
    explorer: "https://polygonscan.com",
    nativeToken: "MATIC",
  },
  bsc: {
    id: "bsc",
    name: "Binance Smart Chain",
    icon: "🟡",
    rpcUrl: "https://bsc-dataseed.binance.org",
    chainId: 56,
    explorer: "https://bscscan.com",
    nativeToken: "BNB",
  },
  arbitrum: {
    id: "arbitrum",
    name: "Arbitrum One",
    icon: "🔵",
    rpcUrl: "https://arb1.arbitrum.io/rpc",
    chainId: 42161,
    explorer: "https://arbiscan.io",
    nativeToken: "ETH",
  },
  optimism: {
    id: "optimism",
    name: "Optimism",
    icon: "🔴",
    rpcUrl: "https://mainnet.optimism.io",
    chainId: 10,
    explorer: "https://optimistic.etherscan.io",
    nativeToken: "ETH",
  },
  avalanche: {
    id: "avalanche",
    name: "Avalanche C-Chain",
    icon: "❄️",
    rpcUrl: "https://api.avax.network/ext/bc/C/rpc",
    chainId: 43114,
    explorer: "https://snowtrace.io",
    nativeToken: "AVAX",
  },
}

interface AppState {
  currentNetwork: NetworkType
  setCurrentNetwork: (network: NetworkType) => void
  getNetworkConfig: () => NetworkConfig
}

const AppStateContext = createContext<AppState | undefined>(undefined)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [currentNetwork, setCurrentNetwork] = useState<NetworkType>("ethereum")

  const getNetworkConfig = () => NETWORKS[currentNetwork]

  return (
    <AppStateContext.Provider
      value={{
        currentNetwork,
        setCurrentNetwork,
        getNetworkConfig,
      }}
    >
      {children}
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const context = useContext(AppStateContext)
  if (context === undefined) {
    throw new Error("useAppState must be used within AppStateProvider")
  }
  return context
}
