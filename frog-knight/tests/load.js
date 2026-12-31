/* Loads the part of the game that needs no screen. */
'use strict';
const path = require('path'); const FILES = ['core', 'heroes', 'kit', 'foes', 'battle', 'map', 'tale', 'game', 'ch1', 'ch1-tale'];
for (const f of FILES) require(path.join(__dirname, '..', 'js', f + '.js'));
module.exports = globalThis.FK; module.exports.FILES = FILES;
