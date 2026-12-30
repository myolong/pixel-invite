// 마음 뽑기: 뽑기 기계, 인형 모으기, 카드·선물 뽑기통 링크 만들기와 받기.
// body의 data-page가 card·gift면 받은 링크를 여는 화면(maeum-card.html, maeum-gift.html), 없으면 만드는 화면(maeum.html).
'use strict';

(function(){
const $=i=>document.getElementById(i),INK='#2c2b33',CS=['#ffd23f','#ff8a7a','#8ecbff','#a9d67a','#d3b0f2'];
const COL={red:'#ff6f5e',yel:'#ffd23f',blue:'#8ecbff'};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ms=n=>calm?1:n;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),pick=a=>a[Math.floor(Math.random()*a.length)];

/* 인형: 하얀 선 그림 위에 크레용 색을 겹칩니다 */
const NAME={gyul:'귤이',bun:'찐빵이',bam:'밤이',mu:'무무',gamja:'감자',kong:'완두',egg:'병아리',goguma:'고구마',mush:'버섯이',rice:'주먹밥이',fish:'붕어빵이',tofu:'두부'};
const KEYS=Object.keys(NAME);
function draw(k,col){
 const L=col?'':`stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`,c=v=>col?v:'#fff';
 const p=(d,v)=>`<path d="${d}" fill="${c(v)}" ${L}/>`,ln=d=>col?'':`<path d="${d}" fill="none" ${L}/>`;
 const feet=(v,y=38)=>[-14,14].map(x=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="6.5" fill="${c(v)}" ${L}/>`).join('');
 const face=(y,w=13)=>col?[-w-8,w+8].map(x=>`<ellipse cx="${x}" cy="${y+8}" rx="6" ry="3.6" fill="#f0705a" opacity=".55"/>`).join(''):`<circle cx="${-w}" cy="${y}" r="3.1" fill="${INK}"/><circle cx="${w}" cy="${y}" r="3.1" fill="${INK}"/><path d="M-4 ${y+6}q4 4.5 8 0" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>`;
 const el=(x,y,a,b,v)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c(v)}" ${L}/>`;
 return {
 gyul:()=>feet('#e8821e')+el(0,4,45,37,'#ffa63d')+p('M0 -32q2 -16 24 -16q-2 16 -24 16z','#5da356')+ln('M0 -31v-7')+face(4),
 bun:()=>feet('#eadfce')+p('M-46 18C-48 -12 -22 -26 -6 -34q6 -6 12 0C22 -26 48 -12 46 18C44 42 -44 42 -46 18z','#ffeccb')+ln('M0 -34q-3 12 -16 18M0 -34q1 12 0 19M0 -34q4 12 17 17')+face(10),
 bam:()=>feet('#a06a42')+p('M0 -42C16 -30 46 -22 44 10C42 38 -42 38 -44 10C-46 -22 -16 -30 0 -42z','#c07b4c')+p('M-43 15C-30 6 30 6 43 15C38 38 -38 38 -43 15z','#efcfa2')+face(-4),
 mu:()=>p('M-4 -30C-26 -40 -26 -56 -20 -60C-8 -58 -4 -46 0 -34C2 -52 8 -64 16 -64C24 -54 14 -38 4 -30z','#6fb163')+feet('#e6efd2',42)+p('M-32 -18C-26 -36 26 -36 32 -18C40 10 30 42 0 44C-30 42 -40 10 -32 -18z','#f4f8e4')+(col?'<path d="M-32 -18C-26 -36 26 -36 32 -18C20 -10 -20 -10 -32 -18z" fill="#bcd99a"/>':'')+face(6,11),
 gamja:()=>feet('#cfa566')+p('M-40 -6C-44 -34 -10 -40 10 -36C38 -34 50 -8 42 16C34 42 -28 42 -40 24C-46 14 -38 6 -40 -6z','#e6c17e')+(col?'':`<g fill="${INK}" opacity=".6"><ellipse cx="22" cy="-20" rx="3" ry="2"/><ellipse cx="-24" cy="-16" rx="2.5" ry="1.6"/><ellipse cx="30" cy="20" rx="2.5" ry="1.6"/></g>`)+face(2),
 kong:()=>feet('#5f9f57',36)+p('M-54 2C-40 -34 40 -34 54 2C40 40 -40 40 -54 2z','#7dbd6c')+[-26,0,26].map((q,i)=>`<circle cx="${q}" cy="2" r="${i==1?15:13}" fill="${c('#cfeaa0')}" ${L}/>`+(col?'':`<circle cx="${q-4}" cy="1" r="2" fill="${INK}"/><circle cx="${q+4}" cy="1" r="2" fill="${INK}"/><path d="M${q-2} 6q2 2 4 0" stroke="${INK}" stroke-width="1.6" fill="none"/>`)).join(''),
 egg:()=>feet('#f0b83a')+p('M0 -40C24 -40 40 -4 38 14C34 42 -34 42 -38 14C-40 -4 -24 -40 0 -40z','#ffd95c')+(col?'<path d="M0 -44C22 -44 34 -24 38 -8L26 -14L14 -4L0 -14L-14 -4L-26 -14L-38 -8C-34 -24 -22 -44 0 -44z" fill="#fff"/>':p('M0 -44C22 -44 34 -24 38 -8L26 -14L14 -4L0 -14L-14 -4L-26 -14L-38 -8C-34 -24 -22 -44 0 -44z'))+face(10),
 goguma:()=>feet('#a05070')+p('M-56 6C-44 -26 -12 -34 14 -32C40 -30 48 -14 58 -8C52 14 34 36 4 38C-24 40 -42 24 -56 6z','#cc7393')+ln('M-34 -8q5 -3 9 -2M28 22q6 -1 9 -5')+face(4),
 mush:()=>feet('#e9d8bd',42)+p('M-20 0C-24 20 -26 34 -18 42H18C26 34 24 20 20 0z','#fbebcf')+p('M-48 4C-50 -30 -22 -46 0 -46C22 -46 50 -30 48 4C30 12 -30 12 -48 4z','#f2806c')+[[-22,-18,8,6],[8,-30,7,5],[26,-10,8,6]].map(e=>col?`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="#fff"/>`:el(...e)).join('')+face(22,9),
 rice:()=>feet('#e8e4da',40)+p('M-8 -40Q0 -48 8 -40C26 -20 42 10 44 26Q44 40 30 40H-30Q-44 40 -44 26C-42 10 -26 -20 -8 -40z','#fbf6e8')+p('M-20 20H20V40H-20z','#5c7263')+face(0,12),
 fish:()=>p('M34 0C44 -14 52 -26 60 -28C56 -10 56 14 62 30C50 26 42 14 34 4z','#d99a55')+feet('#c4823d')+p('M-50 4C-42 -30 6 -38 40 0C16 40 -36 38 -50 4z','#eab06a')+ln('M14 -12q-7 7 0 14M24 -4q-7 7 0 12M12 8q-6 6 0 12')+`<g transform="translate(-18 0)">${face(0,11)}</g>`,
 tofu:()=>feet('#e8d9ae')+p('M-40 -22L-28 -36H46L36 -22z','#fff6d8')+p('M36 -22L46 -36V26L36 38z','#ecd9a4')+p('M-40 -22H36V38H-40z','#fdebbd')+`<g transform="translate(-2 0)">${face(8)}</g>`}[k]();
}
let uid=0;
function doll(k,on,mask){const id='k'+(++uid);let z='';for(let i=0;i<=8;i++)z+=`${i?'L':'M'}${i%2?66:-66} ${-66+i*15}`;
 return `<g filter="url(#wob)">${draw(k,false)}</g>${on||mask?`${mask?`<mask id="${id}" maskUnits="userSpaceOnUse" x="-80" y="-80" width="160" height="160"><path class="rub" d="${z}" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1.05" stroke-dashoffset="${on?0:1.05}"/></mask>`:''}<g style="mix-blend-mode:multiply" ${mask?`mask="url(#${id})"`:''}><g filter="url(#cray)">${draw(k,true)}</g></g>`:''}`}
const capB=(r,col)=>`<circle r="${r}" fill="#fff"/><path d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0z" fill="${col}"/><path d="M${-r} 0H${r}" stroke="${INK}" stroke-width="3"/><circle r="${r}" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
function scrib(x,y,w,h,col,n){let d=`M${x} ${y+h}`;for(let i=0;i<=n;i++){const p=x+w*i/n;d+=`L${p+6} ${y+Math.random()*4}L${p+w/n*.6} ${y+h-Math.random()*4}`}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w/n*1.15}" stroke-linejoin="round" stroke-linecap="round" filter="url(#cray)"/>`}
document.querySelectorAll('button.big').forEach(b=>b.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 320 62" preserveAspectRatio="none" aria-hidden="true">${scrib(8,7,296,46,COL[b.dataset.c],13)}<rect x="4" y="4" width="310" height="54" rx="7" fill="none" stroke="${INK}" stroke-width="3" filter="url(#wob)"/></svg>`));

/* 소리 */
let AC;const S0={done:{},pending:null,sound:true,gift:null};const PAGE=document.body.dataset.page||'make';let S=S0;
const KEY='maeum-1';const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
function beep(f,t=.05,v=.12,type='triangle',to){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+t)}catch{}}
const chime=()=>[523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,.35,.1,'sine'),i*110));

/* 뽑기 기계 */
function machine(host,{color,count,sign,side,onOut}){
 const r=24;let caps='',n=0;
 for(let row=0;row<5&&n<count;row++)for(let i=0;i<(row%2?3:4)&&n<count;i++,n++)caps+=`<g transform="translate(${121+(row%2?r:0)+i*49.5} ${366-row*42})"><g class="c"><g transform="rotate(${Math.random()*70-35})">${capB(r,n%5==4?'#fff':CS[n*3%5])}</g></g></g>`;
 const st=`stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"`;
 host.innerHTML=`<svg class="scene" viewBox="0 136 390 494"><g filter="url(#wob)"><path d="M92 392V214Q92 150 160 150H232Q300 150 300 214V392z" fill="#fff" ${st}/><g>${caps}</g></g>
 ${scrib(94,398,202,150,color,11)}
 <g filter="url(#wob)" ${st} fill="none"><path d="M84 392H308V556H84z"/><path d="M106 508h72v48h-72z" fill="#fff"/><path d="M106 416h78v62h-78z" fill="#fff"/><path d="M104 556V612M288 556V612M92 612h24M276 612h24"/><path d="M30 613H360" stroke-width="2.6"/></g>
 <text x="145" y="443" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}">${esc(sign[0])}</text><text x="145" y="466" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}">${esc(sign[1])}</text>
 ${side}
 <g class="out" style="display:none" role="button" tabindex="0" aria-label="캡슐 열기"><circle r="40" fill="transparent"/><g class="oc"></g></g>
 <g transform="translate(242 462)"><g class="knob" role="button" tabindex="0" aria-label="손잡이 돌리기"><circle r="62" fill="transparent"/><circle r="44" fill="#fff" ${st}/><g class="bar"><path d="M-28 12L28 -12" ${st} style="stroke-width:19"/><path d="M-28 12L28 -12" stroke="#ffd23f" stroke-width="12" stroke-linecap="round"/></g></g></g></svg>`;
 const q=s=>host.querySelector(s),knob=q('.knob'),bar=q('.bar'),out=q('.out'),oc=q('.oc');
 let busy=false,ang=0,last=0,drag=false,tick=0,moved=0,col;
 const set=a=>{ang=a;bar.setAttribute('transform',`rotate(${a})`);const t=Math.floor(Math.abs(a)/30);if(t!=tick){tick=t;beep(170+Math.random()*40,.04,.16,'square');shake(3)}};
 const shake=p=>calm||host.querySelectorAll('.c').forEach(c=>c.animate([{transform:'none'},{transform:`translate(${(Math.random()-.5)*p}px,${-Math.random()*p*1.6}px) rotate(${(Math.random()-.5)*p*5}deg)`},{transform:'none'}],{duration:170}));
 const glide=(to,d,then)=>{const a=ang,t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/ms(d));set(a+(to-a)*(1-(1-p)**2));p<1?requestAnimationFrame(f):then&&then()};requestAnimationFrame(f)};
 const drop=()=>{const all=host.querySelectorAll('.c');if(!all.length)return;shake(9);all[all.length-1].parentNode.remove();col=pick(CS);oc.innerHTML=capB(26,col);out.style.display='';out.style.pointerEvents='none';
  [0,260,430].forEach((d,i)=>setTimeout(()=>beep(300-i*50,.09,.2/(i+1),'sine',120),ms(180+d)));
  const a=out.animate([{transform:'translate(142px,530px) scale(.7) rotate(0)',easing:'ease-in'},{transform:'translate(142px,578px) scale(.9) rotate(40deg)',offset:.22,easing:'ease-out'},{transform:'translate(158px,556px) scale(1) rotate(130deg)',offset:.4,easing:'ease-in'},{transform:'translate(174px,574px) scale(1.2) rotate(240deg)',offset:.6,easing:'ease-out'},{transform:'translate(196px,572px) scale(1.5) rotate(345deg)'}],{duration:ms(1000),fill:'forwards'});
  a.onfinish=()=>{out.style.pointerEvents='';out.classList.add('tap');onOut('ready');out.focus({preventScroll:true})}};
 const spin=()=>{if(busy)return;busy=true;glide(ang+(360-Math.abs(ang)%360),700,()=>{set(0);tick=0;drop()})};
 const at=e=>{const b=knob.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)*180/Math.PI};
 knob.onpointerdown=e=>{if(busy)return;drag=true;moved=0;last=at(e);knob.setPointerCapture(e.pointerId)};
 knob.onpointermove=e=>{if(!drag||busy)return;const a=at(e);let d=a-last;d-=Math.round(d/360)*360;last=a;moved+=Math.abs(d);set(ang+d);if(Math.abs(ang)>=300){drag=false;busy=true;glide(Math.sign(ang)*360,160,()=>{set(0);tick=0;drop()})}};
 knob.onpointerup=knob.onpointercancel=e=>{if(!drag)return;drag=false;if(e.type=='pointerup'&&moved<8)return spin();if(Math.abs(ang)>120){busy=true;glide(Math.sign(ang)*360,350,()=>{set(0);tick=0;drop()})}else glide(0,250)};
 const key=f=>e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}};
 knob.onkeydown=key(spin);
 const open=()=>{if(out.classList.contains('tap')){out.classList.remove('tap');onOut('open',col)}};out.onclick=open;out.onkeydown=key(open);
}
function burst(host,k,col,{closed,on,then}){
 host.innerHTML=`<svg class="scene" viewBox="0 20 390 330" style="max-height:44vh"><g class="bgc" style="opacity:0">${scrib(82,66,226,216,'#ffe59a',12)}</g><g transform="translate(195 190)"><g class="d"><g transform="scale(1.95)">${doll(k,on,true)}</g></g><g class="lo"><path d="M-96 0A96 96 0 0 0 96 0z" fill="#fff" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" filter="url(#wob)"/></g><g class="up"><path d="M-96 0A96 96 0 0 1 96 0z" fill="${col}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" filter="url(#wob)"/></g><circle class="hit" r="110" fill="transparent" tabindex="0" role="button" aria-label="캡슐 열기"/></g></svg>`;
 const q=s=>host.querySelector(s),hit=q('.hit'),o={duration:ms(620),fill:'forwards',easing:'cubic-bezier(.2,.9,.3,1)'};
 q('.d').style.opacity=0;
 const go=()=>{hit.remove();beep(420,.12,.22,'sine',900);q('.d').style.opacity=1;q('.up').animate([{transform:'none'},{transform:'translate(-116px,-82px) rotate(-40deg) scale(.5)'}],o);q('.lo').animate([{transform:'none'},{transform:'translate(124px,96px) rotate(-38deg) scale(.5)'}],o);q('.d').animate([{transform:'scale(.35)'},{transform:'scale(1.14)',offset:.55},{transform:'scale(1)'}],{duration:ms(620),easing:'ease-out'});q('.bgc').animate([{opacity:0},{opacity:1}],{duration:ms(500),fill:'forwards'});then&&then()};
 if(closed){hit.classList.add('tap');hit.onclick=go;hit.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}}}else go();
}
const colour=host=>{const r=host.querySelector('.rub'),t=ms(1700);r.animate([{strokeDashoffset:1.05},{strokeDashoffset:0}],{duration:t,fill:'forwards',easing:'ease-in-out'});if(!calm)for(let i=0;i<9;i++)setTimeout(()=>beep(900+Math.random()*300,.09,.025,'sawtooth'),i*185);setTimeout(()=>{chime();host.querySelector('.d').animate([{transform:'none'},{transform:'translateY(-16px) scale(1.04)'},{transform:'none'},{transform:'translateY(-8px)'},{transform:'none'}],{duration:ms(700)})},t)};

/* 다정함 50 */
const M={엄마:['점심 뭐 드셨는지 묻기','요즘 보는 드라마 줄거리 묻기','내 어릴 적 이야기 하나 듣기','오늘 찍은 하늘 사진 보내기','좋아하는 반찬 만드는 법 묻기','무릎은 좀 어떠신지 묻기','그때 고마웠다고 하나만 말하기'],
아빠:['퇴근길에 아빠에게 전화 한 통 하기','요즘 재미있는 일 있는지 묻기','옛날 사진 한 장 보내기','아빠가 잘하는 것 하나 배우기','커피 한 잔 같이 마시자고 하기','건강검진 언제 했는지 묻기'],
친구:['생각나서 연락했다고 보내기','예전에 찍은 웃긴 사진 보내기','지난번에 말한 일 잘 됐는지 묻기','요즘 듣는 노래 하나 보내기','친구와 밥 약속 날짜를 진짜로 잡기','네 덕분에 웃었던 날 말해 주기','친구 생일을 달력에 미리 적어 두기','답장 못 한 친구에게 답하기'],
동료:['고마웠던 일 한 줄로 보내기','잘한 일 하나 콕 집어 말하기','동료 커피까지 한 잔 더 내리기','오늘 괜찮은지 한 번 묻기','먼저 웃으면서 인사하기','도와줄 일 있는지 묻기'],
가족:['설거지 말없이 해 두기','현관 신발 가지런히 놓기','먹고 싶은 것 물어보고 사 가기','잘 자라고 먼저 말하기','휴대폰 내려놓고 십 분 이야기하기','냉장고에 쪽지 하나 붙이기'],
'좋아하는 사람':['오늘 예뻤던 것 하나 말해 주기','먼저 손 잡기','처음 만난 날 이야기 꺼내기','좋아하는 간식 몰래 넣어 두기','이유 없이 고맙다고 하기'],
이웃:['엘리베이터에서 먼저 인사하기','뒤에 오는 사람 문 잡아 주기','기사님께 고맙다고 말하기','단골 가게에 잘 먹었다고 말하기','길에 떨어진 쓰레기 하나 줍기','별점 다섯 개와 한 줄 남기기'],
나:['따뜻한 물 한 잔 천천히 마시기','오늘 잘한 일 하나 적기','십 분 일찍 눕기','좋아하는 노래 한 곡 끝까지 듣기','창문 열고 숨 크게 쉬기','미뤄 둔 연락처 하나 정리하기']};
const MSG={엄마:'엄마, 문득 생각나서 보내요. 오늘도 밥 잘 챙겨 드세요.',아빠:'아빠, 늘 고마워요. 이번 주말에 얼굴 봐요.',친구:'그냥 네 생각이 나서. 조만간 진짜로 밥 먹자.',동료:'지난번에 도와주셔서 정말 든든했어요. 고맙습니다.',가족:'오늘도 고생 많았어. 우리 맛있는 거 먹자.','좋아하는 사람':'오늘도 네가 있어서 좋은 하루였어.'};
const ALL=Object.entries(M).flatMap(([w,a])=>a.map(t=>({w,t})));
const full=m=>m.w=='나'?m.t:m.w=='이웃'?m.t:/^(설거지|현관|먹고|휴대폰|냉장고|먼저 손|좋아하는 간식|아빠가|동료 커피|먼저 웃|친구 생일|답장|퇴근길|친구와 밥)/.test(m.t)?m.t:`${m.w}에게 ${m.t}`;
let cur=null,lastT='';

/* 화면 이동 */
const VS=['home','result','cardv','recv','shelf','gift','gopen','sent','load'];
function show(v){VS.forEach(x=>$(x).hidden=x!=v);scrollTo(0,0);({home,shelf,gift})[v]?.()}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
const mini=(k,on,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${doll(k,on)}</g>`;
function home(){
 const got=Object.keys(S.done),a=got.length?got[got.length-1]:'bam',b=got.length>1?got[got.length-2]:'bun';
 machine($('m1'),{color:COL.red,count:14,sign:['오늘의','다정함'],side:mini(a,got.length>0,46,582,.62)+mini(b,got.length>1,346,585,.56),onOut(e,col){if(e=='ready'){$('hint').textContent='캡슐을 눌러 여세요';$('hint2').textContent='무엇이 들어 있을까요'}else reveal(col)}});
 $('hint').textContent='손잡이를 돌려 보세요';$('hint2').textContent='오늘 할 작은 다정함이 나와요';
 $('wait').hidden=!S.pending;if(S.pending)$('wait').textContent=`하얀 ${NAME[S.pending.k]}가 기다리고 있어요`;
 $('goShelf').textContent=`모은 인형 ${got.length}/12`;$('snd').textContent=S.sound?'소리 끄기':'소리 켜기';
}
function reveal(col){const left=KEYS.filter(k=>!S.done[k]);let m;do m=pick(ALL);while(m.t==lastT);lastT=m.t;cur={k:pick(left.length?left:KEYS),m,col,ok:false};S.pending=cur;save();result(false)}
function result(){show('result');burst($('stage'),cur.k,cur.col,{on:cur.ok});$('mission').textContent=full(cur.m);buttons()}
function buttons(){const ok=cur.ok,n=NAME[cur.k];$('state').textContent=ok?`해내서 ${n}에게 색이 들어왔어요`:`해내면 ${n}에게 색이 들어와요`;for(const i of['done','later','again'])$(i).hidden=ok;$('card').hidden=!ok||!MSG[cur.m.w];$('more').hidden=!ok;$('card').firstChild.data=`${cur.m.w}에게 카드 쓰기`;$('card').style.fontSize=cur.m.w.length>4?'21px':''}
$('wait').onclick=()=>{cur=S.pending;result()};
$('done').onclick=()=>{cur.ok=true;S.pending=null;delete S.done[cur.k];S.done[cur.k]={t:full(cur.m),d:Date.now()};save();colour($('stage'));buttons()};
$('later').onclick=()=>show('home');$('again').onclick=$('more').onclick=()=>show('home');
$('snd').onclick=()=>{S.sound=!S.sound;save();$('snd').textContent=S.sound?'소리 끄기':'소리 켜기'};
$('goShelf').onclick=()=>show('shelf');$('goGift').onclick=()=>show('gift');

/* 카드 */
const newCard=()=>({v:1,t:'card',k:cur.k,c:Math.max(0,CS.indexOf(cur.col)),m:$('cardMsg').value.trim(),f:$('cardFrom').value.trim()});
$('card').onclick=()=>{$('cardT').textContent=`${cur.m.w}에게 보내는 캡슐`;$('cardMsg').value=MSG[cur.m.w];show('cardv')};
const hasMsg=()=>{if($('cardMsg').value.trim())return true;$('cardMsg').placeholder='한 줄이라도 적어 주세요';$('cardMsg').focus();return false};
function openCard(x){$('recvT').textContent=x.f?`${x.f} 님이 보낸 캡슐`:'캡슐이 하나 도착했어요';$('recvHint').hidden=false;$('recvMsg').hidden=$('recvTry').hidden=true;show('recv');burst($('stage2'),x.k,CS[x.c],{closed:true,on:true,then(){$('recvHint').hidden=true;$('recvMsg').innerHTML=esc(x.m)+(x.f?`<i>${esc(x.f)}</i>`:'');$('recvMsg').hidden=$('recvTry').hidden=false;chime()}})}
$('cardSee').onclick=()=>hasMsg()&&openCard(newCard());
$('cardMake').onclick=()=>hasMsg()&&make(newCard(),'cardv');
const goHome=()=>PAGE=='make'?show('home'):location.assign('maeum.html');
$('recvTry').onclick=goHome;

/* 보낼 링크: 내용을 짧은 번호로 저장하고(js/rsvp.js의 ShortLink), 저장이 안 되면 내용을 통째로 담은 긴 주소를 쓴다 */
const memo={};let link='',job=null;
async function make(x,back){
 job={x,back};const mine=job;link='';show('sent');
 $('sentPic').innerHTML=x.t=='card'?`<g transform="scale(1.5)">${`<g filter="url(#wob)">${capB(32,CS[x.c])}</g>`}</g>`:doll('egg',true);
 $('sentT').textContent=x.t=='card'?'캡슐에 쪽지를 넣고 있어요':'뽑기통을 채우고 있어요';$('sentD').textContent='';
 for(const i of['url','share','retry'])$(i).hidden=true;
 try{
  const code=await InviteCode.encode(x);let id=memo[code];
  if(!id&&window.ShortLink&&ShortLink.enabled)try{id=memo[code]=await ShortLink.put(code)}catch{}
  if(job!=mine)return;
  link=new URL(`maeum-${x.t}.html?${id?'s='+id:'d='+code}`,location.href).href;
 }catch{if(job!=mine)return;$('sentT').textContent='링크를 만들지 못했어요';$('sentD').textContent='인터넷 연결을 확인하고 다시 눌러 주세요';$('retry').hidden=false;return}
 $('sentT').textContent=x.t=='card'?'캡슐을 보낼 준비가 됐어요':'뽑기통을 보낼 준비가 됐어요';
 $('sentD').textContent=x.t=='card'?'받는 사람은 링크를 눌러 바로 열어요':'링크 하나로 하루에 하나씩 뽑아요';
 $('url').textContent=link;say('카톡으로 보내기');$('url').hidden=$('share').hidden=false;chime();
}
const say=t=>{$('share').firstChild.data=t;$('share').style.fontSize=t.length>10?'20px':''};
/* 클립보드 권한을 막는 브라우저(앱 안 브라우저 등)에서는 예전 복사 방식을 쓰고, 그것도 안 되면 주소를 선택해 준다 */
function oldCopy(t){const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.append(a);a.focus({preventScroll:true});a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();$('share').focus({preventScroll:true});return ok}
$('share').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(link);ok=true}catch{ok=oldCopy(link)}
 if(ok)return say('복사했어요~ 카톡에 붙여 넣으세요');
 getSelection().selectAllChildren($('url'));say(matchMedia('(pointer:coarse)').matches?'위 주소를 길게 눌러 복사하세요':'Ctrl+C를 누르면 복사돼요')};
$('retry').onclick=()=>make(job.x,job.back);$('sentBack').onclick=()=>show(job.back);$('sentHome').onclick=()=>show('home');

/* 모은 인형 */
function shelf(){const n=Object.keys(S.done).length;$('shelfT').textContent=n==12?'인형을 모두 만났어요':`모은 인형 ${n}개`;$('info').innerHTML='<p class="soft">인형을 누르면 언제 만났는지 볼 수 있어요</p>';
 $('shelfG').innerHTML=KEYS.map(k=>`<button data-k="${k}" class="${S.done[k]?'':'no'}"><svg viewBox="-66 -66 132 114" aria-hidden="true">${doll(k,!!S.done[k])}</svg>${NAME[k]}</button>`).join('');
 $('shelfG').querySelectorAll('button').forEach(b=>b.onclick=()=>{const x=S.done[b.dataset.k],n=NAME[b.dataset.k];$('info').innerHTML=x?`<p><b>${esc(x.t)}</b></p><p class="soft">${new Date(x.d).toLocaleDateString('ko-KR',{month:'long',day:'numeric'})}에 ${n}를 만났어요</p>`:`<p class="soft">${n}는 아직 하얀색이에요</p>`})}

/* 선물 뽑기통 */
const KIND={'입대하는 친구':['훈련소 밥 맛없으면 나오는 날 갈빗집부터 가자. 내가 살게.','네가 없으니까 단톡방이 조용해.','오늘 하루도 지나갔다. 하루 줄었다!'],'시험 앞둔 사람':['오늘은 한 문제만 더 풀고 일찍 자.','네가 얼마나 했는지 나는 다 봤어.','끝나면 하고 싶은 것 세 개만 적어 둬.'],'부모님 생신':['엄마가 해 준 김치찌개가 아직도 제일 맛있어요.','어릴 때 비 오는 날 데리러 와 주신 거 기억나요.','올해는 꼭 같이 여행 가요.'],'멀리 있는 연인':['지금 창밖 보면 같은 달이야.','다음에 만나면 그 골목 떡볶이 먹자.','오늘도 네 목소리 듣고 잘게.']};
$('gKind').innerHTML=Object.keys(KIND).map(k=>`<option>${k}</option>`).join('');
const G=()=>S.gift||(S.gift={to:'',from:'',kind:'입대하는 친구',notes:[...KIND['입대하는 친구']]});
function gift(){const g=G();$('gTo').value=g.to;$('gFrom').value=g.from;$('gKind').value=g.kind;
 $('notes').innerHTML=g.notes.map((n,i)=>`<div class="note"><textarea id="n${i}" rows="2" maxlength="60" aria-label="쪽지 ${i+1}">${esc(n)}</textarea><button data-i="${i}" aria-label="쪽지 ${i+1} 빼기">빼기</button></div>`).join('');
 $('addN').hidden=g.notes.length>=7;
 g.notes.forEach((_,i)=>$('n'+i).oninput=e=>{g.notes[i]=e.target.value;save()});
 $('notes').querySelectorAll('button').forEach(b=>b.onclick=()=>{g.notes.splice(+b.dataset.i,1);save();gift()})}
$('gTo').oninput=e=>{G().to=e.target.value;save()};$('gFrom').oninput=e=>{G().from=e.target.value;save()};
$('gKind').onchange=e=>{const g=G(),old=KIND[g.kind],mine=g.notes.filter(n=>n.trim()&&!old.includes(n));g.kind=e.target.value;g.notes=[...mine,...KIND[g.kind]].slice(0,7);save();gift()};
$('addN').onclick=()=>{G().notes.push('');save();gift();$('n'+(G().notes.length-1)).focus()};
const newGift=()=>{const g=G(),notes=g.notes.map(n=>n.trim()).filter(Boolean);if(!notes.length){g.notes=[''];gift();$('n0').placeholder='쪽지를 하나 이상 적어 주세요';$('n0').focus();return null}return{v:1,t:'gift',to:g.to.trim(),from:g.from.trim(),notes}};
$('gMake').onclick=()=>{const x=newGift();x&&make(x,'gift')};
$('gSee').onclick=()=>{const x=newGift();x&&openGift(x,null)};

/* 뽑기통 받기. 뽑은 쪽지와 날짜는 받은 사람 기기에만 남는다. key가 없으면 만드는 사람의 미리 보기 */
const today=()=>{const d=new Date();return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const NTH=['첫','두','세','네','다섯','여섯','일곱'];
let box=null;
function openGift(x,key){let got=[];if(key)try{got=(JSON.parse(localStorage.getItem(key))||[]).filter(g=>g&&x.notes[g.i]!=null)}catch{}
 box={x,key,got};show('gopen');$('gT').textContent=x.from?`${x.from} 님이 채운 뽑기통`:'누군가 채워 보낸 뽑기통';
 const l=got[got.length-1];l&&(l.d==today()||got.length==x.notes.length)?noteView(false):turn()}
const left=()=>box.x.notes.length-box.got.length;
function list(){const u=$('gGot'),a=box.got.slice(0,-1).reverse();u.hidden=!a.length||$('gNote').hidden;u.innerHTML=a.map((g,i)=>`<li><small>${NTH[a.length-1-i]} 번째 쪽지</small>${esc(box.x.notes[g.i])}</li>`).join('')}
function noteView(fresh){const g=box.x,n=box.got.length;$('m2').hidden=$('gHint').hidden=true;
 $('gNote').innerHTML=`<b>${NTH[n-1]} 번째 쪽지</b>${esc(g.notes[box.got[n-1].i])}${g.from?`<i>${esc(g.from)}</i>`:''}`;$('gPal').innerHTML=doll(KEYS[(n*5)%12],true);$('gPal').removeAttribute('hidden');$('gNote').hidden=false;
 if(fresh){beep(420,.12,.22,'sine',900);chime();$('gNote').animate([{transform:'scale(.6) rotate(-8deg)',opacity:0},{transform:'scale(1.03) rotate(1deg)',opacity:1,offset:.6},{transform:'none'}],{duration:ms(500)})}
 $('gLeft').textContent=left()?`내일 같은 링크로 오면 하나 더 뽑을 수 있어요. 남은 캡슐 ${left()}개`:'마지막 쪽지까지 모두 뽑았어요';
 const nx=$('gNext');nx.hidden=!!(box.key&&left());nx.firstChild.data=left()?'다음 날 미리 보기':'나도 뽑아 보기';list()}
function turn(){const g=box.x;$('m2').hidden=$('gHint').hidden=false;$('gPal').setAttribute('hidden','');$('gNote').hidden=$('gNext').hidden=true;$('gHint').textContent='오늘 쪽지를 뽑아 보세요';$('gLeft').textContent=`남은 캡슐 ${left()}개`;list();
 machine($('m2'),{color:COL.blue,count:left(),sign:[g.to||'너','에게'],side:mini('egg',true,46,582,.6)+mini('kong',true,346,588,.56),onOut(e){if(e=='ready'){$('gHint').textContent='캡슐을 눌러 여세요';return}
  const rest=g.notes.map((_,i)=>i).filter(i=>!box.got.some(o=>o.i==i));box.got.push({i:pick(rest),d:today()});if(box.key)try{localStorage.setItem(box.key,JSON.stringify(box.got))}catch{}
  noteView(true)}})}
$('gNext').onclick=()=>left()?turn():goHome();
/* 화면을 켜 둔 채 날이 바뀌면 다시 뽑을 수 있게 */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&box&&box.key&&left()&&!$('gNote').hidden&&box.got[box.got.length-1].d!=today())turn()});

/* 받은 링크 열기: 남이 만든 값이므로 모양과 길이를 확인하고 쓴다 */
const str=(v,n)=>typeof v=='string'?v.trim().slice(0,n):'';
function check(x){if(!x||x.t!=PAGE)throw 0;
 if(PAGE=='card'){const m=str(x.m,120);if(!m||!KEYS.includes(x.k))throw 0;return{t:'card',k:x.k,c:CS[x.c]?+x.c:0,m,f:str(x.f,12)}}
 const notes=(Array.isArray(x.notes)?x.notes:[]).map(n=>str(n,60)).filter(Boolean).slice(0,7);if(!notes.length)throw 0;return{t:'gift',to:str(x.to,10),from:str(x.from,10),notes}}
async function receive(){
 document.querySelectorAll('#recv .back,#gopen .back').forEach(b=>b.remove());show('load');
 try{const q=new URLSearchParams(location.search),s=q.get('s');let code=q.get('d');
  if(!code){if(!ShortLink.validId(s))throw 0;code=await ShortLink.get(s)}
  const x=check(await InviteCode.decode(code));PAGE=='card'?openCard(x):openGift(x,'maeum-gift-'+(s||code.slice(-40)));
 }catch{$('loadT').textContent='캡슐을 열지 못했어요';$('loadD').textContent='링크가 잘렸거나 연결이 잠시 끊겼을 수 있어요';$('loadRetry').hidden=$('loadHome').hidden=false}}
$('loadRetry').onclick=()=>location.reload();

/* 시작 */
let old;try{old=JSON.parse(localStorage.getItem(KEY))}catch{}
S={...S0,...old};S.done=S.done||{};cur=S.pending;
window.Maeum={doll,capB,scrib,KEYS,CS};
PAGE=='make'?show('home'):receive();
})();
