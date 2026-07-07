const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

if (htmlContent.includes('<!-- Antigravity Duplicate Button Fix -->')) {
    htmlContent = htmlContent.replace(/<!-- Antigravity Duplicate Button Fix -->.*?<\/style>/s, '');
    fs.writeFileSync('index.html', htmlContent);
    console.log('Successfully reverted the duplicate button fix.');
} else {
    console.log('No duplicate button fix found to revert.');
}
