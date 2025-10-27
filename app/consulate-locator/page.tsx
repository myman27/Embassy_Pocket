"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, MapPin, Phone, Clock, Navigation, Menu } from "lucide-react"
import { consulateData } from "@/lib/consulate-data"

export default function ConsulateLocatorPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"list" | "map">("list")

  const filteredConsulates = consulateData.filter(
    (consulate) =>
      consulate.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consulate.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consulate.address.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-[#0a2540] text-white p-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Consulats RDC</h1>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={() => router.push("/menu")}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Rechercher par ville ou pays..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 bg-white text-gray-900 placeholder:text-gray-500 border-0 text-base"
            />
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 mt-4">
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              onClick={() => setViewMode("list")}
              className={
                viewMode === "list"
                  ? "bg-[#d4af37] text-[#0a2540] hover:bg-[#c49d2f]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }
            >
              Liste
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "outline"}
              onClick={() => setViewMode("map")}
              className={
                viewMode === "map"
                  ? "bg-[#d4af37] text-[#0a2540] hover:bg-[#c49d2f]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }
            >
              Carte
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {viewMode === "list" ? (
          <div className="space-y-4">
            {filteredConsulates.length > 0 ? (
              filteredConsulates.map((consulate) => (
                <Card
                  key={consulate.id}
                  className="p-5 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
                  onClick={() => router.push(`/consulate/${consulate.id}`)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                        {consulate.city}, {consulate.country}
                      </h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#d4af37]" />
                          <span>{consulate.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 flex-shrink-0 text-[#d4af37]" />
                          <span>{consulate.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 flex-shrink-0 text-[#d4af37]" />
                          <span>{consulate.hours}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-white bg-transparent"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(
                            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulate.address)}`,
                            "_blank",
                          )
                        }}
                      >
                        <Navigation className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Aucun consulat trouvé</p>
                <p className="text-gray-400 text-sm mt-2">Essayez une autre recherche</p>
              </div>
            )}
          </div>
        ) : (
          <Card className="p-6 border border-gray-200">
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Vue carte</p>
                <p className="text-gray-400 text-sm mt-2">Intégration de carte interactive</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
