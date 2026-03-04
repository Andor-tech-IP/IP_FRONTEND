import type { Feedback } from '../../types/feedback';
import type { Task } from '../../types/task';
import type { Project } from '../../types/Project';
import type { ProgressItem } from '../../types/progressItem';
import type { notification_type } from '../../types/notification';

export const getBorderColorFeedbackSection = (type: Feedback['type']) => {
    switch (type) {
      case 'positive':
        return 'border-l-green-500 bg-green-50 dark:bg-green-200/20';
      case 'constructive':
        return 'border-l-orange-500 bg-orange-50 dark:bg-orange-200/20';
      case 'general':
        return 'border-l-blue-500 bg-blue-50 dark:bg-blue-200/20';
    }
  };

export const getColorProgressSection  = (title: ProgressItem['title']) => {
  switch (title) {
    case 'Communication':
      return "bg-green-500" ;
    case 'Problem Solving':
      return "bg-purple-500" ;
    case 'Technical Skills':
      return "bg-blue-500";
    case 'Leadership':
      return "bg-orange-500";
  }
};

export const getPriorityColorTaskSection = (priority: Task["priority"]) => {
      switch (priority) {
        case "high":
          return "bg-red-100 text-red-700 dark:bg-red-100/30 dark:text-red-300";
        case "medium":
          return "bg-yellow-100 text-yellow-700 dark:bg-yellow-100/30 dark:text-yellow-300";
        case "low":
          return "bg-blue-100 text-blue-700 dark:bg-blue-100/30 dark:text-blue-300";
      }
    };

export const getStatusColorProjectSection = (status: Project['status']) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-700 dark:bg-green-100/30 dark:text-green-300';
    case 'completed':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-100/30 dark:text-blue-300';
  }
};

export const getColorNotificationPanel = (
  type: notification_type
): string => {
  switch (type) {
    case "project":
      return "bg-indigo-50";
    case "task":
      return "bg-blue-50";
    case "feedback":
      return "bg-violet-50";
    case "update":
      return "bg-green-50";
    default:
      return "bg-gray-50";
  }
};
