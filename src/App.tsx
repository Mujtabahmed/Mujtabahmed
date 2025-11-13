import React, { useState, useEffect } from 'react';
import './App.css';
import Reminders from './components/Reminders';
import DietPlans from './components/DietPlans';
import GymPlans from './components/GymPlans';
import Calendar from './components/Calendar';

type Tab = 'reminders' | 'diet' | 'gym' | 'calendar';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('reminders');

  return (
    <div className="app">
      <header className="app-header">
        <h1>📱 Memory Reminder App</h1>
        <p>Manage your reminders, diet, gym plans & calendar</p>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'reminders' ? 'active' : ''}`}
          onClick={() => setActiveTab('reminders')}
        >
          📝 Reminders
        </button>
        <button
          className={`nav-btn ${activeTab === 'diet' ? 'active' : ''}`}
          onClick={() => setActiveTab('diet')}
        >
          🥗 Diet Plans
        </button>
        <button
          className={`nav-btn ${activeTab === 'gym' ? 'active' : ''}`}
          onClick={() => setActiveTab('gym')}
        >
          💪 Gym Plans
        </button>
        <button
          className={`nav-btn ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('calendar')}
        >
          📅 Calendar
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'reminders' && <Reminders />}
        {activeTab === 'diet' && <DietPlans />}
        {activeTab === 'gym' && <GymPlans />}
        {activeTab === 'calendar' && <Calendar />}
      </main>

      <footer className="app-footer">
        <p>© 2024 Memory Reminder App - Stay organized!</p>
      </footer>
    </div>
  );
};

export default App;
