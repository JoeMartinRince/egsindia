import fs from 'fs';
import path from 'path';

const indexPath = path.resolve('index.html');

// Read file as buffer to check encoding
const buffer = fs.readFileSync(indexPath);

// Check if UTF-16 LE (starts with 0xFFFE) or UTF-16 BE (starts with 0xFEFF)
let encoding = 'utf8';
if (buffer[0] === 0xff && buffer[1] === 0xfe) {
  encoding = 'utf16le';
} else if (buffer[0] === 0xfe && buffer[1] === 0xff) {
  encoding = 'utf16be'; // Node doesn't support utf16be natively, but rare on Windows
}

console.log(`Detected encoding: ${encoding}`);

let content = buffer.toString(encoding);

// Perform replacements
const replacements = [
  { search: /https:\/\/framerusercontent\.com\//g, replace: '/framerusercontent.com/' },
  { search: /https:\/\/app\.framerstatic\.com\//g, replace: '/app.framerstatic.com/' },
  { search: /https:\/\/fonts\.gstatic\.com\//g, replace: '/fonts.gstatic.com/' },
  { search: /https:\/\/framer\.com\//g, replace: '/framer.com/' },
  { search: /https:\/\/events\.framer\.com\//g, replace: '/events.framer.com/' }
];

let replacedCount = 0;
replacements.forEach(({ search, replace }) => {
  const matches = content.match(search);
  if (matches) {
    replacedCount += matches.length;
    content = content.replace(search, replace);
  }
});

console.log(`Replaced ${replacedCount} occurrences.`);

// Write back as UTF-8 (it's standard for Vite)
fs.writeFileSync(indexPath, content, 'utf8');
console.log('Successfully wrote index.html in UTF-8');
