const fs = require('fs');
let code = fs.readFileSync('components/analytics/gam.tsx', 'utf8');

code = code.replace(/pubads\.setTargeting\(key, value\);/g, 'if (typeof pubads.setTargeting === "function") {\n                  pubads.setTargeting(key, value);\n                }');

fs.writeFileSync('components/analytics/gam.tsx', code);
