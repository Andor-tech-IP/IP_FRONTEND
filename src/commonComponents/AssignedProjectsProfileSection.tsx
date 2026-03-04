import { ExternalLink, FolderGit2 } from 'lucide-react';
import { projects } from '../static_data/project_data';
import { getStatusColorProjectSection } from '../lib/constants/color';
import { getLinkIconProjectSection } from '../lib/constants/icon';

export function AssignedProjectsProfileSection () {
  return (
    <div className="bg-card rounded-xl shadow-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-foreground" />
          <h2 className='text-foreground'>Assigned Projects</h2>
        </div>
        <span className="text-sm text-muted-foreground">{projects.length} projects</span>
      </div>

      <div className="space-y-6">
        {projects.map((project,ind) => (
          <div
            key={ind}
            className="p-5 rounded-xl border border-border
             hover:border-muted-foreground/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-foreground mb-1">{project.name}</h3>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs ml-4 ${getStatusColorProjectSection(
                  project.status
                )}`}
              >
                {project.status}
              </span>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <span>
                Start: {new Date(project.startDate).toLocaleDateString()}
              </span>
              {project.endDate && (
                <span>
                  End: {new Date(project.endDate).toLocaleDateString()}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-indigo-50 dark:bg-indigo-100/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {project.links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-accent-foreground text-sm gap-2 px-3 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  {getLinkIconProjectSection(link.type)}
                  <span className='text-accent-foreground'>{link.label}</span>
                  <ExternalLink className="w-3 h-3 text-accent-foreground" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
