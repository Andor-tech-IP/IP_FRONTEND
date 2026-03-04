import { MoveLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserDetails } from '../../../commonComponents/UserDetails';
import { SkillsAndExpertise } from './components/SkillsAndExpertise/SkillsAndExpertise';
import { AssignedProjectsProfileSection } from '../../../commonComponents/AssignedProjectsProfileSection';
import { UpdateProfile } from '../../../commonComponents/UpdateProfile';

import { useState } from 'react';

export function MenteeProfile() {
  const navigate = useNavigate();
  const [isUpdateBoxOpen, setUpdateBoxOpen] = useState<boolean>(false)
  return (
    <div className="h-full px-5">
      {/* Back Button */}
      <div className='flex justify-between items-center  bg-background mb-4 text-muted-foreground'>
         <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-foreground hover:text-muted-foreground cursor-pointer"
      >
        <MoveLeft size={18} />
        <span>Back</span>
      </button>
      <button type='button' className=' border border-border py-1 px-2 text-foreground hover:text-muted-foreground rounded-md cursor-pointer'>
        logout
      </button>
      </div>

      {/* Profile Layout */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        {/* Left Section */}
        <div className="w-full bg-card lg:w-1/3 rounded-lg border border-border">
          <UserDetails updateProfile={setUpdateBoxOpen} />
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-2/3 space-y-5">
          <SkillsAndExpertise />
          <AssignedProjectsProfileSection />
        </div>
      </div>
      <UpdateProfile
        isOpen={isUpdateBoxOpen}
        onClose={() => {
          setUpdateBoxOpen(false);

        }}
      />
    </div>
  );
}

