"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, MapPin, CheckCircle2 } from "lucide-react"
import LoadingTransition from "@/components/loading-transition"
import { countriesByContinent } from "@/lib/countries-data"

export default function SelectCountryPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()
  const continent = searchParams.get("continent") || "europe"

  const countries = countriesByContinent[continent as keyof typeof countriesByContinent] || []
  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleCountrySelect = (countryId: string) => {
    setIsLoading(true)
    localStorage.setItem("selectedCountry", countryId)
    setTimeout(() => {
      router.push(`/select-city?continent=${continent}&country=${countryId}`)
    }, 1500)
  }

  if (isLoading) {
    return <LoadingTransition message="Chargement des villes..." />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829]">
      {/* Header */}
      <div className="p-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" onClick={() => router.back()} className="text-white hover:bg-white/10 mb-6">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Button>

          <div className="text-center mb-8">
            <h1 className="text-white text-4xl font-bold mb-3">Sélectionnez un pays</h1>
            <p className="text-white/70 text-lg">Dans quel pays recherchez-vous un consulat ?</p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            <Input
              type="text"
              placeholder="Rechercher un pays..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 bg-white/10 text-white placeholder:text-white/50 border-white/20 focus:border-[#d4af37]"
            />
          </div>
        </div>
      </div>

      {/* Country List */}
      <div className="max-w-4xl mx-auto px-6 pb-12">
        <p className="text-white/60 text-sm mb-4 text-center">
          {filteredCountries.length} pays trouvé{filteredCountries.length > 1 ? "s" : ""}
        </p>

        <div className="space-y-3">
          {filteredCountries.map((country) => (
            <Card
              key={country.id}
              className="group p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20 hover:border-[#d4af37] transition-all duration-300 cursor-pointer hover:scale-102 hover:shadow-lg hover:shadow-[#d4af37]/20"
              onClick={() => handleCountrySelect(country.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="text-5xl">{country.flag}</div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-[#d4af37] transition-colors">
                        {country.name}
                      </h3>
                      {country.hasEmbassy && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-green-500/20 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-green-400" />
                          <span className="text-xs text-green-400 font-medium">Ambassade disponible</span>
                        </div>
                      )}
                    </div>
                    <p className="text-white/60 text-sm mt-1 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {country.cities.length} ville{country.cities.length > 1 ? "s" : ""} disponible
                      {country.cities.length > 1 ? "s" : ""}
                    </p>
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
