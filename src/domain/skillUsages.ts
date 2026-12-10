import type { Experience, Project, SkillGroup } from '../data/types';

export type UsageKind = 'experience' | 'project';

export interface SkillUsage {
  readonly title: string;
  readonly kind: UsageKind;
}

export interface SkillSources {
  readonly skillGroups: readonly SkillGroup[];
  readonly skillsWithoutProject: readonly string[];
  readonly experiences: readonly Experience[];
  readonly projects: readonly Project[];
}

// A skill is "used" by an experience or project when one of its tags is exactly the skill's name.
export function findSkillUsages(sources: SkillSources): ReadonlyMap<string, readonly SkillUsage[]> {
  const taggedWorks = [
    ...sources.experiences.map((experience) => ({ title: experience.company, kind: 'experience' as const, tags: experience.tags })),
    ...sources.projects.map((project) => ({ title: project.title, kind: 'project' as const, tags: project.tags })),
  ];

  const allSkills = new Set(sources.skillGroups.flatMap((group) => group.items));

  const usagesBySkill = new Map<string, readonly SkillUsage[]>();
  for (const skill of allSkills) {
    const usages = taggedWorks
      .filter((work) => work.tags.includes(skill))
      .map(({ title, kind }) => ({ title, kind }));
    usagesBySkill.set(skill, usages);
  }

  assertSkillsWithoutProjectAreConsistent(sources.skillsWithoutProject, usagesBySkill);
  return usagesBySkill;
}

function assertSkillsWithoutProjectAreConsistent(
  skillsWithoutProject: readonly string[],
  usagesBySkill: ReadonlyMap<string, readonly SkillUsage[]>,
): void {
  for (const skill of skillsWithoutProject) {
    const usages = usagesBySkill.get(skill);
    if (usages === undefined) {
      throw new Error(`skillsWithoutProject lists "${skill}", which is in no skill group.`);
    }
    if (usages.length > 0) {
      const titles = usages.map((usage) => usage.title).join(', ');
      throw new Error(`skillsWithoutProject lists "${skill}", but it is tagged on: ${titles}.`);
    }
  }
}
