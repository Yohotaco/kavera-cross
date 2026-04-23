export const BRAND = {
  name: 'Kavera Cross',
  fullName: 'Kavera Cross Musculação',
  slogan: 'Disciplina e constância constroem resultados.',
  slogan2: 'Aqui é evolução de verdade, todos os dias.',
  challenge: 'Você aguenta?',
  cta: 'Aula experimental GRÁTIS!',
  instagramMain: 'https://www.instagram.com/ctkavera_/',
  instagramUnit: 'https://www.instagram.com/kaveracrosscatalao/',
  classTimes: ['06:00', '08:00', '09:00', '10:00', '16:00', '17:00', '18:10', '19:00', '20:00'],
  openingHours: [
    { day: 'Segunda a Quinta', time: '05h às 22h' },
    { day: 'Sexta-feira',      time: '05h às 21:30' },
    { day: 'Sábado',           time: '07h às 12h' },
    { day: 'Domingo',          time: '07h às 12h' },
  ],
  units: [
    {
      id: 'catalao',
      name: 'Unidade Catalão',
      city: 'Divinópolis, MG',
      address: 'Av. Paraná, 3471 - Vila Belo Horizonte',
      addressFull: 'Av. Paraná, 3471 - Vila Belo Horizonte, Divinópolis - MG, 35501-170',
      phoneDisplay: '(37) 99964-2473',
      phoneE164: '+5537999642473',
      whatsapp: '5537999642473',
      mapsUrl: 'https://www.google.com/maps/place/Kavera+Cross+Muscula%C3%A7%C3%A3o/@-20.1529496,-44.9016846,17z',
    },
    {
      id: 'planalto',
      name: 'Unidade Planalto',
      city: 'Divinópolis, MG',
      address: 'R. Castro Alves, 639 - Planalto',
      addressFull: 'R. Castro Alves, 639 - Planalto, Divinópolis - MG, 35501-205',
      phoneDisplay: '(37) 99928-5790',
      phoneE164: '+5537999285790',
      whatsapp: '5537999285790',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=R.+Castro+Alves+639+Planalto+Divin%C3%B3polis+MG',
    },
  ],
} as const

export function waUrl(unitWhatsapp?: string, msg?: string) {
  const number = unitWhatsapp ?? BRAND.units[0].whatsapp
  const text = msg ?? 'Olá! Quero saber sobre a aula experimental GRÁTIS da Kavera Cross!'
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
