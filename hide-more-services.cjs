const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

const jsRule = `
    <!-- Antigravity Duplicate More Services Fix -->
    <script>
      (function() {
        const hideDuplicate = () => {
            const pTags = Array.from(document.querySelectorAll('p')).filter(p => p.innerText && p.innerText.trim() === 'More Services');
            const buttons = new Set();
            pTags.forEach(p => {
                const btn = p.closest('a');
                if (btn) buttons.add(btn);
            });
            const btnArray = Array.from(buttons);
            // Hide the first one if there are exactly two (or more) visible at the same place
            if (btnArray.length > 1) {
                // To make sure they are the duplicate ones, we can just hide the first one
                btnArray[0].style.display = 'none';
            }
        };
        
        hideDuplicate();
        window.addEventListener('load', hideDuplicate);
        const observer = new MutationObserver(hideDuplicate);
        observer.observe(document.body, { childList: true, subtree: true });
      })();
    </script>
`;

if (htmlContent.includes('<!-- Antigravity Duplicate More Services Fix -->')) {
    htmlContent = htmlContent.replace(/<!-- Antigravity Duplicate More Services Fix -->.*?<\/script>/s, jsRule.trim());
} else {
    htmlContent = htmlContent.replace('</body>', jsRule + '\n</body>');
}

fs.writeFileSync('index.html', htmlContent);
console.log('Successfully injected JS to hide duplicate More Services button securely.');
