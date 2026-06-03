'use client'

import { useState, createContext, useContext, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MobileContainer } from '@/components/layout/MobileContainer'
import { BottomNav } from '@/components/layout/BottomNav'
import { HomeScreen } from '@/components/home/HomeScreen'
import { ScannerScreen } from '@/components/scanner/ScannerScreen'
import { InsightsScreen } from '@/components/insights/InsightsScreen'

type TabType = 'home' | 'scanner' | 'insights'
type LanguageType = 'ar' | 'en'

interface LanguageContextType {
  language: LanguageType
  setLanguage: (lang: LanguageType) => void
  t: (ar: string, en: string) => string
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'ar',
  setLanguage: () => {},
  t: (ar) => ar,
})

export const useLanguage = () => useContext(LanguageContext)

const pageVariants = {
  initial: (direction: number) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? -100 : 100,
    opacity: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
    },
  }),
}

const tabOrder: TabType[] = ['home', 'scanner', 'insights']

function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageType>('ar')
  
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export default function QatraApp() {
  const [activeTab, setActiveTab] = useState<TabType>('home')
  const [direction, setDirection] = useState(0)

  const handleTabChange = (newTab: TabType) => {
    const currentIndex = tabOrder.indexOf(activeTab)
    const newIndex = tabOrder.indexOf(newTab)
    setDirection(newIndex > currentIndex ? 1 : -1)
    setActiveTab(newTab)
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen key="home" />
      case 'scanner':
        return <ScannerScreen key="scanner" />
      case 'insights':
        return <InsightsScreen key="insights" />
      default:
        return <HomeScreen key="home" />
    }
  }

  return (
    <LanguageProvider>
      <MobileContainer>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeTab}
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-screen"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </MobileContainer>
    </LanguageProvider>
  )
}
