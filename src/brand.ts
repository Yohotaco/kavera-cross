export const BRAND = {
  name: 'Kavera Cross',
  fullName: 'Kavera Cross Musculação',
  unit: 'Unidade Catalão',
  slogan: 'Disciplina e constância constroem resultados.',
  slogan2: 'Aqui é evolução de verdade, todos os dias.',
  challenge: 'Você aguenta?',
  cta: 'Aula experimental GRÁTIS!',
  city: 'Catalão',
  state: 'GO',
  address: 'Av. Paraná, 3471/3491',
  addressFull: 'Av. Paraná, 3471/3491 - Catalão, GO',
  phoneDisplay: '(37) 99928-5790',
  phoneE164: '+5537999285790',
  whatsapp: '5537999285790',
  instagramMain: 'https://www.instagram.com/ctkavera_/',
  instagramUnit: 'https://www.instagram.com/kaveracrosscatalao/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Paran%C3%A1+3471+Catal%C3%A3o+GO',
  classTimes: ['06:00', '08:00', '09:00', '10:00', '16:00', '17:00', '18:10', '19:00', '20:00'],
  openingHours: [
    { day: 'Segunda a Quinta', time: '05h às 22h' },
    { day: 'Sexta-feira',      time: '05h às 21:30' },
    { day: 'Sábado',           time: '07h às 12h' },
    { day: 'Domingo',          time: '07h às 12h' },
  ],
} as const

export function waUrl(msg?: string) {
  const text = msg ?? 'Olá! Quero saber sobre a aula experimental GRÁTIS da Kavera Cross!'
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`
}
