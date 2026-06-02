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

// We want to completely replace the previous script tag if it exists, or just read the clean file.
// The clean file has standard scripts. We can just append/inject our code before </body>.
let content = fs.readFileSync(indexPath, 'utf8');

// If there was an older blocker script, let's remove it to avoid duplicates
content = content.replace(/<!-- Antigravity Brand and Logo Replacer -->[\s\S]*?<\/script>/, '');

const brandScript = `
    <!-- Antigravity Brand and Logo Replacer -->
    <script>
      (function() {
        const replaceBrandAndLogos = () => {
          // 1. Replace favicons and apple touch icons
          document.querySelectorAll('link[rel*="icon"]').forEach(el => {
            el.href = '/logo.png';
          });

          // 2. Replace all instances of text "Expert Goods & Services" with "Expert Goods & Services"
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

          // 5. Replace any branding element (links, divs, spans) in the top-left area that contains SVGs
          const elements = document.querySelectorAll('a, div, span');
          elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            // Logo is at the top-left (x < 200, y < 120), has size, and contains SVGs
            if (rect.top < 120 && rect.left < 200 && rect.width > 0 && rect.height > 0) {
              const svgs = el.querySelectorAll('svg');
              if (svgs.length > 0) {
                // If it already has our logo, skip
                if (el.querySelector('img[src="/logo.png"]')) return;
                
                // Clear inline SVG elements and replace them entirely with our brand logo image
                el.innerHTML = '';
                const newImg = document.createElement('img');
                newImg.src = '/logo.png';
                newImg.style.height = '42px';
                newImg.style.width = 'auto';
                newImg.style.objectFit = 'contain';
                el.appendChild(newImg);
              }
            }
          });

          // 6. Replace SVGs in footer with the logo
          const footerSVGs = document.querySelectorAll('footer svg, [class*="footer"] svg');
          footerSVGs.forEach(svg => {
            if (svg.querySelector('img[src="/logo.png"]')) return;
            const newImg = document.createElement('img');
            newImg.src = '/logo.png';
            newImg.style.height = '48px';
            newImg.style.width = 'auto';
            newImg.style.objectFit = 'contain';
            svg.replaceWith(newImg);
          });
        };

        // Run immediately
        replaceBrandAndLogos();

        // Run on DOMContentLoaded
        document.addEventListener('DOMContentLoaded', replaceBrandAndLogos);

        // Run on window load
        window.addEventListener('load', replaceBrandAndLogos);

        // Continuous observer to ensure dynamically loaded React elements get updated
        const observer = new MutationObserver(replaceBrandAndLogos);
        observer.observe(document.documentElement, { childList: true, subtree: true });
      })();
    </script>
`;

if (content.includes('</body>')) {
  content = content.replace('</body>', `${brandScript}</body>`);
}

fs.writeFileSync(indexPath, content, 'utf8');
console.log('Successfully injected branding replacement script in index.html');
