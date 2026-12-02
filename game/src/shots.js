// shots.js — deterministic screenshot states (one job: shot setup)
function applyShot(st,shot){
  if(shot==="start"){
    // pre-fill a valid word so screenshot 1 shows playable decision + middle highlight
    const hint=findHint(st.rack,st.loopLetter);
    if(hint){const used=new Set();for(const c of hint){const i=st.rack.findIndex((L,j)=>L===c&&!used.has(j));if(i>=0){used.add(i);st.tray.push(i);}}
      st.feedback="Ready to forge "+hint+"? Its middle letter becomes your next loop letter.";}
  }else if(shot==="play"){
    for(let k=0;k<3;k++){const hint=findHint(st.rack,st.loopLetter);if(!hint)break;const used=new Set();st.tray=[];
      for(const c of hint){const i=st.rack.findIndex((L,j)=>L===c&&!used.has(j));if(i>=0){used.add(i);st.tray.push(i);}}forge(st);}
    const hint=findHint(st.rack,st.loopLetter);
    if(hint){const used=new Set();for(const c of hint){const i=st.rack.findIndex((L,j)=>L===c&&!used.has(j));if(i>=0){used.add(i);st.tray.push(i);}}
      st.feedback="Chain growing! Forge "+hint+" — watch its middle letter loop back.";st.feedbackKind="ok";}
  }else if(shot==="end"){
    let guard=0;while(!st.over&&guard++<12){const hint=findHint(st.rack,st.loopLetter);if(!hint)break;const used=new Set();st.tray=[];
      for(const c of hint){const i=st.rack.findIndex((L,j)=>L===c&&!used.has(j));if(i>=0){used.add(i);st.tray.push(i);}}forge(st);}
  }
}
