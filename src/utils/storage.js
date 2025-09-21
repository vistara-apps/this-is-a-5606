const PROJECTS_KEY = 'citewise_projects';

export function loadProjects() {
  try {
    const stored = localStorage.getItem(PROJECTS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading projects:', error);
    return [];
  }
}

export function saveProjects(projects) {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  } catch (error) {
    console.error('Error saving projects:', error);
  }
}

export function clearProjects() {
  try {
    localStorage.removeItem(PROJECTS_KEY);
  } catch (error) {
    console.error('Error clearing projects:', error);
  }
}