"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"
import LoadingTransition from "@/components/loading-transition"

const languages = [
  { code: "fr", name: "Français", flag: "🇫🇷", nativeName: "Français" },
  { code: "en", name: "English", flag: "🇬🇧", nativeName: "English" },
  { code: "ln", name: "Lingala", flag: "🇨🇩", nativeName: "Lingala" },
  { code: "sw", name: "Swahili", flag: "🇨🇩", nativeName: "Kiswahili" },
]

export default function SelectLanguagePage() {
  const [selectedLanguage, setSelectedLanguage] = useState("fr")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleContinue = () => {
    setIsLoading(true)
    localStorage.setItem("preferredLanguage", selectedLanguage)
    setTimeout(() => {
      router.push("/select-profile")
    }, 1500)
  }

  if (isLoading) {
    return <LoadingTransition message="Chargement..." />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829] flex flex-col p-6 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-64 h-64 bg-[#d4af37] rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full relative z-10">
        {/* Header with emblem */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 relative">
            <div className="absolute inset-0 bg-[#d4af37] blur-xl opacity-30 animate-pulse" />
            <img
              src="/democratic-republic-of-congo-coat-of-arms-emblem.jpg"
              alt="RDC"
              className="w-full h-full object-contain relative z-10"
            />
          </div>
          <h1 className="text-white text-4xl font-bold mb-3">Choisissez votre langue</h1>
          <p className="text-white/70 text-base">Select your preferred language</p>
          <p className="text-white/70 text-base">Pona monoko na yo</p>
        </div>

        {/* Language Options with flag icons */}
        <div className="w-full space-y-4 mb-8">
          {languages.map((language) => (
            <Card
              key={language.code}
              className={`p-6 cursor-pointer transition-all duration-300 border-2 ${
                selectedLanguage === language.code
                  ? "border-[#d4af37] bg-[#d4af37]/10 shadow-lg shadow-[#d4af37]/20 scale-105"
                  : "border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30"
              }`}
              onClick={() => setSelectedLanguage(language.code)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="text-5xl">{language.flag}</div>
                  <div>
                    <span className="text-white text-xl font-semibold block">{language.name}</span>
                    <span className="text-white/60 text-sm">{language.nativeName}</span>
                  </div>
                </div>
                {selectedLanguage === language.code && (
                  <div className="w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center animate-in zoom-in duration-300">
                    <Check className="w-5 h-5 text-[#0a2540]" strokeWidth={3} />
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Continue Button */}
        <Button
          onClick={handleContinue}
          className="w-full bg-[#d4af37] hover:bg-[#c49d2f] text-[#0a2540] font-bold py-7 text-lg shadow-lg shadow-[#d4af37]/30 transition-all hover:scale-105"
        >
          Continuer / Continue
        </Button>
      </div>
    </div>
  )
}
