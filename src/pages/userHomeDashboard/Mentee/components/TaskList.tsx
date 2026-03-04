import { Clock, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { tasks_data } from "../../../../static_data/tasklist_data";
import { getPriorityColorTaskSection } from "../../../../lib/constants/color";
import { getStatusIconTaskSection } from "../../../../lib/constants/icon";
import type { Task } from "../../../../types/task";

export default function TasksList() {
  const [activeTab, setActiveTab] = useState<
    "current" | "completed"
  >("current");

  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>(tasks_data)

  const markTaskDone = (name: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.title === name
          ? { ...task, status: "completed" }
          : task
      )
    );
    setActiveTask(null)
  }
  const currentTasks = tasks.filter(
    (t) => t.status !== "completed",
  );
  const completedTasks = tasks.filter(
    (t) => t.status === "completed",
  );
  const displayedTasks =
    activeTab === "current" ? currentTasks : completedTasks;

  return (
    <div className="bg-card rounded-xl shadow-(--shadow-sm) border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-foreground">Assigned Tasks</h2>
        <span className="text-sm text-muted-foreground">
          {tasks.length} total
        </span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-border">
        <button
          onClick={() => setActiveTab("current")}
          className={`px-4 py-2 text-sm transition-colors relative cursor-pointer ${activeTab === "current"
            ? "text-indigo-600 dark:text-indigo-200"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          Currently Assigned
          <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-indigo-100 dark:bg-indigo-300/30 text-indigo-700 dark:text-indigo-200">
            {currentTasks.length}
          </span>
          {activeTab === "current" && (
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

      {/* Tasks List */}
      <div className="space-y-4 overflow-y-auto max-h-[60vh] px-2">
        {displayedTasks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              {activeTab === "current"
                ? "No tasks currently assigned"
                : "No completed tasks yet"}
            </p>
          </div>
        ) : (
          displayedTasks.map((task, ind) => (
            <div
              key={ind}
              className={`p-4 rounded-xl border ${task.status === "completed"
                ? "bg-muted border-border"
                : "bg-card border-border hover:border-muted-foreground/30 transition-colors"
                }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  <span
                    onClick={() => { if (task.status !== 'completed') setActiveTask(task.title) }}
                    className="cursor-pointer transition-colors">
                    {activeTask === task.title ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : getStatusIconTaskSection(task.status)}
                  </span>

                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3
                        className={
                          task.status === "completed"
                            ? "text-muted-foreground"
                            : "text-foreground"
                        }
                      >
                        {task.title}
                      </h3>
                      <p className="text-muted-foreground mt-1">
                        {task.description}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs ${getPriorityColorTaskSection(
                        task.priority,
                      )}`}
                    >
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>
                      Due:{" "}
                      {new Date(
                        task.dueDate,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              <div className="w-full right-0">
                {task.title === activeTask &&
                  <div className="mt-3 ">
                    <button
                      type="button"
                      className="px-4 py-2 text-sm rounded-md border text-accent-foreground hover:bg-gray-400 hover:text-white cursor-pointer"
                      onClick={() => setActiveTask(null)}
                    >
                      Cancel
                    </button>
                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 ml-3 cursor-pointer" onClick={() => markTaskDone(task.title)}> Mark as done</button>
                  </div>
                }
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}