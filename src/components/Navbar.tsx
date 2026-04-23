import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { BRAND, waUrl } from '../brand'

const links = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre', href: '#manifesto' },
  { label: 'Turmas', href: '#schedule' },
  { label: 'Modalidades', href: '#modalities' },
  { label: 'Contato', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className={`fixed w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-[#080808]/95 backdrop-blur border-b border-kavera-900/50' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scroll('#home')}
          whileHover={{ scale: 1.02 }}
        >
          <img src="/kavera-logo.png" alt={BRAND.name} className="h-10 w-10 object-contain" />
          <div>
            <p className="font-black text-white text-lg uppercase tracking-wider leading-none">KAVERA CROSS</p>
            <p className="text-kavera-400 text-xs uppercase tracking-widest">Divinópolis, MG</p>
          </div>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button
              key={l.href}
              onClick={() => scroll(l.href)}
              className="text-gray-400 hover:text-white text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              {l.label}
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(waUrl(), '_blank')}
            className="btn-kavera text-sm py-2.5 px-6"
          >
            Entrar
          </motion.button>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0d0d0d] border-b border-kavera-900/50 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map(l => (
                <button
                  key={l.href}
                  onClick={() => scroll(l.href)}
                  className="block w-full text-left py-3 text-gray-300 hover:text-white font-semibold uppercase tracking-wider border-b border-white/5"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => window.open(waUrl(), '_blank')}
                className="block w-full text-center mt-4 btn-kavera"
              >
                Quero treinar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
