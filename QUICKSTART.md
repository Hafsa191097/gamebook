# 🚀 Quick Start Guide

## 1. Installation (3 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

This will install all required packages:
- React 18
- TypeScript
- Tailwind CSS
- React Router
- Recharts (for analytics)
- Framer Motion (for animations)
- And more...

### Step 2: Start Development Server
```bash
npm run dev
```

Your app will open at `http://localhost:3000`

## 2. Login

Use any email/password to login (mock authentication):
- Email: `admin@example.com`
- Password: `password` (any password works)

Or click "Sign up" to create a new account.

## 3. Explore Features

### Dashboard
- View book statistics
- See recent uploads
- Check activity feed

### Upload
- Drag & drop PDF files
- Fill in book details
- Simulate AI processing

### Books
- Browse all uploaded books
- View book statuses
- Manage library

### Analytics
- User growth metrics
- Activity charts
- Top contributors

### Settings
- Update profile
- Manage preferences
- Logout

## 4. Build for Production

```bash
npm run build
```

Built files will be in `dist/` directory.

Deploy to:
- Vercel: `vercel deploy`
- Netlify: Drag `dist/` folder
- Any static host

## 5. Common Commands

```bash
npm run dev      # Development mode
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## 6. File Structure

```
src/
├── components/      # Reusable components (Sidebar)
├── pages/          # Page components (Dashboard, etc.)
├── context/        # React Context (Auth)
├── types/          # TypeScript types
├── utils/          # Utilities (mock data)
├── App.tsx         # Main app with routing
├── main.tsx        # Entry point
└── index.css       # Global styles
```

## 7. Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  purple: {
    primary: '#8B5CF6',  // Change this
  },
}
```

### Add New Page
1. Create `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`
3. Add link in `src/components/Sidebar.tsx`

### Connect Real API
Replace mock data in `utils/mockData.ts` with API calls:
```typescript
const response = await fetch('https://api.yourdomain.com/books');
const books = await response.json();
```

## 8. Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3001
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build errors?**
```bash
npm run lint
```

## 9. Production Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Run `npm run build`
2. Drag `dist/` to Netlify

### Other Hosts
Upload `dist/` folder to any static hosting.

## 10. Next Steps

- [ ] Replace mock data with real API
- [ ] Add authentication backend
- [ ] Configure environment variables
- [ ] Set up error tracking (Sentry)
- [ ] Add analytics (Google Analytics)

## 📝 Environment Variables

Create `.env` file:
```
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=GameBook
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 🎯 Demo Credentials

Since this uses mock auth, any credentials work:
- Email: anything@example.com
- Password: anything

## 💡 Tips

1. **Hot Reload**: Changes auto-refresh in dev mode
2. **TypeScript**: Use types for better development
3. **Tailwind**: Use utility classes for quick styling
4. **Components**: Build reusable components
5. **Context**: Use Context API for global state

## 🆘 Need Help?

- Check `README.md` for detailed docs
- Review code comments
- Inspect browser console for errors
- Check Network tab for API issues

---

**You're all set! Happy coding! 🎉**
