import ProgressSection from './components/ProgressOverveiw';
import TasksList from './components/TaskList';
import { AssignedProjectsDashboardSection } from './components/AssignedProjectsDashboardSection';
import { MentorDetails } from './components/MentorDetails';
import { FeedbackSection } from './components/FeedbackSection';
import { useEffect } from 'react';
export function MenteeDashboard() {
  
  useEffect(() => {
    console.log("Dashboard mounted");
    return () => console.log("Dashboard unmounted");
  }, []);

  return (
    <div className="grid grid-cols-3 gap-6 max-w-7xl mx-auto">
      {/* Main Content */}

      {/* Left Column */}
      <div className="col-span-2 space-y-6">
        <ProgressSection />
        <TasksList />
        <AssignedProjectsDashboardSection />
      </div>

      {/* Right Column - Mentor Details */}
      <div className="col-span-1">
        <div className="sticky top-8 space-y-6">
          <MentorDetails />
          <FeedbackSection />
        </div>
      </div>
    </div>
  );
}
