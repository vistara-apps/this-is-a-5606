import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { CitationForm } from './components/CitationForm';
import { CitationDisplay } from './components/CitationDisplay';
import { ProjectManager } from './components/ProjectManager';
import { PaymentModal } from './components/PaymentModal';
import { useCitationGenerator } from './hooks/useCitationGenerator';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Project, Citation, SourceDetails, CitationStyle } from './types';
import { BookOpen, FileText, Home } from 'lucide-react';

function App() {
  const [projects, setProjects] = useLocalStorage<Project[]>('citewise-projects', []);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [currentCitation, setCurrentCitation] = useState<Citation | null>(null);
  const [activeTab, setActiveTab] = useState<'generate' | 'projects'>('generate');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [citationCount, setCitationCount] = useLocalStorage<number>('citewise-citation-count', 0);
  const [paidCitations, setPaidCitations] = useLocalStorage<number>('citewise-paid-citations', 0);

  const { generateCitation, isGenerating, error } = useCitationGenerator();

  // Create default project if none exists
  useEffect(() => {
    if (projects.length === 0) {
      const defaultProject: Project = {
        projectId: `proj_${Date.now()}`,
        userId: 'anonymous',
        projectName: 'My First Bibliography',
        citations: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setProjects([defaultProject]);
      setCurrentProject(defaultProject);
    } else if (!currentProject) {
      setCurrentProject(projects[0]);
    }
  }, [projects, currentProject, setProjects]);

  const canGenerateCitation = () => {
    const freeLimit = 2;
    return citationCount < freeLimit || paidCitations > 0;
  };

  const handleCitationGeneration = async (sourceDetails: SourceDetails, style: CitationStyle) => {
    if (!canGenerateCitation()) {
      setShowPaymentModal(true);
      return;
    }

    if (!currentProject) return;

    try {
      const citation = await generateCitation(sourceDetails, style, currentProject.projectId);
      setCurrentCitation(citation);
      setCitationCount(prev => prev + 1);
      
      // Deduct from paid citations if user has exceeded free limit
      if (citationCount >= 2) {
        setPaidCitations(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error('Citation generation failed:', err);
    }
  };

  const handleSaveCitation = (citation: Citation) => {
    if (!currentProject) return;

    const updatedProject = {
      ...currentProject,
      citations: [...currentProject.citations, citation],
      updatedAt: new Date(),
    };

    const updatedProjects = projects.map(p => 
      p.projectId === currentProject.projectId ? updatedProject : p
    );

    setProjects(updatedProjects);
    setCurrentProject(updatedProject);
    setCurrentCitation(null);
    setActiveTab('projects');
  };

  const handleCreateProject = (name: string) => {
    const newProject: Project = {
      projectId: `proj_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: 'anonymous',
      projectName: name,
      citations: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setProjects(prev => [...prev, newProject]);
    setCurrentProject(newProject);
  };

  const handleSelectProject = (project: Project) => {
    setCurrentProject(project);
  };

  const handleDeleteProject = (projectId: string) => {
    const updatedProjects = projects.filter(p => p.projectId !== projectId);
    setProjects(updatedProjects);
    
    if (currentProject?.projectId === projectId) {
      setCurrentProject(updatedProjects[0] || null);
    }
  };

  const handleDeleteCitation = (projectId: string, citationId: string) => {
    const updatedProjects = projects.map(project => {
      if (project.projectId === projectId) {
        return {
          ...project,
          citations: project.citations.filter(c => c.citationId !== citationId),
          updatedAt: new Date(),
        };
      }
      return project;
    });

    setProjects(updatedProjects);
    if (currentProject?.projectId === projectId) {
      setCurrentProject(updatedProjects.find(p => p.projectId === projectId) || null);
    }
  };

  const handleExportBibliography = (project: Project) => {
    const content = project.citations
      .map(citation => citation.formattedCitation)
      .join('\n\n');
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.projectName} - Bibliography.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePaymentSuccess = () => {
    // Add 10 citations for pack purchase, 1 for single purchase
    const isPackPurchase = true; // This would be determined by the payment option
    setPaidCitations(prev => prev + (isPackPurchase ? 10 : 1));
  };

  const tabs = [
    { id: 'generate' as const, label: 'Generate Citation', icon: BookOpen },
    { id: 'projects' as const, label: 'My Projects', icon: FileText },
  ];

  return (
    <AppShell citationCount={citationCount}>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Generate AI-Powered Citations in Seconds
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Create accurate APA, MLA, and Chicago style citations with AI assistance. 
            Save time and ensure academic integrity for your research.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-text-secondary">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Free: {Math.max(0, 2 - citationCount)} citations remaining</span>
            </div>
            {paidCitations > 0 && (
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Paid: {paidCitations} citations available</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-surface text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'generate' && (
          <div className="space-y-6">
            <CitationForm 
              onSubmit={handleCitationGeneration}
              isGenerating={isGenerating}
            />
            
            {error && (
              <div className="card bg-red-50 border border-red-200">
                <p className="text-red-700">Error: {error}</p>
              </div>
            )}
            
            {currentCitation && (
              <CitationDisplay
                citation={currentCitation}
                onSave={handleSaveCitation}
                showSaveButton={true}
              />
            )}
          </div>
        )}

        {activeTab === 'projects' && (
          <ProjectManager
            projects={projects}
            currentProject={currentProject}
            onCreateProject={handleCreateProject}
            onSelectProject={handleSelectProject}
            onDeleteProject={handleDeleteProject}
            onDeleteCitation={handleDeleteCitation}
            onExportBibliography={handleExportBibliography}
          />
        )}
      </div>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </AppShell>
  );
}

export default App;