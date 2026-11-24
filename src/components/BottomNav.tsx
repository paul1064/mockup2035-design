// src/components/BottomNav.tsx
import React from 'react';

type View = 'home' | 'chat' | 'analytics' | 'settings';

type Props = {
  active: View;
  onSelect: (view: View) => void;
};

const items: {view: View; label: string; icon: string}[] = [
  {view: 'home', label: 'Home', icon: '🏠'},
  {view: 'chat', label: 'Chat', icon: '💬'},
  {view: 'analytics', label: 'Analytics', icon: '📈'},
  {view: 'settings', label: 'Settings', icon: '⚙️'},
];

export default function BottomNav({active, onSelect}: Props) {
  return (
    <nav className="flex justify-around items-center py-2 bg-glass border-t border-gray-700 z-10">
      {items.map((item) => (
        <button
          key={item.view}
          className={`flex flex-col items-center text-sm ${active === item.view ? 'text-teal-400' : 'text-gray-400'} hover:text-teal-300`}
          onClick={() => onSelect(item.view)}
        >
          <span className="text-xl" aria-hidden="true">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
