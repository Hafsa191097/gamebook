export interface Book {
  id: string;
  title: string;
  author?: string;
  coverImage?: string;
  status: 'uploaded' | 'processing' | 'completed' | 'error';
  chapters: number;
  uploadedAt: Date;
  uploadedBy: string;
  pdfSize?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
  lastLogin?: Date;
  booksUploaded: number;
}

export interface DashboardStats {
  totalBooks: number;
  processing: number;
  completed: number;
  totalChapters: number;
}

export interface Activity {
  id: string;
  type: 'upload' | 'complete' | 'error';
  bookTitle: string;
  bookId: string;
  timestamp: Date;
  user: string;
}

export interface UploadFormData {
  title: string;
  author: string;
  file: File | null;
}

export interface UserAnalytics {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  userGrowth: number;
  topUsers: {
    name: string;
    email: string;
    booksUploaded: number;
  }[];
  userActivity: {
    date: string;
    newUsers: number;
    activeUsers: number;
  }[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials extends LoginCredentials {
  name: string;
  confirmPassword: string;
}
