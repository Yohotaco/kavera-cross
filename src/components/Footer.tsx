import React from 'react'
import { BRAND, waUrl } from '../brand'

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.05] py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/kavera-logo.png" alt="Kavera Cross" className="h-10 w-10 object-contain opacity-80" />
            <div>
              <p className="font-black text-white uppercase tracking-wider text-sm">KAVERA CROSS</p>
              <p className="text-kavera-600 text-xs uppercase tracking-widest">{BRAND.city}, {BRAND.state}</p>
            </div>
          </div>

          <p className="text-gray-600 text-xs text-center">
            {BRAND.slogan}
          </p>

          <div className="flex items-center gap-4">
            <a
              href={waUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-kavera-400 hover:text-kavera-300 uppercase tracking-widest transition-colors"
            >
              WhatsApp
            </a>
            <span className="text-white/10">|</span>
            <a
              href={BRAND.instagramMain}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-kavera-400 hover:text-kavera-300 uppercase tracking-widest transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] text-center">
          <p className="text-gray-700 text-xs">
            © {new Date().getFullYear()} Kavera Cross Musculação — {BRAND.city}, {BRAND.state}
          </p>
        </div>
      </div>
    </footer>
  )
}
