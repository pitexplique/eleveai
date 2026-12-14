/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 71 : « L'enseigne de l'enseigniste » (micro ce2_figure_construire), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-construire-paysage.json.
   Nora, enseigniste (tablier taché de peinture), trace sur une grande planche un carré de 50 cm de côté à découper.
   La règle graduée : les longueurs ; l'équerre : les angles droits ; côté après côté, puis elle vérifie.
   Q1 : de quoi a-t-elle besoin ? A la règle graduée et l'équerre, B la règle graduée seulement, C le compas seulement → A.
   Q2 : une apprentie trace 4 côtés de 50 cm sans équerre ? A toujours un carré, B 4 côtés égaux, peut-être pas un carré, C un rectangle pas carré → B (un losange).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp71P.
   ============================================================ */

function traitsGp71P(c,A,B,n,{t=26,ecart=16,coul='#e03131',lw=8,u=1}={}){ if(!(u>0)||!n) return;
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-nx*t,y-ny*t); c.lineTo(x+nx*t,y+ny*t); c.stroke(); }
  c.restore(); }
function etiquette2Gp71P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une règle graduée jaune, de longueur w, le bord gradué de (x, y) vers l'angle « a » degrés (sens des maths) */
function regleGp71P(c,x,y,w,a=0,{h=56,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(-a*Math.PI/180); const k=Math.min(1.06,z); c.scale(k,k);
  c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(0,0,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='#5c3d1e'; c.lineWidth=2.5; for(let i=0;i<=50;i++){ const xx=8+i*(w-16)/50, l=i%10===0?24:i%5===0?16:9; c.beginPath(); c.moveTo(xx,0); c.lineTo(xx,l); c.stroke(); }
  c.fillStyle='#5c3d1e'; c.font='800 18px "Segoe UI"'; c.textAlign='center'; c.textBaseline='top'; for(let i=0;i<=5;i++) c.fillText(String(i*10),8+i*(w-16)/5,28);
  c.restore(); }
/* L'atelier : murs, pots de peinture, la grande planche sur des tréteaux (pl = afficher la planche) */
function atelierGp71PE(c,{pots=true}={}){ c.fillStyle='#e6fcf5'; c.fillRect(-100,0,1220,720); c.fillStyle='#ced4da'; c.fillRect(-100,600,1220,120);
  if(pots){ c.fillStyle='#8a5a2b'; c.fillRect(-60,230,420,14);
    ['#e03131','#1c7ed6','#fab005','#2b8a3e','#7048e8'].forEach((col,k)=>{ const x=-40+k*80; c.fillStyle='#adb5bd'; c.fillRect(x,160,60,70); c.fillStyle=col; c.fillRect(x,160,60,22); c.fillRect(x+10,182,10,30); }); } }
/* La planche (bois clair) de (x, y), w × h, sur deux tréteaux */
function plancheGp71PE(c,x,y,w,h){ c.fillStyle='#8a5a2b'; for(const xx of [x+40,x+w-80]){ c.fillRect(xx,y+h,16,600-y-h); c.fillRect(xx+30,y+h,16,600-y-h); }
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+10,y+12,w,h); c.fillStyle='#f3d19c'; c.fillRect(x,y,w,h); c.strokeStyle='#c08a4a'; c.lineWidth=3;
  for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(x,y+k*h/6); c.lineTo(x+w,y+k*h/6+6); c.stroke(); } c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.strokeRect(x,y,w,h); }
/* NORA, l'enseigniste : bandeau, tablier taché de peinture, un pinceau */
function noraGp71PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.fillRect(-44,-170,36,170); c.fillRect(8,-170,36,170);
  c.fillStyle='#f08c00'; c.beginPath(); c.roundRect(-70,-400,140,250,30); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-52,-350,104,250,14); c.fill();
  [['#e03131',-20,-300],['#1c7ed6',22,-260],['#2b8a3e',-10,-200],['#fab005',26,-160],['#7048e8',-28,-140]].forEach(([col,a,b])=>{ c.fillStyle=col; c.beginPath(); c.arc(a,b,10,0,7); c.fill(); });
  const lv=Math.sin(T*2.4)*10; c.strokeStyle='#f08c00'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-120,-300); c.lineTo(-170,-330+lv); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(100,-290); c.lineTo(80,-220); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-172,-332+lv,18,0,7); c.arc(80,-218,18,0,7); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(-176,-330+lv); c.lineTo(-230,-390+lv); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(-234,-394+lv,9,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-486,54,Math.PI*1.0,Math.PI*2.0); c.fill(); c.fillStyle='#e03131'; c.fillRect(-52,-500,104,14);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-468,6,0,7); c.arc(18,-468,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['construire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.895,'01-liste':10.11,'02-etapes':10.425,'03-verifier':4.595,'04-question':16.73,'04b-reponse':12.7,
    '05-question':21.145,'05b-reponse':12.94,'06-appris':9.435,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-liste':1.2,'02-etapes':1.2,'03-verifier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,li,et,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tNora0=m0('Nora'), tEns0=m0('enseigniste'), tEnseignes0=m0('enseignes'), tCarre0=m0('carré');
  const m1=(w,k=1)=>mot('01-liste',w,k), tCarre1=m1('carré'), tCinq1=m1('cinquante'), tDeux1=m1('deux'), tRegle1=m1('règle'), tAngles1=m1('angles'), tEquerre1=m1("l'équerre");
  const m2=(w,k=1)=>mot('02-etapes',w,k), tTrace2=m2('trace'), tRegle2=m2('règle'), tBout2=m2('bout'), tDroit2=m2('droit'), tMesure2=m2('mesure'), tContinue2=m2('continue'), tQuatrieme2=m2("jusqu'au");
  const m3=(w,k=1)=>mot('03-verifier',w,k), tVerifie3=m3('vérifie'), tCotes3=m3('côtés'), tDroits3=m3('droits');
  const mq1=(w,k=1)=>mot('04-question',w,k), tBesoinQ1=mq1('besoin');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tLongueurs1=mr1('longueurs'), tDroits1=mr1('droits'), tSeule1=mr1('seule'), tPencher1=mr1('pencher'), tCompas1=mr1('compas'), tCercles1=mr1('cercles');
  const mq2=(w,k=1)=>mot('05-question',w,k), tApprentieQ2=mq2('apprentie'), tCinqQ2=mq2('cinquante'), tSansQ2=mq2('sans');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tEgaux2=mr2('égaux'), tSans2=mr2('sans'), tPencher2=mr2('pencher'), tLosange2=mr2('losange'), tOublie2=mr2('oublie');
  const mA=(w,k=1)=>mot('06-appris',w,k), tLongueursA=mA('longueurs'), tDroitsA=mA('droits'), tVerifieA=mA('vérifie');
  const finTitre=tNora0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const CM=n=>`${n}${NBSP}cm`;
  /* le carré de la leçon : A (300, 560) → B (700, 560) → C (700, 160) → D (300, 160) */
  const SQ=[[310,506],[710,506],[710,106],[310,106]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tLongueursA) ecrire(c,`la règle graduée${NBSP}: les longueurs`,500,250,58,OR);
      if(T>=tDroitsA) ecrire(c,`l'équerre${NBSP}: les angles droits`,500,400,62,BL);
      if(T>=tVerifieA) ecrire(c,'je vérifie à la fin',500,550,70,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=et){ /* 02 et 03 : côté après côté, la règle puis l'équerre ; on vérifie */
      atelierGp71PE(c,{pots:false}); plancheGp71PE(c,180,16,660,560);
      const tc=[tTrace2,tMesure2,tContinue2,tQuatrieme2+.6], fin2=ve;
      const u=i=>T>=tc[i]?Math.min(1,entreE(T,tc[i],tc[i]+.9)):0;
      for(let i=0;i<4;i++){ const a=SQ[i], b=SQ[(i+1)%4], v=u(i); if(v<=0) continue; c.strokeStyle='#212529'; c.lineWidth=10; c.lineCap='round';
        c.beginPath(); c.moveTo(...a); c.lineTo(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v); c.stroke(); }
      /* la règle posée le long du côté en cours, l'équerre au bout */
      const enCours=T<fin2?(T>=tQuatrieme2+.6?3:T>=tContinue2?2:T>=tMesure2?1:0):-1;
      if(enCours>=0&&T>=tTrace2){ const a=SQ[enCours], b=SQ[(enCours+1)%4], ang=Math.atan2(-(b[1]-a[1]),b[0]-a[0])*180/Math.PI;
        const n=[(b[1]-a[1])/400,-(b[0]-a[0])/400]; regleGp71P(c,a[0]-n[0]*4,a[1]-n[1]*4,400,ang,{h:-56}); }
      const codes=[[1,tBout2],[2,tContinue2+.9],[3,tQuatrieme2+1.4],[0,ve-.4]];
      codes.forEach(([i,t])=>{ if(T>=t) codeFA(c,SQ[i],SQ[(i+3)%4],SQ[(i+1)%4],{t:44,lw:7,u:entreE(T,t,t+.4),lueur:T>=ve&&T>=tDroits3?1:0}); });
      if(T>=tBout2&&T<tMesure2) equerreFA(c,SQ[1][0],SQ[1][1],{a:180,sens:-1,L1:260,L2:220,lueurCoin:1});
      [[0,tRegle2],[1,tMesure2+.5],[2,tContinue2+.9],[3,tQuatrieme2+1.4]].forEach(([i,t])=>{ if(T>=t){ const a=SQ[i], b=SQ[(i+1)%4]; coteFA(c,a[0],a[1],b[0],b[1],CM(50),{dec:i%2?-140:-68,taille:44,vis:zoom(T,t,.45),coul:BLEU}); } });
      if(T>=ve){ for(let i=0;i<4;i++) if(T>=tCotes3) traitsGp71P(c,SQ[i],SQ[(i+1)%4],1,{t:18});
        if(T>=tVerifie3) etiquetteME(c,T>=tDroits3?'je vérifie : 4 côtés, 4 angles droits'.replace(' :',NBSP+':'):'je vérifie'+NBSP+':',510,676,46,{z:zoom(T,tVerifie3,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }
    if(T>=li){ /* 01 : la liste */
      atelierGp71PE(c,{pots:false});
      if(T>=tCarre1){ figureFA(c,rectPtsFA(-40,60,170,170),{coul:'#ffd8a8',trait:'#e67700',lw:9,z:zoom(T,tCarre1,.4)}); ecrire(c,`un carré de ${CM(50)} de côté`,640,145,58*zoom(T,tCinq1,.4),'#212529'); }
      if(T>=tRegle1){ regleGp71P(c,-60,300,240,0,{z:zoom(T,tRegle1,.4)}); ecrire(c,`les côtés${NBSP}: la règle graduée`,650,330,54*zoom(T,tRegle1,.4),BLEU); }
      if(T>=tEquerre1){ equerreFA(c,-40,620,{a:0,sens:1,L1:230,L2:170,z:zoom(T,tEquerre1,.4),lueurCoin:1}); ecrire(c,`les angles droits${NBSP}: l'équerre`,650,520,54*zoom(T,tEquerre1,.4),ROUGE); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, Nora, la planche, la règle et l'équerre */
    atelierGp71PE(c); plancheGp71PE(c,120,330,520,150);
    regleGp71P(c,160,360,360,0); equerreFA(c,420,470,{a:0,sens:1,L1:200,L2:90});
    noraGp71PE(c,880,600,1.0,{T});
    if(T>=tNora0) etiquetteME(c,'Nora',880,60,62,{z:zoom(T,tNora0,.45),coul:BLEU});
    if(T>=tEns0) etiquetteME(c,'enseigniste',560,80,58,{z:zoom(T,tEns0,.45),coul:ORANGE});
    if(T>=tCarre0) etiquetteME(c,'un carré à découper',380,560,54,{z:zoom(T,tCarre0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : la règle graduée, l'équerre, le compas sur la planche */
  function question1(c,T){ const enR=T>=r1;
    atelierGp71PE(c,{pots:false}); plancheGp71PE(c,-60,60,560,500);
    regleGp71P(c,-30,165,420,0); const seule=enR&&T>=tSeule1&&T<tCompas1;
    if(!seule){ equerreFA(c,-20,470,{a:0,sens:1,L1:230,L2:180,lueurCoin:enR&&T>=tDroits1?1:0}); compasFA(c,300,470,110,{a:0,h:170}); }
    if(!enR){ if(T>=tBesoinQ1) etiquetteME(c,`de quoi a-t-elle besoin${NBSP}?`,220,640,46,{z:zoom(T,tBesoinQ1,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tLongueurs1&&T<tSeule1) etiquetteME(c,`la règle${NBSP}: les longueurs`,220,105,44,{z:zoom(T,tLongueurs1,.45),coul:BLEU});
    if(T>=tDroits1&&T<tSeule1) etiquetteME(c,`l'équerre${NBSP}: les angles droits`,220,640,44,{z:zoom(T,tDroits1,.45),coul:VERT});
    if(T>=tSeule1&&T<tCompas1){ figureFA(c,[[60,560],[300,560],[380,330],[140,330]],{coul:'rgba(255,255,255,.85)',trait:ROUGE,lw:9});
      etiquetteME(c,'✗ la règle seule : ça penche'.replace(' :',NBSP+':'),223,655,40, /* HD : loin du panneau */{z:zoom(T,tSeule1,.45),coul:ROUGE}); }
    if(T>=tCompas1) etiquetteME(c,'✗ le compas : des cercles'.replace(' :',NBSP+':'),220,640,46,{z:zoom(T,tCompas1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : l'apprentie trace 4 côtés de 50 cm sans équerre ; la figure penche : un losange */
  function question2(c,T){ const enR=T>=r2;
    atelierGp71PE(c,{pots:false});
    const pen=enR&&T>=tSans2?douxE(entreE(T,tSans2,tPencher2+.4))*28:0, s=330, t=(90-pen)*Math.PI/180;
    const O=[-10,520], P=[[O[0],O[1]],[O[0]+s,O[1]],[O[0]+s+s*Math.cos(t),O[1]-s*Math.sin(t)],[O[0]+s*Math.cos(t),O[1]-s*Math.sin(t)]];
    figureFA(c,P,{coul:'#f3d19c',trait:'#212529',lw:10,z:zoom(T,tApprentieQ2,.45)});
    if(T>=tCinqQ2) for(let i=0;i<4;i++) traitsGp71P(c,P[i],P[(i+1)%4],1,{t:28});
    if(T>=tCinqQ2) coteFA(c,...P[0],...P[1],CM(50),{dec:-72, /* HD : décollé de l'étiquette ✗ */taille:46,coul:BLEU});
    if(!enR){ if(T>=tSansQ2) etiquetteME(c,'sans équerre',200,90,52,{z:zoom(T,tSansQ2,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tEgaux2&&T<tLosange2) etiquetteME(c,'4 côtés égaux, oui',200,90,50,{z:zoom(T,tEgaux2,.45),coul:BLEU});
    if(T>=tLosange2) etiquette2Gp71P(c,'angles pas droits :'.replace(' :',NBSP+':'),'un losange',200,90,44,{z:zoom(T,tLosange2,.45),coul:VERT,lueur:1});
    if(T>=tOublie2) etiquetteME(c,'✗ A oublie les angles',200,668,42,{z:zoom(T,tOublie2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Pour construire ce carré,'),qa('de quoi Nora'),qa(`a-t-elle besoin${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Une apprentie trace'),qb('quatre côtés de cinquante'),qb('centimètres, sans équerre.'),qb(`Qu'obtient-elle à coup${NBSP}sûr${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[["la règle graduée<br>et l'équerre",tqa('A'),tqa("l'équerre")],['la règle graduée<br>seulement',tqa('B'),tqa('seulement')],['le compas<br>seulement',tqa('C'),tqa('seulement',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE("la règle et l'équerre",[mr1('La'),mr1('règle'),mr1("l'équerre"),mr1("l'équerre"),mr1("l'équerre")])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['toujours<br>un carré',tqb('A'),tqb('carré')],['4 côtés égaux,<br>peut-être pas<br>un carré',tqb('B'),tqb('carré',2)],['un rectangle<br>pas carré',tqb('C'),tqb('carré',3)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('quatre côtés égaux',[mr2('Quatre'),mr2('côtés'),tEgaux2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,ve+1,'Construire<br>un carré');
  return { clips,FIN,titre:"L'enseigne de l'enseigniste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,li,et,ve,q1,r1,q2,r2,ap,f],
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
