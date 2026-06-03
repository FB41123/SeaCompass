'use client'

import { motion } from 'framer-motion'
import { Gauge, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '@/app/page'

export function SoilMoistureCard() {
  const { t } = useLanguage()
  const moistureLevel = 68

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="mx-5 mt-4 p-5 rounded-2xl bg-card card-shadow border border-border"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10">
            <Gauge className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">{t('رطوبة التربة', 'Soil Moisture')}</h3>
            <p className="text-sm text-muted-foreground">{t('المنطقة أ', 'Zone A')}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10">
          <CheckCircle2 className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-primary">{t('وضع مثالي', 'Optimal')}</span>
        </div>
      </div>
      
      <div className="relative">
        <div className="flex items-end justify-between mb-2">
          <span className="text-3xl font-bold text-foreground">{t('٦٨٪', '68%')}</span>
          <span className="text-sm text-muted-foreground">{t('الهدف: ٦٠-٧٥٪', 'Target: 60-75%')}</span>
        </div>
        
        <div className="h-3 bg-secondary rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${moistureLevel}%` }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="h-full bg-gradient-to-l from-primary to-accent rounded-full relative"
          >
            <motion.div 
              className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-sm"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>{t('جاف', 'Dry')}</span>
          <span>{t('مثالي', 'Optimal')}</span>
          <span>{t('رطب', 'Wet')}</span>
        </div>
      </div>
    </motion.div>
  )
}
