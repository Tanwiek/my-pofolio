import { create } from 'zustand';

export type CareerTrack = 'SOFTWARE_ENGINEERING' | 'DATA_SCIENCE' | 'UNSET';

interface AppState {
  currentTrack: CareerTrack;
  setTrack: (track: CareerTrack) => void;
  isSoundEnabled: boolean;
  toggleSound: () => void;
  isCmdPaletteOpen: boolean;
  setCmdPaletteOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentTrack: 'UNSET',
  setTrack: (track) => set({ currentTrack: track }),
  isSoundEnabled: true,
  toggleSound: () => set((state) => ({ isSoundEnabled: !state.isSoundEnabled })),
  isCmdPaletteOpen: false,
  setCmdPaletteOpen: (open) => set({ isCmdPaletteOpen: open }),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  activeFilter: 'ALL',
  setActiveFilter: (filter) => set({ activeFilter: filter }),
}));
