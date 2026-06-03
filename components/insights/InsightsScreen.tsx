'use client'

import { motion } from 'framer-motion'
import { Droplets, DollarSign, Heart, TrendingUp, Award, Users, ChevronLeft } from 'lucide-react'
import { useLanguage } from '@/app/page'

export function InsightsScreen() {
  const { t } = useLanguage()
  const waterSaved = 1240
  const maxWater = 2000
  const percentage = (waterSaved / maxWater) * 100

  return (
    <div className="min-h-screen overflow-y-auto pb-32 bg-background">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-12 px-5 pb-4"
      >
        <h1 className="text-2xl font-bold text-foreground">{t('التقارير', 'Insights')}</h1>
        <p className="text-sm text-muted-foreground">{t('تأثيرك البيئي هذا الشهر', 'Your sustainability impact this month')}</p>
      </motion.header>

      {/* Main Progress Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mx-5 p-6 rounded-2xl bg-primary text-primary-foreground card-shadow"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm opacity-80 mb-1">{t('إجمالي المياه الموفرة', 'Total Water Saved')}</p>
            <h2 className="text-4xl font-bold">{t('١٢٤٠', '1240')}{t(' لتر', 'L')}</h2>
            <p className="text-sm opacity-70 mt-1">{t('هذا الشهر', 'This month')}</p>
          </div>
          
          {/* Circular Progress */}
          <div className="relative w-24 h-24">
            <svg className="w-full h-full rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="8"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={264}
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 264 - (264 * percentage) / 100 }}
                transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-xl font-bold">{t('٦٢٪', `${Math.round(percentage)}%`)}</span>
                <p className="text-xs opacity-70">{t('الهدف', 'Goal')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-xl bg-white/15">
          <TrendingUp className="w-5 h-5" />
          <span className="text-sm font-medium">{t('٢٣٪ أكثر من الشهر الماضي', '23% more than last month')}</span>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mx-5 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-2xl bg-card card-shadow border border-border"
        >
          <div className="p-2 rounded-xl bg-accent/10 w-fit mb-3">
            <Droplets className="w-5 h-5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-foreground">{t('١.٢ ألف', '1.2K')}</p>
          <p className="text-xs text-muted-foreground">{t('لترات موفرة', 'Liters Saved')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="p-4 rounded-2xl bg-card card-shadow border border-border"
        >
          <div className="p-2 rounded-xl bg-primary/10 w-fit mb-3">
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl font-bold text-foreground">{t('١٨٠ ر.س', '$48')}</p>
          <p className="text-xs text-muted-foreground">{t('أموال موفرة', 'Money Saved')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-2xl bg-card card-shadow border border-border"
        >
          <div className="p-2 rounded-xl bg-rose-500/10 w-fit mb-3">
            <Heart className="w-5 h-5 text-rose-500" />
          </div>
          <p className="text-2xl font-bold text-foreground">{t('٩٤٪', '94%')}</p>
          <p className="text-xs text-muted-foreground">{t('صحة المحصول', 'Plant Health')}</p>
        </motion.div>
      </div>

      {/* Weekly Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mx-5 mt-5 p-5 rounded-2xl bg-card card-shadow border border-border"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-foreground">{t('النشاط الأسبوعي', 'Weekly Activity')}</h3>
          <span className="text-xs text-muted-foreground">{t('آخر ٧ أيام', 'Last 7 days')}</span>
        </div>
        
        <div className="flex items-end justify-between gap-2 h-24">
          {[45, 78, 62, 90, 55, 85, 72].map((value, index) => (
            <motion.div
              key={index}
              initial={{ height: 0 }}
              animate={{ height: `${value}%` }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
              className="flex-1 rounded-xl bg-gradient-to-t from-primary to-accent/60"
            />
          ))}
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>{t('الإثنين', 'Mon')}</span>
          <span>{t('الثلاثاء', 'Tue')}</span>
          <span>{t('الأربعاء', 'Wed')}</span>
          <span>{t('الخميس', 'Thu')}</span>
          <span>{t('الجمعة', 'Fri')}</span>
          <span>{t('السبت', 'Sat')}</span>
          <span>{t('الأحد', 'Sun')}</span>
        </div>
      </motion.div>

      {/* Community Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mx-5 mt-5"
      >
        <div className="relative p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 via-amber-400/5 to-primary/10 border border-amber-500/20 overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl" />
          
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="p-2 rounded-xl bg-amber-500/20"
              >
                <Award className="w-6 h-6 text-amber-500" />
              </motion.div>
              <span className="text-sm font-semibold text-amber-600">{t('إنجاز جديد!', 'Achievement Unlocked!')}</span>
            </div>
            
            <h3 className="text-lg font-bold text-foreground mb-2">
              {t('ضمن أفضل ١٠٪ من المزارعين', 'Top 10% Eco-Friendly Farmer')}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t('أنت ضمن أفضل ١٠٪ من المزارعين الصديقين للبيئة في منطقتك. استمر في العمل الرائع!', "You're in the top 10% of water-saving farmers in your region. Keep up the amazing work!")}
            </p>
            
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground/5 text-foreground text-sm font-medium"
            >
              <Users className="w-4 h-4" />
              <span>{t('عرض ترتيب المجتمع', 'View Community Leaderboard')}</span>
              <ChevronLeft className="w-4 h-4 mr-auto" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Environmental Impact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="mx-5 mt-5 p-5 rounded-2xl bg-card card-shadow border border-border"
      >
        <h3 className="text-base font-semibold text-foreground mb-4">{t('تأثيرك البيئي', 'Your Environmental Impact')}</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm text-muted-foreground">{t('تقليل انبعاثات CO₂', 'CO₂ Emissions Reduced')}</span>
            </div>
            <span className="text-sm font-semibold text-foreground">{t('١٢.٤ كجم', '12.4 kg')}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-sm text-muted-foreground">{t('الطاقة الموفرة', 'Energy Saved')}</span>
            </div>
            <span className="text-sm font-semibold text-foreground">{t('٤٥ ك.و.س', '45 kWh')}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-sm text-muted-foreground">{t('ما يعادل من الأشجار', 'Trees Equivalent')}</span>
            </div>
            <span className="text-sm font-semibold text-foreground">{t('٢.٣ شجرة', '2.3 trees')}</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
