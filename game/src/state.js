// state.js — round state and forge rules (one job: game logic)
function newRound(seed){
  const rand=seededRand(seed||7);
  const loopLetter="E";
  const st={seed:seed||7,rand,started:false,score:0,turn:1,maxTurns:10,target:135,loopLetter,rack:[],tray:[],chain:[],best:"",bestScore:0,hints:2,shuffles:2,hintStage:0,riskPending:false,riskyCount:0,echoCount:0,over:false,won:false,feedback:"Build a word containing the loop letter.",feedbackKind:""};
  st.rack=drawRack(rand,loopLetter,[]);
  return st;
}
function trayWord(st){return st.tray.map(i=>st.rack[i]).join("");}
function usedWords(st){return st.chain.map(c=>c.word);}
function validate(st){
  const w=trayWord(st);
  if(w.length<3)return{ok:false,reason:"Too short — words need 3+ letters."};
  if(!w.includes(st.loopLetter))return{ok:false,reason:"Missing loop letter "+st.loopLetter+" — every word must contain it."};
  if(usedWords(st).includes(w))return{ok:false,reason:w+" already forged — loops never repeat."};
  if(!isWord(w))return{ok:false,reason:w+" is not in the word list — try another forge."};
  return{ok:true,reason:""};
}
function forge(st){
  const v=validate(st);const w=trayWord(st);
  if(!v.ok){st.feedback=v.reason;st.feedbackKind="bad";return{ok:false};}
  const bd=scoreBreakdown(st,w);const route=bd.route;
  st.score+=bd.total;
  st.chain.push({word:w,mid:route.next,pts:bd.total,kind:route.kind});
  if(route.kind==="RISKY"||route.kind==="WILD")st.riskyCount++;
  if(route.kind==="ECHO")st.echoCount++;
  if(bd.total>st.bestScore){st.bestScore=bd.total;st.best=w;}
  st.feedback="+"+bd.total+" · "+w+" loops "+route.next+" back · "+route.label+".";
  st.feedbackKind="ok";
  st.riskPending=(route.kind==="RISKY"||route.kind==="WILD");
  st.loopLetter=route.next;st.tray=[];st.hintStage=0;
  if(st.turn>=st.maxTurns){st.over=true;st.won=st.score>=st.target;}
  else{st.turn++;st.rack=drawRack(st.rand,st.loopLetter,usedWords(st));}
  return{ok:true,pts:bd.total,mid:route.next,route};
}
