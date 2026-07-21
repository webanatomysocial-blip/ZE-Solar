const fs = require('fs');

const files = [
    'css/hospital.css',
    'css/hospitality.css',
    'css/factories.css'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // Make sure we have a base .pad definition for desktop outside media queries
    // I'll just append it to the very end of the file to be safe, ensuring it's not overriding mobile queries by putting it before them, wait!
    // If I append it to the end, it might override the media queries. I should put it at the top, just after the initial comments.
    
    // Actually, I can insert it right after "/* ── Page-specific styles — base tokens inherited from global.css ── */"
    if (!content.includes('/* Base desktop pad */')) {
        content = content.replace(
            '/* ── Page-specific styles — base tokens inherited from global.css ── */', 
            '/* ── Page-specific styles — base tokens inherited from global.css ── */\n\n/* Base desktop pad */\n.pad { padding-block: 96px; }\n'
        );
        fs.writeFileSync(file, content);
        console.log(`Fixed desktop padding in ${file}`);
    } else {
        console.log(`${file} already has Base desktop pad`);
    }
});
