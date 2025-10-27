"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, MapPin, Phone, Mail, Clock, Navigation, AlertCircle } from "lucide-react"
import { consulateData } from "@/lib/consulate-data"

export default function ConsulatePage() {
  const params = useParams()
  const router = useRouter()
  const consulate = consulateData.find((c) => c.id === params.id)

  if (!consulate) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6">
        <Card className="p-8 text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Consulat non trouvé</h2>
          <p className="text-gray-600 mb-6">Le consulat que vous recherchez n'existe pas.</p>
          <Button onClick={() => router.push("/consulate-locator")} className="bg-[#0a2540] hover:bg-[#051829]">
            Retour à la liste
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-[#0a2540] text-white p-6">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" onClick={() => router.back()} className="text-white hover:bg-white/10 mb-4 -ml-2">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Button>
          <h1 className="text-3xl font-bold">Consulat de la RDC</h1>
          <p className="text-[#d4af37] text-xl mt-2">
            {consulate.city}, {consulate.country}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Contact Information */}
        <Card className="p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-[#0a2540] mb-4">Informations de contact</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Adresse</p>
                <p className="text-gray-600">{consulate.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Téléphone</p>
                <a href={`tel:${consulate.phone}`} className="text-[#0a2540] hover:underline">
                  {consulate.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <a href={`mailto:${consulate.email}`} className="text-[#0a2540] hover:underline">
                  {consulate.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Heures d'ouverture</p>
                <p className="text-gray-600">{consulate.hours}</p>
              </div>
            </div>
            {consulate.emergencyContact && (
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Contact d'urgence</p>
                  <a href={`tel:${consulate.emergencyContact}`} className="text-[#0a2540] hover:underline">
                    {consulate.emergencyContact}
                  </a>
                </div>
              </div>
            )}
          </div>
          <Button
            className="w-full mt-6 bg-[#d4af37] hover:bg-[#c49d2f] text-[#0a2540] font-semibold"
            onClick={() =>
              window.open(
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulate.address)}`,
                "_blank",
              )
            }
          >
            <Navigation className="w-5 h-5 mr-2" />
            Obtenir l'itinéraire
          </Button>
        </Card>

        {/* Services */}
        <Card className="p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-[#0a2540] mb-4">Services disponibles</h2>
          <ul className="space-y-3">
            {consulate.services.map((service, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2 flex-shrink-0" />
                <span className="text-gray-700">{service}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            variant="outline"
            className="border-[#0a2540] text-[#0a2540] hover:bg-[#0a2540] hover:text-white py-6 bg-transparent"
            onClick={() => window.open(`tel:${consulate.phone}`)}
          >
            <Phone className="w-5 h-5 mr-2" />
            Appeler
          </Button>
          <Button
            variant="outline"
            className="border-[#0a2540] text-[#0a2540] hover:bg-[#0a2540] hover:text-white py-6 bg-transparent"
            onClick={() => window.open(`mailto:${consulate.email}`)}
          >
            <Mail className="w-5 h-5 mr-2" />
            Email
          </Button>
        </div>
      </div>
    </div>
  )
}
