/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 17 : « Les roues du mécanicien » (notion « Composer les nombres »,
   micro gs_compo_doubles), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-doubles-paysage.json.
   Karim est mécanicien : vus d'en haut, les véhicules ont le même nombre de roues de chaque côté : un double.
   Q1 : quatre roues et quatre roues ? A 4, B 8, C 6 → B. Q2 : dix roues, autant de chaque côté ? A 5, B 10, C 4 → A.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 470).
   ============================================================ */
FILMS['doubles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.075,'01-deux-deux':14.505,'02-trois-trois':11.98,'03-mains':7.455,'04-question':20.01,'04b-reponse':23.005,'05-question':19.535,'05b-reponse':18.11,'06-appris':17.085,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-deux-deux':1.2,'02-trois-trois':1.2,'03-mains':1.4,'04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tKarim=m0('Karim'), tVoit=m0('voitures'), tRoues=m0('roues');
  const m1=m('01-deux-deux'), tG1=m1('Deux'), tD1=m1('deux',2), tMeme=m1('même'), tDD=m1('deux',3), t4=m1('quatre'), tFois=m1('deux',5), tDbl=m1('double');
  const m2=m('02-trois-trois'), tG2=m2('trois'), tD2=m2('trois',2), tTT=m2('trois',3), t6=m2('six'), tMontre=m2('montre'), tM1=m2('trois',5), tM2=m2('trois',6);
  const m3=m('03-mains'), tMains=m3('mains'), tI=m3('Cinq'), tL=m3('cinq',2), tCC=m3('cinq',3), t10=m3('dix');
  const mq1=m('04-question'), tGQ=mq1('quatre'), tDQ=mq1('quatre',2), tComb1=mq1('Combien');
  const mr1=m('04b-reponse'), R1=[mr1('Quatre'),mr1('cinq'),mr1('six'),mr1('sept'),mr1('huit')], tQQ=mr1('Quatre',2), tQ2=mr1('quatre',3), tH=mr1('huit',2), tSeul=mr1('Quatre',4), tSix=mr1('six',2), tTr=mr1('trois');
  const mq2=m('05-question'), tDix=mq2('dix'), tRem=mq2('remorque'), tComb2=mq2('Combien');
  const mr2=m('05b-reponse'), tUne=mr2('Une'), tUn2=mr2('une',2), tJus=mr2("jusqu'à"), tC1=mr2('Cinq'), tC2=mr2('cinq',2), tC3=mr2('cinq',3), tD10=mr2('dix'), tComme=mr2('mains'), tTout=mr2('Dix',2), tAv=mr2('quatre'), tAv8=mr2('huit');
  const mA=m('06-appris'), tUnD=mA('double'), A=[['Deux',2,'quatre',1],['Trois',1,'six',1],['Quatre',2,'huit',1],['Cinq',1,'dix',1]].map(([a,k,b,j])=>[mA(a,k),mA(b,j)]), tCompt=mA('Dis-les');
  const finTitre=m0("Aujourd'hui")-.3;

  /* ---------- dessins locaux (suffixe MC) ---------- */
  /* le sol du garage vu d'en haut (dalles) ; quai = deux bandes jaunes de place */
  function solMC(c,x0=null,x1=null){ c.fillStyle='#dbe4ee'; c.fillRect(-200,-200,1456,1120); c.strokeStyle='#c5d0dd'; c.lineWidth=3; for(let x=-176;x<1256;x+=176){ c.beginPath(); c.moveTo(x,-200); c.lineTo(x,920); c.stroke(); } for(let y=-176;y<920;y+=176){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
    if(x0!==null){ c.fillStyle='#fff'; c.fillRect(x0-5,-200,10,1120); c.fillRect(x1-5,-200,10,1120); } }
  /* une roue vue d'en haut : la bande de roulement */
  function pneuMC(c,x,y,w,h,l=0,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.roundRect(-w/2-13,-h/2-13,w+26,h+26,18); c.fill(); }
    c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,9); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=3; for(let y0=-h/2+10;y0<h/2-4;y0+=12){ c.beginPath(); c.moveTo(-w/2+6,y0+4); c.lineTo(0,y0-2); c.lineTo(w/2-6,y0+4); c.stroke(); } c.restore(); }
  /* les hauteurs des roues, de 0 (avant) à 1 (arrière) */
  const PLACES={2:[.2,.8],3:[.15,.62,.85],4:[.13,.42,.65,.88],5:[.1,.3,.5,.7,.9]};
  const placeMC=(v,cote,i)=>[v.x+cote*(v.w/2+v.pw*.32),v.y+v.h*PLACES[v.n][i]];
  /* un véhicule vu d'en haut, l'avant en haut ; v = {x, y, w, h, n, pw, ph, type, coul} ; lg, ld(i) = la lueur ; roues = false : sans roues */
  function vehiculeMC(c,v,{lg=0,ld=0,roues=true}={}){ const {x,y,w,h,type,coul}=v, f=(l,i)=>typeof l==='function'?l(i):l;
    if(roues) for(const [s,l] of [[-1,lg],[1,ld]]) for(let i=0;i<v.n;i++) pneuMC(c,...placeMC(v,s,i),v.pw,v.ph,f(l,i));
    c.fillStyle='#495057'; for(const p of PLACES[v.n]) c.fillRect(x-w/2-v.pw*.1,y+h*p-5,w+v.pw*.2,10);
    c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5;
    if(type==='voiture'){ c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2,y,w,h,[w*.32,w*.32,w*.22,w*.22]); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.lineWidth=3;
      c.beginPath(); c.moveTo(x-w*.38,y+h*.34); c.quadraticCurveTo(x,y+h*.25,x+w*.38,y+h*.34); c.lineTo(x+w*.3,y+h*.43); c.lineTo(x-w*.3,y+h*.43); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x-w*.3,y+h*.74); c.lineTo(x+w*.3,y+h*.74); c.lineTo(x+w*.36,y+h*.83); c.lineTo(x-w*.36,y+h*.83); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.roundRect(x-w*.3,y+h*.45,w*.6,h*.27,10); c.fill(); c.fillStyle='#ffe066'; for(const s of [-1,1]){ c.beginPath(); c.ellipse(x+s*w*.3,y+h*.045,w*.1,h*.022,s*.35,0,7); c.fill(); c.stroke(); } }
    else if(type==='camion'){ const hc=h*.23; c.fillStyle='#495057'; c.fillRect(x-w*.14,y+hc-4,w*.28,30); c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2+6,y,w-12,hc,[w*.18,w*.18,8,8]); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w*.36,y+hc*.2,w*.72,hc*.28,8); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const s of [-1,1]){ c.beginPath(); c.ellipse(x+s*w*.33,y+hc*.07,w*.08,h*.012,0,0,7); c.fill(); }
      c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-w/2,y+hc+18,w,h-hc-18,8); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=4; for(let k=1;k<6;k++){ const yy=y+hc+18+(h-hc-18)*k/6; c.beginPath(); c.moveTo(x-w/2+10,yy); c.lineTo(x+w/2-10,yy); c.stroke(); } }
    else { c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.moveTo(x-w*.3,y+6); c.lineTo(x,y-46); c.lineTo(x+w*.3,y+6); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(x,y-50,13,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.fillStyle='#c08552'; c.beginPath(); c.roundRect(x-w/2,y,w,h,8); c.fill(); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let k=1;k<10;k++){ c.beginPath(); c.moveTo(x-w/2+6,y+h*k/10); c.lineTo(x+w/2-6,y+h*k/10); c.stroke(); } } }
  /* Karim : combinaison bleue, casquette, une clé à la main */
  function karimMC(c,x,yBas,s,bras=.6){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#1c5fb0'; c.fillRect(-32,-124,28,124); c.fillRect(4,-124,28,124); c.restore();
    c.save(); c.translate(x,yBas); c.scale(s,s); const X=62+30*bras, Y=-190-70*bras; c.save(); c.translate(X,Y); c.rotate(.35); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-8,-104,16,124,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-116,24,-.95,Math.PI+.95); c.lineTo(-9,-112); c.lineTo(9,-112); c.closePath(); c.fill(); c.stroke(); c.restore(); c.restore();
    personneGS(c,x,yBas,s,{haut:'#1c7ed6',tablier:false,peau:'#a9713a',cheveux:'#1864ab',bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#1c7ed6'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*2,-165); c.lineTo(g*57,-165); c.lineTo(g*57,-110); c.lineTo(g*44,-8); c.lineTo(g*5,-8); c.closePath(); c.fill(); c.stroke(); } c.fillStyle='#343a40'; c.fillRect(-50,-12,46,14); c.fillRect(4,-12,46,14);
    c.strokeStyle='#1c7ed6'; c.lineWidth=24; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*38,-278); c.lineTo(g*(40+X)/2,(-280+Y)/2); c.stroke(); } c.lineCap='butt';
    c.strokeStyle='#ffd43b'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-288); c.lineTo(0,-114); c.stroke(); c.fillStyle='#1864ab'; c.fillRect(-52,-172,104,14); c.beginPath(); c.roundRect(14,-250,26,26,4); c.fill();
    c.restore(); }
  /* la casquette se pose par-dessus le chapeau de personneGS : on redessine donc la tête entière */
  function teteMC(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#a9713a'; c.beginPath(); c.arc(0,-335,44,0,7); c.fill(); c.strokeStyle='#1b1208'; c.lineWidth=0; c.fillStyle='#1b1208'; c.beginPath(); c.arc(0,-346,46,Math.PI*.98,Math.PI*2.02); c.fill();
    c.fillStyle='#1864ab'; c.strokeStyle='#0b3d73'; c.lineWidth=3; c.beginPath(); c.arc(0,-360,55,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-63,-366,126,15,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-334,5,0,7); c.arc(15,-334,5,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-322,15,.25,Math.PI-.25); c.stroke(); c.restore(); }
  function garageMC(c){ c.fillStyle='#e7f0f8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#d3e1ee'; for(let y=-20;y<560;y+=70) c.fillRect(-200,y,1456,4); c.fillStyle='#adb5bd'; c.fillRect(-200,570,1456,400); c.fillStyle='#868e96'; c.fillRect(-200,570,1456,9);
    /* le panneau des outils */
    c.fillStyle='#a9713a'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(40,60,230,150,8); c.fill(); c.stroke(); c.strokeStyle='#dee2e6'; c.lineCap='round'; for(const [x,h] of [[80,90],[120,72],[160,56]]){ c.lineWidth=11; c.beginPath(); c.moveTo(x,92); c.lineTo(x,92+h); c.stroke(); c.lineWidth=6; c.beginPath(); c.arc(x,88,9,0,7); c.stroke(); } c.strokeStyle='#e03131'; c.lineWidth=14; c.beginPath(); c.moveTo(222,86); c.lineTo(222,126); c.stroke(); c.strokeStyle='#dee2e6'; c.lineWidth=7; c.beginPath(); c.moveTo(222,130); c.lineTo(222,180); c.stroke(); c.lineCap='butt'; }
  const mainMC=(c,x,y,s,n,l=0,droite=true,coul='#1c7ed6')=>mainLeveeE(c,x,y,s,n,coul,{lueur:l,droite});
  const GRIS='#868e96';
  /* le tas des dix roues neuves : 3, 3, 3 et 1 (jamais deux files de cinq : ce serait la réponse) */
  const TAS=[]; for(let l=0;l<3;l++) for(let k=0;k<3;k++) TAS.push([474+k*91,652-l*92]); TAS.push([565,376]);

  const VOIT={x:330,y:70,w:250,h:570,n:2,pw:70,ph:136,type:'voiture',coul:'#ff6b6b'};
  const CAM3={x:290,y:56,w:204,h:610,n:3,pw:66,ph:118,type:'camion',coul:'#51cf66'};
  const CAM4={x:318,y:46,w:236,h:654,n:4,pw:88,ph:114,type:'camion',coul:'#ff922b'};
  const REM={x:230,y:104,w:160,h:596,n:5,pw:76,ph:96,type:'remorque'};
  const VMINI={x:64,y:296,w:150,h:350,n:2,pw:44,ph:82,type:'voiture',coul:'#ff6b6b'};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ solMC(c); const X=[64,384,696,1008], N=[2,3,4,5], ici=A.filter(a=>T>=a[0]-.2).length-1;
      if(T<tCompt-.2){ /* un double à la fois, en grand */ const k=Math.max(0,ici), l=ici<0?(T>=tUnD+.6?.9:0):.9;
        if(k===0) vehiculeMC(c,VOIT,{lg:l,ld:l}); else { const z=Math.min(1.04,zoom(T,A[k][0]-.2,.4)); mainMC(c,218,606,2.7*z,N[k],.8); mainMC(c,548,606,2.7*z,N[k],.8,false); }
        if(T>=A[k][1]) bulleNbGS(c,918,320,2*N[k],{r:140,z:Math.min(1.1,zoom(T,A[k][1],.4)),lueur:1}); }
      else { /* la comptine entière */ const p=.35+.35*Math.sin((T-tCompt)*5); vehiculeMC(c,VMINI,{lg:p,ld:p});
        for(let k=1;k<4;k++){ mainMC(c,X[k]-62,590,1.28,N[k],p); mainMC(c,X[k]+62,590,1.28,N[k],p,false); }
        for(let k=0;k<4;k++) bulleNbGS(c,X[k],150,2*N[k],{r:100,lueur:p}); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2; solMC(c); const l1=enR?(T>=tC1&&T<tC2||T>=tC3&&T<tAv?.95:0):0, l2=enR?(T>=tC2&&T<tAv?.95:0):0;
      if(enR||T>=tRem-.9) vehiculeMC(c,REM,{roues:false});
      /* les dix roues : posées une ici, une là */
      for(let i=0;i<10;i++){ const t=i===0?tUne+.1:i===1?tUn2+.1:tJus-.1+(i-2)*.2, u=enR?douxE(entreE(T,t,t+.75)):0, j=9-i, [x0,y0]=TAS[j], s=i%2?1:-1, [x1,y1]=placeMC(REM,s,Math.floor(i/2));
        if(u>=1) pneuMC(c,x1,y1,REM.pw,REM.ph,s<0?l1:l2); else if(enR||T>=tDix-.3){ const x=x0+(x1-x0)*u, y=y0+(y1-y0)*u-120*Math.sin(Math.PI*u); c.save(); c.translate(x,y); c.scale(1-.25*u,1); roueE(c,0,0,43,{z:enR?1:zoom(T,tDix-.3+j*.04,.3)}); c.restore(); } }
      if(T>=tDix) bulleNbGS(c,565,122,10,{r:100,z:Math.min(1.06,zoom(T,enR&&T>=tD10?tD10:tDix,.4)),lueur:enR&&(T>=tD10&&T<tComme||T>=tTout&&T<tAv)?1:0,coul:'#2f9e44'});
      if(!enR&&T>=tComb2) demandeCT(c,-2,110,72,Math.min(1.06,zoom(T,tComb2,.4)));
      if(enR&&T>=tC1) bulleNbGS(c,-10,330,5,{r:64,z:Math.min(1.06,zoom(T,tC1,.4))}); if(enR&&T>=tC2) bulleNbGS(c,472,330,5,{r:64,z:Math.min(1.06,zoom(T,tC2,.4))});
      if(enR&&T>=tComme-.4){ const av=T>=tAv, n=av?4:5, g=av?GRIS:undefined; mainMC(c,500,656,1.4,n,av||T>=tTout?0:.8,true,g); mainMC(c,636,656,1.4,n,av||T>=tTout?0:.8,false,g); if(T>=tAv8) bulleNbGS(c,636,398,8,{r:58,z:zoom(T,tAv8,.4),coul:GRIS}); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, n=enR?nbDitGS(T,R1):0; solMC(c); let lg,ld;
      if(!enR){ lg=T>=tGQ-.1&&T<tDQ-.4||T>=tDQ-.4&&T<tComb1?.9:0; ld=T>=tDQ-.1&&T<tComb1?.9:0; }
      else if(T>=tSix-.3){ lg=0; ld=0; } else if(T>=tSeul-.1){ lg=.95; ld=0; } else if(T>=tQQ-.1){ lg=.95; ld=T>=tQ2-.1?.95:0; } else { lg=n===1?.95:n>1?.4:0; ld=i=>n>=i+2?(n===i+2?1:.45):0; }
      vehiculeMC(c,CAM4,{lg,ld}); if(!enR&&T>=tComb1) demandeCT(c,6,112,82,Math.min(1.06,zoom(T,tComb1,.4)));
      if(n){ const av=T>=tSeul-.1, six=T>=tSix-.1; if(!av) bulleNbGS(c,6,112,3+n,{r:82,z:Math.min(1.06,zoom(T,T>=tH?tH:R1[n-1],.4)),lueur:n===5?1:0}); else if(six) bulleNbGS(c,6,112,6,{r:82,z:Math.min(1.06,zoom(T,tSix,.4)),coul:GRIS}); else if(T>=tSeul) bulleNbGS(c,6,112,4,{r:82,z:Math.min(1.06,zoom(T,tSeul,.4)),coul:GRIS});
        const g=av?GRIS:undefined; mainMC(c,34,500,1.5,six?(T>=tTr-.3?3:4):4,!av&&(n===1||T>=tQQ-.1)?.8:0,true,g); mainMC(c,610,500,1.5,six?(T>=tTr-.3?3:4):av?0:n-1,!av&&n>1&&(T<tQQ-.1||T>=tQ2-.1)?.8:0,false,g); }
      tab.maj(); return; }
    if(T>=s3){ solMC(c); const zz=1, nM=T>=tMains-.3?5:0; { mainMC(c,300,604,2.2*zz,nM,T>=tI&&T<tL||T>=tCC-.4?.9:0); mainMC(c,756,604,2.2*zz,nM,T>=tL-.1?.9:0,false); }
      if(T>=tI) bulleNbGS(c,300,124,5,{r:70,z:zoom(T,tI,.4)}); if(T>=tL) bulleNbGS(c,756,124,5,{r:70,z:zoom(T,tL,.4)}); if(T>=t10) bulleNbGS(c,528,330,10,{r:104,z:zoom(T,t10,.4),lueur:1});
      tab.maj(); return; }
    if(T>=s2){ const dx=238*(1-douxE(entreE(T,t6-1.3,t6-.4))); solMC(c,60+dx,520+dx); const tous=T>=tTT-.1&&T<tMontre; vehiculeMC(c,{...CAM3,x:CAM3.x+dx},{lg:T>=tG2-.1&&T<tD2-.1||tous?.95:0,ld:T>=tD2-.1&&T<tTT-.1||tous?.95:0});
      if(T>=tG2) bulleNbGS(c,62+dx,330,3,{r:52,z:zoom(T,tG2,.4)}); if(T>=tD2) bulleNbGS(c,518+dx,330,3,{r:52,z:zoom(T,tD2,.4)});
      if(T>=t6) bulleNbGS(c,800,170,6,{r:96,z:zoom(T,t6,.4),lueur:T<tMontre?1:0}); if(T>=tMontre-.2){ const zz=Math.min(1,zoom(T,tMontre-.2,.4)); mainMC(c,700,620,1.9*zz,3*(T>=tM1-.2),T>=tM1-.1?.8:0); mainMC(c,900,620,1.9*zz,3*(T>=tM2-.2),T>=tM2-.1?.8:0,false); }
      tab.maj(); return; }
    if(T>=s1){ const dx=198*(1-douxE(entreE(T,t4-1.3,t4-.4))); solMC(c,90+dx,570+dx); const tous=T>=tMeme-.1&&T<tFois-.4, d=T>=tFois-.2; vehiculeMC(c,{...VOIT,x:VOIT.x+dx},{lg:T>=tG1-.1&&T<tD1-.4||tous||d?.95:0,ld:T>=tD1-.1&&T<tMeme||tous||d?.95:0});
      if(T>=tG1) bulleNbGS(c,92+dx,355,2,{r:58,z:zoom(T,d?tFois:T>=tDD?tDD:tG1,.4),lueur:d?.8:0}); if(T>=tD1) bulleNbGS(c,568+dx,355,2,{r:58,z:zoom(T,d?tFois:T>=tDD?tDD+.2:tD1,.4),lueur:d?.8:0});
      if(T>=t4) bulleNbGS(c,850,330,4,{r:112,z:zoom(T,T>=tDbl?tDbl:t4,.4),lueur:T<tFois-.4||T>=tDbl?1:0});
      tab.maj(); return; }
    /* l'accroche : le garage, la voiture sur le pont, les pneus en pile, Karim et sa clé */
    garageMC(c); c.fillStyle='#e8590c'; c.strokeStyle='#8a3408'; c.lineWidth=4; for(const x of [150,470]){ c.beginPath(); c.roundRect(x-16,430,32,190,4); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(70,418,480,26,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(110,612,400,20,6); c.fill(); c.stroke();
    voitureE(c,310,424,400,'#ff6b6b',{lueur:T>=tVoit-.1&&T<tVoit+1.2?.7:0});
    for(let k=0;k<3;k++){ c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=4; c.beginPath(); c.roundRect(920+(k%2)*6,600-k*54,160,52,22); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=4; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(944+i*22+(k%2)*6,612-k*54); c.lineTo(950+i*22+(k%2)*6,640-k*54); c.stroke(); } } c.fillStyle='#868e96'; c.beginPath(); c.ellipse(1000,492,38,9,0,0,7); c.fill();
    if(T>=tKarim-.3){ karimMC(c,740,700,1.3,.6+.15*Math.sin(T*3)); teteMC(c,740,700,1.3); }
    tab.maj(); }

  const questions=[
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`🛞 …${NBSP}?`,[tComb1,tComb1+.6]),pause:phraseCT('✋',[mq1('Lève')]),
      choix:[[mainsSvgGS(4),mq1('quatre',4)],[mainsSvgGS(8),mq1('huit')],[mainsSvgGS(6),mq1('six')]],reponse:phraseCT(`🛞${NBSP}${NBSP}8`,[R1[4]])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:0,phrase:phraseCT(`🛞 …${NBSP}?`,[tComb2,tComb2+.6]),pause:phraseCT('🤲',[mq2('mains')]),
      choix:[[mainsSvgGS(5),mq2('cinq')],[mainsSvgGS(10),mq2('dix',2)],[mainsSvgGS(4),mq2('quatre')]],reponse:phraseCT(`🛞${NBSP}${NBSP}5`,[tC1])})];
  /* la miniature : le camion vu d'en haut, trois roues de chaque côté */
  const roueM=(x,y)=>`<rect x="${x-78}" y="${y-42}" width="156" height="84" rx="20" fill="#343a40" stroke="#212529" stroke-width="6"/><path d="M${x-48} ${y-34} V${y+34} M${x-16} ${y-34} V${y+34} M${x+16} ${y-34} V${y+34} M${x+48} ${y-34} V${y+34}" stroke="#868e96" stroke-width="7"/>`;
  miniPaysageGS(outils,tTT-.3,`Les doubles<div style="margin-top:22px;line-height:0"><svg width="1000" height="480" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#dbe4ee"/>${[176,600,806].map(x=>roueM(x,66)+roueM(x,414)).join('')}<g stroke="#343a40" stroke-width="7"><rect x="240" y="200" width="80" height="80" fill="#495057"/><rect x="46" y="96" width="236" height="288" rx="40" fill="#ff922b"/><rect x="96" y="130" width="66" height="220" rx="14" fill="#d0ebff"/><rect x="306" y="96" width="648" height="288" rx="14" fill="#f8f9fa"/></g><path d="M414 106 V374 M522 106 V374 M630 106 V374 M738 106 V374 M846 106 V374" stroke="#ced4da" stroke-width="8"/></svg></div>`);
  /* Pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ ; visible à gauche de la carte : x de -95 à 730 */
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les roues du mécanicien',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
