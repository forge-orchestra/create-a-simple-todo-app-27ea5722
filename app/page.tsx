"use client";

import { useState, useEffect } from 'react';
import { CheckCircle, PlusCircle } from 'lucide-react';
import { NextPage } from 'next';
import Link from 'next/link';
import 'tailwindcss/tailwind.css';

const HomePage: NextPage = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate data fetching
        setTimeout(() => setLoading(false), 1000);
      } catch (err) {
        setError('Failed to load data');
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Forge App</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="rounded-lg h-96">
              <section className="text-center">
                <h2 className="text-2xl font-semibold mb-4">Manage Your Tasks Efficiently</h2>
                <p className="mb-8">Forge App helps you organize and prioritize your tasks with ease.</p>
                <Link href="/tasks">
                  <a className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    <PlusCircle className="mr-2" /> Get Started
                  </a>
                </Link>
              </section>
              <section className="mt-12">
                <h3 className="text-xl font-semibold mb-4">Features</h3>
                <ul className="space-y-4">
                  <li className="flex items-center">
                    <CheckCircle className="text-green-500 mr-2" />
                    User Authentication
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-green-500 mr-2" />
                    Task Creation, Editing, and Deletion
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-green-500 mr-2" />
                    Task Categorization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-green-500 mr-2" />
                    Responsive Design
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;