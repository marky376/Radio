# 🚀 Quick Deployment Setup

## Step 1: Install Node.js (Required for Vercel CLI)

### Download and Install:
1. Go to: https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer
4. Click **Next** → **Next** → **Install**
5. Wait for installation to complete
6. **Restart PowerShell** after installation

### Verify Installation:
After restarting PowerShell, run:
```powershell
node --version
npm --version
```

Both should show version numbers.

---

## Step 2: Install Vercel CLI

After Node.js is installed, run:
```powershell
npm install -g vercel
```

This will install Vercel globally on your system.

---

## Step 3: Deploy Your App

Run:
```powershell
vercel
```

Follow the prompts:
1. **"Set up and deploy?"** → Press **Y** (Yes)
2. **"Which scope?"** → Choose your account
3. **"Link to existing project?"** → Press **N** (No)
4. **"What's your project's name?"** → Press **Enter** (use default)
5. **"In which directory is your code located?"** → Press **Enter** (current directory)
6. **"Want to override the settings?"** → Press **N** (No)

---

## Step 4: Access Your Live App! 🎉

After deployment (takes ~30 seconds), Vercel will show:
- **Preview URL**: Your app's live link!
- Example: `https://classic105-radio-player-abc123.vercel.app`

**Copy the URL and open it on your phone!** 📱

---

## 🎯 Quick Commands Summary:

```powershell
# 1. Install Vercel (after Node.js is installed)
npm install -g vercel

# 2. Deploy
vercel

# 3. Deploy to production (after first deploy)
vercel --prod
```

---

## ⚠️ Important Notes:

- Node.js installation takes ~2 minutes
- Vercel deployment takes ~30 seconds
- You'll need to create a Vercel account (free)
- Vercel will open your browser for login

---

## 🆘 Need Help?

If you get any errors, try:
1. Restart PowerShell after installing Node.js
2. Run PowerShell as Administrator
3. Check: https://vercel.com/docs

---

**Start with Step 1: Install Node.js!** 🚀
