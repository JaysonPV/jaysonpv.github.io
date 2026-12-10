import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findSkillUsages, type SkillSources } from '../src/domain/skillUsages.ts';
import type { Experience, Project } from '../src/data/types.ts';

function makeProject(title: string, tags: readonly string[]): Project {
  return { title, tags, context: '', period: '', team: null, summary: '', code: null, screenshot: null, isFeatured: false, architecture: null, infrastructure: null, journey: null };
}

function makeExperience(company: string, tags: readonly string[]): Experience {
  return { company, tags, location: '', period: '', role: '', companyContext: null, highlights: [] };
}

function makeSources(overrides: Partial<SkillSources>): SkillSources {
  return {
    skillGroups: [{ name: 'Langages', items: ['PHP', 'Go', 'AWS'] }],
    skillsWithoutProject: [],
    experiences: [],
    projects: [],
    ...overrides,
  };
}

test('a skill tagged on nothing has no usage', () => {
  const usages = findSkillUsages(makeSources({}));

  assert.deepEqual(usages.get('Go'), []);
});

test('a skill lists every experience and project tagged with it, experiences first', () => {
  const usages = findSkillUsages(
    makeSources({
      experiences: [makeExperience('Radioking', ['PHP'])],
      projects: [makeProject('Site d’aéroport', ['PHP', 'Laravel'])],
    }),
  );

  assert.deepEqual(usages.get('PHP'), [
    { title: 'Radioking', kind: 'experience' },
    { title: 'Site d’aéroport', kind: 'project' },
  ]);
});

test('a tag that is not a skill name links to nothing', () => {
  const usages = findSkillUsages(makeSources({ projects: [makeProject('Vélo', ['php'])] }));

  assert.deepEqual(usages.get('PHP'), []);
});

test('a skill listed twice across groups is computed once', () => {
  const usages = findSkillUsages(
    makeSources({
      skillGroups: [
        { name: 'Langages', items: ['SQL'] },
        { name: 'Bases de données', items: ['SQL'] },
      ],
      projects: [makeProject('E-commerce', ['SQL'])],
    }),
  );

  assert.equal(usages.size, 1);
  assert.equal(usages.get('SQL')?.length, 1);
});

test('fails when a skill "without project" is actually tagged on a project', () => {
  const sources = makeSources({
    skillsWithoutProject: ['AWS'],
    projects: [makeProject('Énigme', ['AWS'])],
  });

  assert.throws(() => findSkillUsages(sources), /"AWS", but it is tagged on: Énigme/);
});

test('fails when a skill "without project" belongs to no skill group', () => {
  const sources = makeSources({ skillsWithoutProject: ['Rust'] });

  assert.throws(() => findSkillUsages(sources), /"Rust", which is in no skill group/);
});
