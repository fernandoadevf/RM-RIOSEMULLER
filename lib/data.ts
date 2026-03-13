export type PropertyType = 'casa' | 'apartamento' | 'terreno'

export interface Property {
  id: string
  title: string
  type: PropertyType
  price: number
  location: string
  neighborhood: string
  city: string
  state: string
  area: number
  bedrooms?: number
  bathrooms?: number
  parking?: number
  description: string
  features: string[]
  images: string[]
  featured: boolean
  phone: string
  createdAt: string
}

export interface Feedback {
  id: string
  name: string
  role: string
  content: string
  image: string
  rating: number
}

// Dados centralizados - fácil de atualizar
export const properties: Property[] = [
  {
    id: '1',
    title: 'Mansão Vista Mar',
    type: 'casa',
    price: 8500000,
    location: 'Av. Beira Mar, 1500',
    neighborhood: 'Jurerê Internacional',
    city: 'Florianópolis',
    state: 'SC',
    area: 850,
    bedrooms: 6,
    bathrooms: 8,
    parking: 6,
    description: 'Mansão espetacular com vista panorâmica para o mar. Acabamentos de altíssimo padrão, piscina infinita, espaço gourmet completo e jardim paisagístico. Uma obra de arte arquitetônica em um dos endereços mais exclusivos do Brasil.',
    features: ['Piscina Infinita', 'Vista Mar', 'Elevador', 'Home Theater', 'Adega Climatizada', 'Spa', 'Quadra de Tênis'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
    ],
    featured: true,
    phone: '(48) 99999-1111',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Penthouse Jardins',
    type: 'apartamento',
    price: 12000000,
    location: 'Rua Oscar Freire, 900',
    neighborhood: 'Jardins',
    city: 'São Paulo',
    state: 'SP',
    area: 520,
    bedrooms: 4,
    bathrooms: 6,
    parking: 4,
    description: 'Cobertura duplex nos Jardins com terraço de 200m². Vista privilegiada para a cidade, acabamentos italianos e automação completa. O ápice do luxo paulistano.',
    features: ['Terraço Panorâmico', 'Piscina Privativa', 'Automação Total', 'Lareira', 'Closet Master'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200',
    ],
    featured: true,
    phone: '(11) 99999-2222',
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    title: 'Casa Contemporânea',
    type: 'casa',
    price: 5800000,
    location: 'Condomínio Alphaville',
    neighborhood: 'Alphaville',
    city: 'Barueri',
    state: 'SP',
    area: 620,
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    description: 'Arquitetura contemporânea com linhas retas e integração total com a natureza. Iluminação natural abundante, materiais nobres e projeto paisagístico assinado.',
    features: ['Piscina Aquecida', 'Espaço Gourmet', 'Escritório', 'Brinquedoteca', 'Jardim Vertical'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200',
    ],
    featured: true,
    phone: '(11) 99999-3333',
    createdAt: '2024-03-10',
  },
  {
    id: '4',
    title: 'Terreno Nobre',
    type: 'terreno',
    price: 3200000,
    location: 'Condomínio Fazenda Boa Vista',
    neighborhood: 'Fazenda Boa Vista',
    city: 'Porto Feliz',
    state: 'SP',
    area: 5000,
    description: 'Terreno privilegiado no condomínio mais exclusivo do interior paulista. Topografia plana, vista para o lago e cercado por natureza preservada.',
    features: ['Vista Lago', 'Topografia Plana', 'Área Verde', 'Infraestrutura Completa'],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200',
      'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=1200',
    ],
    featured: false,
    phone: '(11) 99999-4444',
    createdAt: '2024-01-25',
  },
  {
    id: '5',
    title: 'Apartamento Leblon',
    type: 'apartamento',
    price: 9500000,
    location: 'Av. Delfim Moreira, 800',
    neighborhood: 'Leblon',
    city: 'Rio de Janeiro',
    state: 'RJ',
    area: 380,
    bedrooms: 4,
    bathrooms: 5,
    parking: 3,
    description: 'Apartamento frontal para o mar no Leblon. Reforma impecável, varanda generosa e o melhor pôr do sol do Rio de Janeiro.',
    features: ['Vista Mar', 'Varanda Gourmet', 'Dependência Completa', 'Lazer Completo'],
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
    ],
    featured: true,
    phone: '(21) 99999-5555',
    createdAt: '2024-02-28',
  },
  {
    id: '6',
    title: 'Villa Toscana',
    type: 'casa',
    price: 7200000,
    location: 'Condomínio Quinta da Baroneza',
    neighborhood: 'Quinta da Baroneza',
    city: 'Bragança Paulista',
    state: 'SP',
    area: 750,
    bedrooms: 5,
    bathrooms: 7,
    parking: 5,
    description: 'Casa inspirada nas villas toscanas com materiais importados da Itália. Vinícola privativa, adega subterrânea e vista para as montanhas.',
    features: ['Vinícola', 'Adega', 'Piscina', 'Campo de Golfe', 'Heliponto'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200',
    ],
    featured: false,
    phone: '(11) 99999-6666',
    createdAt: '2024-03-05',
  },
  {
    id: '7',
    title: 'Terreno Frente Mar',
    type: 'terreno',
    price: 15000000,
    location: 'Praia do Forte',
    neighborhood: 'Praia do Forte',
    city: 'Mata de São João',
    state: 'BA',
    area: 8000,
    description: 'Terreno exclusivo com 50 metros de frente para o mar na Praia do Forte. Oportunidade única para construir a casa dos sonhos no paraíso baiano.',
    features: ['Frente Mar', 'Área Verde', 'Documentação OK', 'Infraestrutura'],
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200',
    ],
    featured: true,
    phone: '(71) 99999-7777',
    createdAt: '2024-02-10',
  },
  {
    id: '8',
    title: 'Cobertura Ipanema',
    type: 'apartamento',
    price: 18000000,
    location: 'Rua Vinícius de Moraes, 200',
    neighborhood: 'Ipanema',
    city: 'Rio de Janeiro',
    state: 'RJ',
    area: 600,
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    description: 'A cobertura mais desejada de Ipanema. 360 graus de vista, piscina com borda infinita e acabamentos de grife. Um verdadeiro palácio nas alturas.',
    features: ['Vista 360°', 'Piscina Infinita', 'Sauna', 'Churrasqueira', 'Automação'],
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
    ],
    featured: false,
    phone: '(21) 99999-8888',
    createdAt: '2024-03-15',
  },
]

export const feedbacks: Feedback[] = [
  {
    id: '1',
    name: 'Roberto Mendes',
    role: 'Empresário',
    content: 'Experiência excepcional do início ao fim. A equipe entendeu exatamente o que eu procurava e encontrou a casa perfeita para minha família. Profissionalismo impecável.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    rating: 5,
  },
  {
    id: '2',
    name: 'Fernanda Costa',
    role: 'Médica',
    content: 'Comprar meu apartamento foi mais fácil do que imaginei. Atendimento personalizado e discreto, exatamente como deve ser quando se trata de imóveis de alto padrão.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    rating: 5,
  },
  {
    id: '3',
    name: 'Carlos Eduardo Silva',
    role: 'Investidor',
    content: 'Já realizei três investimentos através da Élite Imóveis. Sempre com excelentes retornos e assessoria completa. Recomendo fortemente para quem busca qualidade.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    rating: 5,
  },
  {
    id: '4',
    name: 'Ana Beatriz Rocha',
    role: 'Arquiteta',
    content: 'Como profissional da área, sou exigente na escolha de parceiros. A curadoria de imóveis é impecável e o conhecimento técnico da equipe impressiona.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    rating: 5,
  },
]

// Funções auxiliares para filtragem
export function getPropertiesByType(type: PropertyType): Property[] {
  return properties.filter(p => p.type === type)
}

export function getFeaturedProperties(): Property[] {
  return properties.filter(p => p.featured)
}

export function getPropertyById(id: string): Property | undefined {
  return properties.find(p => p.id === id)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export const propertyTypeLabels: Record<PropertyType, string> = {
  casa: 'Casas',
  apartamento: 'Apartamentos',
  terreno: 'Terrenos',
}
