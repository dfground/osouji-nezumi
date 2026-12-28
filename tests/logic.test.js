const assert=require('assert'),{LEVELS,TOP,next,adjust,king,slip}=require('../app/src/main/assets/logic.js');
let total=0;
LEVELS.forEach((l,n)=>{
 assert(l.list.length>=6,`段階${n}の問題が少ない`);
 for(const [a,b] of [...l.list,...(l.alt||[])]){
  const p=l.make(a,b),tag=`段階${n} ${a}${p.op}${b}`;total++;
  assert.strictEqual(p.ans,p.op==='+'?a+b:a-b,tag);assert(p.ans>0&&p.ans<100,tag);
  for(const s of p.steps){
   assert(Number.isInteger(s.ans)&&s.ans>=0&&s.ans<100,tag);
   if(s.yn){assert.strictEqual(s.ans,a%10>=b%10?1:0,tag);assert(s===p.steps[0]&&p.op==='-',tag);continue}
   // 番号を振るところの数 = 答え
   assert.strictEqual(s.help.join('').replace(/[^A-Z]/g,'').length,s.ans,tag+s.ask);
   for(const g of [...s.help,...(s.pic||[])])assert(g.length<=10,tag);
   // 足し算では、ぬりつぶした丸の合計がいつも答えと同じ(10へ移した分を二重に出さない)
   if(p.op==='+'&&!s.bars)for(const g of [s.pic,s.help])if(g){const c=g.join('').replace(/[ex]/gi,'').length;assert.strictEqual(c,p.kind==='ten'?p.ans:a%10+b%10,tag+s.ask)}
   // 問いの中の式と答えが合う
   const m=s.ask.match(/(\d+(?: [+-] \d+)+)は/);if(m)assert.strictEqual(eval(m[1]),s.ans,tag+s.ask);
   if(s.note){const [x,y]=s.note.split('=');assert.strictEqual(eval(x),eval(y),tag+s.note)}
  }
  assert.strictEqual(p.steps.length,p.op==='+'?(p.kind==='ten'?3:2):p.kind==='col'&&a%10<b%10?4:3,tag);
  // 引き算は、必ず「ひける?」から始める
  assert.strictEqual(!!p.steps[0].yn,p.op==='-',tag);
  if(p.kind==='ten')assert.strictEqual(p.steps.at(-1).ans,p.ans,tag);
  else{const w=Object.assign({},...p.steps.map(s=>s.put));assert.strictEqual(w.t*10+w.o,p.ans,tag);assert(w.t>0,tag);
   assert.strictEqual(!!w.carry,p.op==='+'&&a%10+b%10>9,tag);assert.strictEqual('lent' in w,p.op==='-'&&a%10<b%10,tag)}
 }
});
// 難しさの調整
assert.deepStrictEqual(adjust({level:3,streak:1,fast:false},0,0),{level:4,streak:0,fast:false});
assert.deepStrictEqual(adjust({level:3,streak:1,fast:false},2,0),{level:3,streak:1,fast:false});
assert.deepStrictEqual(adjust({level:3,streak:1,fast:false},1,1),{level:3,streak:0,fast:false});
assert.deepStrictEqual(adjust({level:3,streak:1,fast:false},2,2),{level:2,streak:0,fast:false});
assert.strictEqual(adjust({level:0,streak:0},0,5).level,0);assert.strictEqual(adjust({level:TOP,streak:1},0,0).level,TOP);
// 最初につまずくまでは、1問ごとに上がる(3問目は上げない)
{let s={level:0,streak:0,fast:true};const seen=[];for(let i=0;i<12;i++){seen.push(s.level);s=adjust(s,i%3,0)}
 assert.deepStrictEqual(seen,[0,1,2,2,3,4,4,5,6,6,7,7]);
 assert.deepStrictEqual(adjust(s,2,1),{level:7,streak:0,fast:false});assert.deepStrictEqual(adjust({level:3,streak:0,fast:true},0,2),{level:2,streak:0,fast:false})}
// 最近の問題を続けて出さない。3問目は1つやさしい
for(let v=0;v<=TOP;v++){const r=[];for(let i=0;i<300;i++){const p=next(v,i%3,r);assert(!r.includes(p.id));r.push(p.id);if(r.length>5)r.shift()}
 const e=LEVELS[Math.max(0,v-1)],p=next(v,2);assert([...e.list,...(e.alt||[])].some(x=>x[0]===p.a&&x[1]===p.b)&&p.id.includes(e.make.name))}
// くり下がりのあるなしが混ざる
for(const v of [2,3,6,7]){let n=0;for(let i=0;i<900;i++){const p=next(v,0);n+=p.a%10<p.b%10}const r=v===6?1/3:2/3;assert(Math.abs(n/900-r)<.1,`段階${v} ${n}`)}
// ボーナス: 足し算、引き算、どちらか。答えは2けた。くり上がり、くり下がりのあるなしが混ざる
{const c={};for(let i=0;i<3000;i++){const n=i%3,p=king(n);assert(p.ans>9&&p.ans<100,p.id);assert(n===2||p.op==='+-'[n]);
 const h=p.op==='+'?p.a%10+p.b%10>9:p.a%10<p.b%10;const q=n+p.op+h;c[q]=(c[q]||0)+1}
 assert.strictEqual(Object.keys(c).length,8);assert(Math.abs(c['0+true']/1000-2/3)<.1&&Math.abs(c['1-true']/1000-2/3)<.1);
 const s=(a,op,b,g)=>slip({a,b,op,ans:op==='+'?a+b:a-b},g);
 assert(s(47,'+',28,65).includes('くり上がり'));assert(s(52,'-',18,46).includes('2から 8は ひけない'));assert(s(52,'-',18,44).includes('1へる'));assert(s(47,'+',28,76).includes('一のくらいから'));assert(s(47,'-',12,45).includes('一のくらいから'))}
console.log(`OK 全${total}問`);
