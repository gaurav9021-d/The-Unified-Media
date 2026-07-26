const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const webSiteDir = path.join(rootDir, 'web-site');
const newWebsiteDir = path.join(webSiteDir, 'new_website');

console.log("Starting restructuring process...");

// 1. Delete unwanted root files and folders
const rootFiles = fs.readdirSync(rootDir);
rootFiles.forEach(file => {
  if (file === 'web-site' || file === 'vercel.json' || file === '.git' || file === 'restructure.js') return;
  const fullPath = path.join(rootDir, file);
  try {
    fs.rmSync(fullPath, { recursive: true, force: true });
    console.log(`Deleted: ${file}`);
  } catch(e) {
    console.error(`Could not delete ${file}`, e.message);
  }
});

// 2. Delete unwanted folders inside web-site
if (fs.existsSync(webSiteDir)) {
  const webSiteFiles = fs.readdirSync(webSiteDir);
  webSiteFiles.forEach(file => {
    if (file === 'new_website') return;
    const fullPath = path.join(webSiteDir, file);
    try {
      fs.rmSync(fullPath, { recursive: true, force: true });
      console.log(`Deleted: web-site/${file}`);
    } catch(e) {
      console.error(`Could not delete web-site/${file}`, e.message);
    }
  });
}

// 3. Delete the nested .git folder inside new_website
const nestedGit = path.join(newWebsiteDir, '.git');
if (fs.existsSync(nestedGit)) {
  try {
    fs.rmSync(nestedGit, { recursive: true, force: true });
    console.log(`Deleted nested .git repository to prevent conflicts.`);
  } catch (e) {
    console.error(`Could not delete nested .git`, e.message);
  }
}

// 4. Move all files from new_website to root
if (fs.existsSync(newWebsiteDir)) {
  const newWebFiles = fs.readdirSync(newWebsiteDir);
  newWebFiles.forEach(file => {
    const oldPath = path.join(newWebsiteDir, file);
    const newPath = path.join(rootDir, file);
    try {
      fs.renameSync(oldPath, newPath);
      console.log(`Moved: ${file} to root`);
    } catch (e) {
      console.error(`Could not move ${file}`, e.message);
    }
  });
  
  // 5. Delete the now empty web-site directory
  try {
    fs.rmSync(webSiteDir, { recursive: true, force: true });
    console.log(`Deleted empty web-site folder`);
  } catch (e) {
    console.error(`Could not delete web-site folder`, e.message);
  }
} else {
  console.log("new_website directory not found! It may have already been moved.");
}

console.log('Restructuring complete!');
