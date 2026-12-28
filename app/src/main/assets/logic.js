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
// 13-8 など: 10から引く
function from10(a,b){
 const o=a-10,left=10-b,ans=a-b;
 return {kind:'ten',op:'-',a,b,ans,steps:[
  {ask:`${a}は、10と いくつ?`,hint:'10のまとまりの 外にあるのは いくつかな',ans:o,pic:[R('a',10),R('b',o)],help:[R('a',10),R('B',o)],note:`${a} = 10 + ${o}`},
  {ask:`10から ${b}をひくと、のこりは?`,hint:`10のうち、${b}こを 使ったよ`,ans:left,pic:[R('a',10),R('b',o)],help:[R('A',left)+R('x',b),R('b',o)],note:`10 - ${b} = ${left}`},
  {ask:`のこりの ${left}と ${o}で、いくつ?`,hint:'のこったあわを、ぜんぶ合わせよう',ans,pic:[R('a',left)+R('x',b),R('b',o)],help:[R('A',left)+R('x',b),R('B',o)],note:`${left} + ${o} = ${ans}`},
 ]};
}
// 筆算。at=今見るけた('o'=一のくらい 't'=十のくらい)、put=できたあとに筆算へ書くもの
function colAdd(a,b){
 const [at,ao,bt,bo]=[Math.floor(a/10),a%10,Math.floor(b/10),b%10],s=ao+bo,ans=a+b,steps=[];
 const c=s>9?1:0,t=at+bt+c;
 if(c){
  const need=10-ao,full=R('a',ao)+R('b',need);
  steps.push({at:'o',ask:`一のくらい。${ao} + ${bo}は?`,hint:`${bo}から ${need}もらって、10を作ろう`,ans:s,pic:[R('a',ao)+R('e',need),R('b',bo)],help:[full.toUpperCase(),R('B',s-10)],put:{}});
  steps.push({at:'o',ask:`${s}の中の 10は、十のくらいへ行くよ。一のくらいに のこるのは?`,hint:'10のまとまりの 外にあるのは いくつかな',ans:s-10,pic:[full,R('b',s-10)],help:[full,R('B',s-10)],put:{carry:1,o:s-10}});
 }else steps.push({at:'o',ask:`一のくらい。${ao} + ${bo}は?`,hint:'あわを ぜんぶ合わせよう',ans:s,help:[R('A',ao),R('B',bo)],put:{o:s}});
 steps.push({at:'t',ask:c?`十のくらい。くり上がった1も入れて、1 + ${at} + ${bt}は?`:`十のくらい。${at} + ${bt}は?`,hint:'1本が、10のまとまり。ぜんぶで何本かな',ans:t,bars:true,help:[R('C',c),R('A',at),R('B',bt)],put:{t}});
 return {kind:'col',op:'+',a,b,ans,steps};
}
function colSub(a,b){
 const [at,ao,bt,bo]=[Math.floor(a/10),a%10,Math.floor(b/10),b%10],ans=a-b,steps=[];
 const br=ao<bo?1:0,o=ao+10*br-bo,t=at-br-bt;
 if(br){
  steps.push({at:'t',ask:`${ao}から ${bo}は ひけない。十のくらいから 10を1つ かりるよ。${at}は いくつになる?`,hint:`${at}本のうち、1本を 一のくらいに かしたよ`,ans:at-1,bars:true,help:[R('A',at-1)+'x'],put:{lent:at-1}});
  steps.push({at:'o',ask:`かりた10で、一のくらいは ${ao+10}。${ao+10} - ${bo}は?`,hint:`10のほうから ${bo}をひいて、のこりを合わせよう`,ans:o,pic:[R('a',10),R('b',ao)],help:[R('A',10-bo)+R('x',bo),R('B',ao)],put:{o}});
 }else steps.push({at:'o',ask:`一のくらい。${ao} - ${bo}は?`,hint:`${ao}このうち、${bo}こを 使ったよ`,ans:o,help:[R('A',o)+R('x',bo)],put:{o}});
 steps.push({at:'t',ask:`十のくらい。${at-br} - ${bt}は?`,hint:`${at-br}本のうち、${bt}本を 使ったよ`,ans:t,bars:true,help:[R('A',t)+R('x',bt)],put:{t}});
 return {kind:'col',op:'-',a,b,ans,steps};
}

// 難しさの段階。それぞれ、出る数の組を全部並べる
const pairs=(a0,a1,b0,b1,ok)=>{const r=[];for(let a=a0;a<=a1;a++)for(let b=b0;b<=b1;b++)if(ok(a,b))r.push([a,b]);return r};
const T=n=>Math.floor(n/10),O=n=>n%10;
const LEVELS=[
 {make:make10,list:pairs(9,9,2,9,()=>true)},
 {make:make10,list:pairs(6,8,3,8,(a,b)=>a+b>10&&a>=b)},
 {make:from10,list:pairs(11,17,8,9,(a,b)=>a-b<10&&a-b>1)},
 {make:from10,list:pairs(11,15,4,7,(a,b)=>a-b<10)},
 {make:colAdd,list:pairs(12,87,11,87,(a,b)=>O(a)>0&&O(b)>0&&O(a)+O(b)<10&&T(a)+T(b)<10)},
 {make:colAdd,list:pairs(12,88,12,88,(a,b)=>O(a)+O(b)>10&&T(a)+T(b)<9)},
 {make:colSub,list:pairs(22,99,11,88,(a,b)=>O(b)>0&&O(a)>O(b)&&T(a)>T(b))},
 {make:colSub,list:pairs(30,98,12,89,(a,b)=>O(a)<O(b)&&T(a)-1>T(b))},
];
const TOP=LEVELS.length-1;
const clamp=n=>Math.max(0,Math.min(TOP,n));
// n=その部屋の何問目か(0-2)。3問目は1つやさしくする。recent=最近出した問題
function next(level,n,recent=[],rnd=Math.random){
 const l=LEVELS[clamp(n===2?level-1:level)],id=x=>x.join(l.make.name),fresh=l.list.filter(x=>!recent.includes(id(x)));
 const x=fresh[Math.floor(rnd()*fresh.length)];
 return Object.assign(l.make(...x),{id:id(x)});
}
// 1問終わったあとの段階。miss=迷った回数
function adjust({level,streak},n,miss){
 if(miss>1)return {level:clamp(level-1),streak:0};
 if(miss===1)return {level,streak:0};
 if(n===2)return {level,streak};
 return streak+1>=2?{level:clamp(level+1),streak:0}:{level,streak:streak+1};
}
if(typeof module!=='undefined')module.exports={LEVELS,TOP,next,adjust};
