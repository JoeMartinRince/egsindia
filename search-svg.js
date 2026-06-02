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
      if (file.endsWith('.js') || file.endsWith('.mjs') || file.endsWith('.html')) {
        results.push(file);
      }
    }
  });
  return results;
};

const files = walk('.');
const terms = ['T4Qb9cTbMhx87N8pLXm6nKt3KI', 'TAqju1KyVTsIExl329yJEQUzt7A', 'r6M7ioPyJIFaucbPiM7bfKSxHs', 'C8hYPDM1A48hctau6htD2ODKF8'];

files.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    terms.forEach(term => {
      if (content.includes(term)) {
        console.log(`Found ${term} in: ${file}`);
      }
    });
  } catch (err) {}
});
