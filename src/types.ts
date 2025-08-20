export interface StartPageProps {
  onStart: () => void;
}

export interface NavigationProps {
  activeTab: string;
  onNavigate: (page: 'home' | 'graph' | 'settings') => void;
}

export interface NotificationSettings {
  remaindLow: boolean;
  remaindHigh: boolean;
  remaindNotClean: boolean;
}
