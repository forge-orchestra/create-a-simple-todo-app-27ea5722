import React from 'react';
import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LucideIcon } from 'lucide-react';
import { AuthProvider } from '../providers/AuthProvider';
import { TaskProvider } from '../providers/TaskProvider';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Forge App - Todo Application',
  description: 'Manage your tasks efficiently with Forge App, a simple and effective todo application.',
  viewport: 'width=device-width, initial-scale=1',
  charset: 'UTF-8',
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <AuthProvider>
          <TaskProvider>
            <div className="min-h-screen flex flex-col">
              <header className="bg-gray-800 text-white p-4">
                <nav className="container mx-auto flex justify-between items-center">
                  <div className="text-lg font-bold">Forge App</div>
                  <div className="flex space-x-4">
                    <a href="/" className="hover:underline">Home</a>
                    <a href="/tasks" className="hover:underline">Tasks</a>
                    <a href="/profile" className="hover:underline">Profile</a>
                  </div>
                </nav>
              </header>
              <main className="flex-grow container mx-auto p-4">
                {children}
              </main>
              <footer className="bg-gray-800 text-white p-4">
                <div className="container mx-auto text-center">
                  <p>&copy; 2023 Forge App. All rights reserved.</p>
                  <div className="flex justify-center space-x-4 mt-2">
                    <LucideIcon name="facebook" className="w-5 h-5" />
                    <LucideIcon name="twitter" className="w-5 h-5" />
                    <LucideIcon name="instagram" className="w-5 h-5" />
                  </div>
                </div>
              </footer>
            </div>
          </TaskProvider>
        </AuthProvider>
      </body>
    </html>
  );
};

export default Layout;