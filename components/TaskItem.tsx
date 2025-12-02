import React from 'react';
import { CheckCircle, Edit, Trash2 } from 'lucide-react';
import classNames from 'classnames';

interface TaskItemProps {
  id: string;
  title: string;
  completed: boolean;
  onToggleComplete: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ id, title, completed, onToggleComplete, onEdit, onDelete }) => {
  return (
    <li className="flex items-center justify-between p-4 border-b border-gray-200">
      <div className="flex items-center">
        <button
          onClick={() => onToggleComplete(id)}
          aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}
          className="mr-3"
        >
          <CheckCircle
            className={classNames('w-6 h-6', {
              'text-green-500': completed,
              'text-gray-300': !completed,
            })}
          />
        </button>
        <span
          className={classNames('text-lg', {
            'line-through text-gray-500': completed,
            'text-gray-800': !completed,
          })}
        >
          {title}
        </span>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onEdit(id)}
          aria-label="Edit task"
          className="text-blue-500 hover:text-blue-700"
        >
          <Edit className="w-5 h-5" />
        </button>
        <button
          onClick={() => onDelete(id)}
          aria-label="Delete task"
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </li>
  );
};

export default TaskItem;