"use client"

interface LanguageSelectionProps {
  onSelect: (language: string) => void
}

const languages = [
  { code: "ln", name: "Lingala", flag: "🇨🇩" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "en", name: "English", flag: "🇬🇧" },
]

export default function LanguageSelection({ onSelect }: LanguageSelectionProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      {/* Header */}
      <div className="bg-[#0a2540] text-white py-6 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-balance">Choisissez votre langue</h1>
          <p className="text-white/70 mt-2 text-sm">Select your language</p>
        </div>
      </div>

      {/* Language Options */}
      <div className="flex-1 p-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => onSelect(language.code)}
              className="w-full bg-white rounded-xl p-6 shadow-sm border border-[#e5e7eb] hover:border-[#d4af37] hover:shadow-md transition-all duration-200 flex items-center gap-4 group"
            >
              <div className="text-4xl">{language.flag}</div>
              <div className="flex-1 text-left">
                <h3 className="text-xl font-semibold text-[#1a1a1a] group-hover:text-[#0a2540]">{language.name}</h3>
              </div>
              <svg
                className="w-6 h-6 text-[#6b7280] group-hover:text-[#d4af37] transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
