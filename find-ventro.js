import fs from 'fs';
import path from 'path';

const walk = (dir) => {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!file.includes('node_modules') && !file.includes('.git')) {
        results = results.concat(walk(file));
      }
    } else {
      if (file.endsWith('.js') || file.endsWith('.mjs') || file.endsWith('.html') || file.endsWith('.css')) {
        results.push(file);
      }
    }
  });
  return results;
};

const files = walk('.');
console.log(`Found ${files.length} code files to search.`);

files.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    if (content.toLowerCase().includes('expert goods and services')) {
      console.log(`Found "Expert Goods & Services" in: ${file}`);
      // Find line number or surrounding text
      const lines = content.split('\n');
      lines.forEach((line, idx) => {
        if (line.toLowerCase().includes('expert goods and services')) {
          console.log(`  Line ${idx + 1}: ${line.substring(0, 150)}...`);
        }
      });
    }
  } catch (err) {
    // Ignore read errors
  }
});
