"use client"

import { useEffect, useState } from "react"

interface LoadingTransitionProps {
  message?: string
}

export default function LoadingTransition({ message = "Chargement..." }: LoadingTransitionProps) {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 90) % 360)
    }, 400)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#d4af37] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="flex flex-col items-center gap-8 relative z-10">
        {/* Rotating emblem */}
        <div className="relative">
          <div className="absolute inset-0 bg-[#d4af37] blur-2xl opacity-30 animate-pulse" />
          <div
            className="w-32 h-32 relative transition-transform duration-400"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <img
              src="/democratic-republic-of-congo-coat-of-arms-emblem.jpg"
              alt="RDC"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Loading message */}
        <div className="text-center">
          <p className="text-white text-xl font-semibold mb-3">{message}</p>
          <div className="flex gap-2 justify-center">
            <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>
    </div>
  )
}
