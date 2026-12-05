// tiles.js — letter values, bag, rack drawing (one job: tile economy)
const VALUES={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10};
const BAG="EEEEEEEEEEEEAAAAAAAAAIIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ";
function seededRand(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function shuffledRack(rand,loopLetter){
  const rack=[loopLetter];const vowels="AEIOU";
  rack.push(vowels[Math.floor(rand()*5)]);rack.push(vowels[Math.floor(rand()*5)]);
  while(rack.length<8)rack.push(BAG[Math.floor(rand()*BAG.length)]);
  for(let i=rack.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[rack[i],rack[j]]=[rack[j],rack[i]];}
  return rack;
}
function rackChoiceScore(rack,loopLetter,usedWords){
  const probe={rack,loopLetter,chain:(usedWords||[]).map(word=>({word})),riskPending:false};
  const words=rackWords(probe);
  const routes=new Set(words.map(w=>middleLetter(w)));
  const best=words.length?Math.max(...words.map(w=>scoreBreakdown(probe,w).total)):0;
  return{words:words.length,routes:routes.size,best,score:words.length*3+routes.size*8+best};
}
function drawRack(rand,loopLetter,usedWords){
  let fallback=null;
  for(let attempt=0;attempt<220;attempt++){
    const rack=shuffledRack(rand,loopLetter);
    const q=rackChoiceScore(rack,loopLetter,usedWords);
    if(!fallback||q.score>fallback.q.score)fallback={rack,q};
    if(q.words>=3&&q.routes>=2)return rack;
  }
  return fallback?fallback.rack:[loopLetter,"E","A","R","S","T","N","L"];
}
function findHintWord(st){return bestRackWord(st);}
function wordScore(w){let s=0;for(const c of w)s+=VALUES[c]||1;return s+Math.max(0,(w.length-3)*5);}
function middleLetter(w){return w[Math.floor((w.length-1)/2)];}
