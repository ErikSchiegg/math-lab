const fs = require('fs');
const path = require('path');
const langDir = '/home/eriks/math-lab/lang';
const tpl = JSON.parse(fs.readFileSync(path.join(langDir, 'all-en-template.json'), 'utf8'));
const out = [];

const jaFiles = fs.readdirSync(langDir).filter(f => f.endsWith('-ja.json')).sort();
out.push('JA FILES (' + jaFiles.length + '): ' + jaFiles.join(', '));

// modules in template without ja file
for (const mod of Object.keys(tpl.modules)) {
  if (!jaFiles.includes(mod + '-ja.json')) out.push('NO JA FILE for template module: ' + mod);
}

// validate JSON + compare keys
for (const f of jaFiles) {
  const mod = f.replace('-ja.json', '');
  let data;
  try {
    data = JSON.parse(fs.readFileSync(path.join(langDir, f), 'utf8'));
  } catch (e) {
    out.push('\n### ' + f + ': INVALID JSON: ' + e.message);
    continue;
  }
  const msgs = data.messages || data.strings || {};
  out.push('\n### ' + f + ' (code=' + data.code + ', name=' + data.name + ', field=' + (data.messages ? 'messages' : (data.strings ? 'strings' : 'NONE')) + ', keys=' + Object.keys(msgs).length + ')');
  const tplMsgs = tpl.modules[mod];
  if (!tplMsgs) { out.push('  NO TEMPLATE MODULE'); continue; }
  const tplKeys = Object.keys(tplMsgs);
  const missing = tplKeys.filter(k => !(k in msgs));
  const extra = Object.keys(msgs).filter(k => !(k in tplMsgs));
  out.push('  template keys: ' + tplKeys.length + ', ja keys: ' + Object.keys(msgs).length);
  if (missing.length) out.push('  MISSING (' + missing.length + '): ' + JSON.stringify(missing));
  if (extra.length) out.push('  EXTRA: ' + JSON.stringify(extra));
}

// scan for leftover non-Japanese strings
const suspects = [];
const KNOWN_BAD = /\b(apercu|aperçu|Formules|tableaux|Niveau|Übersicht|Stufe|Lösung|loesung|Richtig|Falsch|Hinweis|Weiter|Zurück|zurueck|Prüfen|pruefen|Beispiel|Wahr|Aufgabe|richtig|falsch|hinweis|weiter|zurück|prüfen|beispiel|wahr|aufgabe|overzicht|pagina|bladzijde)\b/i;
for (const f of jaFiles) {
  let data;
  try { data = JSON.parse(fs.readFileSync(path.join(langDir, f), 'utf8')); } catch (e) { continue; }
  const msgs = data.messages || data.strings || {};
  for (const [k, v] of Object.entries(msgs)) {
    if (typeof v !== 'string') continue;
    const reasons = [];
    if (KNOWN_BAD.test(v)) reasons.push('known-bad-word');
    // pure-latin string with no kana/kanji at all (likely untranslated)
    const hasJP = /[\u3040-\u30ff\u4e00-\u9fff]/.test(v);
    const hasLatinWord = /[A-Za-z]{3,}/.test(v.replace(/<[^>]*>|&[a-z]+;|\{[^}]*\}/g, ' '));
    if (!hasJP && hasLatinWord && v.trim().length > 2) reasons.push('no-JP-chars');
    if (reasons.length) suspects.push('  ' + f + ' :: ' + k + ' [' + reasons.join(',') + '] :: ' + JSON.stringify(v).slice(0, 140));
  }
}
out.push('\n### SUSPICIOUS VALUES (' + suspects.length + ') ###');
out.push(suspects.length ? suspects.join('\n') : '  none');

fs.writeFileSync(path.join(langDir, '..', '_ja_check.txt'), out.join('\n'));
console.log('CHECK DONE. suspicious:', suspects.length);