import React from 'react';
import { LucideIcon } from 'lucide-react';
import { useRouter } from 'next/router';

interface CategoryItemProps {
  id: string;
  name: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  icon: LucideIcon;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ id, name, onEdit, onDelete, icon: Icon }) => {
  const router = useRouter();

  return (
    <div
      className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md hover:bg-gray-100 transition-colors"
      role="listitem"
      aria-label={`Category: ${name}`}
    >
      <div className="flex items-center">
        <Icon className="w-6 h-6 text-blue-500" aria-hidden="true" />
        <span className="ml-3 text-lg font-medium">{name}</span>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => onEdit(id)}
          className="text-sm text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
          aria-label={`Edit ${name}`}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(id)}
          className="text-sm text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
          aria-label={`Delete ${name}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default CategoryItem;