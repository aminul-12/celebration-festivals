export type GameScene = 'PREPARATION' | 'JOURNEY' | 'PRAYER' | 'CELEBRATION';

export interface GameState {
  scene: GameScene;
  score: number;
  isLearnMode: boolean;
  completedSunnah: string[];
  prayerStep: number;
}

export const SUNNAH_ACTIONS = [
  { id: 'ghusl', label: 'Perform Ghusl (Bath)', icon: '🚿' },
  { id: 'clothes', label: 'Wear Clean Clothes', icon: '👕' },
  { id: 'perfume', label: 'Apply Perfume (Attar)', icon: '✨' },
  { id: 'dates', label: 'Eat Dates/Sweets', icon: '🌴' },
];

export const PRAYER_STEPS = [
  { id: 'niyyah', label: 'Intention (Niyyah)', description: 'Make the intention in your heart for Eid prayer.', action: 'Focus' },
  { id: 'takbir_1', label: 'First Takbir', description: 'Raise hands to ears and say "Allahu Akbar".', action: 'Raise Hands' },
  { id: 'extra_takbirs_1', label: '6 Extra Takbirs', description: 'Say "Allahu Akbar" 6 times, raising hands each time.', action: 'Tap 6 Times', count: 6 },
  { id: 'recitation_1', label: 'Recitation', description: 'Listen to Surah Al-Fatiha and another Surah.', action: 'Listen' },
  { id: 'ruku_sujood_1', label: 'Ruku & Sujood', description: 'Bow down and prostrate as the Imam leads.', action: 'Follow Imam' },
  { id: 'takbir_2', label: 'Second Rakat Takbirs', description: 'Follow the Imam for the second rakat.', action: 'Follow' },
  { id: 'salam', label: 'Final Salam', description: 'Turn head right then left saying "Assalamu Alaikum".', action: 'Salam' },
];
