// Bộ vẽ dùng chung: nhân vật Tí, dây điện, chữ, hiệu ứng. Mọi hình là hàm của thời gian.
const W=1080,H=1920,INK='#0c1430',YE='#ffc412',RED='#e8392f',BLU='#2f7bea',HOT='#ff8a1f';
let c=null;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k,P=(t,a,d)=>cl((t-a)/d);
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,3),back=k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const hs=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const S=(f,...a)=>{c.save();f(...a);c.restore()};
function rr(x,y,w,h,r,f,s=INK,lw=9){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
function el(x,y,a,b,f,s=INK,lw=9,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,7);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
function pl(p,col,lw,close,fill){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(close)c.closePath();c.lineJoin=c.lineCap='round';if(fill){c.fillStyle=fill;c.fill()}if(col){c.strokeStyle=col;c.lineWidth=lw;c.stroke()}}
function gr(x0,y0,x1,y1,...s){const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g}
function glow(x,y,r,col,a=1){S(()=>{c.globalCompositeOperation='lighter';c.globalAlpha=a;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)})}
function bolt(x,y,s,f=YE,st=INK,lw=6){pl([[x+8*s,y-38*s],[x-20*s,y+6*s],[x-2*s,y+6*s],[x-8*s,y+38*s],[x+20*s,y-8*s],[x+2*s,y-8*s]],st,lw,1,f)}
// tia điện răng cưa, đổi dạng 15 lần mỗi giây
function arc(x0,y0,x1,y1,t,sd,w=14,amp=55){const q=Math.floor(t*15)+sd*97,n=7,p=[];for(let i=0;i<=n;i++){const k=i/n,e=Math.sin(k*Math.PI);p.push([L(x0,x1,k)+(hs(q+i)-.5)*amp*2*e,L(y0,y1,k)+(hs(q+i+50)-.5)*amp*2*e])}
 S(()=>{c.shadowColor='#5fd8ff';c.shadowBlur=40;pl(p,'#46c6ff',w*2.1);pl(p,'#fff',w)})}
function spark(x,y,t,n=12,sp=520,col='#ffe27a'){if(t<0||t>.7)return;for(let i=0;i<n;i++){const a=hs(i+3)*6.28,v=sp*(.5+hs(i+9)),px=x+Math.cos(a)*v*t,py=y+Math.sin(a)*v*t+900*t*t,k=1-t/.7;pl([[px,py],[px-Math.cos(a)*40*k,py-Math.sin(a)*40*k]],col,11*k)}}
// dây: p = đường gấp khúc; hot = có điện (sáng, hạt chạy); rev đảo chiều hạt
function along(p,d){for(let i=1;i<p.length;i++){const s=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=s||i==p.length-1){const k=cl(d/s);return[L(p[i-1][0],p[i][0],k),L(p[i-1][1],p[i][1],k),Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0])]}d-=s}}
const len=p=>p.slice(1).reduce((a,q,i)=>a+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
function path(p,r=60){c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)c.arcTo(...p[i],...p[i+1],r);c.lineTo(...p[p.length-1])}
function wire(p,col,hot,t,w=40){S(()=>{c.lineCap='butt';c.lineJoin='round';const s=(k,lw)=>{path(p);c.strokeStyle=k;c.lineWidth=lw;c.stroke()};
 if(hot){c.shadowColor=HOT;c.shadowBlur=50*(.8+.2*Math.sin(t*20))}s(INK,w+16);c.shadowBlur=0;s(col,w);
 S(()=>{c.translate(-w*.2,-w*.16);s('rgba(255,255,255,.35)',w*.16)});
 if(hot){s('rgba(255,190,60,.55)',w*.5);const D=len(p);for(let d=(t*620)%150;d<D;d+=150){const q=along(p,d);S(()=>{c.shadowColor='#fff3b0';c.shadowBlur=26;el(q[0],q[1],w*.26,w*.26,'#fffbe0',null)})}}})}
function screw(x,y,t=0,hot){S(()=>{if(hot){c.shadowColor=HOT;c.shadowBlur=60}rr(x-62,y-58,124,116,20,gr(x,y-58,x,y+58,hot?'#ffd9a0':'#f3f6fb',hot?'#ff9a3c':'#a9b4c6'))});el(x,y,38,38,gr(x-30,y-30,x+30,y+30,'#eef2f8','#7f8ba0'),INK,7);S(()=>{c.translate(x,y);c.rotate(.6+t);pl([[-26,0],[26,0]],INK,11)})}
const F=s=>`900 ${s}px BVP`;
function txt(s,x,y,z,f,o=INK,lw=.24){c.font=F(z);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(o){c.strokeStyle=o;c.lineWidth=z*lw;c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
// tiêu đề đóng dấu hai dòng
function stamp(s,t,y=330,bad){if(!s||t<0)return;s.split('|').forEach((q,i)=>{const k=P(t,i*.1,.2);if(k<=0)return;S(()=>{let z=128;c.font=F(z);const m=c.measureText(q).width;if(m>860)z*=860/m;c.translate(540,y+i*140);c.rotate(i?-.018:.014);const b=L(1.7,1,back(k));c.scale(b,b);c.globalAlpha=cl(k*3);txt(q,0,10,z,'rgba(0,0,0,.45)','rgba(0,0,0,.45)');txt(q,0,0,z,i?(bad||YE):'#fff')})})}
// phụ đề theo cụm tối đa 4 chữ, chữ đang đọc màu vàng
function caps(t){const l=TL.L.find(l=>t>=l.a-.03&&t<l.b+.14);if(!l)return;const g=[];let b=[];l.w.forEach((w,i)=>{b.push(w);if(b.length==4||/[,.?!:]$/.test(w[0])||(l.w.length-i-1==0)){g.push(b);b=[]}});
 let i=g.findLastIndex(q=>t>=q[0][1]-.03);if(i<0)i=0;const q=g[i],k=P(t,q[0][1]-.03,.12),z=78;c.font=F(z);const sp=22,ws=q.map(w=>c.measureText(w[0]).width),T=ws.reduce((a,x)=>a+x+sp,-sp);let cur=q.findLastIndex(w=>t>=w[1]-.03);
 S(()=>{c.translate(540,1462);const s=L(.8,1,back(k))*Math.min(1,880/T);c.scale(s,s);let x=-T/2;q.forEach((w,j)=>{const h=j==cur;S(()=>{c.translate(x+ws[j]/2,h?-5:0);if(h)c.scale(1.06,1.06);txt(w[0],0,0,z,h?YE:'#fff',INK,.3)});x+=ws[j]+sp})})}
function bg(a='#1d3a78',b='#0a1736',cx=540,cy=850){const g=c.createRadialGradient(cx,cy,80,cx,cy,1350);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function vig(a=.5){const g=c.createRadialGradient(540,900,620,540,900,1250);g.addColorStop(0,'rgba(4,8,24,0)');g.addColorStop(1,`rgba(4,8,24,${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
// ---- Tí. Gốc toạ độ ở giữa hai chân. o: m(miệng 0..1) mood look hand([x,y] tay trái/phải) zap flip tilt sq(nén) hat(nhấc mũ)
function ti(x,y,s,t,o={}){const{m=0,mood='ok',lx=0,ly=0,hl=[-150,-90],hr=[150,-90],zap=0,flip=1,tilt=0,sq=0,hat=0,sit=0}=o;S(()=>{c.translate(x,y);c.rotate(tilt);c.scale(s*flip*(1+sq*.5),s*(1-sq));
 const br=Math.sin(t*5)*4,G=zap?'#dfe9ff':'#a9b2c4',G2=zap?'#b9d2ff':'#8a94a8';if(zap){c.shadowColor='#7fe0ff';c.shadowBlur=50}
 // đuôi là dây điện có phích cắm
 const q=Math.sin(t*4)*22;c.beginPath();c.moveTo(60,-70);c.bezierCurveTo(190,20,270+q,-20,235+q,-190);c.strokeStyle=INK;c.lineWidth=34;c.lineCap='round';c.stroke();c.strokeStyle=G;c.lineWidth=18;c.stroke();
 S(()=>{c.translate(235+q,-200);c.rotate(q/160);pl([[-15,-58],[-15,-95]],INK,15);pl([[15,-58],[15,-95]],INK,15);rr(-34,-62,68,74,14,'#ff7a1a')});
 // chân, thân, yếm
 for(const d of[-1,1]){if(!sit)rr(d*46-25,-60,50,56,14,'#2b55c9');el(d*(sit?70:50),sit?-20:-6,46,27,'#6b432c')}
 rr(-88,-250,176,215,70,G);c.beginPath();c.roundRect(-90,-170,180,140,[18,18,56,56]);c.fillStyle='#2563eb';c.fill();c.lineWidth=9;c.strokeStyle=INK;c.stroke();rr(-58,-215,116,70,14,'#2563eb');rr(-40,-150,80,62,12,'#1746b8',INK,6);bolt(0,-119,.7,YE,INK,4);el(-46,-200,10,10,YE,INK,5);el(46,-200,10,10,YE,INK,5);
 // tay
 const arm=(d,h)=>{const a=[d*78,-205],mx=(a[0]+h[0])/2+d*26,my=(a[1]+h[1])/2+26;for(const[w,k]of[[46,INK],[28,G]]){c.beginPath();c.moveTo(...a);c.quadraticCurveTo(mx,my,...h);c.strokeStyle=k;c.lineWidth=w;c.stroke()}el(h[0],h[1],31,31,'#ffb3bd')};arm(-1,hl);arm(1,hr);
 // đầu
 S(()=>{c.translate(0,br*.5);if(zap)for(let i=0;i<13;i++){const a=-2.9+i*.21+(hs(i+Math.floor(t*15))-.5)*.1;pl([[Math.cos(a)*100,-335+Math.sin(a)*90],[Math.cos(a)*215,-335+Math.sin(a)*205]],INK,20);pl([[Math.cos(a)*100,-335+Math.sin(a)*90],[Math.cos(a)*205,-335+Math.sin(a)*195]],G2,10)}
 for(const d of[-1,1]){const w=Math.sin(t*3+d)*3;el(d*118,-440+w,76,78,G);el(d*118,-436+w,48,50,'#ff9fb0',null)}
 el(0,-330,138,122,G);el(0,-272,84,58,zap?'#fff':'#d5dbe7',null);
 for(const d of[-1,1])for(const k of[-1,1])pl([[d*70,-276+k*9],[d*158,-284+k*22]],INK,5);
 const bl=(t%2.7)>2.58&&!zap&&mood!='wow';for(const d of[-1,1]){const big=mood=='wow'||zap?1.22:1;if(bl||mood=='joy'){c.beginPath();c.arc(d*52,-338,28,mood=='joy'?3.5:.3,mood=='joy'?5.93:2.84);c.lineWidth=11;c.stroke()}else{el(d*52,-345,36*big,43*big,'#fff',INK,8);const pr=zap?9:mood=='wow'?15:21;el(d*52+lx*13,-341+ly*15,pr,pr*1.1,INK,null);el(d*52+lx*13+6,-349+ly*15,6,6,'#fff',null)}
  }
 el(0,-290,19,14,'#ff7f95',INK,6);const o2=zap?1:m;if(o2>.12||mood=='wow'){const k=Math.max(o2,mood=='wow'?.45:0);c.beginPath();c.ellipse(0,-248,20+k*13,8+k*25,0,0,7);c.fillStyle='#7c1730';c.fill();c.lineWidth=7;c.stroke();rr(-11,-254-k*22,22,16,3,'#fff',INK,3)}else{c.beginPath();if(mood=='mad')c.arc(0,-226,25,3.6,5.8);else if(mood=='think')c.ellipse(8,-246,20,5,-.15,0,7);else c.arc(0,-268,24,.35,2.8);c.lineWidth=8;c.stroke();if(mood!='mad'&&mood!='think')rr(-11,-251,22,19,3,'#fff',INK,4)}
 S(()=>{c.translate(0,-hat);c.rotate(hat*.003);c.beginPath();c.moveTo(-128,-392);c.bezierCurveTo(-122,-535,122,-535,128,-392);c.closePath();c.fillStyle=gr(0,-510,0,-392,'#ffd84a','#f7ac00');c.fill();c.lineWidth=9;c.stroke();rr(-26,-506,52,112,18,'#ffdf68',INK,6);rr(-154,-410,308,34,17,'#ffc412');bolt(0,-447,.95,INK,null)});if(!zap)for(const d of[-1,1]){if(mood=='mad')pl([[d*96,-392],[d*20,-366]],INK,17);if(mood=='think')pl([[d*90,-384-(d>0?14:-4)],[d*24,-384]],INK,14)}})})}
function wipe(k,col){if(k<=0||k>=1)return;S(()=>{c.fillStyle=col;const x=L(-1900,1900,k);c.transform(1,0,-.25,1,x+240,0);c.fillRect(0,0,1500,H)})}
