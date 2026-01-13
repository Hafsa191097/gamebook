import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload as UploadIcon, Sparkles } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { UploadFormData } from '../types';

const Upload: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UploadFormData>({
    title: '',
    author: '',
    file: null,
  });
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFormData((prev) => ({ ...prev, file: acceptedFiles[0] }));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxSize: 50 * 1024 * 1024, // 50MB
    multiple: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.file) {
      alert('Please fill in required fields');
      return;
    }

    setIsUploading(true);
    
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsUploading(false);
    navigate('/dashboard');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-8 max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-dark-textMuted hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Books</span>
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Upload Book</h1>
          <p className="text-dark-textMuted text-lg">
            Upload a PDF book to generate interactive game content
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* PDF Upload */}
          <div>
            <label className="block text-white font-semibold mb-3">PDF File</label>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
                isDragActive
                  ? 'border-purple-primary bg-purple-primary/10'
                  : formData.file
                  ? 'border-green-500 bg-green-500/10'
                  : 'border-dark-border bg-dark-card hover:border-purple-primary/50 hover:bg-dark-cardHover'
              }`}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-dark-cardHover flex items-center justify-center">
                  <UploadIcon className="w-8 h-8 text-purple-light" />
                </div>
                {formData.file ? (
                  <>
                    <p className="text-white font-semibold text-lg">{formData.file.name}</p>
                    <p className="text-green-400 text-sm">
                      {(formData.file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-white font-semibold text-lg mb-1">
                        Drag & drop your PDF here
                      </p>
                      <p className="text-dark-textMuted">or click to browse</p>
                    </div>
                    <p className="text-dark-textMuted text-sm">Supports PDF files up to 50MB</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Book Title */}
          <div>
            <label className="block text-white font-semibold mb-3">
              Book Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter book title"
              className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-white placeholder-dark-textMuted focus:border-purple-primary focus:ring-2 focus:ring-purple-primary/20 transition-all"
              required
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-white font-semibold mb-3">Author</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name (optional)"
              className="w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-white placeholder-dark-textMuted focus:border-purple-primary focus:ring-2 focus:ring-purple-primary/20 transition-all"
            />
          </div>

          {/* AI Processing Info */}
          <div className="bg-gradient-to-r from-purple-primary/10 to-purple-light/10 border border-purple-primary/30 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-primary/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-purple-light" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">AI-Powered Processing</h3>
                <p className="text-dark-textMuted leading-relaxed">
                  Once uploaded, our AI will automatically extract chapters and generate interactive
                  HTML game content for each chapter. This process may take a few minutes depending
                  on the book size.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isUploading || !formData.file || !formData.title}
            className="w-full py-4 bg-gradient-to-r from-purple-primary to-purple-light text-white rounded-xl font-bold text-lg hover:shadow-glow-purple disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isUploading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Uploading...
              </span>
            ) : (
              'Upload & Start Processing'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;
