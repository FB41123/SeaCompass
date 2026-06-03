'use client'

import { motion } from 'framer-motion'
import { Play, Calendar, Droplets } from 'lucide-react'
import { useLanguage } from '@/app/page'

export function QuickActions() {
  const { t } = useLanguage()
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="mx-5 mt-4 pb-32"
    >
      <h3 className="text-base font-semibold text-foreground mb-3">{t('إجراءات سريعة', 'Quick Actions')}</h3>
      
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          whileTap={{ scale: 0.97 }}
          whileHover={{ scale: 1.02 }}
          className="relative p-5 rounded-2xl bg-primary text-primary-foreground card-shadow overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-20 h-20 bg-white/10 rounded-full blur-xl" />
          <div className="relative flex flex-col items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white/20">
              <Play className="w-5 h-5" />
            </div>
            <div className="text-right w-full">
              <p className="text-base font-semibold">{t('ابدأ الري الآن', 'Irrigate Now')}</p>
              <p className="text-xs opacity-80">{t('بدء الري يدوياً', 'Start manual irrigation')}</p>
            </div>
          </div>
          <motion.div 
            className="absolute -bottom-4 -left-4 opacity-10"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Droplets className="w-24 h-24" />
          </motion.div>
        </motion.button>
        
        <motion.button
          whileTap={{ scale: 0.97 }}
          whileHover={{ scale: 1.02 }}
          className="p-5 rounded-2xl bg-card card-shadow border border-border"
        >
          <div className="flex flex-col items-start gap-3">
            <div className="p-2.5 rounded-xl bg-accent/15">
              <Calendar className="w-5 h-5 text-accent" />
            </div>
            <div className="text-right w-full">
              <p className="text-base font-semibold text-foreground">{t('جدولة الري', 'Schedule')}</p>
              <p className="text-xs text-muted-foreground">{t('تحديد موعد الري', 'Set irrigation time')}</p>
            </div>
          </div>
        </motion.button>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 p-4 rounded-2xl bg-secondary/50 border border-border"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-foreground font-medium">{t('الموعد التالي: اليوم، ٦:٠٠ صباحاً', 'Next: Today, 6:00 AM')}</span>
          </div>
          <span className="text-xs text-muted-foreground">{t('المنطقة أ', 'Zone A')}</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
