"use client"

import { useState } from "react"
import { Menu } from "lucide-react"

interface TopAppBarProps {
  onMenuClick: () => void
}

export function TopAppBar({ onMenuClick }: TopAppBarProps) {
  const [isOnline, setIsOnline] = useState(true)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-border h-16 flex items-center justify-between px-4">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center justify-center w-8 h-8 bg-primary rounded">
          <span className="text-white font-bold text-base">M</span>
        </div>
        <span className="font-bold text-sm text-foreground hidden xs:inline">MAEGA</span>
      </div>

      {/* Status Toggle and Menu - grouped together */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setIsOnline(!isOnline)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300"
          aria-label={`Toggle online status - currently ${isOnline ? "online" : "offline"}`}
        >
          {/* Glowing dot indicator */}
          <div
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              isOnline ? "bg-green-500 shadow-lg shadow-green-500/50" : "bg-red-500 shadow-lg shadow-red-500/50"
            }`}
          />
          {/* Status text with color */}
          <span
            className={`text-xs font-semibold transition-colors duration-300 ${
              isOnline ? "text-green-600" : "text-red-600"
            }`}
          >
            {isOnline ? "Online" : "Offline"}
          </span>
        </button>

        {/* Menu button */}
        <button onClick={onMenuClick} className="p-2 hover:bg-muted rounded transition-colors" aria-label="Open menu">
          <Menu className="w-6 h-6 text-foreground" />
        </button>
      </div>
    </header>
  )
}
