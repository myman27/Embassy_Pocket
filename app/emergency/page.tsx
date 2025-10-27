"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Phone, AlertCircle, MapPin } from "lucide-react"
import { consulateData } from "@/lib/consulate-data"

export default function EmergencyPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-red-600 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" onClick={() => router.back()} className="text-white hover:bg-white/10 mb-4 -ml-2">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Button>
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Contacts d'urgence</h1>
          </div>
          <p className="text-white/90 mt-2">Numéros disponibles 24h/24, 7j/7</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Emergency Alert */}
        <Card className="p-6 border-2 border-red-200 bg-red-50">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900 mb-2">En cas d'urgence vitale</h3>
              <p className="text-sm text-red-800 mb-3">
                Si vous êtes en danger immédiat, contactez d'abord les services d'urgence locaux (police, pompiers,
                ambulance), puis contactez le consulat.
              </p>
              <ul className="space-y-1 text-sm text-red-800">
                <li>• Europe: 112</li>
                <li>• États-Unis/Canada: 911</li>
                <li>• Royaume-Uni: 999</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Consulate Emergency Contacts */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-[#0a2540]">Contacts consulaires d'urgence</h2>
          {consulateData
            .filter((c) => c.emergencyContact)
            .map((consulate) => (
              <Card key={consulate.id} className="p-5 border border-gray-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                      {consulate.city}, {consulate.country}
                    </h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                        <span>{consulate.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                        <span>Standard: {consulate.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                        <span className="font-medium text-red-600">Urgence: {consulate.emergencyContact}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="bg-red-600 hover:bg-red-700 text-white"
                    onClick={() => window.open(`tel:${consulate.emergencyContact}`)}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Appeler
                  </Button>
                </div>
              </Card>
            ))}
        </div>

        {/* Emergency Situations */}
        <Card className="p-6 border border-gray-200">
          <h3 className="font-semibold text-[#0a2540] mb-4">Situations d'urgence couvertes</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-1.5 flex-shrink-0" />
              <span>Perte ou vol de passeport</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-1.5 flex-shrink-0" />
              <span>Accident grave ou hospitalisation</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-1.5 flex-shrink-0" />
              <span>Arrestation ou détention</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-1.5 flex-shrink-0" />
              <span>Décès d'un ressortissant congolais</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-1.5 flex-shrink-0" />
              <span>Catastrophe naturelle ou situation de crise</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-1.5 flex-shrink-0" />
              <span>Rapatriement d'urgence</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
