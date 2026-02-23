import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import TiersPage from './pages/TiersPage';
import PollsPage from './pages/PollsPage';
import TournamentsPage from './pages/TournamentsPage';
import HallOfFamePage from './pages/HallOfFamePage';
import './App.css';

const TABS = [
  { id: 'Tiers', icon: '⚔️', label: 'Tiers' },
  { id: 'Polls', icon: '📊', label: 'Polls' },
  { id: 'Tournaments', icon: '🏆', label: 'Tournaments' },
  { id: 'Hall of Fame', icon: '🏛️', label: 'Hall of Fame' },
];

function AppContent() {
  const [activeTab, setActiveTab] = useState('Tiers');

  return (
    <div className="app">
      <Navbar />

      <div className="tab-bar">
        <div className="tab-bar__inner">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'tab-btn--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-btn__icon">{tab.icon}</span>
              <span className="tab-btn__label">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <main className="main-content">
        {activeTab === 'Tiers' && <TiersPage />}
        {activeTab === 'Polls' && <PollsPage />}
        {activeTab === 'Tournaments' && <TournamentsPage />}
        {activeTab === 'Hall of Fame' && <HallOfFamePage />}
      </main>

      <footer className="app-footer">
        <span>© {new Date().getFullYear()} GeyserTiers · Minecraft PvP Rankings</span>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
