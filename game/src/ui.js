// ui.js — rendering only (one job: paint state to screen)
function tileEl(letter,idx,cls,onClick){const d=document.createElement("div");d.className="tile "+(cls||"");d.innerHTML=letter+"<small>"+(VALUES[letter]||1)+"</small>";if(onClick)d.onclick=()=>onClick(idx);return d;}
function render(st){
  document.getElementById("score").textContent=st.score;
  document.getElementById("turn").textContent=Math.min(st.turn,st.maxTurns);
  document.getElementById("loopLetter").textContent=st.loopLetter;
  document.getElementById("streak").textContent="Chain "+st.chain.length+" · Hints "+st.hints;
  const fb=document.getElementById("feedback");fb.textContent=st.feedback;fb.className="feedback "+st.feedbackKind;
  const w=trayWord(st);const midIdx=w.length?Math.floor((w.length-1)/2):-1;
  const tray=document.getElementById("tray");tray.innerHTML="";
  if(!st.tray.length)tray.innerHTML="<span style='color:#9a8fff'>Click tiles below or type letters…</span>";
  st.tray.forEach((ri,pos)=>{tray.appendChild(tileEl(st.rack[ri],ri,(pos===midIdx?"mid ":"")+(st.rack[ri]===st.loopLetter?"loopTile":""),()=>{st.tray=st.tray.filter(x=>x!==ri);render(st);}));});
  document.getElementById("wordPreview").textContent=w||"—";
  const pv=document.getElementById("scorePreview");const mh=document.getElementById("midHint");
  if(w.length>=3){const v=validate(st);if(v.ok){pv.textContent=wordScore(w);mh.textContent="· valid! middle "+middleLetter(w)+" → next loop";}else{pv.textContent="—";mh.textContent="· "+(w.includes(st.loopLetter)?"not in the word list yet":"needs loop letter "+st.loopLetter);}}
  else{pv.textContent=0;mh.textContent="";}
  const rack=document.getElementById("rack");rack.innerHTML="";
  st.rack.forEach((L,i)=>{rack.appendChild(tileEl(L,i,(st.tray.includes(i)?"used ":"")+(L===st.loopLetter?"loopTile":""),()=>{if(!st.over&&!st.tray.includes(i)){st.tray.push(i);render(st);}}));});
  document.getElementById("bar").style.width=Math.min(100,st.score/st.target*100)+"%";
  const chain=document.getElementById("chain");chain.innerHTML=st.chain.length?"":"<span style='color:#9a8fff'>No words yet — forge your first!</span>";
  st.chain.forEach(c=>{const p=document.createElement("div");p.className="pill";p.innerHTML=c.word+" <b>"+c.mid+"→</b> +"+c.pts;chain.appendChild(p);});
  document.getElementById("best").textContent=st.best?st.best+" (+"+st.bestScore+")":"—";
  document.getElementById("hintBtn").textContent="Hint ("+st.hints+")";
  const end=document.getElementById("endBox");
  if(st.over){end.classList.remove("hidden");document.getElementById("endTitle").textContent=st.won?"🏆 You win — loop master!":"Round over — so close!";
    document.getElementById("endText").textContent="Final score "+st.score+"/100 · Best word "+(st.best||"—")+" · Chain: "+st.chain.map(c=>c.word).join(" → ");}
  else end.classList.add("hidden");
}
