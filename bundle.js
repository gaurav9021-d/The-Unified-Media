import fs from 'fs';
import path from 'path';

const filesToBundle = [
  'package.json',
  'vite.config.js',
  'eslint.config.js',
  'index.html',
  'src/main.jsx',
  'src/App.jsx',
  'src/firebase.js',
  'src/App.css',
  'src/index.css',
  'src/hooks/useScrollReveal.js',
  'src/components/About.jsx',
  'src/components/Contact.jsx',
  'src/components/DomainProjects.jsx',
  'src/components/Footer.jsx',
  'src/components/Hero.jsx',
  'src/components/Navbar.jsx',
  'src/components/Portfolio.jsx',
  'src/components/Pricing.jsx',
  'src/components/Services.jsx',
  'src/components/Stats.jsx',
  'src/components/Team.jsx'
];

const outputFile = 'all_website_code.txt';

let bundledCode = '';

filesToBundle.forEach(file => {
  try {
    const content = fs.readFileSync(path.join(process.cwd(), file), 'utf8');
    bundledCode += `\n\n======================================================\n`;
    bundledCode += `FILE: ${file}\n`;
    bundledCode += `======================================================\n\n`;
    bundledCode += content;
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message);
  }
});

fs.writeFileSync(path.join(process.cwd(), outputFile), bundledCode, 'utf8');
console.log(`Successfully bundled ${filesToBundle.length} files into ${outputFile}`);
