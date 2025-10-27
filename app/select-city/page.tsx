"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin, AlertCircle } from "lucide-react"
import LoadingTransition from "@/components/loading-transition"
import { countriesByContinent } from "@/lib/countries-data"
import { useAuth } from "@/lib/auth-context"
import { AuthModal } from "@/components/auth-modal"

export default function SelectCityPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState<any>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [pendingCity, setPendingCity] = useState<string | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const continent = searchParams.get("continent") || "europe"
  const countryId = searchParams.get("country") || ""
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const countries = countriesByContinent[continent as keyof typeof countriesByContinent] || []
    const country = countries.find((c) => c.id === countryId)
    setSelectedCountry(country)
  }, [continent, countryId])

  const handleCitySelect = (city: string) => {
    if (!isAuthenticated) {
      setPendingCity(city)
      setShowAuthModal(true)
      return
    }

    setIsLoading(true)
    localStorage.setItem("selectedCity", city)
    setTimeout(() => {
      router.push(`/embassy/${encodeURIComponent(city)}`)
    }, 1500)
  }

  const handleAuthSuccess = () => {
    if (pendingCity) {
      setIsLoading(true)
      localStorage.setItem("selectedCity", pendingCity)
      setTimeout(() => {
        router.push(`/embassy/${encodeURIComponent(pendingCity)}`)
      }, 1500)
    }
  }

  if (isLoading) {
    return <LoadingTransition message="Chargement des informations..." />
  }

  if (!selectedCountry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829] flex items-center justify-center">
        <p className="text-white">Chargement...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829]">
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} onSuccess={handleAuthSuccess} />

      <div className="p-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" onClick={() => router.back()} className="text-white hover:bg-white/10 mb-6">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Button>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-6xl">{selectedCountry.flag}</span>
            </div>
            <h1 className="text-white text-4xl font-bold mb-3">{selectedCountry.name}</h1>
            <p className="text-white/70 text-lg">Sélectionnez une ville</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-12">
        {!selectedCountry.hasEmbassy && (
          <Card className="p-4 bg-orange-500/10 border-2 border-orange-500/30 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5" />
              <div>
                <p className="text-orange-200 font-medium">Aucune ambassade officielle</p>
                <p className="text-orange-200/70 text-sm mt-1">
                  Il n'y a pas d'ambassade de la RDC dans ce pays. Veuillez contacter l'ambassade la plus proche.
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-3">
          {selectedCountry.cities.map((city: string) => (
            <Card
              key={city}
              className="group p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20 hover:border-[#d4af37] transition-all duration-300 cursor-pointer hover:scale-102 hover:shadow-lg hover:shadow-[#d4af37]/20"
              onClick={() => handleCitySelect(city)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#d4af37] transition-colors">
                      {city}
                    </h3>
                    {selectedCountry.hasEmbassy && <p className="text-white/60 text-sm mt-1">Consulat disponible</p>}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 group-hover:bg-[#d4af37] flex items-center justify-center transition-colors">
                  <svg
                    className="w-5 h-5 text-[#d4af37] group-hover:text-[#0a2540]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
