import React from 'react'
import { Home, BarChart3, Settings, X } from 'lucide-react'
import { NavigationProps, ChartDataPoint } from '../types'

interface WaterDataItem {
  label: string
  value: string
  unit: string
  color: string
}

interface AIPrediction {
  label: string
  value: string
  hasX?: boolean
}

const WaterTankGraphPage: React.FC<NavigationProps> = ({ activeTab, onNavigate }) => {
  
  // Chart data for the week
  const chartData: ChartDataPoint[] = [
    { day: '0', perDay: 70, perWeek: 85, perMonth: 0 },
    { day: '1', perDay: 90, perWeek: 78, perMonth: 65 },
    { day: '2', perDay: 45, perWeek: 0, perMonth: 72 },
    { day: '3', perDay: 55, perWeek: 60, perMonth: 0 },
    { day: '4', perDay: 0, perWeek: 75, perMonth: 0 },
    { day: '5', perDay: 0, perWeek: 70, perMonth: 0 },
    { day: '6', perDay: 0, perWeek: 68, perMonth: 78 },
    { day: '7', perDay: 0, perWeek: 0, perMonth: 85 }
  ]

  const waterData: WaterDataItem[] = [
    { label: 'Per Day', value: '70', unit: 'Litres', color: 'bg-green-500' },
    { label: 'Per Week', value: '490', unit: 'Litres', color: 'bg-blue-500' },
    { label: 'Per Month', value: '680', unit: 'Litres', color: 'bg-yellow-500' }
  ]

  const aiPredictions: AIPrediction[] = [
    { label: 'Next day prediction', value: '450 Litres' },
    { label: 'Clean', value: 'Yes', hasX: true },
    { label: 'Usage', value: 'MID', hasX: true }
  ]

  return (
    <div className="max-w-sm mx-auto bg-gray-600 min-h-screen flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-4 pt-8">
        
        {/* Chart Section */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="w-full h-48 relative">
            <svg width="100%" height="100%" viewBox="0 0 300 180" className="overflow-visible">
              {/* Y-axis labels */}
              <text x="15" y="25" fontSize="10" fill="#666" textAnchor="middle">10</text>
              <text x="15" y="45" fontSize="10" fill="#666" textAnchor="middle">8</text>
              <text x="15" y="65" fontSize="10" fill="#666" textAnchor="middle">6</text>
              <text x="15" y="85" fontSize="10" fill="#666" textAnchor="middle">4</text>
              <text x="15" y="105" fontSize="10" fill="#666" textAnchor="middle">2</text>
              <text x="15" y="125" fontSize="10" fill="#666" textAnchor="middle">0</text>
              
              {/* X-axis labels */}
              <text x="45" y="145" fontSize="10" fill="#666" textAnchor="middle">0</text>
              <text x="75" y="145" fontSize="10" fill="#666" textAnchor="middle">1</text>
              <text x="105" y="145" fontSize="10" fill="#666" textAnchor="middle">2</text>
              <text x="135" y="145" fontSize="10" fill="#666" textAnchor="middle">3</text>
              <text x="165" y="145" fontSize="10" fill="#666" textAnchor="middle">4</text>
              <text x="195" y="145" fontSize="10" fill="#666" textAnchor="middle">5</text>
              <text x="225" y="145" fontSize="10" fill="#666" textAnchor="middle">6</text>
              <text x="255" y="145" fontSize="10" fill="#666" textAnchor="middle">7</text>
              
              {/* Bars for each day */}
              {chartData.map((data, index) => {
                const x = 35 + (index * 30)
                const barWidth = 8
                
                // Calculate heights (scale: max 100 = 100px height)
                const perDayHeight = (data.perDay / 100) * 100
                const perWeekHeight = (data.perWeek / 100) * 100
                const perMonthHeight = (data.perMonth / 100) * 100
                
                return (
                  <g key={index}>
                    {/* Per Day (Green) */}
                    {data.perDay > 0 && (
                      <rect
                        x={x - 10}
                        y={125 - perDayHeight}
                        width={barWidth}
                        height={perDayHeight}
                        fill="#10B981"
                        rx="2"
                      />
                    )}
                    
                    {/* Per Week (Blue) */}
                    {data.perWeek > 0 && (
                      <rect
                        x={x}
                        y={125 - perWeekHeight}
                        width={barWidth}
                        height={perWeekHeight}
                        fill="#3B82F6"
                        rx="2"
                      />
                    )}
                    
                    {/* Per Month (Yellow) */}
                    {data.perMonth > 0 && (
                      <rect
                        x={x + 10}
                        y={125 - perMonthHeight}
                        width={barWidth}
                        height={perMonthHeight}
                        fill="#EAB308"
                        rx="2"
                      />
                    )}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Water Data Section */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <h3 className="text-gray-800 font-semibold mb-3 bg-gray-200 px-3 py-1 rounded text-sm">
            Water Data
          </h3>
          
          <div className="space-y-3">
            {waterData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="text-gray-700 text-sm">{item.label}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-800 font-medium text-sm">{item.value}</span>
                  <span className="text-gray-600 text-xs">{item.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What AI Says Section */}
        <div className="bg-white rounded-lg p-4 mb-6">
          <h3 className="text-gray-800 font-semibold mb-3 bg-gray-200 px-3 py-1 rounded text-sm">
            What AI Says
          </h3>
          
          <div className="space-y-3">
            {aiPredictions.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-700 text-sm">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-800 font-medium text-sm">{item.value}</span>
                  {item.hasX && (
                    <X size={14} className="text-gray-400" />
                  )}
                </div>
              </div>
            ))}
          </div>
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

export default WaterTankGraphPage