// src/App.tsx
import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import SkillBar from './components/SkillBar';
import SwarmCanvas from './components/SwarmCanvas';
import HomeView from './views/HomeView';
import ChatView from './views/ChatView';
import AnalyticsView from './views/AnalyticsView';
import SettingsView from './views/SettingsView';
import type { Skill } from './types';

const skills: Skill[] = [
  { id: 'nanobot-fog', label: 'Nanobot‑Nebel fliegen lassen', type: 'toggle' },
  { id: 'swarm-densify', label: 'Swarm verdichten', type: 'action' },
  { id: 'scan-pulse', label: 'Scan‑Puls', type: 'action' },
  { id: 'reset', label: 'Reset', type: 'action' },
];

type View = 'home' | 'chat' | 'analytics' | 'settings';

export default function App() {
  const [activeView, setActiveView] = useState<View>('home');
  const [activeSkills, setActiveSkills] = useState<Record<string, boolean>>({});

  const handleSkillToggle = (skillId: string) => {
    setActiveSkills((prev) => ({ ...prev, [skillId]: !prev[skillId] }));
  };

  const handleSkillAction = (skillId: string) => {
    // Simple actions modify the swarm state directly via events
    const event = new CustomEvent('skill-action', { detail: { skillId } });
    window.dispatchEvent(event);
  };

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'chat':
        return <ChatView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'settings':
        return <SettingsView />;
    }
  };

  return (
    <div className="relative flex flex-col h-screen overflow-hidden bg-glass text-white">
      <Header />
      <SwarmCanvas activeSkills={activeSkills} />
      <div className="flex-1 overflow-auto p-4 z-10">{renderView()}</div>
      <SkillBar
        skills={skills}
        activeSkills={activeSkills}
        onToggle={handleSkillToggle}
        onAction={handleSkillAction}
      />
      <BottomNav active={activeView} onSelect={setActiveView} />
    </div>
  );
}
