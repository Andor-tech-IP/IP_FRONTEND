import { useAuth } from '../../lib/context/UserDataProvider';
import { MenteeProfile } from './Mentee';
import { MentorProfile } from './Mentor';
import { ManagerProfile } from './Manager';
import { AdminProfile } from './Admin';

export function UserProfile () {
 const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case "mentee":
      return <MenteeProfile/>;
    case "mentor":
      return <MentorProfile />;
    case "manager":
      return <ManagerProfile />;
    case "admin":
      return <AdminProfile />;
    default:
      return null;
  }
}

