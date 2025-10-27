export interface EmbassyTheme {
  primary: string
  secondary: string
  accent: string
  gradient: string
}

export const embassyThemes: Record<string, EmbassyTheme> = {
  // Europe
  france: {
    primary: "#0055A4",
    secondary: "#EF4135",
    accent: "#FFFFFF",
    gradient: "from-[#0055A4] via-[#FFFFFF] to-[#EF4135]",
  },
  belgique: {
    primary: "#000000",
    secondary: "#FDDA24",
    accent: "#EF3340",
    gradient: "from-[#000000] via-[#FDDA24] to-[#EF3340]",
  },
  allemagne: {
    primary: "#000000",
    secondary: "#DD0000",
    accent: "#FFCE00",
    gradient: "from-[#000000] via-[#DD0000] to-[#FFCE00]",
  },
  espagne: {
    primary: "#AA151B",
    secondary: "#F1BF00",
    accent: "#FFFFFF",
    gradient: "from-[#AA151B] via-[#F1BF00] to-[#AA151B]",
  },
  italie: {
    primary: "#009246",
    secondary: "#FFFFFF",
    accent: "#CE2B37",
    gradient: "from-[#009246] via-[#FFFFFF] to-[#CE2B37]",
  },
  "pays-bas": {
    primary: "#21468B",
    secondary: "#FFFFFF",
    accent: "#AE1C28",
    gradient: "from-[#AE1C28] via-[#FFFFFF] to-[#21468B]",
  },
  "royaume-uni": {
    primary: "#012169",
    secondary: "#C8102E",
    accent: "#FFFFFF",
    gradient: "from-[#012169] via-[#FFFFFF] to-[#C8102E]",
  },
  portugal: {
    primary: "#006600",
    secondary: "#FF0000",
    accent: "#FFD700",
    gradient: "from-[#006600] via-[#FF0000] to-[#FFD700]",
  },
  suisse: {
    primary: "#FF0000",
    secondary: "#FFFFFF",
    accent: "#FF0000",
    gradient: "from-[#FF0000] via-[#FFFFFF] to-[#FF0000]",
  },
  // Americas
  "etats-unis": {
    primary: "#3C3B6E",
    secondary: "#B22234",
    accent: "#FFFFFF",
    gradient: "from-[#3C3B6E] via-[#FFFFFF] to-[#B22234]",
  },
  canada: {
    primary: "#FF0000",
    secondary: "#FFFFFF",
    accent: "#FF0000",
    gradient: "from-[#FF0000] via-[#FFFFFF] to-[#FF0000]",
  },
  bresil: {
    primary: "#009B3A",
    secondary: "#FEDF00",
    accent: "#002776",
    gradient: "from-[#009B3A] via-[#FEDF00] to-[#002776]",
  },
  // Africa
  "afrique-du-sud": {
    primary: "#007A4D",
    secondary: "#DE3831",
    accent: "#FFB612",
    gradient: "from-[#007A4D] via-[#FFB612] to-[#DE3831]",
  },
  kenya: {
    primary: "#000000",
    secondary: "#BB0000",
    accent: "#006600",
    gradient: "from-[#000000] via-[#BB0000] to-[#006600]",
  },
  senegal: {
    primary: "#00853F",
    secondary: "#FDEF42",
    accent: "#E31B23",
    gradient: "from-[#00853F] via-[#FDEF42] to-[#E31B23]",
  },
  // Asia
  chine: {
    primary: "#DE2910",
    secondary: "#FFDE00",
    accent: "#DE2910",
    gradient: "from-[#DE2910] via-[#FFDE00] to-[#DE2910]",
  },
  japon: {
    primary: "#BC002D",
    secondary: "#FFFFFF",
    accent: "#BC002D",
    gradient: "from-[#FFFFFF] via-[#BC002D] to-[#FFFFFF]",
  },
  // Default RDC theme
  default: {
    primary: "#0a2540",
    secondary: "#d4af37",
    accent: "#1a3a5a",
    gradient: "from-[#0a2540] via-[#1a3a5a] to-[#d4af37]",
  },
}

export function getEmbassyTheme(countryId: string): EmbassyTheme {
  return embassyThemes[countryId] || embassyThemes.default
}
