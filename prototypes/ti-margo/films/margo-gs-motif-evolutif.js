/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 56 : « Les ricochets » (notion « Les motifs », micro gs_motif_evolutif), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md. Voix : manim/voix/margo-gs-motif-evolutif-short.json.
   Tout le film en PLEIN ÉCRAN : un lac tout calme au matin, une grenouille sur son nénuphar, une libellule. Ti Margo SEUL, sur la rive.
   Accroche : il tient un galet plat (le galet touche sa main), le lance : ploc, ploc.
   Question : trois lancers l'un sous l'autre, chacun part d'un petit ponton ; chaque saut laisse une GROSSE goutte : 2, 3, 4 sauts (un escalier).
   La bulle au-dessus de la dernière goutte dit le nombre quand la voix le dit. La 4e rangée attend, avec son « ? ».
   Choix (mains + chiffre) : A quatre, B six, C cinq → C. Réponse : le galet part du 4e ponton et rebondit à chaque « ploc » (cinq gouttes), puis la bulle 5 ; Ti Margo lève les bras.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['motif-evolutif']=function(outils){
  const NBSP=' ', PI=Math.PI;
  /* les rangées des lancers (lues par les décors : déclarées avant le kit) */
  const RV=[270,445,620,795,970], YR=[200,355,510,660], RIVE=x=>1500+.148*x;
  const DUR={'00-accroche':9.515,'01-question':22.25,'01b-reponse':18.98,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tLac=m0('lac'), tLance=m0('lance'), tGalet0=m0('galet'), tPl1=m0('ploc'), tPl2=m0('ploc',2);
  const mq=m('01-question'), tGal=mq('galet'), tDeux=mq('deux'), tPuis1=mq('puis'), tPuis2=mq('puis',2), tUnQ=mq('un'), tComb=mq('combien'), noms=[mq('quatre',2),mq('six'),mq('cinq')];
  const mr=m('01b-reponse'), tC=mr('C'), tUnR=mr('un'), tQuatreR=mr('quatre'), tCinqR=mr('cinq'), tReg=mr('regarde'), PL=[1,2,3,4,5].map(k=>mr('ploc',k)), tQuatre2=mr('quatre',2), tSix=mr('six');
  const finTitre=tLac-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const zl=(T,t)=>{ if(T<t) return 0; const u=(T-t)/.3; return u>=1?1:douxE(u)*(1+.3*Math.sin(PI*u)); };
  const zB=(T,t)=>Math.min(1.08,zoom(T,t,.4));
  const finR=r+18.3, tBras=PL[4]+.2;
  /* les sauts de chaque rangée : les instants où le galet touche l'eau */
  const TOUCH=[[tGal+.2,tDeux+.03],[tPuis1-.1,tPuis1+.22,tPuis1+.54],[tPuis2-.15,tPuis2+.15,tPuis2+.45,tPuis2+.75],PL];
  const DEPART=TOUCH.map(L=>L[0]-.45), APPARAIT=[DEPART[0]-.45,DEPART[1]-.45,DEPART[2]-.4,tComb-.25], BULLE=[0,1,2].map(i=>TOUCH[i][i+1]+.08);

  /* ---------- les dessins ---------- */
  /* le galet plat, gris */
  function galetRC(c,x,y,s=1,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,30,15,0,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-9,-5,11,4,-.15,0,2*PI); c.fill(); c.fillStyle='rgba(73,80,87,.35)'; c.beginPath(); c.ellipse(8,4,9,4,.2,0,2*PI); c.fill(); c.restore(); }
  /* une grosse goutte, pointe en haut, posée sur l'eau ; ses ronds dessous */
  function goutteRC(c,x,y,{z=1,l=0,s=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(s,s);
    c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,40,10,0,0,2*PI); c.stroke();
    c.scale(z,z); if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.moveTo(0,-74); c.bezierCurveTo(10,-56,26,-36,26,-22); c.arc(0,-22,26,0,PI); c.bezierCurveTo(-26,-36,-10,-56,0,-74); c.closePath(); c.stroke(); c.restore(); }
    const g=c.createLinearGradient(-20,-70,20,0); g.addColorStop(0,'#e7f5ff'); g.addColorStop(.5,'#74c0fc'); g.addColorStop(1,'#1c7ed6');
    c.fillStyle=g; c.strokeStyle='#0b4a8f'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-70); c.bezierCurveTo(9,-53,23,-35,23,-22); c.arc(0,-22,23,0,PI); c.bezierCurveTo(-23,-35,-9,-53,0,-70); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(-8,-24,5,9,.2,0,2*PI); c.fill(); c.restore(); }
  /* l'éclaboussure de l'accroche : des ronds qui s'agrandissent, une goutte qui saute */
  function plocRC(c,x,y,s,T,t){ if(T<t||T>t+1.8) return; for(let k=0;k<3;k++){ const u=(T-t-k*.15)/1.4; if(u<=0||u>=1) continue; c.save(); c.globalAlpha=(1-u)*.9; c.strokeStyle='#fff'; c.lineWidth=5*s; c.beginPath(); c.ellipse(x,y,(22+80*u)*s,(6+20*u)*s,0,0,2*PI); c.stroke(); c.restore(); }
    const u=(T-t)/.7; if(u<1){ const h=Math.sin(PI*u)*70*s; goutteRC(c,x,y-h,{s:s*.8,z:1}); c.fillStyle='rgba(231,245,255,.9)'; for(const d of [-1,1]) for(const e of [.6,1]){ c.beginPath(); c.arc(x+d*e*46*s*u,y-Math.sin(PI*u)*40*e*s,6*s,0,2*PI); c.fill(); } } }
  /* le petit ponton d'où part chaque lancer */
  function pontonRC(c,y,z){ if(z<=0) return; c.save(); c.globalAlpha*=Math.min(1,z); c.fillStyle='#5c3b1e'; for(const x of [44,128]){ c.beginPath(); c.rect(x-6,y+10,12,40); c.fill(); } c.fillStyle='rgba(255,255,255,.5)'; for(const x of [44,128]){ c.beginPath(); c.ellipse(x,y+48,16,4,0,0,2*PI); c.fill(); }
    c.fillStyle='#b5835a'; c.strokeStyle='#5c3b1e'; c.lineWidth=4; c.beginPath(); c.roundRect(22,y-4,130,22,6); c.fill(); c.stroke(); c.strokeStyle='rgba(92,59,30,.5)'; c.lineWidth=2; for(const x of [64,108]){ c.beginPath(); c.moveTo(x,y-4); c.lineTo(x,y+18); c.stroke(); } c.restore(); }
  /* une grenouille sur son nénuphar */
  function grenouilleRC(c,x,y,T,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#51a33a'; c.strokeStyle='#2b6a1f'; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.arc(0,0,95,.25,2*PI-.25); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(43,106,31,.5)'; c.lineWidth=3; for(let k=0;k<6;k++){ const a=.6+k*.9; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*80,Math.sin(a)*80*.35); c.stroke(); }
    c.restore(); c.save(); c.translate(x-6*s,y-18*s); c.scale(s,s); c.fillStyle='#8ce99a'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,46,32,0,0,2*PI); c.fill(); c.stroke();
    for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*36,18,20,10,d*.3,0,2*PI); c.fill(); c.stroke(); }
    const cl=((T*.31)%1)>.93?.15:1; for(const d of [-1,1]){ c.fillStyle='#8ce99a'; c.beginPath(); c.arc(d*20,-30,16,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(d*20,-31,10,10*cl,0,0,2*PI); c.fill(); if(cl>.5){ c.fillStyle='#212529'; c.beginPath(); c.arc(d*20+2,-30,5,0,2*PI); c.fill(); } }
    c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-6,18,.25,PI-.25); c.stroke(); c.fillStyle='rgba(255,120,120,.4)'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*28,-4,6,0,2*PI); c.fill(); } c.restore(); }
  /* une libellule qui vole */
  function libelluleRC(c,x,y,T,s=1){ c.save(); c.translate(x,y); c.scale(s,s); const b=Math.sin(T*40)*.35; c.fillStyle='rgba(208,235,255,.75)'; c.strokeStyle='rgba(28,126,214,.6)'; c.lineWidth=2;
    for(const [d,v] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.save(); c.rotate(d*(.5+b*v)); c.beginPath(); c.ellipse(v*0,-34,10,34,0,0,2*PI); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d78'; c.lineWidth=3; c.beginPath(); c.roundRect(-6,-10,12,70,6); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-14,11,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#fff'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*5,-18,3,0,2*PI); c.fill(); } c.restore(); }
  const ecrireRC=(c,n,x,y,taille)=>{ c.save(); c.fillStyle='#17452a'; c.font=`900 ${Math.round(taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,y+taille*.04); c.restore(); };

  /* ---------- le lac : ciel, forêt au loin, l'eau, la rive en bas à gauche ---------- */
  function eauRC(c,y0){ const g=c.createLinearGradient(0,y0,0,1920); g.addColorStop(0,'#a5d8ff'); g.addColorStop(.35,'#74c0fc'); g.addColorStop(1,'#3d8fd6'); c.fillStyle=g; c.fillRect(0,y0,1080,1920-y0);
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<34;k++){ const x=(k*263)%1000+20, y=y0+40+(k*131)%(1800-y0); c.beginPath(); c.moveTo(x,y); c.lineTo(x+40+(k%3)*20,y); c.stroke(); } }
  function riveRC(c){ c.fillStyle='#e9d6a3'; c.beginPath(); c.moveTo(0,RIVE(0)); for(let x=0;x<=1080;x+=30) c.lineTo(x,RIVE(x)+8*Math.sin(x/60)); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=6; c.beginPath(); for(let x=0;x<=1080;x+=30) x?c.lineTo(x,RIVE(x)+8*Math.sin(x/60)):c.moveTo(0,RIVE(0)); c.stroke();
    c.fillStyle='#8cc265'; c.beginPath(); c.moveTo(0,1800); c.quadraticCurveTo(540,1760,1080,1830); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; for(const [x,y,w] of [[90,1640,22],[520,1690,18],[700,1720,26],[980,1700,20]]){ c.beginPath(); c.ellipse(x,y,w,w*.5,0,0,2*PI); c.fill(); c.stroke(); } }
  function roseauxRC(c,x,y){ c.save(); c.lineCap='round'; for(let k=0;k<6;k++){ const dx=k*14-35, h=120+(k%3)*36; c.strokeStyle='#5c940d'; c.lineWidth=6; c.beginPath(); c.moveTo(x+dx,y); c.quadraticCurveTo(x+dx+8,y-h/2,x+dx+(k%2?14:-8),y-h); c.stroke(); if(k%2){ c.fillStyle='#7a4a28'; c.beginPath(); c.ellipse(x+dx+12,y-h+22,8,22,.1,0,2*PI); c.fill(); } } c.restore(); }
  function foretRC(c,y){ c.fillStyle='#74b06a'; c.beginPath(); c.moveTo(0,y); for(let x=0;x<=1080;x+=36){ c.lineTo(x+18,y-44-(x%108?0:24)); c.lineTo(x+36,y); } c.lineTo(1080,y+16); c.lineTo(0,y+16); c.closePath(); c.fill(); c.fillStyle='#4f8f47'; c.beginPath(); c.moveTo(0,y+10); for(let x=-20;x<=1080;x+=54){ c.lineTo(x+27,y-30); c.lineTo(x+54,y+10); } c.lineTo(1080,y+20); c.lineTo(0,y+20); c.closePath(); c.fill(); }
  const HL=720;
  const LAC=decorGF(c=>{ const g=c.createLinearGradient(0,0,0,HL); g.addColorStop(0,'#9fd3ff'); g.addColorStop(1,'#fff4dc'); c.fillStyle=g; c.fillRect(0,0,1080,HL);
    c.save(); c.shadowColor='#fff3bf'; c.shadowBlur=60; c.fillStyle='#ffe066'; c.beginPath(); c.arc(860,250,70,0,2*PI); c.fill(); c.restore();
    c.fillStyle='#fff'; for(const [x,y,s] of [[180,180,1],[560,120,.8]]){ for(const [u,v,rr] of [[0,0,40],[40,-14,48],[86,0,38]]){ c.beginPath(); c.arc(x+u*s,y+v*s,rr*s,0,2*PI); c.fill(); } }
    c.fillStyle='#a9c79a'; c.beginPath(); c.moveTo(0,HL-40); c.quadraticCurveTo(300,HL-170,620,HL-60); c.quadraticCurveTo(860,HL-150,1080,HL-50); c.lineTo(1080,HL); c.lineTo(0,HL); c.closePath(); c.fill(); foretRC(c,HL);
    eauRC(c,HL+16); riveRC(c); roseauxRC(c,60,RIVE(60)+10); roseauxRC(c,1030,RIVE(1030)-30); },true);
  const LACQ=decorGF(c=>{ eauRC(c,0); c.fillStyle='rgba(255,255,255,.18)'; for(const y of YR) c.fillRect(0,y+6,1080,3); riveRC(c); roseauxRC(c,1035,RIVE(1035)-30); },true);

  /* ---------- l'accroche (et la fin) : Ti Margo lance son galet ---------- */
  const GRAND={x:270,sol:1735,ech:200,ry:.35}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const H1=[470,1240], H0=[400,1322], H2=[545,1292];
  const tTient=tLance-.45, tPrend=tLance, tArme=tPl1-1.55, tSwing=tPl1-1.1, tLache=tPl1-.85, tRend=tPl1+.2;
  const V1=[[H2[0],H2[1],tLache],[690,1415,tPl1],[850,1272,tPl2],[968,1178,tPl2+.55]], HV=[0,46,74,26];
  /* la main de Ti Margo, au pixel près, à l'instant T (null = sa pose ordinaire) */
  function mainA(T){ if(T<tTient||T>tRend+.6) return null; if(T<tSwing){ const u=passe(T,tArme,tSwing); return [mel(H1[0],H0[0],u),mel(H1[1],H0[1],u)]; } const u=passe(T,tSwing,tLache); return [mel(H0[0],H2[0],u),mel(H0[1],H2[1],u)]; }
  /* le galet en vol : [x, y, échelle] ou null */
  function vol(T){ if(T<tLache||T>=V1[3][2]) return null; let k=0; while(T>=V1[k+1][2]) k++; const [xa,ya,ta]=V1[k], [xb,yb,tb]=V1[k+1], u=entreE(T,ta,tb), y=mel(ya,yb,u)-HV[k+1]*Math.sin(PI*u); return [mel(xa,xb,u),y,mel(1,.62,entreE(y,1420,1150))]; }
  function lac(c,T){ LAC(c); grenouilleRC(c,880,1500,T,.9); libelluleRC(c,mel(1180,-120,((T*.06)%1)),460+40*Math.sin(T*1.3),T,.9);
    for(const [x,y,t] of V1.slice(1,3)) plocRC(c,x,y,mel(1,.62,entreE(y,1420,1150)),T,t); if(T>=V1[3][2]&&T<V1[3][2]+1.6) plocRC(c,V1[3][0],V1[3][1],.55,T,V1[3][2]);
    const p=vol(T); if(p) galetRC(c,p[0],p[1],p[2],.2*Math.sin(T*20)); }

  /* ---------- la question et la réponse : les lancers l'un sous l'autre ---------- */
  /* la rangée i : le ponton, le galet qui vole d'un saut à l'autre, ses traces en pointillés, une goutte par saut */
  function rangee(c,T,i,{lum=()=>0,bulle=true,lb=0}={}){ const y=YR[i], L=TOUCH[i], n=L.length, d=DEPART[i]; pontonRC(c,y,zl(T,APPARAIT[i]));
    const pts=[[110,y-16],...RV.slice(0,n).map(x=>[x,y])], H=[72,...Array(n).fill(58)], tt=[d,...L];
    /* les traces */ c.save(); c.fillStyle='rgba(255,255,255,.85)'; for(let k=0;k<n;k++){ if(T<tt[k]) break; const [xa,ya]=pts[k], [xb,yb]=pts[k+1], uM=Math.min(1,entreE(T,tt[k],tt[k+1])), N=Math.ceil(Math.hypot(xb-xa,yb-ya)/24);
      for(let j=1;j<N;j++){ const u=j/N; if(u>uM) break; c.beginPath(); c.arc(mel(xa,xb,u),mel(ya,yb,u)-H[k]*Math.sin(PI*u),4.5,0,2*PI); c.fill(); } } c.restore();
    for(let k=0;k<n;k++) goutteRC(c,RV[k],y,{z:zl(T,L[k]),l:lum(k)});
    if(T>=APPARAIT[i]&&T<tt[n]){ let k=0; while(k<n&&T>=tt[k+1]) k++; const [xa,ya]=pts[k], [xb,yb]=pts[k+1], u=T<d?0:entreE(T,tt[k],tt[k+1]); galetRC(c,mel(xa,xb,u),mel(ya,yb,u)-H[k]*Math.sin(PI*u),.8*zl(T,APPARAIT[i]),T<d?0:.25*Math.sin(T*22)); }
    if(bulle&&i<3) bulleNbGS(c,RV[n-1],y-118,n,{r:40,z:zB(T,BULLE[i]),lueur:lb}); }
  /* les choix : trois cartes au-dessus de la grande carte */
  const XC=[190,540,890], YC0=800, WC=300, HC=150, NC=[4,6,5];
  const choixRC=i=>(c,cx,cy,sc)=>{ const n=NC[i]; if(n<=5){ mainLeveeE(c,cx-50*sc,cy+31*sc,.75*sc,n,'#4dabf7'); ecrireRC(c,n,cx+72*sc,cy,104*sc); }
    else { mainLeveeE(c,cx-88*sc,cy+31*sc,.75*sc,5,'#4dabf7'); mainLeveeE(c,cx-24*sc,cy+31*sc,.75*sc,1,'#4dabf7',{droite:false}); ecrireRC(c,n,cx+80*sc,cy,104*sc); } };
  function carteRC(c,i,T,{z=1,l=0,pale=0,dx=0,contenu=null}={}){ if(z<=0) return; const x=XC[i]-WC/2+dx, y=YC0, cx=x+WC/2, cy=y+HC/2; c.save(); c.translate(cx,y+HC); c.scale(Math.min(1.08,z),Math.min(1.08,z)); c.translate(-cx,-y-HC);
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x-12,y-12,WC+24,HC+24,28); c.fill(); c.restore(); }
    c.fillStyle='rgba(0,40,90,.25)'; c.beginPath(); c.roundRect(x+6,y+8,WC,HC,22); c.fill(); c.fillStyle='#fff6e4'; c.strokeStyle='#8a5530'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,WC,HC,22); c.fill(); c.stroke();
    if(contenu) contenu(c,cx,cy);
    if(pale>.02){ c.fillStyle=`rgba(90,100,140,${.5*Math.min(1,pale)})`; c.beginPath(); c.roundRect(x,y,WC,HC,22); c.fill(); } c.restore(); }
  const disques=XC.map(x=>({type:'disque',x,y:YC0+8,t:0})), DIRS={dirs:[-PI/2,-PI/2,-PI/2]};
  function placeRC(c,T,a){ if(a<=.02) return; const x=RV[0], y=YR[3]-30; c.save(); c.globalAlpha*=a; c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.arc(x,y,44,0,2*PI); c.fill(); c.strokeStyle='#fff'; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.arc(x,y,44,0,2*PI); c.stroke(); c.restore(); if(a>.5) demandeCT(c,x,y,28,zoom(T,tComb,.4)); }
  function questionRC(c,T){ LACQ(c); for(let i=0;i<3;i++) rangee(c,T,i,{lum:k=>i>0&&k===i+1?lumGF(T,tUnQ-.1,tComb-.3,.3):0});
    if(T>=APPARAIT[3]){ pontonRC(c,YR[3],zl(T,APPARAIT[3])); galetRC(c,110,YR[3]-16,.8*zl(T,APPARAIT[3])); } placeRC(c,T,passe(T,tComb-.3,tComb));
    const tl=K.Qs[0][2]; XC.forEach((_,i)=>carteRC(c,i,T,{z:zl(T,tl[i]),l:lumGF(T,noms[i],noms[i]+1.1)*.7,contenu:T>=noms[i]?(c2,cx,cy)=>{ const z=zl(T,noms[i]); c2.save(); c2.translate(cx,cy); c2.scale(z,z); c2.translate(-cx,-cy); choixRC(i)(c2,cx,cy,1); c2.restore(); }:null}));
    K.pastilles(c,T,0,disques,DIRS); }
  function reponseRC(c,T){ LACQ(c); const lp=lumGF(T,tUnR-.1,tQuatreR-.3,.3), l4=Math.max(lumGF(T,tQuatreR-.1,tQuatreR+1.5),lumGF(T,tQuatre2-.1,tQuatre2+1.4));
    for(let i=0;i<3;i++) rangee(c,T,i,{lum:k=>i===2?Math.max(l4,k===3?lp:0):i===1&&k===2?lp:0,lb:i===2?l4:0});
    rangee(c,T,3,{bulle:false,lum:k=>lumGF(T,PL[k],PL[k]+.9)}); placeRC(c,T,1-passe(T,tCinqR-.5,tCinqR-.2));
    if(T>=PL[4]+.1) bulleNbGS(c,RV[4],YR[3]-118,5,{r:40,z:zB(T,PL[4]+.1),lueur:lumGF(T,PL[4]+.1,PL[4]+1.6)});
    carteRC(c,0,T,{dx:secoue(T,tQuatre2),pale:lumGF(T,tQuatre2-.1,tQuatre2+1.2),contenu:(c2,cx,cy)=>choixRC(0)(c2,cx,cy,1)}); carteRC(c,1,T,{dx:secoue(T,tSix),pale:lumGF(T,tSix-.1,tSix+1.2),contenu:(c2,cx,cy)=>choixRC(1)(c2,cx,cy,1)}); carteRC(c,2,T,{l:lumGF(T,tC,1e9,.3),contenu:(c2,cx,cy)=>choixRC(2)(c2,cx,cy,1)});
    K.pastilles(c,T,0,disques,DIRS); }

  /* ---------- le galet dans la main : une toile DEVANT Ti Margo ---------- */
  const toileAV=document.createElement('canvas'); toileAV.width=LARGEUR; toileAV.height=HAUTEUR; toileAV.style.cssText='position:fixed;left:0;top:0;z-index:2;'; document.body.append(toileAV); const av=toileAV.getContext('2d');
  const plein=T=>T<q||T>=finR?GRAND:PETIT;
  function dessiner(T){ const c=K.fond; av.clearRect(0,0,LARGEUR,HAUTEUR); toileAV.style.display=window.MINI?'none':'block';
    if(T<q||T>=finR){ lac(c,T); const h=mainA(T); if(h&&T>=tPrend&&T<tLache) galetRC(av,h[0]+8,h[1]-6,1.05,-.25); return; }
    if(T>=r) reponseRC(c,T); else questionRC(c,T); }

  /* la carte : les mêmes mains */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); d.fillStyle='#fff6e4'; d.strokeStyle='#8a5530'; d.lineWidth=5; d.beginPath(); d.roundRect(14,6,302,174,20); d.fill(); d.stroke(); dessin(d,165,93,1.08);
    css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=[0,1,2].map(i=>puce('rcA'+i,choixRC(i)));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : les trois lancers (2, 3, 4 gouttes) et la 4e rangée « ? » ; rien ne donne la réponse */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#4d9fe0'); c.fillStyle=g; c.fillRect(0,0,1000,560);
    const ys=[120,245,370,495], xs=[290,440,590,740];
    ys.forEach((y,i)=>{ c.save(); c.translate(0,0); c.fillStyle='#b5835a'; c.strokeStyle='#5c3b1e'; c.lineWidth=4; c.beginPath(); c.roundRect(60,y-4,120,20,6); c.fill(); c.stroke(); c.restore();
      if(i<3){ const pts=[[150,y-14],...xs.slice(0,i+2).map(x=>[x,y])]; c.fillStyle='rgba(255,255,255,.9)'; for(let k=0;k<pts.length-1;k++){ const [xa,ya]=pts[k],[xb,yb]=pts[k+1]; for(let j=1;j<8;j++){ const u=j/8; c.beginPath(); c.arc(mel(xa,xb,u),mel(ya,yb,u)-48*Math.sin(PI*u),4,0,2*PI); c.fill(); } }
        xs.slice(0,i+2).forEach(x=>goutteRC(c,x,y,{s:.8})); }
      else { galetRC(c,140,y-14,.8); c.save(); c.fillStyle='rgba(255,255,255,.3)'; c.strokeStyle='#fff'; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.arc(xs[0],y-24,38,0,2*PI); c.fill(); c.stroke(); c.restore(); demandeCT(c,xs[0],y-24,25,1); } }); }
  miniShortGS(outils,q-.3,`Et après${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const brasLeves=(P,T)=>{ const b=Math.sin(T*7); P.gesteD='ouverte'; P.md.set(.92,3.0+.08*b,.3); P.cd.set(.9,2.15,.1); P.mg.set(-.92,3.0-.08*b,.3); P.cg.set(-.9,2.15,.1); P.jaw=.62; P.paupiere=-1.15; };
  return { clips,FIN,titre:'Les ricochets',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=f) return false;
        if(T<q){ const h=mainA(T); if(!h) return false; g.ouvre(); const a=P.md.clone(), ac=P.cd.clone(); mainVersGF(P,h[0],h[1],GRAND,'poing'); const u=T<tPrend?passe(T,tTient,tPrend):T>tRend?1-passe(T,tRend,tRend+.6):1; P.md.copy(a.lerp(P.md,u)); P.cd.copy(ac.lerp(P.cd,u)); return true; }
        if(T>=tBras&&T<tBras+1.8){ brasLeves(P,T); return true; } if(T>=finR){ g.ouvre(); return true; } return false; }}) };
};
