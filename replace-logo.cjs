const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

// Insert a CSS rule right before </head> to replace the Logo image with text
const cssRule = `
    <!-- Antigravity Logo Replacement -->
    <style>
      a[data-framer-name="Logo"] img, 
      [data-framer-name="Logo Bg"] img {
          display: none !important;
      }
      
      a[data-framer-name="Logo"]::after,
      [data-framer-name="Logo Bg"]::after {
          content: "EGS INDIA";
          font-family: "Inter", sans-serif;
          font-weight: 800;
          font-size: 24px;
          color: #0b1c3c;
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
          height: 100%;
          padding-left: 10px;
      }
    </style>
`;

if (!htmlContent.includes('Antigravity Logo Replacement')) {
    htmlContent = htmlContent.replace('</head>', cssRule + '\n</head>');
    fs.writeFileSync('index.html', htmlContent);
    console.log('Successfully injected logo CSS override.');
} else {
    // If it exists, let's update it
    htmlContent = htmlContent.replace(/<!-- Antigravity Logo Replacement -->.*?<\/style>/s, cssRule.trim());
    fs.writeFileSync('index.html', htmlContent);
    console.log('Successfully updated logo CSS override.');
}
