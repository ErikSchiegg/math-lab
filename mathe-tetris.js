/* ================= Mathe-Tetris – reusable framework =================
 * Zero-dependency, offline. Exposes window.MatheTetris.mount(config).
 * Styling is injected once as <style id="mt-styles"> and relies on the
 * math-lab CSS variables (--bg, --bg2, --bg3, --border, --fg, --dim,
 * --teal, --green2, --red, --gold, --blue, --mono) with safe fallbacks.
 * config = {
 *   container:  CSS selector or DOM element,
 *   storageKey: localStorage key for the per-module high score,
 *   labels:     function returning {start, restart, score, best, lives,
 *               streak, gameover, controls} (called on mount & refresh),
 *   generate:   function(level) -> {prompt, choices:[c0,c1,c2], answerIndex}
 * }
 * Returns instance with .refreshLabels() and .destroy().
 */
(function(){
'use strict';
var CSS=[
".mt-field{position:relative;height:400px;background:var(--bg,#0d1117);border:1px solid var(--border,#30363d);border-radius:12px;overflow:hidden;background-image:linear-gradient(to right,transparent calc(33.333% - 1px),var(--border,#30363d) calc(33.333% - 1px),var(--border,#30363d) calc(33.333% + 1px),transparent calc(33.333% + 1px)),linear-gradient(to right,transparent calc(66.666% - 1px),var(--border,#30363d) calc(66.666% - 1px),var(--border,#30363d) calc(66.666% + 1px),transparent calc(66.666% + 1px));background-size:100% 100%}",
".mt-hud{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 10px}",
".mt-chip{display:inline-flex;align-items:center;gap:6px;background:var(--bg2,#161b22);border:1px solid var(--border,#30363d);border-radius:999px;padding:4px 12px;font-family:var(--mono,monospace);font-size:12px;color:var(--dim,#8b949e)}",
".mt-chip b{color:var(--fg,#e6edf3)}",
".mt-block{position:absolute;top:0;left:0;width:33.333%;display:flex;justify-content:center;transform:translateY(-70px);z-index:2;pointer-events:none;transition:transform .12s ease-out}",
".mt-card{background:var(--bg3,#21262d);border:1px solid var(--teal,#39d2c0);border-radius:10px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace);font-size:clamp(17px,4vw,24px);padding:10px 16px;box-shadow:0 0 12px rgba(57,210,192,.25);white-space:nowrap}",
".mt-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}",
".mt-slot{background:var(--bg3,#21262d);border:1px solid var(--border,#30363d);border-radius:10px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace);font-size:clamp(16px,3.6vw,21px);padding:14px 6px;cursor:pointer;transition:border-color .15s,background .15s}",
".mt-slot:hover{border-color:var(--teal,#39d2c0)}",
".mt-slot.ok{border-color:var(--green2,#56d364);background:rgba(86,211,100,.12);color:var(--green2,#56d364)}",
".mt-slot.no{border-color:var(--red,#f85149);background:rgba(248,81,73,.12);color:var(--red,#f85149)}",
".mt-slot.hint{border-color:var(--gold,#e3b341);background:rgba(227,179,65,.10)}",
".mt-fb{text-align:center;min-height:26px;margin-top:8px;font-size:14px;color:var(--dim,#8b949e)}",
".mt-fb.ok{color:var(--green2,#56d364)}",
".mt-fb.no{color:var(--red,#f85149)}",
".mt-ctl{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}",
".mt-btn{background:var(--bg3,#21262d);border:1px solid var(--border,#30363d);border-radius:8px;color:var(--fg,#e6edf3);font-family:var(--mono,monospace);font-size:14px;padding:10px 16px;min-width:52px;min-height:44px;cursor:pointer}",
".mt-btn:hover{border-color:var(--teal,#39d2c0);color:var(--teal,#39d2c0)}",
".mt-btn.primary{background:var(--teal,#39d2c0);border-color:var(--teal,#39d2c0);color:var(--bg,#0d1117);font-weight:bold;padding:10px 22px}",
".mt-ctrls{color:var(--dim,#8b949e);font-size:12px;text-align:center;margin-top:10px}",
".mt-overlay{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(13,17,23,.9);text-align:center;padding:16px}",
".mt-overlay h3{color:var(--red,#f85149);font-size:20px;margin:0}",
".mt-overlay .mt-final{font-size:28px;color:var(--teal,#39d2c0);font-family:var(--mono,monospace)}",
".mt-overlay .mt-sub{color:var(--dim,#8b949e);font-size:13px}",
"@media(max-width:760px){.mt-field{height:360px}}",
"@media(prefers-reduced-motion:reduce){.mt-block{transition:none}}"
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
function beep(ok){
 if(typeof window.playSound==="function"){try{window.playSound(ok)}catch(e){}}
}
function mount(config){
 var cfg=config||{};
 var container=typeof cfg.container==="string"?document.querySelector(cfg.container):cfg.container;
 if(!container)throw new Error("MatheTetris.mount: container not found");
 var storageKey=cfg.storageKey||"matheTetrisBest";
 var labelsFn=typeof cfg.labels==="function"?cfg.labels:function(){return{}};
 var genFn=typeof cfg.generate==="function"?cfg.generate:function(l){return{prompt:l+" + "+l+" = ?",choices:[2*l,l,l+1],answerIndex:0}};
 injectStyles();
 var L=labelsFn()||{};
 var S={score:0,streak:0,lives:3,col:1,y:-70,task:null,running:false,timer:null,lock:false,correctCount:0,level:1,best:0};
 try{S.best=Math.max(0,parseInt(localStorage.getItem(storageKey),10)||0)}catch(e){S.best=0}
 /* ---- build DOM ---- */
 container.innerHTML="";
 var hud=el("div","mt-hud");
 var chipScore=el("span","mt-chip","<span></span> <b>0</b>");
 var chipBest=el("span","mt-chip","<span></span> <b>0</b>");
 var chipStreak=el("span","mt-chip","<span></span> <b>0</b>");
 var chipLives=el("span","mt-chip","<span></span> <b></b>");
 hud.appendChild(chipScore);hud.appendChild(chipBest);hud.appendChild(chipStreak);hud.appendChild(chipLives);
 var field=el("div","mt-field");
 var block=el("div","mt-block");
 var card=el("span","mt-card","? + ? = ?");
 block.appendChild(card);
 var overlay=el("div","mt-overlay");
 field.appendChild(block);field.appendChild(overlay);
 var slotsBox=el("div","mt-slots");
 var slotEls=[];
 for(var i=0;i<3;i++){
  var b=el("button","mt-slot","–");
  b.type="button";
  b.dataset.mtCol=String(i);
  slotsBox.appendChild(b);slotEls.push(b);
 }
 var fb=el("div","mt-fb","");
 var ctl=el("div","mt-ctl");
 var btnL=el("button","mt-btn","◀");btnL.type="button";
 var btnD=el("button","mt-btn","⬇");btnD.type="button";
 var btnR=el("button","mt-btn","▶");btnR.type="button";
 ctl.appendChild(btnL);ctl.appendChild(btnD);ctl.appendChild(btnR);
 var ctrls=el("p","mt-ctrls","");
 container.appendChild(hud);container.appendChild(field);container.appendChild(slotsBox);container.appendChild(fb);container.appendChild(ctl);container.appendChild(ctrls);
 /* ---- rendering ---- */
 function renderHud(){
  chipScore.firstChild.textContent=L.score||"Score";chipScore.lastChild.textContent=String(S.score);
  chipBest.firstChild.textContent=L.best||"Best";chipBest.lastChild.textContent=String(S.best);
  chipStreak.firstChild.textContent=L.streak||"Streak";chipStreak.lastChild.textContent=String(S.streak);
  chipLives.firstChild.textContent=L.lives||"Lives";
  chipLives.lastChild.textContent=("❤️".repeat(S.lives)+"🖤".repeat(Math.max(0,3-S.lives)));
 }
 function renderSlots(){
  var vals=S.task?S.task.choices:["–","–","–"];
  slotEls.forEach(function(b,i){b.textContent=vals[i];b.classList.remove("ok","no","hint")});
 }
 function renderLabels(){
  L=labelsFn()||{};
  renderHud();
  ctrls.textContent=L.controls||"";
  if(!S.running)showOverlay(false);
 }
 function place(){
  block.style.left=(S.col*33.333)+"%";
  block.style.transform="translateY("+S.y+"px)";
 }
 function showOverlay(gameOver){
  overlay.innerHTML="";
  if(gameOver){
   overlay.appendChild(el("h3",null,L.gameover||"Game Over!"));
   overlay.appendChild(el("div","mt-final",String(S.score)));
   overlay.appendChild(el("div","mt-sub",(L.best||"Best")+": "+S.best));
   var rb=el("button","mt-btn primary",L.restart||"Restart");rb.type="button";
   rb.addEventListener("click",start);
   overlay.appendChild(rb);
  }else{
   var sb=el("button","mt-btn primary",L.start||"Start");sb.type="button";
   sb.addEventListener("click",start);
   overlay.appendChild(sb);
  }
  overlay.style.display="flex";
 }
 function hideOverlay(){overlay.style.display="none"}
 /* ---- game flow ---- */
 function newBlock(){
  S.task=genFn(S.level)||{prompt:"? + ? = ?",choices:[0,1,2],answerIndex:0};
  S.y=-70;S.col=1;S.lock=false;
  card.textContent=S.task.prompt;
  fb.textContent="";fb.className="mt-fb";
  renderSlots();place();
 }
 function start(){
  S.score=0;S.streak=0;S.lives=3;S.correctCount=0;S.level=1;S.running=true;
  hideOverlay();renderHud();newBlock();
  clearInterval(S.timer);
  S.timer=setInterval(tick,50);
 }
 function tick(){
  if(!S.running)return;
  var step=reducedMotion()?2:(3+(S.level-1));
  S.y+=step;
  place();
  if(S.y>=field.clientHeight-40)miss(null);
 }
 function fastDrop(){
  if(!S.running||S.lock)return;
  S.y+=80;place();
  if(S.y>=field.clientHeight-40)miss(null);
 }
 function move(d){
  if(!S.running)return;
  S.col=Math.max(0,Math.min(2,S.col+d));
  place();
 }
 function flashSlot(i,cls){
  var b=slotEls[i];if(!b)return;
  b.classList.add(cls);
  setTimeout(function(){b.classList.remove(cls)},400);
 }
 function resolve(col){
  if(!S.running||S.lock||!S.task)return;
  S.lock=true;
  var ok=col===S.task.answerIndex;
  beep(ok);
  if(ok){
   S.score+=10;S.streak++;S.correctCount++;
   S.level=1+Math.floor(S.correctCount/5);
   if(S.score>S.best){S.best=S.score;try{localStorage.setItem(storageKey,String(S.best))}catch(e){}}
   fb.textContent="✓";fb.className="mt-fb ok";
   flashSlot(col,"ok");
   renderHud();
   setTimeout(function(){if(S.running)newBlock()},200);
  }else{
   miss(col);
  }
 }
 function miss(col){
  if(!S.running||S.lock)return;
  S.lock=true;S.lives--;S.streak=0;
  beep(false);
  var right=S.task?S.task.answerIndex:0;
  if(col!=null&&col!==right)flashSlot(col,"no");
  flashSlot(right,"hint");
  var ans=(S.task&&S.task.choices)?S.task.choices[right]:"?";
  fb.textContent="✗ "+ans;fb.className="mt-fb no";
  renderHud();
  if(S.lives<=0)end();
  else setTimeout(function(){if(S.running)newBlock()},700);
 }
 function end(){
  S.running=false;clearInterval(S.timer);S.timer=null;
  block.style.transform="translateY(-70px)";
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
  if(!S.running)return;
  var col=parseInt(b.dataset.mtCol,10);
  if(S.col!==col){S.col=col;place()}
  resolve(col);
 });
 function onKey(e){
  if(!S.running)return;
  if(container.offsetParent===null)return; /* only act while visible/active */
  if(e.key==="ArrowLeft"){e.preventDefault();move(-1)}
  else if(e.key==="ArrowRight"){e.preventDefault();move(1)}
  else if(e.key==="ArrowDown"||e.key===" "||e.key==="Spacebar"){e.preventDefault();fastDrop()}
 }
 document.addEventListener("keydown",onKey);
 /* ---- public API ---- */
 renderHud();renderSlots();
 showOverlay(false);
 return{
  refreshLabels:function(){renderLabels()},
  destroy:function(){
   clearInterval(S.timer);S.running=false;
   document.removeEventListener("keydown",onKey);
   container.innerHTML="";
  }
 };
}
window.MatheTetris={mount:mount};
})();