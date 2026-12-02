// main.js — boot and input wiring (one job: connect player input to state)
const params=new URLSearchParams(location.search);
const seed=parseInt(params.get("seed")||"7",10);
let st=newRound(seed);
applyShot(st,params.get("shot")||"");
render(st);
function doForge(){const r=forge(st);if(!r.ok){const t=document.getElementById("tray");t.classList.remove("shake");void t.offsetWidth;t.classList.add("shake");}render(st);}
document.getElementById("forgeBtn").onclick=doForge;
document.getElementById("clearBtn").onclick=()=>{st.tray=[];st.feedback="Cleared. Build a word containing "+st.loopLetter+".";st.feedbackKind="";render(st);};
document.getElementById("shuffleBtn").onclick=()=>{st.rack=drawRack(st.rand,st.loopLetter);st.tray=[];st.feedback="New tiles drawn. Find a word with "+st.loopLetter+".";render(st);};
document.getElementById("hintBtn").onclick=()=>{if(st.hints<=0){st.feedback="No hints left — trust your loop!";st.feedbackKind="bad";render(st);return;}
  const hint=findHint(st.rack,st.loopLetter);if(hint){st.hints--;st.feedback="Hint: try "+hint+" (middle "+middleLetter(hint)+" loops next).";st.feedbackKind="ok";}render(st);};
document.getElementById("againBtn").onclick=()=>{st=newRound(seed+st.chain.length+1);render(st);};
document.addEventListener("keydown",e=>{
  if(st.over)return;
  if(e.key==="Enter")doForge();
  else if(e.key==="Backspace"){st.tray.pop();render(st);}
  else if(/^[a-zA-Z]$/.test(e.key)){const L=e.key.toUpperCase();const i=st.rack.findIndex((x,j)=>x===L&&!st.tray.includes(j));if(i>=0){st.tray.push(i);render(st);}}
});
