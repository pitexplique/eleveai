/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 05 : « Les pommes de l'arboriculteur » (micro ce1_entier_representations), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-ecritures-paysage.json.
   Ilyes cultive des pommiers : cagettes de 10 pommes, grandes caisses de 100. 2 caisses + 4 cagettes + 3 pommes = 243,
   écrit de trois façons (« 243 », « deux cent quarante-trois », « 200 + 40 + 3 ») ; 12 cagettes : 10 remplissent une caisse, reste 20 → 120.
   Questions : 4 caisses et 7 pommes → A (407) ; 15 cagettes → C (150).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un nombre à trois chiffres sous ses colonnes « c d u » (recopié de cduE_dc) : (x, y) = le chiffre des dizaines ; zc = zoom par chiffre */
function cduEc5pE(c,x,y,n,{taille=110,lu={},zc={},coul={}}={}){ const s=String(n).padStart(3,' '), K=['c','d','u'], col=taille*.82;
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=lu[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.roundRect(cx-col*.45,y-taille*1.2,col*.9,taille*1.8,16); c.fill(); }
    ecrire(c,k,cx,y-taille*.85,taille*.4,[CRAIE.r2,CRAIE.r1,CRAIE.r0][i]);
    const z=zc[k]??1; if(s[i]!==' '&&z>0) ecrire(c,s[i],cx,y,taille*Math.min(1.1,z),coul[k]||CRAIE.blanc); }); }
/* Une pomme rouge (centre, rayon) */
function pommeEc5E(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x-r*.32,y,r*.74,0,7); c.arc(x+r*.32,y,r*.74,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(x-r*.45,y-r*.3,r*.2,0,7); c.fill();
  c.strokeStyle='#5c3d0a'; c.lineWidth=Math.max(2,r*.12); c.beginPath(); c.moveTo(x,y-r*.55); c.lineTo(x+r*.1,y-r*.95); c.stroke();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x+r*.36,y-r*.88,r*.3,r*.13,-.5,0,7); c.fill(); }
/* Une CAGETTE de 10 pommes (2 rangées de 5) : (x, yBas) = le milieu du bas ; w = largeur ; lbl : écrire « 10 » */
function cagetteEc5E(c,x,yBas,w,{z=1,lueur=0,lbl=false}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  const h=w*.52;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-w/2-8,-h-w*.22-8,w+16,h+w*.22+16,12); c.fill(); }
  for(let i=0;i<5;i++) pommeEc5E(c,-w*.4+i*w*.2,-h-w*.02,w*.1);
  for(let i=0;i<5;i++) pommeEc5E(c,-w*.4+i*w*.2+w*.05,-h+w*.08,w*.1);
  c.fillStyle='#e8b77d'; c.strokeStyle='#8a5a2b'; c.lineWidth=3;
  for(let j=0;j<3;j++){ c.beginPath(); c.rect(-w/2,-h+j*h/3,w,h/3-3); c.fill(); c.stroke(); }
  if(lbl){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.22,-h*.78,w*.44,h*.5,8); c.fill(); ecrire(c,'10',0,-h*.53,w*.24,'#2b8a3e'); }
  c.restore(); }
/* Une grande CAISSE de 100 pommes : (x, yBas) = le milieu du bas ; w = largeur */
function caisseEc5E(c,x,yBas,w,{z=1,lueur=0,lbl=false}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  const h=w*.82;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-h-w*.2-10,w+20,h+w*.2+20,14); c.fill(); }
  for(let j=0;j<2;j++) for(let i=0;i<7;i++) pommeEc5E(c,-w*.42+i*w*.14+(j%2)*w*.07,-h-w*.04+j*w*.07,w*.075);
  c.fillStyle='#c98b4f'; c.strokeStyle='#6b4423'; c.lineWidth=4;
  for(let j=0;j<4;j++){ c.beginPath(); c.rect(-w/2,-h+j*h/4,w,h/4-3); c.fill(); c.stroke(); }
  c.fillStyle='#6b4423'; c.fillRect(-w/2-4,-h,10,h); c.fillRect(w/2-6,-h,10,h);
  if(lbl){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.3,-h*.66,w*.6,h*.36,10); c.fill(); ecrire(c,'100',0,-h*.48,w*.22,'#c92a2a'); }
  c.restore(); }
/* Ilyes, l'arboriculteur : casquette verte, salopette ; (x, yBas) = les pieds */
function ilyesEc5E(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#364fc7'; c.fillRect(-30,-120,24,120); c.fillRect(6,-120,24,120);
  c.fillStyle='#4263eb'; c.beginPath(); c.roundRect(-40,-230,80,120,18); c.fill();
  c.fillStyle='#f8f9fa'; c.fillRect(-40,-230,80,30);
  c.strokeStyle='#4263eb'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-215); c.lineTo(-62,-140); c.moveTo(36,-215); c.lineTo(66,-150); c.stroke(); c.lineCap='butt';
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(-62,-136,12,0,7); c.arc(66,-146,12,0,7); c.fill();
  c.beginPath(); c.arc(0,-272,40,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-270,5,0,7); c.arc(14,-270,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-262,14,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,-290,40,Math.PI,0); c.fill(); c.fillRect(0,-296,62,12);
  c.restore(); }
/* L'échelle posée contre un arbre : du pied (x0, y0) au haut (x1, y1) */
function echelleEc5E(c,x0,y0,x1,y1){ const dx=26; c.strokeStyle='#a9714b'; c.lineWidth=9;
  c.beginPath(); c.moveTo(x0-dx,y0); c.lineTo(x1-dx,y1); c.moveTo(x0+dx,y0); c.lineTo(x1+dx,y1); c.stroke();
  c.lineWidth=7; for(let k=1;k<8;k++){ const u=k/8, x=x0+(x1-x0)*u, y=y0+(y1-y0)*u; c.beginPath(); c.moveTo(x-dx,y); c.lineTo(x+dx,y); c.stroke(); } }
/* Un pommier (pied du tronc, échelle) */
function pommierEc5E(c,x,yBas,s){ c.fillStyle='#8a5a2b'; c.fillRect(x-16*s,yBas-150*s,32*s,150*s);
  c.fillStyle='#2f9e44'; for(const [u,v,r] of [[0,-230,110],[-95,-190,78],[95,-190,78],[-50,-290,72],[55,-290,72]]){ c.beginPath(); c.arc(x+u*s,yBas+v*s,r*s,0,7); c.fill(); }
  for(const [u,v] of [[-60,-200],[40,-250],[90,-170],[-20,-300],[10,-180],[-100,-160]]) pommeEc5E(c,x+u*s,yBas+v*s,15*s); }

FILMS['ecritures']=function(outils){
  const DUR={'00-accroche':9.055,'01-ecritures':14.335,'02-meme':3.06,'03-dizaines':10.84,'04-question':14.375,'04b-reponse':6.895,
    '05-question':15.185,'05b-reponse':9.915,'06-appris':7.195,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ecritures':1,'02-meme':1,'03-dizaines':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ec,me,dz,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAide0=m0("J'aide"), tIlyes0=m0('Ilyes'), tPommiers0=m0('pommiers'), tCagettes0=m0('cagettes'), tDix0=m0('dix'), tCaisses0=m0('caisses'), tCent0=m0('cent');
  const m1=(w,n=1)=>mot('01-ecritures',w,n), tChiffres1=m1('chiffres'), tDeux1=m1('deux'), tQuatre1=m1('quatre'), tTrois1=m1('trois'), tLettres1=m1('lettres'),
    tDeux1b=m1('deux',2), tCent1=m1('cent'), tQT1=m1('quarante-trois'), tMorceaux1=m1('morceaux'), tDeux1c=m1('deux',3), tPlus1=m1('plus'), tQuarante1=m1('quarante'), tPlus1b=m1('plus',2), tTrois1b=m1('trois',2);
  const m2=(w,n=1)=>mot('02-meme',w,n), tMeme2=m2('même');
  const m3=(w,n=1)=>mot('03-dizaines',w,n), tDouze3=m3('douze'), tDix3=m3('dix'), tRemplissent3=m3('remplissent'), tCaisse3=m3('caisse'), tCent3=m3('cent'), tReste3=m3('reste'),
    tVingt3=m3('vingt'), tDouze3b=m3('Douze',2), tDizaines3=m3('dizaines'), tCest3=m3("c'est"), tVingt3b=m3('vingt',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ=mq1('Quatre'), tCentQ=mq1('cent'), tSeptQ=mq1('sept'), tQuelQ=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tQuatre1r=mr1('Quatre'), tZero1=mr1('zéro'), tSept1=mr1('sept'), tQuatre1s=mr1('quatre',2), tSept1s=mr1('sept',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuinzeQ=mq2('quinze'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDix2=mr2('Dix'), tCaisse2=mr2('caisse'), tCent2=mr2('cent'), tPlus2=mr2('Plus'), tCinq2=mr2('cinq'), tCinquante2=mr2('cinquante'), tCent2b=mr2('Cent',2), tCinquante2b=mr2('cinquante',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tChiffresA=mA('chiffres'), tLettresA=mA('lettres'), tMorceauxA=mA('morceaux'), tDixA=mA('dix'), tFontA=mA('font'), tCentaineA=mA('centaine');
  const finTitre=tAide0-.08;
  const lis=(t0,t1,T)=>T>=t0&&T<t1?1:0;

  /* 00 : le verger */
  function verger(c,T){
    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,470,1056,250);
    pommierEc5E(c,140,500,1.05); pommierEc5E(c,520,480,.85); pommierEc5E(c,880,500,1.05);
    if(T>=tIlyes0-.3){ echelleEc5E(c,330,640,240,330); ilyesEc5E(c,420,660,1.2); }
    if(T>=tCagettes0) cagetteEc5E(c,640,660,170,{z:zoom(T,tCagettes0,.4),lbl:T>=tDix0});
    if(T>=tCaisses0) caisseEc5E(c,880,665,230,{z:zoom(T,tCaisses0,.4),lbl:T>=tCent0});
  }
  /* 01-02 : 2 caisses + 4 cagettes + 3 pommes ; trois écritures */
  function ecritures(c,T){
    c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,330);
    for(let i=0;i<2;i++) caisseEc5E(c,120+i*220,310,200,{lbl:true,lueur:lis(tDeux1,tQuatre1,T)||lis(tDeux1c,tPlus1,T)});
    for(let i=0;i<4;i++) cagetteEc5E(c,545+(i%2)*160,160+Math.floor(i/2)*150,145,{lbl:true,lueur:lis(tQuatre1,tTrois1,T)||lis(tQuarante1,tPlus1b,T)});
    for(let i=0;i<3;i++) pommeEc5E(c,850+i*80,270,38,{lueur:lis(tTrois1,tLettres1,T)||lis(tTrois1b,me,T)});
    const xg=T>=me&&T>=tMeme2?120:0;
    if(T>=tDeux1){ ecrire(c,'2',448,410,110*zoom(T,tDeux1,.4),CRAIE.r2); }
    if(T>=tQuatre1){ ecrire(c,'4',528,410,110*zoom(T,tQuatre1,.4),CRAIE.r1); }
    if(T>=tTrois1){ ecrire(c,'3',608,410,110*zoom(T,tTrois1,.4),CRAIE.r0); }
    if(T>=tDeux1b) ecrire(c,T>=tQT1?'deux cent quarante-trois':'deux cent',190,520,66,CRAIE.blanc,'left');
    if(T>=tDeux1c){ formuleE(c,T,528,635,['200','+','40','+','3'],[tDeux1c,tPlus1,tQuarante1,tPlus1b,tTrois1b],74,[CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]); }
    if(T>=me&&T>=tMeme2){ const zz=zoom(T,tMeme2,.4); ecrire(c,'=',100,462,96*zz,CRAIE.jaune); ecrire(c,'=',100,578,96*zz,CRAIE.jaune);
      c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.roundRect(30,340,996,350,30); c.stroke(); }
  }
  /* 03 : 12 cagettes ; 10 remplissent une caisse ; il reste 2 cagettes = 20 → 12 dizaines = 120 */
  function dizaines(c,T){
    const u=T<tRemplissent3?0:douxE(Math.min(1,(T-tRemplissent3)/1.1));
    const XC=260, YC=560;
    if(T>=tCaisse3-.4) caisseEc5E(c,XC,YC,230,{z:zoom(T,tCaisse3-.4,.4),lbl:T>=tCent3});
    for(let k=0;k<12;k++){ const t=tDouze3+k*.06; if(T<t) continue; const x0=100+(k%6)*160, y0=k<6?170:330;
      if(k<10){ if(u>=1) continue; cagetteEc5E(c,x0+(XC-x0)*u,y0+(YC-120-y0)*u,140*(1-.6*u),{z:zoom(T,t,.3),lueur:T>=tDix3&&T<tRemplissent3?.6:0}); }
      else { const X=600+(k-10)*160; cagetteEc5E(c,x0+(X-x0)*u,y0+(YC-y0)*u,140,{z:zoom(T,t,.3),lbl:u>=1,lueur:T>=tReste3&&T<tDouze3b?.7:0}); } }
    if(T>=tDouze3) rondNombreE(c,'12',1000,60,40,{z:zoom(T,tDouze3,.5)});
    if(T>=tVingt3) ecrire(c,'20',900,500,90*zoom(T,tVingt3,.4),CRAIE.r1);
    if(T>=tDouze3b){ bandeauE(c,528,665,760,100,entreE(T,tDouze3b-.2,tDouze3b+.1));
      ecrire(c,'12 dizaines',390,665,70,CRAIE.r1);
      if(T>=tCest3) ecrire(c,'=',610,665,70,CRAIE.blanc);
      if(T>=tVingt3b) ecrire(c,'120',750,665,80*zoom(T,tVingt3b,.4),CRAIE.ok); }
  }
  /* 04 : 4 caisses de cent et 7 pommes seules */
  function question1(c,T){
    for(let i=0;i<4;i++){ const t=tQuatreQ+i*.1; if(T<t) continue; caisseEc5E(c,115+(i%2)*215,240+Math.floor(i/2)*230,200,{z:T>=r1?1:zoom(T,t,.35),lbl:T>=tCentQ,lueur:T>=r1&&lis(tQuatre1r,tZero1,T)}); }
    if(T>=tQuatreQ) rondNombreE(c,'4',455,60,34,{z:zoom(T,tQuatreQ,.5)});
    for(let i=0;i<7;i++){ const t=tSeptQ+i*.06; if(T<t) continue; pommeEc5E(c,42+i*58,600,27,{z:T>=r1?1:zoom(T,t,.35),lueur:T>=r1&&lis(tSept1,tQuatre1s,T)}); }
    if(T>=tSeptQ) rondNombreE(c,'7',452,600,30,{z:zoom(T,tSeptQ,.5)});
  }
  function reponse1(c,T){
    for(let i=0;i<4;i++) caisseEc5E(c,62+i*112,150,100,{lbl:true,lueur:lis(tQuatre1r,tZero1,T)});
    for(let i=0;i<7;i++) pommeEc5E(c,50+i*60,210,22,{lueur:lis(tSept1,tQuatre1s,T)});
    cduEc5pE(c,240,430,407,{taille:140,lu:{d:lis(tZero1,tSept1,T)},zc:{c:T>=tQuatre1r?zoom(T,tQuatre1r,.4):0,d:T>=tZero1?zoom(T,tZero1,.4):0,u:T>=tSept1?zoom(T,tSept1,.4):0},coul:{d:'#ffa94d'}});
    if(T>=tQuatre1s){ bandeauE(c,240,620,460,96,entreE(T,tQuatre1s-.2,tQuatre1s+.1));
      formuleE(c,T,240,620,['400','+','7','=','407'],[tQuatre1s,tQuatre1s,tSept1s,tSept1s,tSept1s],56,[CRAIE.r2,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }
  }
  /* 05 : 15 cagettes : un cadre de 10 (2 rangées de 5) et 5 en dessous */
  function question2(c,T){
    const u=T>=r2&&T>=tCaisse2-.2?douxE(Math.min(1,(T-tCaisse2+.2)/1)):0, XC=155, YC=530;
    if(T>=r2&&T>=tCaisse2-.2) caisseEc5E(c,XC,YC,250,{z:zoom(T,tCaisse2-.2,.4),lbl:T>=tCent2});
    for(let k=0;k<15;k++){ const t=tQuinzeQ+k*.05; if(T<t) continue; const pile=Math.floor(k/5), x=80+pile*150, y=540-(k%5)*84;
      const o={z:T>=r2?1:zoom(T,t,.3)};
      if(k<10){ if(u>=1) continue; cagetteEc5E(c,x+(XC-x)*u,y+(YC-60-y)*u,120*(1-.5*u),{...o,lueur:T>=r2&&T>=tDix2&&T<tCaisse2?.7:0}); }
      else cagetteEc5E(c,385,y,120,{...o,lueur:T>=r2&&T>=tPlus2&&T<tCent2b?.7:0}); }
    if(u<=0&&T>=tQuinzeQ+.5){ c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.setLineDash([12,8]); c.beginPath(); c.roundRect(10,118,290,432,18); c.stroke(); c.setLineDash([]); }
    if(T>=tQuinzeQ) rondNombreE(c,'15',230,62,34,{z:zoom(T,tQuinzeQ,.5)});
    if(T>=tCombienQ2&&T<r2) ecrire(c,'? pommes',240,620,60*zoom(T,tCombienQ2,.4),'#ffa94d');
    if(T>=r2&&T>=tCinquante2) ecrire(c,'50',440,70,64*zoom(T,tCinquante2,.4),CRAIE.r1);
    if(T>=r2&&T>=tCent2){ bandeauE(c,240,630,470,96,entreE(T,tCent2-.2,tCent2+.1));
      formuleE(c,T,240,630,['100','+','50','=','150'],[tCent2,tPlus2,tCinquante2,tCinquante2b,tCinquante2b],56,[CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tChiffresA) ecrire(c,'243',528,200,100*zoom(T,tChiffresA,.4),CRAIE.jaune);
      if(T>=tLettresA) ecrire(c,'= deux cent quarante-trois',528,310,64*zoom(T,tLettresA,.4),CRAIE.blanc);
      if(T>=tMorceauxA) ecrire(c,'= 200 + 40 + 3',528,410,72*zoom(T,tMorceauxA,.4),CRAIE.blanc);
      if(T>=tDixA) ecrire(c,'10 dizaines',T>=tCentaineA?330:528,560,70*zoom(T,tDixA,.4),CRAIE.r1);
      if(T>=tCentaineA) ecrire(c,'= 1 centaine',740,560,70*zoom(T,tCentaineA,.4),CRAIE.r2);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=r1){ reponse1(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=dz){ dizaines(c,T); tab.maj(); return; }
    if(T>=ec){ ecritures(c,T); tab.maj(); return; }
    verger(c,T); tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Quel'); const phrase1=[qa('Quel nombre ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de pommes ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['407',tqa('A'),tqa('sept',2)],['47',tqa('B'),tqa('quarante-sept')],['470',tqa('C'),tqa('soixante-dix')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('400 + 7 = 407',[tQuatre1s,tQuatre1s,tSept1s,tSept1s,tSept1s])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['105',tqb('A'),tqb('cinq')],['15',tqb('B'),tqb('quinze',2)],['150',tqb('C'),tqb('cinquante')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('100 + 50 = 150',[tCent2,tPlus2,tCinquante2,tCinquante2b,tCinquante2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-ecritures')-.4,'Un nombre,<br>3 écritures');
  return { clips,FIN,titre:"Les pommes de l'arboriculteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ec,me,dz,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=me&&T<dz)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
