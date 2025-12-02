import { LucideIcon } from 'lucide-react';

/**
 * Represents a task in the todo app.
 */
export type Task = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  category?: string;
};

/**
 * Represents a category in the todo app.
 */
export type Category = {
  id: string;
  name: string;
  icon?: LucideIcon;
};

/**
 * Generates a unique identifier for tasks and categories.
 * @returns {string} A unique identifier.
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Toggles the completion status of a task.
 * @param {Task} task - The task to toggle.
 * @returns {Task} The updated task with toggled completion status.
 */
export function toggleTaskCompletion(task: Task): Task {
  return { ...task, completed: !task.completed };
}

/**
 * Adds a new task to the task list.
 * @param {Task[]} tasks - The current list of tasks.
 * @param {Task} newTask - The new task to add.
 * @returns {Task[]} The updated list of tasks.
 */
export function addTask(tasks: Task[], newTask: Task): Task[] {
  if (!newTask.title) {
    throw new Error('Task title cannot be empty.');
  }
  return [...tasks, newTask];
}

/**
 * Edits an existing task in the task list.
 * @param {Task[]} tasks - The current list of tasks.
 * @param {string} taskId - The ID of the task to edit.
 * @param {Partial<Task>} updatedTask - The updated task details.
 * @returns {Task[]} The updated list of tasks.
 */
export function editTask(tasks: Task[], taskId: string, updatedTask: Partial<Task>): Task[] {
  return tasks.map(task => task.id === taskId ? { ...task, ...updatedTask } : task);
}

/**
 * Deletes a task from the task list.
 * @param {Task[]} tasks - The current list of tasks.
 * @param {string} taskId - The ID of the task to delete.
 * @returns {Task[]} The updated list of tasks.
 */
export function deleteTask(tasks: Task[], taskId: string): Task[] {
  return tasks.filter(task => task.id !== taskId);
}

/**
 * Categorizes a task.
 * @param {Task} task - The task to categorize.
 * @param {Category} category - The category to assign to the task.
 * @returns {Task} The updated task with the assigned category.
 */
export function categorizeTask(task: Task, category: Category): Task {
  return { ...task, category: category.name };
}

export {
  Task,
  Category,
  generateId,
  toggleTaskCompletion,
  addTask,
  editTask,
  deleteTask,
  categorizeTask
};