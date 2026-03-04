import type { UserRole } from "./userRoles";

export interface UserPersonalDetails {
  name: string;
  title: string;
  readonly role: UserRole;

  about?: string;
  imageUrl?: string;

  contact: {
    readonly email: string;
    phone?: string;
    location?: string;
  };

  education?: string;

  readonly joiningDate: Date;
}
