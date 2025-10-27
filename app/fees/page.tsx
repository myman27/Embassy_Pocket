"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, CreditCard } from "lucide-react"

const feeCategories = [
  {
    category: "Documents d'identité",
    items: [
      { service: "Passeport ordinaire (nouveau)", price: "150 USD" },
      { service: "Passeport ordinaire (renouvellement)", price: "120 USD" },
      { service: "Passeport diplomatique", price: "Gratuit" },
      { service: "Carte d'identité nationale", price: "50 USD" },
      { service: "Carte consulaire", price: "30 USD" },
    ],
  },
  {
    category: "Actes d'état civil",
    items: [
      { service: "Acte de naissance", price: "30 USD" },
      { service: "Acte de mariage", price: "35 USD" },
      { service: "Acte de décès", price: "30 USD" },
      { service: "Certificat de vie", price: "20 USD" },
      { service: "Certificat de célibat", price: "25 USD" },
    ],
  },
  {
    category: "Légalisation et certification",
    items: [
      { service: "Légalisation de document", price: "25 USD" },
      { service: "Certification conforme", price: "15 USD" },
      { service: "Traduction officielle", price: "40 USD/page" },
      { service: "Apostille", price: "30 USD" },
    ],
  },
  {
    category: "Visas",
    items: [
      { service: "Visa touristique (entrée simple)", price: "100 USD" },
      { service: "Visa touristique (entrées multiples)", price: "150 USD" },
      { service: "Visa d'affaires", price: "200 USD" },
      { service: "Visa de transit", price: "50 USD" },
      { service: "Visa étudiant", price: "120 USD" },
    ],
  },
  {
    category: "Services divers",
    items: [
      { service: "Procuration consulaire", price: "40 USD" },
      { service: "Attestation de résidence", price: "20 USD" },
      { service: "Immatriculation consulaire", price: "15 USD" },
      { service: "Service express (24h)", price: "+50 USD" },
    ],
  },
]

export default function FeesPage() {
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
          <h1 className="text-3xl font-bold">Frais consulaires</h1>
          <p className="text-white/70 mt-2">Tarifs des services consulaires</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {feeCategories.map((category, index) => (
          <Card key={index} className="p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-[#0a2540] mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#d4af37]" />
              {category.category}
            </h2>
            <div className="space-y-3">
              {category.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                >
                  <span className="text-gray-700">{item.service}</span>
                  <span className="font-semibold text-[#d4af37]">{item.price}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}

        {/* Payment Methods */}
        <Card className="p-6 border border-gray-200 bg-blue-50">
          <h3 className="font-semibold text-gray-900 mb-3">Modes de paiement acceptés</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
              Espèces (USD, EUR, ou monnaie locale)
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
              Carte bancaire (Visa, Mastercard)
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
              Virement bancaire
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
              Mobile Money (selon le pays)
            </li>
          </ul>
        </Card>

        <Card className="p-6 border border-gray-200 bg-amber-50">
          <h3 className="font-semibold text-gray-900 mb-2">Note importante</h3>
          <p className="text-sm text-gray-700">
            Les frais sont susceptibles de changer sans préavis. Veuillez contacter le consulat pour confirmer les
            tarifs actuels avant votre visite. Les paiements sont non remboursables.
          </p>
        </Card>
      </div>
    </div>
  )
}
