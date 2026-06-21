# 🚀 Quick Start Guide - INVITE 3D Website

## 5-Minute Setup

### Step 1: Download Files
All files are in this folder. You need:
```
invitation-website/
├── src/
│   ├── pages/
│   │   └── InvitationWebsite.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── README.md
```

### Step 2: Create Project Folder
```bash
mkdir invitation-website
cd invitation-website

# Create src directory structure
mkdir -p src/pages
```

### Step 3: Copy Files
Copy all files provided into the appropriate locations:
- `App.jsx` → `src/App.jsx`
- `main.jsx` → `src/main.jsx`
- `index.css` → `src/index.css`
- `InvitationWebsite.jsx` → `src/pages/InvitationWebsite.jsx`
- Config files → root directory

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Run Locally
```bash
npm run dev
```

Visit `http://localhost:3000` 🎉

## 🌐 Deploy to GitHub

### Step 1: Initialize Git
```bash
git init
git add .
git commit -m "Initial commit: 3D invitation website"
```

### Step 2: Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Create repo: `invite-3d-website`
3. Copy the commands and run:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/invite-3d-website.git
git push -u origin main
```

## 🚀 Deploy to Vercel (Free, Recommended)

### Option A: Via Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Connect GitHub and select your repo
4. Vercel auto-detects Vite config
5. Click "Deploy" → **Done!** ✅

Your site is live at: `https://invite-3d-website.vercel.app`

### Option B: Via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 🚀 Deploy to Netlify (Free Alternative)

```bash
# Build
npm run build

# Netlify CLI
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📝 Customization Quick Tips

### Change Brand Color
Edit `tailwind.config.js`:
```js
'cyan-accent': '#00d4ff',  // Change this
'purple-accent': '#ff006e', // Or this
```

### Change Text
In `InvitationWebsite.jsx`, find and edit:
- "Create Magic" → Your headline
- "AI-powered digital invitations for India" → Your tagline
- Feature titles and descriptions
- Footer text

### Change 3D Card Design
In `InvitationWebsite.jsx`, look for "Canvas texture for card design" section:
```js
// Change text
ctx.fillText('Your Event', 400, 400);
ctx.fillText('Your Tagline', 400, 500);

// Change colors
gradient.addColorStop(0, '#1a1a2e'); // Color 1
gradient.addColorStop(1, '#0f3460'); // Color 2
```

## 🎯 Next Steps After Deploy

1. **Buy Domain**: Get your own domain (namecheap.com, gandi.net)
2. **Add Backend**: Connect API for user accounts, storage
3. **Database**: Add PostgreSQL for templates, user data
4. **Authentication**: Implement sign-up/login
5. **Analytics**: Add Google Analytics or Plausible

## 📞 Troubleshooting

### Issue: "npm install" fails
```bash
# Clear cache and try again
rm -rf node_modules package-lock.json
npm install
```

### Issue: "localhost:3000 not working"
```bash
# Kill process on port 3000
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: Build fails
```bash
# Update dependencies
npm install --save-dev @vitejs/plugin-react@latest

# Clear vite cache
rm -rf node_modules/.vite
npm run build
```

## 📚 Resources

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [Three.js Docs](https://threejs.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel Docs](https://vercel.com/docs)

---

**You're all set!** Your 3D invitation website is ready to conquer India. 🚀

Questions? Stuck? Check the main README.md for more details!
