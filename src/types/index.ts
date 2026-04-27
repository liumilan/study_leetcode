export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type ProgressStatus = 'Not Started' | 'Attempted' | 'Solved';

export interface Problem {
  id: number;
  title: string;
  titleSlug: string;
  difficulty: Difficulty;
  tags: string[];
  progress: ProgressStatus;
  note: string;
  lastUpdated: string;
}
