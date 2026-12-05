// ui.js — rendering only (one job: paint state to screen)
function tileEl(letter,idx,cls,onClick){const d=document.createElement("div");d.className="tile "+(cls||"");d.innerHTML=letter+"<small>"+(VALUES[letter]||1)+"</small>";if(onClick)d.onclick=()=>onClick(idx);return d;}
function showScreen(name){
  document.getElementById("titleScreen").classList.toggle("hidden",name!=="title");
  document.getElementById("gameScreen").classList.toggle("hidden",name!=="game");
  document.getElementById("endScreen").classList.toggle("hidden",name!=="end");
}
function render(st){
  showScreen(st.over?"end":(st.started?"game":"title"));
  document.getElementById("score").textContent=st.score;
  document.getElementById("target").textContent=st.target;
  document.getElementById("turn").textContent=Math.min(st.turn,st.maxTurns);
  const act=actForTurn(Math.min(st.turn,st.maxTurns));
  document.getElementById("actHud").textContent=act.name;
  document.getElementById("actLine").textContent=act.name+" — reach "+act.goal+(st.riskPending?" · risk payoff armed +3":"");
  document.getElementById("loopLetter").textContent=st.loopLetter;
  const fb=document.getElementById("feedback");fb.textContent=st.feedback;fb.className="feedback "+st.feedbackKind;
  const w=trayWord(st);const midIdx=w.length?Math.floor((w.length-1)/2):-1;
  const tray=document.getElementById("tray");tray.innerHTML="";
  if(!st.tray.length)tray.innerHTML="<span class='trayHint'>Click tiles below or type letters…</span>";
  st.tray.forEach((ri,pos)=>{tray.appendChild(tileEl(st.rack[ri],ri,(pos===midIdx?"mid ":"")+(st.rack[ri]===st.loopLetter?"loopTile":""),()=>{st.tray=st.tray.filter(x=>x!==ri);render(st);}));});
  document.getElementById("wordPreview").textContent=w||"—";
  const pv=document.getElementById("scorePreview");const mh=document.getElementById("midHint");
  if(w.length>=3){
    const v=validate(st);
    if(v.ok){const bd=scoreBreakdown(st,w);pv.textContent="Forge: tiles "+bd.tiles+" + length "+bd.lengthBonus+(bd.route.bonus?" + route "+bd.route.bonus:"")+(bd.payoff?" + payoff "+bd.payoff:"")+" = "+bd.total;mh.textContent="· "+bd.route.label+" → "+bd.route.next;}
    else{pv.textContent="Not forgeable yet";mh.textContent="· "+v.reason;}
  }else{pv.textContent="Forge preview: 0";mh.textContent="· middle tile (pink) becomes next loop";}
  const rack=document.getElementById("rack");rack.innerHTML="";
  st.rack.forEach((L,i)=>{rack.appendChild(tileEl(L,i,(st.tray.includes(i)?"used ":"")+(L===st.loopLetter?"loopTile":""),()=>{if(!st.over&&!st.tray.includes(i)){st.tray.push(i);render(st);}}));});
  document.getElementById("bar").style.width=Math.min(100,st.score/st.target*100)+"%";
  const routes=document.getElementById("routes");routes.innerHTML="";
  rackRoutes(st).slice(0,5).forEach(r=>{const c=document.createElement("div");c.className="routeChip "+r.kind.toLowerCase();c.innerHTML=st.loopLetter+" → <b>"+r.next+"</b><span>"+r.kind+(r.bonus?" +"+r.bonus:"")+"</span>";routes.appendChild(c);});
  const chain=document.getElementById("chain");chain.innerHTML=st.chain.length?"":"<span class='empty'>No words yet — forge your first loop.</span>";
  st.chain.forEach(c=>{const p=document.createElement("div");p.className="pill "+c.kind.toLowerCase();p.innerHTML="<b>"+c.word+"</b><span>"+c.mid+" →</span><em>+"+c.pts+"</em>";chain.appendChild(p);});
  document.getElementById("best").textContent=st.best?st.best+" (+"+st.bestScore+")":"—";
  document.getElementById("riskyCount").textContent=st.riskyCount;
  document.getElementById("echoCount").textContent=st.echoCount;
  document.getElementById("hintCount").textContent=st.hints;
  document.getElementById("hintBtn").textContent="Hint ("+st.hints+")";
  document.getElementById("shuffleBtn").textContent="Shuffle ("+st.shuffles+")";
  if(st.over){
    document.getElementById("endBadge").textContent=st.won?"YOU WIN · "+st.target+" REACHED":"ROUND COMPLETE · SO CLOSE";
    document.getElementById("endTitle").textContent=endRank(st.score);
    document.getElementById("finalScore").textContent=st.score;
    document.getElementById("endText").textContent=(st.won?"The loop held for all ten forges.":"The loop ended at "+st.score+" — one bolder route could flip it.")+" Best word "+(st.best||"—")+".";
    const ec=document.getElementById("endChain");ec.innerHTML="";
    st.chain.forEach(c=>{const s=document.createElement("span");s.className=c.kind.toLowerCase();s.textContent=c.word+" → "+c.mid;ec.appendChild(s);});
    document.getElementById("endBest").textContent=st.best?st.best+" +"+st.bestScore:"—";
    document.getElementById("endRisky").textContent=st.riskyCount;
    document.getElementById("endEcho").textContent=st.echoCount;
  }
}
