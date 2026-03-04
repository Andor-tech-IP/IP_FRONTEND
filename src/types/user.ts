import type { UserRole } from "./userRoles";
type accountstatus = 'notactivated' | 'activated' 
type activationStatus = 'pending' | 'approved' | 'rejected' | 'notrequesed'


export interface User {
  id: number;
  username: string;
  readonly email: string;
  readonly role: UserRole;
  readonly accountstatus: accountstatus;
  readonly activationStatus: activationStatus;
  RegistrationStatus: boolean;
}