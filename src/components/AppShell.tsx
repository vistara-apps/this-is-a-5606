import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpen, Zap, User } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  citationCount: number;
}

export function AppShell({ children, citationCount }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-md p-2">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">CiteWise AI</h1>
                <p className="text-xs text-text-secondary">Generate citations in seconds</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 bg-gray-50 rounded-md px-3 py-1">
                <Zap className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-text-primary">
                  {citationCount} citations generated
                </span>
              </div>
              
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
      
      <footer className="bg-surface border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center text-text-secondary">
            <p className="text-sm">
              © 2024 CiteWise AI. Generate accurate citations with AI assistance.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}