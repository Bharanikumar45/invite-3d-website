# 🎉 INVITE - AI-Powered Digital Invitations for India

A modern, 3D web experience for creating beautiful digital invitations with AI personalization for Indian events.

## 🚀 Features

- **3D Rotating Invitation Card** - Interactive Three.js canvas with mouse tracking
- **AI-Powered Design** - Personalized to Indian aesthetics and cultural preferences
- **2D Animations** - Smooth scroll and hover animations throughout
- **Multilingual Support** - Tamil, Telugu, Hindi, and more
- **Modern Design** - Samsung-level UI/UX with Tailwind CSS
- **Fully Responsive** - Works on desktop, tablet, and mobile
- **Production Ready** - Optimized for performance and SEO

## 📋 Tech Stack

- **Frontend**: React 18 + Vite
- **3D Graphics**: Three.js
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion + CSS Keyframes
- **Deployment**: Vercel / Netlify

## 🛠️ Local Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/invite-3d-website.git
cd invite-3d-website

# Install dependencies
npm install

# Create src directory if it doesn't exist
mkdir -p src/pages

# Copy the invitation website component
cp invitation-website.jsx src/pages/InvitationWebsite.jsx

# Start development server
npm run dev
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
invite-3d-website/
├── src/
│   ├── pages/
│   │   └── InvitationWebsite.jsx    # Main 3D component
│   ├── App.jsx                       # Root component
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Global styles
├── index.html                        # HTML entry point
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Tailwind configuration
├── postcss.config.js                 # PostCSS configuration
├── package.json                      # Dependencies
└── README.md                         # This file
```

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  'deep-blue': '#0a0e27',
  'cyan-accent': '#00d4ff',
  'purple-accent': '#ff006e',
}
```

### Modify 3D Card Design
In `InvitationWebsite.jsx`, find the canvas texture section and customize:
- Colors, fonts, and text
- Shape and size of the card
- Lighting and materials

### Add More Features
The component is modular - add new sections by:
1. Creating new components in `src/components/`
2. Importing them into `InvitationWebsite.jsx`
3. Adding scroll triggers with Framer Motion

## 🚀 Deployment

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: Netlify

```bash
# Build for production
npm run build

# Deploy to Netlify
# Drag and drop the 'dist' folder to https://app.netlify.com
```

### Option 3: GitHub Pages

```bash
# Add to package.json
"homepage": "https://yourusername.github.io/invite-3d-website"

# Build and deploy
npm run build
npx gh-pages -d dist
```

## 📊 Performance Tips

- The 3D card uses WebGL for smooth rendering
- Images are optimized automatically by Vite
- CSS is minified in production build
- Check performance: `npm run build && npm run preview`

## 🔧 Environment Variables

Create `.env.local`:
```
VITE_API_URL=https://api.yourdomain.com
VITE_GOOGLE_ANALYTICS_ID=YOUR_ID
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎯 Next Steps

1. **Add Backend**: Connect to your API for user accounts, template storage
2. **Add Authentication**: Implement login/signup
3. **Template Library**: Build database of invitation templates
4. **Payment Integration**: Stripe/Razorpay for premium features
5. **Multilingual Support**: i18n for Tamil, Telugu, Hindi, etc.

## 📝 License

MIT License - feel free to use for commercial projects

## 🤝 Support

For issues or questions:
- Open a GitHub issue
- Email: support@invite.in
- Contact us on [your social media]

## 🎯 Business Notes

**This is a starting point for your INVITE SaaS platform.** 

To turn this into a full product:
- Add user authentication (Firebase/Auth0)
- Build template designer interface
- Integrate payment processing
- Add analytics dashboard
- Create mobile apps (React Native)
- Build admin panel for content management

---

**Built with ❤️ for India's events**
