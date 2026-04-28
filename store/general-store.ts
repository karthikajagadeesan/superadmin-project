import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GeneralState {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  setCollapsed: (collapsed: boolean) => void;
  
  appsOpen: boolean;
  setAppsOpen: (open: boolean) => void;
  
  pluginAppOpen: boolean;
  setPluginAppOpen: (open: boolean) => void;
}

export const usegeneralStore = create<GeneralState>()(
  persist(
    (set) => ({
      isCollapsed: false,
      toggleSidebar: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
      setCollapsed: (collapsed) => set({ isCollapsed: collapsed }),

      appsOpen: false,
      setAppsOpen: (open) => set({ appsOpen: open }),

      pluginAppOpen: false,
      setPluginAppOpen: (open) => set({ pluginAppOpen: open }),
    }),
    {
      name: 'general-storage',
    }
  )
);
