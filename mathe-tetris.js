/* ================= Mathe-Tetris – Retro-Arcade Console framework =================
 * Zero-dependency, offline. Exposes window.MatheTetris.mount(config).
 * Styling is injected once as <style id="mt-styles"> and relies on the
 * math-lab CSS variables (--bg, --bg2, --bg3, --border, --fg, --dim,
 * --teal, --green2, --red, --gold, --blue, --mono) with safe fallbacks.
 * config = {
 *   container:  CSS selector or DOM element,
 *   storageKey: localStorage key for the per-module high score,
 *   labels:     function returning {start, restart, score, best,
 *               streak, gameover, controls, newRecord, lvlUp, combo,
 *               danger, recover, tipsTitle, tipCorrect, tipFallback}
 *               (called on mount & refresh; all keys optional – sensible
 *               built-in fallbacks are used when a key is missing),
 *   generate:   function(level) -> {prompt, choices:[c0,c1,c2], answerIndex,
 *               hint?}
 * }
 * Returns instance with .refreshLabels() and .destroy().
 * Sound: internal Web-Audio synth, muted when localStorage 'mathLabSound'==='off'.
 */
(function(){
'use strict';
var CSS=[
"/* ===== Mathe-Tetris retro-arcade console ===== */",
".mt-layout{display:flex;gap:14px;align-items:flex-start;max-width:1074px;margin:0 auto}",
".mt-layout>.mt-console{flex:1 1 auto;min-width:0;margin:0}",
".mt-tips{width:280px;max-width:280px;flex:none;align-self:flex-start;background:var(--bg2,#161b22);border:1px solid var(--border,#30363d);border-radius:14px;padding:14px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace)}",
".mt-tips.mt-tips-in{animation:mt-tips-in .3s ease-out}",
"@keyframes mt-tips-in{0%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:translateY(0)}}",
".mt-tips-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--border,#30363d);color:var(--gold,#e3b341);font-size:13px;letter-spacing:1px}",
".mt-tips-count{color:var(--dim,#8b949e);font-size:11px}",
".mt-tip{background:rgba(0,0,0,.35);border:1px solid var(--border,#30363d);border-radius:10px;padding:8px 10px;margin-top:8px;font-size:12px;line-height:1.55;overflow-wrap:anywhere}",
".mt-tip-q{color:var(--fg,#e6edf3);font-weight:bold}",
".mt-tip-a{color:var(--dim,#8b949e);margin-top:3px}",
".mt-tip-a b{color:var(--green2,#56d364)}",
".mt-tip-h{color:var(--dim,#8b949e);font-style:italic;margin-top:3px}",
"@media(max-width:899px){.mt-layout{flex-direction:column;max-width:760px}.mt-layout>.mt-console{width:100%}.mt-tips{width:100%;max-width:100%}}",
".mt-console{max-width:760px;margin:0 auto;background:linear-gradient(180deg,#161d2b,#0c111a);border:2px solid var(--border,#30363d);border-radius:18px;padding:14px 14px 16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),inset 0 0 0 1px rgba(0,0,0,.45),0 10px 30px rgba(0,0,0,.45),0 0 22px rgba(57,210,192,.07)}",
".mt-console.mt-shake{animation:mt-shake .4s}",
"@keyframes mt-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}",
".mt-topbar{display:flex;align-items:center;gap:10px;margin-bottom:10px}",
".mt-led{width:9px;height:9px;border-radius:50%;background:var(--teal,#39d2c0);box-shadow:0 0 8px var(--teal,#39d2c0);flex:none}",
".mt-led.dim{background:var(--bg3,#21262d);box-shadow:none;border:1px solid var(--border,#30363d)}",
".mt-badge{font-family:var(--mono,monospace);font-size:13px;letter-spacing:3px;color:var(--teal,#39d2c0);text-shadow:0 0 10px rgba(57,210,192,.55);flex:1;text-align:center}",
".mt-hud{display:flex;align-items:stretch;gap:8px;flex-wrap:wrap;margin:0 0 10px}",
".mt-scorebox{flex:1 1 130px;background:rgba(0,0,0,.35);border:1px solid var(--border,#30363d);border-radius:10px;padding:6px 10px;min-width:120px}",
".mt-scorebox .mt-lbl{display:block;font-family:var(--mono,monospace);font-size:10px;letter-spacing:2px;color:var(--dim,#8b949e);text-transform:uppercase}",
".mt-score{display:block;font-family:var(--mono,monospace);font-size:26px;font-weight:bold;color:var(--teal,#39d2c0);text-shadow:0 0 12px rgba(57,210,192,.6);line-height:1.1}",
".mt-score.mt-pop{animation:mt-pop .25s}",
"@keyframes mt-pop{0%{transform:scale(1)}40%{transform:scale(1.22)}100%{transform:scale(1)}}",
".mt-side{display:flex;flex-direction:column;gap:6px;flex:1 1 150px;min-width:140px}",
".mt-rowline{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
".mt-chip{display:inline-flex;align-items:center;gap:6px;background:rgba(0,0,0,.35);border:1px solid var(--border,#30363d);border-radius:999px;padding:3px 10px;font-family:var(--mono,monospace);font-size:11px;color:var(--dim,#8b949e)}",
".mt-chip b{color:var(--fg,#e6edf3)}",
".mt-chip.mt-combo{color:var(--gold,#e3b341);border-color:var(--gold,#e3b341);text-shadow:0 0 8px rgba(227,179,65,.5)}",
".mt-chip.mt-combo b{color:var(--gold,#e3b341)}",
".mt-bestbox{position:relative;display:inline-flex;align-items:center;gap:6px;background:rgba(227,179,65,.08);border:1px solid var(--gold,#e3b341);border-radius:999px;padding:3px 10px;font-family:var(--mono,monospace);font-size:11px;color:var(--dim,#8b949e)}",
".mt-bestbox b{color:var(--gold,#e3b341)}",
".mt-record{position:absolute;left:50%;top:-16px;transform:translateX(-50%);font-family:var(--mono,monospace);font-size:10px;letter-spacing:1px;color:var(--gold,#e3b341);text-shadow:0 0 8px rgba(227,179,65,.8);white-space:nowrap;animation:mt-blink .5s steps(2) 6}",
"@keyframes mt-blink{50%{opacity:0}}",
".mt-chip.mt-danger{color:var(--red,#f85149);border-color:var(--red,#f85149);text-shadow:0 0 8px rgba(248,81,73,.5)}",
".mt-chip.mt-danger b{color:var(--red,#f85149)}",
".mt-pips{display:inline-flex;gap:2px;margin-left:4px;vertical-align:middle}",
".mt-pips i{width:7px;height:11px;border-radius:2px;background:rgba(0,0,0,.45);border:1px solid var(--border,#30363d)}",
".mt-pips i.on{background:linear-gradient(180deg,#e3b341,#f85149);border-color:var(--red,#f85149);box-shadow:0 0 6px rgba(248,81,73,.55)}",
".mt-lvlbox{flex:1 1 100%;display:flex;align-items:center;gap:8px}",
".mt-lvl{font-family:var(--mono,monospace);font-size:11px;color:var(--blue,#58a6ff);letter-spacing:1px;flex:none}",
".mt-lvlbar{flex:1;height:8px;background:rgba(0,0,0,.45);border:1px solid var(--border,#30363d);border-radius:999px;overflow:hidden}",
".mt-lvlfill{height:100%;width:0;background:linear-gradient(90deg,var(--blue,#58a6ff),var(--teal,#39d2c0));border-radius:999px;transition:width .3s}",
".mt-field{position:relative;height:min(740px,72vh);transition:height .35s ease;background:radial-gradient(120% 90% at 50% 0,#0e1520 0,#090d14 70%);border:1px solid var(--border,#30363d);border-radius:12px;overflow:hidden;box-shadow:inset 0 0 40px rgba(0,0,0,.6)}",
".mt-field::before{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.028) 0 1px,transparent 1px 3px)}",
".mt-lanes{position:absolute;inset:0;z-index:0;pointer-events:none;background-image:linear-gradient(to right,transparent calc(33.333% - 1px),rgba(57,210,192,.22) calc(33.333% - 1px),rgba(57,210,192,.22) calc(33.333% + 1px),transparent calc(33.333% + 1px)),linear-gradient(to right,transparent calc(66.666% - 1px),rgba(57,210,192,.22) calc(66.666% - 1px),rgba(57,210,192,.22) calc(66.666% + 1px),transparent calc(66.666% + 1px))}",
".mt-beam{position:absolute;top:0;bottom:0;left:33.333%;width:33.333%;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(57,210,192,.14),rgba(57,210,192,.03));border-left:1px solid rgba(57,210,192,.25);border-right:1px solid rgba(57,210,192,.25);transition:left .1s ease-out}",
".mt-block{position:absolute;top:0;left:0;width:33.333%;display:flex;justify-content:center;transform:translateY(-80px);z-index:2;pointer-events:none}",
".mt-block.mt-bump{animation:mt-bump .14s}",
"@keyframes mt-bump{0%{transform:scale(1)}50%{transform:scale(1.09)}100%{transform:scale(1)}}",
".mt-card{position:relative;background:linear-gradient(180deg,#1b2536,#121a28);border:1px solid var(--teal,#39d2c0);border-radius:12px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace);font-size:clamp(18px,4vw,26px);font-weight:bold;padding:12px 18px;white-space:nowrap;box-shadow:0 0 16px rgba(57,210,192,.35),0 10px 18px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.08);text-shadow:0 0 8px rgba(57,210,192,.35)}",
".mt-card::before{content:\"\";position:absolute;left:12%;right:12%;bottom:-9px;height:8px;background:linear-gradient(180deg,rgba(57,210,192,.28),transparent);filter:blur(2px);border-radius:50%}",
".mt-pops{position:absolute;inset:0;z-index:4;pointer-events:none;overflow:hidden}",
".mt-pop-txt{position:absolute;font-family:var(--mono,monospace);font-size:16px;font-weight:bold;color:var(--green2,#56d364);text-shadow:0 0 10px rgba(86,211,100,.6);animation:mt-rise 1s ease-out forwards;white-space:nowrap}",
".mt-pop-txt.no{color:var(--red,#f85149);text-shadow:0 0 10px rgba(248,81,73,.6)}",
".mt-pop-txt.gold{color:var(--gold,#e3b341);text-shadow:0 0 10px rgba(227,179,65,.7)}",
"@keyframes mt-rise{0%{opacity:0;transform:translateY(6px) scale(.8)}15%{opacity:1;transform:translateY(0) scale(1.05)}100%{opacity:0;transform:translateY(-46px) scale(1)}}",
".mt-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}",
".mt-slot{background:linear-gradient(180deg,#141b28,#0b101a);border:1px solid var(--border,#30363d);border-bottom:3px solid var(--border,#30363d);border-radius:12px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace);font-size:clamp(16px,3.6vw,22px);font-weight:bold;padding:14px 6px;cursor:pointer;transition:border-color .15s,background .15s,box-shadow .15s,transform .05s}",
".mt-slot:hover{border-color:var(--teal,#39d2c0)}",
".mt-slot.lit{border-color:var(--teal,#39d2c0);box-shadow:0 0 14px rgba(57,210,192,.35),inset 0 0 10px rgba(57,210,192,.12);color:var(--teal,#39d2c0)}",
".mt-slot:active{transform:translateY(2px);border-bottom-width:1px}",
".mt-slot.ok{border-color:var(--green2,#56d364);background:rgba(86,211,100,.14);color:var(--green2,#56d364);box-shadow:0 0 14px rgba(86,211,100,.4)}",
".mt-slot.no{border-color:var(--red,#f85149);background:rgba(248,81,73,.14);color:var(--red,#f85149);box-shadow:0 0 14px rgba(248,81,73,.4)}",
".mt-slot.hint{border-color:var(--gold,#e3b341);background:rgba(227,179,65,.10);color:var(--gold,#e3b341)}",
".mt-fb{text-align:center;min-height:24px;margin-top:8px;font-size:14px;color:var(--dim,#8b949e);font-family:var(--mono,monospace)}",
".mt-fb.ok{color:var(--green2,#56d364)}",
".mt-fb.no{color:var(--red,#f85149)}",
".mt-ctl{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:12px}",
".mt-btn{display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#1c2534,#10161f);border:1px solid var(--border,#30363d);border-bottom:4px solid var(--border,#30363d);border-radius:12px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace);font-size:18px;padding:12px 20px;min-width:64px;min-height:52px;cursor:pointer;transition:border-color .12s,color .12s,box-shadow .12s,transform .05s}",
".mt-btn svg{display:block}",
".mt-btn:hover{border-color:var(--teal,#39d2c0);color:var(--teal,#39d2c0);box-shadow:0 0 14px rgba(57,210,192,.35)}",
".mt-btn:active{transform:translateY(3px);border-bottom-width:1px;box-shadow:none}",
".mt-btn.primary{background:linear-gradient(180deg,var(--teal,#39d2c0),#2aa89a);border-color:var(--teal,#39d2c0);color:var(--bg,#0d1117);font-weight:bold;padding:12px 26px;font-size:15px;letter-spacing:1px}",
".mt-ctrls{color:var(--dim,#8b949e);font-size:12px;text-align:center;margin-top:10px;font-family:var(--mono,monospace)}",
 ".mt-actions{display:flex;gap:8px;justify-content:flex-start;align-items:center;flex-wrap:wrap;margin-top:8px}",
".mt-btn.mini{font-size:12px;padding:7px 12px;min-width:0;min-height:0;border-bottom-width:2px;border-radius:9px;color:var(--dim,#8b949e)}",
".mt-btn.mini:hover{color:var(--teal,#39d2c0);border-color:var(--teal,#39d2c0)}",
".mt-badge .mt-packchip{display:inline-block;margin-left:8px;padding:1px 7px;border:1px solid var(--gold,#e3b341);border-radius:999px;color:var(--gold,#e3b341);font-size:10px;letter-spacing:1px;vertical-align:middle;text-shadow:none}",
".mt-overlay{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(9,13,20,.92);text-align:center;padding:16px}",
".mt-overlay h3{color:var(--red,#f85149);font-size:22px;margin:0;font-family:var(--mono,monospace);letter-spacing:2px;text-shadow:0 0 12px rgba(248,81,73,.5)}",
".mt-overlay .mt-final{font-size:32px;color:var(--teal,#39d2c0);font-family:var(--mono,monospace);text-shadow:0 0 14px rgba(57,210,192,.6)}",
".mt-overlay .mt-sub{color:var(--dim,#8b949e);font-size:13px;font-family:var(--mono,monospace)}",
".mt-util{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}",
".mt-btn.util{font-size:15px;padding:6px 13px;min-width:0;min-height:0;border-bottom-width:2px;border-radius:9px;color:var(--dim,#8b949e);line-height:1}",
".mt-btn.util:hover{color:var(--teal,#39d2c0);border-color:var(--teal,#39d2c0);box-shadow:0 0 10px rgba(57,210,192,.25)}",
".mt-btn.util:disabled{opacity:.3;cursor:default;pointer-events:none;box-shadow:none;border-color:var(--border,#30363d);color:var(--dim,#8b949e)}",
".mt-overlay.pause{background:rgba(9,13,20,.78)}",
".mt-overlay.pause h3{color:var(--teal,#39d2c0);text-shadow:0 0 12px rgba(57,210,192,.55)}",
".mt-teacher{width:100%;max-width:760px;margin-top:12px;margin-right:auto;margin-bottom:0;margin-left:0;align-self:flex-start;background:var(--bg2,#161b22);border:1px solid var(--border,#30363d);border-radius:12px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace);font-size:13px}",
".mt-teacher>summary{cursor:pointer;padding:10px 14px;color:var(--teal,#39d2c0);letter-spacing:.5px;list-style:none;border-radius:12px}",
".mt-teacher>summary::-webkit-details-marker{display:none}",
".mt-teacher>summary:hover{color:var(--teal,#39d2c0);text-shadow:0 0 8px rgba(57,210,192,.4)}",
".mt-teacher[open]>summary{border-bottom:1px solid var(--border,#30363d);border-bottom-left-radius:0;border-bottom-right-radius:0}",
".mt-teacher .mt-tbody{padding:10px 16px 16px;color:var(--dim,#8b949e);line-height:1.6}",
".mt-teacher .mt-tbody b{color:var(--fg,#e6edf3)}",
".mt-teacher .mt-tbody ol{margin:6px 0;padding-left:20px}",
".mt-teacher pre{background:rgba(0,0,0,.4);border:1px solid var(--border,#30363d);border-radius:8px;padding:10px 12px;overflow:auto;margin:8px 0}",
".mt-teacher code{color:var(--teal,#39d2c0);font-family:var(--mono,monospace);font-size:12px}",
".mt-speed-group{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap;margin:0 0 10px}",
".mt-speed-pill{display:inline-flex;align-items:center;gap:6px;background:rgba(0,0,0,.35);border:1px solid var(--border,#30363d);border-radius:999px;padding:4px 12px;font-family:var(--mono,monospace);font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--dim,#8b949e);cursor:pointer;transition:border-color .12s,color .12s,box-shadow .12s,background .12s}",
".mt-speed-pill:hover{border-color:var(--teal,#39d2c0);color:var(--teal,#39d2c0)}",
".mt-speed-pill.on{border-color:var(--teal,#39d2c0);color:var(--teal,#39d2c0);background:rgba(57,210,192,.08);box-shadow:0 0 10px rgba(57,210,192,.28);text-shadow:0 0 8px rgba(57,210,192,.4)}",
".mt-speed-pill input{accent-color:var(--teal,#39d2c0);margin:0;width:13px;height:13px;cursor:pointer;flex:none}",
".mt-speed-pill input:focus-visible{outline:2px solid var(--teal,#39d2c0);outline-offset:2px}",
 "@media(max-width:760px){.mt-field{height:min(480px,58vh);transition:none}.mt-badge{letter-spacing:2px;font-size:12px}.mt-score{font-size:22px}}",
"@media(prefers-reduced-motion:reduce){.mt-block.mt-bump,.mt-score.mt-pop,.mt-console.mt-shake,.mt-record,.mt-tips.mt-tips-in{animation:none}.mt-beam,.mt-field{transition:none}.mt-pop-txt{animation:mt-fade 1s forwards}}",
"@keyframes mt-fade{0%{opacity:0}20%{opacity:1}100%{opacity:0}}"
].join("\n");
function injectStyles(){
 if(document.getElementById("mt-styles"))return;
 var st=document.createElement("style");
 st.id="mt-styles";
 st.textContent=CSS;
 document.head.appendChild(st);
}
function el(tag,cls,html){
 var n=document.createElement(tag);
 if(cls)n.className=cls;
 if(html!=null)n.innerHTML=html;
 return n;
}
function reducedMotion(){
 try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}
}
function pad5(n){var s=String(Math.max(0,n|0));while(s.length<5)s="0"+s;return s}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]})}
/* ---- internal Web-Audio arcade synth (muted via mathLabSound) ---- */
var AC=null;
function ac(){
 if(AC)return AC;
 try{var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}catch(e){AC=null}
 return AC;
}
function soundOn(){
 try{return localStorage.getItem("mathLabSound")!=="off"}catch(e){return true}
}
function tone(freq,dur,type,vol,when,slideTo){
 if(!soundOn())return;
 var c=ac();if(!c)return;
 try{
  if(c.state==="suspended")c.resume();
  var t0=c.currentTime+(when||0);
  var o=c.createOscillator(),g=c.createGain();
  o.type=type||"square";
  o.frequency.setValueAtTime(freq,t0);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t0+dur);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(vol||0.07,t0+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g);g.connect(c.destination);
  o.start(t0);o.stop(t0+dur+0.03);
 }catch(e){}
}
var sfx={
 move:function(){tone(520,0.06,"square",0.045)},
 ok:function(streak){
  var f=620+Math.min(streak||0,10)*28;
  tone(f,0.09,"square",0.06);
  tone(f*1.26,0.12,"square",0.06,0.08);
  if((streak||0)>=5)tone(f*1.5,0.14,"square",0.05,0.16);
 },
 bad:function(){tone(220,0.28,"sawtooth",0.07,0,110)},
 recover:function(){tone(587,0.08,"triangle",0.055);tone(784,0.08,"triangle",0.055,0.07);tone(1175,0.13,"triangle",0.05,0.14)},
 bonus:function(){var n=[523,659,784,1047,1319];for(var i=0;i<n.length;i++)tone(n[i],0.12,"triangle",0.06,i*0.07);tone(2093,0.22,"sine",0.035,0.36);tone(1568,0.2,"sine",0.03,0.44)},
 lvl:function(){tone(523,0.09,"square",0.06);tone(659,0.09,"square",0.06,0.09);tone(784,0.14,"square",0.06,0.18)},
 over:function(){tone(392,0.16,"triangle",0.07);tone(330,0.16,"triangle",0.07,0.17);tone(262,0.16,"triangle",0.07,0.34);tone(196,0.3,"triangle",0.07,0.51)},
 start:function(){tone(440,0.09,"square",0.06);tone(660,0.12,"square",0.06,0.1)}
};
/* ---- selectable player speed levels (persisted in localStorage) ---- */
var SPEED_FACTORS={beginner:1/6,advanced:1/3,professional:1.0}; /* 6\u00D7 / 3\u00D7 slower than the professional baseline */
var SPEED_KEY="mathLabTetrisSpeed";
var mountCount=0;
function mount(config){
 var cfg=config||{};
 var container=typeof cfg.container==="string"?document.querySelector(cfg.container):cfg.container;
 if(!container)throw new Error("MatheTetris.mount: container not found");
 var storageKey=cfg.storageKey||"matheTetrisBest";
 var labelsFn=typeof cfg.labels==="function"?cfg.labels:function(){return{}};
 var genFn=typeof cfg.generate==="function"?cfg.generate:function(l){return{prompt:l+" + "+l+" = ?",choices:[2*l,l,l+1],answerIndex:0}};
 injectStyles();
 var L=labelsFn()||{};
 var S={score:0,streak:0,misses:0,recoverStreak:0,baseHeight:0,col:1,y:-80,task:null,running:false,timer:null,nextTimer:null,lock:false,correctCount:0,level:1,best:0,fast:false,record:false,paused:false,tips:[]};
 try{S.best=Math.max(0,parseInt(localStorage.getItem(storageKey),10)||0)}catch(e){S.best=0}
 var speed0="professional";
 try{var sv0=localStorage.getItem(SPEED_KEY);if(sv0==="beginner"||sv0==="advanced"||sv0==="professional")speed0=sv0}catch(e){}
 S.speed=speed0;
 var pack=null,packQueue=[],packPos=0;
 var RM=false;
 function checkRM(){RM=reducedMotion()}
 checkRM();
 /* ---- build DOM: layout wrapper (console + side hint panel) ---- */
 container.innerHTML="";
 var layout=el("div","mt-layout");
 var console_=el("div","mt-console");
 var topbar=el("div","mt-topbar");
 topbar.appendChild(el("span","mt-led"));
 var badge=el("span","mt-badge","MATH-TETRIS");
 topbar.appendChild(badge);
 topbar.appendChild(el("span","mt-led dim"));
 console_.appendChild(topbar);
 /* ---- HUD scoreboard ---- */
 var hud=el("div","mt-hud");
 var scorebox=el("div","mt-scorebox");
 var scoreLbl=el("span","mt-lbl","Score");
 var scoreVal=el("span","mt-score","00000");
 scorebox.appendChild(scoreLbl);scorebox.appendChild(scoreVal);
 var side=el("div","mt-side");
 var rowline=el("div","mt-rowline");
 var chipCombo=el("span","mt-chip mt-combo","<b></b>");
 chipCombo.style.display="none";
 var bestbox=el("span","mt-bestbox","<span></span> <b>00000</b>");
 var danger=el("span","mt-chip mt-danger","<b></b>");
 danger.title="";
 rowline.appendChild(chipCombo);rowline.appendChild(bestbox);rowline.appendChild(danger);
 var lvlbox=el("div","mt-lvlbox");
 var lvlTxt=el("span","mt-lvl","LV 1");
 var lvlbar=el("div","mt-lvlbar");
 var lvlfill=el("div","mt-lvlfill");
 lvlbar.appendChild(lvlfill);
 lvlbox.appendChild(lvlTxt);lvlbox.appendChild(lvlbar);
 side.appendChild(rowline);side.appendChild(lvlbox);
 hud.appendChild(scorebox);hud.appendChild(side);
 console_.appendChild(hud);
 /* ---- speed level selector (radio pills, applied instantly) ---- */
 mountCount++;
 var spdBar=el("div","mt-speed-group");
 spdBar.setAttribute("role","radiogroup");
 spdBar.setAttribute("aria-label","Speed");
 var spdInputs=[],spdTxts=[];
 var spdDefs=[["beginner","speedBeginner","Beginner"],["advanced","speedAdvanced","Advanced"],["professional","speedProfessional","Professional"]];
 for(var si=0;si<spdDefs.length;si++){
  var pill=el("label","mt-speed-pill");
  var pinp=document.createElement("input");
  pinp.type="radio";pinp.name="mt-speed-"+mountCount;pinp.value=spdDefs[si][0];
  pinp.addEventListener("change",function(){setSpeed(this.value)});
  var ptxt=el("span",null,spdDefs[si][2]);
  pill.appendChild(pinp);pill.appendChild(ptxt);
  spdBar.appendChild(pill);
  spdInputs.push(pinp);spdTxts.push(ptxt);
 }
 console_.appendChild(spdBar);
 /* ---- playfield ---- */
 var field=el("div","mt-field");
 field.appendChild(el("div","mt-lanes"));
 var beam=el("div","mt-beam");
 field.appendChild(beam);
 var block=el("div","mt-block");
 var card=el("span","mt-card","? + ? = ?");
 block.appendChild(card);
 var pops=el("div","mt-pops");
 var overlay=el("div","mt-overlay");
 field.appendChild(block);field.appendChild(pops);field.appendChild(overlay);
 console_.appendChild(field);
 /* ---- landing pads / feedback / controls ---- */
 var slotsBox=el("div","mt-slots");
 var slotEls=[];
 for(var i=0;i<3;i++){
  var b=el("button","mt-slot","–");
  b.type="button";
  b.dataset.mtCol=String(i);
  slotsBox.appendChild(b);slotEls.push(b);
 }
 console_.appendChild(slotsBox);
 var fb=el("div","mt-fb","");
 console_.appendChild(fb);
 var ctl=el("div","mt-ctl");
 var MT_ARROW='viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
 var btnL=el("button","mt-btn",'<svg '+MT_ARROW+'><path d="M15 5 L8 12 L15 19"/></svg>');btnL.type="button";btnL.setAttribute("aria-label","left");
 var btnD=el("button","mt-btn",'<svg '+MT_ARROW+'><path d="M5 9 L12 16 L19 9"/></svg>');btnD.type="button";btnD.setAttribute("aria-label","drop");
 var btnR=el("button","mt-btn",'<svg '+MT_ARROW+'><path d="M9 5 L16 12 L9 19"/></svg>');btnR.type="button";btnR.setAttribute("aria-label","right");
 ctl.appendChild(btnL);ctl.appendChild(btnD);ctl.appendChild(btnR);
 console_.appendChild(ctl);
 /* ---- utility bar: pause / quit / sound ---- */
 var util=el("div","mt-util");
 var btnPause=el("button","mt-btn util","\u23F8");btnPause.type="button";
 var btnQuit=el("button","mt-btn util","\u23F9");btnQuit.type="button";
 var btnSound=el("button","mt-btn util","\uD83D\uDD0A");btnSound.type="button";
 util.appendChild(btnPause);util.appendChild(btnQuit);util.appendChild(btnSound);
 console_.appendChild(util);
 var ctrls=el("p","mt-ctrls","");
 console_.appendChild(ctrls);
 /* ---- student task-pack actions: import .json / clear (template download lives in the teacher area below) ---- */
 var actions=el("div","mt-actions");
 var btnLoad=el("button","mt-btn mini","");btnLoad.type="button";
 var fileInput=document.createElement("input");
 fileInput.type="file";fileInput.accept=".json,application/json";fileInput.style.display="none";
 var btnClear=el("button","mt-btn mini","");btnClear.type="button";btnClear.style.display="none";
 actions.appendChild(btnLoad);actions.appendChild(fileInput);actions.appendChild(btnClear);
 console_.appendChild(actions);
 /* ---- side hint panel: rounded card right of the console, hidden until the first mistake ---- */
 var tips=el("div","mt-tips");
 tips.style.display="none";
 var tipsHead=el("div","mt-tips-head");
 var tipsTitle=el("span","mt-tips-title","");
 var tipsCount=el("span","mt-tips-count","");
 tipsHead.appendChild(tipsTitle);tipsHead.appendChild(tipsCount);
 var tipsList=el("div","mt-tips-list");
 tips.appendChild(tipsHead);tips.appendChild(tipsList);
 layout.appendChild(console_);
 layout.appendChild(tips);
 container.appendChild(layout);
 /* ---- collapsible teacher area below the console ---- */
 var teacher=el("details","mt-teacher");
 var tsum=el("summary");
 teacher.appendChild(tsum);
 var tbody=el("div","mt-tbody");
 tbody.innerHTML=
  "<p><b>So erstellst du eigene Aufgaben-Dateien (.json):</b></p>"+
  "<ol>"+
   "<li>Die Datei enth\u00E4lt ein <b>\"title\"</b>-Feld und ein <b>\"tasks\"</b>-Array. "+
   "Jede Aufgabe hat einen <b>\"prompt\"</b>, genau <b>3 \"choices\"</b> "+
   "und einen <b>\"answerIndex\"</b> mit dem Wert 0, 1 oder 2 (Position der richtigen Antwort).</li>"+
   "<li>Der Wert von <b>\"title\"</b> erscheint automatisch oben in der Konsole "+
   "(statt \"MATH-TETRIS\") \u2013 ideal f\u00FCr Klassenname, Thema oder Woche, "+
   "z.\u00A0B. \"Klasse 5b \u2013 Bruchrechnen\" oder \"Hausaufgaben Woche 12\".</li>"+
   "<li>Die Antwortm\u00F6glichkeiten werden pro Runde automatisch gemischt; "+
   "die Aufgaben wiederholen sich in gemischter Reihenfolge, bis <b>\u2715 Standard</b> "+
   "geklickt wird.</li>"+
   "<li>Sch\u00FCler laden die Datei \u00FCber <b>\uD83D\uDCC2 Aufgaben (.json)</b> \u2013 "+
   "funktioniert 100&nbsp;% offline, ohne Server.</li>"+
  "</ol>"+
  "<pre><code>{\n  \"title\": \"Klasse 5b \u2013 Bruchrechnen\",\n  \"tasks\": [\n    { \"prompt\": \"1/2 + 1/4 = ?\", \"choices\": [\"2/6\", \"3/4\", \"2/4\"], \"answerIndex\": 1 },\n    { \"prompt\": \"3/4 - 1/2 = ?\", \"choices\": [\"1/4\", \"2/2\", \"1/8\"], \"answerIndex\": 0 }\n  ]\n}</code></pre>";
 var btnTpl2=el("button","mt-btn mini","");btnTpl2.type="button";
 btnTpl2.addEventListener("click",downloadTemplate);
 tbody.appendChild(btnTpl2);
 teacher.appendChild(tbody);
 container.appendChild(teacher);
 teacher.addEventListener("toggle",applyTeacherLabels);
 /* ---- rendering ---- */
 function multiplier(){return S.streak>=10?4:S.streak>=5?3:S.streak>=2?2:1}
 function renderHud(){
  scoreLbl.textContent=L.score||"Score";
  scoreVal.textContent=pad5(S.score);
  bestbox.firstChild.textContent=L.best||"Best";
  bestbox.lastChild.textContent=pad5(S.best);
  if(S.streak>=2){
   chipCombo.style.display="";
   chipCombo.innerHTML="🔥 <b>×"+multiplier()+"</b>";
  }else{chipCombo.style.display="none"}
  var pipsTxt="";
  for(var pi=0;pi<MAX_MISSES;pi++)pipsTxt+="<i"+(pi<S.misses?' class="on"':"")+"></i>";
  danger.innerHTML="\u{1F4CF} <b>"+heightPct()+"%</b> <span class=\"mt-pips\">"+pipsTxt+"</span>";
  danger.title=L.danger||"";
  lvlTxt.textContent="LV "+S.level;
  lvlfill.style.width=(100*((S.correctCount%5)/5))+"%";
 }
 function popScore(){
  if(RM)return;
  scoreVal.classList.remove("mt-pop");
  void scoreVal.offsetWidth;
  scoreVal.classList.add("mt-pop");
 }
 function renderSlots(){
  var vals=S.task?S.task.choices:["–","–","–"];
  slotEls.forEach(function(b,i){b.textContent=vals[i];b.classList.remove("ok","no","hint")});
 }
 function renderLabels(){
  L=labelsFn()||{};
  renderHud();
  ctrls.textContent=L.controls||"";
  applyPackLabels();
  setBadge();
  applyUtilLabels();
  applyTeacherLabels();
  applySpeedLabels();
  applyTipsLabels();
  if(!S.running)showOverlay(false);
 }
 /* ---- teacher task-pack (custom .json) handling ---- */
 function packLabel(k,fb){var v=L[k];return (typeof v==="string"&&v)?v:fb}
 function applyPackLabels(){
  btnLoad.textContent=packLabel("loadJson","\uD83D\uDCC2 Aufgaben (.json)");
  btnClear.textContent=packLabel("clearJson","\u2715 Standard");
 }
 function applyUtilLabels(){
  btnPause.title=packLabel("pause","Pause");
  btnPause.setAttribute("aria-label",btnPause.title);
  btnQuit.title=packLabel("quit","Aufh\u00F6ren");
  btnQuit.setAttribute("aria-label",btnQuit.title);
  updateSoundBtn();
 }
 function updateSoundBtn(){
  var on=soundOn();
  btnSound.textContent=on?"\uD83D\uDD0A":"\uD83D\uDD07";
  btnSound.title=packLabel(on?"soundOn":"soundOff",on?"Ton an":"Ton aus");
  btnSound.setAttribute("aria-label",btnSound.title);
  btnSound.setAttribute("aria-pressed",on?"false":"true");
 }
 /* ---- speed level: persisted choice, applied instantly (fallStep reads S.speed each tick) ---- */
 function setSpeed(v){
  if(!SPEED_FACTORS[v])return;
  S.speed=v;
  try{localStorage.setItem(SPEED_KEY,v)}catch(e){}
  updateSpeedUI();
 }
 function updateSpeedUI(){
  for(var i=0;i<spdInputs.length;i++){
   var on=spdInputs[i].value===S.speed;
   spdInputs[i].checked=on;
   spdInputs[i].parentNode.classList.toggle("on",on);
  }
 }
 function applySpeedLabels(){
  var names=[packLabel("speedBeginner","Beginner"),packLabel("speedAdvanced","Advanced"),packLabel("speedProfessional","Professional")];
  for(var i=0;i<spdTxts.length;i++)spdTxts[i].textContent=names[i];
  updateSpeedUI();
 }
function applyTeacherLabels(){
  tsum.textContent=(teacher.open?"\u25BE ":"\u25B8 ")+packLabel("teacherTitle","F\u00FCr Lehrpersonen: Eigene Aufgaben (.json) erstellen");
  btnTpl2.textContent=packLabel("teacherDownload","\u21E9 Vorlage herunterladen");
 }
 function setBadge(){
  if(pack){
   badge.textContent=pack.title;
   badge.appendChild(el("span","mt-packchip",String(pack.tasks.length)));
   badge.title=pack.title+" \u00B7 "+pack.tasks.length;
  }else{
   badge.textContent="MATH-TETRIS";
   badge.title="";
  }
 }
 function shuffleQueue(){
  packQueue=pack.tasks.map(function(_,i){return i});
  for(var i=packQueue.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=packQueue[i];packQueue[i]=packQueue[j];packQueue[j]=t}
  packPos=0;
 }
 /* ---- side hints: up to 3 per round, visible until the round restarts or is quit ---- */
 function applyTipsLabels(){
  tipsTitle.textContent=packLabel("tipsTitle","\uD83D\uDCA1 Tipps");
 }
 function renderTips(){
  applyTipsLabels();
  tipsCount.textContent=S.tips.length?(S.tips.length+"/3"):"";
  var fbMsg=packLabel("tipFallback","\u00DCberpr\u00FCfe die Rechenrichtung: Plus \u2192 zusammenz\u00E4hlen, Minus \u2192 abziehen.");
  var html="";
  for(var i=0;i<S.tips.length;i++){
   var t=S.tips[i];
   html+="<div class=\"mt-tip\">"+
    "<div class=\"mt-tip-q\">"+esc(t.prompt)+"</div>"+
    "<div class=\"mt-tip-a\">"+esc(packLabel("tipCorrect","Richtig:"))+": <b>"+esc(t.correct)+"</b></div>"+
    "<div class=\"mt-tip-h\">"+esc(t.hint||fbMsg)+"</div>"+
    "</div>";
  }
  tipsList.innerHTML=html;
 }
 function addTip(){
  if(!S.task||S.tips.length>=3)return false; /* keep the first 3 mistakes, never a 4th */
  var t=S.task;
  var right=(t.answerIndex===0||t.answerIndex===1||t.answerIndex===2)?t.answerIndex:0;
  S.tips.push({
   prompt:t.prompt,
   correct:(t.choices&&t.choices[right]!=null)?t.choices[right]:"?",
   hint:(typeof t.hint==="string"&&t.hint.trim())?t.hint.trim():""
  });
  renderTips();
  tips.style.display="";
  if(!RM){
   tips.classList.remove("mt-tips-in");
   void tips.offsetWidth;
   tips.classList.add("mt-tips-in");
  }
  return true;
 }
 function clearTips(){
  S.tips=[];
  tipsList.innerHTML="";
  tipsCount.textContent="";
  tips.classList.remove("mt-tips-in");
  tips.style.display="none";
 }
 function nextPackTask(){
  if(!pack||!pack.tasks.length)return null;
  if(packPos>=packQueue.length)shuffleQueue();
  var src=pack.tasks[packQueue[packPos++]];
  var order=[0,1,2];
  for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=order[i];order[i]=order[j];order[j]=t}
  var choices=[],ans=0;
  for(var k=0;k<3;k++){choices[k]=src.choices[order[k]];if(order[k]===src.answerIndex)ans=k}
  return {prompt:src.prompt,choices:choices,answerIndex:ans,hint:(typeof src.hint==="string"&&src.hint.trim())?src.hint:""};
 }
 function validatePack(data){
  if(!data||typeof data!=="object"||Array.isArray(data))return {error:"format"};
  var tasks=data.tasks;
  if(!Array.isArray(tasks)||tasks.length===0)return {error:"tasks"};
  for(var i=0;i<tasks.length;i++){
   var t=tasks[i];
   if(!t||typeof t!=="object"||Array.isArray(t))return {error:"task",i:i};
   if(typeof t.prompt!=="string"||!t.prompt.trim())return {error:"prompt",i:i};
   if(!Array.isArray(t.choices)||t.choices.length!==3)return {error:"choices",i:i};
   if(!(t.answerIndex===0||t.answerIndex===1||t.answerIndex===2))return {error:"answer",i:i};
  }
  var title=(typeof data.title==="string"&&data.title.trim())?data.title.trim():"Aufgaben";
  return {title:title,tasks:tasks};
 }
 function loadPackFile(file){
  if(!file)return;
  var rd=new FileReader();
  rd.onload=function(){
   var data;
   try{data=JSON.parse(String(rd.result))}
   catch(e){fb.textContent=packLabel("packError","\u2717 Ung\u00FCltiges Aufgaben-JSON");fb.className="mt-fb no";return}
   var v=validatePack(data);
   if(v.error){fb.textContent=packLabel("packError","\u2717 Ung\u00FCltiges Aufgaben-JSON");fb.className="mt-fb no";return}
   pack={title:v.title,tasks:v.tasks};
   shuffleQueue();
   btnClear.style.display="";
   setBadge();
   fb.textContent=packLabel("packLoaded","\u2713 {title} ({n})").replace("{title}",pack.title).replace("{n}",String(pack.tasks.length));
   fb.className="mt-fb ok";
  };
  rd.onerror=function(){fb.textContent=packLabel("packError","\u2717 Ung\u00FCltiges Aufgaben-JSON");fb.className="mt-fb no"};
  rd.readAsText(file);
 }
 function clearPack(){
  pack=null;packQueue=[];packPos=0;
  btnClear.style.display="none";
  setBadge();
 }
 function downloadTemplate(){
  var tpl={title:"Hausaufgaben",tasks:[
   {prompt:"1/2 + 1/4 = ?",choices:["2/6","3/4","2/4"],answerIndex:1},
   {prompt:"3/4 - 1/2 = ?",choices:["1/4","2/2","1/8"],answerIndex:0},
   {prompt:"2/3 \u00D7 3/4 = ?",choices:["6/7","1/2","5/6"],answerIndex:1}
  ]};
  try{
   var blob=new Blob([JSON.stringify(tpl,null,2)],{type:"application/json"});
   var url=URL.createObjectURL(blob);
   var a=el("a");a.href=url;a.download="mathe-tetris-vorlage.json";
   document.body.appendChild(a);a.click();
   setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(url)},0);
  }catch(e){}
 }
 /* Shrinking-playfield geometry: every wrong answer removes 10 % of the
    initial field height (MAX_MISSES misses ⇒ 0 % ⇒ game over); the landing
    line is derived from the current field height, so the block always stops
    cleanly at the shrunken bottom edge. */
 var MAX_MISSES=10;
 function heightPct(){return Math.max(0,100-S.misses*10)}
 function applyHeight(){
  if(!S.baseHeight)return;
  field.style.height=Math.round(S.baseHeight*(heightPct()/100))+"px";
 }
 function resetHeight(){S.baseHeight=0;field.style.height=""}
 function landY(){return Math.max(60,field.clientHeight-76)}
 function place(){
  block.style.left=(S.col*33.333)+"%";
  block.style.transform="translateY("+S.y+"px)";
  beam.style.left=(S.col*33.333)+"%";
  slotEls.forEach(function(b,i){b.classList.toggle("lit",i===S.col&&S.running)});
 }
 function bump(){
  if(RM)return;
  block.classList.remove("mt-bump");
  void block.offsetWidth;
  block.classList.add("mt-bump");
 }
 function popup(text,cls,xPct,yPx){
  var p=el("div","mt-pop-txt"+(cls?" "+cls:""),text);
  p.style.left=xPct+"%";
  p.style.top=Math.max(8,yPx)+"px";
  p.style.transform="translateX(-50%)";
  pops.appendChild(p);
  setTimeout(function(){if(p.parentNode)p.parentNode.removeChild(p)},1100);
 }
 function shake(){
  if(RM)return;
  console_.classList.remove("mt-shake");
  void console_.offsetWidth;
  console_.classList.add("mt-shake");
  setTimeout(function(){console_.classList.remove("mt-shake")},450);
 }
 function showRecord(){
  if(S.record||!bestbox)return;
  S.record=true;
  var r=el("span","mt-record",L.newRecord||"NEW RECORD!");
  bestbox.appendChild(r);
  setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r)},3200);
 }
 function showPauseOverlay(){
  overlay.innerHTML="";
  overlay.className="mt-overlay pause";
  overlay.appendChild(el("h3",null,"PAUSE"));
  var rb=el("button","mt-btn primary",packLabel("resume","\u25B6 Weiter"));rb.type="button";
  rb.addEventListener("click",function(){setPaused(false)});
  overlay.appendChild(rb);
  overlay.style.display="flex";
 }
 /* ---- pause / resume / quit ---- */
 function updatePauseBtn(){
  btnPause.textContent=S.paused?"\u25B6":"\u23F8";
  btnPause.title=packLabel(S.paused?"resume":"pause",S.paused?"\u25B6 Weiter":"Pause");
  btnPause.setAttribute("aria-label",btnPause.title);
  btnPause.setAttribute("aria-pressed",S.paused?"true":"false");
  btnPause.disabled=!S.running;
  btnQuit.disabled=!S.running;
 }
 function setPaused(paused){
  if(!S.running||S.paused===paused)return;
  S.paused=paused;
  if(paused){
   clearTimeout(S.nextTimer);S.nextTimer=null;
   showPauseOverlay();
  }else{
   overlay.className="mt-overlay";
   hideOverlay();
   if(S.lock)newBlock(); /* resume during a locked transition so the game never gets stuck */
  }
  updatePauseBtn();
 }
 /* stop the round cleanly and return to the start overlay (best score already persisted) */
 function quitToStart(){
  if(!S.running)return;
  end(); /* clears timers, resets height, persists best, shows the summary overlay */
  S.paused=false;
  block.style.transform="translateY(-80px)";
  slotEls.forEach(function(b){b.classList.remove("ok","no","hint","lit")});
  fb.textContent="";fb.className="mt-fb";
  clearTips();
  showOverlay(false);
  updatePauseBtn();
 }
 function showOverlay(gameOver){
  overlay.innerHTML="";
  if(gameOver){
   overlay.appendChild(el("h3",null,L.gameover||"Game Over!"));
   overlay.appendChild(el("div","mt-final",pad5(S.score)));
   overlay.appendChild(el("div","mt-sub",(L.best||"Best")+": "+pad5(S.best)));
   var rb=el("button","mt-btn primary",L.restart||"Restart");rb.type="button";
   rb.addEventListener("click",start);
   overlay.appendChild(rb);
  }else{
   var sb=el("button","mt-btn primary",L.start||"Start");sb.type="button";
   sb.addEventListener("click",start);
   overlay.appendChild(sb);
  }
  overlay.className="mt-overlay";
  overlay.style.display="flex";
  updatePauseBtn();
 }
 function hideOverlay(){overlay.style.display="none"}
 /* ---- game flow ---- */
 function newBlock(){
  clearTimeout(S.nextTimer);S.nextTimer=null;
  S.task=(pack?nextPackTask():null)||genFn(S.level)||{prompt:"? + ? = ?",choices:[0,1,2],answerIndex:0};
  S.y=-80;S.col=1;S.lock=false;S.fast=false;
  card.textContent=S.task.prompt;
  fb.textContent="";fb.className="mt-fb";
  renderSlots();place();
 }
 function start(){
  clearTimeout(S.nextTimer);S.nextTimer=null;
  clearInterval(S.timer);S.timer=null;
  S.score=0;S.streak=0;S.misses=0;S.recoverStreak=0;S.correctCount=0;S.level=1;S.running=true;S.record=false;
  clearTips();
  field.style.height="";
  S.baseHeight=field.clientHeight||680;
  S.paused=false;
  overlay.className="mt-overlay";
  hideOverlay();renderHud();newBlock();updatePauseBtn();
  sfx.start();
  S.timer=setInterval(tick,50);
 }
 /* Level 1 ≈ 12 s top-to-bottom; smooth acceleration, capped so it stays playable. */
 function fallStep(){
  var step=Math.min(3+(S.level-1)*0.6,7.5);
  /* the selected speed level scales the normal fall speed (professional 1x =
     original baseline, advanced 1/3x, beginner 1/6x); fast drop stays brisk */
  if(S.fast)step=Math.max(step,30);
  else step*=SPEED_FACTORS[S.speed]||1;
  if(RM)step*=0.6;
  return step;
 }
 function tick(){
  if(!S.running||S.paused||S.lock)return;
  S.y+=fallStep();
  place();
  if(S.y>=landY()){
   /* always resolve on landing: resolve() checks the lane itself, so a task
      that naturally lands in the correct lane counts as a catch (hit/miss) */
   resolve(S.col);
  }
 }
 function fastDrop(){
  if(!S.running||S.paused||S.lock)return;
  S.fast=true;
  sfx.move();
 }
 function move(d){
  if(!S.running||S.paused||S.lock)return;
  var next=Math.max(0,Math.min(2,S.col+d));
  if(next===S.col)return;
  S.col=next;
  place();bump();
  sfx.move();
 }
 function flashSlot(i,cls){
  var b=slotEls[i];if(!b)return;
  b.classList.add(cls);
  setTimeout(function(){b.classList.remove(cls)},400);
 }
 function resolve(col){
  if(!S.running||S.lock||!S.task)return;
  var ok=col===S.task.answerIndex;
  var mid=(col*33.333+16.666);
  if(ok){
   S.lock=true;
   var mult=multiplier();
   var pts=10*mult;
   S.score+=pts;S.streak++;S.correctCount++;
   var newLevel=1+Math.floor(S.correctCount/5);
   var leveled=newLevel>S.level;
   S.level=newLevel;
   if(S.score>S.best){
    S.best=S.score;
    try{localStorage.setItem(storageKey,String(S.best))}catch(e){}
    if(!S.record)showRecord();
   }
   sfx.ok(S.streak);
   popup("+"+pts+(mult>1?" "+(L.combo||"COMBO!"):""),mult>1?"gold":"",mid,S.y+30);
   if(leveled){
    popup(L.lvlUp||"LVL UP!","gold",50,Math.max(40,S.y-30));
    sfx.lvl();
   }
   /* 3-correct-in-a-row recovery: each 3rd consecutive correct answer while
      the field is damaged restores 10 % height (one miss forgiven), slows the fall by one level. */
   if(S.misses>0){
    S.recoverStreak++;
    if(S.recoverStreak>=3){
     S.recoverStreak=0;
     S.misses=Math.max(0,S.misses-1);
     applyHeight();
     S.level=Math.max(1,S.level-1);
     popup(packLabel("recover","\u25B2 +10% \u00B7 SPEED \u22121"),"gold",mid,Math.max(40,S.y-12));
     sfx.recover();
     sfx.bonus();
    }
   }
   popScore();
   fb.textContent="✓";fb.className="mt-fb ok";
   flashSlot(col,"ok");
   renderHud();
   clearTimeout(S.nextTimer);
   S.nextTimer=setTimeout(function(){if(S.running)newBlock()},260);
  }else{
   miss(col);
  }
 }
 function miss(col){
  if(!S.running||S.lock)return;
  S.lock=true;S.streak=0;S.recoverStreak=0;
  S.misses++;
  var tipAdded=addTip();
  sfx.bad();
  applyHeight();
  var right=S.task?S.task.answerIndex:0;
  if(col!=null&&col!==right)flashSlot(col,"no");
  flashSlot(right,"hint");
  var ans=(S.task&&S.task.choices)?S.task.choices[right]:"?";
  popup("▼ "+heightPct()+"%","no",(col!=null?col*33.333+16.666:50),Math.max(40,S.y));
  shake();
  fb.textContent="✗ "+ans;fb.className="mt-fb no";
  renderHud();
  if(S.misses>=MAX_MISSES||heightPct()<=0)end();
  else{
   clearTimeout(S.nextTimer);S.nextTimer=setTimeout(function(){if(S.running)newBlock()},700);
   /* calm reading time: auto-pause right after a new tip was shown (a miss that ends the round stays on Game Over) */
   if(tipAdded&&S.running&&!S.paused)setPaused(true);
  }
 }
 function end(){
  S.running=false;clearInterval(S.timer);S.timer=null;
  clearTimeout(S.nextTimer);S.nextTimer=null;
  S.lock=false;S.fast=false;
  resetHeight();
  block.style.transform="translateY(-80px)";
  slotEls.forEach(function(b){b.classList.remove("lit")});
  sfx.over();
  showOverlay(true);
 }
 /* ---- events ---- */
 btnL.addEventListener("click",function(){move(-1)});
 btnR.addEventListener("click",function(){move(1)});
 btnD.addEventListener("click",fastDrop);
 slotsBox.addEventListener("click",function(e){
  var t=e.target;
  var b=t&&t.closest?t.closest(".mt-slot"):null;
  if(!b)return;
  if(!S.running||S.paused||S.lock)return;
  var col=parseInt(b.dataset.mtCol,10);
  if(S.col!==col){S.col=col;place()}
  resolve(col);
 });
 function onKey(e){
  if(!S.running)return;
  if(S.paused){
   if(e.key==="p"||e.key==="P"||e.key==="Escape"){e.preventDefault();setPaused(false)}
   return;
  }
  if(e.key==="p"||e.key==="P"||e.key==="Escape"){e.preventDefault();setPaused(true);return}
  if(S.lock)return;
  if(e.repeat)return; /* ignore OS auto-repeat (esp. for fast drop) */
  if(container.offsetParent===null)return; /* only act while visible/active */
  if(e.key==="ArrowLeft"){e.preventDefault();move(-1)}
  else if(e.key==="ArrowRight"){e.preventDefault();move(1)}
  else if(e.key==="ArrowDown"||e.key===" "||e.key==="Spacebar"){e.preventDefault();fastDrop()}
 }
 document.addEventListener("keydown",onKey);
 /* ---- teacher task-pack actions ---- */
 btnLoad.addEventListener("click",function(){fileInput.click()});
 fileInput.addEventListener("change",function(){if(this.files&&this.files[0])loadPackFile(this.files[0]);this.value=""});
 btnClear.addEventListener("click",clearPack);
 /* ---- utility bar: pause / quit / sound ---- */
 btnPause.addEventListener("click",function(){setPaused(!S.paused)});
 btnQuit.addEventListener("click",quitToStart);
 btnSound.addEventListener("click",function(){
  try{localStorage.setItem("mathLabSound",soundOn()?"off":"on")}catch(e){}
  updateSoundBtn();
  if(typeof window.updateSoundButton==="function")window.updateSoundButton();
  if(soundOn())tone(880,0.07,"triangle",0.04);
 });
 /* ---- public API ---- */
 renderHud();renderSlots();
 ctrls.textContent=L.controls||"";
 applyPackLabels();setBadge();applyUtilLabels();applyTeacherLabels();applySpeedLabels();applyTipsLabels();
 showOverlay(false);
 return{
  refreshLabels:function(){renderLabels()},
  destroy:function(){
   clearInterval(S.timer);S.timer=null;
   clearTimeout(S.nextTimer);S.nextTimer=null;
   S.running=false;
   resetHeight();
   document.removeEventListener("keydown",onKey);
   container.innerHTML="";
  }
 };
}
window.MatheTetris={mount:mount};
})();