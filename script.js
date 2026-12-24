// Pixel sprites, the hero cartoon and the copy-email button.
// Dialogue: search for say('...'). Jump one-liners: the `lines` array. Sprite colours: C.

// ===== SOCIAL LINKS: put your address between the quotes. An empty '' shows a "coming soon" note. =====
const SOCIAL=[
 {name:'LinkedIn', icon:'brief',url:'https://www.linkedin.com/in/malak-mounir-95149122a'},
 {name:'Email',    icon:'mail', url:'mailto:malakmounir475@gmail.com'},
 {name:'GitHub',   icon:'code', url:'https://github.com/malakmounir-pm'},
 {name:'Instagram',icon:'cam',  url:'https://www.instagram.com/mounir1556'},
 {name:'X',        icon:'chat', url:'https://x.com/malakmounir475'},
 {name:'Medium',   icon:'quill',url:'https://medium.com/@malakmounir475'},
 {name:'Facebook', icon:'pals', url:'https://www.facebook.com/share/1fKH12CBeE/'},
];
// Words the title types out, one after another
const ROLES=['Senior Product Manager','AI and B2B SaaS product lead','Venture builder','Part-time frog negotiator'];

document.querySelectorAll('[data-social]').forEach(ul=>SOCIAL.forEach(s=>{const li=document.createElement('li'),e=document.createElement(s.url?'a':'button'),k=document.createElement('canvas'),n=document.createElement('span');
 if(s.url){e.href=s.url}else{e.type='button';e.dataset.soon=s.name}
 e.title=s.name;k.className='px';k.dataset.s=s.icon;k.setAttribute('aria-hidden','true');n.textContent=s.name;e.append(k,n);li.append(e);ul.append(li)}));
const $=i=>document.getElementById(i);
// Sprites: one letter per pixel, colours in C, "." is empty
const C={g:'#ffcf4a',G:'#e09a1f',r:'#e8367f',s:'#b9cf9f',d:'#8fac78',f:'#ffdcc4',e:'#3d1740',b:'#ff9fae',m:'#c8415a',p:'#ff7fb0',q:'#d94f8b',w:'#ffffff',t:'#2f7f8a',T:'#1f5a66',a:'#6cc06a',c:'#d5f0b0',A:'#3f8f4c',k:'#3d1740',v:'#a56bc4',l:'#fff2b8'};
const S={
crown:['r.....r.....r','g.....g.....g','gg...ggg...gg','ggg.ggggg.ggg','ggggggggggggG','ggrgggtgggrgG','gggggggggggGG','GGGGGGGGGGGGG'],
princess:['....g..g..g','....gggrggg','....ggggggG','...sssssssss','..sssssssssss','..sssfffffssd','..ssfffffffsd','..sffefffefsd','..sffefffefsd','..sfbffmffbsd','..ssfffffffsd','...sssssssdd','....sssssdd','...ppssssdqq','..pppssssdpqq','..fppggggGpqf','....ppppppq','...ppppppppq','..ppwppppwpqq','..pppppppppqq','.ppppwppppwpqq','.pppppppppppqq','ppwppppwppppwqq','wwwwwwwwwwwwwww'],
frog:['...g.g.g','...ggggg','.aaa...aaa','.awea.awea','.aaaaaaaaa','aaaaaaaaaaa','aammmmmmmaa','aabcccccbaA','.accccccca','.aacccccaA','aaa.aaa.aaA'],
key:['...gggg','..g....g','.g..rr..g','.g..rr..g','..g....g','...gggg','....gG','....gG','....gggg','....gG','....ggg','....gG'],
lamp:['.....gg','....g..g','.....gg','...tttttt','..tTTTTTTt','..glllllg','..glllllg','..gllrllg','..glrprlg','..glllllg','...tttttt','....gggg'],
glass:['.........gg','........glg','.......ggllg','......Gggg','.....ppGg','....pppq','...GGpq','..vvGG','.vvvv','kvvv','.kk'],
shield:['pppppqqqqq','pggggggggq','pg.pppp.gq','pgppkkppgq','pgpkppkpgq','pgkkkkkkgq','pgkkggkkgq','pgkkggkkgq','.pgkkkkgq','..pggggq','...ppqq','....pq'],
heart:['..rr...rr','.rrrr.rrrr','rrwrrrrrrrr','rwrrrrrrrrr','rrrrrrrrrrr','.rrrrrrrrr','..rrrrrrr','...rrrrr','....rrr','.....r']};
for(const k in S)if(S[k].some(x=>x.includes('.')&&k==='shield'))S[k]=S[k].map(x=>x.replace(/(?<=g)\.|\.(?=g)/g,'g'));
const W0=a=>Math.max(...a.map(x=>x.length));
const bake=(a,flip)=>{const c=document.createElement('canvas'),w=W0(a);c.width=w;c.height=a.length;const x=c.getContext('2d');a.forEach((l,j)=>[...l].forEach((ch,i)=>{if(C[ch]){x.fillStyle=C[ch];x.fillRect(flip?w-1-i:i,j,1,1)}}));return c};
Object.assign(S,{head:S.princess.slice(0,13).map(l=>l.slice(2)),
brief:['....kkkkk','....k...k','GGGGGGGGGGGGG','GgggggggggggG','GgggggggggggG','GGGGGGrGGGGGG','GgggggrgggggG','GgggggggggggG','GGGGGGGGGGGGG'],
pals:['...vv.....rr','..vvvv...rrrr','..vvvv...rrrr','...vv.....rr','.............','.vvvvvv.rrrrrr','vvvvvvvvrrrrrrr','vvvvvvvvrrrrrrr','vvvvvvvvrrrrrrr'],
mail:['rrrrrrrrrrrrr','rrwwwwwwwwwrr','rwrwwwwwwwrwr','rwwrwwwwwrwwr','rwwwrrwrrwwwr','rwwwwwrwwwwwr','rwwwwwwwwwwwr','rwwwwwwwwwwwr','rrrrrrrrrrrrr'],
code:['...vv....r...vv','..vv....rr....vv','.vv.....r......vv','vv.....rr.......vv','.vv....r.......vv','..vv..rr......vv','...vv.r......vv'].map(l=>l.replace('......vv','...vv').replace('.....vv','...vv')),
cam:['...qqqq','ppppppppppppp','pppppkkkpppgp','ppppkwwwkpppp','pppkwtttwkppp','pppkwtttwkppp','pppkwtttwkppp','ppppkwwwkpppp','pppppkkkppppp','qqqqqqqqqqqqq'],
chat:['.ttttttttttt','ttttttttttttt','ttwwttwwttwwt','ttwwttwwttwwt','ttttttttttttt','.ttttttttttt','..tttt','..ttt','..t'],
quill:['.........ppp','.......ppppp','......pppqpp','.....pppqpp','....pppqppp','...pppqppp','...ppqppp','..kkqpp','..kk','.kk','.k'],
scroll:['GGGGGGGGGGGG','GllllllllllG','.llrrrrrrll','.llllllllll','.lltttttlll','.llllllllll','.llvvvvvvll','.llllllllll','GllllllllllG','GGGGGGGGGGGG'],
wand:['........g','.......ggg','.....ggggggg','......ggggg','......gg.gg','.....pp','....pp','...pp','..pp','.pp','.p'],
rocket:['.....r','....rrr','...wwwww','...wtttw','...wtttw','...wwwww','..rwwwwwr','.rrwwwwwrr','.r..ggg..r','....gGg','.....g'],
trophy:['..gggggggg','g.gggggggG.g','g.gwggggGG.g','.gggwgggGGg','..gggggGG','...ggggG','.....gG','.....gG','...vvvvv','..vvvvvvv']});
document.querySelectorAll('canvas[data-s]').forEach(c=>{const b=bake(S[c.dataset.s]);c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0)});
const P=bake(S.princess),PL=bake(S.princess,1),HEAD=3,F=bake(S.frog,1);

const cv=$('scene'),x=cv.getContext('2d'),bub=$('bub'),H=132,GY=112,LOOP=22,calm=matchMedia('(prefers-reduced-motion:reduce)'),dk=matchMedia('(prefers-color-scheme:dark)');
let W=300,Z=4,bg,fg,night,T=0,last=0,on=!calm.matches,seen=true,jump=-9,quip='',now=0,px=0;
const R=(c,q,a,b,w,h)=>{c.fillStyle=q;c.fillRect(Math.round(a),Math.round(b),w,h)};
const ell=(c,q,cx,cy,rx,ry)=>{for(let y=-ry;y<=ry;y++){const h=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2));R(c,q,cx-h,cy+y,h*2+1,1)}};
const cone=(c,q,q2,cx,y,w,h)=>{for(let i=0;i<h;i++){const n=Math.max(1,Math.round(w*(i+1)/h/2));R(c,q,cx-n,y+i,n*2,1);R(c,q2,cx+Math.ceil(n/3),y+i,n-Math.ceil(n/3),1)}};
function tower(c,a,y,w,roof){const h=GY-y,[m,s]=night?['#c98ab8','#9a5f95']:['#fff0f5','#f2bfd3'];R(c,m,a,y,w,h);R(c,s,a+w-Math.ceil(w/3),y,Math.ceil(w/3),h);R(c,s,a-1,y,w+2,2);
 cone(c,night?'#7a4bb0':'#ff7fb0',night?'#583187':'#d94f8b',a+w/2,y-roof,w+6,roof);const wx=a+(w>>1)-2;R(c,night?'#ffcf4a':'#5a2160',wx,y+9,4,7);R(c,night?'#ffcf4a':'#5a2160',wx+1,y+8,2,1);for(let i=0;i<h-22;i+=13)R(c,s,a+2+(i%3)*2,y+22+i,4,1)}
function build(){const root=document.documentElement.dataset.theme;night=root?root==='dark':dk.matches;const cw=cv.clientWidth;Z=cw<560?2:cw<900?3:Math.max(4,Math.round(cw/320));W=Math.ceil(cw/Z);cv.width=W;cv.height=H;cv.style.height=H*Z+'px';
 bg=document.createElement('canvas');bg.width=W;bg.height=H;const c=bg.getContext('2d');
 const sky=night?['#2b1a4a','#3b2360','#573077','#7d3f88','#a8558f']:['#ffd0e0','#ffdbe2','#ffe5dc','#fff0d0','#fff6dc'];
 sky.forEach((q,i)=>{const y=i*20;R(c,q,0,y,W,H);if(i)for(let a=0;a<W;a+=2){R(c,q,a,y-1,1,1);R(c,q,a+1+(a%4),y-3,1,1)}});
 const sx=Math.round(W*.66);if(night){ell(c,'#fff2b8',sx,30,12,12);ell(c,'#f0dc96',sx+4,27,2,2);ell(c,'#f0dc96',sx-4,35,3,2)}else{ell(c,'#ffe9a0',sx,34,16,16);ell(c,'#ffd766',sx,34,12,12)}
 ell(c,night?'#4b2a68':'#f7b4cd',W*.45,112,W*.3|0,28);ell(c,night?'#5d3479':'#f29cbd',W*.88,114,W*.28|0,32);ell(c,night?'#6b3c84':'#e98bb0',W*.62,116,W*.2|0,16);
 // castle and ground, on their own layer so clouds pass behind
 fg=document.createElement('canvas');fg.width=W;fg.height=H;layer(fg.getContext('2d'));
 draw()}
function layer(c){
 const m=night?'#b87bab':'#ffe3ed',s=night?'#8a5388':'#eeb0c9';tower(c,44,34,18,22);R(c,m,10,72,82,GY-72);for(let a=10;a<92;a+=8)R(c,m,a,68,5,4);R(c,s,10,76,82,2);for(let j=0;j<5;j++)for(let a=14+(j%2)*7;a<88;a+=16)R(c,s,a,82+j*6,5,1);
 tower(c,4,52,15,18);tower(c,82,50,15,20);
 const d='#5a2160';ell(c,'#ffcf4a',53,92,10,10);R(c,'#ffcf4a',43,92,21,20);ell(c,d,53,93,8,8);R(c,d,45,93,17,19);ell(c,'#e8367f',53,81,2,2);
 R(c,night?'#3f6b52':'#9cd28c',0,GY,W,H);R(c,night?'#5a8f68':'#c4e8a8',0,GY,W,2);R(c,night?'#a9789a':'#ffe9c9',0,GY+6,W,8);R(c,night?'#8a5c80':'#f2cfa4',0,GY+13,W,1);for(let a=3;a<W;a+=17){R(c,night?'#8a5c80':'#f2cfa4',a,GY+8+(a%4),4,1);R(c,night?'#2f5540':'#7dbb70',a+6,GY+16,1,3);R(c,night?'#2f5540':'#7dbb70',a+8,GY+17,1,2)}
 for(let a=106;a<W-60;a+=34){ell(c,night?'#2f5540':'#6fb068',a,GY-3,8,5);[[-4,-5],[1,-3],[4,-6],[-1,-7]].forEach(([i,j])=>R(c,i%2?'#ff7fb0':'#e8367f',a+i,GY+j,2,2))}}
function cloud(a,y,q){ell(x,q,a,y,9,3);ell(x,q,a-4,y-3,4,3);ell(x,q,a+3,y-4,5,4)}
function dragon(X,Y,t,wake,sneeze){const br=wake?0:Math.round((Math.sin(t*2)+1)/2),v=sneeze?-2:0;
 // tail, body, spikes, wing, head facing left
 ell(x,'#7a4bb0',X+43,Y-3,8,2);cone(x,'#ffcf4a','#e09a1f',X+52,Y-9,6,6);
 for(let i=0;i<4;i++)cone(x,'#ffcf4a','#e09a1f',X+17+i*7,Y-22-br+(i==0||i==3?3:0),5,6);
 ell(x,'#a56bc4',X+27,Y-9-br,16,9+br);ell(x,'#8a52ad',X+33,Y-7-br,9,7);ell(x,'#e8c6f2',X+20,Y-4,8,3);
 for(let i=0;i<9;i++)R(x,i<2?'#ffcf4a':'#ff9fc4',X+25+i,Y-20-br+i+(wake?-3:0),12-i,1);
 R(x,'#7a4bb0',X+14,Y-2,7,3);R(x,'#7a4bb0',X+32,Y-2,8,3);
 const hy=Y-(wake?14:6)+v;ell(x,'#b87bd4',X+10,hy,8,5);ell(x,'#b87bd4',X+3,hy+2,5,3);R(x,'#5a2160',X,hy+1,1,1);R(x,'#ffcf4a',X+13,hy-8,2,4);R(x,'#ffcf4a',X+9,hy-7,2,3);
 if(wake){R(x,'#fff',X+7,hy-3,4,4);R(x,'#3d1740',X+7,hy-2,2,2)}else R(x,'#3d1740',X+7,hy-1,4,1);R(x,'#5a2160',X-1,hy+4,8,1);R(x,'#ff9fae',X+12,hy+1,2,1);
 if(!wake){const k=t*.5%1;['z','z','Z'].forEach((_,i)=>{const u=(k+i/3)%1,n=2+Math.round(u*2),a=X-2-u*9,y=hy-8-u*20;R(x,'#fff',a,y,n+1,1);for(let j=0;j<n;j++)R(x,'#fff',a+n-j,y+j,1,1);R(x,'#fff',a,y+n,n+1,1)})}}
const say=(txt,a,y)=>{if(!txt){bub.style.visibility='hidden';return}if(bub.textContent!==txt)bub.textContent=txt;const w=bub.offsetWidth,m=cv.clientWidth;bub.style.transform=`translate(${Math.max(8,Math.min(m-w-8,a*Z-w/2))}px,${Math.max(4,y*Z-bub.offsetHeight)}px)`;bub.style.visibility='visible'};
const mix=(a,b,k)=>a+(b-a)*Math.max(0,Math.min(1,k));
function draw(){const t=T%LOOP,g=GY+11,cx=Math.max(78,Math.round(W*.42)),dx=W-60;x.drawImage(bg,0,0);
 if(night)for(let i=0;i<34;i++){const a=i*71%W,y=i*37%58;if((i+Math.floor(T*2))%5)R(x,i%3?'#fff':'#ffcf4a',a,y,1,1)}
 const q=night?'#8d5a9c':'#fff';[[.1,16,3],[.5,24,2],[.85,14,4]].forEach(([a,y,v])=>cloud((a*W+T*v)%(W+30)-15,y,q));x.drawImage(fg,0,0);
 [[53,12],[11,34],[89,30]].forEach(([a,y],i)=>{R(x,'#5a2160',a,y-8,1,9);const w=Math.floor(T*4+i)%2;R(x,'#ffcf4a',a+1,y-8+w,3,4);R(x,'#ffcf4a',a+4,y-7-w+1,3,3)});
 const wake=t>12.6&&t<16.5,sn=t>13.6&&t<14.4;dragon(dx,GY+9,T,wake,sn);
 // princess
 const out=t<4.5,back=t>17.5;px=out?mix(46,cx,t/4.5):back?mix(cx,46,(t-17.5)/4):cx;const walk=out||back&&t<21.5,hide=t>21.5;const st=Math.floor(T*7)%2;
 let j=0;const jt=now-jump;if(jt<.7)j=Math.round(Math.sin(jt/.7*Math.PI)*22);if(sn)j=Math.max(j,4);
 const py=g-26-j-(walk&&st?1:0),im=back?PL:P;
 if(!hide){R(x,'#00000022',px+1,g,13,1);R(x,'#e8367f',px+3+(walk&&st?1:0),py+24,3,2);R(x,'#e8367f',px+9-(walk&&st?1:0),py+24-(walk&&st?1:0),3,2);
  const pop=t>13.7&&t<15.3?Math.round(Math.sin((t-13.7)/1.6*Math.PI)*26):jt<.7?Math.round(j/3):0,ih=im.height;
  x.drawImage(im,0,HEAD,im.width,ih-HEAD,Math.round(px),py+HEAD,im.width,ih-HEAD);x.drawImage(im,0,0,im.width,HEAD,Math.round(px),py-pop,im.width,HEAD);
  if((T*1.7%3)<.12&&!sn){R(x,C.f,px+5,py+7,1,1);R(x,C.f,px+9,py+7,1,1)}}
 // roadmap scroll
 const full=Math.max(24,dx-cx-22),ro=t<10.2||t>16.8?0:t<11?6:t<12.4?mix(6,full,(t-11)/1.4):t>15.8?mix(full,0,(t-15.8)/1):full;
 if(ro){const a=Math.round(px)+14,y=g-13,n=Math.round(ro);R(x,'#fff2d8',a,y,n,8);R(x,'#e6c79a',a,y+7,n,1);for(let i=4;i<n-4;i+=9){R(x,['#e8367f','#2f7f8a','#a56bc4'][i%3],a+i,y+2,5,1);R(x,'#c9a878',a+i,y+4,6,1)}R(x,'#e09a1f',a-1,y-2,2,12);R(x,'#ffcf4a',a+n,y-2,3,12)}
 // frog
 const fx0=cx+30;let fx,fy=0,rot=0,vis=t<16;if(t<4.5){const h=t*1.6%1;fx=mix(W+8,fx0,t/4.4);fy=Math.sin(h*Math.PI)*12}else if(t<11)fx=fx0+(t>7&&t<10.2?0:0),fy=(t>9&&t<10.2)?Math.abs(Math.sin(t*9))*5:0;else if(t<12.4){fx=Math.max(fx0,cx+16+ro);rot=Math.floor((t-11)*10)}else if(t<13.7){fx=Math.max(fx0,cx+16+ro);rot=2}else{const u=t-13.7;fx=fx0+(dx-fx0)*.6+0*u;fx=Math.max(fx0,cx+16+full)-u*14;fy=u*105;rot=Math.floor(u*12)}
 if(vis){x.save();x.translate(Math.round(fx)+6,Math.round(g-fy)-5);x.rotate(rot%4*Math.PI/2);x.drawImage(F,-6,-6);x.restore();if(t>12.4&&t<13.6)for(let i=0;i<3;i++){const a=T*6+i*2.1;R(x,'#ffcf4a',fx+6+Math.cos(a)*9,g-15+Math.sin(a)*2,2,2)}}
 if(sn){const u=(t-13.6)/.8;for(let i=0;i<14;i++){const k=(i/14+u)%1;ell(x,['#ffcf4a','#ff8a3c','#e8367f'][i%3],dx-3-k*22,GY-4+Math.sin(i*2+T*20)*k*5,1+Math.round(k*2),1+Math.round(k*2))}}
 if(t>15.9&&t<16.5){const a=dx-20;R(x,'#fff',a,6,1,7);R(x,'#fff',a-3,9,7,1);R(x,'#ffcf4a',a-1,8,3,3)}
 // lines
 const pr=[px+7,py-6],fr=[fx+6,g-16];
 if(jt<1.9&&!hide)say(quip,...pr);else if(t>4.7&&t<6.8)say('One tiny feature?',...fr);else if(t>6.9&&t<8.9)say('Is it on the roadmap?',...pr);else if(t>9&&t<10.2)say('It’s a quick win!',...fr);else if(t>10.4&&t<12.2)say('Here, let me check.',...pr);else if(t>12.8&&t<13.6)say('Ah… ah…',dx+8,GY-30);else if(sn)say('CHOO!',dx+8,GY-32);else if(t>15.4&&t<17.4)say('Added to the backlog.',...pr);else say('')}
let acc=0;function tick(ms){const s=Math.min(.1,(ms-last)/1000||0);last=ms;acc+=s;if(on&&seen&&acc>1/24){T+=acc;now+=acc;acc=0;draw()}else if(!on||!seen)acc=0;requestAnimationFrame(tick)}
const lines=['Ship it!','User research first!','My crown is agile.','No scope creep in my kingdom.','Happily ever after launch.'];let li=0;
const doJump=()=>{const t=T%LOOP;if(t>21)T+=LOOP-t+.6;if(!on)setOn(true);if(now-jump>.7){jump=now;quip=lines[li++%lines.length]}};
const setOn=v=>{on=v;document.body.classList.toggle('still',!v);$('pause').textContent=v?'Pause':'Play'};
$('hop').addEventListener('click',doJump);cv.addEventListener('click',doJump);$('pause').addEventListener('click',()=>setOn(!on));
if(calm.matches)T=7.5;setOn(on);
const ro1=new ResizeObserver(()=>{if(cv.clientWidth)build()});ro1.observe($('stage'));
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting});io.observe(cv);
const mo=new MutationObserver(build);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});dk.addEventListener('change',build);
build();requestAnimationFrame(tick);
const b=$('copy'),sit=$('sit');sit.addEventListener('animationend',()=>sit.classList.remove('go'));
b.addEventListener('click',async()=>{sit.classList.add('go');boom(b,'heart');try{await navigator.clipboard.writeText('malakmounir475@gmail.com');b.textContent='Copied'}catch{b.textContent='Select the address above to copy'}setTimeout(()=>b.textContent='Copy email',2500)});

// ===== Extras: sparkles, treasure, typing title, progress walker, "coming soon" notes =====
const fx=$('fx'),fc=fx.getContext('2d'),FZ=3;let bits=[],busy=false;
const size=()=>{fx.width=Math.ceil(innerWidth/FZ);fx.height=Math.ceil(innerHeight/FZ)};size();
const step=()=>{fc.clearRect(0,0,fx.width,fx.height);bits=bits.filter(p=>(p.life-=.016)>0);
 for(const p of bits){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;const a=p.x|0,d=p.y|0;fc.fillStyle=p.c;
  if(p.k==='coin'){const w=[4,3,1,3][(p.life*12|0)%4];fc.fillRect(a-(w>>1),d-2,w,5);fc.fillStyle='#e09a1f';fc.fillRect(a-(w>>1)+w-1,d-1,1,4)}
  else if(p.k==='heart'){fc.fillRect(a-2,d,2,2);fc.fillRect(a+1,d,2,2);fc.fillRect(a-2,d+1,5,2);fc.fillRect(a-1,d+3,3,1);fc.fillRect(a,d+4,1,1)}
  else{const r=p.life>.35?1:0;fc.fillRect(a-r,d,1+r*2,1);fc.fillRect(a,d-r,1,1+r*2)}}
 if(bits.length)requestAnimationFrame(step);else busy=false};
const emit=(a,d,k,n,pow)=>{if(!on)return;for(let i=0;i<n&&bits.length<260;i++){const v=Math.random()*pow,q=-Math.PI/2+(Math.random()-.5)*2.2;bits.push({k,x:a/FZ,y:d/FZ,vx:Math.cos(q)*v,vy:Math.sin(q)*v,g:k==='star'?.01:.09,life:k==='star'?.6:1.5,c:k==='coin'?'#ffcf4a':['#ffcf4a','#e8367f','#ff7fb0','#a56bc4'][Math.random()*4|0]})}if(!busy){busy=true;requestAnimationFrame(step)}};
const boom=(e,k)=>{const r=e.getBoundingClientRect();emit(r.left+r.width/2,r.top+r.height/2,k,46,4.4)};
let lx=0,ly=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&Math.hypot(e.clientX-lx,e.clientY-ly)>26){lx=e.clientX;ly=e.clientY;emit(lx,ly+8,'star',1,.4)}},{passive:true});
$('coins').addEventListener('click',()=>{boom($('coins'),'coin');if(on){$('loot').classList.add('shake')}});$('loot').addEventListener('animationend',()=>$('loot').classList.remove('shake'));
let hideT;const toast=$('toast');document.addEventListener('click',e=>{const s=e.target.closest('[data-soon]');if(!s)return;toast.replaceChildren(bake(S.frog),document.createTextNode(`Ribbit! ${s.dataset.soon} is coming soon.`));toast.firstChild.className='px';toast.classList.remove('on');void toast.offsetWidth;toast.classList.add('on');clearTimeout(hideT);hideT=setTimeout(()=>toast.classList.remove('on'),2600)});
const walk=()=>{const d=document.documentElement,k=Math.min(1,scrollY/Math.max(1,d.scrollHeight-innerHeight)),w=$('walker');$('xp').style.width=k*100+'%';w.style.transform=`translate(${k*(d.clientWidth-30)}px,${on&&(scrollY/40|0)%2?-3:0}px)`};
addEventListener('scroll',walk,{passive:true});addEventListener('resize',()=>{size();walk()});walk();
const hero=new IntersectionObserver(e=>$('rail').classList.toggle('on',!e[0].isIntersecting));hero.observe($('top'));
const ty=$('type');let ri=0,ci=ROLES[0].length,dir=0,wait=26;setInterval(()=>{if(!on||!seen&&dir===0)return;if(dir===0){if(--wait<0)dir=-1;return}ci+=dir;ty.textContent=ROLES[ri].slice(0,ci);if(ci<=0){ri=(ri+1)%ROLES.length;dir=1}else if(dir>0&&ci>=ROLES[ri].length){dir=0;wait=26}},70);
