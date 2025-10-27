"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Globe2 } from "lucide-react"
import LoadingTransition from "@/components/loading-transition"

const continents = [
  {
    id: "afrique",
    name: "Afrique",
    nameEn: "Africa",
    image: "/africa-continent-map.jpg",
    countryCount: 54,
  },
  {
    id: "europe",
    name: "Europe",
    nameEn: "Europe",
    image: "/europe-continent-map.jpg",
    countryCount: 45,
  },
  {
    id: "amerique",
    name: "Amérique",
    nameEn: "America",
    image: "/america-continent-map.jpg",
    countryCount: 35,
  },
  {
    id: "asie",
    name: "Asie",
    nameEn: "Asia",
    image: "/asia-continent-map.jpg",
    countryCount: 48,
  },
]

export default function SelectContinentPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleContinentSelect = (continentId: string) => {
    setIsLoading(true)
    localStorage.setItem("selectedContinent", continentId)
    setTimeout(() => {
      router.push(`/select-country?continent=${continentId}`)
    }, 1500)
  }

  if (isLoading) {
    return <LoadingTransition message="Chargement des pays..." />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829]">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-6 sm:pb-8">
        <div className="max-w-6xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-white hover:bg-white/10 mb-4 sm:mb-6 text-sm sm:text-base"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
            Retour
          </Button>

          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2 sm:mb-3">Sélectionnez un continent</h1>
            <p className="text-white/70 text-base sm:text-lg">Où se trouve le consulat que vous recherchez ?</p>
          </div>
        </div>
      </div>

      {/* Continent Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {continents.map((continent) => (
            <Card
              key={continent.id}
              className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border-2 border-white/20 hover:border-[#d4af37] transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-[#d4af37]/20"
              onClick={() => handleContinentSelect(continent.id)}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity">
                <img
                  src={continent.image || "/placeholder.svg"}
                  alt={continent.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="relative p-5 sm:p-6 flex flex-col items-center text-center min-h-[240px] sm:min-h-[280px]">
                <div className="mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#d4af37]/20 flex items-center justify-center border-2 border-[#d4af37]/40">
                    <Globe2 className="w-10 h-10 sm:w-12 sm:h-12 text-[#d4af37]" />
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-[#d4af37] transition-colors">
                  {continent.name}
                </h3>
                <p className="text-white/60 text-sm mb-3 sm:mb-4">{continent.nameEn}</p>

                <div className="mt-auto">
                  <p className="text-white/50 text-xs">{continent.countryCount} pays disponibles</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
