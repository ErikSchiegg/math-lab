var fs = require('fs');
var path = require('path');
var html = fs.readFileSync(path.join(__dirname, 'folgen-komplex-trainer.html'), 'utf8');
var a = html.lastIndexOf('<script>');
var b = html.lastIndexOf('</script>');
var script = html.slice(a + 8, b);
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
try { (0, eval)(script + ';globalThis.__I=I18N;'); } catch (e) { console.log('ERR ' + e.message); }
var I = globalThis.__I || {};
fs.writeFileSync(path.join(__dirname, '_de.json'), JSON.stringify(I.de || {}, null, 2));
fs.writeFileSync(path.join(__dirname, '_en.json'), JSON.stringify(I.en || {}, null, 2));
console.log('de=' + Object.keys(I.de || {}).length + ' en=' + Object.keys(I.en || {}).length);