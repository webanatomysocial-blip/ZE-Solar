const fs = require('fs');

const files = [
    'css/hospital.css',
    'css/hospitality.css',
    'css/factories.css'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // 1. Remove duplicate NAV section
    const navStart = content.indexOf('/* ==================== NAV ==================== */');
    const heroStart = content.indexOf('/* ==================== HERO ==================== */');
    
    if (navStart !== -1 && heroStart !== -1 && navStart < heroStart) {
        content = content.substring(0, navStart) + content.substring(heroStart);
    }

    // 2. Add .pad class if missing
    if (!content.includes('.pad {')) {
        content += `\n\n/* ── Padding Utilities ── */\n.pad { padding-block: 96px; }\n@media (max-width: 1199px) { .pad { padding: 60px 20px 0 20px; } }\n`;
    }

    // 3. Edit .ind-hero padding-top
    content = content.replace('padding-top: 180px;', 'padding-top: 160px;');

    fs.writeFileSync(file, content);
    console.log(`Fixed CSS in ${file}`);
});
