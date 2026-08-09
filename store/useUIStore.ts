import { create } from 'zustand';

interface UIState {
  isSearchOpen: boolean;
  isConsultationOpen: boolean;
  isMobileMenuOpen: boolean;
  activePracticeFilter: string;
  cursorVariant: 'default' | 'hover' | 'magnetic' | 'text' | 'hidden';
  cursorText: string;
  reducedMotion: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  openConsultation: () => void;
  closeConsultation: () => void;
  toggleConsultation: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setActivePracticeFilter: (filter: string) => void;
  setCursorVariant: (variant: UIState['cursorVariant'], text?: string) => void;
  setReducedMotion: (reduced: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSearchOpen: false,
  isConsultationOpen: false,
  isMobileMenuOpen: false,
  activePracticeFilter: 'all',
  cursorVariant: 'default',
  cursorText: '',
  reducedMotion: false,

  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),

  openConsultation: () => set({ isConsultationOpen: true }),
  closeConsultation: () => set({ isConsultationOpen: false }),
  toggleConsultation: () => set((state) => ({ isConsultationOpen: !state.isConsultationOpen })),

  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setActivePracticeFilter: (filter) => set({ activePracticeFilter: filter }),
  setCursorVariant: (variant, text = '') => set({ cursorVariant: variant, cursorText: text }),
  setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
}));
