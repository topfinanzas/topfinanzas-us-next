const obj = { cmd: [] };
let window = { googletag: obj };
const googletag = window.googletag;

// GPT augments it
window.googletag.setConfig = function() {};
console.log(typeof googletag.setConfig); // function
console.log(typeof window.googletag.setConfig); // function
