import React, { useState, useEffect } from 'react'
import { StartPageProps } from '../types'
import { Droplets, Activity, Shield, Zap } from 'lucide-react'

const HydroWatchStartPage: React.FC<StartPageProps> = ({ onStart }) => {
  const [isAnimated, setIsAnimated] = useState(false)
  const [currentFeature, setCurrentFeature] = useState(0)
  const [showWelcome, setShowWelcome] = useState(false)

  const features = [
    { icon: Droplets, text: "Monitor Water Levels", color: "text-blue-500" },
    { icon: Activity, text: "Real-time Analytics", color: "text-green-500" },
    { icon: Shield, text: "Water Quality Check", color: "text-purple-500" },
    { icon: Zap, text: "Smart Notifications", color: "text-yellow-500" }
  ]

  useEffect(() => {
    // Initial animations
    setTimeout(() => setIsAnimated(true), 300)
    setTimeout(() => setShowWelcome(true), 800)
    
    // Feature rotation
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [features.length])

  const handleGetStarted = () => {
    // Add a small delay for better UX
    setTimeout(() => {
      onStart()
    }, 200)
  }

  return (
    <div className="max-w-sm mx-auto bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden">
      
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Welcome Text */}
      <div className={`text-center mb-8 transition-all duration-1000 ${showWelcome ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h1 className="text-white text-lg font-light mb-2">Welcome to</h1>
      </div>
      
      {/* Logo Section */}
      <div 
        className={`bg-white/90 backdrop-blur-sm border-2 border-blue-400 rounded-2xl p-8 mb-8 transition-all duration-1000 shadow-2xl ${
          isAnimated ? 'transform scale-100 opacity-100 rotate-0' : 'transform scale-90 opacity-80 rotate-3'
        }`}
      >
        <div className="text-center">
          {/* HYDRO text with animated water drop */}
          <div className="flex items-center justify-center mb-3">
            <span className="text-4xl font-black text-gray-800 tracking-wider">HYDR</span>
            <div className="relative">
              {/* Animated Water drop icon */}
              <svg 
                width="36" 
                height="44" 
                viewBox="0 0 32 40" 
                className={`ml-1 transition-all duration-700 ${isAnimated ? 'animate-bounce' : ''}`}
                fill="none"
              >
                <defs>
                  <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                </defs>
                <path
                  d="M16 2C16 2 4 14 4 24C4 30.627 9.373 36 16 36C22.627 36 28 30.627 28 24C28 14 16 2 16 2Z"
                  fill="url(#waterGradient)"
                  stroke="#1e40af"
                  strokeWidth="1"
                />
                {/* Animated highlight */}
                <ellipse
                  cx="13"
                  cy="20"
                  rx="3"
                  ry="4"
                  fill="rgba(147, 197, 253, 0.8)"
                  className="animate-pulse"
                />
              </svg>
            </div>
          </div>
          
          {/* WATCH text */}
          <div className="text-2xl font-light text-gray-600 tracking-[0.3em] mb-2">
            WATCH
          </div>

          {/* Tagline */}
          <div className="text-xs text-gray-500 font-medium">
            Smart Water Tank Monitoring
          </div>
        </div>
      </div>

      {/* Features Showcase */}
      <div className={`text-center mb-8 h-16 transition-all duration-1000 ${showWelcome ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center justify-center space-x-3 text-white">
          {React.createElement(features[currentFeature].icon, {
            size: 24,
            className: `${features[currentFeature].color} transition-all duration-500`
          })}
          <span className="text-lg font-medium transition-all duration-500">
            {features[currentFeature].text}
          </span>
        </div>
        
        {/* Feature indicator dots */}
        <div className="flex justify-center space-x-2 mt-3">
          {features.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentFeature ? 'bg-blue-400 scale-125' : 'bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Enhanced Start Button */}
      <button
        onClick={handleGetStarted}
        className={`relative bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-12 rounded-2xl shadow-2xl transition-all duration-300 transform ${
          isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-70'
        } hover:scale-105 hover:shadow-blue-500/25 active:scale-95 group overflow-hidden`}
      >
        {/* Button background animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
        
        <span className="relative flex items-center space-x-2">
          <span className="text-lg tracking-wide">GET STARTED</span>
          <Zap size={18} className="group-hover:animate-pulse" />
        </span>
      </button>

      {/* Loading animation */}
      <div className={`mt-8 transition-all duration-1000 ${showWelcome ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex space-x-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.15}s`,
                animationDuration: '1s'
              }}
            />
          ))}
        </div>
      </div>

      {/* Version info */}
      <div className={`absolute bottom-6 text-gray-400 text-xs transition-all duration-1000 ${showWelcome ? 'opacity-100' : 'opacity-0'}`}>
        HydroWatch v1.0 - Smart Water Management
      </div>
    </div>
  )
}

export default HydroWatchStartPage