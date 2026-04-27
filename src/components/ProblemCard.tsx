import React from 'react';
import { Problem, ProgressStatus, Difficulty } from '../types';

interface ProblemCardProps {
  problem: Problem;
  onSelect: (problem: Problem) => void;
  onStatusChange: (id: number, status: ProgressStatus) => void;
}

const difficultyColors: Record<Difficulty, string> = {
  Easy: 'bg-green-100 text-green-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  Hard: 'bg-red-100 text-red-800',
};

const statusColors: Record<ProgressStatus, string> = {
  'Not Started': 'bg-gray-100 text-gray-800',
  'Attempted': 'bg-blue-100 text-blue-800',
  'Solved': 'bg-green-100 text-green-800',
};

const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  onSelect,
  onStatusChange,
}) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onSelect(problem)}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800">
          {problem.id}. {problem.title}
        </h3>
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[problem.difficulty]}`}
        >
          {problem.difficulty}
        </span>
      </div>
      
      <div className="flex flex-wrap gap-1 mb-3">
        {problem.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
      
      <div className="flex justify-between items-center">
        <select
          className={`px-3 py-1 rounded text-sm border ${statusColors[problem.progress]} cursor-pointer`}
          value={problem.progress}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) =>
            onStatusChange(problem.id, e.target.value as ProgressStatus)
          }
        >
          <option value="Not Started">未开始</option>
          <option value="Attempted">尝试中</option>
          <option value="Solved">已解决</option>
        </select>
        
        {problem.note && (
          <span className="text-xs text-gray-500 flex items-center">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            有笔记
          </span>
        )}
      </div>
    </div>
  );
};

export default ProblemCard;
