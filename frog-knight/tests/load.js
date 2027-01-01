/* Loads the part of the game that needs no screen. */
'use strict';
const path = require('path'); const FILES = ['core', 'heroes', 'kit', 'foes', 'battle', 'map', 'tale', 'game', 'ch1', 'ch1-tale', 'ch2', 'ch2-tale', 'ch3', 'ch3-tale', 'ch4', 'ch4-tale', 'ch5', 'ch5-tale', 'ch6', 'ch6-tale', 'ch7', 'ch7-tale', 'ch8', 'ch8-tale'];
for (const f of FILES) require(path.join(__dirname, '..', 'js', f + '.js'));
module.exports = globalThis.FK; module.exports.FILES = FILES;
