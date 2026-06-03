'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface MobileContainerProps {
  children: ReactNode
}

export function MobileContainer({ children }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-muted/30 flex items-start justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-[428px] min-h-screen bg-background relative overflow-hidden shadow-2xl"
      >
        {children}
      </motion.div>
    </div>
  )
}
