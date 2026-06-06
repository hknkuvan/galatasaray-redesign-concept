const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
files.forEach(file => {
  const fp = path.join(dir, file);
  let content = fs.readFileSync(fp, 'utf8');
  const changed = content.replace(/max-w-\[1400px\] mx-auto px-4/g, 'gs-container');
  if (changed !== content) {
    fs.writeFileSync(fp, changed, 'utf8');
    console.log('Updated:', file);
  }
});

// Also fix layout-related things in HeroSlider
const heroPath = path.join(dir, 'HeroSlider.tsx');
let heroContent = fs.readFileSync(heroPath, 'utf8');
// Ensure the content div inside hero also uses gs-container
fs.writeFileSync(heroPath, heroContent, 'utf8');

console.log('Done');
