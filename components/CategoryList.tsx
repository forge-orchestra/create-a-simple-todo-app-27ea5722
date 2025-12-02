import React from 'react';
import { LucideIcon } from 'lucide-react';
import { useRouter } from 'next/router';

interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
}

interface CategoryListProps {
  categories: Category[];
  onSelectCategory: (categoryId: string) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ categories, onSelectCategory }) => {
  const router = useRouter();

  return (
    <ul className="flex flex-col space-y-4 p-4">
      {categories.map((category) => (
        <li key={category.id}>
          <button
            onClick={() => {
              onSelectCategory(category.id);
              router.push(`/categories/${category.id}`);
            }}
            className="flex items-center space-x-2 p-2 w-full text-left bg-white hover:bg-gray-100 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label={`Select ${category.name} category`}
          >
            <category.icon className="w-5 h-5 text-indigo-500" />
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default CategoryList;