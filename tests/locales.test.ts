import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fr } from '../src/data/fr.ts';
import { en } from '../src/data/en.ts';
import { findSkillUsages } from '../src/domain/skillUsages.ts';
import type { Project, SiteContent } from '../src/data/types.ts';

// The English page is a translation: facts that do not depend on the language must stay identical.

test('both languages list the same contact details', () => {
  const { email, phone, githubUrl, linkedinUrl, cvPath } = fr.profile;
  assert.deepEqual(
    { email: en.profile.email, phone: en.profile.phone, githubUrl: en.profile.githubUrl, linkedinUrl: en.profile.linkedinUrl, cvPath: en.profile.cvPath },
    { email, phone, githubUrl, linkedinUrl, cvPath },
  );
});

test('both languages list the same internships, in the same order and periods', () => {
  assert.deepEqual(
    en.experiences.map(({ company, period }) => ({ company, period })),
    fr.experiences.map(({ company, period }) => ({ company, period })),
  );
});

test('both languages list the same projects, with the same periods, code access and screenshots', () => {
  const comparableFields = ({ period, code, screenshot, isFeatured }: Project) => ({
    period,
    codeAccess: code === null ? null : code.kind === 'github' ? code.url : code.kind,
    screenshotFile: screenshot?.fileName ?? null,
    isFeatured,
  });
  assert.deepEqual(en.projects.map(comparableFields), fr.projects.map(comparableFields));
});

test('both languages describe the same project journeys, step for step', () => {
  const journeyShape = ({ journey }: Project) =>
    journey === null
      ? null
      : {
          stepScreenshots: journey.steps.map((step) => step.screenshot?.fileName ?? null),
          outcomes: journey.outcomes.length,
        };
  assert.deepEqual(en.projects.map(journeyShape), fr.projects.map(journeyShape));
});

test('both languages draw the same project infrastructures, node for node', () => {
  const infrastructureShape = ({ infrastructure }: Project) =>
    infrastructure === null
      ? null
      : {
          lanes: infrastructure.lanes.map((lane) => lane.steps.map((step) => step.node.isMine)),
          groups: infrastructure.groups.map((group) => group.nodes.map((node) => node.isMine)),
          notes: infrastructure.notes.length,
        };
  assert.deepEqual(en.projects.map(infrastructureShape), fr.projects.map(infrastructureShape));
});

test('both languages show the same key figures', () => {
  assert.deepEqual(
    en.keyFacts.map(({ value }) => value.replace(/\D/g, '')),
    fr.keyFacts.map(({ value }) => value.replace(/\D/g, '')),
  );
});

test('both languages have the same publication approval for the recommendation', () => {
  assert.equal(en.recommendation.isPublicationApproved, fr.recommendation.isPublicationApproved);
});

test('each language links every skill to the same number of places', () => {
  const countUsages = (content: SiteContent) =>
    [...findSkillUsages(content).values()].reduce((total, usages) => total + usages.length, 0);
  assert.equal(countUsages(en), countUsages(fr));
});
