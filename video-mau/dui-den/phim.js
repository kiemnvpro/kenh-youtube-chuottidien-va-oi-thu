// Short mẫu: "Tắt đèn rồi, sao đui đèn vẫn còn điện?"
const A=i=>TL.L[i].a,B=i=>TL.L[i].b,wd=(i,n)=>TL.L[i].w[n][1];
const E={zap:.02,dive:A(1)+.35,inn:A(2)-.12,ride:A(3)-.05,sw:wd(3,5)-.15,mark:A(4)+.1,fix:A(5)+.35,tach:B(5)+.12,split:A(7)-.12,brk:A(8)-.12,snap:wd(8,6)+.2,pen:wd(8,7)+.12,ask:A(9)-.1};
// thế giới liền mạch: đui đèn ở trên, công tắc ở dưới, hai dây nối thật
const TX=[372,708],TY=640,RX=[1900,1620],SW=3000;
const red=[[TX[0],TY],[TX[0],330],[RX[0],330],[RX[0],4200]],blu=[[TX[1],TY],[TX[1],440],[RX[1],440],[RX[1],4200]];
const cut=(p,y)=>[[...p.slice(0,3),[p[2][0],y-120]],[[p[2][0],y+120],[p[2][0],4200]]];
function lever(x,op,hot){const a=op*.62;S(()=>{c.translate(x,SW+118);c.rotate(-a);if(hot){c.shadowColor=HOT;c.shadowBlur=50}rr(-27,-232,54,240,20,gr(-27,0,27,0,'#ffcf8a','#d97a2b'))});screw(x,SW-128,0,false);screw(x,SW+128,.5,hot)}
function socket(t,live,bulb=1){// thân sứ cắt đôi
 rr(300,560,480,130,40,gr(300,0,780,0,'#8c97ab','#dfe5ee','#8c97ab'));
 c.beginPath();c.moveTo(230,660);c.lineTo(850,660);c.lineTo(900,1270);c.lineTo(180,1270);c.closePath();c.fillStyle='#efe6d2';c.fill();c.lineWidth=12;c.strokeStyle=INK;c.stroke();
 c.beginPath();c.moveTo(300,800);c.lineTo(780,800);c.lineTo(800,1282);c.lineTo(280,1282);c.closePath();c.fillStyle=gr(0,800,0,1280,'#1b2444','#3a2a33');c.fill();c.stroke();
 // ren đồng hai bên
 for(const d of[0,1])for(let i=0;i<5;i++){const y=880+i*78,x=d?786:294;c.beginPath();c.moveTo(x,y-38);c.quadraticCurveTo(x+(d?-78:78),y,x,y+38);c.closePath();c.fillStyle=gr(x-50,0,x+50,0,'#f8d27a','#b9771d');c.fill();c.lineWidth=8;c.stroke()}
 S(()=>{if(live){c.shadowColor=HOT;c.shadowBlur=70+20*Math.sin(t*25)}pl([[372,720],[372,775],[540,775],[540,812]],INK,48);pl([[372,720],[372,775],[540,775],[540,812]],live?'#ffb04a':'#c98b3c',28);rr(470,806,140,36,16,live?'#ffdf9a':'#dca14f')});
 pl([[708,720],[708,775],[770,775],[770,850]],INK,48);pl([[708,720],[708,775],[770,775],[770,850]],'#c98b3c',28);
 screw(TX[0],690,0,live);screw(TX[1],690,.4,false);if(live)glow(540,840,330,'rgba(255,140,40,.55)',.8+.2*Math.sin(t*22))}
function bulb(x,y,s,on=0){S(()=>{c.translate(x,y);c.scale(s,s);rr(-58,-20,116,110,18,gr(-58,0,58,0,'#8b97ab','#eef2f8','#8b97ab'));for(let i=0;i<3;i++)pl([[-58,10+i*28],[58,20+i*28]],INK,7);c.beginPath();c.moveTo(-56,90);c.bezierCurveTo(-80,170,-170,200,-170,320);c.arc(0,320,170,Math.PI,0,true);c.bezierCurveTo(170,200,80,170,56,90);c.closePath();c.fillStyle=on?'#ffe88a':'rgba(190,214,255,.34)';c.fill();c.lineWidth=11;c.strokeStyle=INK;c.stroke();pl([[-30,92],[-48,300],[-20,270],[0,305],[20,270],[48,300],[30,92]],on?'#fff':'#5b6b90',8);c.beginPath();c.arc(0,320,128,3.5,4.3);c.lineWidth=18;c.strokeStyle='rgba(255,255,255,.6)';c.stroke()})}
function world(t,cam,sw,live){bg('#24468e','#0a1634');S(()=>{c.translate(540,900);c.scale(cam.z,cam.z);c.rotate(cam.r||0);c.translate(-cam.x,-cam.y);
 // tường: mạch gạch mờ để thấy chuyển động
 c.globalAlpha=.16;for(let y=-600;y<4600;y+=170)for(let x=-600+(y/170%2?120:0);x<2900;x+=240)rr(x,y,226,156,14,null,'#9fc0ff',5);c.globalAlpha=1;
 const onB=sw.x<.5,[bu,bd]=cut(blu,SW),[ru,rd]=cut(red,SW);
 if(onB){wire(bu,BLU,0,t);wire(bd,BLU,0,t);wire([...red].reverse(),RED,live,t)}else{wire(blu,BLU,0,t);wire([...rd].reverse(),RED,1,t);wire([...ru].reverse(),RED,live,t)}
 socket(t,live);
 // vỏ công tắc cắt đôi
 S(()=>{c.beginPath();c.roundRect(1400,SW-470,720,940,70);c.roundRect(1470,SW-390,580,780,40);c.fillStyle='#f4f1e8';c.fill('evenodd');c.lineWidth=12;c.strokeStyle=INK;c.beginPath();c.roundRect(1400,SW-470,720,940,70);c.stroke();c.beginPath();c.roundRect(1470,SW-390,580,780,40);c.stroke();c.fillStyle='rgba(8,14,36,.35)';c.fill();});
 if(onB){wire([[RX[0],SW+400],[RX[0],SW-400]],RED,live,t);wire([[RX[1],SW-400],[RX[1],SW-130]],BLU,0,t);wire([[RX[1],SW+130],[RX[1],SW+400]],BLU,0,t)}else{wire([[RX[1],SW-400],[RX[1],SW+400]],BLU,0,t);wire([[RX[0],SW+400],[RX[0],SW+130]],RED,1,t);wire([[RX[0],SW-130],[RX[0],SW-400]],RED,live,t)}
 S(()=>{const x=L(RX[1],RX[0],sw.x),lift=Math.sin(sw.x*Math.PI)*-60;c.translate(0,lift);lever(x,sw.op,!onB)});
 if(cam.tag){const k=back(P(t,cam.tag,.25));S(()=>{c.translate(RX[1],SW+310);c.scale(k,k);rr(-105,-40,210,80,20,'#fff');txt('NGUỘI',0,3,48,BLU,null)});S(()=>{c.translate(RX[0],SW+310);c.scale(k,k);rr(-95,-40,190,80,20,'#fff');txt('NÓNG',0,3,48,RED,null)})}
 cam.fg&&cam.fg()})}
function room(t,zap){bg('#22386f','#070d22',540,500);c.fillStyle='#162a5a';c.fillRect(0,0,W,190);pl([[0,190],[W,190]],INK,12);
 // cửa sổ trăng
 rr(70,660,250,330,24,'#2f4f9a');el(215,790,52,52,'#fff3c4',null);glow(215,790,210,'rgba(255,240,190,.35)');pl([[195,660],[195,990]],INK,10);pl([[70,825],[320,825]],INK,10);
 pl([[540,190],[540,520]],INK,26);pl([[540,190],[540,520]],'#5a6786',12);rr(462,505,156,150,34,'#efe6d2',INK,11);bulb(540,665,.95);
 // thang
 S(()=>{pl([[330,1930],[420,1420]],INK,44);pl([[330,1930],[420,1420]],'#d79a4b',24);pl([[750,1930],[660,1420]],INK,44);pl([[750,1930],[660,1420]],'#d79a4b',24);rr(370,1400,340,54,16,'#e8b062');pl([[372,1660],[708,1660]],INK,40);pl([[372,1660],[708,1660]],'#d79a4b',20)})}
function s1(t){const z=t<1.25,k=P(t,E.dive,.5),sh=z?16:0,zo=1+.05*t+io(k)*6.5;const lit=z&&(Math.floor(t*12)%2==0);S(()=>{c.translate(540+(hs(Math.floor(t*30))-.5)*sh*2,790+(hs(Math.floor(t*30)+7)-.5)*sh*2);c.scale(zo,zo);c.translate(-540,-L(790,590,io(k)));room(t);
 if(z){glow(540,700,lit?900:600,'rgba(90,200,255,.75)');}
 const hop=z?0:-Math.abs(Math.sin((t-1.25)*9))*18*(t<1.9),g=P(t,1.25,.35);
 ti(540,1408+hop,1.02,t,{zap:z,hat:z?70+30*Math.sin(t*40):70*(1-out(g)),mood:z?'wow':t<1.9?'wow':'mad',ly:-1,m:TL.env[Math.floor(t*30)]||0,hl:z?[-165,-470-(hs(Math.floor(t*30))*20)]:[L(-165,-150,g),L(-480,-120,g)],hr:z?[165,-480]:[L(165,130,g),L(-480,-560,g)]});
 if(z){arc(470,690,375,920,t,1);arc(610,690,705,920,t,2);arc(540,600,720,470,t,3,9);arc(540,600,350,450,t,4,9);spark(540,660,(t%.45),14,760)}});
 if(k>.55){c.fillStyle=`rgba(255,214,120,${(k-.55)/.45})`;c.fillRect(0,0,W,H)}}
const fol=u=>{const p=red.slice(0),d=u*(len([...p.slice(0,3),[RX[0],SW-170]]));return along(p,d)};
function s2(t){// trong đui -> trượt theo dây -> công tắc -> sửa
 const a=P(t,E.ride,E.sw-E.ride+.35),u=io(a),f=fol(u),en=out(P(t,E.inn,.45));let cam;
 const at=io(P(t,E.sw-.25,.6));
 cam={x:L(L(540,f[0],cl(u*6)),1893,at),y:L(L(960,f[1]+120,cl(u*6)),SW-75,at),z:L(L(1.55,1.02,en),.9,at)*(1-.18*Math.sin(u*Math.PI))*(1+.035*P(t,E.sw+.3,3)*(t<E.fix)),r:-.05*Math.sin(u*Math.PI*2)};
 const sx=io(P(t,E.fix,.55)),on=sx<.5,closed=sx>=.5&&t<E.tach;const op=sx<.5?1:closed?L(1,0,P(t,E.fix+.55,.15)):back(P(t,E.tach,.16));
 const live=on||t<E.tach;cam.tag=E.sw+.35;
 const kick=t>E.tach?Math.exp(-(t-E.tach)*12)*18:0,sh=t<E.inn+.4?10:0;
 cam.fg=()=>{const m=TL.env[Math.floor(t*30)]||0;
  if(t<E.ride+.02){const j=out(P(t,E.inn,.4)),hit=t<E.inn+.95;ti(540,1262-Math.abs(Math.sin(t*8))*14,.74,t,{m,mood:'wow',ly:-1,hl:[-120,-470*j],hr:[130,-330],hat:hit?28*Math.abs(Math.sin(t*20)):0,tilt:Math.sin(t*9)*.03});arc(480,842,440,905,t,5,8,26);arc(600,842,640,905,t,6,8,26);spark(540,845,(t*1.3)%.7,8,380)}
  else if(at<.9&&a<1){const tl=cl(Math.cos(f[2]));S(()=>{for(let i=1;i<7;i++){const q=fol(cl(u-i*.012));S(()=>{c.globalAlpha=.3*(1-i/7);el(q[0],q[1],50,50,'#ffe9a0',null)})}});ti(f[0],f[1]+ 430*.72,.72,t,{m,mood:'joy',tilt:0,hl:[-26,-600],hr:[26,-600]});}
  else{const pull=t>E.fix-.3&&t<E.fix+.6,px=2240,hx=L(RX[1],RX[0],sx);const tc=P(t,E.tach-.12,.12);
   const y=SW+400;ti(px,y,.84,t,{m,mood:t<E.mark?'wow':t<E.fix-.2?'mad':t<E.tach?'think':'joy',lx:-1,ly:-.6,sq:t>E.tach&&t<E.tach+.25?.14*Math.sin(P(t,E.tach,.25)*3.14):0,hl:t<E.mark?[-120,-120]:t<E.fix-.2?[-190,-350]:pull?[(hx-px)/.84-20,-330]:[-150,-110],hr:pull?[(hx-px)/.84+20,-290]:t>E.tach-.2?[170,-470]:[140,-120],hat:0})}
  if(t>E.mark&&sx<.02){const k=back(P(t,E.mark,.22));S(()=>{c.translate(RX[1]-6,SW-10);c.scale(k,k);pl([[-95,-95],[95,95]],'#fff',46);pl([[95,-95],[-95,95]],'#fff',46);pl([[-95,-95],[95,95]],RED,28);pl([[95,-95],[-95,95]],RED,28)})}
  if(t>wd(4,8)&&sx<.02){const k=(t-wd(4,8))*1.6%1;S(()=>{c.globalAlpha=1-k*.5;for(let i=0;i<3;i++){const y=SW-60-k*150-i*150;pl([[RX[0]-62,y+46],[RX[0],y],[RX[0]+62,y+46]],'#fff',22);pl([[RX[0]-62,y+46],[RX[0],y],[RX[0]+62,y+46]],YE,12)}})}
  if(t>E.tach){spark(RX[0],SW-60,t-E.tach,16,560);const k=back(P(t,E.tach+.12,.22));S(()=>{c.translate(RX[0]+20,SW-265);c.scale(k,k);el(0,0,70,70,'#22b35e',INK,10);pl([[-32,2],[-8,28],[36,-26]],'#fff',20)})}};
 S(()=>{c.translate((hs(Math.floor(t*30))-.5)*(sh+kick)*2,kick);world(t,cam,{x:sx,op},live)});
 const fl=1-P(t,E.inn,.25);if(fl>0){c.fillStyle=`rgba(255,214,120,${fl})`;c.fillRect(0,0,W,H)}
 if(t>E.tach&&t<E.tach+.12){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,0,W,H)}}
function s3(t){// hai nhà giống hệt
 const k=out(P(t,E.split,.35));bg('#223c7c','#0a1634');for(const d of[0,1]){S(()=>{c.translate((d?1:-1)*(1-k)*1100,0);const x=d?548:28;c.beginPath();c.roundRect(x,560,504,500,44);c.save();c.clip();c.fillStyle=gr(0,560,0,1060,'#1b3168','#0b1430');c.fillRect(x,560,504,500);pl([[x+252,550],[x+252,650]],INK,26);rr(x+207,630,90,90,22,'#efe6d2',INK,10);bulb(x+252,722,.6);c.restore();rr(x,560,504,500,44,null,'#fff',12);
  const q=back(P(t,E.split+.5+d*.18,.2));S(()=>{c.translate(x+80,640);c.scale(q,q);el(0,0,64,64,YE,INK,10);txt(d?'2':'1',0,4,76,INK,null)})})}
 const s=Math.sin(t*3.2);ti(540,1395,.6,t,{m:TL.env[Math.floor(t*30)]||0,mood:'think',lx:s,ly:-.9,hl:[-100,-235],hr:[165,-235],tilt:s*.04})}
function s4(t){// ngắt aptomat rồi thử bút
 const p=io(P(t,E.pen-.1,.3));S(()=>{c.translate(-p*1080,0);bg('#2a4c98','#0a1634');
  const k=Math.pow(P(t,E.snap-.3,.3),3),v=P(t,E.brk+.1,.3),sh=t>E.snap?Math.exp(-(t-E.snap)*14)*22:0;S(()=>{c.translate(0,sh);
  rr(150,600,620,660,40,gr(150,0,770,0,'#dfe5ee','#fff','#cfd7e4'),INK,13);rr(210,655,500,85,16,'#e9eef6',INK,7);txt('APTOMAT TỔNG',460,700,46,INK,null);rr(330,770,260,410,30,'#1b2444',INK,11);
  const y=L(800,1040,k);rr(345,y,230,120,24,gr(0,y,0,y+120,k>.9?'#3ecf7c':'#ff6a5e',k>.9?'#138a47':'#b81f18'),INK,11);txt(k>.9?'TẮT':'BẬT',460,y+62,58,'#fff',null);
  ti(L(905,800,k*0),L(1290,1330,k),.9,t,{m:TL.env[Math.floor(t*30)]||0,mood:k>.95?'joy':'mad',flip:1,hl:[(560-905)/.9,(y+60-L(1290,1330,k))/.9],hr:[(580-905)/.9,(y+100-L(1290,1330,k))/.9],sq:k>.05&&k<1?-.1:0})});if(t>E.snap)spark(460,1100,t-E.snap,10,420,'#fff')});
 S(()=>{c.translate((1-p)*1080,0);bg('#24468e','#0a1634');S(()=>{c.translate(540,900);c.scale(1.0,1.0);c.translate(-540,-930);wire([[TX[0],690],[TX[0],-100]],RED,0,t);wire([[TX[1],690],[TX[1],-100]],BLU,0,t);socket(t,0);
  const e=out(P(t,E.pen+.15,.35)),X=540,Y=L(1250,852,e);// bút thử
  ti(770,1560,.92,t,{m:TL.env[Math.floor(t*30)]||0,mood:'ok',lx:-.7,ly:-1,hl:[(X-770)/.92+6,(Y+330-1560)/.92],hr:[130,-120]});
  S(()=>{c.translate(X,Y);rr(-10,0,20,130,6,'#c9d2e0',INK,8);rr(-38,120,76,300,26,'#ffb21a',INK,10);rr(-20,160,40,130,14,'rgba(230,240,255,.9)',INK,7);rr(-8,180,16,90,6,'#7b89a5',null);el(0,350,31,31,'#ffb3bd')});
  const q=back(P(t,E.pen+.55,.22));S(()=>{c.translate(250,1075);c.scale(q,q);rr(-190,-62,380,124,34,'#22b35e',INK,11);txt('KHÔNG SÁNG',0,4,48,'#fff',null)})})})}
function s5(t){const k=out(P(t,E.ask,.4)),z=L(1.25,1,k)*(1+.02*(t-E.ask)),up=io(P(t,TL.D-.55,.5));S(()=>{c.translate(540,790);c.scale(z,z);c.translate(-540,-790);room(t);const e=Math.sin((t-E.ask)*10)*.03;
 ti(540,1408,1.02,t,{m:TL.env[Math.floor(t*30)]||0,mood:up>.3?'ok':'think',ly:up?-1:.1,tilt:e*(1-up),hl:[L(-150,-165,up),L(-110,-470,up)],hr:[L(150,165,up),L(-330,-470,up)]})})}
function draw(t){c.setTransform(1,0,0,1,0,0);if(t<E.inn)s1(t);else if(t<E.split)s2(t);else if(t<E.brk)s3(t);else if(t<E.ask)s4(t);else s5(t);vig(.45);
 wipe(P(t,E.split-.16,.34),YE);wipe(P(t,E.brk-.16,.34),'#ff7a1a');wipe(P(t,E.ask-.16,.34),YE);
 const i=TL.L.findLastIndex(l=>t>=l.a-.12),l=TL.L[Math.max(0,i)];let st=l.st,s0=Math.max(0,i);if(i==6)s0=5;if(st&&t<E.dive||(st&&i!=0)){const a=i<=0?-.3:TL.L[s0].a+.05;if(!(i==3))stamp(st,t-a,i==0?250:300,i==4?'#ff6a4a':i==5||i==6?'#5be08f':YE)}
 caps(t)}
