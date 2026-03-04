import type { Task } from "../types/task";

export const tasks_data: Task[] = [
  {
    title: "Build Authentication Flow",
    description:
      "Implement login, register, and logout functionality using JWT",
    dueDate: "2025-02-20",
    status: "in-progress",
    priority: "high",
  },
  {
    title: "Refactor API Services",
    description:
      "Clean up axios instances and create reusable API utility functions",
    dueDate: "2025-02-22",
    status: "pending",
    priority: "medium",
  },
  {
    title: "Fix Responsive Issues",
    description:
      "Resolve layout breaking issues on mobile and tablet screens",
    dueDate: "2025-02-18",
    status: "completed",
    priority: "high",
  },
  {
    title: "Implement Dark Mode",
    description:
      "Add theme toggle with Tailwind dark class and context provider",
    dueDate: "2025-02-25",
    status: "pending",
    priority: "low",
  },
  {
    title: "Optimize Dashboard Performance",
    description:
      "Reduce unnecessary re-renders and implement memoization where needed",
    dueDate: "2025-02-21",
    status: "in-progress",
    priority: "high",
  },
  {
    title: "Write Integration Tests",
    description:
      "Add integration tests for task creation and update flow",
    dueDate: "2025-02-28",
    status: "pending",
    priority: "medium",
  },
  {
    title: "Deploy to Staging",
    description:
      "Prepare production build and deploy application to staging server",
    dueDate: "2025-03-01",
    status: "pending",
    priority: "high",
  },
  {
    title: "Update Profile Module",
    description:
      "Allow users to update profile photo, phone number, and bio",
    dueDate: "2025-02-23",
    status: "completed",
    priority: "medium",
  },
];

