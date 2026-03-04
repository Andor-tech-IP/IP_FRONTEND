import { UserPen } from 'lucide-react';
import type { UserPersonalDetails } from '../types/user_personal_details';
import { getIconUserDetails } from '../lib/constants/icon';

const UserPersonalData: UserPersonalDetails = {
  name: 'Alex Martinz',
  title: 'Junior Software Engineer',
  role: 'mentee',
  about: "Driven full-stack developer skilled in React, Next.js, Node.js, Express, and .NET. Experienced with databases like MongoDB and MySQL, and familiar with Docker, Kubernetes, and AWS for deployment. Focused on writing clean, maintainable code and building secure, high-performance systems.",
  contact: { email: 'Alex.m@company.com', phone: '+1 (555) 123-4567', location: "SA, US" },
  education: "B.Sc computers",
  joiningDate: new Date('2025-03-02'),
  imageUrl: 'https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww'
};
interface RenderDataProps {
  name: string;
  value?: string | Date;
}

function RenderData({ name, value }: RenderDataProps) {
  const displayValue =
    value instanceof Date
      ? value.toLocaleDateString()
      : value ?? "—";

  return (
    <div className="flex flex-row items-center gap-3">
      {getIconUserDetails(name)}
      <div className="flex flex-col justify-center">
        <span className="text-muted-foreground">{name}</span>
        <span>{displayValue}</span>
      </div>
    </div>
  );
}
interface userProfileProps {
  updateProfile: React.Dispatch<React.SetStateAction<boolean>>
}
export function UserDetails({ updateProfile }: userProfileProps) {
  return (
    <div>
      <div className='flex justify-between px-6 py-4'>
        <h2 className='text-accent-foreground'>User Details</h2>
        <span onClick={() => updateProfile(true)} className='cursor-pointer'><UserPen className='text-secondary-foreground' /></span>
      </div>
      <div className='flex flex-col justify-center items-center space-y-2 py-6 border-b-2'>
        <img src={UserPersonalData.imageUrl} alt={UserPersonalData.name} className='rounded-full h-25 w-25' />
        <span className='text-md font-bold text-accent-foreground'>{UserPersonalData.name}</span>
        <span className='text-md text-muted-foreground'>{UserPersonalData.title}</span>
      </div>
      <div className='p-6 border-b-2'>
        <h3 className='text-muted-foreground'>About</h3>
        <p className='text-accent-foreground'>{UserPersonalData.about}</p>
      </div>
      <div className='p-6 space-y-4 text-accent-foreground'>
        <RenderData name='Email' value={UserPersonalData.contact.email} />
        <RenderData name='Phone' value={UserPersonalData.contact.phone} />
        <RenderData name='Location' value={UserPersonalData.contact.location} />
        <RenderData name='Education' value={UserPersonalData.education} />
        <RenderData name='Member Since' value={UserPersonalData.joiningDate} />
      </div>
    </div>
  );
}
