import React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { waUrl } from '../brand'

export default function WhatsAppFloat() {
  return (
    <motion.button
      onClick={() => window.open(waUrl(), '_blank')}
      className="fixed bottom-6 right-6 z-[90] w-14 h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg flex items-center justify-center transition-all duration-300"
      style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
    >
      <MessageCircle className="w-6 h-6" />
      <motion.div
        className="absolute inset-0 bg-green-400 opacity-75"
        style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.75, 0, 0.75] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.button>
  )
}
