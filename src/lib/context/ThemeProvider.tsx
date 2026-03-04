import * as React from 'react';
import { createContext, useState } from 'react';
import { useContext } from 'react';

type ModeType = 'dark' | 'light';

interface ThemeContextType {
  mode: ModeType;
  setMode: React.Dispatch<React.SetStateAction<ModeType>>;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'light',
  setMode: () => {},
});

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ModeType>('light');

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeProvider, useTheme };
