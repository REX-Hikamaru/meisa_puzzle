const IMG=["meisa1.jpeg","meisa2.jpeg"],$=id=>document.getElementById(id),R=n=>Math.random()*n|0,wait=ms=>new Promise(r=>setTimeout(r,ms));
let S={bgm:35,se:70,who:0,mo:true,club:false,hi:[0,0,0]};try{Object.assign(S,JSON.parse(localStorage.xp||'{}'))}catch(e){}
const save=()=>{try{localStorage.xp=JSON.stringify(S)}catch(e){}};
/* 音 */
let ac,step=0,next=0,xmas=0,audioPromptTimer,mediaBgm=false,mediaBgmPending=false,mediaBgmUnavailable=false;
function tone(f,d,v,type='triangle',t){if(!ac||v<=0)return;t=t||ac.currentTime;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const hz=n=>440*2**((n-69)/12),se=(...n)=>n.forEach((x,i)=>tone(hz(x),.18,S.se/400,'square',ac&&ac.currentTime+i*.06));
const MEL=[76,0,79,81,83,0,81,79,76,0,72,74,76,0,0,0,74,0,77,79,81,0,79,77,76,74,72,71,72,0,0,0],BASS=[48,45,50,43];
function audio(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();next=ac.currentTime;setInterval(()=>{if(S.club&&mediaBgm){next=ac.currentTime;return}while(next<ac.currentTime+.2){const i=step%32,v=S.bgm/600,m=MEL[i];if(m){tone(hz(m),.5,v,'sine',next);tone(hz(m+12),.3,v/4,'sine',next)}if(i%2==0)tone(hz(BASS[i/8|0]+(i%4?7:0)),.4,v*.8,'triangle',next);step++;next+=.23}},60);mg=ac.createGain();ac.createMediaElementSource(song).connect(mg).connect(ac.destination)}const resume=ac.resume();music();clearTimeout(audioPromptTimer);audioPromptTimer=setTimeout(()=>{if(ac.state!=='running')$('audio-start').hidden=false},500);resume.then(()=>{if(ac.state==='running'){$('audio-start').hidden=true;clearTimeout(audioPromptTimer)}}).catch(error=>{$('audio-start').hidden=false;if(error.name!=='NotAllowedError')console.error('BGMを再生できませんでした。',error)})}
const song=new Audio("Ucchii0 - 君はもう、君じゃない。-30min-【Free Ver】.mp3");song.loop=true;let mg;
function music(){if(!mg)return;mg.gain.value=S.bgm/100;if(S.club&&!document.hidden&&!mediaBgmUnavailable){if(mediaBgm||mediaBgmPending)return;mediaBgmPending=true;song.play().then(()=>{mediaBgm=true;mediaBgmPending=false;$('audio-start').hidden=true}).catch(error=>{mediaBgm=false;mediaBgmPending=false;if(error.name==='NotAllowedError')$('audio-start').hidden=false;else{mediaBgmUnavailable=true;console.error('外部BGMを再生できませんでした。',error)}})}else{mediaBgm=false;if(!S.club)song.pause()}}
document.addEventListener("visibilitychange",()=>{if(ac){if(document.hidden)ac.suspend();else audio();music()}});addEventListener("click",audio);addEventListener("touchend",audio);
addEventListener('pointerdown',audio);addEventListener('keydown',audio);
/* 相棒 */
function talk(t){$('say').textContent=t;const f=$('face');f.classList.remove('hop');f.offsetWidth;f.classList.add('hop')}
const face=()=>$('face').src=IMG[xmas?1:S.who];
/* 雪と火花 */
const cv=$('fx'),cx=cv.getContext('2d');let P=[];
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
let Q=[],t0=0;
const CF=['#ff2bbd','#2be8ff','#ffe14d','#7dff6a','#b06bff'];
function weather(){t0=performance.now();Q=S.mo?Array.from({length:innerWidth<700?130:260},()=>({x:R(innerWidth),y:-R(innerHeight),vy:1+Math.random()*2,r:1.5+Math.random()*3,a:R(628)/100,c:S.club?CF[R(5)]:'#fff'})):[]}
function burst(el){if(!S.mo)return;const b=el.getBoundingClientRect();for(let i=0;i<5;i++)P.push({x:b.x+b.width/2,y:b.y+b.height/2,vx:Math.random()*6-3,vy:Math.random()*6-3,l:25})}
(function loop(){cx.clearRect(0,0,cv.width,cv.height);cx.globalAlpha=1;cx.fillStyle='#f2cf82';P=P.filter(p=>p.l-->0);for(const p of P){p.x+=p.vx;p.y+=p.vy;cx.fillRect(p.x,p.y,4,4)}
const t=(performance.now()-t0)/1000;if(t>54)Q=[];cx.globalAlpha=Math.max(0,Math.min(1,(54-t)/4));
for(const p of Q){p.y+=p.vy;p.a+=.05;p.x+=Math.sin(p.a)*.6;if(p.y>cv.height&&t<50){p.y=-10;p.x=R(cv.width)}cx.fillStyle=p.c;if(S.club){cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillRect(-p.r*1.5,-p.r*Math.abs(Math.cos(p.a*2)),p.r*3,p.r*2*Math.abs(Math.cos(p.a*2)));cx.restore()}else{cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}}
requestAnimationFrame(loop)})();
function theme(){document.body.classList.toggle('club',S.club);document.body.classList.toggle('still',!S.mo);$('mode').textContent=S.club?'クリスマスモードにする':'ナイトクラブモードにする'}
$('mode').onclick=()=>{S.club=!S.club;save();clearTimeout(xt);xmas=0;$('xm').innerHTML='';face();theme();audio();weather()};
let xt;$('sp').onclick=()=>{audio();xmas=S.club?0:1;face();weather();const x=$('xm');x.innerHTML=[...(S.club?'パーティータイム':'メリークリスマス')].map((c,i)=>`<span style="animation-delay:${i*.08}s">${c}</span>`).join('');x.className='';x.offsetWidth;x.className='go';se(76,76,76,79,72,74,76,84);talk(S.club?'今夜は踊り明かすわよ。':'メリークリスマス。今夜は特別よ。');clearTimeout(xt);xt=setTimeout(()=>{x.className='';x.innerHTML='';xmas=0;face()},4500)};
/* 共通 */
let game=null,score=0,over=false,run=0,cells=[],W,H,G,sel,busy,piece,timer;
const COL=['','#c3203f','#e0a83a','#2e8b62','#4a78c8','#9a55b5','#b9b3bd','#e8658a'];
const paused=()=>!$('cfg').hidden;
function add(n){score+=n;$('sc').textContent=score;if(score>S.hi[game]){S.hi[game]=score;save()}$('hi').textContent=S.hi[game]}
function board(w,h,max){W=w;H=h;const b=$('board');b.style.gridTemplateColumns=`repeat(${w},1fr)`;b.style.width=max;b.innerHTML='<i></i>'.repeat(w*h);cells=[...b.children];cells.forEach((c,i)=>c.onclick=()=>game==1&&pick(i))}
function paint(i,v,cls='',txt=''){const c=cells[i];c.className=(v?'on ':'')+cls;c.style.background=v?COL[v]:'';c.textContent=txt}
function finish(){over=true;clearInterval(timer);$('res').textContent=`得点 ${score}。最高 ${S.hi[game]}`;$('end').hidden=false;se(67,63,60,55);talk('惜しかったわね。もう一回?')}
function start(g){game=g;run++;clearInterval(timer);score=0;over=busy=false;sel=null;add(0);$('home').hidden=true;$('play').hidden=false;$('end').hidden=true;face();$('ctl').innerHTML='';
talk(['横一列をそろえて消してね。','隣どうしを入れ替えて3つそろえて。','スワイプで同じ星を重ねるの。'][g]);
if(g==0){board(10,16,'min(100%,max(180px,calc((100dvh - 270px)*.62)))');G=Array(160).fill(0);spawn();draw();['←','回転','→','↓','落下'].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>act(i);$('ctl').append(b)});let n=0;timer=setInterval(()=>{if(!paused()&&++n>=Math.max(2,10-score/500|0)){n=0;act(3)}},80)}
if(g==1){board(7,7,'min(100%,56vh)');do{G=Array.from({length:49},()=>1+R(6))}while(matches().size||!movable());gems()}
if(g==2){board(4,4,'min(100%,52vh)');G=Array(16).fill(0);born();born();merge()}}
/* 落ちもの */
const SH=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]]];
const fits=(m,x,y)=>m.every((r,j)=>r.every((v,i)=>!v||(x+i>=0&&x+i<10&&y+j<16&&!G[(y+j)*10+x+i])));
function spawn(){const k=R(7);piece={m:SH[k],x:3,y:0,c:k+1};if(!fits(piece.m,3,0))finish()}
function draw(){const v=[...G];piece.m.forEach((r,j)=>r.forEach((f,i)=>{if(f)v[(piece.y+j)*10+piece.x+i]=piece.c}));v.forEach((c,i)=>paint(i,c))}
async function act(a){if(game!=0||over||busy||paused())return;const p=piece;
if(a==0||a==2){if(fits(p.m,p.x+a-1,p.y)){p.x+=a-1;se(72)}}
if(a==1){const m=p.m[0].map((_,i)=>p.m.map(r=>r[i]).reverse());for(const d of[0,-1,1,-2,2])if(fits(m,p.x+d,p.y)){p.m=m;p.x+=d;se(79);break}}
if(a==4){while(fits(p.m,p.x,p.y+1))p.y++}
if(a==3&&fits(p.m,p.x,p.y+1))p.y++;else if(a>2){draw();p.m.forEach((r,j)=>r.forEach((f,i)=>{if(f)G[(p.y+j)*10+p.x+i]=p.c}));se(48);
const full=[...Array(16).keys()].filter(y=>G.slice(y*10,y*10+10).every(v=>v));
if(full.length){busy=true;const id=run;full.forEach(y=>{for(let x=0;x<10;x++){const c=cells[y*10+x];c.classList.add('pop');burst(c)}});se(72,76,79,84);await wait(300);if(id!=run)return;full.forEach(y=>{G.splice(y*10,10);G.unshift(...Array(10).fill(0))});add([0,100,300,500,800][full.length]);talk(full.length>2?'すごい、見惚れちゃった。':'いいわね、その調子。');busy=false}
spawn()}draw()}
/* 3マッチ */
const ICON=['','●','★','♣','◆','♥','❄'];
function gems(drop=new Set){G.forEach((v,i)=>paint(i,v,(drop.has(i)?'drop ':'')+(sel===i?'sel':''),ICON[v]))}
function matches(){const s=new Set;for(let i=0;i<49;i++)for(const[d,ok]of[[1,i%7<5],[7,i<35]])if(ok&&G[i]&&G[i]==G[i+d]&&G[i]==G[i+2*d])[i,i+d,i+2*d].forEach(n=>s.add(n));return s}
const swap=(a,b)=>[G[a],G[b]]=[G[b],G[a]];
function movable(){for(let i=0;i<49;i++)for(const j of[i%7<6?i+1:-1,i<42?i+7:-1])if(j>0){swap(i,j);const n=matches().size;swap(i,j);if(n)return true}return false}
let moves=25;
async function pick(i){if(busy||over)return;if(sel===null||Math.abs(sel%7-i%7)+Math.abs((sel/7|0)-(i/7|0))!=1){sel=sel===i?null:i;se(76);gems();return}
const a=sel,id=run;sel=null;busy=true;swap(a,i);gems(new Set([a,i]));await wait(200);if(id!=run)return;let m=matches(),combo=0;
if(!m.size){swap(a,i);se(50,46);gems(new Set([a,i]));busy=false;return}
moves--;
while(m.size){combo++;m.forEach(n=>{cells[n].classList.add('pop');burst(cells[n])});se(72+combo*2,79+combo*2);add(m.size*10*combo);if(combo>1)talk(combo+'連鎖!素敵よ。');await wait(300);if(id!=run)return;m.forEach(n=>G[n]=0);const fell=new Set;
for(let x=0;x<7;x++){const col=[];for(let y=6;y>=0;y--)if(G[y*7+x])col.push(G[y*7+x]);for(let y=6,k=0;y>=0;y--,k++){const n=y*7+x,v=col[k]||1+R(6);if(G[n]!=v)fell.add(n);G[n]=v}}gems(fell);await wait(270);if(id!=run)return;m=matches()}
if(combo<2)talk(`あと${moves}手よ。`);while(!movable()||matches().size)G.sort(()=>Math.random()-.5);gems();busy=false;if(moves<=0)finish()}
/* 数字合体 */
function born(){const e=G.flatMap((v,i)=>v?[]:[i]),i=e[R(e.length)];G[i]=Math.random()<.9?2:4;return i}
function merge(fx=new Set){G.forEach((v,i)=>paint(i,v?1+(Math.log2(v)-1)%7:0,fx.has(i)?'born':'',v||''))}
const lines=d=>[0,1,2,3].map(a=>[0,1,2,3].map(b=>[a*4+b,a*4+3-b,b*4+a,(3-b)*4+a][d]));
function slide(d){if(game!=2||over||paused())return;const fx=new Set,old=G.join();let got=0;for(const l of lines(d)){const v=l.map(i=>G[i]).filter(x=>x);l.forEach(i=>{let x=v.shift()||0;if(x&&x==v[0]){x*=2;v.shift();got+=x;fx.add(i)}G[i]=x})}
if(G.join()==old)return;fx.add(born());add(got);merge(fx);if(got){se(72,79);fx.forEach(i=>burst(cells[i]));if(got>=64)talk('大きな星ができたわ。')}else se(60);
if(![0,1,2,3].some(k=>lines(k).some(l=>l.some((i,n)=>!G[i]||(n<3&&G[i]==G[l[n+1]])))))finish()}
/* 操作 */
let sx,sy;$('board').onpointerdown=e=>{sx=e.clientX;sy=e.clientY};
$('board').onpointerup=e=>{const x=e.clientX-sx,y=e.clientY-sy;if(Math.max(Math.abs(x),Math.abs(y))<24)return;const d=Math.abs(x)>Math.abs(y)?(x<0?0:1):(y<0?2:3);if(game==1){const c=cells.indexOf(document.elementFromPoint(sx,sy)),n=c+[-1,1,-7,7][d];if(c>=0&&n>=0&&n<49&&(d>1||(n/7|0)==(c/7|0))){sel=c;pick(n)}}if(game==2)slide(d);if(game==0)act([0,2,1,4][d])};
addEventListener('keydown',e=>{if(e.key=='Escape')$('cfg').hidden=true;const k=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].indexOf(e.key);if(k<0||$('play').hidden)return;e.preventDefault();if(game==2&&k<4)slide(k);if(game==0)act([0,2,1,3,4][k])});
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{moves=25;start(+b.dataset.g);se(72,76,79)});
$('again').onclick=()=>{moves=25;start(game)};
const home=()=>{run++;clearInterval(timer);game=null;$('play').hidden=$('end').hidden=true;$('home').hidden=false};$('back').onclick=$('quit').onclick=home;
$('set').onclick=$('set2').onclick=()=>$('cfg').hidden=false;$('close').onclick=()=>$('cfg').hidden=true;
for(const k of['bgm','se','who','mo']){const e=$(k),p=k=='mo'?'checked':'value';e[p]=S[k];e.oninput=()=>{S[k]=k=='mo'?e.checked:+e[p];save();face();music();if(k=='mo'){P=[];theme();weather()}if(k=='se')se(76)}}
$('wipe').onclick=()=>{S.hi=[0,0,0];save();$('hi').textContent=0;$('wipe').textContent='消しました'};
$('a').src=IMG[0];$('b').src=IMG[1];theme();weather();audio();
