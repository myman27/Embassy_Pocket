"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Clock,
  AlertCircle,
  Building2,
  FileText,
  Calendar,
  Users,
  Newspaper,
  ExternalLink,
  Globe,
  ChevronRight,
} from "lucide-react"
import { getEmbassyByCity, type Embassy } from "@/lib/embassy-data"
import { getEmbassyTheme } from "@/lib/embassy-themes"
import LoadingTransition from "@/components/loading-transition"
import { ProfileButton } from "@/components/profile-button"

interface NewsArticle {
  title: string
  description: string
  url: string
  publishedAt: string
  source: string
}

export default function EmbassyPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [embassy, setEmbassy] = useState<Embassy | null>(null)
  const [news, setNews] = useState<NewsArticle[]>([])
  const [loadingNews, setLoadingNews] = useState(true)
  const [scrollY, setScrollY] = useState(0)
  const params = useParams()
  const router = useRouter()
  const city = decodeURIComponent(params.city as string)

  useEffect(() => {
    const foundEmbassy = getEmbassyByCity(city)
    setEmbassy(foundEmbassy || null)
    setIsLoading(false)
  }, [city])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const fallbackNews: NewsArticle[] = [
          {
            title: "Nouvelles procédures de visa 2025 pour la RDC",
            description:
              "Le gouvernement de la RDC annonce de nouvelles procédures simplifiées pour les demandes de visa. Les délais de traitement sont réduits de 30%.",
            url: "#",
            publishedAt: new Date(Date.now() - 86400000).toISOString(),
            source: "Ambassade RDC",
          },
          {
            title: "Renouvellement de passeport: Nouveau système en ligne",
            description:
              "Un nouveau système de renouvellement de passeport en ligne est maintenant disponible pour tous les citoyens congolais à l'étranger.",
            url: "#",
            publishedAt: new Date(Date.now() - 172800000).toISOString(),
            source: "Ministère des Affaires Étrangères",
          },
          {
            title: "Fête nationale de la RDC: Célébrations à l'ambassade",
            description:
              "L'ambassade organise une grande célébration pour la fête nationale. Tous les ressortissants sont invités à participer.",
            url: "#",
            publishedAt: new Date(Date.now() - 259200000).toISOString(),
            source: "Ambassade RDC",
          },
          {
            title: "Nouveau service d'assistance consulaire 24/7",
            description:
              "Un service d'assistance consulaire disponible 24h/24 et 7j/7 est maintenant opérationnel pour tous les citoyens en situation d'urgence.",
            url: "#",
            publishedAt: new Date(Date.now() - 345600000).toISOString(),
            source: "Services Consulaires",
          },
          {
            title: "Programme de bourses d'études pour étudiants congolais",
            description:
              "Le gouvernement lance un nouveau programme de bourses d'études pour les étudiants congolais souhaitant poursuivre leurs études à l'étranger.",
            url: "#",
            publishedAt: new Date(Date.now() - 432000000).toISOString(),
            source: "Ministère de l'Éducation",
          },
        ]

        setNews(fallbackNews)
      } catch (error) {
        console.error("[v0] Error fetching news:", error)
      } finally {
        setLoadingNews(false)
      }
    }

    fetchNews()
  }, [])

  if (isLoading) {
    return <LoadingTransition message="Chargement de l'ambassade..." />
  }

  if (!embassy) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829] flex items-center justify-center p-6">
        <Card className="p-8 bg-white/10 backdrop-blur-sm border-2 border-white/20 max-w-md">
          <AlertCircle className="w-16 h-16 text-orange-400 mx-auto mb-4" />
          <h2 className="text-white text-2xl font-bold text-center mb-2">Ambassade non trouvée</h2>
          <p className="text-white/70 text-center mb-6">Aucune ambassade de la RDC n'a été trouvée à {city}.</p>
          <Button onClick={() => router.back()} className="w-full bg-[#d4af37] hover:bg-[#b8941f] text-[#0a2540]">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Card>
      </div>
    )
  }

  const theme = getEmbassyTheme(embassy.countryId)

  const embassyPhotos = embassy.photos || [
    `/placeholder.svg?height=400&width=600&query=DRC+embassy+building+${embassy.city}+${embassy.country}`,
    `/placeholder.svg?height=400&width=600&query=DRC+consulate+office+${embassy.city}+interior`,
    `/placeholder.svg?height=400&width=600&query=DRC+diplomatic+mission+${embassy.city}+flag`,
  ]

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0d2f4f] to-[#051829]">
      <div
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 50%, ${theme.accent} 100%)`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative bg-gradient-to-b from-transparent to-[#0a2540]/80 p-4 sm:p-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => router.back()}
                className="text-white hover:bg-white/20 backdrop-blur-sm text-sm sm:text-base"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                Retour
              </Button>
              <ProfileButton />
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              {embassy.ambassadorPhoto ? (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white/30 flex-shrink-0 shadow-2xl">
                  <img
                    src={embassy.ambassadorPhoto || "/placeholder.svg"}
                    alt={embassy.ambassador || "Ambassadeur"}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white/20 backdrop-blur-md border-2 border-white/30 flex items-center justify-center flex-shrink-0 shadow-2xl">
                  <Building2 className="w-12 h-12 sm:w-14 sm:h-14 text-white drop-shadow-lg" />
                </div>
              )}
              <div className="flex-1 text-center sm:text-left">
                <Badge className="mb-2 sm:mb-3 bg-[#d4af37] text-[#0a2540] hover:bg-[#b8941f] shadow-lg text-xs sm:text-sm">
                  Ambassade de la RDC
                </Badge>
                <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-2 drop-shadow-lg">
                  {embassy.city}, {embassy.country}
                </h1>
                {embassy.ambassador && (
                  <p className="text-white/90 text-base sm:text-lg flex items-center justify-center sm:justify-start gap-2">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base">Ambassadeur: {embassy.ambassador}</span>
                  </p>
                )}
                {embassy.website && (
                  <a
                    href={embassy.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2 sm:mt-3 text-white/90 hover:text-[#d4af37] transition-colors text-sm sm:text-base"
                  >
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                    Visiter le site web
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-8 sm:mb-12">
          <h2 className="text-white text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
            <Building2 className="w-6 h-6 sm:w-8 sm:h-8 text-[#d4af37]" />
            Galerie photos de l'ambassade
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {embassyPhotos.map((photo, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border-2 border-white/20 hover:border-[#d4af37]/50 transition-all duration-500 cursor-pointer shadow-xl hover:shadow-2xl"
                style={{
                  opacity: scrollY > 100 ? 1 : 0,
                  transform: `translateY(${scrollY > 100 ? 0 : 50}px)`,
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo || "/placeholder.svg"}
                    alt={`Ambassade de la RDC à ${embassy.city} - Photo ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white font-bold text-sm sm:text-base">Ambassade de la RDC</p>
                  <p className="text-white/80 text-xs sm:text-sm">
                    {embassy.city}, {embassy.country}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="news" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-white/20 h-auto">
                <TabsTrigger
                  value="news"
                  className="data-[state=active]:bg-[#d4af37] data-[state=active]:text-[#0a2540] text-xs sm:text-sm py-2 sm:py-2.5"
                >
                  Actualités
                </TabsTrigger>
                <TabsTrigger
                  value="contact"
                  className="data-[state=active]:bg-[#d4af37] data-[state=active]:text-[#0a2540] text-xs sm:text-sm py-2 sm:py-2.5"
                >
                  Contact
                </TabsTrigger>
                <TabsTrigger
                  value="services"
                  className="data-[state=active]:bg-[#d4af37] data-[state=active]:text-[#0a2540] text-xs sm:text-sm py-2 sm:py-2.5"
                >
                  Services
                </TabsTrigger>
              </TabsList>

              <TabsContent value="news" className="mt-4 sm:mt-6">
                <Card className="p-4 sm:p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20">
                  <h2 className="text-white text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                    <Newspaper className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4af37]" />
                    Actualités de la RDC
                  </h2>
                  {loadingNews ? (
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="p-3 sm:p-4 rounded-lg bg-white/5 border border-white/10 animate-pulse">
                          <div className="h-4 bg-white/10 rounded w-3/4 mb-2" />
                          <div className="h-3 bg-white/10 rounded w-full mb-1" />
                          <div className="h-3 bg-white/10 rounded w-2/3" />
                        </div>
                      ))}
                    </div>
                  ) : news.length > 0 ? (
                    <div className="space-y-3 sm:space-y-4">
                      {news.map((article, index) => (
                        <a
                          key={index}
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-4 sm:p-5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#d4af37]/50 transition-all group"
                          style={{
                            opacity: scrollY > 200 ? 1 : 0,
                            transform: `translateX(${scrollY > 200 ? 0 : -50}px)`,
                            transitionDelay: `${index * 100}ms`,
                          }}
                        >
                          <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-3 mb-2">
                            <Badge className="bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/30 text-xs">
                              {article.source}
                            </Badge>
                            <span className="text-white/50 text-xs">{formatDate(article.publishedAt)}</span>
                          </div>
                          <h3 className="text-white font-bold text-base sm:text-lg mb-2 group-hover:text-[#d4af37] transition-colors flex items-start gap-2">
                            {article.title}
                            <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </h3>
                          <p className="text-white/70 text-sm leading-relaxed">{article.description}</p>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Newspaper className="w-12 h-12 sm:w-16 sm:h-16 text-white/20 mx-auto mb-4" />
                      <p className="text-white/50 text-sm sm:text-base">Aucune actualité disponible pour le moment</p>
                    </div>
                  )}
                </Card>
              </TabsContent>

              <TabsContent value="contact" className="mt-4 sm:mt-6">
                <Card className="p-4 sm:p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20">
                  <h2 className="text-white text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4af37]" />
                    Informations de contact
                  </h2>
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white/60 text-xs sm:text-sm mb-1">Adresse</p>
                        <p className="text-white text-sm sm:text-lg leading-relaxed break-words">{embassy.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white/60 text-xs sm:text-sm mb-1">Téléphone</p>
                        <a
                          href={`tel:${embassy.phone}`}
                          className="text-white text-sm sm:text-lg hover:text-[#d4af37] transition-colors flex items-center gap-2 break-all"
                        >
                          {embassy.phone}
                          <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white/60 text-xs sm:text-sm mb-1">Email</p>
                        <a
                          href={`mailto:${embassy.email}`}
                          className="text-white text-sm sm:text-lg hover:text-[#d4af37] transition-colors flex items-center gap-2 break-all"
                        >
                          {embassy.email}
                          <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white/60 text-xs sm:text-sm mb-1">Heures d'ouverture</p>
                        <p className="text-white text-sm sm:text-lg break-words">{embassy.hours}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
                      <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-orange-200 font-medium text-xs sm:text-sm mb-1">Contact d'urgence 24/7</p>
                        <a
                          href={`tel:${embassy.emergencyContact}`}
                          className="text-orange-200 text-sm sm:text-lg hover:text-orange-100 transition-colors flex items-center gap-2 break-all"
                        >
                          {embassy.emergencyContact}
                          <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="services" className="mt-4 sm:mt-6">
                <Card className="p-4 sm:p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20">
                  <h2 className="text-white text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                    <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4af37]" />
                    Services disponibles
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {embassy.services.map((service, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 sm:p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#d4af37]/50 transition-all cursor-pointer group"
                      >
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#d4af37] group-hover:scale-125 transition-transform flex-shrink-0" />
                        <span className="text-white flex-1 text-sm sm:text-base">{service}</span>
                        <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-[#d4af37] transition-colors flex-shrink-0" />
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <Card className="p-4 sm:p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20">
              <h3 className="text-white text-lg sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-[#d4af37]" />
                Actions rapides
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <Button className="w-full bg-[#d4af37] hover:bg-[#b8941f] text-[#0a2540] justify-start group text-sm sm:text-base h-auto py-3">
                  <Calendar className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Prendre rendez-vous
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 hover:border-[#d4af37] justify-start bg-transparent group text-sm sm:text-base h-auto py-3"
                >
                  <FileText className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Documents requis
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 hover:border-[#d4af37] justify-start bg-transparent group text-sm sm:text-base h-auto py-3"
                >
                  <Users className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Assistance consulaire
                </Button>
              </div>
            </Card>

            <Card className="p-4 sm:p-5 bg-gradient-to-br from-orange-500/20 to-orange-600/10 border-2 border-orange-500/40">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-orange-300 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-orange-100 font-bold text-xs sm:text-sm mb-2">Information importante</p>
                  <p className="text-orange-200/80 text-xs leading-relaxed">
                    Veuillez prendre rendez-vous avant de vous présenter à l'ambassade. Les visites sans rendez-vous ne
                    sont pas acceptées.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
