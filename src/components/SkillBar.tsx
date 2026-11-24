// src/components/SkillBar.tsx
import React from 'react';
import type { Skill } from '../types';

type Props = {
  skills: Skill[];
  activeSkills: Record<string, boolean>;
  onToggle: (skillId: string) => void;
  onAction: (skillId: string) => void;
};

export default function SkillBar({ skills, activeSkills, onToggle, onAction }: Props) {
  return (
    <div className="flex justify-center gap-4 py-3 bg-glass border-t border-gray-700 z-10">
      {skills.map((skill) => {
        const isActive = !!activeSkills[skill.id];
        const commonCls = `px-4 py-2 rounded-xl transition-colors flex items-center gap-2 ${isActive ? 'bg-teal-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'} `;
        if (skill.type === 'toggle') {
          return (
            <button key={skill.id} className={commonCls} onClick={() => onToggle(skill.id)}>
              <span>{skill.label}</span>
            </button>
          );
        }
        // action button
        return (
          <button key={skill.id} className={commonCls} onClick={() => onAction(skill.id)}>
            <span>{skill.label}</span>
          </button>
        );
      })}
    </div>
  );
}
