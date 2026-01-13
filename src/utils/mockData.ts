import { Book, Activity, UserAnalytics, DashboardStats } from '../types';

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Grit PDF',
    author: 'Angela Duckworth',
    status: 'uploaded',
    chapters: 0,
    uploadedAt: new Date('2026-01-07'),
    uploadedBy: 'admin@example.com',
    pdfSize: 2.4,
  },
  {
    id: '2',
    title: 'Book Gamification',
    author: 'Yu-kai Chou',
    status: 'uploaded',
    chapters: 0,
    uploadedAt: new Date('2026-01-07'),
    uploadedBy: 'admin@example.com',
    pdfSize: 3.8,
  },
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'upload',
    bookTitle: 'Grit PDF',
    bookId: '1',
    timestamp: new Date('2026-01-07'),
    user: 'admin@example.com',
  },
  {
    id: '2',
    type: 'upload',
    bookTitle: 'Book Gamification',
    bookId: '2',
    timestamp: new Date('2026-01-07'),
    user: 'admin@example.com',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalBooks: 2,
  processing: 0,
  completed: 0,
  totalChapters: 0,
};

export const mockUserAnalytics: UserAnalytics = {
  totalUsers: 1247,
  activeUsers: 892,
  newUsersThisMonth: 156,
  userGrowth: 12.5,
  topUsers: [
    { name: 'Admin User', email: 'admin@example.com', booksUploaded: 12 },
    { name: 'John Doe', email: 'john@example.com', booksUploaded: 8 },
    { name: 'Jane Smith', email: 'jane@example.com', booksUploaded: 6 },
    { name: 'Bob Johnson', email: 'bob@example.com', booksUploaded: 5 },
    { name: 'Alice Williams', email: 'alice@example.com', booksUploaded: 4 },
  ],
  userActivity: [
    { date: '2026-01-01', newUsers: 23, activeUsers: 145 },
    { date: '2026-01-02', newUsers: 31, activeUsers: 168 },
    { date: '2026-01-03', newUsers: 28, activeUsers: 182 },
    { date: '2026-01-04', newUsers: 35, activeUsers: 201 },
    { date: '2026-01-05', newUsers: 42, activeUsers: 225 },
    { date: '2026-01-06', newUsers: 38, activeUsers: 243 },
    { date: '2026-01-07', newUsers: 45, activeUsers: 267 },
  ],
};
