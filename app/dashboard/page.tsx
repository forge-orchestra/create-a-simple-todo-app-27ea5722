'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Task, Category } from '@/types';
import { fetchTasks, fetchCategories } from '@/services/api';
import { Loader, AlertCircle } from 'lucide-react';
import 'tailwindcss/tailwind.css';

const DashboardPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [tasksData, categoriesData] = await Promise.all([
          fetchTasks(),
          fetchCategories(),
        ]);
        setTasks(tasksData);
        setCategories(categoriesData);
      } catch (err) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="animate-spin" size={48} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <AlertCircle className="text-red-500" size={48} />
        <span className="ml-2 text-red-500">{error}</span>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">Tasks</h2>
          <ul className="space-y-2">
            {tasks.map(task => (
              <li key={task.id} className="bg-white shadow-md p-4 rounded-md">
                <div className="flex justify-between">
                  <span>{task.title}</span>
                  <button
                    className="text-blue-500"
                    onClick={() => router.push(`/tasks/${task.id}`)}
                  >
                    Edit
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">Categories</h2>
          <ul className="space-y-2">
            {categories.map(category => (
              <li key={category.id} className="bg-white shadow-md p-4 rounded-md">
                <span>{category.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;