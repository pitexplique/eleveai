/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 18 : « Le bus sous la pluie » (notion « Composer les nombres »,
   micro gs_calcul_surcompter), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-surcompter-paysage.json.
   Manon conduit le bus ; avec la buée, on ne voit pas les voyageurs : le nombre vole dans la tête, et on continue.
   Q1 : quatre dans le bus, trois montent ? A 6, B 8, C 7 → C. Q2 : deux mamies, sept enfants ? A 7, B 9, C 8 → B.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 470).
   ============================================================ */
FILMS['surcompter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.015,'01-tete':19.84,'02-piege':11.475,'03-question':22.4,'03b-reponse':21.065,'04-grand':17.08,'05-question':18.885,'05b-reponse':19.12,'06-appris':9.935,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-tete':1.2,'02-piege':1.4,'03-question':10.4,'03b-reponse':1.4,'04-grand':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,s4,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tManon=m0('Manon',2), tMeme=m0('même');
  const m1=m('01-tete'), t6=m1('six'), tBuee=m1('buée'), t6t=m1('six',2), tTete=m1('tête'), D1=[m1('sept'),m1('huit')], tH=m1('Huit',2);
  const m2=m('02-piege'), tPrem=m2('premier'), tPas=m2('six'), t6b=m2('Six',2), tPrem2=m2('premier',2), t7=m2('sept');
  const mq1=m('03-question'), tArr=mq1('arrive'), t4q=mq1('quatre'), t3q=mq1('Trois'), tComb1=mq1('Combien'), tTq=mq1('tête');
  const mr1=m('03b-reponse'), t4r=mr1('Quatre'), R1=[mr1('cinq'),mr1('six'),mr1('sept')], tF6=mr1('six',2), tF4=mr1('quatre',2), tF8=mr1('huit');
  const m4=m('04-grand'), t2g=m4('deux'), t5g=m4('cinq'), tEnf=m4('enfants'), tGr=m4('grand'), tTg=m4('tête'), D4=[m4('six'),m4('sept')];
  const mq2=m('05-question'), t2m=mq2('deux'), t7e=mq2('Sept'), tComb2=mq2('Combien');
  const mr2=m('05b-reponse'), t7r=mr2('sept'), tTr=mr2('tête'), R2=[mr2('huit'),mr2('neuf')], tN9=mr2('Neuf',2), tF7=mr2('Sept',2), tFE=mr2('enfants'), tFH=mr2('huit',2), tOub=mr2('oublié');
  const mA=m('06-appris'), tAG=mA('plus'), tAT=mA('tête'), tAC=mA('continue'), tPB=mA('besoin');
  const finTitre=m0("Aujourd'hui")-.3;

  /* ---------- dessins locaux (suffixe BU) ---------- */
  /* la rue sous la pluie : les maisons, la route, le trottoir devant (yT = le bord du trottoir) */
  function rueBU(c,yT){ c.fillStyle='#c3d0dd'; c.fillRect(-200,-200,1456,1120); const H=[230,300,190,270,210,290,240,200]; for(let k=0;k<8;k++){ const x=-190+k*180; c.fillStyle=['#a9b8c7','#b4c0cd'][k%2]; c.fillRect(x,yT-90-H[k],180,H[k]+60); c.fillStyle=['#93a4b5','#9eadbd'][k%2]; c.beginPath(); c.moveTo(x-8,yT-90-H[k]); c.lineTo(x+90,yT-150-H[k]); c.lineTo(x+188,yT-90-H[k]); c.closePath(); c.fill(); for(let i=0;i<2;i++) for(let j=0;j<2;j++){ c.fillStyle=(i+j+k)%3?'#d5dfe8':'#ffe8a3'; c.fillRect(x+30+i*76,yT-66-H[k]+j*86,42,50); } }
    c.fillStyle='#5f6b77'; c.fillRect(-200,yT-70,1456,90); c.fillStyle='#e9ecef'; c.fillRect(-200,yT+8,1456,14); c.fillStyle='#aeb8c2'; c.fillRect(-200,yT+22,1456,900); c.strokeStyle='#98a4b0'; c.lineWidth=3; for(let x=-180;x<1256;x+=150){ c.beginPath(); c.moveTo(x,yT+22); c.lineTo(x-50,920); c.stroke(); } }
  function pluieBU(c,T){ c.strokeStyle='rgba(51,112,184,.38)'; c.lineWidth=3; c.beginPath(); for(let k=0;k<64;k++){ const z=n=>{ const s=Math.sin(k*12.9898+n*78.233)*43758.5453; return s-Math.floor(s); }, v=620+z(1)*240, x=z(2)*1180-40, y=((z(3)*860+T*v)%860)-90; c.moveTo(x,y); c.lineTo(x-7,y+30); } c.stroke(); }
  function arretBU(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#495057'; c.fillRect(-6,-330,12,330); c.fillStyle='#1971c2'; c.strokeStyle='#0b3d73'; c.lineWidth=5; c.beginPath(); c.roundRect(-52,-420,104,104,16); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-34,-398,68,52,9); c.fill(); c.fillStyle='#1971c2'; for(const k of [0,1,2]) c.fillRect(-27+k*19,-390,15,18); c.fillStyle='#fff'; for(const g of [-18,18]){ c.beginPath(); c.arc(g,-343,9,0,7); c.fill(); } c.restore(); }
  const PORTE=.7; /* la porte, en fraction de la longueur du bus */
  /* le bus jaune, tourné vers la droite ; buee = vitres embuées ; ouvert = la porte ; lv = la lueur des vitres ; vitre(c, k, cx, cy, r) dessine derrière une vitre claire */
  function busBU(c,x0,yBas,w,{buee=true,ouvert=1,lv=0,vitre=null,coul='#fcc419',T=0}={}){ const h=w*.42, y0=yBas-h;
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x0+w/2,yBas+h*.16,w*.5,h*.06,0,0,7); c.fill();
    c.fillStyle=coul; c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y0,w,h,[16,34,14,14]); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.fillRect(x0+3,yBas-h*.27,w-6,h*.08);
    if(lv>0){ c.fillStyle=`rgba(255,255,255,${.9*lv})`; c.beginPath(); c.roundRect(x0+w*.025,y0+h*.12,w*.6,h*.5,14); c.fill(); }
    for(let k=0;k<3;k++){ const x=x0+w*(.045+k*.195), y=y0+h*.17, a=w*.17, b=h*.4; c.save(); c.beginPath(); c.roundRect(x,y,a,b,9); c.clip(); if(buee){ const g=c.createLinearGradient(0,y,0,y+b); g.addColorStop(0,'#f1f5f8'); g.addColorStop(1,'#cfdbe5'); c.fillStyle=g; c.fillRect(x,y,a,b); c.fillStyle='rgba(255,255,255,.75)'; for(const [p,q,r] of [[.25,.3,.3],[.7,.55,.34],[.35,.8,.26]]){ c.beginPath(); c.arc(x+a*p,y+b*q,a*r,0,7); c.fill(); } c.strokeStyle='rgba(134,160,184,.6)'; c.lineWidth=3; for(const p of [.2,.5,.82]){ const d=((T*.12+p*3+k*.3)%1); c.beginPath(); c.moveTo(x+a*p,y+b*.1); c.lineTo(x+a*p,y+b*(.2+.6*d)); c.stroke(); } }
      else { c.fillStyle='#d0ebff'; c.fillRect(x,y,a,b); if(vitre) vitre(k,x+a/2,y+b,a,b); } c.restore(); c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,a,b,9); c.stroke(); }
    /* la porte */
    const px=x0+w*(PORTE-.055), pw=w*.11, py=y0+h*.15, ph=h*.83; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(px,py,pw,ph,7); c.fill(); c.fillStyle='#ffe8a3'; c.globalAlpha=.5; c.fillRect(px+5,py+6,pw-10,ph*.5); c.globalAlpha=1; c.fillStyle='#868e96'; c.fillRect(px+3,yBas-h*.13,pw-6,h*.05); const vw=pw/2*(1-.72*ouvert); for(const g of [0,1]){ const vx=g?px+pw-vw:px; c.fillStyle='#e3ecf3'; c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.roundRect(vx,py,vw,ph,4); c.fill(); c.stroke(); }
    c.strokeStyle='#5c3d0a'; c.beginPath(); c.roundRect(px,py,pw,ph,7); c.stroke();
    /* Manon au volant, derrière sa vitre essuyée */
    const mx=x0+w*.8, mw=w*.165, my=y0+h*.17, mh=h*.4; c.save(); c.beginPath(); c.roundRect(mx,my,mw,mh,[8,20,8,8]); c.clip(); c.fillStyle='#d0ebff'; c.fillRect(mx,my,mw,mh); const r=mh*.25, cx=mx+mw*.42, cy=my+mh*.52; c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(cx-r*1.25,cy+r*.85,r*2.5,r*3,r*.6); c.fill(); c.fillStyle='#7a3e12'; c.beginPath(); c.ellipse(cx-r*.25,cy+r*.15,r*1.12,r*1.25,0,0,7); c.fill(); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(cx,cy-r*.3,r*1.03,Math.PI,0); c.closePath(); c.fill(); c.fillRect(cx,cy-r*.42,r*1.5,r*.2); c.fillStyle='#212529'; for(const g of [.1,.62]){ c.beginPath(); c.arc(cx+r*g,cy+r*.05,r*.12,0,7); c.fill(); } c.strokeStyle='#c92a2a'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(cx+r*.35,cy+r*.35,r*.32,.2,Math.PI-.2); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=r*.2; c.beginPath(); c.ellipse(cx+r*1.75,cy+r*1.35,r*.28,r*.75,-.35,0,7); c.stroke(); c.restore(); c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.roundRect(mx,my,mw,mh,[8,20,8,8]); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(x0+w-7,yBas-h*.13,7,h*.06,0,0,7); c.fill(); c.stroke();
    for(const p of [.17,.87]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x0+w*p,yBas,h*.15,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+w*p,yBas,h*.065,0,7); c.fill(); } }
  /* les voyageurs sur le trottoir */
  const GENS=[{haut:'#9c36b5',peau:'#f1c27d',cheveux:'#7a4a2a'},{haut:'#2f9e44',peau:'#6f4320',cheveux:'#1b1208',casq:'#e8590c'},{haut:'#e64980',peau:'#c68642',cheveux:'#343a40'}];
  function voyageurBU(c,x,yBas,s,k,T=0,marche=0){ const g=GENS[k%3]; personneGS(c,x,yBas+(marche?-Math.abs(Math.sin(T*9))*8*s:0),s,{haut:g.haut,peau:g.peau,cheveux:g.cheveux,tablier:false,bras:.1}); if(g.casq){ c.save(); c.translate(x,yBas+(marche?-Math.abs(Math.sin(T*9))*8*s:0)); c.scale(s,s); c.fillStyle=g.casq; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(0,-352,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-402,14,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-52,-362,104,17,7); c.fill(); c.stroke(); c.restore(); } }
  /* il marche jusqu'à la porte, puis disparaît dedans : u de 0 à 1 */
  function monteBU(c,x,yBas,s,k,xp,yp,u,T,l=0){ if(u>=1) return; const a=douxE(Math.min(1,u/.8)), X=x+(xp-x)*a, Y=yBas+(yp-yBas)*a, S=s*(1-.38*a); c.save(); c.globalAlpha=u>.8?1-(u-.8)/.2:1; haloCT(c,X,Y-200*S,110*S,235*S,l); voyageurBU(c,X,Y,S,k,T,u>0&&u<.8); c.restore(); }
  /* un enfant en ciré jaune, ou avec son cartable */
  function enfantBU(c,x,yBas,s,k,{cire=false,sac=false,l=0}={}){ if(sac){ c.save(); c.translate(x,yBas); c.scale(s,s); if(l>0) haloCT(c,0,-110,62,130,l); c.fillStyle=['#e03131','#7048e8','#1971c2','#e8590c'][k%4]; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(-46,-152,92,80,14); c.fill(); c.stroke(); c.restore(); }
    enfantE(c,x,yBas,s,{k,lueur:sac?0:l}); c.save(); c.translate(x,yBas); c.scale(s,s); if(sac){ c.strokeStyle=['#e03131','#7048e8','#1971c2','#e8590c'][k%4]; c.lineWidth=8; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*20,-149); c.lineTo(g*20,-100); c.stroke(); } }
    if(cire){ c.fillStyle='#ffd43b'; c.strokeStyle='#b88700'; c.lineWidth=4; c.lineCap='round'; for(const g of [-1,1]){ c.strokeStyle='#b88700'; c.lineWidth=25; c.beginPath(); c.moveTo(g*30,-136); c.lineTo(g*45,-98); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=18; c.stroke(); } c.lineCap='butt'; c.strokeStyle='#b88700'; c.lineWidth=4; c.beginPath(); c.moveTo(-32,-152); c.lineTo(32,-152); c.lineTo(46,-46); c.lineTo(-46,-46); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-150); c.lineTo(0,-46); c.stroke(); c.fillStyle='#b88700'; for(const y of [-124,-96,-68]){ c.beginPath(); c.arc(9,y,5,0,7); c.fill(); }
      c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-186,44,Math.PI*.86,Math.PI*2.14); c.arc(0,-178,31,Math.PI*2.02,Math.PI*.98,true); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e8590c'; for(const g of [-26,4]){ c.beginPath(); c.roundRect(g,-34,23,34,5); c.fill(); } } c.restore(); }
  const croixBU=(c,x,y,r,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=r*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke(); c.restore(); };
  /* la bulle du nombre vole dans la tête : avant t0 elle est en (x, y, r), après t0+.9 c'est une pensée en (X, Y, R) */
  function voleBU(c,T,t0,n,[x,y,r],[X,Y,R,qx,qy],{z=1,lueur=0,coul}={}){ const u=douxE(entreE(T,t0,t0+.9)); if(u<1) bulleNbGS(c,x+(X-x)*u,y+(Y-y)*u-60*Math.sin(Math.PI*u),n,{r,z,lueur:u>0?.9:lueur,coul}); else penseeCT(c,X,Y,R,n,qx,qy,{z:zoom(T,t0+.9,.35)}); }
  const mainBU=(c,x,y,s,n,l=0,coul='#1c7ed6')=>mainLeveeE(c,x,y,s,n,coul,{lueur:l});
  /* la bulle de points de « ce que tu as appris » (aucun nombre n'est dit : pas de chiffre) */
  function pointsBU(c,x,y,r,n,{vus=0,lueur=0}={}){ haloCT(c,x,y,r*1.35,r*1.35,lueur); c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=7; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); const P=n===2?[[-.36,0],[.36,0]]:[[-.4,-.4],[.4,-.4],[0,0],[-.4,.4],[.4,.4]]; P.forEach(([a,b],i)=>{ c.fillStyle=i<vus?'#f08c00':'#1c7ed6'; c.beginPath(); c.arc(x+a*r,y+b*r,r*(i<vus?.22:.17),0,7); c.fill(); }); }
  const GRIS='#868e96';

  /* grand bus des scènes ; petit bus des questions (à gauche) */
  const GB={x:338,y:536,w:768}, GP=[GB.x+GB.w*PORTE,GB.y-8], GT=[70,130,108,-62,300], GC=[660,102,86], GX=[250,66], GY=704, GS=.9;
  const PB={x:-72,y:420,w:600}, PB2={x:-72,y:366,w:560}, PP=[PB.x+PB.w*PORTE,PB.y-4], PT=[24,86,74,-70,186], PC=[300,90,62], PN=[560,90,72], PX=[410,240,70], PY=706, PS=.68;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ rueBU(c,530); busBU(c,440,530,670,{T}); pluieBU(c,T); const X=[[310,140,100],[640,126,104]], u=douxE(entreE(T,tAT-.6,tAT+.3));
      /* les deux autres : ils montent l'un après l'autre, un point se colore à chaque fois */
      if(T>=tAC+.8) monteBU(c,96,704,.88,1,440+670*PORTE,522,entreE(T,tAC+.9,tAC+2.9),T); else voyageurBU(c,96,704,.88,1);
      if(T>=tAC-.2) monteBU(c,300,704,.88,0,440+670*PORTE,522,entreE(T,tAC+.1,tAC+2),T); else voyageurBU(c,300,704,.88,0);
      if(T>=tAG-.5){ if(u<1){ const [x,y,r]=X[0]; pointsBU(c,x+(80-x)*u,y+(140-y)*u-50*Math.sin(Math.PI*u),r*Math.min(1,zoom(T,tAG-.5,.4)),5,{lueur:T>=tAG?.9:0}); } else { penseeCT(c,80,140,112,'',-60,320,{z:1}); pointsBU(c,80,140,82,5); }
        pointsBU(c,X[1][0],X[1][1],X[1][2]*Math.min(1,zoom(T,tAG-.4,.4)),2,{vus:T>=tAC+1.4?2:T>=tAC+.5?1:0,lueur:T>=tAC&&T<tPB+2?.8:0}); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, n=enR?nbDitGS(T,R2):0, PB=PB2, PN=[540,76,60], PT=[24,76,64,-70,150], f7=T>=tF7-.1&&enR, f8=T>=tFH-.1&&enR; rueBU(c,PB.y);
      const signe=k=>enR&&(n===k+1&&T<tN9-.1||T>=R2[k]-1.2&&T<R2[k]||T>=tN9-.1&&!f7);
      busBU(c,PB.x,PB.y,PB.w,{buee:false,ouvert:1,T,vitre:(k,x,y,a,b)=>{ if(k>1) return; const on=signe(k)||f8&&k===0; if(on){ c.fillStyle='#ffe066'; c.fillRect(x-a/2,y-b,a,b); } mamieE(c,x-(on?8:0),y-b*.36,b*.0122,on&&!f8?1:0,T); if(f8&&k===1&&T>=tOub-.1){ c.strokeStyle='#e03131'; c.lineWidth=5; c.setLineDash([9,7]); c.strokeRect(x-a/2+6,y-b+6,a-12,b-12); c.setLineDash([]); } }});
      for(let i=0;i<7;i++){ const t=t7e-.4+i*.12; if(enR||T>=t) enfantBU(c,-14+(i%4)*176,i<4?541:714,.76*(enR?1:Math.min(1,zoom(T,t,.3))),i,{sac:true,l:enR?(T>=t7r-.1&&T<tTr-.6||T>=tFE-.6&&T<tFH-.3||T>=tN9-.1&&!f7?.9:0):T>=t7e+.5&&T<tComb2-.3?.6:0}); }
      pluieBU(c,T); if(T>=t2m&&!(enR&&T>=tTr-.9)) bulleNbGS(c,60,74,2,{r:58,z:zoom(T,enR?0:t2m,.4)});
      if(enR) voleBU(c,T,tTr-.9,7,[636,628,72],PT,{lueur:T>=t7r-.1?1:0}); else if(T>=t7e) bulleNbGS(c,636,628,7,{r:72,z:zoom(T,t7e,.4)});
      if(!enR&&T>=tComb2) demandeCT(c,...PN,zoom(T,tComb2,.4));
      if(n){ if(!f7) bulleNbGS(c,PN[0],PN[1],7+n,{r:PN[2],z:zoom(T,T>=tN9?tN9:R2[n-1],.4),lueur:n===2?1:0}); else if(T>=tFH) bulleNbGS(c,PN[0],PN[1],8,{r:PN[2],z:zoom(T,tFH,.4),coul:GRIS}); else if(T>=tF7) bulleNbGS(c,PN[0],PN[1],7,{r:PN[2],z:zoom(T,tF7,.4),coul:GRIS}); }
      if(enR&&T>=tTr&&(!f7||f8)) mainBU(c,640,668,1.35,f8?1:f7?0:n,0,f7?GRIS:undefined);
      tab.maj(); return; }
    if(T>=s4){ rueBU(c,424); const n=nbDitGS(T,D4), BX=540, BW=560, BY=424;
      busBU(c,BX,BY,BW,{buee:false,ouvert:1,T,coul:'#74c0fc',vitre:(k,x,y,a,b)=>{ if(k>1) return; const on=T>=t2g-.1&&T<t5g-.4||n===k+1||T>=D4[k]-1.1&&T<D4[k]; if(on){ c.fillStyle='#ffe066'; c.fillRect(x-a/2,y-b,a,b); } const r=b*.25, yy=y-b*.42; c.fillStyle=k?'#2b8a3e':'#d6336c'; c.beginPath(); c.roundRect(x-r*1.4,yy+r*.8,r*2.8,r*3,r*.6); c.fill(); c.fillStyle=k?'#8d5524':'#f1c27d'; c.beginPath(); c.arc(x,yy,r,0,7); c.fill(); c.fillStyle=k?'#1b1208':'#a0522d'; c.beginPath(); c.arc(x,yy-r*.2,r*1.06,Math.PI*1.02,Math.PI*1.98); c.fill(); c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(x+g*r*.35,yy+r*.02,r*.12,0,7); c.fill(); } c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,yy+r*.25,r*.35,.25,Math.PI-.25); c.stroke(); }});
      for(let i=0;i<5;i++){ const t=t5g-.3+i*.12; if(T>=t) enfantBU(c,0+i*148,706,1.06*Math.min(1,zoom(T,t,.3)),i,{cire:true,l:T>=t5g-.1&&T<tTg-.3?.7:0}); }
      pluieBU(c,T); if(T>=t2g&&!n) bulleNbGS(c,750,92,2,{r:80,z:zoom(T,t2g,.4)}); if(T>=t5g) voleBU(c,T,tTg-.7,5,[318,372,70],GT,{z:zoom(T,T>=tGr-.1?tGr-.1:t5g,.4),lueur:T>=tGr-.1?1:0});
      if(n) bulleNbGS(c,750,92,5+n,{r:82,z:zoom(T,D4[n-1],.4),lueur:n===2?1:0}); if(T>=tTg+.4) mainBU(c,860,658,1.45,n,n?.8:0);
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, n=enR?nbDitGS(T,R1):0, gr=enR&&T>=tF6-.8, u=enR?1:douxE(entreE(T,tArr-1.6,tArr+.5)); rueBU(c,PB.y);
      busBU(c,PB.x-720*(1-u),PB.y,PB.w,{T,ouvert:enR?1:entreE(T,tArr+.5,tArr+1),lv:!enR&&T>=t4q-.1&&T<t3q-.4?.9:0});
      for(let i=0;i<3;i++){ const t=R1[i]-1.4; monteBU(c,PX[i],PY,PS,i,...PP,enR?entreE(T,t,t+1.35):0,T,!enR&&T>=t3q-.1&&T<tComb1-.2?.7:0); }
      pluieBU(c,T); if(enR) penseeCT(c,PT[0],PT[1],PT[2],4,PT[3],PT[4],{z:T<t4r?1:1+.12*Math.max(0,1-Math.abs(T-t4r-.3)*3)}); else if(T>=t4q) voleBU(c,T,tTq-.9,4,PC,PT,{z:zoom(T,t4q,.4)});
      if(!enR&&T>=tComb1) demandeCT(c,...PN,zoom(T,tComb1,.4));
      if(n&&!gr) bulleNbGS(c,PN[0],PN[1],4+n,{r:PN[2],z:zoom(T,R1[n-1],.4),lueur:n===3?1:0});
      if(gr){ if(T>=tF8) bulleNbGS(c,PN[0],PN[1],8,{r:PN[2],z:zoom(T,tF8,.4),coul:GRIS}); else if(T>=tF4){ bulleNbGS(c,PN[0],PN[1],4,{r:PN[2],z:zoom(T,tF4,.4),coul:GRIS}); croixBU(c,PN[0],PN[1],44,zoom(T,tF4+.4,.4)); } else if(T>=tF6) bulleNbGS(c,PN[0],PN[1],6,{r:PN[2],z:zoom(T,tF6,.4),coul:GRIS}); }
      if(enR) mainBU(c,620,664,1.5,gr?(T>=tF8-.3?4:T>=tF4-.3?1:2):n,n&&!gr?.8:0,gr?GRIS:undefined); else if(T>=mq1('doigts')-.3) mainBU(c,620,664,1.5*Math.min(1,zoom(T,mq1('doigts')-.3,.4)),0);
      tab.maj(); return; }
    if(T>=s2){ rueBU(c,GB.y); busBU(c,GB.x,GB.y,GB.w,{T,lv:T>=t6b-.1&&T<tPrem2-.3?.95:0});
      /* le premier s'avance, s'arrête devant la porte ; il monte quand on dit « sept » */
      const a=.7*entreE(T,tPrem-.4,tPrem+1), u=T<tPrem2?a:a+.3*entreE(T,t7-1,t7+.2); voyageurBU(c,GX[1],GY,GS,1); monteBU(c,GX[0],GY,GS,0,...GP,u,T,T<t6b-.3&&T>=tPrem?.6:0);
      pluieBU(c,T); bulleNbGS(c,...(T>=tPrem2?[180,120]:GC.slice(0,2)),6,{r:T>=tPrem2?64:GC[2],z:T>=t6b&&T<tPrem2?zoom(T,t6b,.4):1,lueur:T>=t6b&&T<tPrem2-.3?1:0});
      if(T>=tPas&&T<t6b-.35){ bulleNbGS(c,880,124,6,{r:72,z:zoom(T,tPas,.4),coul:GRIS}); croixBU(c,880,124,46,zoom(T,tPas+.45,.4)); }
      if(T>=t7){ bulleNbGS(c,GC[0],GC[1],7,{r:88,z:zoom(T,t7,.4),lueur:1}); mainBU(c,920,166,1.12,1,.8); }
      tab.maj(); return; }
    if(T>=s1){ const n=nbDitGS(T,D1); rueBU(c,GB.y); busBU(c,GB.x,GB.y,GB.w,{T,lv:T>=tBuee-.2&&T<tBuee+2?.95:0});
      for(let i=0;i<2;i++){ const t=D1[i]-1.5; monteBU(c,GX[i],GY,GS,i,...GP,entreE(T,t,t+1.45),T); }
      pluieBU(c,T); if(T>=t6) voleBU(c,T,tTete-.8,6,GC,GT,{z:zoom(T,T>=t6t?t6t:t6,.4),lueur:T<t6+1.2?1:0}); if(n) bulleNbGS(c,...GC.slice(0,2),6+n,{r:88,z:zoom(T,T>=tH?tH:D1[n-1],.4),lueur:n===2?1:0}); if(T>=tTete+.3) mainBU(c,920,166,1.12,n,n?.8:0);
      tab.maj(); return; }
    /* l'accroche : la rue, le bus, Manon au volant, la porte ouverte */
    rueBU(c,560); arretBU(c,70,690,.95); busBU(c,190,560,830,{T,lv:T>=tMeme-.1&&T<s1-.3?.95:0}); if(T>=tManon-.1&&T<tManon+2.4){ c.strokeStyle='#ffd43b'; c.lineWidth=12; const h=830*.42; c.beginPath(); c.roundRect(190+830*.8-8,560-h+h*.17-8,830*.165+16,h*.4+16,20); c.stroke(); } pluieBU(c,T);
    tab.maj(); }

  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:2,phrase:phraseCT(`🚌 …${NBSP}?`,[tComb1,tComb1+.6]),pause:phraseCT('💭',[tTq]),
      choix:[[mainsSvgGS(6),mq1('six')],[mainsSvgGS(8),mq1('huit')],[mainsSvgGS(7),mq1('sept')]],reponse:phraseCT(`🚌${NBSP}${NBSP}7`,[R1[2]])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:1,phrase:phraseCT(`🚌 …${NBSP}?`,[tComb2,tComb2+.6]),pause:phraseCT('💭',[mq2('tête')]),
      choix:[[mainsSvgGS(7),mq2('sept',2)],[mainsSvgGS(9),mq2('neuf')],[mainsSvgGS(8),mq2('huit')]],reponse:phraseCT(`🚌${NBSP}${NBSP}9`,[R2[1]])})];
  /* la miniature : six dans la tête, et deux voyageurs en ciré qui arrivent */
  const voyM=(x,k,p)=>`<g transform="translate(${x} 446)" stroke="#343a40" stroke-width="6"><path d="M-34 -70 V-8 M34 -70 V-8" stroke-width="30" stroke-linecap="round"/><path d="M-64 -232 L-104 -120 M64 -232 L104 -120" stroke="${k}" stroke-width="36" stroke-linecap="round"/><path d="M-62 -256 H62 L88 -60 H-88 Z" fill="${k}"/><path d="M0 -250 V-66" stroke="rgba(255,255,255,.7)"/><circle cy="-318" r="82" fill="${k}"/><circle cy="-308" r="58" fill="${p}"/><g stroke="none" fill="#212529"><circle cx="-21" cy="-314" r="8"/><circle cx="21" cy="-314" r="8"/></g><path d="M-22 -286 Q0 -264 22 -286" fill="none"/></g>`;
  miniPaysageGS(outils,tTete+.6,`6 dans ma tête,<br>et encore…<div style="margin-top:22px;line-height:0"><svg width="910" height="437" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#c3d0dd"/><path d="M0 440 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#868e96"/><g fill="#fff" stroke="#343a40" stroke-width="8"><path d="M120 330 C20 330 10 210 96 190 C70 90 190 40 250 96 C300 20 440 50 430 140 C520 160 510 310 400 316 C350 372 190 378 120 330 Z"/><circle cx="116" cy="388" r="23"/><circle cx="66" cy="424" r="13"/></g><text x="262" y="282" font-family="Segoe UI" font-weight="900" font-size="220" text-anchor="middle" fill="#1c7ed6">6</text>${voyM(622,'#ffd43b','#f1c27d')+voyM(860,'#e03131','#8d5524')}</svg></div>`);
  /* Pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ ; visible à gauche de la carte : x de -95 à 730 */
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Le bus sous la pluie',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,q1,r1,s4,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
