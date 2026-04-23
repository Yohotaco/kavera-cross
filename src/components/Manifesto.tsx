import React from 'react'
import { motion } from 'framer-motion'
import { Flame, Shield, Zap } from 'lucide-react'
import { BRAND, waUrl } from '../brand'

const pillars = [
  {
    icon: Flame,
    title: 'Intensidade',
    desc: 'Treinos que testam seus limites e fazem você descobrir do que é capaz.',
  },
  {
    icon: Shield,
    title: 'Disciplina',
    desc: 'Resultado não é sorte. É presença, constância e vontade de evoluir.',
  },
  {
    icon: Zap,
    title: 'Comunidade',
    desc: 'Na Kavera, você não treina sozinho. A turma empurra junto.',
  },
]

export default function Manifesto() {
  return (
    <section id="manifesto" className="py-24 bg-[#080808] relative overflow-hidden">
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-kavera-600 to-transparent" />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-kavera-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">
              ☠ Quem somos
            </p>
            <h2 className="section-title mb-6 leading-none">
              MAIS QUE
              <span className="block text-kavera-500">UMA ACADEMIA.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              A Kavera Cross é pra quem não aceita mediocridade. Musculação, cross
              e funcional em um único lugar, com profissionais que cobram e te fazem
              crescer.
            </p>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Com duas unidades em Divinópolis, a Kavera tem turmas para todos os
              horários — de quem acorda cedo até quem sai tarde do trabalho.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open(waUrl(), '_blank')}
              className="btn-kavera"
            >
              Fazer parte agora
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-4 p-5 bg-white/[0.03] border border-white/[0.06] hover:border-kavera-700/40 transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-kavera-900/50 border border-kavera-700/30 flex items-center justify-center group-hover:bg-kavera-700/20 transition-colors">
                  <p.icon className="w-5 h-5 text-kavera-400" />
                </div>
                <div>
                  <h3 className="font-black text-white uppercase tracking-wider mb-1">{p.title}</h3>
                  <p className="text-gray-500 text-sm">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
