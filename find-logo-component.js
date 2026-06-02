import fs from 'fs';
import path from 'path';

const filePath = path.resolve('framerusercontent.com/sites/7MwHPeGMhJ8jHmTC1aCaXf/shared-lib.De-uY9_g.mjs');
const content = fs.readFileSync(filePath, 'utf8');

let index = 0;
let matchCount = 0;
while ((index = content.indexOf('Expert Goods & Services', index)) !== -1) {
  matchCount++;
  console.log(`\n--- Match ${matchCount} at index ${index} ---`);
  const start = Math.max(0, index - 300);
  const end = Math.min(content.length, index + 300);
  console.log(content.substring(start, end));
  index += 6;
}
