export interface Feedback {
  date: string;
  category: string;
  type: 'positive' | 'constructive' | 'general';
  message: string;
}