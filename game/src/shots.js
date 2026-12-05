// shots.js — deterministic screenshot states (one job: shot setup)
function fillTray(st,word){
  const used=new Set();st.tray=[];
  for(const c of word){const i=st.rack.findIndex((L,j)=>L===c&&!used.has(j));if(i>=0){used.add(i);st.tray.push(i);}}
}
function forgeBest(st){const w=findHintWord(st);if(!w)return false;fillTray(st,w);return forge(st).ok;}
function applyShot(st,shot){
  if(shot==="title"){st.started=false;return;}
  if(shot==="play"){
    st.started=true;
    for(let k=0;k<5;k++){if(!forgeBest(st))break;}
    const w=findHintWord(st);
    if(w){fillTray(st,w);const bd=scoreBreakdown(st,w);st.feedback="Choose the route: "+w+" scores "+bd.total+" and loops "+bd.route.next+" back.";st.feedbackKind="ok";}
  }else if(shot==="end"){
    st.started=true;
    let guard=0;while(!st.over&&guard++<12){if(!forgeBest(st))break;}
  }
}
