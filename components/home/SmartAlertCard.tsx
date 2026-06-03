'use client'

import { motion } from 'framer-motion'
import { CloudRain, Droplets, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '@/app/page'

export function SmartAlertCard() {
  const { t } = useLanguage()
  const [isDismissed, setIsDismissed] = useState(false)
  
  if (isDismissed) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="mx-5 mt-4 relative overflow-hidden"
    >
      <div className="p-5 rounded-2xl bg-primary/5 border-2 border-primary/20">
        <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-2xl" />
        
        <div className="relative">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="p-2 rounded-xl bg-primary/15"
              >
                <Sparkles className="w-5 h-5 text-primary" />
              </motion.div>
              <span className="text-sm font-semibold text-primary">{t('تنبيه ذكي', 'AI Smart Alert')}</span>
            </div>
            <button 
              onClick={() => setIsDismissed(true)}
              className="p-1.5 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="p-3 rounded-2xl bg-accent/15"
            >
              <CloudRain className="w-8 h-8 text-accent" />
            </motion.div>
            <div>
              <h3 className="text-lg font-bold text-foreground">{t('متوقع هطول أمطار غداً', 'Rain Expected Tomorrow')}</h3>
              <p className="text-sm text-muted-foreground">{t('تم إيقاف الري المجدول تلقائياً لتوفير المياه!', 'Scheduled irrigation paused automatically')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10">
            <Droplets className="w-5 h-5 text-primary" />
            <span className="text-sm font-bold text-primary">{t('تم توفير ٥٠ لتر من المياه!', '50L of water saved!')}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
