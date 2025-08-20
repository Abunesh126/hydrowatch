import React, { useState } from 'react'
import { Home, BarChart3, Settings } from 'lucide-react'
import { NavigationProps, WaterData } from '../types'

const WaterTankMonitor: React.FC<NavigationProps> = ({ activeTab, onNavigate }) => {
  const [isOn, setIsOn] = useState<boolean>(true)
  
  // Water tank data
  const waterData: WaterData = {
    totalCapacity: 100,
    waterUsed: 75,
    waterRemaining: 25,
    cleanliness: 75
  }
  
  // Calculate percentage for the ring chart
  const usedPercentage = (waterData.waterUsed / waterData.totalCapacity) * 100
  const remainingPercentage = (waterData.waterRemaining / waterData.totalCapacity) * 100
  
  // SVG circle properties
  const radius = 60
  const circumference = 2 * Math.PI * radius
  const usedOffset = circumference - (usedPercentage / 100) * circumference
  const remainingOffset = circumference - (remainingPercentage / 100) * circumference

  return (
    <div className="max-w-sm mx-auto bg-gray-600 min-h-screen flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-6 pt-12">
        {/* Ring Chart */}
        <div className="bg-white rounded-lg p-6 mb-6 relative">
          <div className="flex justify-center items-center relative">
            <svg width="140" height="140" className="transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#e5e7eb"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Remaining water (light blue) */}
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#93c5fd"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={remainingOffset}
                strokeLinecap="round"
              />
              {/* Used water (dark blue) */}
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#1d4ed8"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={usedOffset}
                strokeLinecap="round"
              />
            </svg>
          </div>
          
          {/* Legend */}
          <div className="absolute top-4 right-4 text-xs">
            <div className="flex items-center gap-1 mb-1">
              <div className="w-3 h-3 bg-blue-300 rounded"></div>
              <span className="text-gray-600">REMAINING</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-700 rounded"></div>
              <span className="text-gray-600">USED</span>
            </div>
          </div>
        </div>

        {/* Status Cards */}
        <div className="space-y-3 mb-8">
          <div className="bg-white rounded-full px-6 py-4 flex justify-between items-center">
            <span className="text-gray-700 font-medium">Cleanliness</span>
            <span className="text-gray-700 font-medium">{waterData.cleanliness} NTU</span>
          </div>
          
          <div className="bg-white rounded-full px-6 py-4 flex justify-between items-center">
            <span className="text-gray-700 font-medium">Water used</span>
            <span className="text-gray-700 font-medium">{waterData.waterUsed} Litres</span>
          </div>
          
          <div className="bg-white rounded-full px-6 py-4 flex justify-between items-center">
            <span className="text-gray-700 font-medium">Water Remaining</span>
            <span className="text-gray-700 font-medium">{waterData.waterRemaining} Litres</span>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setIsOn(true)}
            className={`px-8 py-3 rounded-full font-medium transition-colors ${
              isOn 
                ? 'bg-white text-gray-700 shadow-md' 
                : 'bg-gray-500 text-gray-300 border border-gray-400'
            }`}
          >
            On
          </button>
          <button
            onClick={() => setIsOn(false)}
            className={`px-8 py-3 rounded-full font-medium transition-colors ${
              !isOn 
                ? 'bg-white text-gray-700 shadow-md' 
                : 'bg-gray-500 text-gray-300 border border-gray-400'
            }`}
          >
            OFF
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white rounded-t-3xl px-6 py-4">
        <div className="flex justify-around items-center">
          <button
            onClick={() => onNavigate('home')}
            className={`flex flex-col items-center gap-1 p-2 ${
              activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Home size={24} />
            <span className="text-xs font-medium">Home</span>
          </button>
          
          <button
            onClick={() => onNavigate('graph')}
            className={`flex flex-col items-center gap-1 p-2 ${
              activeTab === 'graph' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <BarChart3 size={24} />
            <span className="text-xs font-medium">Graph</span>
          </button>
          
          <button
            onClick={() => onNavigate('settings')}
            className={`flex flex-col items-center gap-1 p-2 ${
              activeTab === 'settings' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Settings size={24} />
            <span className="text-xs font-medium">Settings</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default WaterTankMonitor