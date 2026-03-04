import { useState } from 'react';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { projects } from '../../../../static_data/project_data';
import { getLinkIconProjectSection } from '../../../../lib/constants/icon';
import { getStatusColorProjectSection } from '../../../../lib/constants/color';

export function AssignedProjectsDashboardSection() {
  const [activeTab, setActiveTab] = useState<
    "inprogress" | "completed"
  >("inprogress");

  const currentTasks = projects.filter(
    (t) => t.status !== "completed",
  );
  const completedTasks = projects.filter(
    (t) => t.status === "completed",
  );
  const displayedProjects =
    activeTab === "inprogress" ? currentTasks : completedTasks;

  return (
    <div className="bg-card rounded-xl shadow-(--shadow-sm) border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-foreground" />
          <h2 className='text-foreground'>Assigned Projects</h2>
        </div>
        <span className="text-sm text-muted-foreground">{projects.length} projects</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-border">
        <button
          onClick={() => setActiveTab("inprogress")}
          className={`px-4 py-2 text-sm transition-colors relative cursor-pointer ${activeTab === "inprogress"
            ? "text-indigo-600 dark:text-indigo-200"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          Currently Assigned
          <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-indigo-100 dark:bg-indigo-300/30 text-indigo-700 dark:text-indigo-200">
            {currentTasks.length}
          </span>
          {activeTab === "inprogress" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-200" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("completed")}
          className={`px-4 py-2 text-sm transition-colors relative cursor-pointer ${activeTab === "completed"
            ? "text-indigo-600 dark:text-indigo-200"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          Completed
          <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-green-100 dark:bg-green-200/30 text-green-700 dark:text-green-200">
            {completedTasks.length}
          </span>
          {activeTab === "completed" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-200" />
          )}
        </button>
      </div>

      {/* projects list */}
      <div className="space-y-4 overflow-y-auto max-h-[60vh] px-2">
        {displayedProjects.map((project, ind) => (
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

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
              <span>
                Start: {new Date(project.startDate).toLocaleDateString()}
              </span>
              {project.endDate && (
                <span>
                  End: {new Date(project.endDate).toLocaleDateString()}
                </span>
              )}
            </div>

            <div className="flex gap-2 justify-between items-center mb-2">

              <div className="w-full bg-destructive-foreground rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-blue-500 transition-all duration-500`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <span className="text-foreground">{project.progress}%</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech, ind) => (
                <span
                  key={ind}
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
                  className="flex items-center text-accent-foreground text-sm gap-2 px-3 py-2 border border-border rounded-lg hover:bg-accent transition-colors cursor-pointer"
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