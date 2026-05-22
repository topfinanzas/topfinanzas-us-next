const fs = require('fs');
let code = fs.readFileSync('components/analytics/gam.tsx', 'utf8');

code = code.replace(/window\.googletag\.pubads\(\)/g, 'googletag.pubads()');
code = code.replace(/window\.googletag\.enableServices\(\)/g, 'googletag.enableServices()');
code = code.replace(/window\.googletag\.setConfig/g, 'googletag.setConfig');

fs.writeFileSync('components/analytics/gam.tsx', code);
