const fs = require('fs');

// 1. Remove 30+ years of experience badge
const industriesHtmlFiles = ['hospital.html', 'hospitality.html', 'factories.html'];
industriesHtmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Use regex to remove the <div class="ind-why-badge">...</div>
    content = content.replace(/<div class="ind-why-badge">[\s\S]*?<\/div>\s*<\/div>/g, '</div>');
    // Actually the badge is inside ind-why-img-wrap, so replacing the badge only:
    content = content.replace(/<div class="ind-why-badge">[\s\S]*?<\/div>/g, '');
    
    fs.writeFileSync(file, content);
    console.log(`Removed 30+ badge from ${file}`);
});

// 2. Add 20px border radius to all images in industries and services CSS
const cssFiles = [
    'css/hospital.css',
    'css/hospitality.css',
    'css/factories.css',
    'css/commercial-solar.css',
    'css/residential-solar.css',
    'css/solarboot.css',
    'css/solarepc.css',
    'css/solar-0-and-m.css'
];

cssFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    const rule = `
/* Global Image Border Radius for Inner Pages */
img:not(.ic):not(.nav-logo img):not(.nav-links img):not(.btn img):not(.faq-icon) {
    border-radius: 20px !important;
}
.ind-why-img-wrap, .ind-hero-image img, .epc-card-img, .epc-hero-image img, .post-featured-img {
    border-radius: 20px !important;
}
`;
    
    if (!content.includes('/* Global Image Border Radius for Inner Pages */')) {
        content += rule;
        fs.writeFileSync(file, content);
        console.log(`Added 20px border radius to ${file}`);
    }
});
