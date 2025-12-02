'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Edit, Trash } from 'lucide-react';
import { Task } from '../../types';
import { fetchTasks, createTask, updateTask, deleteTask } from '../../services/taskService';

const TaskPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const fetchedTasks = await fetchTasks();
        setTasks(fetchedTasks);
      } catch (err) {
        setError('Failed to load tasks');
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  const handleCreateTask = async () => {
    try {
      const newTask = await createTask();
      setTasks([...tasks, newTask]);
    } catch {
      setError('Failed to create task');
    }
  };

  const handleUpdateTask = async (id: string) => {
    try {
      const updatedTask = await updateTask(id);
      setTasks(tasks.map(task => (task.id === id ? updatedTask : task)));
    } catch {
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
    } catch {
      setError('Failed to delete task');
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <button onClick={handleCreateTask} className="bg-blue-500 text-white px-4 py-2 rounded flex items-center">
          <Plus className="mr-2" /> Add Task
        </button>
      </div>
      <ul className="space-y-4">
        {tasks.map(task => (
          <li key={task.id} className="flex justify-between items-center p-4 bg-gray-100 rounded shadow">
            <span>{task.title}</span>
            <div className="flex space-x-2">
              <button onClick={() => handleUpdateTask(task.id)} className="text-yellow-500">
                <Edit />
              </button>
              <button onClick={() => handleDeleteTask(task.id)} className="text-red-500">
                <Trash />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskPage;