import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import CitationGenerator from './components/CitationGenerator';
import ProjectManager from './components/ProjectManager';
import { loadProjects, saveProjects } from './utils/storage';

function App() {
  const [activeTab, setActiveTab] = useState('generate');
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    const savedProjects = loadProjects();
    setProjects(savedProjects);
    if (savedProjects.length > 0) {
      setCurrentProject(savedProjects[0]);
    }
  }, []);

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  const addCitationToProject = (citation) => {
    if (!currentProject) {
      // Create default project if none exists
      const newProject = {
        projectId: Date.now().toString(),
        projectName: 'My Citations',
        citations: [citation],
        createdAt: new Date().toISOString()
      };
      setProjects([newProject, ...projects]);
      setCurrentProject(newProject);
    } else {
      const updatedProjects = projects.map(project => 
        project.projectId === currentProject.projectId 
          ? { ...project, citations: [...project.citations, citation] }
          : project
      );
      setProjects(updatedProjects);
      setCurrentProject(updatedProjects.find(p => p.projectId === currentProject.projectId));
    }
  };

  const createProject = (projectName) => {
    const newProject = {
      projectId: Date.now().toString(),
      projectName,
      citations: [],
      createdAt: new Date().toISOString()
    };
    setProjects([newProject, ...projects]);
    setCurrentProject(newProject);
  };

  const deleteProject = (projectId) => {
    const updatedProjects = projects.filter(p => p.projectId !== projectId);
    setProjects(updatedProjects);
    if (currentProject?.projectId === projectId) {
      setCurrentProject(updatedProjects[0] || null);
    }
  };

  const deleteCitation = (citationId) => {
    if (!currentProject) return;
    
    const updatedProjects = projects.map(project => 
      project.projectId === currentProject.projectId 
        ? { ...project, citations: project.citations.filter(c => c.citationId !== citationId) }
        : project
    );
    setProjects(updatedProjects);
    setCurrentProject(updatedProjects.find(p => p.projectId === currentProject.projectId));
  };

  return (
    <AppShell 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      projectCount={projects.length}
      currentProject={currentProject}
    >
      {activeTab === 'generate' && (
        <CitationGenerator 
          onCitationGenerated={addCitationToProject}
          currentProject={currentProject}
        />
      )}
      {activeTab === 'projects' && (
        <ProjectManager 
          projects={projects}
          currentProject={currentProject}
          setCurrentProject={setCurrentProject}
          onCreateProject={createProject}
          onDeleteProject={deleteProject}
          onDeleteCitation={deleteCitation}
        />
      )}
    </AppShell>
  );
}

export default App;