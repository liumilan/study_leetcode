import React, { useState, useEffect } from 'react';
import ProblemList from './components/ProblemList';
import NoteEditor from './components/NoteEditor';
import StatsPanel from './components/StatsPanel';
import AddProblemModal from './components/AddProblemModal';
import { Problem, ProgressStatus, Difficulty } from './types';
import { getProblems, updateProblem, addProblem } from './utils/storage';

type ViewMode = 'list' | 'stats';

function App() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    const loadedProblems = getProblems();
    setProblems(loadedProblems);
  }, []);

  const handleSelectProblem = (problem: Problem) => {
    setSelectedProblem(problem);
  };

  const handleCloseEditor = () => {
    setSelectedProblem(null);
  };

  const handleStatusChange = (id: number, status: ProgressStatus) => {
    const updatedProblems = updateProblem(id, { progress: status });
    setProblems(updatedProblems);
  };

  const handleSaveNote = (id: number, note: string) => {
    const updatedProblems = updateProblem(id, { note });
    setProblems(updatedProblems);
    // 更新选中的题目
    const updatedProblem = updatedProblems.find((p) => p.id === id);
    if (updatedProblem) {
      setSelectedProblem(updatedProblem);
    }
  };

  const handleAddProblem = (problem: {
    id: number;
    title: string;
    titleSlug: string;
    difficulty: Difficulty;
    tags: string[];
  }) => {
    const updatedProblems = addProblem(problem);
    setProblems(updatedProblems);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 头部导航 */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <svg
                className="w-8 h-8 mr-2 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
              LeetCode 刷题管理
            </h1>
            <nav className="flex space-x-2">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                题目列表
              </button>
              <button
                onClick={() => setViewMode('stats')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'stats'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                统计面板
              </button>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
              >
                <svg
                  className="w-5 h-5 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                添加题目
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {viewMode === 'list' ? (
          <ProblemList
            problems={problems}
            onSelect={handleSelectProblem}
            onStatusChange={handleStatusChange}
          />
        ) : (
          <StatsPanel problems={problems} />
        )}
      </main>

      {/* 笔记编辑器 */}
      <NoteEditor
        problem={selectedProblem}
        onSave={handleSaveNote}
        onClose={handleCloseEditor}
      />

      {/* 添加题目模态框 */}
      <AddProblemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProblem}
        existingIds={problems.map((p) => p.id)}
      />
    </div>
  );
}

export default App;
