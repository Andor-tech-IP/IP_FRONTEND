import type { Feedback } from '../../types/feedback';
import type { Task } from '../../types/task';
import type { ProjectLink } from '../../types/Project';
import type { ProgressItem } from "../../types/progressItem";
import {
  ThumbsUp, AlertCircle, Star, GitBranch, Globe, FileText, FolderGit2, Circle, CheckCircle2, Mail, Phone, School,
  ListTodo, CalendarDaysIcon, MapPin,
  MessageSquare,
  NotebookPen,
  CircleArrowDown,
  Users, Bug, BookOpen, Podcast
} from 'lucide-react';

import type { notification_type } from '../../types/notification';

export const getIconProgressSection = (title: ProgressItem['title']) => {
  switch (title) {
    case 'Communication':
      return <Podcast className="w-5 h-5 text-accent-foreground" />;
    case 'Problem Solving':
      return <Bug className="w-5 h-5 text-accent-foreground" />;
    case 'Technical Skills':
      return <BookOpen className="w-5 h-5 text-accent-foreground" />;
    case 'Leadership':
      return <Users className="w-5 h-5 text-accent-foreground" />;
  }
};
export const getLinkIconProjectSection = (type: ProjectLink['type']) => {
  switch (type) {
    case 'github':
      return <GitBranch className="w-4 h-4" />;
    case 'live':
      return <Globe className="w-4 h-4" />;
    case 'documentation':
      return <FileText className="w-4 h-4" />;
    case 'figma':
      return <FolderGit2 className="w-4 h-4" />;
  }
};

export const getIconFeedbackSection = (type: Feedback['type']) => {
  switch (type) {
    case 'positive':
      return <ThumbsUp className="w-5 h-5 text-green-600" />;
    case 'constructive':
      return <AlertCircle className="w-5 h-5 text-orange-600" />;
    case 'general':
      return <Star className="w-5 h-5 text-blue-600" />;
  }
};

export const getStatusIconTaskSection = (status: Task["status"]) => {
  if (status === "completed") {
    return (
      <CheckCircle2 className="w-5 h-5 text-green-500" />
    );
  }
  else if (status === 'pending')
    return (
      <CircleArrowDown className="w-5 h-5 text-red-500" />
    );
  return <Circle className="w-5 h-5 text-muted-foreground" />;
};

export const getIconUserDetails = (name: string) => {
  const name_lowerecase = name.toLowerCase()
  switch (name_lowerecase) {
    case 'email':
      return <Mail className='w-5 h-5 text-muted-foreground' />
    case 'phone':
      return <Phone className='w-5 h-5 text-muted-foreground' />
    case 'location':
      return <MapPin className='w-5 h-5 text-muted-foreground' />
    case 'education':
      return <School className='w-5 h-5 text-muted-foreground' />
    case 'member since':
      return <CalendarDaysIcon className='w-5 h-5 text-muted-foreground' />
  }

}
export const getIconNotificationPanel = (type: notification_type) => {
  switch (type) {
    case 'project':
      return <FolderGit2 className='w-5 h-5 text-indigo-500' />
    case 'task':
      return <ListTodo className='w-5 h-5 text-blue-300' />
    case 'feedback':
      return <MessageSquare className='w-5 h-5 text-violet-500' />
    case 'update':
      return <NotebookPen className='w-5 h-5 text-green-500' />
    default:
      return <ListTodo className='w-5 h-5 text-gray-500' />
  }

}
