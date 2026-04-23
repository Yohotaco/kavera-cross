import React from 'react'
import { motion } from 'framer-motion'
import { Dumbbell, Target, Users, TrendingUp } from 'lucide-react'
import { waUrl } from '../brand'

const modalities = [
  {
    icon: Dumbbell,
    title: 'Musculação',
    desc: 'Equipamentos modernos e profissionais para te ajudar a crescer com segurança e técnica.',
    tag: 'Todos os níveis',
  },
  {
    icon: Target,
    title: 'CrossFit',
    desc: 'Treinos funcionais de alta intensidade que desafiam corpo e mente. Venha descobrir seu limite.',
    tag: 'Alta intensidade',
  },
  {
    icon: Users,
    title: 'Treino em Grupo',
    desc: 'A galera treina junto e se empurra. Turmas com hora marcada, professor presente, resultado garantido.',
    tag: 'Turmas fixas',
  },
  {
    icon: TrendingUp,
    title: 'Acompanhamento',
    desc: 'Objetivos definidos, resultados alcançados. Professores que monitoram sua evolução de verdade.',
    tag: 'Evolução real',
  },
]

export default function Modalities() {
  return (
    <section id="modalities" className="py-24 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-kavera-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">
            ☠ O que oferecemos
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="section-title leading-none">
              EQUIPAMENTOS
              <span className="block text-kavera-500">MODERNOS.</span>
            </h2>
            <p className="text-gray-500 max-w-xs text-sm">
              Tudo que você precisa pra evoluir em um único lugar.
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-px bg-white/[0.05]">
          {modalities.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#080808] p-8 group hover:bg-kavera-950/30 transition-colors duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-kavera-900/40 border border-kavera-800/30 flex items-center justify-center flex-shrink-0 group-hover:bg-kavera-700/30 transition-colors">
                  <m.icon className="w-5 h-5 text-kavera-400" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-black text-white uppercase tracking-wider">{m.title}</h3>
                    <span className="text-xs text-kavera-500 border border-kavera-800/40 px-2 py-0.5 uppercase tracking-wider">
                      {m.tag}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Banner final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-1 bg-kavera-700 p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
            <span className="text-[20rem] leading-none">💀</span>
          </div>
          <div className="relative z-10">
            <p className="text-kavera-200 font-bold uppercase tracking-[0.3em] text-sm mb-3">
              🚀 Objetivos definidos, resultados alcançados!
            </p>
            <h3 className="text-3xl sm:text-4xl font-black text-white uppercase mb-6">
              Sua primeira aula é GRÁTIS.
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open(waUrl(), '_blank')}
              className="bg-white text-kavera-700 font-black uppercase tracking-widest px-10 py-4 hover:bg-kavera-50 transition-colors"
              style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
            >
              Matricular agora
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
