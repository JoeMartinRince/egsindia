const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

// Replace all instances of href="./contact.html" or href="./contact" with href="#custom-contact"
htmlContent = htmlContent.replace(/href="\.\/contact\.html"/g, 'href="#custom-contact"');
htmlContent = htmlContent.replace(/href="\.\/contact"/g, 'href="#custom-contact"');

fs.writeFileSync('index.html', htmlContent);
console.log('Fixed Contact links in index.html');
