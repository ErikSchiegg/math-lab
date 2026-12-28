var fs = require('fs');
var T = {
  fr: { nav: '∑ Suites, séries & nombres complexes', title: 'Suites, séries & nombres complexes', desc: "Suites arithmétiques & géométriques, séries & formules de somme, convergence, nombres complexes en forme cartésienne & polaire, quatre opérations, module & argument ainsi que de Moivre – avec des widgets d'exploration SVG, un quiz de contrôle rapide et 5 niveaux adaptatifs." },
  it: { nav: '∑ Successioni, serie & numeri complessi', title: 'Successioni, serie & numeri complessi', desc: 'Successioni aritmetiche & geometriche, serie & formule di somma, convergenza, numeri complessi in forma cartesiana & polare, quattro operazioni, modulo & argomento nonché de Moivre – con widget di esplorazione SVG, quiz di verifica rapida e 5 livelli adattivi.' },
  es: { nav: '∑ Sucesiones, series & números complejos', title: 'Sucesiones, series & números complejos', desc: 'Sucesiones aritméticas & geométricas, series & fórmulas de suma, convergencia, números complejos en forma cartesiana & polar, cuatro operaciones, módulo & argumento así como de Moivre – con widgets de exploración SVG, quiz de control rápido y 5 niveles adaptativos.' },
  uk: { nav: '∑ Послідовності, ряди & комплексні числа', title: 'Послідовності, ряди & комплексні числа', desc: 'Арифметичні та геометричні прогресії, ряди та формули сум, збіжність, комплексні числа в декартовій та полярній формі, чотири дії, модуль та аргумент, формула Муавра – із SVG-віджетами для дослідження, швидким тестом і 5 адаптивними рівнями.' },
  pt: { nav: '∑ Sequências, séries & números complexos', title: 'Sequências, séries & números complexos', desc: 'Sequências aritméticas & geométricas, séries & fórmulas de soma, convergência, números complexos na forma cartesiana & polar, quatro operações, módulo & argumento e de Moivre – com widgets de exploração SVG, teste rápido e 5 níveis adaptativos.' },
  ja: { nav: '∑ 数列・級数・複素数', title: '数列・級数・複素数', desc: '等差・等比数列、級数と求和公式、収束、直交座標・極形式の複素数、四則演算、絶対値・偏角、ド・モアブルの公式 – SVGエクスプローラー、クイックチェッククイズ、5段階の適応レベル付き。' }
};
var codes = ['fr', 'it', 'es', 'uk', 'pt', 'ja'];
var report = [];
codes.forEach(function (c) {
  var path = 'lang/index-' + c + '.json';
  var txt = fs.readFileSync(path, 'utf8');
  var lines = txt.split('\n');
  var navIdx = -1, c19Idx = -1;
  for (var i = 0; i < lines.length; i++) {
    if (navIdx < 0 && lines[i].indexOf('"nav.llernen"') >= 0) navIdx = i;
    if (c19Idx < 0 && lines[i].indexOf('"c19.desc"') >= 0) c19Idx = i;
  }
  if (navIdx < 0 || c19Idx < 0) { report.push(c + ': ANCHOR NOT FOUND nav=' + navIdx + ' c19=' + c19Idx); return; }
  var indent = lines[navIdx].match(/^\s*/)[0];
  // ensure anchor lines end with a comma
  if (!/,\s*$/.test(lines[navIdx])) lines[navIdx] = lines[navIdx].replace(/\s*$/, ',');
  if (!/,\s*$/.test(lines[c19Idx])) lines[c19Idx] = lines[c19Idx].replace(/\s*$/, ',');
  var t = T[c];
  // insert c21 AFTER c19.desc first (later position), then nav AFTER nav.llernen
  lines.splice(c19Idx + 1, 0, indent + '"c21.title": "' + t.title + '",', indent + '"c21.desc": "' + t.desc + '",');
  lines.splice(navIdx + 1, 0, indent + '"nav.folgen": "' + t.nav + '",');
  fs.writeFileSync(path, lines.join('\n'), 'utf8');
  // validate
  try {
    var obj = JSON.parse(fs.readFileSync(path, 'utf8'));
    var ok = obj.messages && obj.messages['nav.folgen'] && obj.messages['c21.title'] && obj.messages['c21.desc'];
    report.push(c + ': ' + (ok ? 'OK' : 'MISSING KEY') + ' keys=' + Object.keys(obj.messages).length);
  } catch (e) { report.push(c + ': JSON ERROR ' + e.message); }
});
fs.writeFileSync('_wire_out.txt', report.join('\n') + '\n');
console.log('done');