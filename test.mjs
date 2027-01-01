// Run: node test.mjs  (checks the rules, then plays bot games to gauge balance)
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('index.html',import.meta.url),'utf8').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const {newGame,applyPlans,flow,forecast,score,winners}=new Function(src+';return{newGame,applyPlans,flow,forecast,score,winners}')();

const flat=()=>{const g=newGame(['a','b']);g.h=g.h.map(r=>r.map(()=>5));return g};
let g=flat();
g.drops=[{id:1,r:0,c:3}];flow(g,false);
assert.deepEqual([g.drops[0].c,g.h[1][3]],[3,4],'tie goes straight and wears 1');
g=flat();g.drops=[{id:1,r:4,c:3}];flow(g,false);
assert.deepEqual([g.farms[3],g.h[5][3]],[1,6],'farm row gains silt');
g=flat();g.h[1][2]=g.h[1][4]=1;g.drops=[{id:1,r:0,c:3}];flow(g,false);
assert.equal(g.drops[0].c,2,'side tie goes left');
g=flat();g.drops=[{id:1,r:0,c:0}];flow(g,false);assert.equal(g.drops[0].c,0,'stays on the board');
g=flat();g.h[1][1]=0;applyPlans(g,[{r:1,c:1},{r:1,c:1,stone:true}]);assert.equal(g.h[1][1],1,'changes stack in any order');
assert.equal(score({farms:[0,1]},[3,4]),3,'fourth drop floods');
g=flat();g.farms=[2,2,0,0,0,0,0];g.players=[{farms:[0,2],stones:1},{farms:[1,3],stones:2}];
assert.deepEqual(winners(g),[g.players[1]],'stones break ties');

const pickRandom=a=>a[Math.floor(Math.random()*a.length)];
function moves(g,p){const m=[];for(let r=1;r<6;r++)for(let c=0;c<7;c++){if(g.h[r][c])m.push({r,c});if(p.stones)m.push({r,c,stone:true})}return m}
function planner(g,p){let best=-1,list=[];for(const m of moves(g,p)){const s=score(p,forecast(g,[m]).farms)*10-(m.stone?1:0);if(s>best){best=s;list=[]}if(s===best)list.push(m)}return pickRandom(list)}
function play(bots,quick){
  const g=newGame(bots.map(String),quick);
  for(;g.round<=g.rounds;g.round++){
    const plans=g.players.map((p,i)=>bots[i]?planner(g,p):pickRandom(moves(g,p)));
    plans.forEach((m,i)=>{if(m.stone)g.players[i].stones--});
    applyPlans(g,plans);
    const f=forecast(g);flow(g,g.round<=g.water);
    if(g.round===g.rounds)assert.deepEqual(f.farms,g.farms,'forecast matches play');
  }
  assert.equal(g.drops.length,0);assert.equal(g.farms.reduce((a,b)=>a+b),quick?8:10);
  return g;
}
for(const quick of [false,true])for(const bots of [[1,0],[1,1],[1,0,0],[1,1,1],[1,0,0,0],[1,1,1,1]]){
  const N=quick?200:60;let first=0,shared=0,floods=0,pts=0,zero=0;
  for(let i=0;i<N;i++){const g=play(bots,quick),w=winners(g);
    if(w.length>1)shared++;else if(w[0]===g.players[0])first++;
    floods+=g.farms.filter(n=>n>3).length;
    for(const p of g.players){const s=score(p,g.farms);pts+=s;if(!s)zero++}}
  console.log(`${quick?'quick':'full'} bots ${bots} (1=plans): seat 1 wins ${(first/N*100).toFixed(0)}%, shared ${(shared/N*100).toFixed(0)}%, floods/game ${(floods/N).toFixed(2)}, avg score ${(pts/N/bots.length).toFixed(2)}, zero scores ${(zero/N/bots.length*100).toFixed(0)}%`);
}
console.log('rules ok');
