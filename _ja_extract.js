const fs = require('fs');
const path = require('path');
const langDir = '/home/eriks/math-lab/lang';
const tpl = JSON.parse(fs.readFileSync(path.join(langDir, 'all-en-template.json'), 'utf8'));

// 1. full trigonometrie-2 module
fs.writeFileSync(path.join(langDir, '..', '_trig2_en.json'), JSON.stringify(tpl.modules['trigonometrie-2'], null, 1));

// 2. missing keys for binom & griechisch with EN values
const missing = {};
for (const mod of ['binom', 'griechisch', 'index']) {
  const f = path.join(langDir, mod + '-ja.json');
  const data = JSON.parse(fs.readFileSync(f, 'utf8'));
  const msgs = data.messages || data.strings || {};
  const tplMsgs = tpl.modules[mod];
  const miss = {};
  for (const k of Object.keys(tplMsgs)) if (!(k in msgs)) miss[k] = tplMsgs[k];
  missing[mod] = miss;
}
fs.writeFileSync(path.join(langDir, '..', '_missing_en.json'), JSON.stringify(missing, null, 1));

// 3. grundlagen: compare strings vs template
const gja = JSON.parse(fs.readFileSync(path.join(langDir, 'grundlagen-ja.json'), 'utf8'));
const gmsgs = gja.strings || {};
const gtpl = tpl.modules['grundlagen'];
const gMissing = Object.keys(gtpl).filter(k => !(k in gmsgs));
const gExtra = Object.keys(gmsgs).filter(k => !(k in gtpl));
fs.writeFileSync(path.join(langDir, '..', '_grundlagen_diff.txt'),
  'tpl keys: ' + Object.keys(gtpl).length + ', ja keys: ' + Object.keys(gmsgs).length + '\n' +
  'MISSING (' + gMissing.length + '):\n' + JSON.stringify(gMissing, null, 1) + '\n' +
  'EXTRA (' + gExtra.length + '):\n' + JSON.stringify(gExtra, null, 1) + '\n');

console.log('EXTRACT DONE');