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

const headScripts = `    <!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KP3Q6TXP');</script>
<!-- End Google Tag Manager -->
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-1FNCRR4PGZ"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-1FNCRR4PGZ');
    </script>`;

const bodyScripts = `    <!-- Google Tag Manager (noscript) -->
<noscript><iframe title="Zenith Energy Map"  src="https://www.googletagmanager.com/ns.html?id=GTM-KP3Q6TXP"
height="0" width="0" class="gtm-iframe"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // 1. Add scripts to <head> if missing
    if (!content.includes('GTM-KP3Q6TXP') && !content.includes('<noscript><iframe title="Zenith Energy Map"')) {
        content = content.replace('<head>\r\n', '<head>\r\n' + headScripts + '\r\n');
        content = content.replace('<head>\n', '<head>\n' + headScripts + '\n');
        
        content = content.replace('<body>\r\n', '<body>\r\n' + bodyScripts + '\r\n');
        content = content.replace('<body>\n', '<body>\n' + bodyScripts + '\n');
    }

    // 2. Fix the logo href
    content = content.replace('<a href="#hero" class="nav-logo">', '<a href="home.html" class="nav-logo">');

    // 3. Mark blog as active in the nav
    if (file === 'blog.html') {
        content = content.replace('<a href="blog.html">Blog</a>', '<a href="blog.html" class="active">Blog</a>');
    }

    fs.writeFileSync(file, content);
    console.log(`Fixed headers in ${file}`);
});
