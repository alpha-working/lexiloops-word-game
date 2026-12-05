// routes.js — loop routes, acts, and score breakdowns (one job: route economy)
const SAFE_LOOPS="AEIOULNRST";
const WILD_LOOPS="JQXZ";
const ACTS=[
  {name:"Act 1 · Warm-up",goal:40,turns:[1,3]},
  {name:"Act 2 · Risk pays",goal:90,turns:[4,7]},
  {name:"Act 3 · Wild loops",goal:135,turns:[8,10]},
];
function actForTurn(turn){return ACTS.find(a=>turn>=a.turns[0]&&turn<=a.turns[1])||ACTS[2];}
function routeForWord(word,loopLetter){
  const next=middleLetter(word);
  if(next===loopLetter)return{next,kind:"ECHO",bonus:4,label:"Echo route · same loop"};
  if(WILD_LOOPS.includes(next))return{next,kind:"WILD",bonus:9,label:"Wild route · rare loop"};
  if(SAFE_LOOPS.includes(next))return{next,kind:"SAFE",bonus:0,label:"Safe route · friendly loop"};
  return{next,kind:"RISKY",bonus:5,label:"Risky route · bold loop"};
}
function scoreBreakdown(st,word){
  const tiles=[...word].reduce((sum,c)=>sum+(VALUES[c]||1),0);
  const lengthBonus=Math.max(0,(word.length-3)*5);
  const route=routeForWord(word,st.loopLetter);
  const payoff=st.riskPending?3:0;
  const total=tiles+lengthBonus+route.bonus+payoff;
  return{tiles,lengthBonus,route,payoff,total};
}
function rackWords(st){
  const counts={};st.rack.forEach(c=>counts[c]=(counts[c]||0)+1);
  const used=new Set(st.chain.map(c=>c.word));
  const out=[];
  for(const w of DICT){
    const W=w.toUpperCase();
    if(W.length<3||!W.includes(st.loopLetter)||used.has(W))continue;
    const need={};let ok=true;
    for(const c of W){need[c]=(need[c]||0)+1;if(need[c]>(counts[c]||0)){ok=false;break;}}
    if(ok)out.push(W);
  }
  return out;
}
function rackRoutes(st){
  const byNext=new Map();
  for(const w of rackWords(st)){
    const r=routeForWord(w,st.loopLetter);
    const cur=byNext.get(r.next)||{next:r.next,kind:r.kind,bonus:r.bonus,count:0,best:0};
    cur.count++;cur.best=Math.max(cur.best,scoreBreakdown(st,w).total);byNext.set(r.next,cur);
  }
  return[...byNext.values()].sort((a,b)=>b.bonus-a.bonus||b.best-a.best||a.next.localeCompare(b.next));
}
function bestRackWord(st){
  const words=rackWords(st);
  if(!words.length)return null;
  return words.sort((a,b)=>scoreBreakdown(st,b).total-scoreBreakdown(st,a).total||b.length-a.length)[0];
}
function endRank(score){
  if(score>=135)return"LOOP MASTER";
  if(score>=115)return"LOOP WEAVER";
  if(score>=90)return"LOOP RUNNER";
  return"LOOP LEARNER";
}
