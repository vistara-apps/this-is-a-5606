import React, { useState } from 'react';
import { Plus, Trash2, Download, Copy, BookOpen, Calendar, Quote } from 'lucide-react';

const ProjectManager = ({ 
  projects, 
  currentProject, 
  setCurrentProject, 
  onCreateProject, 
  onDeleteProject, 
  onDeleteCitation 
}) => {
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [copiedCitation, setCopiedCitation] = useState(null);

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      onCreateProject(newProjectName.trim());
      setNewProjectName('');
      setShowNewProjectForm(false);
    }
  };

  const handleCopyCitation = async (citation) => {
    await navigator.clipboard.writeText(citation.formattedCitation);
    setCopiedCitation(citation.citationId);
    setTimeout(() => setCopiedCitation(null), 2000);
  };

  const handleExportProject = (project) => {
    const content = project.citations
      .map(citation => citation.formattedCitation)
      .join('\n\n');
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.projectName}-bibliography.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-text-primary">My Projects</h2>
          <p className="text-base sm:text-lg text-text-secondary mt-2">
            Organize and manage your citations by project
          </p>
        </div>
        <button
          onClick={() => setShowNewProjectForm(true)}
          className="btn btn-primary flex items-center space-x-2 w-full sm:w-auto justify-center"
        >
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* New Project Form */}
      {showNewProjectForm && (
        <div className="card">
          <form onSubmit={handleCreateProject} className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">Create New Project</h3>
            <div className="input-group">
              <label className="block text-sm font-medium text-text-primary">Project Name</label>
              <input
                type="text"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                className="input"
                placeholder="Enter project name"
                autoFocus
              />
            </div>
            <div className="flex space-x-3">
              <button type="submit" className="btn btn-primary">Create Project</button>
              <button 
                type="button" 
                onClick={() => {
                  setShowNewProjectForm(false);
                  setNewProjectName('');
                }}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-text-primary mb-2">No projects yet</h3>
          <p className="text-text-secondary mb-6">Create your first project to start organizing citations</p>
          <button
            onClick={() => setShowNewProjectForm(true)}
            className="btn btn-primary"
          >
            Create First Project
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Projects List */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">Projects ({projects.length})</h3>
            {projects.map(project => (
              <div
                key={project.projectId}
                className={`card cursor-pointer transition-all hover:shadow-lg border-2 ${
                  currentProject?.projectId === project.projectId 
                    ? 'border-primary bg-blue-50' 
                    : 'border-transparent'
                }`}
                onClick={() => setCurrentProject(project)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-medium text-text-primary truncate">
                      {project.projectName}
                    </h4>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary mt-1">
                      <span className="flex items-center space-x-1">
                        <Quote className="h-3 w-3" />
                        <span>{project.citations.length} citations</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(project.createdAt)}</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleExportProject(project);
                      }}
                      className="p-1 text-text-secondary hover:text-primary transition-colors"
                      title="Export bibliography"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteProject(project.projectId);
                      }}
                      className="p-1 text-text-secondary hover:text-red-600 transition-colors"
                      title="Delete project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Current Project Citations */}
          <div className="space-y-4">
            {currentProject ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-text-primary">
                    {currentProject.projectName} Citations
                  </h3>
                  {currentProject.citations.length > 0 && (
                    <button
                      onClick={() => handleExportProject(currentProject)}
                      className="btn btn-secondary text-sm"
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Export
                    </button>
                  )}
                </div>

                {currentProject.citations.length === 0 ? (
                  <div className="card text-center py-8">
                    <Quote className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-text-secondary">No citations in this project yet</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {currentProject.citations.map(citation => (
                      <div key={citation.citationId} className="card">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="bg-primary text-white text-xs px-2 py-1 rounded">
                                  {citation.citedStyle}
                                </span>
                                <span className="text-xs text-text-secondary">
                                  {formatDate(citation.timestamp)}
                                </span>
                              </div>
                              <p className="text-sm text-text-primary leading-relaxed">
                                {citation.formattedCitation}
                              </p>
                            </div>
                            <div className="flex items-center space-x-1 ml-4">
                              <button
                                onClick={() => handleCopyCitation(citation)}
                                className="p-1 text-text-secondary hover:text-primary transition-colors"
                                title="Copy citation"
                              >
                                <Copy className="h-3 w-3" />
                              </button>
                              <button
                                onClick={() => onDeleteCitation(citation.citationId)}
                                className="p-1 text-text-secondary hover:text-red-600 transition-colors"
                                title="Delete citation"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                          
                          {copiedCitation === citation.citationId && (
                            <div className="text-xs text-accent font-medium">
                              ✓ Copied to clipboard
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="card text-center py-8">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-text-secondary">Select a project to view citations</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManager;