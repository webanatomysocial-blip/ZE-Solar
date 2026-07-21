const fs = require('fs');

const mappings = [
    { file: 'blog.html', replaces: [
        { find: '<img src="images/solar-epc-banner.jpg" alt="Commercial Solar Installation for Hotels">', replace: '<img src="images/Blog1.jpeg" alt="Commercial Solar Installation for Hotels">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Solar Panels for Hotels Cost and ROI">', replace: '<img src="images/Blog2.jpeg" alt="Solar Panels for Hotels Cost and ROI">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Commercial Solar Solutions for Hospitality Businesses">', replace: '<img src="images/Blog 3.jpeg" alt="Commercial Solar Solutions for Hospitality Businesses">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Hotel Rooftop Solar Installation Guide">', replace: '<img src="images/Blog 4.jpeg" alt="Hotel Rooftop Solar Installation Guide">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Why Manufacturing Factories Should Switch to Solar Energy">', replace: '<img src="images/Blog 5.jpeg" alt="Why Manufacturing Factories Should Switch to Solar Energy">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Industrial Solar Panels Complete Guide for Factories">', replace: '<img src="images/Blog 6.jpeg" alt="Industrial Solar Panels Complete Guide for Factories">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Factory Rooftop Solar Installation Guide">', replace: '<img src="images/Blog 7.jpeg" alt="Factory Rooftop Solar Installation Guide">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Industrial Solar Installation Cost in India">', replace: '<img src="images/Blog 8.jpeg" alt="Industrial Solar Installation Cost in India">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Why Hospitals Should Invest in Rooftop Solar Energy">', replace: '<img src="images/Blog 9.jpeg" alt="Why Hospitals Should Invest in Rooftop Solar Energy">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Hospital Solar Installation Cost in India">', replace: '<img src="images/Blog 10.jpeg" alt="Hospital Solar Installation Cost in India">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="Solar + Battery Storage for Hospitals">', replace: '<img src="images/Blog 11.jpeg" alt="Solar + Battery Storage for Hospitals">' },
        { find: '<img src="images/solar-epc-banner.jpg" alt="How Hospitals Reduce Electricity Bills with Solar">', replace: '<img src="images/Blog 12.jpeg" alt="How Hospitals Reduce Electricity Bills with Solar">' }
    ]},
    { file: 'why-hotels-should-switch-to-solar-energy.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog1.jpeg' }]},
    { file: 'solar-panels-for-hotels-cost-benefits-roi.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog2.jpeg' }]},
    { file: 'commercial-solar-solutions-for-hospitality-businesses.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 3.jpeg' }]},
    { file: 'hotel-rooftop-solar-installation-guide.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 4.jpeg' }]},
    { file: 'why-manufacturing-factories-should-switch-to-solar-energy.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 5.jpeg' }]},
    { file: 'industrial-solar-panels-complete-guide-for-factories.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 6.jpeg' }]},
    { file: 'factory-rooftop-solar-installation-guide.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 7.jpeg' }]},
    { file: 'industrial-solar-installation-cost-india.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 8.jpeg' }]},
    { file: 'why-hospitals-should-invest-in-rooftop-solar-energy.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 9.jpeg' }]},
    { file: 'hospital-solar-installation-cost-india.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 10.jpeg' }]},
    { file: 'solar-battery-storage-for-hospitals.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 11.jpeg' }]},
    { file: 'how-hospitals-reduce-electricity-bills-with-solar.html', replaces: [{ find: 'images/solar-epc-banner.jpg', replace: 'images/Blog 12.jpeg' }]}
];

mappings.forEach(m => {
    let content = fs.readFileSync(m.file, 'utf8');
    m.replaces.forEach(r => {
        content = content.replace(r.find, r.replace);
    });
    fs.writeFileSync(m.file, content);
    console.log(`Updated ${m.file}`);
});
