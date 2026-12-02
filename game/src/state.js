// state.js — round state and forge rules (one job: game logic)
function newRound(seed){
  const rand=seededRand(seed||7);
  const loopLetter="E";
  return {seed:seed||7,rand,score:0,turn:1,maxTurns:10,target:140,loopLetter,rack:drawRack(rand,loopLetter),tray:[],chain:[],best:"",bestScore:0,hints:2,over:false,won:false,feedback:"Build a word containing the loop letter.",feedbackKind:""};
}
function trayWord(st){return st.tray.map(i=>st.rack[i]).join("");}
function validate(st){
  const w=trayWord(st);
  if(w.length<3)return{ok:false,reason:"Too short — words need 3+ letters."};
  if(!w.includes(st.loopLetter))return{ok:false,reason:"Missing loop letter "+st.loopLetter+" — every word must contain it."};
  if(!isWord(w))return{ok:false,reason:w+" is not in the word list — try another forge."};
  return{ok:true,reason:""};
}
function forge(st){
  const v=validate(st);const w=trayWord(st);
  if(!v.ok){st.feedback=v.reason;st.feedbackKind="bad";return{ok:false};}
  const pts=wordScore(w);const mid=middleLetter(w);
  st.score+=pts;st.chain.push({word:w,mid,pts});
  if(pts>st.bestScore){st.bestScore=pts;st.best=w;}
  st.feedback="Forged "+w+" for +"+pts+"! Middle letter "+mid+" is your new loop letter.";st.feedbackKind="ok";
  st.loopLetter=mid;st.tray=[];
  if(st.turn>=st.maxTurns){st.over=true;st.won=st.score>=st.target;}
  else{st.turn++;st.rack=drawRack(st.rand,st.loopLetter);}
  return{ok:true,pts,mid};
}
