import type { AssessmentCard } from './types';

export const buildInitialDashboard = (): AssessmentCard[] => [
  { id: 'sjt', title: 'Situational Judgement Test', tag: 'Recommended · 18 min', status: 'Ready to start' },
  { id: 'verbal', title: 'Verbal Reasoning', tag: 'Recommended · 19 min', status: 'Ready to start' },
  { id: 'numerical', title: 'Numerical Reasoning', tag: 'Recommended · 25 min', status: 'Ready to start' },
  { id: 'abstract', title: 'Abstract Reasoning', tag: 'Recommended · 18 min', status: 'Ready to start' },
  { id: 'report', title: 'Full Report', tag: 'Unlocks after all four tests', status: 'Ready to start', locked: true },
];
