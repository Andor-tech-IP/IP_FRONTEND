import { Mail, Phone } from 'lucide-react';
import type { MentorInfo } from '../../../../types/menteeInfo';

const mentorData: MentorInfo = {
  name: 'Sarah Johnson',
  title: 'Senior Software Engineer',
  expertise: ['React', 'TypeScript', 'System Design', 'Leadership'],
  email: 'sarah.johnson@company.com',
  phone: '+1 (555) 123-4567',
  imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
};

export function MentorDetails() {
  return (
    <div className="bg-card rounded-xl shadow-(--shadow-sm) border border-border p-6">
      <h2 className="mb-6 text-foreground">Your Mentor</h2>

      {/* Mentor Profile */}
      <div className="flex flex-col items-center text-center mb-6">
        <img
          src={mentorData.imageUrl}
          alt={mentorData.name}
          className="w-25 h-25 rounded-full object-cover mb-4"
        />
        <h3 className="text-foreground">{mentorData.name}</h3>
        <p className="text-muted-foreground mt-1">{mentorData.title}</p>
      </div>

      {/* Expertise Tags */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-3">Expertise</p>
        <div className="flex flex-wrap gap-2">
          {mentorData.expertise.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 bg-indigo-50 text-indigo-700 dark:bg-indigo-100/30 dark:text-indigo-300 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <Mail className="w-4 h-4 text-muted-foreground" />
          <a
            href={`mailto:${mentorData.email}`}
            className="text-foreground hover:text-indigo-600 transition-colors"
          >
            {mentorData.email}
          </a>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Phone className="w-4 h-4 text-muted-foreground" />
          <a
            href={`tel:${mentorData.phone}`}
            className="text-foreground hover:text-indigo-600 transition-colors"
          >
            {mentorData.phone}
          </a>
        </div>
      </div>
    </div>
  );
}