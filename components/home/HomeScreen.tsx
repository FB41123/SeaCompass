'use client'

import { HomeHeader } from './HomeHeader'
import { WeatherWidget } from './WeatherWidget'
import { SoilMoistureCard } from './SoilMoistureCard'
import { SmartAlertCard } from './SmartAlertCard'
import { QuickActions } from './QuickActions'

export function HomeScreen() {
  return (
    <div className="min-h-screen overflow-y-auto">
      <HomeHeader />
      <WeatherWidget />
      <SoilMoistureCard />
      <SmartAlertCard />
      <QuickActions />
    </div>
  )
}
