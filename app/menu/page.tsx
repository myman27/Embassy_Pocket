"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, MapPin, FileText, Calendar, CreditCard, Phone, BookOpen, User, Settings } from "lucide-react"

const menuItems = [
  {
    id: "locator",
    title: "Localiser un consulat",
    description: "Trouvez le consulat le plus proche",
    icon: MapPin,
    href: "/consulate-locator",
    color: "text-blue-600",
  },
  {
    id: "documents",
    title: "Documents requis",
    description: "Liste des documents nécessaires",
    icon: FileText,
    href: "/documents",
    color: "text-green-600",
  },
  {
    id: "appointments",
    title: "Prendre rendez-vous",
    description: "Réservez votre rendez-vous",
    icon: Calendar,
    href: "/appointments",
    color: "text-purple-600",
  },
  {
    id: "fees",
    title: "Frais consulaires",
    description: "Consultez les tarifs",
    icon: CreditCard,
    href: "/fees",
    color: "text-orange-600",
  },
  {
    id: "emergency",
    title: "Contacts d'urgence",
    description: "Numéros d'urgence 24/7",
    icon: Phone,
    href: "/emergency",
    color: "text-red-600",
  },
  {
    id: "guide",
    title: "Guide des services",
    description: "Informations détaillées",
    icon: BookOpen,
    href: "/guide",
    color: "text-indigo-600",
  },
  {
    id: "profile",
    title: "Mon profil",
    description: "Gérez vos informations",
    icon: User,
    href: "/profile",
    color: "text-teal-600",
  },
  {
    id: "settings",
    title: "Paramètres",
    description: "Langue et préférences",
    icon: Settings,
    href: "/settings",
    color: "text-gray-600",
  },
]

export default function MenuPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-[#0a2540] text-white p-6">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" onClick={() => router.back()} className="text-white hover:bg-white/10 mb-4 -ml-2">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Button>
          <h1 className="text-3xl font-bold">Menu principal</h1>
          <p className="text-white/70 mt-2">Accédez à tous les services</p>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Card
                key={item.id}
                className="p-6 hover:shadow-lg transition-all cursor-pointer border border-gray-200 group"
                onClick={() => router.push(item.href)}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-gray-100 group-hover:bg-[#d4af37]/10 transition-colors`}>
                    <Icon className={`w-6 h-6 ${item.color} group-hover:text-[#d4af37] transition-colors`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#0a2540] mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
