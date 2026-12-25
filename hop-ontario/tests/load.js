/* Loads the rules of Hop Ontario without a browser. Used by tests/run.js and tools/playtest.js. */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = function load() {
  const sb = { console, Math, DataView, ArrayBuffer, JSON };
  sb.globalThis = sb; vm.createContext(sb);
  for (const f of ['core', 'stages', 'game', 'bot', 'map-data', 'map'].filter((n) => fs.existsSync(path.join(__dirname, '..', 'js', n + '.js')))) { const file = path.join(__dirname, '..', 'js', f + '.js'); vm.runInContext(fs.readFileSync(file, 'utf8'), sb, { filename: file }); }
  return sb.HO;
};
