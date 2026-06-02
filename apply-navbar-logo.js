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

// 3. Inject CSS and JS into index.html to target ONLY the top-left navigation logo and swap it seamlessly
const indexPath = path.resolve('index.html');
let content = fs.readFileSync(indexPath, 'utf8');

// If there was an older brand style or script, let's remove it to avoid conflicts
content = content.replace(/<!-- Antigravity Brand and Logo Styles -->[\s\S]*?<\/style>/, '');
content = content.replace(/<!-- Antigravity Brand and Logo Replacer -->[\s\S]*?<\/script>/, '');

const navLogoStyle = `
    <!-- Antigravity Brand and Logo Styles -->
    <style>
      /* Hide ONLY the top-left logo SVGs/outlines across all viewpoints. Keeping them in DOM to prevent React crashes */
      .framer-18lsnlm svg,
      .framer-18lsnlm [data-framer-component-type="Text"],
      [id*="logo"] svg,
      [class*="logo"] svg,
      [class*="brand"] svg {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        width: 0 !important;
        height: 0 !important;
      }
    </style>
`;

const navLogoScript = `
    <!-- Antigravity Brand and Logo Replacer -->
    <script>
      (function() {
        const replaceNavLogo = () => {
          // 1. Replace favicons
          document.querySelectorAll('link[rel*="icon"]').forEach(el => {
            el.href = '/logo.png';
          });

          // 2. Target any branding link/container in the top-left area on ALL breakpoints
          // We search for elements close to the top-left of the screen that contain SVGs (representing the brand logo)
          const logoLinks = document.querySelectorAll('header a, nav a, [class*="nav"] a, [class*="header"] a, [class*="logo"] a, a[href="/"], a[href="#"], .framer-18lsnlm');
          logoLinks.forEach(link => {
            const rect = link.getBoundingClientRect();
            // Checking if the bounding rectangle is at the top left of the viewport (x < 200, y < 100) and has layout
            if (rect.top < 100 && rect.left < 200 && rect.width > 0 && rect.height > 0) {
              const svgs = link.querySelectorAll('svg');
              if (svgs.length > 0) {
                // Safely hide all inline logo SVGs inside the branding container via inline style
                svgs.forEach(svg => {
                  svg.style.display = 'none';
                  svg.style.visibility = 'hidden';
                  svg.style.width = '0';
                  svg.style.height = '0';
                });
                
                // If it already contains our logo image, skip to prevent duplicates
                if (link.querySelector('img[src="/logo.png"]')) return;
                
                const newImg = document.createElement('img');
                newImg.src = '/logo.png';
                
                // Set the exact height to match original header logo (40px)
                newImg.style.height = '40px';
                newImg.style.width = 'auto';
                newImg.style.objectFit = 'contain';
                newImg.style.display = 'inline-block';
                newImg.style.verticalAlign = 'middle';
                
                link.appendChild(newImg);
              }
            }
          });
        };

        // Run immediately
        replaceNavLogo();

        // Run on DOMContentLoaded
        document.addEventListener('DOMContentLoaded', replaceNavLogo);

        // Run on window load
        window.addEventListener('load', replaceNavLogo);

        // Continuous observer to ensure dynamically loaded React elements get updated safely without crashes
        const observer = new MutationObserver(replaceNavLogo);
        observer.observe(document.documentElement, { childList: true, subtree: true });
      })();
    </script>
`;

if (content.includes('</head>')) {
  content = content.replace('</head>', `${navLogoStyle}</head>`);
}

if (content.includes('</body>')) {
  content = content.replace('</body>', `${navLogoScript}</body>`);
}

fs.writeFileSync(indexPath, content, 'utf8');
console.log('Successfully injected robust navbar-only branding style and script in index.html');
