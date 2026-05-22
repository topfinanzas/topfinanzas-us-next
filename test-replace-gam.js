const fs = require('fs');
let code = fs.readFileSync('components/analytics/gam.tsx', 'utf8');

// Replace googletag.* calls to use window.googletag.* where applicable
code = code.replace(/googletag\.pubads\(\)\.enableSingleRequest\(\);/g, 'window.googletag.pubads().enableSingleRequest();');
code = code.replace(/googletag\.enableServices\(\);/g, 'window.googletag.enableServices();');

// Also update definitions:
code = code.replace(/setTargeting: \(key: string, value: string \| string\[\]\) => void;/, 
                    'setTargeting?: (key: string, value: string | string[]) => void;');

fs.writeFileSync('components/analytics/gam.tsx', code);
