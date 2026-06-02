import fs from 'fs';
import path from 'path';

const logoSrc = 'C:/Users/FEBIN/.gemini/antigravity-ide/brain/5685e02b-c635-415f-9629-6d7b9923580f/media__1780337599059.png';
const logoDest = path.resolve('logo.png');

// 1. Copy logo to root as logo.png
fs.copyFileSync(logoSrc, logoDest);
console.log('Copied new logo to root as logo.png');

// 2. Overwrite physical SVG/PNG logo files in framerusercontent.com/images
const imagesToOverwrite = [
  'framerusercontent.com/images/C8hYPDM1A48hctau6htD2ODKF8.png',
  'framerusercontent.com/images/T4Qb9cTbMhx87N8pLXm6nKt3KI.svg',
  'framerusercontent.com/images/TAqju1KyVTsIExl329yJEQUzt7A.svg',
  'framerusercontent.com/images/r6M7ioPyJIFaucbPiM7bfKSxHs.svg'
];

imagesToOverwrite.forEach(img => {
  const resolvedImg = path.resolve(img);
  if (fs.existsSync(resolvedImg)) {
    fs.copyFileSync(logoSrc, resolvedImg);
    console.log(`Overwrote physical asset: ${img}`);
  }
});

// 3. Inject dynamic replacement JS and style in index.html to ensure 100% replacement in the DOM
const indexPath = path.resolve('index.html');
let content = fs.readFileSync(indexPath, 'utf8');

// If there was an older brand script, let's remove it to avoid duplicates
content = content.replace(/<!-- Antigravity Brand and Logo Replacer -->[\s\S]*?<\/script>/, '');

const brandStyle = `
    <!-- Antigravity Brand and Logo Styles -->
    <style>
      /* Hide original header and footer logo SVGs but KEEP them in the DOM to prevent React removeChild crash */
      a[href*="expert-goods-and-services.framer.website"] svg,
      a[href="/"] svg,
      a[href="#"] svg,
      [class*="logo"] svg,
      [class*="brand"] svg,
      header svg,
      footer svg,
      [class*="footer"] svg {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        width: 0 !important;
        height: 0 !important;
      }
    </style>
`;

const brandScript = `
    <!-- Antigravity Brand and Logo Replacer -->
    <script>
      (function() {
        const replaceBrandAndLogos = () => {
          // 1. Replace favicons and apple touch icons
          document.querySelectorAll('link[rel*="icon"]').forEach(el => {
            el.href = '/logo.png';
          });

          // 2. Replace all instances of text "Expert Goods & Services" with "Expert Goods & Services" (for SEO and meta)
          const replaceText = (node) => {
            if (node.nodeType === Node.TEXT_NODE) {
              if (node.nodeValue.includes('Expert Goods & Services')) {
                node.nodeValue = node.nodeValue.replace(/Expert Goods & Services/g, 'Expert Goods & Services');
              }
            } else {
              if (node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') {
                for (let child of node.childNodes) {
                  replaceText(child);
                }
              }
            }
          };
          replaceText(document.body);

          // 3. Replace document title
          if (document.title.includes('Expert Goods & Services')) {
            document.title = document.title.replace(/Expert Goods & Services/g, 'Expert Goods & Services');
          }

          // 4. Find and replace logo images
          const logoPatterns = ['T4Qb9cTbMhx87N8pLXm6nKt3KI', 'TAqju1KyVTsIExl329yJEQUzt7A', 'r6M7ioPyJIFaucbPiM7bfKSxHs', 'C8hYPDM1A48hctau6htD2ODKF8'];
          document.querySelectorAll('img').forEach(img => {
            if (logoPatterns.some(pat => img.src.includes(pat))) {
              img.src = '/logo.png';
            }
          });

          // 5. Append new logo image next to SVGs inside branding containers
          // We target any links at the top-left or branding blocks
          const logoLinks = document.querySelectorAll('a[href="/"], a[href="#"], [class*="logo"] a, [class*="brand"] a, header a, footer a');
          logoLinks.forEach(link => {
            const svgs = link.querySelectorAll('svg');
            if (svgs.length > 0) {
              if (link.querySelector('img[src="/logo.png"]')) return;
              
              const newImg = document.createElement('img');
              newImg.src = '/logo.png';
              
              // Set the exact height to match original header logo (about 36px is standard and fits perfectly)
              newImg.style.height = '36px';
              newImg.style.width = 'auto';
              newImg.style.objectFit = 'contain';
              newImg.style.display = 'inline-block';
              newImg.style.verticalAlign = 'middle';
              
              link.appendChild(newImg);
            }
          });
        };

        // Run immediately
        replaceBrandAndLogos();

        // Run on DOMContentLoaded
        document.addEventListener('DOMContentLoaded', replaceBrandAndLogos);

        // Run on window load
        window.addEventListener('load', replaceBrandAndLogos);

        // Continuous observer to ensure dynamically loaded React elements get updated without React crashes
        const observer = new MutationObserver(replaceBrandAndLogos);
        observer.observe(document.documentElement, { childList: true, subtree: true });
      })();
    </script>
`;

if (content.includes('</head>')) {
  content = content.replace('</head>', `${brandStyle}</head>`);
}

if (content.includes('</body>')) {
  content = content.replace('</body>', `${brandScript}</body>`);
}

fs.writeFileSync(indexPath, content, 'utf8');
console.log('Successfully injected perfect branding styles and script in index.html');
