// src/types.ts
export type Skill = {
  id: string;
  label: string;
  /**
   * 'toggle' – stays active/inactive, e.g. fog effect
   * 'action' – triggers a one‑off event, e.g. densify
   */
  type: 'toggle' | 'action';
};
