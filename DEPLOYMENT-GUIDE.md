# 🚀 Deployment Guide - Classic 105 FM Radio Player

Your radio player is ready to deploy! Follow these simple steps to get it online.

---

## 📋 **Prerequisites**

✅ Git repository initialized (DONE!)
✅ Files committed (DONE!)
⏳ GitHub account (You'll need this)
⏳ Vercel account (Free signup)

---

## 🎯 **Deployment Steps**

### **Step 1: Create GitHub Account** (If you don't have one)

1. Go to: https://github.com/signup
2. Create a free account
3. Verify your email

### **Step 2: Create a New Repository**

1. Go to: https://github.com/new
2. Repository name: `classic105-radio-player`
3. Description: `Live streaming player for Classic 105 FM Kenya`
4. Choose: **Public** (required for free Vercel deployment)
5. **Do NOT** initialize with README (we already have files)
6. Click **"Create repository"**

### **Step 3: Push Your Code to GitHub**

GitHub will show you commands. You'll need to run these in PowerShell:

```powershell
# Connect to GitHub (replace YOUR-USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/classic105-radio-player.git

# Push the code
git branch -M main
git push -u origin main
```

**Note:** GitHub will ask for authentication. Use:
- Username: Your GitHub username
- Password: **Personal Access Token** (not your GitHub password!)
  - Create token at: https://github.com/settings/tokens
  - Select: `repo` scope
  - Click: `Generate token`
  - Copy the token and use it as password

### **Step 4: Deploy to Vercel**

1. Go to: https://vercel.com/signup
2. Sign up with your **GitHub account** (easiest option)
3. After signup, click **"Add New Project"**
4. Click **"Import Git Repository"**
5. Select your `classic105-radio-player` repository
6. Click **"Import"**
7. Project settings:
   - Framework Preset: **Other**
   - Build Command: (leave empty)
   - Output Directory: `.` (just a dot)
   - Install Command: (leave empty)
8. Click **"Deploy"**

### **Step 5: Access Your App! 🎉**

After deployment (takes ~1 minute):
- Vercel will give you a URL like: `https://classic105-radio-player.vercel.app`
- Open it on your phone, tablet, or any device!
- Click play and enjoy Classic 105 FM from anywhere! 🎵

---

## 📱 **Alternative: Quick Deploy (No GitHub)**

If you want even faster deployment without GitHub:

1. Install Vercel CLI:
   ```powershell
   npm install -g vercel
   ```

2. Deploy directly:
   ```powershell
   cd "C:\Users\mark\Desktop\Radio"
   vercel
   ```

3. Follow the prompts:
   - Login/Signup to Vercel
   - Answer questions (use defaults)
   - Get your live URL!

---

## 🔧 **Troubleshooting**

### Can't push to GitHub?
- Make sure you're using a Personal Access Token, not your password
- Check: https://github.com/settings/tokens

### Vercel deployment failed?
- Make sure repository is **Public**
- Check that `index.html` is in the root directory

### Stream not playing?
- Check browser console (F12) for errors
- Try different browsers (Chrome, Safari, Firefox)
- Ensure internet connection is active

---

## 📊 **After Deployment**

Your app will be live at:
- **Vercel URL**: `https://your-project-name.vercel.app`
- **Custom Domain**: You can add your own domain in Vercel settings (optional)

**Share the link** and listen from:
- 📱 Your phone (iOS/Android)
- 💻 Any computer
- 📲 Tablet
- 🌍 Anywhere in the world!

---

## 🎯 **Need Help?**

Run this in PowerShell if you get stuck:
```powershell
notepad DEPLOYMENT-GUIDE.md
```

---

**Ready to deploy? Start with Step 1!** 🚀
