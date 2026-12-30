import { lazy } from 'react';
import { matchPath } from 'react-router-dom';

const loadWork = () => import('../pages/Work');
const loadProject = () => import('../pages/Project');
const loadExperience = () => import('../pages/Experience');
const loadContacts = () => import('../pages/Contacts');

export const Work = lazy(loadWork);
export const Project = lazy(loadProject);
export const Experience = lazy(loadExperience);
export const Contacts = lazy(loadContacts);

const pageLoaders = [
  { path: '/work', load: loadWork },
  { path: '/work/:slug', load: loadProject },
  { path: '/experience', load: loadExperience },
  { path: '/contacts', load: loadContacts },
];

export function preloadPage(path: string): void {
  const page = pageLoaders.find((entry) => matchPath(entry.path, path));

  // Speculative loading must not interrupt the current page.
  if (page) void page.load().catch(() => {});
}
