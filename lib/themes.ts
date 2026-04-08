export interface Theme {
  id: string;
  name: string;
  colors: {
    accent: string;
    selection: string;
    ring: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'ocean',
    name: 'Ocean Blue',
    colors: {
      accent: '#3b82f6',
      selection: 'rgba(59, 130, 246, 0.1)',
      ring: 'rgba(59, 130, 246, 0.5)',
    },
  },
  {
    id: 'forest',
    name: 'Forest Green',
    colors: {
      accent: '#10b981',
      selection: 'rgba(16, 185, 129, 0.1)',
      ring: 'rgba(16, 185, 129, 0.5)',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset Orange',
    colors: {
      accent: '#f59e0b',
      selection: 'rgba(245, 158, 11, 0.1)',
      ring: 'rgba(245, 158, 11, 0.5)',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight Purple',
    colors: {
      accent: '#8b5cf6',
      selection: 'rgba(139, 92, 246, 0.1)',
      ring: 'rgba(139, 92, 246, 0.5)',
    },
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    colors: {
      accent: '#f43f5e',
      selection: 'rgba(244, 63, 94, 0.1)',
      ring: 'rgba(244, 63, 94, 0.5)',
    },
  },
];
