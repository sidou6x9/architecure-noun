"use client"

import { useCallback, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface BackgroundRippleEffectProps {
  className?: string
  rippleColor?: string
  backgroundColor?: string
}

export function BackgroundRippleEffect({
  className,
  rippleColor = "rgba(255, 255, 255, 0.3)",
  backgroundColor = "transparent",
}: BackgroundRippleEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const createRipple = useCallback(
    (event: MouseEvent) => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = event.clientX - rect.left - size / 2
      const y = event.clientY - rect.top - size / 2

      const ripple = document.createElement("div")
      ripple.style.width = ripple.style.height = size + "px"
      ripple.style.left = x + "px"
      ripple.style.top = y + "px"
      ripple.style.background = rippleColor
      ripple.classList.add("ripple")

      container.appendChild(ripple)

      // Remove ripple after animation
      setTimeout(() => {
        if (container.contains(ripple)) {
          container.removeChild(ripple)
        }
      }, 1000)
    },
    [rippleColor],
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener("click", createRipple)

    return () => {
      container.removeEventListener("click", createRipple)
    }
  }, [createRipple])

  return (
    <>
      <style jsx>{`
        .ripple-container {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background: ${backgroundColor};
          cursor: pointer;
        }
        
        .ripple {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          transform: scale(0);
          animation: ripple-animation 1s ease-out;
        }
        
        @keyframes ripple-animation {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 0;
          }
        }
        
        .grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        
        .floating-boxes {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .floating-box {
          position: absolute;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          backdrop-filter: blur(10px);
          animation: float 6s ease-in-out infinite;
        }
        
        .floating-box:nth-child(1) {
          width: 80px;
          height: 80px;
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }
        
        .floating-box:nth-child(2) {
          width: 60px;
          height: 60px;
          top: 60%;
          left: 80%;
          animation-delay: 2s;
        }
        
        .floating-box:nth-child(3) {
          width: 100px;
          height: 100px;
          top: 30%;
          right: 15%;
          animation-delay: 4s;
        }
        
        .floating-box:nth-child(4) {
          width: 70px;
          height: 70px;
          bottom: 20%;
          left: 20%;
          animation-delay: 1s;
        }
        
        .floating-box:nth-child(5) {
          width: 90px;
          height: 90px;
          top: 10%;
          left: 50%;
          animation-delay: 3s;
        }
        
        .floating-box:nth-child(6) {
          width: 50px;
          height: 50px;
          bottom: 40%;
          right: 30%;
          animation-delay: 5s;
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.8;
          }
        }
        
        .hover-glow {
          transition: all 0.3s ease;
        }
        
        .hover-glow:hover {
          background: rgba(255, 255, 255, 0.1);
          box-shadow: 0 0 30px rgba(255, 255, 255, 0.2);
          transform: scale(1.05);
        }
      `}</style>

      <div ref={containerRef} className={cn("ripple-container grid-pattern", className)}>
        {/* Floating boxes */}
        <div className="floating-boxes">
          <div className="floating-box hover-glow"></div>
          <div className="floating-box hover-glow"></div>
          <div className="floating-box hover-glow"></div>
          <div className="floating-box hover-glow"></div>
          <div className="floating-box hover-glow"></div>
          <div className="floating-box hover-glow"></div>
        </div>
      </div>
    </>
  )
}
