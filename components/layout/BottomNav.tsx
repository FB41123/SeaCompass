'use client'

import { motion } from 'framer-motion'
import { Home, ScanLine, BarChart3 } from 'lucide-react'
import { useLanguage } from '@/app/page'

interface BottomNavProps {
  activeTab: 'home' | 'scanner' | 'insights'
  onTabChange: (tab: 'home' | 'scanner' | 'insights') => void
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { t } = useLanguage()
  
  const tabs = [
    { id: 'home' as const, icon: Home, labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'scanner' as const, icon: ScanLine, labelAr: 'فحص النبات', labelEn: 'Scanner' },
    { id: 'insights' as const, icon: BarChart3, labelAr: 'التقارير', labelEn: 'Reports' },
  ]

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[428px] z-50">
      <div className="glass mx-4 mb-4 rounded-2xl">
        <nav className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            const Icon = tab.icon
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="relative flex flex-col items-center gap-1 px-6 py-2 rounded-xl"
                whileTap={{ scale: 0.95 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary/10 rounded-xl"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <motion.div
                  animate={{ 
                    scale: isActive ? 1.1 : 1,
                    y: isActive ? -2 : 0
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                >
                  <Icon 
                    className={`w-6 h-6 transition-colors duration-200 ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </motion.div>
                <span className={`text-xs font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {t(tab.labelAr, tab.labelEn)}
                </span>
              </motion.button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
