import { MainLayout } from './components/MainLayout';
import Header from './components/Header';
import Footer from './components/Footer';
import { useTheme } from '../context/ThemeProvider'

export default function Layout() {
  const { mode } = useTheme()
  
  return (
    <div className={`min-h-screen flex flex-col bg-background ${mode}`}>
       <Header />
       <MainLayout />
      <Footer /> 
    </div>
  );
}
