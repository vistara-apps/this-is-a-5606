import React, { useState } from 'react';
import { Plus, Folder, Download, Trash2, Edit2 } from 'lucide-react';
import { Project, Citation } from '../types';
import { CitationDisplay } from './CitationDisplay';

interface ProjectManagerProps {
  projects: Project[];
  currentProject: Project | null;
  onCreateProject: (name: string) => void;
  onSelectProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
  onDeleteCitation: (projectId: string, citationId: string) => void;
  onExportBibliography: (project: Project) => void;
}

export function ProjectManager({
  projects,
  currentProject,
  onCreateProject,
  onSelectProject,
  onDeleteProject,
  onDeleteCitation,
  onExportBibliography,
}: ProjectManagerProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      onCreateProject(newProjectName.trim());
      setNewProjectName('');
      setShowCreateForm(false);
    }
  };

  const handleExport = (project: Project) => {
    onExportBibliography(project);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text-primary">Bibliography Manager</h2>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>New Project</span>
          </button>
        </div>

        {showCreateForm && (
          <form onSubmit={handleCreateProject} className="mb-4 p-4 bg-gray-50 rounded-md">
            <div className="flex space-x-2">
              <input
                type="text"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Enter project name"
                className="input-field flex-1"
                autoFocus
              />
              <button type="submit" className="btn-primary">
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn-ghost"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2">
          {projects.length === 0 ? (
            <p className="text-text-secondary text-center py-8">
              No projects yet. Create your first project to start organizing citations.
            </p>
          ) : (
            projects.map((project) => (
              <div
                key={project.projectId}
                className={`flex items-center justify-between p-4 border rounded-md cursor-pointer transition-colors ${
                  currentProject?.projectId === project.projectId
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
                onClick={() => onSelectProject(project)}
              >
                <div className="flex items-center space-x-3">
                  <Folder className="h-5 w-5 text-primary" />
                  <div>
                    <h3 className="font-medium text-text-primary">{project.projectName}</h3>
                    <p className="text-sm text-text-secondary">
                      {project.citations.length} citation{project.citations.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExport(project);
                    }}
                    className="btn-ghost p-2"
                    title="Export bibliography"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Are you sure you want to delete this project?')) {
                        onDeleteProject(project.projectId);
                      }
                    }}
                    className="btn-ghost p-2 text-red-600 hover:bg-red-50"
                    title="Delete project"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {currentProject && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">
              {currentProject.projectName}
            </h3>
            <button
              onClick={() => handleExport(currentProject)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Export Bibliography</span>
            </button>
          </div>

          {currentProject.citations.length === 0 ? (
            <p className="text-text-secondary text-center py-8">
              No citations in this project yet. Generate citations and save them to this project.
            </p>
          ) : (
            <div className="space-y-4">
              {currentProject.citations.map((citation) => (
                <div key={citation.citationId} className="relative">
                  <CitationDisplay citation={citation} showSaveButton={false} />
                  <button
                    onClick={() => onDeleteCitation(currentProject.projectId, citation.citationId)}
                    className="absolute top-4 right-4 btn-ghost p-2 text-red-600 hover:bg-red-50"
                    title="Remove citation"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}