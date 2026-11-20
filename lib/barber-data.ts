export type ServiceCategory = "cabelo" | "barba" | "combos"

export const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: "cabelo", label: "Cabelo" },
  { id: "barba", label: "Barba" },
  { id: "combos", label: "Combos" },
]

export const services = [
  {
    id: "corte-classico",
    category: "cabelo" as const,
    name: "Corte clássico",
    description: "Tesoura e máquina, no seu estilo.",
    duration: "45 min",
    price: "R$ 55,00",
  },
  {
    id: "degrade",
    category: "cabelo" as const,
    name: "Degradê na régua",
    description: "Acabamento preciso, do seu jeito.",
    duration: "50 min",
    price: "R$ 65,00",
  },
  {
    id: "corte-infantil",
    category: "cabelo" as const,
    name: "Corte infantil",
    description: "Um corte leve para os pequenos.",
    duration: "40 min",
    price: "R$ 45,00",
  },
  {
    id: "barba-completa",
    category: "barba" as const,
    name: "Barba completa",
    description: "Toalha quente e navalha clássica.",
    duration: "35 min",
    price: "R$ 45,00",
  },
  {
    id: "barba-express",
    category: "barba" as const,
    name: "Barba express",
    description: "Contorno e acabamento impecáveis.",
    duration: "20 min",
    price: "R$ 30,00",
  },
  {
    id: "corte-barba",
    category: "combos" as const,
    name: "Corte + barba",
    description: "O cuidado completo em uma visita.",
    duration: "1h 15 min",
    price: "R$ 90,00",
  },
  {
    id: "corte-barboterapia",
    category: "combos" as const,
    name: "Corte + barboterapia",
    description: "Ritual completo, da cabeça ao rosto.",
    duration: "1h 30 min",
    price: "R$ 115,00",
  },
]

export const barbers = [
  {
    id: "caio",
    name: "Caio Martins",
    specialty: "Especialista em degradê",
    image: "/images/barber-caio.png",
    experience: "8 anos de cadeira",
  },
  {
    id: "diego",
    name: "Diego Nunes",
    specialty: "Barboterapia & navalha",
    image: "/images/barber-diego.png",
    experience: "12 anos de cadeira",
  },
  {
    id: "lucas",
    name: "Lucas Almeida",
    specialty: "Cortes clássicos",
    image: "/images/barber-lucas.png",
    experience: "5 anos de cadeira",
  },
]

export const galleryCategories = [
  "Todos",
  "Cortes & degradê",
  "Barba & navalha",
  "O espaço",
] as const

export const galleryItems = [
  {
    id: "fade",
    title: "Degradê com textura",
    barber: "Caio Martins",
    category: "Cortes & degradê",
    image: "/images/gallery-fade.png",
    alt: "Detalhe de um corte degradê sendo finalizado na barbearia",
    featured: true,
    service: "degrade",
  },
  {
    id: "shave",
    title: "Ritual da navalha",
    barber: "Diego Nunes",
    category: "Barba & navalha",
    image: "/images/gallery-shave.png",
    alt: "Barbeiro realizando um ritual de barba com toalha quente",
    featured: false,
    service: "barba-completa",
  },
  {
    id: "lounge",
    title: "Um espaço para desacelerar",
    barber: "Jão Barber's Shop",
    category: "O espaço",
    image: "/images/gallery-lounge.png",
    alt: "Interior acolhedor da Jão Barber's Shop com cadeiras de couro e luz quente",
    featured: false,
    service: "corte-classico",
  },
  {
    id: "hero-cut",
    title: "Clássico, sem pressa",
    barber: "Lucas Almeida",
    category: "Cortes & degradê",
    image: "/images/barbershop-hero.png",
    alt: "Barbeiro trabalhando em um corte clássico em uma cadeira de couro",
    featured: false,
    service: "corte-classico",
  },
  {
    id: "fade-detail",
    title: "Acabamento de precisão",
    barber: "Caio Martins",
    category: "Cortes & degradê",
    image: "/images/gallery-fade.png",
    alt: "Acabamento preciso de cabelo com máquina de corte",
    featured: false,
    service: "degrade",
  },
]
