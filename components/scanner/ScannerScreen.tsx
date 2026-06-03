'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Upload, X, Zap, ChevronLeft, Leaf, AlertTriangle } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '@/app/page'

export function ScannerScreen() {
  const { t } = useLanguage()
  const [showResult, setShowResult] = useState(false)
  const [isScanning, setIsScanning] = useState(false)

  const handleScan = () => {
    setIsScanning(true)
    setTimeout(() => {
      setIsScanning(false)
      setShowResult(true)
    }, 2000)
  }

  return (
    <div className="min-h-screen relative bg-slate-800 overflow-hidden">
      {/* Light Camera Viewfinder Simulation */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-700/50 via-slate-800/30 to-slate-700/50" />
        
      {/* Scan Frame */}
      <div className="absolute inset-0 flex items-center justify-center p-12">
        <div className="relative w-full aspect-square max-w-[280px]">
          {/* Corner Brackets */}
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-2xl" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
          
          {/* Scanning Line */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ top: 0, opacity: 0 }}
                animate={{ 
                  top: ['0%', '100%', '0%'],
                  opacity: [0.5, 1, 0.5]
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
              />
            )}
          </AnimatePresence>
          
          {/* Center Focus */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={isScanning ? { scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-16 h-16 border-2 border-primary/50 rounded-full flex items-center justify-center"
            >
              <div className="w-3 h-3 bg-primary rounded-full" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative pt-12 px-5 flex items-center justify-between"
      >
        <div>
          <h1 className="text-xl font-bold text-white">{t('طبيب النبات الذكي', 'AI Plant Doctor')}</h1>
          <p className="text-sm text-white/60">{t('وجّه الكاميرا نحو ورقة النبات', 'Point camera at the plant leaf')}</p>
        </div>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="p-2 rounded-xl bg-primary/20"
        >
          <Zap className="w-5 h-5 text-primary" />
        </motion.div>
      </motion.div>

      {/* Hint Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-32 right-5 left-5"
      >
        <div className="glass rounded-2xl p-4 bg-white/10 border-white/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">{t('نصيحة: دقة أفضل', 'Tip: Better Accuracy')}</p>
              <p className="text-xs text-white/60">{t('تأكد من الإضاءة الجيدة والتركيز على المناطق المصابة', 'Ensure good lighting and focus on affected areas')}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Actions */}
      <div className="absolute bottom-0 left-0 right-0 p-5 pb-28">
        <div className="flex items-center justify-center gap-6">
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-4 rounded-2xl bg-white/10 border border-white/20"
          >
            <Upload className="w-6 h-6 text-white" />
          </motion.button>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleScan}
            disabled={isScanning}
            className="relative p-6 rounded-full bg-primary card-shadow disabled:opacity-80"
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-primary"
              animate={isScanning ? { scale: [1, 1.2, 1], opacity: [1, 0.5, 1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <Camera className="w-8 h-8 text-primary-foreground relative" />
          </motion.button>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-4 rounded-2xl bg-white/10 border border-white/20"
          >
            <div className="w-6 h-6 rounded-lg border-2 border-white" />
          </motion.button>
        </div>
        
        <p className="text-center text-white/50 text-sm mt-4">
          {isScanning ? t('جاري تحليل صحة النبات...', 'Analyzing plant health...') : t('التقط صورة للنبتة أو ارفع صورة', 'Tap to scan or upload image')}
        </p>
      </div>

      {/* Result Bottom Sheet */}
      <AnimatePresence>
        {showResult && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResult(false)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl z-50 max-h-[75vh] overflow-y-auto"
            >
              <div className="p-5 pb-32">
                {/* Handle */}
                <div className="w-12 h-1.5 bg-border rounded-full mx-auto mb-5" />
                
                {/* Close Button */}
                <button 
                  onClick={() => setShowResult(false)}
                  className="absolute top-5 left-5 p-2 rounded-full bg-muted"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>

                {/* Result Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-destructive/10">
                    <AlertTriangle className="w-8 h-8 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-medium">
                        {t('تم اكتشاف مرض', 'Disease Detected')}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-foreground">{t('صدأ الأوراق', 'Leaf Rust')}</h2>
                    <p className="text-sm text-muted-foreground">Puccinia triticina</p>
                  </div>
                </div>

                {/* Confidence Score */}
                <div className="p-4 rounded-2xl bg-secondary mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{t('نسبة الدقة', 'Confidence Score')}</span>
                    <span className="text-lg font-bold text-primary">{t('٩٢٪', '92%')}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-foreground mb-2">{t('عن هذا المرض', 'About this Disease')}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(
                      'صدأ الأوراق هو مرض فطري يسبب ظهور بثور برتقالية-بنية على الأوراق. يمكن أن يقلل من إنتاج المحصول بنسبة ٢٠-٣٠٪ إذا ترك دون علاج. الاكتشاف والعلاج المبكر ضروريان لحماية المحصول.',
                      'Leaf rust is a fungal disease that causes orange-brown pustules on leaves. It can reduce crop yield by 20-30% if left untreated. Early detection and treatment are essential for crop protection.'
                    )}
                  </p>
                </div>

                {/* Action Buttons */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-4 rounded-2xl bg-primary text-primary-foreground flex items-center justify-between mb-3"
                >
                  <div className="flex items-center gap-3">
                    <Leaf className="w-5 h-5" />
                    <span className="font-semibold">{t('عرض خطة العلاج', 'View Treatment Plan')}</span>
                  </div>
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-4 rounded-2xl bg-secondary text-foreground flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Camera className="w-5 h-5" />
                    <span className="font-medium">{t('فحص نبتة أخرى', 'Scan Another Plant')}</span>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
