const fs = require('fs');

const files = [
    'css/commercial-solar.css', 
    'css/residential-solar.css', 
    'css/solarboot.css', 
    'css/solarepc.css', 
    'css/solar-0-and-m.css'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // 1. Remove duplicate NAV section if it exists
    const navStart = content.indexOf('/* ==================== NAV ==================== */');
    const heroStart = content.indexOf('/* ==================== HERO ==================== */');
    
    if (navStart !== -1 && heroStart !== -1 && navStart < heroStart) {
        content = content.substring(0, navStart) + content.substring(heroStart);
        console.log(`Removed duplicate NAV in ${file}`);
    }

    // 2. Add Base desktop pad if missing
    if (!content.includes('/* Base desktop pad */')) {
        // Insert right after base tokens comment if it exists, otherwise prepend
        const baseTokensComment = '/* ── Page-specific styles — base tokens inherited from global.css ── */';
        const padCode = '\n\n/* Base desktop pad */\n.pad { padding-block: 96px; }\n';
        if (content.includes(baseTokensComment)) {
            content = content.replace(baseTokensComment, baseTokensComment + padCode);
        } else {
            content = padCode + content;
        }
    }

    // 3. Edit hero padding-top
    content = content.replace('padding-top: 180px;', 'padding-top: 160px;');

    fs.writeFileSync(file, content);
    console.log(`Fixed CSS padding in ${file}`);
});
