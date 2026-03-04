import Layout from "./lib/layout/Index"
import { BrowserRouter } from "react-router-dom";
import { UserDataProvider } from "./lib/context/UserDataProvider";
import { ThemeProvider } from "./lib/context/ThemeProvider";
import { NotificationPanelToggleProvider } from './lib/context/NotificationPanelToggleProvider';

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <NotificationPanelToggleProvider>
          <UserDataProvider>
            <Layout />
          </UserDataProvider>
        </NotificationPanelToggleProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App