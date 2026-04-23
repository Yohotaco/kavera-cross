import React from 'react'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { BRAND, waUrl } from '../brand'

export default function Schedule() {
  return (
    <section id="schedule" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, rgba(37,99,235,0.3) 0px, rgba(37,99,235,0.3) 1px, transparent 1px, transparent 40px)`,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-kavera-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">
            ☠ Horários
          </p>
          <h2 className="section-title mb-4">
            NOSSAS
            <span className="text-kavera-500"> TURMAS</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Sem desculpa de horário. Tem turma cedo, tem turma tarde e tem turma à noite.
          </p>
        </motion.div>

        {/* Class times grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-16">
          {BRAND.classTimes.map((time, i) => (
            <motion.div
              key={time}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="relative group"
            >
              <div className="bg-white/[0.03] border border-white/[0.07] hover:border-kavera-600/50 hover:bg-kavera-900/20 transition-all duration-300 p-4 text-center cursor-default"
                style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
              >
                <p className="text-kavera-400 font-black text-lg sm:text-xl tracking-wider group-hover:text-white transition-colors">
                  {time}
                </p>
                <p className="text-gray-600 text-xs uppercase tracking-widest mt-0.5">Turma</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Opening hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-white/[0.07] bg-white/[0.02] p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-5 h-5 text-kavera-500" />
            <h3 className="font-black text-white uppercase tracking-wider">Funcionamento</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRAND.openingHours.map((h, i) => (
              <motion.div
                key={h.day}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-kavera-900/20 border border-kavera-800/30 p-4 text-center"
              >
                <p className="text-kavera-400 font-bold uppercase tracking-wider text-xs mb-2">{h.day}</p>
                <p className="text-white font-black text-lg">{h.time}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-lg mb-6">
            Quer conhecer? <span className="text-white font-bold">Aula experimental 100% GRÁTIS.</span>
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(waUrl(), '_blank')}
            className="btn-kavera text-lg blue-glow"
          >
            🎯 Agendar aula grátis
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
