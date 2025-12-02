import { LucideIcon } from 'lucide-react';

export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  category: string;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  icon?: LucideIcon;
}