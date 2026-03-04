import { useState } from "react";
import { AddSkillModal } from "./AddSkillModal";
import { Layers, Wrench } from 'lucide-react';
import { SkillsList } from './SkillsList';
import type { SkillType, SkillCategory } from '../../../../../types/Skill';

export function SkillsAndExpertise() {
  const [skills, setSkills] = useState<SkillType[]>([]);
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<SkillCategory | null>(null);

  const handleAddSkill = (
  skill: SkillType
) => {
  setSkills(prev => [
    ...prev,
    {
      ...skill,
    }
  ]);

  setOpen(false);
  setActiveCategory(null);
};


  const technologies = skills.filter(s => s.category === 'technology');
  const tools = skills.filter(s => s.category === 'tool');

  return (
    <div className="bg-card rounded-xl shadow-(--shadow-sm) border border-border p-6">
      <h2 className="text-lg font-semibold text-accent-foreground">Skills</h2>

      <div className="space-y-6 mt-6">

        {/* Technologies */}
        <div>
          <div className="flex items-center justify-between text-accent-foreground">
            <h4 className="text-md font-medium flex items-center gap-2">
              <Layers className="text-blue-600 dark:text-green-400"/>
              <span>Technologies</span>
            </h4>
            <button
              onClick={() => {
                setActiveCategory('technology');
                setOpen(true);
              }}
              className="rounded-lg px-3 py-1.5 text-sm text-secondary-foreground hover:bg-primary-foreground hover:text-primary cursor-pointer"
            >
              + Add Skill
            </button>
          </div>

          {technologies.length > 0 ? (
            <SkillsList skills={technologies} />
          ) : (
            <p className="text-sm text-muted-foreground mt-2">
              No technologies added
            </p>
          )}
        </div>

        {/* Tools */}
        <div>
          <div className="flex items-center justify-between text-accent-foreground">
            <h4 className="text-md font-medium flex items-center gap-2">
              <Wrench className="text-blue-600 dark:text-green-400"/>
              <span>Tools & Others</span>
            </h4>
            <button
              onClick={() => {
                setActiveCategory('tool');
                setOpen(true);
              }}
              className="rounded-lg px-3 py-1.5 text-sm text-secondary-foreground hover:bg-primary-foreground hover:text-primary cursor-pointer"
            >
              + Add Skill
            </button>
          </div>

          {tools.length > 0 ? (
            <SkillsList skills={tools} />
          ) : (
            <p className="text-sm text-muted-foreground mt-2">
              No tools added
            </p>
          )}
        </div>

      </div>

      <AddSkillModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setActiveCategory(null);
        }}
        activeCategory={activeCategory}
        onAdd={handleAddSkill}
      />
     
    </div>
  );
}
