export interface Task {
  title: string;
  description: string;
  dueDate: string;
  status: "completed" | "in-progress" | "pending";
  priority: "high" | "medium" | "low";
}