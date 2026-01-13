import React, { useState, useEffect } from 'react';
import { BookOpen, Loader, CheckCircle, Gamepad2 } from 'lucide-react';
import { mockDashboardStats, mockBooks, mockActivities } from '../utils/mockData';
import { DashboardStats, Book, Activity } from '../types';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>(mockDashboardStats);
  const [recentBooks, setRecentBooks] = useState<Book[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    // Simulate data loading
    setStats(mockDashboardStats);
    setRecentBooks(mockBooks.slice(0, 2));
    setActivities(mockActivities);
  }, []);

  const statCards = [
    {
      label: 'Total Books',
      value: stats.totalBooks,
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
    },
    {
      label: 'Processing',
      value: stats.processing,
      icon: Loader,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Total Chapters',
      value: stats.totalChapters,
      icon: Gamepad2,
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-500/10',
    },
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-dark-textMuted text-lg">Monitor your game generation pipeline</p>
          </div>
          <Link
            to="/upload"
            className="px-6 py-3 bg-gradient-to-r from-purple-primary to-purple-light text-white rounded-xl font-semibold hover:shadow-glow-purple transition-all duration-200"
          >
            Upload New Book
          </Link>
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
                  <h3 className="text-4xl font-bold text-white">{stat.value}</h3>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-xl`}>
                  <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} text-transparent`} style={{ 
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    filter: 'brightness(1.5)'
                  }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Books */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Recent Books</h2>
              <Link to="/books" className="text-dark-textMuted hover:text-purple-light transition-colors">
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentBooks.map((book) => (
                <div
                  key={book.id}
                  className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-purple-primary/50 transition-all duration-300 card-hover"
                >
                  {/* Book Cover */}
                  <div className="h-64 bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center relative">
                    <div className="absolute top-4 right-4 px-3 py-1 bg-dark-card rounded-lg text-sm font-medium text-white border border-dark-border">
                      {book.status}
                    </div>
                    <BookOpen className="w-24 h-24 text-purple-light/30" />
                  </div>

                  {/* Book Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{book.title}</h3>
                    <p className="text-dark-textMuted text-sm mb-4">
                      Added {format(book.uploadedAt, 'MM/dd/yyyy')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6 space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-primary/20 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-purple-light" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold truncate">{activity.bookTitle}</h4>
                    <p className="text-dark-textMuted text-sm truncate">Uploaded by {activity.user}</p>
                    <p className="text-dark-textMuted text-xs mt-1">
                      {format(activity.timestamp, 'MM/dd/yyyy')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
