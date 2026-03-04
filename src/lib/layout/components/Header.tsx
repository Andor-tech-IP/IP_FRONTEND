import { User, Moon, Bell, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeProvider';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/UserDataProvider';
import { useNotificationToggle } from '../../context/NotificationPanelToggleProvider';

export default function Header () {
  const navigate = useNavigate()
  const {user} = useAuth()
  const {mode, setMode}=useTheme()
  const {toggle, setToggle} = useNotificationToggle()
  return (
    <header className="bg-background border border-border" >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className='font-semibold text-accent-foreground'>Mentee Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              {user ? <><button 
                className="p-2 hover:bg-accent rounded-full transition-colors relative cursor-pointer"
                onClick={()=>setToggle(!toggle)}
              >
                <Bell className="w-5 h-5 text-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button 
                className="p-2 hover:bg-accent rounded-full transition-colors cursor-pointer"
                onClick={()=> {if(user!==null) navigate(`/profile/${user?.id}`)}}
              >
                <User className="w-5 h-5 text-foreground" />
              </button> </>: <button 
                className="p-2 hover:text-muted-foreground rounded-full transition-colors text-accent-foreground"
                onClick={()=>navigate('/login')}
              >
                Login
              </button>}
              { mode==='dark' ? <button 
                className="p-2 hover:bg-accent rounded-full transition-colors cursor-pointer"
                onClick={()=>setMode('light')}
              >
                <Moon className="w-5 h-5 text-foreground" />
              </button> : <button 
                className="p-2 hover:bg-accent rounded-full transition-colors cursor-pointer"
                onClick={()=>setMode('dark')}
              >
                <Sun className="w-5 h-5 text-foreground" />
              </button>}
            </div>
          </div>
        </div>
      </header>
  );
}
