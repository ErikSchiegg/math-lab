var fs = require('fs');
var path = require('path');
var html = fs.readFileSync(path.join(__dirname, 'folgen-komplex-trainer.html'), 'utf8');
var out = [];

// 1. Extract script
var a = html.lastIndexOf('<script>');
var b = html.lastIndexOf('</script>');
var script = html.slice(a + 8, b);
out.push('script_lines=' + script.split('\n').length);
out.push('script_first=' + script.split('\n')[1]);

// 2. Syntax check
try { new Function(script); out.push('syntax=OK'); }
catch (e) { out.push('syntax=FAIL: ' + e.message); }

// 3. Stub DOM and run to collect I18N
global.document = {
  querySelectorAll: function () { return []; },
  getElementById: function () { return { textContent: '', innerHTML: '', value: '', placeholder: '', title: '', style: {}, classList: { add: function(){}, remove: function(){}, toggle: function(){}, contains: function(){ return false; } }, addEventListener: function(){}, setAttribute: function(){}, getAttribute: function(){ return null; }, appendChild: function(){}, remove: function(){}, click: function(){}, files: [], checked: false }; },
  createElement: function () { return { textContent: '', innerHTML: '', value: '', placeholder: '', title: '', style: {}, classList: { add: function(){}, remove: function(){}, toggle: function(){}, contains: function(){ return false; } }, addEventListener: function(){}, setAttribute: function(){}, getAttribute: function(){ return null; }, appendChild: function(){}, remove: function(){}, click: function(){}, files: [], checked: false }; },
  documentElement: { lang: '' },
  body: { appendChild: function () {} }
};
global.localStorage = { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {}, key: function () { return null; } };
global.window = { innerWidth: 1200, matchMedia: function () { return { matches: false, addEventListener: function () {} }; } };
global.location = { search: '', href: 'file:///x.html' };
global.URLSearchParams = function () { this.get = function () { return null; }; };
global.fetch = function () { return Promise.reject(new Error('net')); };
global.Blob = function () {};
global.FileReader = function () { this.readAsText = function () {}; };
global.URL = { createObjectURL: function () { return 'blob:x'; } };
global.setTimeout = function () {};
global.alert = function () {};
global.confirm = function () { return true; };

var runResult = 'RUN_OK';
try { (0, eval)(script + ';globalThis.__I=I18N;'); }
catch (e) { runResult = 'RUN_FAIL: ' + e.message; }
out.push('runtime=' + runResult);

var I = globalThis.__I || {};
var de = I.de || {}, en = I.en || {};
var deK = Object.keys(de), enK = Object.keys(en);
out.push('de_count=' + deK.length + ' en_count=' + enK.length);

// 4. data-i18n keys used in HTML
var need = {};
var re = /data-i18n(?:-ph)?="([^"]+)"/g, m;
while ((m = re.exec(html))) need[m[1]] = true;
var needKeys = Object.keys(need);
out.push('i18n_keys_used=' + needKeys.length);
var missDe = needKeys.filter(function (k) { return de[k] === undefined; });
var missEn = needKeys.filter(function (k) { return en[k] === undefined; });
out.push('missing_in_DE=' + (missDe.length ? missDe.join(',') : 'none'));
out.push('missing_in_EN=' + (missEn.length ? missEn.join(',') : 'none'));

// 5. Parity
var onlyDe = deK.filter(function (k) { return en[k] === undefined; });
var onlyEn = enK.filter(function (k) { return de[k] === undefined; });
out.push('only_in_DE=' + (onlyDe.length ? onlyDe.join(',') : 'none'));
out.push('only_in_EN=' + (onlyEn.length ? onlyEn.join(',') : 'none'));

// 5b. JS-referenced static keys: t('key') / tf('key', ...) with a pure string literal
var jsKeys = {};
var reJs = /\b(?:tf|t)\(\s*(['"])([^'"]+)\1\s*[,)]/g, mj;
while ((mj = reJs.exec(script))) { var kk = mj[2]; if (/^fkc\.[A-Za-z0-9.]+$/.test(kk)) jsKeys[kk] = true; }
var jsKeyList = Object.keys(jsKeys);
out.push('js_static_keys=' + jsKeyList.length);
var jmissDe = jsKeyList.filter(function (k) { return de[k] === undefined; });
var jmissEn = jsKeyList.filter(function (k) { return en[k] === undefined; });
out.push('js_missing_in_DE=' + (jmissDe.length ? jmissDe.join(',') : 'none'));
out.push('js_missing_in_EN=' + (jmissEn.length ? jmissEn.join(',') : 'none'));

// 5c. Dynamic badge keys fkc.badge.<id> and fkc.badge.<id>.d
var badgeIds = ['firstWin', 'streak5', 'streak10', 'level2', 'level3', 'level4', 'level5', 'quizAll'];
var bmiss = [];
badgeIds.forEach(function (id) {
  if (de['fkc.badge.' + id] === undefined) bmiss.push('DE:fkc.badge.' + id);
  if (en['fkc.badge.' + id] === undefined) bmiss.push('EN:fkc.badge.' + id);
  if (de['fkc.badge.' + id + '.d'] === undefined) bmiss.push('DE:fkc.badge.' + id + '.d');
  if (en['fkc.badge.' + id + '.d'] === undefined) bmiss.push('EN:fkc.badge.' + id + '.d');
});
out.push('badge_missing=' + (bmiss.length ? bmiss.join(',') : 'none'));

// 6. Sentinel check
out.push('sentinel_present=' + (html.indexOf('__KCE__') >= 0));
out.push('has_closing_html=' + (html.indexOf('</html>') >= 0));

fs.writeFileSync(path.join(__dirname, '_vout.txt'), out.join('\n') + '\n');