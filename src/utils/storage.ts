import { Problem } from '../types';
import { initialProblems } from '../data/problems';

const STORAGE_KEY = 'leetcode-tracker-problems';

export const getProblems = (): Problem[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return initialProblems;
};

export const saveProblems = (problems: Problem[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(problems));
};

export const updateProblem = (
  id: number,
  updates: Partial<Problem>
): Problem[] => {
  const problems = getProblems();
  const updatedProblems = problems.map((problem) =>
    problem.id === id
      ? { ...problem, ...updates, lastUpdated: new Date().toISOString() }
      : problem
  );
  saveProblems(updatedProblems);
  return updatedProblems;
};

export const resetProblems = (): Problem[] => {
  saveProblems(initialProblems);
  return initialProblems;
};
