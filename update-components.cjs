const fs = require('fs');

const files = [
  'src/components/FeaturedProperty.jsx',
  'src/components/Philosophy.jsx',
  'src/components/FeaturedProjects.jsx',
  'src/components/ExploreLocations.jsx',
  'src/components/WhyChooseUs.jsx',
  'src/components/FinalCTA.jsx'
];

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/bg-background/g, 'bg-black/30'); // Add a slight dark overlay so text is readable
  fs.writeFileSync(f, content);
});

let appContent = fs.readFileSync('src/App.jsx', 'utf8');
appContent = appContent.replace('bg-background', 'bg-transparent');
fs.writeFileSync('src/App.jsx', appContent);

console.log("Updated backgrounds");
