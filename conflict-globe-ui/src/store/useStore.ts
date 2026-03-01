import { create } from 'zustand';

export type IncidentType = 'drone' | 'missile' | 'bombardment';

export interface Incident {
  id: string;
  type: IncidentType;
  latitude: number;
  longitude: number;
  timestamp: string;
  location: string;
  sources: string[];
  confidence: number;
  url?: string;
  snippet?: string;
}

interface AppState {
  incidents: Incident[];
  selectedIncident: Incident | null;
  setSelectedIncident: (incident: Incident | null) => void;
  fetchLiveEvents: () => Promise<void>;
}

export const useStore = create<AppState>((set) => ({
  incidents: [],
  selectedIncident: null,
  setSelectedIncident: (incident) => set({ selectedIncident: incident }),
  fetchLiveEvents: async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const response = await fetch(`${apiUrl}/api/events/live`);
      const data = await response.json();
      if (data.events) {
        set({ incidents: data.events });
      }
    } catch (error) {
      console.error('Failed to fetch live events from API:', error);
    }
  }
}));
