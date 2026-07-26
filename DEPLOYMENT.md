# 🚀 Unified Media Deployment Guide

Congratulations! The Unified Media Social Media Agency website is fully built, highly optimized, and ready to exist on the internet. 

The production files have been compiled into the `/dist` folder. This folder contains the minified HTML, CSS, and JS. Use the instructions below to host it entirely for free!

---

## 🌩️ OPTION 1: Deploying to Netlify (Recommended for Beginners)

Netlify is the easiest way to deploy a Vite React app quickly simply by dragging and dropping.

1. **Locate your files**: On your computer, open `c:\Users\GAURAV\OneDrive\Desktop\new-web-unfied` and find the folder named `dist` (this was just generated via our build command).
2. **Go to Netlify**: 
   - Open your browser and go to [app.netlify.com/drop](https://app.netlify.com/drop).
   - If you don't have an account, create a free one.
3. **Drag and Drop**: 
   - Drag the entire `dist` folder from your desktop and drop it into the "Drag and drop your site output folder here" box on Netlify.
4. **Done!** 
   - You will instantly receive a live URL (`https://something-random.netlify.app`). 
   - You can go into "Domain settings" in Netlify to rename it to something custom or link your own domain (e.g., `unifiedmedia.com`).


---


## 🔥 OPTION 2: Deploying to Firebase Hosting

Since we already configured Firebase for the Contact Form, using Firebase Hosting keeps your database and hosting in the same dashboard safely.

**Step 1: Install Firebase CLI**
If you haven't already, open your Terminal / PowerShell and run:
`npm install -g firebase-tools`

**Step 2: Log into Google**
In your terminal, inside your project folder (`c:\Users\GAURAV\OneDrive\Desktop\new-web-unfied`), run:
`firebase login`
*(This will open a browser window to securely log into your Google/Firebase account)*

**Step 3: Initialize Hosting**
Run the following command:
`firebase init hosting`

It will ask you a series of setup questions. Answer them exactly like this:
- **Please select an option:** Select "Use an existing project" and choose the project you set your Contact Form up on.
- **What do you want to use as your public directory?** Type exactly: `dist`
- **Configure as a single-page app (rewrite all urls to /index.html)?** Type: `y`
- **Set up automatic builds and deploys with GitHub?** Type: `n`
- **File dist/index.html already exists. Overwrite?** Type: `N` *(No, we do not want to overwrite our production build)*

**Step 4: Deploy**
Run the final deployment command:
`firebase deploy --only hosting`

Firebase will immediately upload your `/dist` folder and provide you with a live, secure `https://` URL!
