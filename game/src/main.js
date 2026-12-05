// main.js — boot and input wiring (one job: connect player input to state)
const params=new URLSearchParams(location.search);
const seed=parseInt(params.get("seed")||"7",10);
let st=newRound(seed);st.started=false;
applyShot(st,params.get("shot")||"");
render(st);
function doForge(){const r=forge(st);if(!r.ok){const t=document.getElementById("tray");t.classList.remove("shake");void t.offsetWidth;t.classList.add("shake");}render(st);}
document.getElementById("playBtn").onclick=()=>{st.started=true;st.feedback="Forge a word containing "+st.loopLetter+". Its pink middle tile loops back.";render(st);};
document.getElementById("forgeBtn").onclick=doForge;
document.getElementById("clearBtn").onclick=()=>{st.tray=[];st.feedback="Cleared. Build a word containing "+st.loopLetter+".";st.feedbackKind="";render(st);};
document.getElementById("shuffleBtn").onclick=()=>{
  if(st.shuffles<=0){st.feedback="No shuffles left — the loop must be solved as dealt.";st.feedbackKind="bad";render(st);return;}
  st.shuffles--;st.rack=drawRack(st.rand,st.loopLetter,usedWords(st));st.tray=[];st.hintStage=0;st.feedback="New rack dealt. Routes changed — find a word with "+st.loopLetter+".";st.feedbackKind="";render(st);
};
document.getElementById("hintBtn").onclick=()=>{
  if(st.hints<=0){st.feedback="No hints left — trust your loop!";st.feedbackKind="bad";render(st);return;}
  const hint=findHintWord(st);if(!hint){st.feedback="No word found — shuffle the rack.";st.feedbackKind="bad";render(st);return;}
  st.hints--;
  if(st.hintStage===0){const r=routeForWord(hint,st.loopLetter);st.feedback="Hint: a "+hint.length+"-letter word can loop to "+r.next+" ("+r.kind.toLowerCase()+" route).";st.hintStage=1;}
  else{st.feedback="Hint: try "+hint+" — middle "+middleLetter(hint)+" loops next.";st.hintStage=0;}
  st.feedbackKind="ok";render(st);
};
document.getElementById("againBtn").onclick=()=>{st=newRound(seed+st.chain.length+st.score+1);st.started=true;render(st);};
document.addEventListener("keydown",e=>{
  if(!st.started){if(e.key==="Enter"){st.started=true;render(st);}return;}
  if(st.over)return;
  if(e.key==="Enter")doForge();
  else if(e.key==="Backspace"){st.tray.pop();render(st);}
  else if(/^[a-zA-Z]$/.test(e.key)){const L=e.key.toUpperCase();const i=st.rack.findIndex((x,j)=>x===L&&!st.tray.includes(j));if(i>=0){st.tray.push(i);render(st);}}
});
