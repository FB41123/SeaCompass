'use client'

import { motion } from 'framer-motion'
import { Bell, Globe } from 'lucide-react'
import { useLanguage } from '@/app/page'

export function HomeHeader() {
  const { language, setLanguage, t } = useLanguage()
  
  const currentHour = new Date().getHours()
  const greetingAr = currentHour < 12 ? 'صباح الخير' : currentHour < 18 ? 'مساء الخير' : 'مساء الخير'
  const greetingEn = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening'
  
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex items-center justify-between px-5 pt-12 pb-4"
    >
      <div>
        <p className="text-sm text-muted-foreground font-medium">{t(greetingAr, greetingEn)}</p>
        <h1 className="text-2xl font-bold text-foreground">{t('مزرعة أحمد', "Ahmed's Farm")}</h1>
      </div>
      <div className="flex items-center gap-3">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-card card-shadow border border-border"
        >
          <Globe className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">
            {language === 'ar' ? 'EN' : 'عربي'}
          </span>
        </motion.button>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="relative p-2.5 rounded-full bg-card card-shadow border border-border"
        >
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
        </motion.button>
      </div>
    </motion.header>
  )
}
