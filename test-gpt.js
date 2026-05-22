const obj = { cmd: [] };
let window = { googletag: obj };
const googletag = window.googletag;

window.googletag = { cmd: [], setConfig: function() {} };
console.log(typeof googletag.setConfig); // undefined
console.log(typeof window.googletag.setConfig); // function
