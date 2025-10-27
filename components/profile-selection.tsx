"use client"

interface ProfileSelectionProps {
  onSelect: (profile: string) => void
}

const profiles = [
  {
    id: "citizen",
    title: "Citoyen Congolais",
    description: "Services consulaires pour les citoyens de la RDC",
    icon: "🇨🇩",
  },
  {
    id: "visitor",
    title: "Visiteur Étranger",
    description: "Services pour les visiteurs internationaux",
    icon: "🌍",
  },
]

export default function ProfileSelection({ onSelect }: ProfileSelectionProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      {/* Header */}
      <div className="bg-[#0a2540] text-white py-6 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-balance">Qui êtes-vous ?</h1>
          <p className="text-white/70 mt-2 text-sm">Sélectionnez votre profil</p>
        </div>
      </div>

      {/* Profile Options */}
      <div className="flex-1 p-6 flex items-center">
        <div className="max-w-2xl mx-auto w-full space-y-4">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              onClick={() => onSelect(profile.id)}
              className="w-full bg-white rounded-xl p-8 shadow-sm border-2 border-[#e5e7eb] hover:border-[#d4af37] hover:shadow-lg transition-all duration-200 group"
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="text-6xl">{profile.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold text-[#0a2540] group-hover:text-[#d4af37] transition-colors">
                    {profile.title}
                  </h3>
                  <p className="text-[#6b7280] mt-2">{profile.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
