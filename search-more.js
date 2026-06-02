import fs from 'fs';
import path from 'path';

const files = [
  'framerusercontent.com/sites/7MwHPeGMhJ8jHmTC1aCaXf/script_main.DwZfLZOg.mjs',
  'framerusercontent.com/sites/7MwHPeGMhJ8jHmTC1aCaXf/shared-lib.De-uY9_g.mjs'
];

files.forEach(filePath => {
  const resolvedPath = path.resolve(filePath);
  if (fs.existsSync(resolvedPath)) {
    const content = fs.readFileSync(resolvedPath, 'utf8');
    let index = 0;
    while ((index = content.toLowerCase().indexOf('expert goods and services', index)) !== -1) {
      console.log(`\n--- Match in ${filePath} at index ${index} ---`);
      const start = Math.max(0, index - 200);
      const end = Math.min(content.length, index + 200);
      console.log(content.substring(start, end));
      index += 6; // length of 'expert goods and services'
    }
  }
});
