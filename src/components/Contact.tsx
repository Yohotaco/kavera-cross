import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, MessageCircle, Phone, Instagram } from 'lucide-react'
import { BRAND, waUrl } from '../brand'

export default function Contact() {
  const items = [
    {
      icon: Phone,
      label: 'Telefone',
      value: BRAND.phoneDisplay,
      href: `tel:${BRAND.phoneE164}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: BRAND.phoneDisplay,
      href: waUrl(),
    },
    {
      icon: MapPin,
      label: 'Endereço',
      value: BRAND.addressFull,
      href: BRAND.mapsUrl,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@ctkavera_',
      href: BRAND.instagramMain,
    },
  ]

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-kavera-600 to-transparent" />

      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-kavera-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">☠ Fale com a gente</p>
          <h2 className="section-title leading-none">
            COMECE
            <span className="text-kavera-500"> HOJE.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-3">
            {items.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-5 bg-white/[0.03] border border-white/[0.06] hover:border-kavera-600/40 hover:bg-kavera-900/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-kavera-900/40 border border-kavera-800/30 flex items-center justify-center flex-shrink-0 group-hover:bg-kavera-700/30 transition-colors">
                  <item.icon className="w-5 h-5 text-kavera-400" />
                </div>
                <div>
                  <p className="text-gray-600 text-xs uppercase tracking-widest mb-0.5">{item.label}</p>
                  <p className="text-white font-semibold group-hover:text-kavera-300 transition-colors">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {/* Map placeholder */}
            <div className="bg-white/[0.02] border border-white/[0.06] h-48 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(rgba(37,99,235,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.5) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px',
                }}
              />
              <div className="relative z-10 text-center">
                <MapPin className="w-10 h-10 text-kavera-600 mx-auto mb-2" />
                <p className="text-white font-bold">{BRAND.address}</p>
                <p className="text-gray-500 text-sm">{BRAND.city}, {BRAND.state}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.open(BRAND.mapsUrl, '_blank')}
              className="btn-outline-kavera text-sm py-3 text-center"
            >
              Abrir no Google Maps
            </motion.button>

            {/* Final CTA */}
            <div className="bg-kavera-900/20 border border-kavera-700/30 p-6">
              <p className="text-kavera-400 font-bold uppercase tracking-wider text-sm mb-2">
                ☠ Primeira aula grátis
              </p>
              <p className="text-gray-400 text-sm mb-4">
                Manda uma mensagem agora e vem conhecer a Kavera. Sem compromisso.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(waUrl(), '_blank')}
                className="btn-kavera w-full text-center text-sm py-3 blue-glow"
              >
                💬 Falar no WhatsApp
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
