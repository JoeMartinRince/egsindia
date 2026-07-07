const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

const cssRule = `
    <!-- Antigravity Duplicate Button Fix -->
    <style>
      a[data-framer-name="Hero Button"] {
          display: none !important;
      }
    </style>
`;

if (htmlContent.includes('<!-- Antigravity Duplicate Button Fix -->')) {
    htmlContent = htmlContent.replace(/<!-- Antigravity Duplicate Button Fix -->.*?<\/style>/s, cssRule.trim());
} else {
    htmlContent = htmlContent.replace('</head>', cssRule + '\n</head>');
}

fs.writeFileSync('index.html', htmlContent);
console.log('Successfully injected CSS to hide duplicate More Services button.');
