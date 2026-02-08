export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  isFlagged: boolean;
  priority: Priority;
  createdAt: number;
}

export type FilterType = 'all' | 'flagged' | 'completed' | 'pending';
export type SortType = 'date' | 'priority';