import fs from 'fs';
import path from 'path';

const indexPath = path.resolve('index.html');
let content = fs.readFileSync(indexPath, 'utf8');

// CSS injection to completely hide badge and template overlays
const cssInject = `
    <!-- Antigravity custom overlay blocker -->
    <style>
      #__framer-badge-container,
      .framer-16zry2x-container,
      [class*="16zry2x"],
      [id*="badge-container"],
      [class*="badge-container"],
      #framer-badge-container,
      #__framer-badge-container * {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        width: 0 !important;
        height: 0 !important;
      }
    </style>
`;

// JS injection to dynamically remove badge/template overlays if dynamically injected
const jsInject = `
    <!-- Antigravity dynamic overlay blocker -->
    <script>
      (function() {
        const removeOverlays = () => {
          const selectors = [
            '#__framer-badge-container',
            '.framer-16zry2x-container',
            '[class*="16zry2x"]',
            '[id*="badge-container"]',
            '[class*="badge-container"]',
            '#framer-badge-container'
          ];
          selectors.forEach(sel => {
            document.querySelectorAll(sel).forEach(el => {
              el.remove();
            });
          });
        };

        // Run immediately
        removeOverlays();

        // Run on DOM loaded
        document.addEventListener('DOMContentLoaded', removeOverlays);

        // Continuous observer to wipe them out if dynamic react components inject them later
        const observer = new MutationObserver(removeOverlays);
        observer.observe(document.documentElement, { childList: true, subtree: true });
      })();
    </script>
`;

// Inject CSS before </head>
if (content.includes('</head>')) {
  content = content.replace('</head>', `${cssInject}</head>`);
}

// Inject JS before </body>
if (content.includes('</body>')) {
  content = content.replace('</body>', `${jsInject}</body>`);
}

fs.writeFileSync(indexPath, content, 'utf8');
console.log('Successfully injected CSS/JS blocker for Framer badges and overlays in index.html');
