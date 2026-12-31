const $=id=>document.getElementById(id),c=$('c'),g=c.getContext('2d'),fx=document.createElement('canvas'),f=fx.getContext('2d');
const R=Math.random,TAU=Math.PI*2,GOLD='#FFC16A',JADE='#45F4DB',ROSE='#FF497E',WHITE='#FFF4CF',RED='#ff4b55';
const L=['Happy New Year','Feliz Año Nuevo','Bonne année','नया साल मुबारक','明けましておめでとう','Frohes neues Jahr','新年快乐','새해 복 많이 받으세요','سنة جديدة سعيدة','С Новым годом','Buon anno','Feliz Ano Novo','Gelukkig Nieuwjaar','Mutlu yıllar','Godt nytår','Gott nytt år','Szczęśliwego Nowego Roku','புத்தாண்டு வாழ்த்துக்கள்','నూతన సంవత్సర శుభాకాంక్షలు','ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು','പുതുവത്സരാശംസകൾ','શુભ નવું વર્ષ','শুভ নববর্ষ','ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ','नवीन वर्षाच्या शुभेच्छा','سال نو مبارک','Heri ya Mwaka Mpya','สวัสดีปีใหม่','Chúc mừng năm mới','Selamat Tahun Baru','Καλή χρονιά','שנה טובה','Laimīgu Jauno gadu','Boldog új évet','Šťastný nový rok','Manigong Bagong Taon','Onnellista uutta vuotta','La mulți ani','Bliadhna mhath ùr','Честита Нова година'];
let W,H,t0=0,last=0,parts=[],rockets=[],done=new Set(),audio,city=[],stars=[],digits=[],nextShot=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;for(const k of[c,fx]){k.width=W*d;k.height=H*d}g.setTransform(d,0,0,d,0,0);f.setTransform(d,0,0,d,0,0);
 stars=Array.from({length:140},()=>[R()*W,R()*H*.7,R()*1.3]);
 city=[];for(let x=0;x<W;x+=14){const h=H*(.03+R()*.09+(Math.abs(x-W/2)<20?.1:0));for(let y=0;y<h;y+=5)for(let i=0;i<12;i+=4)city.push([x+i,H*.72-y,R()])}
 const o=document.createElement('canvas');o.width=W|0;o.height=H|0;const q=o.getContext('2d');q.font=`900 ${Math.min(W*.3,H*.26)}px system-ui`;q.textAlign='center';q.fillText('2027',W/2,H*.45);
 const p=q.getImageData(0,0,o.width,o.height).data;digits=[];for(let y=0;y<o.height;y+=5)for(let x=0;x<o.width;x+=5)if(p[(y*o.width+x)*4+3]>128)digits.push([x,y,R()*TAU])}
addEventListener('resize',resize);resize();
function noise(vol,len,freq){if(!audio)return;const n=audio.sampleRate*len,b=audio.createBuffer(1,n,audio.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(R()*2-1)*(1-i/n)**3;
 const s=audio.createBufferSource(),l=audio.createBiquadFilter(),v=audio.createGain();s.buffer=b;l.frequency.value=freq;v.gain.value=vol;s.connect(l).connect(v).connect(audio.destination);s.start()}
function burst(x,y,col,n,type){const s=Math.min(W,H,900)/400;noise(.5,.8,700);
 for(let i=0;i<n;i++){const a=R()*TAU,v=(type==='ring'?1:Math.sqrt(R()))*(type==='willow'?190:type==='ring'?80:140)*s;
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,fade:type==='willow'?.27+R()*.15:.5+R()*.3,col,r:R()<.06?2.8:1.3,drag:type==='willow'?1.1:1.4,gy:type==='willow'?55:35})}}
const launch=(x,y,fn)=>rockets.push({x,y:H*.72,ty:y,fn});
const big=(x,y)=>launch(x,y,(x,y)=>{burst(x,y,GOLD,520,'willow');burst(x,y,JADE,130);burst(x,y,ROSE,70,'ring')});
function once(k,at,t,fn){if(t>=at&&!done.has(k)){done.add(k);fn()}}
function text(s,x,y,size,col,max=W*.92){g.font=`700 ${size}px Georgia,serif`;g.textAlign='center';g.fillStyle=col;g.shadowColor=col;g.shadowBlur=14;g.fillText(s,x,y,max);g.shadowBlur=0}
function bridge(){g.strokeStyle='#8fc7d899';g.lineWidth=1.5;const y=H*.72,s=W/3;g.beginPath();g.moveTo(0,y-8);g.lineTo(W,y-8);
 for(let i=0;i<=3;i++){const x=i*s;g.moveTo(x,y);g.lineTo(x,y-65);g.moveTo(x,y-65);g.quadraticCurveTo(x+s/2,y+10,x+s,y-65);for(let j=1;j<8;j++){const u=j/8,cy=y-65+150*u*(1-u);g.moveTo(x+s*u,cy);g.lineTo(x+s*u,y-8)}}g.stroke()}
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;const t=t0?(now-t0)/1000:0;
 g.globalCompositeOperation='source-over';const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#03040c');bg.addColorStop(.72,t>23?'#2a0d16':'#0b1530');bg.addColorStop(1,'#04050d');g.fillStyle=bg;g.fillRect(0,0,W,H);
 g.fillStyle='#fff';for(const[x,y,r]of stars){g.globalAlpha=.3+.3*Math.sin(now/600+x);g.fillRect(x,y,r,r)}g.globalAlpha=1;
 if(t0){once('a',.3,t,()=>big(W/2,H*.3));once('b',5,t,()=>{launch(W*.25,H*.33,(x,y)=>burst(x,y,ROSE,200));launch(W*.75,H*.3,(x,y)=>burst(x,y,JADE,200))});once('c',7,t,()=>big(W/2,H*.28));
  if(t>23&&now>nextShot){nextShot=now+(t<30?350:800);const col=[GOLD,RED,WHITE,ROSE,JADE][R()*5|0];launch(W*(.1+R()*.8),H*(.15+R()*.3),(x,y)=>burst(x,y,col,230,R()<.3?'willow':''))}
  if(t>33&&R()<dt*9){const x=R()<.5?W*.12:W*.88;burst(x+R()*40-20,H*.68-R()*50,R()<.5?GOLD:WHITE,22);noise(.3,.08,3000)}}
 f.globalCompositeOperation='destination-out';f.fillStyle=`rgba(0,0,0,${1-Math.pow(.004,dt)})`;f.fillRect(0,0,W,H);f.globalCompositeOperation='lighter';
 rockets=rockets.filter(r=>{r.y-=H*.6*dt;f.fillStyle=WHITE;f.fillRect(r.x-1.5,r.y,3,9);if(r.y>r.ty)return true;r.fn(r.x,r.ty);return false});
 parts=parts.filter(p=>{p.life-=p.fade*dt;const k=Math.exp(-p.drag*dt);p.vx*=k;p.vy=p.vy*k+p.gy*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.life<=0)return false;f.globalAlpha=p.life*(R()<.1?.3:1);f.fillStyle=p.col;f.beginPath();f.arc(p.x,p.y,p.r,0,TAU);f.fill();return true});f.globalAlpha=1;
 g.globalCompositeOperation='lighter';g.drawImage(fx,0,0,W,H);
 g.save();g.translate(0,H*1.44);g.scale(1,-1);g.globalAlpha=.25;g.drawImage(fx,Math.sin(now/300)*3,0,W,H);g.restore();
 g.globalCompositeOperation='source-over';
 if(t<12)bridge();else if(t>19)for(const[x,y,r]of city){g.fillStyle=r<.06?'#fff':'#e8bd75';g.globalAlpha=.3+r*.6;g.fillRect(x,y,2,2)}g.globalAlpha=1;
 let n=0;if(t>12&&t<23){n=Math.min(L.length,Math.ceil((t-12)*5.5));
  if(t<19){for(let i=Math.max(0,n-7),j=0;i<n;i++,j++)text(L[i]+(i===n-1?' |':''),W/2,H*.18+j*H*.065,Math.min(W*.065,32),'#f4f0ff')}
  else{const z=Math.min((t-19)/2.5,1),rad=Math.min(W*.4,H*.23)*(1-.6*Math.max(0,t-21.5)/1.5);for(let i=0;i<260;i++){const r=Math.sqrt((i+.5)/260)*rad*(2-z),a=i*2.39996+t*.2;text(L[i%L.length],W/2+Math.cos(a)*r,H*.33+Math.sin(a)*r,11-6*z,'#ffe2a8',80)}}}
 if(t>30){g.globalAlpha=Math.min((t-30)/2,1);for(const[x,y,p]of digits){g.fillStyle=Math.sin(now/200+p)>.85?'#fff':'#ffc86a';g.fillRect(x,y,3.5,3.5)}const hy=H*.13,hs=Math.min(W*.09,H*.07);text('Happy New Year',W/2,hy,hs,'#fff');text('Sowmya amma\u2764\uFE0F',W/2,hy+hs*1.3,hs*.95,'#ffc86a');g.globalAlpha=1}
}
function begin(){t0=performance.now();done.clear();parts=[];rockets=[];$('start').hidden=true}
$('start').onclick=()=>{try{audio=audio||new AudioContext()}catch{}begin()};
requestAnimationFrame(frame);
