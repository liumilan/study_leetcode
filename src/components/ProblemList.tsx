import React, { useState, useMemo } from 'react';
import { Problem, Difficulty, ProgressStatus } from '../types';
import ProblemCard from './ProblemCard';

interface ProblemListProps {
  problems: Problem[];
  onSelect: (problem: Problem) => void;
  onStatusChange: (id: number, status: ProgressStatus) => void;
}

const ProblemList: React.FC<ProblemListProps> = ({
  problems,
  onSelect,
  onStatusChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All');
  const [progressFilter, setProgressFilter] = useState<ProgressStatus | 'All'>('All');

  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
      const matchesSearch =
        searchQuery === '' ||
        problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.id.toString().includes(searchQuery);

      const matchesDifficulty =
        difficultyFilter === 'All' || problem.difficulty === difficultyFilter;

      const matchesProgress =
        progressFilter === 'All' || problem.progress === progressFilter;

      return matchesSearch && matchesDifficulty && matchesProgress;
    });
  }, [problems, searchQuery, difficultyFilter, progressFilter]);

  return (
    <div className="space-y-4">
      {/* 搜索和筛选区域 */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="搜索题目编号或名称..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'All')}
          >
            <option value="All">所有难度</option>
            <option value="Easy">简单</option>
            <option value="Medium">中等</option>
            <option value="Hard">困难</option>
          </select>
          
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={progressFilter}
            onChange={(e) => setProgressFilter(e.target.value as ProgressStatus | 'All')}
          >
            <option value="All">所有进度</option>
            <option value="Not Started">未开始</option>
            <option value="Attempted">尝试中</option>
            <option value="Solved">已解决</option>
          </select>
        </div>
        
        <div className="mt-2 text-sm text-gray-500">
          共 {filteredProblems.length} 道题目
        </div>
      </div>

      {/* 题目列表 */}
      {filteredProblems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProblems.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              onSelect={onSelect}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
          没有找到匹配的题目
        </div>
      )}
    </div>
  );
};

export default ProblemList;
