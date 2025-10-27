"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Users, Globe } from "lucide-react"
import LoadingTransition from "@/components/loading-transition"

const profiles = [
  {
    id: "congolais",
    title: "Congolais",
    subtitle: "Citoyen de la RDC",
    description: "Accédez aux services consulaires pour les citoyens congolais",
    icon: Users,
    color: "from-blue-600 to-blue-800",
    image: "/democratic-republic-congo-flag-citizens.jpg",
  },
  {
    id: "etranger",
    title: "Étranger",
    subtitle: "Visiteur international",
    description: "Services de visa et informations pour les visiteurs étrangers",
    icon: Globe,
    color: "from-emerald-600 to-emerald-800",
    image: "/international-travel-passport-visa.jpg",
  },
]

export default function SelectProfilePage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleProfileSelect = (profileId: string) => {
    setIsLoading(true)
    localStorage.setItem("userProfile", profileId)
    setTimeout(() => {
      router.push("/select-continent")
    }, 1500)
  }

  if (isLoading) {
    return <LoadingTransition message="Préparation de votre espace..." />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829] flex flex-col p-6 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#d4af37] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 relative">
            <div className="absolute inset-0 bg-[#d4af37] blur-xl opacity-30 animate-pulse" />
            <img
              src="/democratic-republic-of-congo-coat-of-arms-emblem.jpg"
              alt="RDC"
              className="w-full h-full object-contain relative z-10"
            />
          </div>
          <h1 className="text-white text-4xl font-bold mb-3">Qui êtes-vous ?</h1>
          <p className="text-white/70 text-lg">Sélectionnez votre profil pour continuer</p>
        </div>

        {/* Profile Cards */}
        <div className="grid md:grid-cols-2 gap-6 w-full">
          {profiles.map((profile) => {
            const Icon = profile.icon
            return (
              <Card
                key={profile.id}
                className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border-2 border-white/20 hover:border-[#d4af37] transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-[#d4af37]/20"
                onClick={() => handleProfileSelect(profile.id)}
              >
                {/* Background Image */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                  <img
                    src={profile.image || "/placeholder.svg"}
                    alt={profile.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="relative p-8 flex flex-col items-center text-center min-h-[320px]">
                  {/* Icon */}
                  <div
                    className={`w-24 h-24 rounded-full bg-gradient-to-br ${profile.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                  >
                    <Icon className="w-12 h-12 text-white" strokeWidth={2} />
                  </div>

                  {/* Text */}
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-[#d4af37] transition-colors">
                    {profile.title}
                  </h3>
                  <p className="text-white/80 text-sm font-medium mb-4">{profile.subtitle}</p>
                  <p className="text-white/60 text-base leading-relaxed">{profile.description}</p>

                  {/* Arrow indicator */}
                  <div className="mt-auto pt-6">
                    <div className="w-12 h-12 rounded-full bg-[#d4af37] flex items-center justify-center group-hover:bg-white transition-colors">
                      <svg className="w-6 h-6 text-[#0a2540]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Info text */}
        <p className="text-white/50 text-sm mt-8 text-center max-w-2xl">
          Votre sélection déterminera les services et informations qui vous seront présentés
        </p>
      </div>
    </div>
  )
}
