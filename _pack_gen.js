// Generates lang/folgen-komplex-<lang>.json (ja skipped). Usage: node _pack_gen.js <lang>
var fs = require('fs');
var de = JSON.parse(fs.readFileSync(__dirname + '/_de.json', 'utf8'));
var lang = process.argv[2];
var NAMES = { fr: 'Français', it: 'Italiano', es: 'Español', uk: 'Українська', pt: 'Português' };
var T = require('./_pack_langs.js');
if (!T[lang]) { console.log('unknown lang ' + lang); process.exit(1); }
var msgs = T[lang];
var missing = Object.keys(de).filter(function (k) { return msgs[k] === undefined; });
var extra = Object.keys(msgs).filter(function (k) { return de[k] === undefined; });
console.log(lang + ' missing=' + (missing.length ? missing.join(',') : 'none') + ' extra=' + (extra.length ? extra.join(',') : 'none'));
fs.writeFileSync(__dirname + '/lang/folgen-komplex-' + lang + '.json', JSON.stringify({ code: lang, name: NAMES[lang], messages: msgs }, null, 2));
console.log(lang + ' written, keys=' + Object.keys(msgs).length);