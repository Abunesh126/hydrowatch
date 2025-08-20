import { useState } from 'react';
import { Home, BarChart3, Settings } from 'lucide-react';

interface NotificationSettings {
  remaindLow: boolean;
  remaindHigh: boolean;
  remaindNotClean: boolean;
}

interface WaterTankSettingsPageProps {
  activeTab: string;
  onNavigate: (page: 'home' | 'graph' | 'settings') => void;
}

const WaterTankSettingsPage = ({ activeTab, onNavigate }: WaterTankSettingsPageProps) => {
  const [sumpWaterLevel, setSumpWaterLevel] = useState('28');
  const [overHeadLevel, setOverHeadLevel] = useState('28');
  
  // Toggle states for notifications
  const [notifications, setNotifications] = useState<NotificationSettings>({
    remaindLow: true,
    remaindHigh: true,
    remaindNotClean: true
  });

  const handleToggle = (key: keyof NotificationSettings) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const ToggleSwitch = ({ isOn, onToggle }: { isOn: boolean; onToggle: () => void }) => (
    <div 
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 cursor-pointer ${
        isOn ? 'bg-green-500' : 'bg-gray-400'
      }`}
      onClick={onToggle}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
          isOn ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </div>
  );

  return (
    <div className="max-w-sm mx-auto bg-gray-600 min-h-screen flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-4 pt-8">
        
        {/* User Profile Section */}
        <div className="bg-gray-500 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" 
                alt="User" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const nextSibling = target.nextSibling as HTMLElement;
                  if (nextSibling) nextSibling.style.display = 'block';
                }}
              />
              <div className="w-full h-full bg-blue-400 rounded-full flex items-center justify-center text-white text-sm font-medium" style={{display: 'none'}}>
                U
              </div>
            </div>
            <span className="text-white font-medium">User</span>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-gray-500 rounded-lg p-4 mb-4">
          
          {/* Remaind Low */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-white font-medium text-sm">Remaind Low</div>
              <div className="text-gray-300 text-xs">When water is low</div>
            </div>
            <ToggleSwitch 
              isOn={notifications.remaindLow} 
              onToggle={() => handleToggle('remaindLow')} 
            />
          </div>

          {/* Remaind High */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-white font-medium text-sm">Remaind High</div>
              <div className="text-gray-300 text-xs">When water is high</div>
            </div>
            <ToggleSwitch 
              isOn={notifications.remaindHigh} 
              onToggle={() => handleToggle('remaindHigh')} 
            />
          </div>

          {/* Remaind Not Clean */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium text-sm">Remaind Not clean</div>
              <div className="text-gray-300 text-xs">When water is not clean</div>
            </div>
            <ToggleSwitch 
              isOn={notifications.remaindNotClean} 
              onToggle={() => handleToggle('remaindNotClean')} 
            />
          </div>
        </div>

        {/* Water Level Configuration */}
        <div className="bg-gray-500 rounded-lg p-4 mb-6">
          
          {/* Sump Water Level */}
          <div className="mb-4">
            <label className="block text-white font-medium text-sm mb-2">
              Sump Water level (litres)
            </label>
            <input
              type="number"
              value={sumpWaterLevel}
              onChange={(e) => setSumpWaterLevel(e.target.value)}
              className="w-full bg-white rounded px-3 py-2 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="28"
            />
          </div>

          {/* Over Head Level */}
          <div>
            <label className="block text-white font-medium text-sm mb-2">
              Over head level (litres)
            </label>
            <input
              type="number"
              value={overHeadLevel}
              onChange={(e) => setOverHeadLevel(e.target.value)}
              className="w-full bg-white rounded px-3 py-2 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="28"
            />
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
  );
};

export default WaterTankSettingsPage;