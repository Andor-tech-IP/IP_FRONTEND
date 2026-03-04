import type { SkillType } from "../../../../../types/Skill";


export function SkillsList({ skills }: { skills: SkillType[] }) {
  console.log(skills)
  return (
    <div className="bg-card w-full border border-border rounded-md mt-2 text-accent-foreground p-4">
      {skills?.length > 0 && skills.map((skill, index) => (
        <div key={index} className="mb-2">
          {/* Skill details */}
          <div className="flex w-full justify-between items-center">
            <span>
              {skill.name}
            </span>
            <div className="flex gap-2">
              <span>{skill.percentage}%</span>
              <span>{skill.level}</span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="w-full rounded-full bg-destructive-foreground h-2 my-2">
            <div
              className="h-full rounded-full bg-blue-600 dark:bg-green-400 transition-all"
              style={{ width: `${skill.percentage}%` }}
            />
          </div>


        </div>
      ))}
    </div>
  );
}