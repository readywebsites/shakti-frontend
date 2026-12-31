/**
 * Single source of truth for deterministic project URL slugs.
 * Uses the backend API `slug` when supplied, otherwise derives a clean kebab-case slug
 * from the verified project name so zero duplicate project content is required.
 */
export function getProjectSlug(project) {
  if (!project) return '';
  if (project.slug && String(project.slug).trim()) {
    return String(project.slug).trim().toLowerCase();
  }
  return String(project.name || project.id || '')
    .toLowerCase()
    .replace(/[()]/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function findProjectBySlug(projects = [], slug = '') {
  const target = String(slug || '').trim().toLowerCase();
  if (!target) return null;
  return (
    projects.find((p) => getProjectSlug(p) === target) ||
    projects.find((p) => String(p.id) === target) ||
    null
  );
}

export function formatProjectStatus(project) {
  if (!project) return '';
  if (
    project.year &&
    String(project.year).toLowerCase() !== String(project.status || '').toLowerCase()
  ) {
    return `${project.status} · ${project.year}`;
  }
  return project.status || '';
}
