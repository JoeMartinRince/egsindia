const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

const jsRule = `
    <!-- Antigravity Image Swap -->
    <script>
      (function() {
        const swapLogos = () => {
            document.querySelectorAll('img[alt="Logo"]').forEach(img => {
                if (!img.src.includes('logo.png')) {
                    img.src = '/logo.png';
                    img.srcset = '';
                    img.style.objectFit = 'contain';
                    img.style.padding = '5px';
                    img.style.width = 'auto'; // allow it to shrink
                    img.style.height = '100%'; // use full height of parent
                    img.style.maxHeight = '50px'; // reasonable max height
                    
                    const parent = img.parentNode;
                    parent.style.display = 'flex';
                    parent.style.alignItems = 'center';
                    parent.style.justifyContent = 'flex-start';
                    
                    if (!parent.querySelector('.custom-logo-text')) {
                        const span = document.createElement('span');
                        span.className = 'custom-logo-text';
                        span.innerText = 'EGS INDIA';
                        span.style.fontFamily = '"Inter", sans-serif';
                        span.style.fontWeight = '900';
                        span.style.fontSize = '26px';
                        span.style.color = '#0b1c3c';
                        span.style.letterSpacing = '-0.5px';
                        span.style.marginLeft = '12px';
                        span.style.whiteSpace = 'nowrap';
                        parent.appendChild(span);
                    }
                }
            });
            
            document.querySelectorAll('[data-framer-name="Logo Bg"]').forEach(bg => {
                const innerImg = bg.querySelector('img');
                if (innerImg && !innerImg.src.includes('logo.png')) {
                    innerImg.src = '/logo.png';
                    innerImg.srcset = '';
                    innerImg.style.width = 'auto';
                    innerImg.style.height = '100%';
                    innerImg.style.maxHeight = '50px';
                    
                    const parent = innerImg.parentNode;
                    parent.style.display = 'flex';
                    parent.style.alignItems = 'center';
                    parent.style.justifyContent = 'flex-start';
                    
                    if (!parent.querySelector('.custom-logo-text')) {
                        const span = document.createElement('span');
                        span.className = 'custom-logo-text';
                        span.innerText = 'EGS INDIA';
                        span.style.fontFamily = '"Inter", sans-serif';
                        span.style.fontWeight = '900';
                        span.style.fontSize = '26px';
                        span.style.color = '#0b1c3c';
                        span.style.letterSpacing = '-0.5px';
                        span.style.marginLeft = '12px';
                        span.style.whiteSpace = 'nowrap';
                        parent.appendChild(span);
                    }
                }
            });
        };
        
        swapLogos();
        window.addEventListener('load', swapLogos);
        const observer = new MutationObserver(swapLogos);
        observer.observe(document.body, { childList: true, subtree: true });
      })();
    </script>
`;

if (htmlContent.includes('<!-- Antigravity Image Swap -->')) {
    htmlContent = htmlContent.replace(/<!-- Antigravity Image Swap -->.*?<\/script>/s, jsRule.trim());
} else {
    htmlContent = htmlContent.replace('</body>', jsRule + '\n</body>');
}

fs.writeFileSync('index.html', htmlContent);
console.log('Successfully injected logo + text JS swap.');
