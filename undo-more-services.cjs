const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

// Remove the JS block we added
if (htmlContent.includes('<!-- Antigravity Duplicate More Services Fix -->')) {
    htmlContent = htmlContent.replace(/<!-- Antigravity Duplicate More Services Fix -->.*?<\/script>/s, '');
    fs.writeFileSync('index.html', htmlContent);
    console.log('Successfully removed the Javascript fix for duplicate More Services button.');
} else {
    console.log('Javascript fix not found, nothing to undo.');
}
