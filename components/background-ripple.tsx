"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface BackgroundRippleProps {
  className?: string
}

export const BackgroundRipple = React.memo(function BackgroundRipple({ className }: BackgroundRippleProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Ripple circles */}
      <div className="absolute inset-0">
        {/* First ripple */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-white/10 animate-ping opacity-20"
          style={{ animationDuration: "4s" }}
        ></div>

        {/* Second ripple */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/8 animate-ping opacity-15"
          style={{ animationDuration: "6s", animationDelay: "1s" }}
        ></div>

        {/* Third ripple */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-white/6 animate-ping opacity-10"
          style={{ animationDuration: "8s", animationDelay: "2s" }}
        ></div>

        {/* Fourth ripple */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/4 animate-ping opacity-8"
          style={{ animationDuration: "10s", animationDelay: "3s" }}
        ></div>

        {/* Additional smaller ripples for more density */}
        <div
          className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-emerald-300/15 animate-ping opacity-25"
          style={{ animationDuration: "5s", animationDelay: "0.5s" }}
        ></div>

        <div
          className="absolute top-2/3 right-1/3 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full border border-emerald-200/12 animate-ping opacity-20"
          style={{ animationDuration: "7s", animationDelay: "1.5s" }}
        ></div>

        <div
          className="absolute bottom-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full border border-white/8 animate-ping opacity-15"
          style={{ animationDuration: "6s", animationDelay: "2.5s" }}
        ></div>

        {/* Floating dots */}
        <div
          className="absolute top-1/4 right-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse"
          style={{ animationDuration: "3s" }}
        ></div>
        <div
          className="absolute bottom-1/3 left-1/5 w-1.5 h-1.5 bg-emerald-300/30 rounded-full animate-pulse"
          style={{ animationDuration: "4s", animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-3/4 right-1/5 w-1 h-1 bg-white/25 rounded-full animate-pulse"
          style={{ animationDuration: "5s", animationDelay: "2s" }}
        ></div>
      </div>
    </div>
  )
})

BackgroundRipple.displayName = "BackgroundRipple"
