import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "../../../routes/Private_routes";
import { ProtectedRoute } from "../../../routes/ProtectedRoute";
import { Unauthorized } from "../../error/Unauthorized";
import { Login } from "../../auth/components/Login";
import { Signup } from "../../auth/components/Signup";
import { Dashboard } from "../../../pages/userHomeDashboard";
import { UserProfile } from "../../../pages/userProfile";
import { NotificationPanel } from "../../../pages/notificationPanel";
import { LandingPage } from "../../../pages/LandingPage";
import { AccountActivation } from "../../auth/components/AccountActivation";
import { useNotificationToggle } from '../../context/NotificationPanelToggleProvider'
import { useAuth } from "../../context/UserDataProvider";

export function MainLayout() {
  const { toggle } = useNotificationToggle()
  const { user} = useAuth();
  return (
    <main className="relative flex-1 max-w-full px-4 sm:px-6 lg:px-8 py-8">
      <Routes>

        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/activate" element={<AccountActivation/>}/>   

        {/* Private (any logged-in user) */}
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile/:id" element={<UserProfile />} />  
        </Route>

        {/** Protected Route */}
        <Route element={<ProtectedRoute status={user?.RegistrationStatus} />}>
           <Route path="/register" element={<Signup/>}/>      
        </Route>
  
      </Routes>
      {
        toggle && <NotificationPanel />
      }
    </main>
  );
}
