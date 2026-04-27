import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import { Problem, Difficulty, ProgressStatus } from '../types';

interface StatsPanelProps {
  problems: Problem[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const StatsPanel: React.FC<StatsPanelProps> = ({ problems }) => {
  // 按进度统计
  const progressStats = {
    total: problems.length,
    solved: problems.filter((p) => p.progress === 'Solved').length,
    attempted: problems.filter((p) => p.progress === 'Attempted').length,
    notStarted: problems.filter((p) => p.progress === 'Not Started').length,
  };

  // 按难度统计
  const difficultyStats = {
    Easy: {
      total: problems.filter((p) => p.difficulty === 'Easy').length,
      solved: problems.filter(
        (p) => p.difficulty === 'Easy' && p.progress === 'Solved'
      ).length,
      attempted: problems.filter(
        (p) => p.difficulty === 'Easy' && p.progress === 'Attempted'
      ).length,
    },
    Medium: {
      total: problems.filter((p) => p.difficulty === 'Medium').length,
      solved: problems.filter(
        (p) => p.difficulty === 'Medium' && p.progress === 'Solved'
      ).length,
      attempted: problems.filter(
        (p) => p.difficulty === 'Medium' && p.progress === 'Attempted'
      ).length,
    },
    Hard: {
      total: problems.filter((p) => p.difficulty === 'Hard').length,
      solved: problems.filter(
        (p) => p.difficulty === 'Hard' && p.progress === 'Solved'
      ).length,
      attempted: problems.filter(
        (p) => p.difficulty === 'Hard' && p.progress === 'Attempted'
      ).length,
    },
  };

  // 饼图数据
  const pieData = [
    { name: '已解决', value: progressStats.solved },
    { name: '尝试中', value: progressStats.attempted },
    { name: '未开始', value: progressStats.notStarted },
  ].filter((item) => item.value > 0);

  // 柱状图数据
  const barData = [
    {
      name: '简单',
      已解决: difficultyStats.Easy.solved,
      尝试中: difficultyStats.Easy.attempted,
      未开始:
        difficultyStats.Easy.total -
        difficultyStats.Easy.solved -
        difficultyStats.Easy.attempted,
    },
    {
      name: '中等',
      已解决: difficultyStats.Medium.solved,
      尝试中: difficultyStats.Medium.attempted,
      未开始:
        difficultyStats.Medium.total -
        difficultyStats.Medium.solved -
        difficultyStats.Medium.attempted,
    },
    {
      name: '困难',
      已解决: difficultyStats.Hard.solved,
      尝试中: difficultyStats.Hard.attempted,
      未开始:
        difficultyStats.Hard.total -
        difficultyStats.Hard.solved -
        difficultyStats.Hard.attempted,
    },
  ];

  // 计算完成率
  const completionRate = progressStats.total > 0 
    ? Math.round((progressStats.solved / progressStats.total) * 100) 
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">统计面板</h2>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-600">
            {progressStats.total}
          </div>
          <div className="text-sm text-blue-800">总题目数</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">
            {progressStats.solved}
          </div>
          <div className="text-sm text-green-800">已解决</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-yellow-600">
            {progressStats.attempted}
          </div>
          <div className="text-sm text-yellow-800">尝试中</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-purple-600">
            {completionRate}%
          </div>
          <div className="text-sm text-purple-800">完成率</div>
        </div>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 饼图 */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">进度分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 柱状图 */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">难度分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={barData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="已解决" stackId="a" fill="#4ade80" />
              <Bar dataKey="尝试中" stackId="a" fill="#fbbf24" />
              <Bar dataKey="未开始" stackId="a" fill="#9ca3af" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 详细统计表格 */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">详细统计</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  难度
                </th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  总数
                </th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  已解决
                </th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  尝试中
                </th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  未开始
                </th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  完成率
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((difficulty) => {
                const stats = difficultyStats[difficulty];
                const completion =
                  stats.total > 0
                    ? Math.round((stats.solved / stats.total) * 100)
                    : 0;
                return (
                  <tr key={difficulty}>
                    <td className="px-4 py-2 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          difficulty === 'Easy'
                            ? 'bg-green-100 text-green-800'
                            : difficulty === 'Medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {difficulty === 'Easy'
                          ? '简单'
                          : difficulty === 'Medium'
                          ? '中等'
                          : '困难'}
                      </span>
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-center text-sm text-gray-900">
                      {stats.total}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-center text-sm text-green-600 font-medium">
                      {stats.solved}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-center text-sm text-yellow-600 font-medium">
                      {stats.attempted}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-center text-sm text-gray-500">
                      {stats.total - stats.solved - stats.attempted}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${completion}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{completion}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
