"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowLeft, FileText, CheckCircle2 } from "lucide-react"

const documentCategories = [
  {
    id: "passport",
    title: "Passeport",
    documents: [
      "Formulaire de demande dûment rempli",
      "2 photos d'identité récentes (format 4x4 cm)",
      "Copie de l'acte de naissance",
      "Copie de la carte d'identité nationale",
      "Justificatif de domicile (moins de 3 mois)",
      "Ancien passeport (si renouvellement)",
    ],
    fees: "150 USD",
    processing: "4-6 semaines",
  },
  {
    id: "id-card",
    title: "Carte d'identité nationale",
    documents: [
      "Formulaire de demande complété",
      "2 photos d'identité récentes",
      "Acte de naissance original",
      "Certificat de nationalité",
      "Justificatif de résidence",
    ],
    fees: "50 USD",
    processing: "2-3 semaines",
  },
  {
    id: "birth-certificate",
    title: "Acte de naissance",
    documents: [
      "Demande écrite",
      "Copie de la pièce d'identité du demandeur",
      "Justificatif de lien de parenté (si demande pour un tiers)",
      "Frais de légalisation",
    ],
    fees: "30 USD",
    processing: "1-2 semaines",
  },
  {
    id: "legalization",
    title: "Légalisation de documents",
    documents: [
      "Document original à légaliser",
      "Copie de la pièce d'identité",
      "Formulaire de demande",
      "Justificatif de paiement",
    ],
    fees: "25 USD par document",
    processing: "3-5 jours ouvrables",
  },
  {
    id: "visa",
    title: "Visa pour la RDC",
    documents: [
      "Passeport valide (minimum 6 mois)",
      "Formulaire de demande de visa",
      "2 photos d'identité",
      "Lettre d'invitation ou justificatif de voyage",
      "Preuve de moyens financiers",
      "Certificat de vaccination (fièvre jaune)",
    ],
    fees: "100-200 USD (selon type)",
    processing: "5-10 jours ouvrables",
  },
]

export default function DocumentsPage() {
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
          <h1 className="text-3xl font-bold">Documents requis</h1>
          <p className="text-white/70 mt-2">Liste complète des documents nécessaires</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="p-6 border border-gray-200">
          <Accordion type="single" collapsible className="w-full">
            {documentCategories.map((category, index) => (
              <AccordionItem key={category.id} value={category.id}>
                <AccordionTrigger className="text-lg font-semibold text-[#0a2540] hover:text-[#d4af37]">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#d4af37]" />
                    {category.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pt-4 space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Documents nécessaires:</h4>
                      <ul className="space-y-2">
                        {category.documents.map((doc, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700 text-sm">{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Frais</p>
                        <p className="text-[#d4af37] font-semibold">{category.fees}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Délai de traitement</p>
                        <p className="text-gray-700">{category.processing}</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        <Card className="p-6 border border-gray-200 mt-6 bg-blue-50">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Note importante</h3>
              <p className="text-sm text-gray-700">
                Tous les documents doivent être originaux ou des copies certifiées conformes. Les documents en langue
                étrangère doivent être traduits en français par un traducteur assermenté.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
