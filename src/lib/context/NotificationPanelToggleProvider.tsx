import * as React from 'react';
import { createContext, useState } from 'react';
import { useContext } from 'react';

interface NotificationToggleContextType {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
}

const ToggleContext = createContext<NotificationToggleContextType>({
  toggle: false,
  setToggle: () => {},
});

const useNotificationToggle = () => {
  const context = useContext(ToggleContext);
  if (!context) {
    throw new Error('Error found!!!!!!!!!!!!');
  }
  return context;
};

function NotificationPanelToggleProvider({ children }: { children: React.ReactNode }) {
  const [toggle, setToggle] = useState<boolean>(false);

  return (
    <ToggleContext.Provider value={{ toggle, setToggle }}>
      {children}
    </ToggleContext.Provider>
  );
}

export { NotificationPanelToggleProvider, useNotificationToggle };