const fs = require('fs');
let code = fs.readFileSync('components/analytics/gam.tsx', 'utf8');
code = code.replace(/if \(typeof googletag\.setConfig === "function"\) \{[\s\S]*?\}\n/, 
  'if (typeof window.googletag.setConfig === "function") {\n              window.googletag.setConfig({ targeting });\n            } else {\n              console.warn("GAM: setConfig is not a function", window.googletag);\n              const pubads = window.googletag.pubads();\n              Object.entries(targeting).forEach(([key, value]) => {\n                pubads.setTargeting(key, value);\n              });\n            }\n');
fs.writeFileSync('components/analytics/gam.tsx', code);
