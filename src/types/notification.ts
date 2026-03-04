export type status='read' | 'unread'
export type notification_type= 'project' | 'task' | 'feedback' | 'update'
export interface AppNotification {
  title: string;
  received_time: Date;
  status: status;
  type: notification_type;
  details: {
    info: string;
    related_info: string;
    by: string;
  };
}
