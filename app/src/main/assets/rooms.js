// ねずみの家の部屋。絵は 320x200、床は y=150 から下。人間の小物を家具にしている
// id は保存に使うので変えない
const ROOMS=[
{id:'kitchen',name:'台所',wall:'#ffe08a',floor:'#e8894f',fur:'#d97a3c',help:'よごれがひどくて、スープが作れないの',thanks:'やっと、あったかいスープが作れるよ。ありがとう!',art:`
 <rect x="196" y="24" width="100" height="8" rx="3" fill="#b5562a"/><path d="M206 24l34-20v20Z" fill="#ffc21a"/><circle cx="222" cy="19" r="3" fill="#e09a00"/><circle cx="232" cy="14" r="2.500" fill="#e09a00"/>
 <circle cx="262" cy="13" r="11" fill="#4f8fe0"/><circle cx="258" cy="13" r="2" fill="#23508f"/><circle cx="266" cy="13" r="2" fill="#23508f"/><circle cx="285" cy="14" r="9" fill="#f0437a"/><circle cx="282" cy="14" r="1.700" fill="#99204a"/><circle cx="288" cy="14" r="1.700" fill="#99204a"/>
 <rect x="18" y="18" width="64" height="54" rx="6" fill="#8ed8f5" stroke="#fff" stroke-width="6"/><path d="M50 18v54M18 45h64" stroke="#fff" stroke-width="4"/>
 <rect x="226" y="128" width="58" height="30" rx="5" fill="#d9dbe8"/><path d="M255 128c-9-8-3-15 0-21c4 6 9 13 0 21Z" fill="#ff7a1a"/>
 <path d="M228 68h54l5 38h-64Z" fill="#aab0c8"/><path d="M224 68h62" stroke="#7c83a3" stroke-width="7" stroke-linecap="round"/><g fill="#7c83a3"><circle cx="238" cy="80" r="2.500"/><circle cx="250" cy="80" r="2.500"/><circle cx="262" cy="80" r="2.500"/><circle cx="274" cy="80" r="2.500"/><circle cx="244" cy="91" r="2.500"/><circle cx="256" cy="91" r="2.500"/><circle cx="268" cy="91" r="2.500"/></g>`},
{id:'bath',name:'おふろ',wall:'#a8dcf7',floor:'#5fa8d8',fur:'#9a8fa8',help:'ぬるぬるで、おふろに入れないの',thanks:'ひさしぶりのおふろ、気もちいいなあ。ありがとう!',art:`
 <path d="M0 50h320M0 100h320M0 0h320M0-50h320M0-100h320M0-150h320M0-200h320M60-250v400M140-250v400M220-250v400M290-250v400" stroke="#fff" stroke-width="2" opacity=".6"/>
 <path d="M168 88h112c0 44-18 70-56 70s-56-26-56-70Z" fill="#fff"/><path d="M279 98c26-4 26 34-6 32" fill="none" stroke="#fff" stroke-width="9"/><path d="M172 104h104" stroke="#f0437a" stroke-width="6"/><g fill="#f0437a"><circle cx="205" cy="126" r="5"/><circle cx="224" cy="132" r="5"/><circle cx="243" cy="126" r="5"/></g>
 <g fill="#fff" stroke="#8ccdf0" stroke-width="2"><circle cx="184" cy="82" r="11"/><circle cx="203" cy="76" r="14"/><circle cx="226" cy="80" r="12"/><circle cx="246" cy="75" r="15"/><circle cx="266" cy="82" r="11"/><circle cx="290" cy="44" r="7"/><circle cx="272" cy="28" r="4"/></g>
 <path d="M34 24v44" stroke="#2f9e6e" stroke-width="7" stroke-linecap="round"/><rect x="26" y="14" width="24" height="16" rx="4" fill="#fff"/><path d="M20 72h30" stroke="#7c83a3" stroke-width="5" stroke-linecap="round"/>`},
{id:'bed',name:'ねるところ',wall:'#5b57a6',floor:'#3f3c80',fur:'#e0b072',help:'ほこりがまって、くしゃみでねむれないの',thanks:'今夜は、ぐっすりねむれるよ。ありがとう!',art:`
 <circle cx="60" cy="48" r="34" fill="#23215c" stroke="#d9a35c" stroke-width="7"/><path d="M68 28a22 22 0 1 0 12 34a18 18 0 0 1-12-34Z" fill="#ffe67a"/><circle cx="46" cy="38" r="2" fill="#fff"/><circle cx="78" cy="36" r="2" fill="#fff"/>
 <path d="M154 108h140v46h-140Z" fill="#d9a35c"/><path d="M154 126h140v28h-140Z" fill="#e5401c"/><path d="M168 140h112" stroke="#ffd84d" stroke-width="7" stroke-dasharray="14 7"/>
 <rect x="160" y="88" width="44" height="24" rx="11" fill="#fff"/><path d="M200 110c18-22 72-26 96 0v8h-96Z" fill="#5cb85c"/><path d="M202 112c30-8 62-10 92 0M236 97l8 13M262 96l-4 13" stroke="#2f7d38" stroke-width="3" fill="none"/>
 <path d="M252 0v26" stroke="#d9a35c" stroke-width="3"/><path d="M238 34c0-14 28-14 28 0Z" fill="#8a5a2b"/><path d="M241 35h22c0 13-6 18-11 21c-5-3-11-8-11-21Z" fill="#ffd84d"/>`},
{id:'dining',name:'食堂',wall:'#ffb8a8',floor:'#b8505a',fur:'#c9c4bd',help:'テーブルがべたべたで、友だちをよべないの',thanks:'友だちをよんで、いちごパーティーをするよ。ありがとう!',art:`
 <path d="M0 14c40 22 80 22 110 0c36 22 76 22 106 0c36 22 74 22 104 0" fill="none" stroke="#fff" stroke-width="3"/><g><path d="M24 23l9 18 10-15Z" fill="#ffd84d"/><path d="M66 27l12 15 6-18Z" fill="#4f8fe0"/><path d="M136 23l9 18 10-15Z" fill="#5cb85c"/><path d="M176 27l12 15 6-18Z" fill="#ffd84d"/><path d="M246 24l9 18 10-15Z" fill="#4f8fe0"/><path d="M284 26l10 15 7-19Z" fill="#5cb85c"/></g>
 <ellipse cx="226" cy="102" rx="62" ry="12" fill="#e9b872"/><path d="M186 108h80l-10 8v28l12 10h-84l12-10v-28Z" fill="#4fb3a5"/><path d="M196 120h60M196 128h60M196 136h60" stroke="#37897e" stroke-width="3"/><ellipse cx="226" cy="156" rx="50" ry="8" fill="#e9b872"/>
 <path d="M206 72c-4 22 10 28 18 30c9-3 22-10 17-31Z" fill="#e5203c"/><path d="M203 73c8-9 14-3 20-10c6 7 12 1 21 8c-12 8-30 8-41 2Z" fill="#3f9e48"/><g fill="#ffe08a"><circle cx="216" cy="84" r="1.800"/><circle cx="226" cy="90" r="1.800"/><circle cx="234" cy="82" r="1.800"/></g>
 <ellipse cx="184" cy="98" rx="13" ry="4" fill="#fff"/><ellipse cx="268" cy="98" rx="13" ry="4" fill="#fff"/>`},
{id:'books',name:'本の部屋',wall:'#bfe3a0',floor:'#8a6a3e',fur:'#a8683c',help:'ほこりで字が見えなくて、本が読めないの',thanks:'つづきが気になってた本、これから読むんだ。ありがとう!',art:`
 <rect x="18" y="16" width="50" height="60" fill="#fff" stroke="#fff" stroke-width="6" stroke-dasharray="5 4"/><rect x="24" y="22" width="38" height="48" fill="#8ed8f5"/><path d="M24 70l14-24 10 14 6-8 8 18Z" fill="#3f9e48"/><circle cx="52" cy="33" r="5" fill="#ffd84d"/>
 <g><rect x="176" y="40" width="22" height="112" rx="2" fill="#e5401c"/><rect x="199" y="26" width="28" height="126" rx="2" fill="#2450c4"/><rect x="228" y="50" width="18" height="102" rx="2" fill="#ffc21a"/><rect x="247" y="34" width="25" height="118" rx="2" fill="#6b4fa3"/><path d="M276 60l20-6 22 94-22 6Z" fill="#2f9e6e"/></g>
 <g stroke="#fff" stroke-width="3" opacity=".85"><path d="M180 54h14M180 60h14M204 44h18M204 50h18M204 134h18M232 64h10M252 52h15M252 58h15M252 136h15"/></g>
 <path d="M112 142l22-9 22 9v14l-22-8-22 8Z" fill="#fff" stroke="#2b2350" stroke-width="2"/><path d="M134 133v15" stroke="#2b2350" stroke-width="2"/>`},
{id:'toys',name:'あそび場',wall:'#ffd0e4',floor:'#c76aa0',fur:'#f0d9b8',help:'おもちゃが、どろどろであそべないの',thanks:'えんぴつのすべり台、いっしょにすべろうよ。ありがとう!',art:`
 <path d="M196 52l106 92-9 11-106-92Z" fill="#ffc21a"/><path d="M191 58l106 92-4 5-106-92Z" fill="#e09a00"/><path d="M196 52l-9 11-13-22Z" fill="#f5d6a8"/><path d="M180 49l3-3-9-5Z" fill="#2b2350"/>
 <rect x="222" y="112" width="42" height="42" rx="7" fill="#fff"/><circle cx="243" cy="133" r="7" fill="#e5203c"/><circle cx="291" cy="92" r="16" fill="#4f8fe0"/><path d="M280 88c8-10 16 8 23-3" stroke="#fff" stroke-width="4" fill="none"/>
 <path d="M40 0v34M84 0v34" stroke="#b5562a" stroke-width="3"/><rect x="32" y="32" width="60" height="9" rx="4" fill="#b5562a"/><circle cx="130" cy="140" r="13" fill="#2f9e6e"/><circle cx="126" cy="136" r="4" fill="#fff" opacity=".8"/>`},
{id:'entrance',name:'げんかん',wall:'#f7a35c',floor:'#7a5a86',fur:'#7d7f94',help:'どろだらけで、お客さんが帰っちゃうの',thanks:'ぴかぴかのげんかんで、「いらっしゃい」が言えるよ。ありがとう!',art:`
 <path d="M190 152V74c0-60 90-60 90 0v78Z" fill="#8a3f22"/><path d="M200 152V78c0-46 70-46 70 0v74Z" fill="#2f9e6e"/><circle cx="235" cy="74" r="13" fill="#ffe67a" stroke="#fff" stroke-width="4"/><circle cx="258" cy="112" r="5" fill="#ffd84d"/>
 <path d="M18 40h92" stroke="#8a3f22" stroke-width="7" stroke-linecap="round"/><g><path d="M30 44v8M64 44v8M96 44v8" stroke="#8a3f22" stroke-width="4"/><path d="M16 66c0-20 28-20 28 0Z" fill="#8a5a2b"/><path d="M50 66c0-20 28-20 28 0Z" fill="#e5401c"/><path d="M82 66c0-20 28-20 28 0Z" fill="#4f8fe0"/></g>
 <path d="M296 146c-4-34 2-52 12-62c8 20 6 44-4 62" fill="#5cb85c"/><path d="M300 154l5-54" stroke="#2f7d38" stroke-width="3"/><ellipse cx="235" cy="164" rx="56" ry="9" fill="#ffd84d"/>`},
{id:'attic',name:'屋根うら',wall:'#c9a27a',floor:'#86603c',fur:'#d97a3c',help:'くもの巣だらけで、どんぐりをしまえないの',thanks:'冬のどんぐり、これで全部しまえるよ。ありがとう!',art:`
 <path d="M-10 80L160-90L330 80" fill="none" stroke="#86603c" stroke-width="14"/><circle cx="160" cy="44" r="27" fill="#8ed8f5" stroke="#fff" stroke-width="6"/><path d="M160 17v54M133 44h54" stroke="#fff" stroke-width="4"/>
 <g id="ac"><g fill="#d98a3c"><ellipse cx="206" cy="142" rx="13" ry="16"/><ellipse cx="236" cy="142" rx="13" ry="16"/><ellipse cx="266" cy="142" rx="13" ry="16"/><ellipse cx="221" cy="116" rx="13" ry="16"/><ellipse cx="251" cy="116" rx="13" ry="16"/><ellipse cx="236" cy="90" rx="13" ry="16"/></g><g fill="#7a4a20"><path d="M191 136c0-17 30-17 30 0ZM221 136c0-17 30-17 30 0ZM251 136c0-17 30-17 30 0ZM206 110c0-17 30-17 30 0ZM236 110c0-17 30-17 30 0ZM221 84c0-17 30-17 30 0Z"/></g></g>`},
];

// よごれ。1体退治するごとに1まとまり消える
const DIRT=[
 '<path d="M8 92c14-14 30 4 44-6s26 8 18 20-22 4-34 12-40-10-28-26Z"/><circle cx="84" cy="120" r="6"/><path d="M196 172c20-12 48-6 62 2s-6 20-34 18-44-10-28-20Z"/>',
 '<path d="M112 20c16-12 34 2 46-2s22 14 8 22-20 0-30 8-38-16-24-28Z"/><circle cx="100" cy="52" r="5"/><path d="M20 176c22-10 60-8 74 2s-20 16-44 14-46-8-30-16Z"/>',
 '<path d="M256 62c14-14 40-4 50 8s-6 22-20 18-12 8-24 4-18-18-6-30Z"/><circle cx="240" cy="104" r="6"/><path d="M118 168c14-8 40-6 50 2s-14 14-28 12-34-8-22-14Z"/>',
];
const mouseArt=(fur,x,y,sad)=>`<g transform="translate(${x} ${y})" class="ms"><path d="M22 58C4 60 2 40 14 34" fill="none" stroke="#a04a28" stroke-width="5" stroke-linecap="round"/><path d="M36 63v8M50 64v8M84 64v8M95 63v8" stroke="#a04a28" stroke-width="6" stroke-linecap="round"/><path d="M18 62C14 34 40 20 62 24C78 14 104 30 113 50C116 57 108 62 98 63Z" fill="${fur}"/><path d="M30 63C40 52 80 50 98 63Z" fill="#fff" opacity=".7"/><circle cx="70" cy="22" r="11" fill="${fur}" stroke="#2b2350" stroke-opacity=".25" stroke-width="2"/><circle cx="71" cy="23" r="6" fill="#f7b79a"/>${sad?'<circle cx="90" cy="40" r="5" fill="#1a1a2a"/><circle cx="91.500" cy="38" r="1.800" fill="#fff"/><circle cx="88.500" cy="42" r="1" fill="#fff"/><path d="M99 58q4-5 8-1" fill="none" stroke="#7a2f18" stroke-width="2" stroke-linecap="round"/><path d="M104 20c-6 8-5 13 0 13s6-5 0-13Z" fill="#4fb3f0"/>':'<path d="M84 41q6-8 12 0" fill="none" stroke="#1a1a2a" stroke-width="3.500" stroke-linecap="round"/><circle cx="98" cy="49" r="5" fill="#f0437a" opacity=".45"/>'}<circle cx="113" cy="50" r="4" fill="#7a2f18"/></g>`;
// dirt=のこっているよごれの数(0-3)
function roomArt(r,{dirt=0,mouse=null}={}){
 return `<rect x="-200" y="-600" width="720" height="800" fill="${r.wall}"/><rect x="-200" y="150" width="720" height="50" fill="${r.floor}"/>${r.art}<g fill="#54497a" opacity=".82">${DIRT.slice(3-dirt).join('')}</g>${dirt?'':'<g fill="#fff"><path d="M112 30l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z"/><path d="M300 100l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/><path d="M150 100l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/></g>'}${mouse?mouseArt(r.fur,14,104,mouse==='sad'):''}`;
}
// 8部屋そろったお祝い。助けた8匹がケーキを囲む
function partyArt(){
 const m=(i,x,y,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-.56:.56} .56)">${mouseArt(ROOMS[i].fur,0,0,false)}</g>`;
 const conf=[[20,60],[52,30],[88,64],[110,28],[146,20],[176,44],[204,18],[232,58],[262,32],[300,56],[132,54],[284,20]].map(([x,y],i)=>`<rect class="cf" style="animation-delay:${i*130}ms" x="${x}" y="${y}" width="7" height="7" rx="${i%2*3.5}" fill="${['#ffd84d','#ff7aa5','#7fd3f0','#8fe07a'][i%4]}"/>`).join('');
 return `<rect x="-200" y="-600" width="720" height="800" fill="#4a3f9a"/><rect x="-200" y="128" width="720" height="80" fill="#3f9e6e"/>
 <path d="M0 6c54 24 106 24 160 0c54 24 106 24 160 0" fill="none" stroke="#fff" stroke-width="2.500"/><g fill="#ffe67a"><circle cx="30" cy="17" r="6"/><circle cx="80" cy="25" r="6"/><circle cx="130" cy="17" r="6"/><circle cx="190" cy="17" r="6"/><circle cx="240" cy="25" r="6"/><circle cx="290" cy="17" r="6"/></g>${conf}
 <ellipse cx="160" cy="182" rx="50" ry="10" fill="#e9b872"/><path d="M118 134h84v44h-84Z" fill="#ffc21a"/><g fill="#e09a00"><circle cx="134" cy="160" r="6"/><circle cx="160" cy="168" r="5"/><circle cx="186" cy="157" r="7"/></g><path d="M118 134h84v10c-7 9-14 9-21 0c-7 9-14 9-21 0c-7 9-14 9-21 0c-7 9-14 9-21 0Z" fill="#fff"/>
 <path d="M134 100h52v34h-52Z" fill="#ffc21a"/><path d="M134 100h52v8c-6 8-11 8-17 0c-6 8-12 8-18 0c-6 8-11 8-17 0Z" fill="#fff"/><path d="M148 78c-3 16 6 20 12 22c6-2 15-7 12-22Z" fill="#e5203c"/><path d="M146 79c6-7 10-2 14-8c4 6 9 1 14 8c-8 6-20 6-28 0Z" fill="#8fe07a"/>
 ${m(0,2,84)}${m(1,318,84,1)}${m(2,54,92)}${m(3,266,92,1)}${m(4,0,142)}${m(5,320,142,1)}${m(6,50,150)}${m(7,270,150,1)}`;
}
// 親玉を倒したお祝い。屋根に金の旗
const FLAG='<path d="M200 6v-36" stroke="#8a3f22" stroke-width="4" stroke-linecap="round"/><path d="M202-30c12-7 20 7 36 0v20c-16 7-24-7-36 0Z" fill="#ffc21a"/><path d="M216-27l2.400 5 5.500.7-4 3.800 1 5.500-4.900-2.700-4.900 2.700 1-5.500-4-3.800 5.500-.7Z" fill="#fff"/>';
function flagArt(){
 const m=(i,x,y,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-.6:.6} .6)">${mouseArt(ROOMS[i].fur,0,0,false)}</g>`;
 return `<rect x="-200" y="-600" width="720" height="800" fill="#8ed8f5"/><rect x="-200" y="160" width="720" height="60" fill="#5cb85c"/><g fill="#fff" opacity=".9"><circle cx="38" cy="104" r="13"/><circle cx="54" cy="98" r="16"/><circle cx="71" cy="105" r="12"/></g>
 <path d="M150 112h140v58h-140Z" fill="#fff"/><path d="M204 170v-26c0-20 32-20 32 0v26Z" fill="#2f9e6e"/><g fill="#8ed8f5"><rect x="164" y="124" width="26" height="22" rx="3"/><rect x="250" y="124" width="26" height="22" rx="3"/></g><path d="M220 62L304 116H136Z" fill="#e0306a"/><g transform="translate(-60 64) scale(1.4)">${FLAG}</g>
 ${m(0,8,140)}${m(1,66,148)}${m(3,318,146,1)}`;
}
if(typeof module!=='undefined')module.exports={ROOMS};
