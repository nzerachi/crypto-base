import './globals.css'
import { Inter } from 'next/font/google';
import type React from "react";
import { AppStateProvider } from "@/hooks/use-app-state";
import { NavigationProvider } from "@/hooks/use-navigation";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Crypto Dashboard - Vaultify",
  description: "Professional cryptocurrency trading and yield farming platform",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} bg-background text-foreground`}>
        <ThemeProvider
          attribute="class" 
          defaultTheme="dark" 
          enableSystem
          disableTransitionOnChange
          >
          <AppStateProvider>
          <NavigationProvider>
            {children}
          </NavigationProvider>
        </AppStateProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
