# 🚀 Deployment Guide - Retro Terminal Portfolio

Your retro terminal-styled portfolio website is ready to deploy! Here are your deployment options:

## 📋 Quick Deploy Options

### Option 1: GitHub Pages (Recommended - Free & Easy)

**Steps:**

1. **Initialize Git Repository** (if not already done)
   ```bash
   cd "c:\Users\tanve\OneDrive\Documents\claude_code_personal_website"
   git init
   git add .
   git commit -m "Initial commit: Retro terminal portfolio"
   ```

2. **Create GitHub Repository**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `portfolio` (or any name you prefer)
   - Make it **Public**
   - Don't initialize with README (we already have files)
   - Click "Create repository"

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to "Pages" (left sidebar)
   - Under "Source", select `main` branch
   - Select `/root` folder
   - Click "Save"
   - Your site will be live at: `https://YOUR_USERNAME.github.io/portfolio/`

**Time to deploy:** 2-3 minutes
**Cost:** FREE

---

### Option 2: Netlify (Fastest Deployment)

**Steps:**

1. **Drag & Drop Method** (No Git needed)
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag your entire `claude_code_personal_website` folder
   - Get instant deployment!
   - Your site gets a URL like: `random-name-123.netlify.app`

2. **Custom Domain (Optional)**
   - In Netlify dashboard → Domain settings
   - Add your custom domain
   - Follow DNS configuration steps

**Time to deploy:** 30 seconds
**Cost:** FREE

---

### Option 3: Vercel (Next.js-Friendly Platform)

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd "c:\Users\tanve\OneDrive\Documents\claude_code_personal_website"
   vercel
   ```

3. **Follow the prompts**
   - Login with GitHub/Email
   - Confirm project settings
   - Get instant deployment!

**Time to deploy:** 1-2 minutes
**Cost:** FREE

---

### Option 4: Cloudflare Pages

**Steps:**

1. **Push to GitHub** (follow GitHub steps above)

2. **Connect to Cloudflare Pages**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Pages → Create a project
   - Connect your GitHub repository
   - Build settings:
     - Framework preset: None
     - Build command: (leave empty)
     - Build output directory: `/`
   - Click "Save and Deploy"

**Time to deploy:** 2-3 minutes
**Cost:** FREE

---

## 🔧 Pre-Deployment Checklist

Before deploying, make sure to update:

- [ ] LinkedIn URL in `index.html` (line with LinkedIn link)
- [ ] GitHub URL in `index.html` (line with GitHub link)
- [ ] Email address (already correct: tanveersingh182764@gmail.com)
- [ ] Phone number (already correct: +91 9082289392)

## 📁 Files Structure

```
claude_code_personal_website/
├── index.html          # Main HTML file
├── styles.css          # Retro terminal styling
├── script.js           # Terminal effects & interactions
├── README.md          # Project documentation
└── DEPLOY.md          # This file
```

## 🌐 Custom Domain Setup (Optional)

Once deployed, you can add a custom domain:

### For GitHub Pages:
1. Buy domain from Namecheap, GoDaddy, etc.
2. Add CNAME file with your domain name
3. Configure DNS:
   - Type: CNAME
   - Name: www
   - Value: YOUR_USERNAME.github.io

### For Netlify/Vercel/Cloudflare:
1. Dashboard → Domain settings
2. Add custom domain
3. Update DNS records (they'll guide you)

## 🎯 Recommended: GitHub Pages

**Why?**
- ✅ Free forever
- ✅ Easy to update (just push to GitHub)
- ✅ Professional URL
- ✅ SSL certificate included
- ✅ Version control with Git

## 🚀 Quick Start (GitHub Pages)

Run these commands in order:

```bash
# Navigate to your project
cd "c:\Users\tanve\OneDrive\Documents\claude_code_personal_website"

# Initialize Git
git init
git add .
git commit -m "🖥️ Retro terminal portfolio - Initial deployment"

# Create repository on GitHub (do this manually first)
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main

# Enable GitHub Pages in repository settings
```

## 📱 Testing Before Deploy

Test locally by opening `index.html` in your browser, or use:

```bash
# Python (if installed)
python -m http.server 8000

# Node.js (if installed)
npx serve

# Then visit: http://localhost:8000
```

## 🎨 What You're Deploying

- **Retro Terminal Design** with CRT effects
- **IBM Plex Mono** fonts for authentic terminal feel
- **Amber & Green** color scheme (classic terminal colors)
- **Typing animations** and boot sequences
- **Fully responsive** - works on all devices
- **Fast loading** - pure HTML/CSS/JS, no frameworks

## 🔄 Future Updates

To update your site after deployment:

### GitHub Pages:
```bash
git add .
git commit -m "Update: description of changes"
git push
```

### Netlify:
- Just drag & drop the updated folder again, or
- Connect to Git for auto-deployment

### Vercel:
```bash
vercel --prod
```

## 💡 Pro Tips

1. **Use Git** - Even if not deploying to GitHub, Git helps track changes
2. **Test Locally First** - Always check changes before pushing
3. **Mobile Test** - Use browser dev tools to test responsive design
4. **Analytics** - Add Google Analytics or Plausible later if needed
5. **SEO** - Add meta tags for better search visibility (can add later)

## 🆘 Need Help?

Common issues:

**"git not recognized"**
→ Install Git from [git-scm.com](https://git-scm.com)

**"Permission denied (GitHub)"**
→ Set up SSH keys or use HTTPS with personal access token

**"Site not loading after deploy"**
→ Wait 2-3 minutes, GitHub Pages takes time to build

**"Changes not showing up"**
→ Hard refresh browser (Ctrl+Shift+R)

## 🎉 You're Ready!

Your retro terminal portfolio is production-ready. Choose your deployment method above and go live!

---

**Current Status:** ✅ Ready to Deploy
**Estimated Time:** 2-5 minutes
**Recommended:** GitHub Pages (free, professional, easy)
