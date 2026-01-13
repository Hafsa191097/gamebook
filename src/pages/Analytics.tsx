import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, UserPlus, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { mockUserAnalytics } from '../utils/mockData';
import { UserAnalytics } from '../types';

const Analytics: React.FC = () => {
  const [analytics, setAnalytics] = useState<UserAnalytics | null>(null);

  useEffect(() => {
    // Simulate data loading
    setAnalytics(mockUserAnalytics);
  }, []);

  if (!analytics) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-dark-textMuted">Loading analytics...</p>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Users',
      value: analytics.totalUsers.toLocaleString(),
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Active Users',
      value: analytics.activeUsers.toLocaleString(),
      icon: Activity,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'New This Month',
      value: analytics.newUsersThisMonth.toLocaleString(),
      icon: UserPlus,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
    },
    {
      label: 'Growth Rate',
      value: `+${analytics.userGrowth}%`,
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
    },
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">User Analytics</h1>
          <p className="text-dark-textMuted text-lg">Monitor user growth and engagement</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div
              key={index}
              className="bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-purple-primary/50 transition-all duration-300 card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-dark-textMuted text-sm mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-xl`}>
                  <stat.icon className="w-6 h-6 text-white" style={{
                    filter: 'drop-shadow(0 0 8px currentColor)'
                  }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* User Activity Chart */}
          <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">User Activity Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.userActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D2D4A" />
                <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid #2D2D4A',
                    borderRadius: '12px',
                    color: '#E5E5E5',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="activeUsers"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  dot={{ fill: '#8B5CF6', r: 4 }}
                  name="Active Users"
                />
                <Line
                  type="monotone"
                  dataKey="newUsers"
                  stroke="#A78BFA"
                  strokeWidth={2}
                  dot={{ fill: '#A78BFA', r: 3 }}
                  name="New Users"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Top Users Chart */}
          <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Top Contributors</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.topUsers}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D2D4A" />
                <XAxis dataKey="name" stroke="#9CA3AF" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid #2D2D4A',
                    borderRadius: '12px',
                    color: '#E5E5E5',
                  }}
                />
                <Bar dataKey="booksUploaded" fill="#8B5CF6" radius={[8, 8, 0, 0]} name="Books Uploaded" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Users Table */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Top Users by Uploads</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left py-3 px-4 text-dark-textMuted font-semibold">Rank</th>
                  <th className="text-left py-3 px-4 text-dark-textMuted font-semibold">Name</th>
                  <th className="text-left py-3 px-4 text-dark-textMuted font-semibold">Email</th>
                  <th className="text-right py-3 px-4 text-dark-textMuted font-semibold">Books Uploaded</th>
                </tr>
              </thead>
              <tbody>
                {analytics.topUsers.map((user, index) => (
                  <tr
                    key={index}
                    className="border-b border-dark-border hover:bg-dark-cardHover transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                          index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                          index === 1 ? 'bg-gray-400/20 text-gray-300' :
                          index === 2 ? 'bg-orange-600/20 text-orange-400' :
                          'bg-dark-cardHover text-dark-textMuted'
                        }`}>
                          {index + 1}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-white font-medium">{user.name}</td>
                    <td className="py-4 px-4 text-dark-textMuted">{user.email}</td>
                    <td className="py-4 px-4 text-right">
                      <span className="inline-block px-3 py-1 bg-purple-primary/20 text-purple-light rounded-lg font-semibold">
                        {user.booksUploaded}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
