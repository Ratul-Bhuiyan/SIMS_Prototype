# SMIS Prototype - Complete Setup Guide

## ✅ What's Been Done

Your project has been fully converted from a single `index.jsx` file to a **production-ready React + Vite application** configured for Netlify deployment.

### New Project Structure:

```
SMIS_Prototype/
├── src/
│   ├── App.jsx              # Your entire app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles + Tailwind imports
├── dist/                    # Generated on build (not in repo)
├── index.html               # Main HTML file
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS setup
├── postcss.config.js        # PostCSS for Tailwind
├── netlify.toml             # Netlify deployment config
├── package.json             # Dependencies & scripts
├── .gitignore               # Git ignore rules
├── .nvmrc                   # Node version (18.17.0)
└── README.md                # Documentation
```

## 🚀 Next Steps to Deploy

### 1. Install Dependencies
```bash
npm install
```

This installs all required packages including React, Vite, Tailwind, Recharts, and Lucide Icons.

### 2. Test Locally
```bash
npm run dev
```
Open http://localhost:5173 to verify the app works.

### 3. Build for Production
```bash
npm run build
```
Creates optimized `dist/` folder ready for Netlify.

### 4. Deploy to Netlify

**Option A: GitHub Integration (Easiest)**
1. Create a GitHub repository
2. Push your code: 
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/SMIS_Prototype.git
   git push -u origin main
   ```
3. Go to netlify.com → "New site from Git"
4. Select GitHub and your repository
5. Netlify auto-configures everything (reading `netlify.toml`)
6. Click "Deploy"

**Option B: Direct Deploy**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## 📋 Key Files Explained

### `index.html` (Entry Point)
```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```
This tells React where to mount your app.

### `src/main.jsx` (Bootstrap)
```javascript
import App from './App.jsx'
ReactDOM.createRoot(document.getElementById('root')).render(<App />)
```
Renders your App component into the `#root` div.

### `src/App.jsx` (Your App)
Your entire application with all pages and components.

### `netlify.toml` (Deployment Config)
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
- Tells Netlify to run `npm run build`
- Publish the `dist` folder
- Redirect all routes to `index.html` (SPA routing)

### `package.json` Scripts
```bash
npm run dev       # Development server (hot reload)
npm run build     # Production build
npm run preview   # Preview production locally
```

## 🎨 Technology Stack

| What | Why |
|------|-----|
| **React 18** | Modern UI library with hooks |
| **Vite** | 10x faster than others! |
| **Tailwind CSS** | Utility-first, no CSS files needed |
| **Recharts** | Beautiful, responsive charts |
| **Lucide React** | 40+ beautiful icons |

## 🔧 Customization

### Add New Dependencies
```bash
npm install package-name
```

### Update Tailwind Theme
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: { /* custom colors */ }
  }
}
```

### Environment Variables
Create `.env.local`:
```
VITE_API_BASE_URL=https://api.example.com
```
Access in code: `import.meta.env.VITE_API_BASE_URL`

## ✨ Tips for Netlify Success

1. ✅ `netlify.toml` is already configured
2. ✅ `package.json` build script is correct
3. ✅ `.nvmrc` specifies Node 18.17.0
4. ✅ SPA fallback redirects are set up
5. ✅ No environment variables needed yet (demo app)

## 📱 The App Includes

- **Landing Page** - Platform overview with role selection
- **Login/Register** - User authentication flows  
- **Startup Dashboard** - Idea submission, funding tracking, investor messages
- **Investor Dashboard** - Browse startups, favorites, portfolio, messaging
- **Admin Dashboard** - Approvals, user management, analytics, settings

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| `npm: command not found` | Install Node.js from nodejs.org |
| Build fails on Netlify | Match Node version: `nvm use` or check `.nvmrc` |
| Styles missing | Ensure Tailwind classes are used in `src/` |
| Routes give 404 | Check `netlify.toml` redirects |
| Port 5173 in use | Kill process: `npx kill-port 5173` |

## 🎯 From Here

1. **Test locally**: `npm install && npm run dev`
2. **Push to GitHub**: `git push`
3. **Deploy**: Link repo to Netlify
4. **Done!** Your app is live 🎉

Questions? Check Netlify docs: https://docs.netlify.com/
