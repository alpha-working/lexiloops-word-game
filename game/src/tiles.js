// tiles.js — letter values, bag, rack drawing (one job: tile economy)
const VALUES={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10};
const BAG="EEEEEEEEEEEEAAAAAAAAAIIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ";
function seededRand(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function drawRack(rand,loopLetter){
  for(let attempt=0;attempt<60;attempt++){
    const rack=[];const vowels="AEIOU";
    rack.push(loopLetter);
    rack.push(vowels[Math.floor(rand()*5)]);rack.push(vowels[Math.floor(rand()*5)]);
    while(rack.length<8)rack.push(BAG[Math.floor(rand()*BAG.length)]);
    // shuffle
    for(let i=rack.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[rack[i],rack[j]]=[rack[j],rack[i]];}
    if(findHint(rack,loopLetter))return rack;
  }
  return [loopLetter,"E","A","R","S","T","N","L"];
}
function findHint(rack,loopLetter){
  const counts={};rack.forEach(c=>counts[c]=(counts[c]||0)+1);
  let best=null;
  for(const w of DICT){const W=w.toUpperCase();if(W.length<3||!W.includes(loopLetter))continue;const need={};let ok=true;
    for(const c of W){need[c]=(need[c]||0)+1;if(need[c]>(counts[c]||0)){ok=false;break;}}
    if(ok&&(!best||W.length>best.length))best=W;}
  return best;
}
function wordScore(w){let s=0;for(const c of w)s+=VALUES[c]||1;return s+Math.max(0,(w.length-3)*5);}
function middleLetter(w){return w[Math.floor((w.length-1)/2)];}
