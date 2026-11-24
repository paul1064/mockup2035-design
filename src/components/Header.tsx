// src/components/Header.tsx
import React from 'react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-glass backdrop-blur-md border-b border-gray-700 z-10">
      <div className="text-2xl font-bold text-teal-400 drop-shadow-[0_0_6px_#00ffe5]">
        Nanobot‑Nebelflug
      </div>
      <div className="flex gap-3 text-teal-300">
        {/* Placeholder icons – replace with actual SVGs if desired */}
        <button className="p-2 rounded-full hover:bg-teal-800/30" title="Mic">
          🎙️
        </button>
        <button className="p-2 rounded-full hover:bg-teal-800/30" title="Scan">
          📡
        </button>
        <button className="p-2 rounded-full hover:bg-teal-800/30" title="Data">
          📊
        </button>
      </div>
    </header>
  );
}
