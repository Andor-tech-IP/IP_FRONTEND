import { useAuth } from '../../lib/context/UserDataProvider';
import { MenteeDashboard } from './Mentee';
import { MentorDashboard } from './Mentor';
import { ManagerDashboard } from './Manager';
import { AdminDashboard } from './Admin';
export function Dashboard () {
 const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case "mentee":
      return <MenteeDashboard />;
    case "mentor":
      return <MentorDashboard />;
    case "manager":
      return <ManagerDashboard />;
    case "admin":
      return <AdminDashboard />;
    default:
      return null;
  }
}
