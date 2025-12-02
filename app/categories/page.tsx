'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PlusCircle, Edit3, Trash2 } from 'lucide-react';
import { Category } from '../../types';
import { fetchCategories, createCategory, updateCategory, deleteCategory } from '../../services/categoryService';

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [newCategory, setNewCategory] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        setError('Failed to load categories.');
      } finally {
        setLoading(false);
      }
    };
    loadCategories();
  }, []);

  const handleCreateCategory = async () => {
    if (!newCategory) return;
    try {
      const category = await createCategory(newCategory);
      setCategories([...categories, category]);
      setNewCategory('');
    } catch {
      setError('Failed to create category.');
    }
  };

  const handleUpdateCategory = async (id: string, name: string) => {
    try {
      const updatedCategory = await updateCategory(id, name);
      setCategories(categories.map(cat => (cat.id === id ? updatedCategory : cat)));
    } catch {
      setError('Failed to update category.');
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await deleteCategory(id);
      setCategories(categories.filter(cat => cat.id !== id));
    } catch {
      setError('Failed to delete category.');
    }
  };

  if (loading) return <div className="flex justify-center items-center h-full">Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>
      <div className="flex mb-4">
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="flex-1 border rounded p-2"
          placeholder="New category name"
        />
        <button onClick={handleCreateCategory} className="ml-2 p-2 bg-blue-500 text-white rounded">
          <PlusCircle className="w-5 h-5" />
        </button>
      </div>
      <ul>
        {categories.map((category) => (
          <li key={category.id} className="flex justify-between items-center mb-2 p-2 border rounded">
            <input
              type="text"
              value={category.name}
              onChange={(e) => handleUpdateCategory(category.id, e.target.value)}
              className="flex-1 border-none"
            />
            <div className="flex space-x-2">
              <button onClick={() => handleUpdateCategory(category.id, category.name)} className="p-1 text-blue-500">
                <Edit3 className="w-5 h-5" />
              </button>
              <button onClick={() => handleDeleteCategory(category.id)} className="p-1 text-red-500">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesPage;