# GameBook Admin Panel

A modern, dark-themed admin dashboard for managing book-to-game content generation, built with React, TypeScript, and Tailwind CSS.

![GameBook Admin](https://img.shields.io/badge/React-18.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4)

## ✨ Features

### 🎨 **Beautiful Dark UI**
- Modern dark theme with purple accents
- Smooth animations and transitions
- Responsive design for all screen sizes
- Glassmorphism effects

### 📊 **Dashboard**
- Real-time statistics (Total Books, Processing, Completed, Chapters)
- Recent books overview
- Activity feed
- Quick upload access

### 📚 **Book Management**
- Upload PDF books (drag & drop)
- View all uploaded books
- Track processing status
- Manage book metadata

### 📈 **User Analytics**
- Total users and growth metrics
- Active user tracking
- User activity charts (Line & Bar)
- Top contributors leaderboard

### 🔐 **Authentication**
- Login & Signup pages
- Protected routes
- Session management
- User profile management

### ⚙️ **Settings**
- Profile settings
- Notification preferences
- Security options
- Data management

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Extract the project**
   ```bash
   unzip gamebook-admin.zip
   cd gamebook-admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
gamebook-admin/
├── src/
│   ├── components/
│   │   └── Sidebar.tsx           # Navigation sidebar
│   ├── context/
│   │   └── AuthContext.tsx       # Authentication state
│   ├── pages/
│   │   ├── Dashboard.tsx         # Main dashboard
│   │   ├── Books.tsx             # Books management
│   │   ├── Upload.tsx            # Upload interface
│   │   ├── Analytics.tsx         # User analytics
│   │   ├── Settings.tsx          # Settings page
│   │   ├── Login.tsx             # Login page
│   │   └── Signup.tsx            # Signup page
│   ├── types/
│   │   └── index.ts              # TypeScript types
│   ├── utils/
│   │   └── mockData.ts           # Mock data
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.js            # Tailwind config
├── vite.config.ts                # Vite config
└── README.md                     # This file
```

## 🎯 Pages Overview

### 1. **Dashboard** (`/dashboard`)
- Overview of book statistics
- Recent uploads
- Activity timeline

### 2. **Books** (`/books`)
- Grid view of all books
- Status indicators
- Upload button

### 3. **Upload** (`/upload`)
- Drag & drop PDF upload
- Book title and author fields
- AI processing info

### 4. **Analytics** (`/analytics`)
- User metrics and KPIs
- Activity trends (charts)
- Top contributors table

### 5. **Settings** (`/settings`)
- Profile management
- Notification settings
- Security options
- Logout

### 6. **Login/Signup** (`/login`, `/signup`)
- Authentication forms
- Animated branding
- Form validation

## 🛠️ Technologies Used

### Core
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router DOM** - Routing

### Styling
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animations
- **Lucide React** - Icons

### Charts
- **Recharts** - Data visualization

### Other
- **React Dropzone** - File uploads
- **date-fns** - Date formatting

## 🎨 Design System

### Colors
```css
/* Dark Theme */
--dark-bg: #0F0F1E
--dark-card: #1A1A2E
--dark-cardHover: #252540
--dark-border: #2D2D4A
--dark-text: #E5E5E5
--dark-textMuted: #9CA3AF

/* Purple Accent */
--purple-primary: #8B5CF6
--purple-hover: #7C3AED
--purple-light: #A78BFA
```

### Typography
- **Font Family**: Plus Jakarta Sans
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- **Rounded corners**: 12px - 24px
- **Shadows**: Custom glow effects
- **Borders**: 1px solid with opacity
- **Hover states**: Transform & shadow

## 📝 Key Features Explained

### Authentication
Uses Context API for state management. Persists user in localStorage.

```typescript
const { user, login, logout, isAuthenticated } = useAuth();
```

### Protected Routes
Routes are protected using custom `PrivateRoute` component:

```typescript
<PrivateRoute>
  <Dashboard />
</PrivateRoute>
```

### Mock Data
Currently uses mock data in `utils/mockData.ts`. Replace with API calls:

```typescript
// Example API integration
const fetchBooks = async () => {
  const response = await fetch('/api/books');
  const data = await response.json();
  return data;
};
```

### File Upload
Uses `react-dropzone` for drag & drop:

```typescript
const { getRootProps, getInputProps, isDragActive } = useDropzone({
  accept: { 'application/pdf': ['.pdf'] },
  maxSize: 50 * 1024 * 1024, // 50MB
});
```

## 🔧 Customization

### Change Theme Colors
Edit `tailwind.config.js`:

```javascript
colors: {
  dark: {
    bg: '#0F0F1E',      // Change background
    primary: '#8B5CF6', // Change accent
  },
}
```

### Add New Pages
1. Create page in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation in `src/components/Sidebar.tsx`

### Modify Charts
Charts use Recharts. Customize in `Analytics.tsx`:

```typescript
<LineChart data={analytics.userActivity}>
  <Line dataKey="activeUsers" stroke="#8B5CF6" />
</LineChart>
```

## 🌐 API Integration Guide

Replace mock data with real API calls:

1. **Create API service** (`src/services/api.ts`)
   ```typescript
   export const api = {
     getBooks: () => fetch('/api/books').then(r => r.json()),
     uploadBook: (data) => fetch('/api/books', {
       method: 'POST',
       body: data,
     }),
   };
   ```

2. **Update components** to use API
   ```typescript
   useEffect(() => {
     api.getBooks().then(setBooks);
   }, []);
   ```

## 📱 Responsive Design

- **Mobile**: Single column, collapsible sidebar
- **Tablet**: 2 columns, compact stats
- **Desktop**: Full grid layouts, expanded sidebar

## ⚡ Performance

- **Code splitting**: Routes are lazy loaded
- **Optimized builds**: Vite production builds
- **Minimal re-renders**: React.memo where needed

## 🔒 Security Notes

- Never commit API keys
- Use environment variables (`.env`)
- Implement proper auth on backend
- Validate user input
- Use HTTPS in production

## 🐛 Known Issues

- Mock data is used (replace with API)
- File upload is simulated
- Charts need real-time data

## 🚧 Future Enhancements

- [ ] Real-time updates (WebSocket)
- [ ] Advanced search & filters
- [ ] Bulk operations
- [ ] Export reports
- [ ] Dark/Light theme toggle
- [ ] Multi-language support

## 📄 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

## 📜 License

MIT License - feel free to use this project for learning or commercial purposes.

## 💬 Support

For issues or questions:
- Open an issue on GitHub
- Email: support@gamebook.com

---

**Built with ❤️ using React + TypeScript + Tailwind CSS**
