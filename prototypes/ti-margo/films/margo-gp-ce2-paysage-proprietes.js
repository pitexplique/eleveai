/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 70 : « Les matelas de la matelassière » (micro ce2_figure_proprietes), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-proprietes-paysage.json.
   Lucie, matelassière (dé au doigt), coud le bord d'un matelas avec une très longue aiguille ; des rouleaux de tissu rayé.
   Rectangle : côtés opposés égaux (190 cm en haut et en bas, 90 cm à gauche et à droite) ; 190 ≠ 90 : pas les 4 côtés égaux ; carré : 4 côtés de 40 cm.
   Q1 : haut 120 cm, gauche 70 cm, bas ? A 70 cm, B 120 cm, C 190 cm → B. Q2 : l'apprenti : « dans un rectangle, les 4 côtés sont égaux » ?
   A non pas forcément, B oui toujours, C oui s'il est penché → A. Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp70P.
   ============================================================ */

function traitsGp70P(c,A,B,n,{t=26,ecart=16,coul='#e03131',lw=8,u=1}={}){ if(!(u>0)||!n) return;
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-nx*t,y-ny*t); c.lineTo(x+nx*t,y+ny*t); c.stroke(); }
  c.restore(); }
function etiquette2Gp70P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* L'atelier clair : mur, rouleaux de tissu rayé, sol */
function atelierGp70PE(c,{rouleaux=true}={}){ c.fillStyle='#f8f0fc'; c.fillRect(-100,0,1220,720); c.fillStyle='#e9ecef'; c.fillRect(-100,600,1220,120);
  if(rouleaux) [[-40,'#4dabf7'],[60,'#ff8787'],[160,'#69db7c']].forEach(([x,col])=>{ c.fillStyle='#fff'; c.fillRect(x,120,80,300);
    c.fillStyle=col; for(let k=0;k<6;k++) c.fillRect(x+6+k*13,120,6,300); c.strokeStyle='#adb5bd'; c.lineWidth=3; c.strokeRect(x,120,80,300);
    c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(x+40,120,40,14,0,0,7); c.fill(); }); }
/* Un matelas vu de dessus (rectangle w × h), tissu rayé, boutons ; lueurs:{i:u} éclaire le côté i (0 haut, 1 droite, 2 bas, 3 gauche) */
function matelasGp70P(c,x,y,w,h,{lueurs={},coul='#a5d8ff',raie='#74c0fc'}={}){ const P=rectPtsFA(x,y,w,h);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x+10,y+12,w,h,18); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill();
  c.save(); c.beginPath(); c.roundRect(x,y,w,h,18); c.clip(); c.fillStyle=raie; for(let k=0;k*36<w;k++) c.fillRect(x+k*36,y,14,h); c.restore();
  c.fillStyle='#fff'; for(let i=1;i<4;i++) for(let j=1;j<3;j++){ c.beginPath(); c.arc(x+i*w/4,y+j*h/3,7,0,7); c.fill(); }
  for(const [i,v] of Object.entries(lueurs)){ if(!(v>0)) continue; const a=P[+i], b=P[(+i+1)%4]; c.strokeStyle=`rgba(255,212,59,${.9*Math.min(1,v)})`; c.lineWidth=34; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  c.strokeStyle='#1864ab'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,6); c.stroke(); return P; }
/* LUCIE, la matelassière, debout : chignon, blouse rose, dé au doigt, très longue aiguille */
function lucieGp70PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#495057'; c.fillRect(-44,-170,36,170); c.fillRect(8,-170,36,170);
  c.fillStyle='#d6336c'; c.beginPath(); c.roundRect(-70,-400,140,250,30); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-50,-340,100,180,14); c.fill();
  const lv=Math.sin(T*2.4)*14; c.strokeStyle='#d6336c'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-120,-300); c.lineTo(-180,-280+lv); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(110,-300); c.lineTo(80,-230); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-182,-280+lv,18,0,7); c.arc(80,-228,18,0,7); c.fill();
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(-190,-290+lv,9,0,7); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(-170,-280+lv); c.lineTo(-330,-250+lv); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-488,52,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.arc(0,-536,24,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-468,6,0,7); c.arc(18,-468,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'APPRENTI : casquette, tablier, en buste ; une bulle au-dessus */
function apprentiGp70PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-66,-220,132,220,28); c.fill(); c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(-46,-180,92,180,12); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-250,24,32); c.beginPath(); c.arc(0,-288,46,0,7); c.fill();
  c.fillStyle='#e67700'; c.beginPath(); c.arc(0,-300,48,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.fillRect(0,-306,70,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-286,5,0,7); c.arc(16,-286,5,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-270,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }

FILMS['proprietes']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.215,'01-opposes':12.435,'02-pas-quatre':5.615,'03-carre':9.875,'04-question':16.315,'04b-reponse':17.095,
    '05-question':18.865,'05b-reponse':13.05,'06-appris':8.835,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-opposes':1.2,'02-pas-quatre':1.2,'03-carre':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,op,pq,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:54px!important;min-height:88px;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLucie0=m0('Lucie'), tMatel0=m0('matelassière'), tAiguilles0=m0('aiguilles'), tRect0=m0('rectangle');
  const m1=(w,k=1)=>mot('01-opposes',w,k), tOpp1=m1('opposés'), tFace1=m1('face'), tCent1=m1('cent'), tHaut1=m1('haut'), tQv1=m1('quatre-vingt-dix',2), tGauche1=m1('gauche');
  const m2=(w,k=1)=>mot('02-pas-quatre',w,k), tDiff2=m2('différentes'), tPas2=m2('pas');
  const m3=(w,k=1)=>mot('03-carre',w,k), tEgaux3=m3('égaux'), tQuarante3=m3('quarante'), tTrois3=m3('trois');
  const mq1=(w,k=1)=>mot('04-question',w,k), tBasQ1=mq1('bas');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tHautR1=mr1('haut'), tCentR1=mr1('cent'), tSoixR1=mr1('Soixante-dix'), tCdR1=mr1('cent',2), tAddR1=mr1("d'additionner");
  const mq2=(w,k=1)=>mot('05-question',w,k), tApprentiQ2=mq2("L'apprenti"), tDitQ2=mq2('dit'), tRaisonQ2=mq2('raison');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tToujoursR2=mr2('toujours'), tSeulementR2=mr2('seulement'), tCarreR2=mr2('carré'), tPencheR2=mr2('penché'), tRienR2=mr2('rien');
  const mA=(w,k=1)=>mot('06-appris',w,k), tOppA=mA('opposés'), tCarreA=mA('carré'), tDroitsA=mA('droits');
  const finTitre=tLucie0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* la cote d'un côté i d'un rectangle (pts dans le sens des aiguilles : dec > 0 = dehors) */
  const cote=(c,P,i,txt,o={})=>{ const a=P[i], b=P[(i+1)%4]; coteFA(c,a[0],a[1],b[0],b[1],txt,{dec:62,taille:56,...o}); };
  const CM=n=>`${n}${NBSP}cm`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tOppA) ecrire(c,`rectangle${NBSP}: côtés opposés égaux`,500,250,62,OR);
      if(T>=tCarreA) ecrire(c,`carré${NBSP}: 4 côtés égaux`,500,400,70,BL);
      if(T>=tDroitsA) ecrire(c,'4 angles droits pour les deux',500,550,62,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ca){ /* 03 : le coussin carré, 40 cm de chaque côté */
      atelierGp70PE(c,{rouleaux:false});
      const l={}; if(T>=tQuarante3) l[2]=1; if(T>=tTrois3) for(let i=0;i<3;i++) if(T>=tTrois3+.3+i*.3) l[i===2?3:i]=1;
      const P=matelasGp70P(c,330,140,360,360,{coul:'#ffd8a8',raie:'#ffc078',lueurs:T>=tEgaux3?l:{}});
      if(T>=tQuarante3) cote(c,P,2,CM(40),{coul:BLEU,vis:zoom(T,tQuarante3,.45)});
      if(T>=tTrois3) [0,1,3].forEach((i,k)=>{ if(T>=tTrois3+.3+k*.3) cote(c,P,i,CM(40),{coul:VERT,vis:zoom(T,tTrois3+.3+k*.3,.45)}); });
      if(T>=tEgaux3&&T<tQuarante3) etiquetteME(c,'un carré : 4 côtés égaux'.replace(' :',NBSP+':'),510,640,56,{z:zoom(T,tEgaux3,.45),coul:BLEU});
      tab.maj(); return; }
    if(T>=op){ /* 01 et 02 : le matelas vu de dessus ; côtés opposés égaux deux par deux ; 190 ≠ 90 */
      atelierGp70PE(c,{rouleaux:false});
      const l={}; if(T>=tHaut1-.4&&T<tQv1) { l[0]=1; l[2]=1; } if(T>=tQv1&&T<pq){ l[1]=1; l[3]=1; }
      if(T>=tFace1&&T<tCent1){ const k=Math.floor((T-tFace1)*2)%2; if(k){ l[1]=1; l[3]=1; } else { l[0]=1; l[2]=1; } }
      const P=matelasGp70P(c,150,160,720,340,{lueurs:l});
      if(T>=tCent1){ cote(c,P,0,CM(190),{coul:BLEU,vis:zoom(T,tCent1,.45)}); cote(c,P,2,CM(190),{coul:BLEU,vis:zoom(T,tHaut1,.45)}); }
      if(T>=tQv1){ cote(c,P,1,CM(90),{coul:VERT,dec:110,vis:zoom(T,tQv1,.45)}); cote(c,P,3,CM(90),{coul:VERT,dec:110,vis:zoom(T,tGauche1,.45)}); }
      if(T<pq&&T>=tOpp1&&T<tCent1) etiquetteME(c,'les côtés opposés',510,330,58,{z:zoom(T,tOpp1,.45),coul:ROSE,lueur:1});
      if(T>=pq){ c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(250,250,520,160);
        if(T>=tDiff2) ecrire(c,'190 ≠ 90',510,330,96,ROUGE); }
      if(T>=pq&&T>=tPas2) etiquetteME(c,'pas les 4 côtés égaux',510,665,52,{z:zoom(T,tPas2,.45),coul:ROUGE});
      tab.maj(); return; }
    /* l'accroche : l'atelier, Lucie coud le bord d'un matelas */
    atelierGp70PE(c);
    c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(320,470,560,40); c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(300,380,560,110,20); c.fill();
    c.fillStyle='#74c0fc'; for(let k=0;k<15;k++) c.fillRect(312+k*36,384,14,102); c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(300,380,560,110,20); c.stroke();
    c.fillStyle='#b5835a'; c.fillRect(280,490,600,24); c.fillRect(300,514,24,90); c.fillRect(836,514,24,90);
    lucieGp70PE(c,960,600,1.0,{T});
    if(T>=tLucie0) etiquetteME(c,'Lucie',960,60,62,{z:zoom(T,tLucie0,.45),coul:BLEU});
    if(T>=tMatel0) etiquetteME(c,'matelassière',520,110,58,{z:zoom(T,tMatel0,.45),coul:ORANGE});
    if(T>=tAiguilles0&&T<tRect0) etiquetteME(c,'de grandes aiguilles',520,240,52,{z:zoom(T,tAiguilles0,.45),coul:VERT});
    if(T>=tRect0) etiquetteME(c,'un rectangle',520,240,60,{z:zoom(T,tRect0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : haut 120 cm, gauche 70 cm, bas ? → en face du haut : 120 cm */
  function question1(c,T){ const enR=T>=r1;
    atelierGp70PE(c,{rouleaux:false});
    const l=enR&&T>=tHautR1&&T<tSoixR1?{0:1,2:1}:{};
    const P=matelasGp70P(c,110,130,360,210,{lueurs:l});
    cote(c,P,0,CM(120),{coul:BLEU}); cote(c,P,3,CM(70),{coul:VERT,dec:108,taille:50});
    if(!enR||T<tCentR1){ if(T>=tBasQ1) cote(c,P,2,'?',{coul:ROSE,taille:64,lueur:1,vis:zoom(T,tBasQ1,.45)}); }
    else cote(c,P,2,CM(120),{coul:VERT,lueur:T<tSoixR1?1:0});
    if(!enR) return;
    if(T>=tHautR1&&T<tSoixR1) etiquetteME(c,`en face${NBSP}: 120${NBSP}cm`,240,540,54,{z:zoom(T,tHautR1,.45),coul:VERT,lueur:1});
    if(T>=tSoixR1) etiquette2Gp70P(c,`✗ 70${NBSP}cm${NBSP}: la largeur,`,"le côté d'à côté",225,500,40,{z:zoom(T,tSoixR1,.45),coul:ROUGE});
    if(T>=tCdR1) etiquetteME(c,`✗ 190 = 120 + 70`,225,640,48,{z:zoom(T,tCdR1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : l'apprenti et sa bulle ; puis le matelas codé deux par deux, le coussin carré */
  function question2(c,T){ const enR=T>=r2;
    atelierGp70PE(c,{rouleaux:false});
    if(!enR){ apprentiGp70PE(c,80,640,1.05);
      if(T>=tDitQ2){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-60,40,560,230,30); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(40,268); c.lineTo(70,320); c.lineTo(100,268); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(42,262,56,10);
        ecrire(c,'« Dans un rectangle,',220,105,44,'#212529'); ecrire(c,'les 4 côtés',220,160,44,'#212529'); ecrire(c,'sont égaux. »',220,215,44,'#212529'); }
      if(T>=tRaisonQ2) etiquetteME(c,`A-t-il raison${NBSP}?`,350,470,50,{z:zoom(T,tRaisonQ2,.45),coul:ROSE,lueur:1});
      return; }
    /* le matelas (rectangle) en haut, codé deux par deux, son étiquette dessous ; le coussin carré au milieu ; le piège en bas */
    const P=matelasGp70P(c,60,35,330,130,{}), tt={t:18};
    traitsGp70P(c,P[0],P[1],1,tt); traitsGp70P(c,P[2],P[3],1,tt); traitsGp70P(c,P[1],P[2],2,tt); traitsGp70P(c,P[3],P[0],2,tt);
    if(T>=tToujoursR2) etiquette2Gp70P(c,'côtés opposés','toujours égaux',225,252,40,{z:zoom(T,tToujoursR2,.45),coul:VERT});
    if(T>=tSeulementR2){ const Q=matelasGp70P(c,170,338,110,110,{coul:'#ffd8a8',raie:'#ffc078'}); for(let i=0;i<4;i++) traitsGp70P(c,Q[i],Q[(i+1)%4],1,{t:18});
      etiquette2Gp70P(c,`4 côtés égaux${NBSP}: seulement`,T>=tCarreR2?"quand c'est un carré":'…',225,530,38,{z:zoom(T,tSeulementR2,.45),coul:BLEU}); }
    if(T>=tPencheR2) etiquette2Gp70P(c,`✗ penché ou pas${NBSP}:`,'rien ne change',225,646,38,{z:zoom(T,tPencheR2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien mesure le côté'),qa(`du bas de ce matelas${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb("L'apprenti de Lucie"),qb(`dit${NBSP}: dans un rectangle,`),qb('les quatre côtés'),qb('sont égaux.'),qb(`A-t-il raison${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[CM(70),tqa('A'),tqa('soixante-dix')],[CM(120),tqa('B'),tqa('vingt')],[CM(190),tqa('C'),tqa('quatre-vingt-dix')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(CM(120),[tCentR1,mr1('centimètres')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['non, pas forcément',tqb('A'),tqb('forcément')],['oui, toujours',tqb('B'),tqb('toujours')],[`oui, s'il<br>est penché`,tqb('C'),tqb('penché')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('côtés opposés toujours égaux',[mr2('côtés'),mr2('opposés'),tToujoursR2,mr2('égaux')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tGauche1+.8,'Côtés égaux,<br>angles droits');
  return { clips,FIN,titre:'Les matelas de la matelassière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,op,pq,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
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
