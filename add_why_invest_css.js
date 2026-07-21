const fs = require('fs');
const cssToAdd = `

/* -- WHY INVEST section image wrap -- */
.ind-why-img-wrap {
    border-radius: var(--radius);
    overflow: hidden;
}
.ind-why-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radius);
    display: block;
}
.ind-why .ind-check-list {
    margin-top: 24px;
    gap: 18px;
}
.ind-why-img-col {
    min-height: 420px;
}
`;
['css/hospital.css', 'css/hospitality.css', 'css/factories.css'].forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    if (!content.includes('WHY INVEST section image wrap')) {
        content += cssToAdd;
        fs.writeFileSync(f, content);
        console.log('Added WHY INVEST image CSS to ' + f);
    } else {
        console.log('Already exists in ' + f);
    }
});
