import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, MessageCircle, Phone, Instagram } from 'lucide-react'
import { BRAND, waUrl } from '../brand'

export default function Contact() {
  const [activeUnit, setActiveUnit] = useState<'catalao' | 'planalto'>('catalao')
  const unit = BRAND.units.find(u => u.id === activeUnit) ?? BRAND.units[0]

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-kavera-600 to-transparent" />

      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-kavera-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">☠ Encontre a gente</p>
          <h2 className="section-title leading-none">
            DUAS
            <span className="text-kavera-500"> UNIDADES.</span>
          </h2>
          <p className="text-gray-500 mt-3">Uma perto de você. Nenhuma desculpa.</p>
        </motion.div>

        {/* Unit selector tabs */}
        <div className="flex gap-2 mb-10">
          {BRAND.units.map(u => (
            <button
              key={u.id}
              onClick={() => setActiveUnit(u.id as 'catalao' | 'planalto')}
              className={`px-6 py-3 font-black uppercase tracking-wider text-sm transition-all duration-200 ${
                activeUnit === u.id
                  ? 'bg-kavera-600 text-white blue-glow'
                  : 'bg-white/[0.03] border border-white/[0.08] text-gray-400 hover:text-white hover:border-kavera-700/40'
              }`}
              style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
            >
              {u.name}
            </button>
          ))}
        </div>

        <motion.div
          key={activeUnit}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Contact info */}
          <div className="space-y-3">
            {[
              { icon: Phone, label: 'Telefone', value: unit.phoneDisplay, href: `tel:${unit.phoneE164}` },
              { icon: MessageCircle, label: 'WhatsApp', value: unit.phoneDisplay, href: waUrl(unit.whatsapp) },
              { icon: MapPin, label: 'Endereço', value: unit.addressFull, href: unit.mapsUrl },
              { icon: Instagram, label: 'Instagram', value: '@ctkavera_', href: BRAND.instagramMain },
            ].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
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

          <div className="flex flex-col gap-5">
            {/* Map placeholder */}
            <div className="bg-white/[0.02] border border-white/[0.06] h-44 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(rgba(37,99,235,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.5) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px',
                }}
              />
              <div className="relative z-10 text-center">
                <MapPin className="w-10 h-10 text-kavera-600 mx-auto mb-2" />
                <p className="text-white font-bold">{unit.address}</p>
                <p className="text-gray-500 text-sm">{unit.city}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.open(unit.mapsUrl, '_blank')}
              className="btn-outline-kavera text-sm py-3 text-center"
            >
              Abrir no Google Maps
            </motion.button>

            {/* CTA */}
            <div className="bg-kavera-900/20 border border-kavera-700/30 p-6">
              <p className="text-kavera-400 font-bold uppercase tracking-wider text-sm mb-2">
                ☠ Primeira aula grátis
              </p>
              <p className="text-gray-400 text-sm mb-4">
                Manda mensagem pra <span className="text-white font-semibold">{unit.name}</span> e vem conhecer.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(waUrl(unit.whatsapp), '_blank')}
                className="btn-kavera w-full text-center text-sm py-3 blue-glow"
              >
                💬 Falar com a {unit.name}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Both units quick links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 grid sm:grid-cols-2 gap-4"
        >
          {BRAND.units.map(u => (
            <button
              key={u.id}
              onClick={() => window.open(waUrl(u.whatsapp), '_blank')}
              className="flex items-center justify-between p-5 bg-white/[0.03] border border-white/[0.06] hover:border-kavera-600/40 hover:bg-kavera-900/10 transition-all group"
            >
              <div className="text-left">
                <p className="text-white font-black uppercase tracking-wider text-sm">{u.name}</p>
                <p className="text-gray-500 text-xs mt-0.5">{u.city} · {u.phoneDisplay}</p>
              </div>
              <MessageCircle className="w-5 h-5 text-kavera-600 group-hover:text-kavera-400 transition-colors" />
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
