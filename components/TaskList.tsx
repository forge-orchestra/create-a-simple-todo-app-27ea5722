import React from 'react';
import { CheckCircle, Edit, Trash } from 'lucide-react';
import { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEdit, onDelete, onToggleComplete }) => {
  return (
    <ul className="space-y-4">
      {tasks.map(task => (
        <li key={task.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
          <div className="flex items-center">
            <button
              onClick={() => onToggleComplete(task.id)}
              aria-label={`Mark task as ${task.completed ? 'incomplete' : 'complete'}`}
              className={`mr-3 ${task.completed ? 'text-green-500' : 'text-gray-400'}`}
            >
              <CheckCircle />
            </button>
            <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
              {task.title}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onEdit(task.id)}
              aria-label="Edit task"
              className="text-blue-500 hover:text-blue-700"
            >
              <Edit />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
              className="text-red-500 hover:text-red-700"
            >
              <Trash />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;