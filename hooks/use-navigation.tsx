"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { useAppState } from "./use-app-state"

type NavigationSection = "overview" | "statistics" | "market" | "funding" | "yield-vaults" | "support" | "settings"

interface NavigationContextType {
  currentSection: NavigationSection
  setCurrentSection: (section: NavigationSection) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [currentSection, setCurrentSection] = useState<NavigationSection>("overview")

  return (
    <NavigationContext.Provider value={{ currentSection, setCurrentSection }}>{children}</NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error("useNavigation must be used within a NavigationProvider")
  }
  return context
}
