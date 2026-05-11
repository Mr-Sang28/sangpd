import { create } from 'zustand';

interface StoreState {
  language: 'en' | 'vi';
  setLanguage: (lang: 'en' | 'vi') => void;
  hoveredItem: string | null;
  setHoveredItem: (item: string | null) => void;
  themeColor: string;
  setThemeColor: (color: string) => void;
  wireframe: boolean;
  setWireframe: (val: boolean) => void;
  particleDensity: number;
  setParticleDensity: (val: number) => void;
}

export const useStore = create<StoreState>((set) => ({
  language: 'en',
  setLanguage: (language) => set({ language }),
  hoveredItem: null,
  setHoveredItem: (item) => set({ hoveredItem: item }),
  themeColor: '#00ffc8',
  setThemeColor: (themeColor) => set({ themeColor }),
  wireframe: false,
  setWireframe: (wireframe) => set({ wireframe }),
  particleDensity: 200,
  setParticleDensity: (particleDensity) => set({ particleDensity }),
}));
