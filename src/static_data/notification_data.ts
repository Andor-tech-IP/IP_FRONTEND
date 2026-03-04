import type { AppNotification } from "../types/notification";

export const notifications: AppNotification[] = [
  {
    title: "New Task Assigned",
    received_time: new Date(),
    status: 'unread',
    type: 'task',
    details: {
      info: "You have been assigned a new task",
      related_info: "Task: Build Login Page",
      by: "Sarah",
    },
  },
    {
    title: "Profile Updated",
    received_time: new Date("2026-02-04T15:00:00"),
    status:'unread',
    type: 'update',
    details: {
      info: "Your profile information was updated successfully",
      related_info: "Email & phone number changed",
      by:"You"
    },
  },
   {
    title: "Project Updated",
    received_time: new Date("2026-02-09T15:00:00"),
    status:'unread',
    type: 'project',
    details: {
      info: "Your project information was updated. Take a look",
      related_info: "Deadline changed",
      by: "Sarah",
    },
  },
  {
    title: "Task Deadline Remainder",
    received_time: new Date("2026-02-09T10:30:00"),
    status: 'read',
    type: 'task',
    details: {
      info: "Task is due in 2 days. Finish fast!!",
      related_info: "Task: Build Login Page",
      by: "Sarah",
    },
  },
   {
    title: "New Feedback",
    received_time: new Date("2026-02-05T09:15:00"),
    status:'read',
    type: 'feedback',
    details: {
      info: "You received a feedback from your manager",
      related_info: "Regarding sprint planning",
      by: "Manager"
    },
  },
  {
    title: "Project Status",
    received_time: new Date("2026-02-05T10:30:00"),
    status:'read',
    type: 'project',
    details: {
      info: "E-Commerce Platform reached 75% completion",
      related_info: "Due in 2 days",
      by: "Manager"
    },
  },
  {
    title: "New Feedback",
    received_time: new Date("2026-02-03T09:15:00"),
    status:'read',
    type: 'feedback',
    details: {
      info: "You received a feedback from your manager",
      related_info: "Regarding sprint planning",
      by:"Mentor",
    },
  },
];
