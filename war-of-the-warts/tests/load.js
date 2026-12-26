/* Loads the rules of War of the Warts without a browser. Used by tests/run.js and tools/playtest.js. */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = function load(more = []) {
  const sb = { console, Math, JSON }; sb.globalThis = sb; vm.createContext(sb);
  for (const f of ['core', 'rigs', 'kinds', 'game', 'minds', 'missions', 'bot', ...more]) { const file = path.join(__dirname, '..', 'js', f + '.js'); vm.runInContext(fs.readFileSync(file, 'utf8'), sb, { filename: file }); }
  return Object.assign(sb.WW, { FF: sb.FF });
};
