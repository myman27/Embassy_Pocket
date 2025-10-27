"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { User, Mail, Phone, MapPin } from "lucide-react"

export default function CreateProfilePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentLocation: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Store profile data
    localStorage.setItem("userProfile", JSON.stringify(formData))
    router.push("/consulate-locator")
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const isFormValid = formData.fullName && formData.email && formData.phone && formData.currentLocation

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a2540] to-[#051829] flex flex-col p-6">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-[#d4af37]/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-[#d4af37]" />
          </div>
          <h1 className="text-white text-3xl font-bold mb-2">Créer votre profil</h1>
          <p className="text-white/70 text-base">Remplissez vos informations personnelles</p>
        </div>

        {/* Form */}
        <Card className="w-full bg-white/10 border-white/20 backdrop-blur-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-white text-sm font-medium">
                Nom complet
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Jean Kabongo"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className="pl-11 bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#d4af37]"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white text-sm font-medium">
                Adresse e-mail
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="email"
                  type="email"
                  placeholder="jean.kabongo@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="pl-11 bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#d4af37]"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-white text-sm font-medium">
                Numéro de téléphone
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+243 XXX XXX XXX"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="pl-11 bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#d4af37]"
                  required
                />
              </div>
            </div>

            {/* Current Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="text-white text-sm font-medium">
                Localisation actuelle
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="location"
                  type="text"
                  placeholder="Paris, France"
                  value={formData.currentLocation}
                  onChange={(e) => handleChange("currentLocation", e.target.value)}
                  className="pl-11 bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#d4af37]"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!isFormValid}
              className="w-full bg-[#d4af37] hover:bg-[#c49d2f] text-[#0a2540] font-semibold py-6 text-lg mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Créer mon profil
            </Button>
          </form>
        </Card>

        {/* Skip Option */}
        <button
          onClick={() => router.push("/consulate-locator")}
          className="mt-6 text-white/60 hover:text-white/90 text-sm transition-colors"
        >
          Passer cette étape
        </button>
      </div>
    </div>
  )
}
