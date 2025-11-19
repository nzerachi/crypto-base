// Data utilities for the crypto dashboard
// This file provides mock data that would normally come from PostgreSQL via API routes

export interface Portfolio {
  totalBalance: number
  totalDeposits: number
  accruedYield: number
  unrealizedPnL: number
}

export interface Token {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  volume24h: number
  marketCap: number
}

export interface VaultData {
  id: string
  name: string
  protocol: string
  apy: number
  tvl: number
  risk: "low" | "medium" | "high"
  deposit: number
  earned: number
}

// Mock portfolio data
export const mockPortfolio: Portfolio = {
  totalBalance: 74892.5,
  totalDeposits: 54892,
  accruedYield: 20000.5,
  unrealizedPnL: 3245.75,
}

// Mock tokens
export const mockTokens: Token[] = [
  { id: "1", symbol: "ETH", name: "Ethereum", price: 2450.5, change24h: 2.35, volume24h: 15.2e9, marketCap: 339e9 },
  { id: "2", symbol: "BTC", name: "Bitcoin", price: 43250.5, change24h: 2.45, volume24h: 28.5e9, marketCap: 847.2e9 },
  { id: "3", symbol: "USDC", name: "USD Coin", price: 1.0, change24h: 0.01, volume24h: 4.2e9, marketCap: 33e9 },
]

// Mock vault data
export const mockVaults: VaultData[] = [
  {
    id: "1",
    name: "ETH Yield Optimizer",
    protocol: "Yearn Finance",
    apy: 8.5,
    tvl: 45.2e6,
    risk: "low",
    deposit: 6890.25,
    earned: 450.5,
  },
  {
    id: "2",
    name: "USDC Stable Yield",
    protocol: "Compound",
    apy: 12.3,
    tvl: 28.7e6,
    risk: "low",
    deposit: 5125.4,
    earned: 325.2,
  },
  {
    id: "3",
    name: "Multi-Asset Vault",
    protocol: "Balancer",
    apy: 15.7,
    tvl: 18.9e6,
    risk: "high",
    deposit: 8450,
    earned: 1200.75,
  },
]

// Format large numbers
export const formatNumber = (num: number, decimals = 2): string => {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

// Format currency
export const formatCurrency = (num: number, decimals = 2): string => {
  return `$${formatNumber(num, decimals)}`
}

// Format percentage
export const formatPercentage = (num: number, decimals = 2): string => {
  return `${formatNumber(num, decimals)}%`
}
