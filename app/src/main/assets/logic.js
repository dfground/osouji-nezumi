// 問題と手順、難しさの調整。画面には触らない。
// 図(pic)は「あわ」のまとまりの配列。1文字が1個: a,b,c=あわ e=空き x=使ったあわ。大文字は、番号を振って数えるところ
const R=(c,n)=>c.repeat(n);

// 1けた+1けた: 10を作る
function make10(a,b){
 const need=10-a,rest=b-need,ans=a+b,filled=R('a',a)+R('b',need);
 return {kind:'ten',op:'+',a,b,ans,steps:[
  {ask:`${a}は、あと いくつで 10になる?`,hint:'空いているところが、いくつあるかな',ans:need,pic:[R('a',a)+R('e',need),R('b',b)],help:[R('a',a)+R('E',need),R('b',b)],note:`${a} + ${need} = 10`},
  {ask:`${b}から ${need}あげると、のこりは?`,hint:`${b}のうち、${need}こが 10のほうへ 行ったよ`,ans:rest,pic:[filled,R('b',rest)+R('x',need)],help:[filled,R('B',rest)+R('x',need)],note:`${b} - ${need} = ${rest}`},
  {ask:`10と ${rest}で、いくつ?`,hint:'10のまとまりと、のこりを合わせよう',ans,pic:[filled,R('b',rest)],help:[filled.toUpperCase(),R('B',rest)],note:`10 + ${rest} = ${ans}`},
 ]};
}
// 引き算のはじめに、一のくらいどうしで引けるかを考える。yn=「ひける(1)」「ひけない(0)」で答える手順
const canSub=(x,y,at)=>({yn:true,at,ask:`${at?'一のくらい。':''}${x}から ${y}は ひける?`,hint:x>y?`${x}は ${y}より 大きいよ`:`${x}は ${y}より 小さいよ`,ans:x>=y?1:0,help:[R('b',x)],put:{}});
// 13-8 など: 引けなければ10から引く。15-3 など: 一のくらいから引く
function teen(a,b){
 const o=a-10,ans=a-b,judge=Object.assign(canSub(o,b),{pic:[R('a',10),R('b',o)],help:[R('a',10),R('b',o)]});
 if(o>=b){
  const r=o-b;
  return {kind:'ten',op:'-',a,b,ans,steps:[judge,
   {ask:`${o}から ${b}をひくと、のこりは?`,hint:`${o}このうち、${b}こを 使ったよ`,ans:r,pic:[R('a',10),R('b',o)],help:[R('a',10),R('B',r)+R('x',b)],note:`${o} - ${b} = ${r}`},
   {ask:`10と ${r}で、いくつ?`,hint:'10のまとまりと、のこりを合わせよう',ans,pic:[R('a',10),R('b',r)+R('x',b)],help:[R('A',10),R('B',r)+R('x',b)],note:`10 + ${r} = ${ans}`},
  ]};
 }
 const left=10-b;
 return {kind:'ten',op:'-',a,b,ans,steps:[judge,
  {ask:`かわりに、10から ${b}をひくと、のこりは?`,hint:`10のうち、${b}こを 使ったよ`,ans:left,pic:[R('a',10),R('b',o)],help:[R('A',left)+R('x',b),R('b',o)],note:`10 - ${b} = ${left}`},
  {ask:`のこりの ${left}と ${o}で、いくつ?`,hint:'のこったあわを、ぜんぶ合わせよう',ans,pic:[R('a',left)+R('x',b),R('b',o)],help:[R('A',left)+R('x',b),R('B',o)],note:`${left} + ${o} = ${ans}`},
 ]};
}
// 筆算。at=今見るけた('o'=一のくらい 't'=十のくらい)、put=できたあとに筆算へ書くもの
function colAdd(a,b){
 const [at,ao,bt,bo]=[Math.floor(a/10),a%10,Math.floor(b/10),b%10],s=ao+bo,ans=a+b,steps=[];
 const c=s>9?1:0,t=at+bt+c;
 if(c){
  const need=10-ao,full=R('a',ao)+R('b',need);
  steps.push({at:'o',ask:`一のくらい。${ao} + ${bo}は?`,hint:`${bo}から ${need}もらって、10を作ろう`,ans:s,pic:[R('a',ao)+R('e',need),R('b',bo)],help:[full.toUpperCase(),R('B',s-10)],put:{carry:1,o:s-10}});
 }else steps.push({at:'o',ask:`一のくらい。${ao} + ${bo}は?`,hint:'あわを ぜんぶ合わせよう',ans:s,help:[R('A',ao),R('B',bo)],put:{o:s}});
 steps.push({at:'t',ask:c?`十のくらい。くり上がった1も入れて、1 + ${at} + ${bt}は?`:`十のくらい。${at} + ${bt}は?`,hint:'1本が、10のまとまり。ぜんぶで何本かな',ans:t,bars:true,help:[R('C',c),R('A',at),R('B',bt)],put:{t}});
 return {kind:'col',op:'+',a,b,ans,steps};
}
function colSub(a,b){
 const [at,ao,bt,bo]=[Math.floor(a/10),a%10,Math.floor(b/10),b%10],ans=a-b,steps=[canSub(ao,bo,'o')];
 const br=ao<bo?1:0,o=ao+10*br-bo,t=at-br-bt;
 if(br){
  steps.push({at:'t',ask:`十のくらいから 10を1つ かりるよ。${at}は いくつになる?`,hint:`${at}本のうち、1本を 一のくらいに かしたよ`,ans:at-1,bars:true,help:[R('A',at-1)+'x'],put:{lent:at-1}});
  steps.push({at:'o',ask:`かりた10で、一のくらいは ${ao+10}。${ao+10} - ${bo}は?`,hint:`10のほうから ${bo}をひいて、のこりを合わせよう`,ans:o,pic:[R('a',10),R('b',ao)],help:[R('A',10-bo)+R('x',bo),R('B',ao)],put:{o}});
 }else steps.push({at:'o',ask:`一のくらい。${ao} - ${bo}は?`,hint:`${ao}このうち、${bo}こを 使ったよ`,ans:o,help:[R('A',o)+R('x',bo)],put:{o}});
 steps.push({at:'t',ask:`十のくらい。${at-br} - ${bt}は?`,hint:`${at-br}本のうち、${bt}本を 使ったよ`,ans:t,bars:true,help:[R('A',t)+R('x',bt)],put:{t}});
 return {kind:'col',op:'-',a,b,ans,steps};
}

// 難しさの段階。それぞれ、出る数の組を全部並べる。
// 引き算は、くり下がりのあるなしを見分けられるように、3回に1回ほど alt から出す
const pairs=(a0,a1,b0,b1,ok)=>{const r=[];for(let a=a0;a<=a1;a++)for(let b=b0;b<=b1;b++)if(ok(a,b))r.push([a,b]);return r};
const T=n=>Math.floor(n/10),O=n=>n%10;
const TEEN=pairs(13,19,2,8,(a,b)=>O(a)>b); // くり下がりなし
const KEEP=pairs(22,99,11,88,(a,b)=>O(b)>0&&O(a)>O(b)&&T(a)>T(b)),BORROW=pairs(30,98,12,89,(a,b)=>O(a)<O(b)&&T(a)-1>T(b));
const LEVELS=[
 {make:make10,list:pairs(9,9,2,9,()=>true)},
 {make:make10,list:pairs(6,8,3,8,(a,b)=>a+b>10&&a>=b)},
 {make:teen,list:pairs(11,17,8,9,(a,b)=>a-b<10&&a-b>1),alt:TEEN},
 {make:teen,list:pairs(11,15,4,7,(a,b)=>a-b<10),alt:TEEN},
 {make:colAdd,list:pairs(12,87,11,87,(a,b)=>O(a)>0&&O(b)>0&&O(a)+O(b)<10&&T(a)+T(b)<10)},
 {make:colAdd,list:pairs(12,88,12,88,(a,b)=>O(a)+O(b)>10&&T(a)+T(b)<9)},
 {make:colSub,list:KEEP,alt:BORROW},
 {make:colSub,list:BORROW,alt:KEEP},
];
const TOP=LEVELS.length-1;
const clamp=n=>Math.max(0,Math.min(TOP,n));
// n=その部屋の何問目か(0-2)。3問目は1つやさしくする。recent=最近出した問題
function next(level,n,recent=[],rnd=Math.random){
 const l=LEVELS[clamp(n===2?level-1:level)],id=x=>x.join(l.make.name),fresh=(l.alt&&rnd()<1/3?l.alt:l.list).filter(x=>!recent.includes(id(x)));
 const x=fresh[Math.floor(rnd()*fresh.length)];
 return Object.assign(l.make(...x),{id:id(x)});
}
// 1問終わったあとの段階。miss=迷った回数、fast=まだ一度もつまずいていない(1問ごとに上げる)
function adjust({level,streak,fast},n,miss){
 if(miss)return {level:miss>1?clamp(level-1):level,streak:0,fast:false};
 if(n===2)return {level,streak,fast};
 return fast||streak+1>=2?{level:clamp(level+1),streak:0,fast}:{level,streak:streak+1,fast};
}
// ボーナスステージ。手順に分けず、2けたの筆算を自分で書いて解く。1問目は足し算、2問目は引き算、3問目はどちらか
function king(n,recent=[],rnd=Math.random){
 const add=n===0||n===2&&rnd()<.5,hard=rnd()<2/3,make=add?colAdd:colSub,list=add?LEVELS[hard?5:4].list:hard?BORROW:KEEP;
 const id=x=>x.join(make.name),fresh=list.filter(x=>!recent.includes(id(x))),x=fresh[Math.floor(rnd()*fresh.length)];
 return Object.assign(make(...x),{id:id(x)});
}
// ボーナスで間違えたときの一言。よくある間違いなら、そこを言う
function slip({a,b,op,ans},got){
 const ao=O(a),bo=O(b);
 if(op==='+'&&ao+bo>9&&got===ans-10)return 'くり上がりの1を、わすれていない?';
 if(op==='-'&&ao<bo&&O(got)===bo-ao)return `${ao}から ${bo}は ひけないよ。10を かりよう`;
 if(op==='-'&&ao<bo&&got===ans+10)return '10をかりたら、十のくらいは 1へるよ';
 return '一のくらいから、もう一度 見てみよう';
}
if(typeof module!=='undefined')module.exports={LEVELS,TOP,next,adjust,king,slip};
