import { useState } from 'react'
import HydroWatchStartPage from './pages/start'
import WaterTankMonitor from './pages/home'
import WaterTankGraphPage from './pages/graph'
import WaterTankSettingsPage from './pages/setting'

type PageType = 'start' | 'home' | 'graph' | 'settings'

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('start')

  const handleStart = () => {
    setCurrentPage('home')
  }

  const handleNavigation = (page: PageType) => {
    setCurrentPage(page)
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'start':
        return <HydroWatchStartPage onStart={handleStart} />
      case 'home':
        return (
          <WaterTankMonitor 
            activeTab="home" 
            onNavigate={handleNavigation}
          />
        )
      case 'graph':
        return (
          <WaterTankGraphPage 
            activeTab="graph" 
            onNavigate={handleNavigation}
          />
        )
      case 'settings':
        return (
          <WaterTankSettingsPage 
            activeTab="settings" 
            onNavigate={handleNavigation}
          />
        )
      default:
        return <HydroWatchStartPage onStart={handleStart} />
    }
  }

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  )
}

export default App