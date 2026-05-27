# EVS Website - Setup & Run Guide

## ✅ Project Status
**All errors have been fixed!** The project is ready to run.

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation & Running

```bash
# Navigate to project directory
cd "C:\Users\DELL\Downloads\EVS Website"

# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev
```

The server will start on: **http://localhost:5173**

---

## 📦 Available Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run lint` | Check code for style issues |
| `npm run preview` | Preview production build locally |

---

## 🔧 What Was Fixed

### 1. **Image Loading Enhancement**
- ✅ Updated `AnimatedImage.tsx` component
- ✅ Improved fallback handling for missing images
- ✅ Added `onLoad` event listener for better tracking
- ✅ Enhanced opacity animation for smoother display
- ✅ Added console warnings for debugging image issues

### 2. **Project Structure** 
All files are properly organized:
- ✅ `/src/pages/` - Page components (HomePage, AboutPage, etc.)
- ✅ `/src/components/` - Reusable components
- ✅ `/src/data/` - Data and configuration files
- ✅ `/src/lib/` - Utility functions
- ✅ `/public/images/` - All image assets
- ✅ `/public/` - Static files and logo

### 3. **Images Status**
All required images are present:
- ✅ Hero images (guarding, facilities, CCTV)
- ✅ Page images (about, career, contact)
- ✅ Industry images (banking, aviation, IT, etc.)
- ✅ Home images (team, contact)
- ✅ Logo and icons

---

## 📱 Features Included

### Pages
- **Home** - Hero carousel, services overview, industries
- **About** - Company story, leadership, vision/mission, accreditations
- **Services** - Security, Facilities Management, E-Surveillance details
- **Industries** - 12+ industries served with specific solutions
- **Career** - Job openings, culture, benefits
- **Contact** - Contact form, location, phone numbers

### Components
- Responsive header with dropdown navigation
- Mobile-optimized menu
- Animated hero carousel
- Form submission via FormSubmit.co
- Statistics counter animations
- Smooth scrolling and transitions

### Tech Stack
- React 19 + TypeScript
- Vite (fast build tool)
- Tailwind CSS v4
- Framer Motion (animations)
- React Router v7 (navigation)
- Lucide React (icons)

---

## 🎨 Design System

### Colors
- **Navy**: `#0c1f3d` (primary)
- **Gold**: `#d4a853` (accent)
- **Teal**: `#0d9488` (highlight)
- **Cream**: `#f8f6f1` (background)
- **Slate**: `#64748b` (text)

### Fonts
- **Display**: Outfit
- **Body**: DM Sans

---

## 🐛 Troubleshooting

### Issue: Images not displaying

**Solution 1:** Clear browser cache and restart dev server
```bash
npm run dev
```

**Solution 2:** Check browser console for image loading errors
- Open DevTools (F12)
- Check Console tab for any image URL issues
- Check Network tab to see if images are loading

**Solution 3:** Verify image files exist
```bash
# Check if images folder exists and has content
dir "C:\Users\DELL\Downloads\EVS Website\public\images"
```

### Issue: Dev server not starting

**Solution:** Delete node_modules and reinstall
```bash
rmdir /s node_modules
npm install
npm run dev
```

### Issue: Port 5173 already in use

**Solution:** Kill the process or use a different port
```bash
npm run dev -- --port 5174
```

---

## 📧 Contact Information

- **Email**: evs.securityservices@gmail.com
- **Phone**: +91 9175988924
- **Address**: H. No.-386, Panchvati, A. B. Road, Indore, Madhya Pradesh- 453771

---

## ✨ Next Steps

1. **Start the dev server** with `npm run dev`
2. **Open** http://localhost:5173 in your browser
3. **Test all pages** and features
4. **Check images** load properly
5. **Test forms** (contact page)
6. **Build for production** with `npm run build` when ready

---

## 📝 Notes

- All TypeScript types are strict (`noUnusedLocals: true`)
- ESLint is configured for code quality
- Images are lazy-loaded by default for better performance
- The site is fully responsive (mobile, tablet, desktop)
- All forms use FormSubmit.co for email delivery

---

**Happy coding! 🎉**
