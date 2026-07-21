const fs = require('fs');

const files = [
    'hospital.html',
    'hospitality.html',
    'factories.html'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // Add Blog link if it's missing in nav
    if (!content.includes('<a href="blog.html">Blog</a>') && !content.includes('<a href="blog.html" class="active">Blog</a>')) {
        content = content.replace('<a href="industries.html" class="active">Industries</a>', '<a href="industries.html" class="active">Industries</a>\n                  <a href="blog.html">Blog</a>');
    }

    fs.writeFileSync(file, content);
    console.log(`Fixed headers in ${file}`);
});
