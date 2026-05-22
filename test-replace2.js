const fs = require('fs');
let code = fs.readFileSync('components/analytics/gam.tsx', 'utf8');
code = code.replace(/googletag\.pubads\(\)/g, 'window.googletag.pubads()');
code = code.replace(/googletag\.enableServices\(\)/g, 'window.googletag.enableServices()');
code = code.replace(/googletag\.cmd/g, 'window.googletag.cmd');
code = code.replace(/googletag\.display/g, 'window.googletag.display');
fs.writeFileSync('components/analytics/gam.tsx', code);
