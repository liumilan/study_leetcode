import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Problem } from '../types';

interface NoteEditorProps {
  problem: Problem | null;
  onSave: (id: number, note: string) => void;
  onClose: () => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({
  problem,
  onSave,
  onClose,
}) => {
  const [note, setNote] = useState('');
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (problem) {
      setNote(problem.note);
      setSaveSuccess(false);
    }
  }, [problem]);

  const handleSave = () => {
    if (problem) {
      onSave(problem.id, note);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    }
  };

  if (!problem) {
    return null;
  }

  const leetcodeUrl = `https://leetcode.com/problems/${problem.titleSlug}/`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        {/* 头部 */}
        <div className="flex justify-between items-center p-4 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {problem.id}. {problem.title}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  problem.difficulty === 'Easy'
                    ? 'bg-green-100 text-green-800'
                    : problem.difficulty === 'Medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {problem.difficulty}
              </span>
              <a
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
              >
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
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                在 LeetCode 中打开
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {saveSuccess && (
              <div className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-lg">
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                保存成功
              </div>
            )}
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              保存
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* 编辑器/预览切换 */}
        <div className="flex border-b">
          <button
            onClick={() => setIsPreviewMode(false)}
            className={`px-6 py-2 font-medium ${
              !isPreviewMode
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            编辑
          </button>
          <button
            onClick={() => setIsPreviewMode(true)}
            className={`px-6 py-2 font-medium ${
              isPreviewMode
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            预览
          </button>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-auto">
          {!isPreviewMode ? (
            <textarea
              className="w-full h-full min-h-[400px] p-4 resize-none focus:outline-none font-mono text-sm"
              placeholder="在此写下你的解题笔记，支持 Markdown 格式...

## 示例

### 思路
这是一个典型的动态规划问题...

### 解法
\`\`\`javascript
function solution() {
  // 代码
}
\`\`\`

### 复杂度分析
- 时间复杂度：O(n)
- 空间复杂度：O(1)
"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          ) : (
            <div className="p-6 prose prose-sm max-w-none">
              {note ? (
                <ReactMarkdown>{note}</ReactMarkdown>
              ) : (
                <p className="text-gray-500">暂无笔记</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
