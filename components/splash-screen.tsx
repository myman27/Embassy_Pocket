"use client"

import { useEffect, useState } from "react"

export default function SplashScreen() {
  const [fadeIn, setFadeIn] = useState(false)

  useEffect(() => {
    setFadeIn(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#d4af37] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl" />
      </div>

      <div
        className={`flex flex-col items-center gap-6 max-w-md w-full relative z-10 transition-all duration-1000 ${fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {/* Coat of Arms with glow effect */}
        <div className="relative">
          <div className="absolute inset-0 bg-[#d4af37] blur-2xl opacity-30 animate-pulse" />
          <div className="w-40 h-40 relative bg-white/10 backdrop-blur-sm rounded-full p-4 border-2 border-[#d4af37]/30">
            <img
              src="/democratic-republic-of-congo-coat-of-arms-emblem.jpg"
              alt="Armoiries de la RDC"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* App Name */}
        <div className="text-center space-y-3">
          <h2 className="text-[#d4af37] text-5xl font-bold tracking-tight">Embassy Pocket</h2>
          <p className="text-white/90 text-lg font-medium">Votre consulat à portée de main</p>
          <p className="text-white/60 text-sm">Your consulate at your fingertips</p>
        </div>

        {/* National Motto */}
        <div className="flex items-center gap-4 mt-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
          <div className="flex gap-3 text-[#d4af37] text-sm font-semibold tracking-widest">
            <span>JUSTICE</span>
            <span>•</span>
            <span>PAIX</span>
            <span>•</span>
            <span>TRAVAIL</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
        </div>

        {/* Loading Indicator with emblem animation */}
        <div className="mt-8 relative">
          <div className="w-16 h-16 border-4 border-[#d4af37]/20 border-t-[#d4af37] rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-[#d4af37]/20 rounded-full animate-pulse" />
          </div>
        </div>

        {/* Footer */}
        <p className="text-white/40 text-xs uppercase tracking-widest mt-8">République Démocratique du Congo</p>
      </div>
    </div>
  )
}
