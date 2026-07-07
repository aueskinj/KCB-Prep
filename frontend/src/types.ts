export type TestStatus = 'Ready to start' | 'In progress' | 'Completed';
export type PracticeMode = 'simulation' | 'practice';

export type AssessmentCard = {
  id: 'sjt' | 'verbal' | 'numerical' | 'abstract' | 'report';
  title: string;
  tag: string;
  status: TestStatus;
  locked?: boolean;
};
