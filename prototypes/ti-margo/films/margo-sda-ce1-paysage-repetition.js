/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 16 : « La tondeuse du jardinier du stade » (micro ce1_algo_repetition), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-repetition-paysage.json.
   Paulo, jardinier du stade (casquette, gilet vert), programme une tondeuse-robot. 01 : trois fois « avance de 2 cases », c'est long ;
   02 : « répète 3 fois : avance de 2 cases » (bloc encadré) ; 03 : la tondeuse avance de 2, de 2, de 2 : 6 cases, pas 5.
   Q1 : répète 4 fois : avance de 3 cases → C 12 (3 + 3 + 3 + 3). Q2 : répète 4 fois : avance de 2, pivote à droite → A un carré.
   Questions et réponses à x < 512. Ceinture blanche. Dessins locaux (suffixe Rp16P).
   ============================================================ */

/* Le stade : les tribunes colorées, la pelouse rayée, le but ; le bas de la pelouse en 800 */
function stadeRp16PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,120);
  const coul=['#e03131','#1c7ed6','#fab005','#e03131','#1c7ed6'];
  for(let r=0;r<5;r++){ c.fillStyle=r%2?'#ced4da':'#adb5bd'; c.fillRect(-170,80+r*40,1396,40);
    for(let x=-160+(r%2)*20;x<1226;x+=40){ c.fillStyle=coul[(r+Math.floor(x/120)+10)%5]; c.beginPath(); c.roundRect(x,88+r*40,28,24,5); c.fill(); } }
  c.fillStyle='#495057'; c.fillRect(-170,280,1396,14);
  for(let k=0;k<12;k++){ c.fillStyle=k%2?'#40c057':'#51cf66'; c.fillRect(-170+k*120,294,120,520); }
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(-170,330); c.lineTo(1226,330); c.stroke();
  c.beginPath(); c.arc(528,650,140,Math.PI*1.1,Math.PI*1.9); c.stroke();
  /* le but, à gauche */
  c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.beginPath(); c.moveTo(-60,500); c.lineTo(-60,350); c.lineTo(170,350); c.lineTo(170,500); c.stroke();
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=2; for(let x=-50;x<170;x+=20){ c.beginPath(); c.moveTo(x,355); c.lineTo(x+10,500); c.stroke(); } }
/* LA TONDEUSE-ROBOT vue d'en haut, centrée en (x, y), case de côté s ; ang = où elle va (droite = 0, haut = -π/2) */
function tondeuseRp16PE(c,x,y,s,ang,{z=1,lueur=0,T=0}={}){ if(z<=0) return; const k=Math.min(1.1,z)*s/100; c.save();
  if(lueur>0) lueurCP(c,x,y,s*.62,lueur);
  c.translate(x,y); c.scale(k,k); c.rotate(ang);
  c.fillStyle='#212529'; [[-24,-34],[24,-34],[-24,34],[24,34]].forEach(([a,b])=>{ c.beginPath(); c.roundRect(a-10,b-7,20,14,4); c.fill(); });
  c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.roundRect(-38,-32,76,64,18); c.fill(); c.stroke();
  c.fillStyle='#fd7e14'; c.fillRect(-38,-6,76,12);
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,18,0,7); c.fill();
  c.strokeStyle='#ced4da'; c.lineWidth=4; const a=T*20; c.beginPath(); c.moveTo(Math.cos(a)*14,Math.sin(a)*14); c.lineTo(-Math.cos(a)*14,-Math.sin(a)*14); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(46,0); c.lineTo(34,-10); c.lineTo(34,10); c.closePath(); c.fill();
  c.restore(); }
/* PAULO, le jardinier du stade, debout (pieds en yBas) : casquette verte, gilet vert fluo sur chemise bleue, télécommande */
function pauloRp16PE(c,x,yBas,s=1,{T=0,tape=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.fillRect(-46,-210,38,170); c.fillRect(8,-210,38,170);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-58,-48,54,48,10); c.roundRect(4,-48,54,48,10); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-72,-400,144,200,34); c.fill();
  c.fillStyle='#a9e34b'; c.beginPath(); c.roundRect(-66,-384,52,190,12); c.roundRect(14,-384,52,190,12); c.fill();
  c.fillStyle='#e9ecef'; c.fillRect(-66,-280,52,10); c.fillRect(14,-280,52,10); c.fillRect(-66,-240,52,10); c.fillRect(14,-240,52,10);
  /* bras : la droite tient la télécommande devant */
  c.strokeStyle='#4dabf7'; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(-62,-380); c.lineTo(-80,-280); c.moveTo(62,-380); c.lineTo(84,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=24; c.beginPath(); c.moveTo(-80,-280); c.lineTo(-74,-210); c.moveTo(84,-300); c.lineTo(40,-268); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-74,-204,15,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(8,-300,50,70,10); c.fill(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(33,-280,9,0,7); c.fill();
  c.fillStyle='#51cf66'; c.fillRect(20,-256,26,10);
  c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(50,-300); c.lineTo(62,-338); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(30+(tape?Math.sin(T*10)*4:0),-262,15,0,7); c.fill();
  /* tête et casquette verte */
  c.fillStyle=PEAU; c.fillRect(-16,-430,32,36); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-474,6,0,7); c.arc(18,-474,6,0,7); c.fill();
  c.strokeStyle='#3b2314'; c.lineWidth=4; c.beginPath(); c.arc(0,-454,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,-490,50,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-4,-496,82,14,7); c.fill();
  c.restore(); }
/* LE BLOC « répète n fois : » : cadre orange, en-tête, et les cartes dedans (texte, icône 'a' | 'd' | 'g') */
function blocRp16PE(c,x,y,w,n,cartes,{z=1,lueur=0,lueurs=[],taille=44,hc=86,entete=true}={}){ if(z<=0) return; const h=78+cartes.length*(hc+16)+14, k=Math.min(1.06,z);
  c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-14,-14,w+28,h+28,28); c.fill(); }
  c.fillStyle='#fff4e6'; c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.roundRect(0,0,w,h,20); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(0,0,w,74,[20,20,0,0]); c.fill();
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.arc(42,37,18,.3,5.6); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(60,24); c.lineTo(68,42); c.lineTo(50,40); c.closePath(); c.fill();
  if(entete) ecrire(c,`répète ${n} fois :`,80,38,48,'#fff','left');
  cartes.forEach(([txt,ic],m)=>{ const cy=78+m*(hc+16), l=lueurs[m]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.beginPath(); c.roundRect(14,cy-6,w-28,hc+12,16); c.fill(); }
    c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(24,cy,w-48,hc,14); c.fill(); c.stroke();
    const ix=64, iy=cy+hc/2, L=26; c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=8; c.lineCap='round';
    c.beginPath(); if(ic==='a'){ c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.4); } else { c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.2); c.quadraticCurveTo(ix,iy-L*.7,ix+(ic==='d'?L*.5:-L*.5),iy-L*.7); } c.stroke();
    c.beginPath(); if(ic==='a'){ c.moveTo(ix,iy-L*1.1); c.lineTo(ix-L*.45,iy-L*.35); c.lineTo(ix+L*.45,iy-L*.35); }
    else { const sx=ic==='d'?1:-1, px=ix+sx*L*.95; c.moveTo(px,iy-L*.7); c.lineTo(px-sx*L*.6,iy-L*1.15); c.lineTo(px-sx*L*.6,iy-L*.25); } c.closePath(); c.fill();
    ecrire(c,txt,104,iy+2,taille,'#343a40','left'); });
  c.restore(); }

FILMS['repetition']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.755,'01-long':8.84,'02-repete':6.76,'03-total':6.595,'04-question':15.35,'04b-reponse':7.19,
    '05-question':19.085,'05b-reponse':8.695,'06-appris':9.705,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-long':1.2,'02-repete':1.2,'03-total':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,lo,re,to,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} body.repRp16P #carte .q{margin-bottom:30px;font-size:40px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPaulo0=m0('Paulo'), tJard0=m0('jardinier'), tPel0=m0('pelouse'), tTond0=m0('tondeuse-robot'), tProg0=m0('programme');
  const m1=(w,n=1)=>mot('01-long',w,n), tBande1=m1('bande'), tEcrire1=m1('écrire'), tC1=[m1('avance'),m1('avance',2),m1('avance',3)], tLong1=m1('long');
  const m2=(w,n=1)=>mot('02-repete',w,n), tCourt2=m2('court'), tRepete2=m2('répète'), tTrois2=m2('trois'), tAvance2=m2('avance'), tRepet2=m2('répétition');
  const m3=(w,n=1)=>mot('03-total',w,n), tTond3=m3('tondeuse'), tD3=[m3('deux'),m3('deux',2),m3('deux',3)], tSix3=m3('six'), tPas3=m3('Pas'), tCinq3=m3('cinq');
  const mq1=(w,n=1)=>mot('04-question',w,n), tRepQ1=mq1('Répète'), tQuatreQ1=mq1('quatre'), tAvQ1=mq1('avance'), tCombQ1=mq1('combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1r=mr1('C'), tTroisR=mr1('Trois'), tFoisR=mr1('fois'), tT3=[mr1('trois'),mr1('trois',2),mr1('trois',3),mr1('trois',4)], tPl=[mr1('plus'),mr1('plus',2),mr1('plus',3)], tDouze=mr1('douze');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRepQ2=mq2('Répète'), tQuatreQ2=mq2('quatre'), tAvQ2=mq2('avance'), tPivQ2=mq2('pivote'), tFigQ2=mq2('figure');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tQuatre2=mr2('Quatre'), tCotes2=mr2('côtés'), tQuarts2=mr2('quarts'), tRevient2=mr2('revient'), tDepart2=mr2('départ'), tCarre2=mr2('carré');
  const mA=(w,n=1)=>mot('06-appris',w,n), tRepA=mA('répétition'), tRepeteA=mA('Répète'), tSixA=mA('six'), tCompteA=mA('compte');
  const finTitre=tPaulo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', HAUT=-Math.PI/2, DROITE=0;
  const pelouse=c=>{ for(let k=0;k<12;k++){ c.fillStyle=k%2?'#40c057':'#51cf66'; c.fillRect(-170+k*120,-40,120,840); } };
  const AV2=[`avance de 2${NBSP}cases`,'a'];
  /* une bande de cases horizontale : x0, y, s, n ; tondues = nombre de cases déjà tondues ; groupes = largeur des bonds (couleurs alternées) */
  function bande(c,x0,y,s,n,tondues,{bond=2}={}){ c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x0+6,y+6,n*s,s);
    for(let i=0;i<n;i++){ c.fillStyle=i<tondues?(Math.floor(i/bond)%2?'#ffe066':'#ffd43b'):'#2f9e44'; c.fillRect(x0+i*s,y,s,s);
      if(i>=tondues){ c.strokeStyle='#2b8a3e'; c.lineWidth=2; for(let g=0;g<4;g++){ const gx=x0+i*s+s*(.2+g*.2); c.beginPath(); c.moveTo(gx,y+s*.75); c.lineTo(gx+3,y+s*.4); c.stroke(); } } }
    c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); for(let i=0;i<=n;i++){ c.moveTo(x0+i*s,y); c.lineTo(x0+i*s,y+s); } c.moveTo(x0,y); c.lineTo(x0+n*s,y); c.moveTo(x0,y+s); c.lineTo(x0+n*s,y+s); c.stroke(); }
  /* la position (en cases) après des bonds de « pas » cases, aux instants ts */
  const bonds=(T,ts,pas,d=.5)=>{ let p=0; for(const t of ts){ if(T<t) break; p+=pas*douxE(entreE(T,t,t+d)); } return p; };

  /* Q2 : le carré tondu sur une pelouse de 3 × 3 cases */
  const GC={x:70,y:316,s:122}, DEPC=[0,2];
  const progC=[]; { const t0=tQuatre2, t1=tDepart2+.3, pas=(t1-t0)/12; let t=t0; for(let k=0;k<4;k++){ progC.push([t,'a']); t+=pas; progC.push([t,'a']); t+=pas; progC.push([t,'d']); t+=pas; } }
  function etat(T,[i0,j0],ang0,prog,d=.32){ let i=i0, j=j0, ang=ang0; const pts=[[i,j]];
    for(const [t,o] of prog){ if(T<t) break; const u=douxE(entreE(T,t,t+d));
      if(o==='a'){ const di=Math.round(Math.cos(ang)), dj=Math.round(Math.sin(ang)); if(u>=1){ i+=di; j+=dj; pts.push([i,j]); } else return {i:i+di*u,j:j+dj*u,ang,pts:[...pts,[i+di*u,j+dj*u]]}; }
      else { const da=o==='d'?Math.PI/2:-Math.PI/2; if(u>=1) ang+=da; else return {i,j,ang:ang+da*u,pts}; } }
    return {i,j,ang,pts}; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tRepA,`répète${NBSP}: plus court à écrire`,230],[tRepeteA,`répète 3 fois${NBSP}: avance de 2`,350],[tSixA,'→ 6 cases',440],[tCompteA,'je compte chaque tour',560]];
      L.forEach(([t,s,y],k)=>{ if(T<t) return; if(k!==2){ c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(20,y,13,0,7); c.fill(); } ecrire(c,s,k===2?400:55,y,54*zoom(T,t,.4),k===2?CRAIE.jaune:CRAIE.blanc,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : quelle figure ? */
      pelouse(c); const enR=T>=r2;
      blocRp16PE(c,-60,14,560,4,[AV2,['pivote à droite','d']],{z:zoom(T,tRepQ2,.4),entete:T>=tQuatreQ2,taille:42,hc:76});
      if(T>=tPivQ2-.3){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(GC.x+6,GC.y+6,GC.s*3,GC.s*3); c.fillStyle='#2f9e44'; c.fillRect(GC.x,GC.y,GC.s*3,GC.s*3);
        c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=3;i++){ c.moveTo(GC.x+i*GC.s,GC.y); c.lineTo(GC.x+i*GC.s,GC.y+3*GC.s); c.moveTo(GC.x,GC.y+i*GC.s); c.lineTo(GC.x+3*GC.s,GC.y+i*GC.s); } c.stroke(); }
      const e=enR?etat(T,DEPC,HAUT,progC):{i:0,j:2,ang:HAUT,pts:[[0,2]]};
      if(enR&&e.pts.length>1){ c.strokeStyle='#ffd43b'; c.lineWidth=16; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
        e.pts.forEach(([i,j],n)=>{ const x=GC.x+(i+.5)*GC.s, y=GC.y+(j+.5)*GC.s; n?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke(); }
      if(enR&&T>=tCarre2){ c.strokeStyle=VERT; c.lineWidth=8; c.strokeRect(GC.x+GC.s*.5-20,GC.y+GC.s*.5-20,GC.s*2+40,GC.s*2+40); }
      if(T>=tPivQ2-.3) tondeuseRp16PE(c,GC.x+(e.i+.5)*GC.s,GC.y+(e.j+.5)*GC.s,GC.s,e.ang,{T});
      if(!enR&&T>=tFigQ2) rondNombreE(c,'?',460,GC.y+GC.s*1.5,44,{z:zoom(T,tFigQ2,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : répète 4 fois : avance de 3 cases ; réponse : 3 + 3 + 3 + 3 = 12 */
      pelouse(c); const enR=T>=r1;
      blocRp16PE(c,-50,30,540,4,[[`avance de 3${NBSP}cases`,'a']],{z:zoom(T,tRepQ1,.4),entete:T>=tQuatreQ1,taille:46,lueurs:[enR&&tT3.some(t=>T>=t&&T<t+.5)?1:0]});
      const s=46, x0=-70, yB=300;
      const p=enR?bonds(T,tT3,3):0;
      bande(c,x0,yB,s,12,Math.floor(p+.01),{bond:3});
      tondeuseRp16PE(c,x0+(p+.5)*s,yB+s/2-30,s*1.7,DROITE,{T});
      if(enR) tT3.forEach((t,n)=>{ if(T>=t+.25) rondNombreE(c,'3',x0+(n*3+1.5)*s,yB+s+34,28,{z:zoom(T,t+.25,.5)}); });
      if(!enR&&T>=tCombQ1) rondNombreE(c,'?',220,470,50,{z:zoom(T,tCombQ1,.5),coul:ORANGE});
      if(enR){ const parts=[['3',tT3[0],-30],['+',tPl[0],30],['3',tT3[1],90],['+',tPl[1],150],['3',tT3[2],210],['+',tPl[2],270],['3',tT3[3],330],['=',tDouze,392],['12',tDouze,465]];
        parts.forEach(([s2,t,x])=>{ if(T>=t) ecrire(c,s2,x,470,64*zoom(T,t,.45),s2==='12'?'#fff':'#212529'); });
        if(T>=tDouze){ c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.arc(465,470,48,0,7); c.stroke(); etiquetteME(c,'12 cases',220,600,50,{z:zoom(T,tDouze,.45),coul:VERT}); } }
      tab.maj(); return; }

    if(T>=to){ /* 03 : la tondeuse joue la répétition : 2, 2, 2 = 6 cases, pas 5 */
      pelouse(c);
      blocRp16PE(c,-60,30,560,3,[AV2],{taille:46,lueurs:[tD3.some(t=>T>=t&&T<t+.5)?1:0]});
      const s=150, x0=-70, yB=440, p=bonds(T,tD3,2);
      bande(c,x0,yB,s,7,Math.floor(p+.01));
      tondeuseRp16PE(c,x0+(p+.5)*s,yB+s/2,s*.9,DROITE,{z:zoom(T,tTond3-.2,.4),T});
      tD3.forEach((t,n)=>{ if(T>=t+.25) rondNombreE(c,'2',x0+(n*2+1)*s,yB-44,32,{z:zoom(T,t+.25,.5)}); });
      const parts=[['2',tD3[0],620],['+',tD3[1]-.1,690],['2',tD3[1],760],['+',tD3[2]-.1,830],['2',tD3[2],900],['=',tSix3,970],['6',tSix3,1040]];
      parts.forEach(([s2,t,x])=>{ if(T>=t) ecrire(c,s2,x,110,70*zoom(T,t,.45),s2==='6'?'#fff':'#212529'); });
      if(T>=tSix3) etiquetteME(c,'6 cases',830,230,54,{z:zoom(T,tSix3,.45),coul:VERT});
      if(T>=tCinq3){ etiquetteME(c,'5',830,340,60,{z:zoom(T,tCinq3,.45),coul:'#c92a2a'}); const u=entreE(T,tCinq3+.2,tCinq3+.6);
        c.strokeStyle='#c92a2a'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(790,380); c.lineTo(790+80*u,380-80*u); c.stroke(); }
      tab.maj(); return; }

    if(T>=re){ /* 02 : la répétition, plus courte */
      pelouse(c);
      const u=douxE(entreE(T,tRepete2-.3,tRepete2+.5));
      [0,1,2].forEach(k=>{ const a=1-u; if(a<=0) return; c.save(); c.globalAlpha=a; blocCarte(c,-60,60+k*130,540,110,AV2[0],u); c.restore(); });
      if(T>=tRepete2-.3) blocRp16PE(c,-60,120,560,3,[AV2],{z:zoom(T,tRepete2,.4),entete:T>=tTrois2,taille:46,lueurs:[T>=tAvance2&&T<tRepet2?1:0],lueur:T>=tRepet2?1:0});
      if(T>=tCourt2) etiquetteME(c,'plus court',840,200,60,{z:zoom(T,tCourt2,.45),coul:BLEU});
      if(T>=tRepet2) etiquetteME(c,'une répétition',840,380,56,{z:zoom(T,tRepet2,.45),coul:ORANGE,lueur:1});
      tab.maj(); return; }

    if(T>=lo){ /* 01 : trois fois la même carte : c'est long */
      pelouse(c);
      tC1.forEach((t,k)=>{ if(T>=t) blocCarte(c,-60,60+k*130,540,110,AV2[0],0,zoom(T,t,.4)); });
      if(T>=tBande1) etiquetteME(c,'une bande',840,180,56,{z:zoom(T,tBande1,.45),coul:VERT});
      if(T>=tLong1) etiquetteME(c,`c'est long${NBSP}!`,840,380,64,{z:zoom(T,tLong1,.45),coul:'#c92a2a',lueur:1});
      tab.maj(); return; }

    /* l'accroche : le stade, Paulo et sa tondeuse-robot */
    stadeRp16PE(c);
    tondeuseRp16PE(c,440,610,170,DROITE,{z:zoom(T,tTond0-.2,.4),lueur:T>=tTond0&&T<tProg0?1:0,T});
    pauloRp16PE(c,860,700,1.05,{T,tape:T>=tProg0});
    if(T>=tPaulo0) etiquetteME(c,'Paulo',200,140,60,{z:zoom(T,tPaulo0,.45),coul:BLEU});
    if(T>=tJard0) etiquetteME(c,'jardinier du stade',260,250,48,{z:zoom(T,tJard0,.45),coul:VERT});
    if(T>=tProg0) etiquetteME(c,'un programme',480,420,48,{z:zoom(T,tProg0,.45),coul:ROSE});
    tab.maj();
  }
  /* une carte seule (01, 02), qui glisse vers le bloc quand u > 0 */
  function blocCarte(c,x,y,w,h,txt,u=0,z=1){ if(z<=0) return; const k=Math.min(1.08,z), yy=y+(120+78-y)*u; c.save(); c.translate(x+w/2,yy+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
    c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(0,0,w,h,14); c.fill(); c.stroke();
    const ix=44, iy=h/2, L=28; c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=9; c.lineCap='round';
    c.beginPath(); c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.4); c.stroke(); c.beginPath(); c.moveTo(ix,iy-L*1.1); c.lineTo(ix-L*.45,iy-L*.35); c.lineTo(ix+L*.45,iy-L*.35); c.closePath(); c.fill();
    ecrire(c,txt,88,iy+2,48,'#343a40','left'); c.restore(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('combien').saute(-1); const phrase1=[qa('De combien de cases'),qa('la tondeuse'),qa(`avance-t-elle${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quelle'); const phrase2=[qb('Quelle figure'),qb('la tondeuse'),qb('dessine-t-elle'),qb(`sur la pelouse${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',tqa('A'),tqa('sept')],['4',tqa('B'),tqa('quatre',2)],['12',tqa('C'),tqa('douze')]],
      tete:[[r1+.1,'Réponse '],[tC1r,'C !']],
      reponse:[ra(`Trois, quatre fois${NBSP}:`),ra('trois plus trois plus trois'),ra('plus trois, douze cases.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['un carré',tqb('A'),tqb('carré')],['un triangle',tqb('B'),tqb('triangle')],['une ligne droite',tqb('C'),tqb('droite',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Quatre côtés pareils,'),rb('quatre quarts de tour'),rb('la tondeuse revient'),rb('au départ.'),rb(`Un carré${NBSP}!`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tRepet2+.4,`La<br>répétition`);
  return { clips,FIN,titre:'La tondeuse du jardinier du stade',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,lo,re,to,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repRp16P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
