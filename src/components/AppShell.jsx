import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpen, Plus, Library, Sparkles } from 'lucide-react';

const AppShell = ({ children, activeTab, setActiveTab, projectCount, currentProject }) => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-lg p-2">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-text-primary">CiteWise AI</h1>
                <p className="text-xs sm:text-sm text-text-secondary hidden sm:block">Generate AI-powered citations in seconds</p>
              </div>
            </div>

            {/* Wallet Connection */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center text-sm text-text-secondary">
                <span className="mr-2">Credits: 5</span>
              </div>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-surface border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('generate')}
              className={`flex items-center space-x-2 py-4 border-b-2 text-sm font-medium transition-colors ${
                activeTab === 'generate'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
              }`}
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Generate Citation</span>
              <span className="sm:hidden">Generate</span>
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center space-x-2 py-4 border-b-2 text-sm font-medium transition-colors ${
                activeTab === 'projects'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
              }`}
            >
              <Library className="h-4 w-4" />
              <span className="hidden sm:inline">My Projects</span>
              <span className="sm:hidden">Projects</span>
              {projectCount > 0 && (
                <span className="bg-accent text-white text-xs rounded-full px-2 py-0.5 min-w-[20px] text-center">
                  {projectCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Current Project Indicator */}
      {currentProject && (
        <div className="bg-blue-50 border-b border-blue-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2">
            <div className="flex items-center space-x-2 text-sm">
              <BookOpen className="h-4 w-4 text-blue-600" />
              <span className="text-blue-700">Current project:</span>
              <span className="font-medium text-blue-900">{currentProject.projectName}</span>
              <span className="text-blue-600">({currentProject.citations.length} citations)</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;