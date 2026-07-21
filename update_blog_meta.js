const fs = require('fs');

const files = [
    'blog.html',
    'why-hotels-should-switch-to-solar-energy.html',
    'solar-panels-for-hotels-cost-benefits-roi.html',
    'commercial-solar-solutions-for-hospitality-businesses.html',
    'hotel-rooftop-solar-installation-guide.html',
    'why-manufacturing-factories-should-switch-to-solar-energy.html',
    'industrial-solar-panels-complete-guide-for-factories.html',
    'factory-rooftop-solar-installation-guide.html',
    'industrial-solar-installation-cost-india.html',
    'why-hospitals-should-invest-in-rooftop-solar-energy.html',
    'hospital-solar-installation-cost-india.html',
    'solar-battery-storage-for-hospitals.html',
    'how-hospitals-reduce-electricity-bills-with-solar.html'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Remove blog-meta block
    content = content.replace(/<div class="blog-meta">[\s\S]*?<\/div>/g, '');
    
    // Remove post-meta-top block
    content = content.replace(/<div class="post-meta-top">[\s\S]*?<\/div>/g, '');
    
    fs.writeFileSync(file, content);
    console.log(`Updated meta in ${file}`);
});
