import { useState } from "react";
import type { SkillCategory, SkillType } from "../../../../../types/Skill";

interface AddSkillModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: SkillCategory | null;
  onAdd: (skill: SkillType) => void;
}

export function AddSkillModal({
  isOpen,
  onClose,
  activeCategory,
  onAdd
}: AddSkillModalProps) {
  const [skill, setSkill] = useState("");

  if (!isOpen) return null;

  const handleAdd = () => {
    if (!skill.trim() || !activeCategory) return;

    const skillData: SkillType = {
      name: skill.trim(),
      percentage: 10,
      level: "beginner",
      category: activeCategory,
    };

    onAdd(skillData);
    setSkill("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm dark:text-accent-background">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-accent-foreground p-6 shadow-xl">

        {/* Header */}
        <h2 className="text-xl font-semibold">
          Add Skill
        </h2>

        {/* Category badge */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-sm">Category</span>
          <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            {activeCategory}
          </span>
        </div>

        {/* Skill input */}
        <div className="mt-5">
          <label className="mb-1 block text-sm font-medium">
            Skill name
          </label>
          <input
            type="text"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="e.g. React, SQL"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-md border hover:bg-gray-400 hover:text-white cursor-pointer"
          >
            Cancel
          </button>


          <button
            onClick={handleAdd}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            disabled={!skill.trim()}
          >
            Add Skill
          </button>
        </div>
      </div>
    </div>
  )
};