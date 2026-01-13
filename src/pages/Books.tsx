import React, { useState, useEffect } from 'react';
import { BookOpen, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockBooks } from '../utils/mockData';
import { Book } from '../types';
import { format } from 'date-fns';

const Books: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    setBooks(mockBooks);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'processing':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'uploaded':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'error':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Books</h1>
            <p className="text-dark-textMuted text-lg">Manage your uploaded books</p>
          </div>
          <Link
            to="/upload"
            className="px-6 py-3 bg-gradient-to-r from-purple-primary to-purple-light text-white rounded-xl font-semibold hover:shadow-glow-purple transition-all duration-200 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Upload New Book
          </Link>
        </div>

        {/* Books Grid */}
        {books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 rounded-3xl bg-dark-card border border-dark-border flex items-center justify-center mb-6">
              <BookOpen className="w-12 h-12 text-dark-textMuted" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No books yet</h3>
            <p className="text-dark-textMuted mb-6">Upload your first book to get started</p>
            <Link
              to="/upload"
              className="px-6 py-3 bg-gradient-to-r from-purple-primary to-purple-light text-white rounded-xl font-semibold hover:shadow-glow-purple transition-all duration-200"
            >
              Upload Book
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <div
                key={book.id}
                className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-purple-primary/50 transition-all duration-300 card-hover"
              >
                {/* Book Cover */}
                <div className="h-56 bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center relative">
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-lg text-xs font-semibold border ${getStatusColor(book.status)}`}>
                    {book.status}
                  </div>
                  <BookOpen className="w-20 h-20 text-purple-light/30" />
                </div>

                {/* Book Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-1 truncate">{book.title}</h3>
                  {book.author && (
                    <p className="text-dark-textMuted text-sm mb-3 truncate">by {book.author}</p>
                  )}
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-dark-textMuted">
                      {format(book.uploadedAt, 'MMM dd, yyyy')}
                    </span>
                    {book.pdfSize && (
                      <span className="text-purple-light font-semibold">
                        {book.pdfSize} MB
                      </span>
                    )}
                  </div>

                  <button className="w-full mt-4 py-2 bg-dark-cardHover hover:bg-purple-primary/20 text-white rounded-lg font-medium transition-all duration-200 border border-dark-border hover:border-purple-primary/50">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Books;
