import type { Feedback } from "../types/feedback";
export const feedbackData: Feedback[] = [
   {
    date: "2025-12-12",
    category: "Technical Skills",
    type: "positive",
    message:
      "Great improvement in backend integration! Your API handling and error management logic is much cleaner now.",
  },
  {
    date: "2025-12-10",
    category: "Code Quality",
    type: "constructive",
    message:
      "Try to improve code readability by reducing nested conditions and adding meaningful comments where necessary. Consider breaking large components into smaller.",
  },
  {
    date: "2025-12-07",
    category: "Team Collaboration",
    type: "positive",
    message:
      "You actively participated in discussions and provided valuable suggestions during the sprint planning.",
  },
  {
    date: "2025-12-04",
    category: "Time Management",
    type: "constructive",
    message:
      "Some tasks were delayed due to last-minute changes. Try to allocate buffer time while planning your weekly goals to handle unexpected challenges.",
  }
];
