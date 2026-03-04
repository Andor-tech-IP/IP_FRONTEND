export type SkillCategory = 'technology' | 'tool';

export type LevelType = 'beginner' | 'intermediate' | 'advanced';

export interface SkillType {
  name: string;
  percentage: number;
  level: LevelType;
  category: SkillCategory;
}
