'use client'

import { motion } from 'framer-motion'
import { Sun, Droplets, Thermometer, Wind } from 'lucide-react'
import { useLanguage } from '@/app/page'

export function WeatherWidget() {
  const { t } = useLanguage()
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="mx-5 p-5 rounded-2xl bg-card card-shadow border border-border"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground font-medium mb-1">{t('الطقس اليوم', "Today's Weather")}</p>
          <div className="flex items-center gap-2">
            <span className="text-4xl font-bold text-foreground">{t('٣٢°', '32°')}</span>
            <div className="flex flex-col">
              <span className="text-sm text-foreground font-medium">{t('مشمس', 'Sunny')}</span>
              <span className="text-xs text-muted-foreground">{t('الأعلى: ٣٥° | الأدنى: ٢٤°', 'H: 35° L: 24°')}</span>
            </div>
          </div>
        </div>
        <motion.div
          animate={{ rotate: [0, 10, 0], y: [0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="p-3 rounded-2xl bg-amber-50"
        >
          <Sun className="w-12 h-12 text-amber-500" />
        </motion.div>
      </div>
      
      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent/10">
            <Droplets className="w-4 h-4 text-accent" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{t('الرطوبة', 'Humidity')}</p>
            <p className="text-sm font-semibold text-foreground">{t('٤٥٪', '45%')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Thermometer className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{t('حرارة التربة', 'Soil Temp')}</p>
            <p className="text-sm font-semibold text-foreground">{t('٢٨°م', '28°C')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-secondary">
            <Wind className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{t('الرياح', 'Wind')}</p>
            <p className="text-sm font-semibold text-foreground">{t('١٢ كم/س', '12 km/h')}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
