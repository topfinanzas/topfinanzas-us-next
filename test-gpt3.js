const obj = { cmd: [] };
let window = { googletag: obj };

// simulated GPT
(function(w) {
  const old = w.googletag;
  w.googletag = {
    cmd: old.cmd,
    pubads: () => ({ setTargeting: () => console.log("setTargeting called") })
  };
})(window);

console.log("obj.pubads exists?", !!obj.pubads);
console.log("window.googletag.pubads exists?", !!window.googletag.pubads);
