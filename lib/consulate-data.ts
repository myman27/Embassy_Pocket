export interface Consulate {
  id: string
  city: string
  country: string
  address: string
  phone: string
  email: string
  hours: string
  services: string[]
  emergencyContact?: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export const consulateData: Consulate[] = [
  {
    id: "paris-france",
    city: "Paris",
    country: "France",
    address: "32 Cours Albert 1er, 75008 Paris, France",
    phone: "+33 1 42 25 57 50",
    email: "consulat.paris@diplomatie.cd",
    hours: "Lun-Ven: 09h00 - 16h00",
    services: [
      "Passeports et visas",
      "Actes d'état civil",
      "Légalisation de documents",
      "Assistance consulaire",
      "Carte d'identité nationale",
    ],
    emergencyContact: "+33 6 12 34 56 78",
    coordinates: { lat: 48.8656, lng: 2.3069 },
  },
  {
    id: "brussels-belgium",
    city: "Bruxelles",
    country: "Belgique",
    address: "Avenue de Tervueren 281, 1150 Bruxelles, Belgique",
    phone: "+32 2 771 20 10",
    email: "consulat.bruxelles@diplomatie.cd",
    hours: "Lun-Ven: 09h00 - 15h30",
    services: [
      "Passeports et visas",
      "Actes d'état civil",
      "Légalisation de documents",
      "Assistance consulaire",
      "Attestations diverses",
    ],
    emergencyContact: "+32 475 12 34 56",
    coordinates: { lat: 50.8333, lng: 4.4167 },
  },
  {
    id: "london-uk",
    city: "Londres",
    country: "Royaume-Uni",
    address: "45-49 Great Portland Street, London W1W 7LQ, UK",
    phone: "+44 20 7580 3931",
    email: "consulat.london@diplomatie.cd",
    hours: "Lun-Ven: 09h30 - 16h00",
    services: [
      "Passeports et visas",
      "Actes d'état civil",
      "Légalisation de documents",
      "Assistance consulaire",
      "Services notariaux",
    ],
    emergencyContact: "+44 7700 900 123",
    coordinates: { lat: 51.5194, lng: -0.1438 },
  },
  {
    id: "washington-usa",
    city: "Washington DC",
    country: "États-Unis",
    address: "1100 Connecticut Avenue NW, Suite 725, Washington DC 20036, USA",
    phone: "+1 202 234 7690",
    email: "consulat.washington@diplomatie.cd",
    hours: "Lun-Ven: 09h00 - 17h00",
    services: [
      "Passeports et visas",
      "Actes d'état civil",
      "Légalisation de documents",
      "Assistance consulaire",
      "Services aux étudiants",
    ],
    emergencyContact: "+1 202 555 0199",
    coordinates: { lat: 38.9072, lng: -77.0369 },
  },
  {
    id: "johannesburg-sa",
    city: "Johannesburg",
    country: "Afrique du Sud",
    address: "45 Rivonia Road, Sandhurst, Johannesburg 2196, South Africa",
    phone: "+27 11 783 4294",
    email: "consulat.johannesburg@diplomatie.cd",
    hours: "Lun-Ven: 08h30 - 15h30",
    services: [
      "Passeports et visas",
      "Actes d'état civil",
      "Légalisation de documents",
      "Assistance consulaire",
      "Services commerciaux",
    ],
    emergencyContact: "+27 82 123 4567",
    coordinates: { lat: -26.1076, lng: 28.0567 },
  },
  {
    id: "nairobi-kenya",
    city: "Nairobi",
    country: "Kenya",
    address: "Electricity House, 10th Floor, Harambee Avenue, Nairobi, Kenya",
    phone: "+254 20 221 5771",
    email: "consulat.nairobi@diplomatie.cd",
    hours: "Lun-Ven: 09h00 - 16h00",
    services: [
      "Passeports et visas",
      "Actes d'état civil",
      "Légalisation de documents",
      "Assistance consulaire",
      "Services régionaux",
    ],
    emergencyContact: "+254 722 123 456",
    coordinates: { lat: -1.2864, lng: 36.8172 },
  },
]
