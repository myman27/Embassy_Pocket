"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowLeft, BookOpen, HelpCircle } from "lucide-react"

const guideTopics = [
  {
    id: "passport-renewal",
    title: "Comment renouveler mon passeport?",
    content:
      "Pour renouveler votre passeport, vous devez prendre rendez-vous au consulat, apporter votre ancien passeport, 2 photos d'identité récentes, une copie de votre acte de naissance, et le paiement des frais (120 USD). Le délai de traitement est de 4 à 6 semaines.",
  },
  {
    id: "first-passport",
    title: "Obtenir un premier passeport",
    content:
      "Pour un premier passeport, vous aurez besoin d'un formulaire de demande complété, 2 photos d'identité, votre acte de naissance original, une copie de votre carte d'identité nationale, un justificatif de domicile, et le paiement de 150 USD. Prenez rendez-vous en ligne.",
  },
  {
    id: "lost-passport",
    title: "Que faire en cas de perte de passeport?",
    content:
      "En cas de perte ou vol de passeport, contactez immédiatement le consulat. Vous devrez faire une déclaration de perte, fournir une copie de la déclaration de police, 2 photos d'identité, et demander un nouveau passeport. Un laissez-passer temporaire peut être délivré en cas d'urgence.",
  },
  {
    id: "birth-certificate",
    title: "Obtenir un acte de naissance",
    content:
      "Pour obtenir un acte de naissance, soumettez une demande écrite au consulat avec une copie de votre pièce d'identité. Si vous demandez pour un tiers, fournissez un justificatif de lien de parenté. Les frais sont de 30 USD et le délai est de 1 à 2 semaines.",
  },
  {
    id: "legalization",
    title: "Légalisation de documents",
    content:
      "La légalisation authentifie les documents pour usage officiel. Apportez le document original, une copie de votre pièce d'identité, et le paiement de 25 USD par document. Le traitement prend 3 à 5 jours ouvrables.",
  },
  {
    id: "visa-drc",
    title: "Demander un visa pour la RDC",
    content:
      "Pour un visa, vous aurez besoin d'un passeport valide (minimum 6 mois), d'un formulaire de demande, de 2 photos, d'une lettre d'invitation, d'une preuve de moyens financiers, et d'un certificat de vaccination contre la fièvre jaune. Les frais varient de 100 à 200 USD selon le type de visa.",
  },
  {
    id: "consular-registration",
    title: "Immatriculation consulaire",
    content:
      "L'immatriculation consulaire est recommandée pour tous les ressortissants congolais vivant à l'étranger. Elle facilite les démarches administratives et permet au consulat de vous contacter en cas d'urgence. Les frais sont de 15 USD.",
  },
  {
    id: "marriage-abroad",
    title: "Se marier à l'étranger",
    content:
      "Pour vous marier à l'étranger, vous devez obtenir un certificat de capacité matrimoniale du consulat. Apportez votre acte de naissance, un certificat de célibat, et une copie de votre pièce d'identité. Le consulat peut également enregistrer votre mariage après la cérémonie.",
  },
]

export default function GuidePage() {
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
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8 text-[#d4af37]" />
            <h1 className="text-3xl font-bold">Guide des services</h1>
          </div>
          <p className="text-white/70 mt-2">Questions fréquentes et guides pratiques</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="p-6 border border-gray-200">
          <Accordion type="single" collapsible className="w-full">
            {guideTopics.map((topic) => (
              <AccordionItem key={topic.id} value={topic.id}>
                <AccordionTrigger className="text-left text-base font-semibold text-[#0a2540] hover:text-[#d4af37]">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                    <span>{topic.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pt-2 pl-8">
                    <p className="text-gray-700 leading-relaxed">{topic.content}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        <Card className="p-6 border border-gray-200 mt-6 bg-blue-50">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Besoin d'aide supplémentaire?</h3>
              <p className="text-sm text-gray-700 mb-3">
                Si vous ne trouvez pas la réponse à votre question, n'hésitez pas à contacter directement le consulat le
                plus proche.
              </p>
              <Button
                size="sm"
                onClick={() => router.push("/consulate-locator")}
                className="bg-[#0a2540] hover:bg-[#051829]"
              >
                Trouver un consulat
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
