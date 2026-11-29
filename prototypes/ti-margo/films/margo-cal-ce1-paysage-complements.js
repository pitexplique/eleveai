/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 10 : « Les chaises du spectacle » (micro ce1_calcul_complements_100), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-complements-paysage.json.
   Il faut 100 chaises, 64 sont installées : 64 → 70, 6 ; 70 → 100, 30 ; 6 + 30 = 36 ; 64 + 36 = 100.
   Questions : 47 → 50 → B (3) ; 340 → 400 (3 plaques et 4 barres ; 6 barres de plus = une plaque) → A (60). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un bond (arc) sur une droite, de xa à xb, à la hauteur y ; u (0 → 1) le trace ; txt écrit au sommet */
function bondE_cp(c,xa,xb,y,h,u,coul,txt='',tz=1,r=40){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let s=0;s<=30*u;s++){ const v=s/30; c.lineTo(xa+(xb-xa)*v,y-h*Math.sin(Math.PI*v)); } c.stroke(); c.lineCap='butt';
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(xb,y); c.lineTo(xb-16,y-26); c.lineTo(xb+10,y-24); c.closePath(); c.fill(); }
  if(txt&&tz>0) rondNombreE(c,txt,(xa+xb)/2,y-h-8,r,{z:tz,coul}); }

/* Une chaise vue de FACE, grande et contrastée sur le fond violet : dossier et assise pleins, colorés, bordés de blanc, pieds courts ; (x, yBas) ; ≈ 76 × 40 px */
function chaiseFace_cmp(c,x,yBas,coul,z=1){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  c.strokeStyle='#f1f3f5'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-28,-8); c.lineTo(-28,0); c.moveTo(28,-8); c.lineTo(28,0); c.moveTo(-24,-26); c.lineTo(-24,-20); c.moveTo(24,-26); c.lineTo(24,-20); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#ffffff'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-40,64,16,5); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-38,-21,76,13,4); c.fill(); c.stroke(); c.lineCap='butt'; c.restore(); }
/* Une droite graduée dont les nombres sont écrits assez BAS pour ne pas toucher les traits : labels = les nombres écrits */
function droiteG_cmp(c,x0,dx,y,n0,n1,labels,{hi={},z=1,taille=64}={}){ const X=n=>x0+(n-n0)*dx; if(z<=0) return X;
  c.globalAlpha=Math.min(1,z); c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.moveTo(X(n0)-30,y); c.lineTo(X(n1)+30,y); c.stroke();
  for(let n=n0;n<=n1;n++){ const g=labels.includes(n); c.lineWidth=g?6:4; c.beginPath(); c.moveTo(X(n),y-(g?18:12)); c.lineTo(X(n),y+(g?18:12)); c.stroke();
    if(g) ecrire(c,String(n),X(n),y+24+taille*.5,taille,hi[n]||CRAIE.blanc); }
  c.globalAlpha=1; return X; }

FILMS['complements']=function(outils){
  const DUR={'00-accroche':12.69,'01-dizaine':5.89,'02-centaine':4.57,'03-total':9.015,'04-question':11.545,'04b-reponse':7.75,
    '05-question':13.855,'05b-reponse':10.455,'06-appris':6.44,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dizaine':1,'02-centaine':1,'03-total':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dz,ct,to,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAide=m0("J'aide"), tSpectacle=m0('spectacle'), tCent0=m0('cent'), t64_0=m0('soixante-quatre'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-dizaine',w,n), tDizaine=m1('dizaine'), t64a=m1('soixante-quatre'), t70a=m1('soixante-dix'), t6a=m1('six');
  const m2=(w,n=1)=>mot('02-centaine',w,n), tCentaine=m2('centaine'), t70b=m2('soixante-dix'), t100b=m2('cent'), t30b=m2('trente');
  const m3=(w,n=1)=>mot('03-total',w,n), tSix3=m3('Six'), tP3=m3('plus'), t30c=m3('trente'), t36a=m3('trente-six'), t36b=m3('trente-six',2),
    t64c=m3('Soixante-quatre'), tP3b=m3('plus',2), t36c=m3('trente-six',3), tEg3=m3('égale'), t100c=m3('cent');
  const mq1=(w,n=1)=>mot('04-question',w,n), t47Q=mq1('quarante-sept'), tAQ=mq1('à'), t50Q=mq1('cinquante'), tManqueQ=mq1('manque');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tS1=mr1('Sept'), tP1=mr1('plus'), t3a=mr1('trois'), t10=mr1('dix'), t47r=mr1('quarante-sept'), tP1b=mr1('plus',2), t3b=mr1('trois',2), t50r=mr1('cinquante');
  const mq2=(w,n=1)=>mot('05-question',w,n), t340Q=mq2('quarante'), tAQ2=mq2('à'), t400Q=mq2('cents'), tManqueQ2=mq2('manque');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tQd=mr2('Quatre'), tP2=mr2('plus'), tSixd=mr2('six'), tDixd=mr2('dix'), tUne=mr2('une'), tCentaine2=mr2('centaine'),
    t340r=mr2('quarante'), tP2b=mr2('plus',2), t60r=mr2('soixante'), t400r=mr2('cents');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAide-.08;

  /* la salle : la scène en haut, 10 rangées de 10 places ; 64 chaises installées, 36 places vides */
  function salle(c,T){ c.fillStyle='#3b2f4a'; c.fillRect(0,0,1056,720);
    c.fillStyle='#c92a2a'; c.fillRect(0,0,1056,26);
    const CX=i=>78+i*90+(i>=5?46:0), CY=j=>200+j*56;
    const vide=(x,y,a)=>{ c.strokeStyle=`rgba(255,212,59,${a})`; c.lineWidth=4; c.setLineDash([9,6]); c.strokeRect(x-37,y-40,74,40); c.setLineDash([]); };
    for(let n=0;n<100;n++){ const i=n%10, j=Math.floor(n/10), x=CX(i), y=CY(j);
      if(n<64){ const t=t64_0+j*.08; if(T<t) { if(T>=tCent0) vide(x,y,.6); continue; }
        chaiseFace_cmp(c,x,y,['#339af0','#ff922b','#40c057','#f06595'][j%4],zoom(T,t,.4)); }
      else if(T>=tCent0) vide(x,y,T>=tCombien0?.6+.3*Math.sin(T*4):.6); } }

  /* la droite des nombres 60 → 100 */
  const X=n=>84+(n-60)*22, DY=470;
  function droite(c,T){ droiteG_cmp(c,X(60),22,DY,60,100,[60,64,70,80,90,100],{taille:60,hi:{64:CRAIE.jaune,70:CRAIE.r1,100:CRAIE.ok}});
    bondE_cp(c,X(64),X(70),DY,100,entreE(T,t64a,t70a),CRAIE.r1,'6',zoom(T,t6a,.5),54);
    bondE_cp(c,X(70),X(100),DY,170,entreE(T,t70b,t100b),CRAIE.r0,'30',zoom(T,t30b,.5),58); }

  /* question 1 : 47 → 50 */
  const XQ=n=>95+(n-47)*110;
  function question1(c,T){ const rep=T>=r1;
    droiteG_cmp(c,XQ(47),110,450,47,50,[47,48,49,50],{taille:62,hi:{47:CRAIE.jaune,50:CRAIE.ok},z:zoom(T,t47Q,.4)});
    if(T>=tManqueQ&&!rep) bondE_cp(c,XQ(47),XQ(50),450,140,entreE(T,tManqueQ,tManqueQ+.6),CRAIE.jaune,'?',zoom(T,tManqueQ+.6,.5),58);
    if(rep){ [[47,48],[48,49],[49,50]].forEach(([a,b],k)=>bondE_cp(c,XQ(a),XQ(b),450,80,entreE(T,t3a+k*.2,t3a+k*.2+.2),CRAIE.ok));
      if(T>=t3a) rondNombreE(c,'3',XQ(48.5),290,58,{z:zoom(T,t3a+.6,.5),coul:CRAIE.ok}); }
    bandeauE(c,250,80,470,104,rep?1:entreE(T,t47Q-.2,t47Q+.1));
    if(!rep||T<t47r) formuleM(c,T,250,80,['47','→','50',':','?'],[t47Q,tAQ,t50Q,tManqueQ,tManqueQ],70,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
    else formuleM(c,T,250,80,['47','+','3','=','50'],[t47r,tP1b,t3b,t50r,t50r],70,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
    if(rep&&T>=tS1){ bandeauE(c,255,630,470,104,entreE(T,tS1-.2,tS1+.1)); formuleM(c,T,255,630,['7','+','3','=','10'],[tS1,tP1,t3a,t10,t10],80,[CRAIE.r0,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); } }

  /* question 2 : 340 → 400 ; 3 plaques et 4 barres ; 6 barres de plus = 10 barres = une plaque */
  function question2(c,T){ const rep=T>=r2;
    materielE(c,20,300,14,3,0,0,{zp:i=>rep?1:zoom(T,t340Q+i*.1,.4)});
    const plaque=rep&&T>=tCentaine2;
    if(!plaque){ costumeE(c,26,500,15,rep?10:4,0,{zb:i=>i<4?(rep?1:zoom(T,t340Q+.3+i*.08,.4)):zoom(T,tSixd+(i-4)*.08,.4),
      lb:i=>rep&&(T>=tDixd||(i<4&&T>=tQd&&T<tP2)||(i>=4&&T>=tSixd&&T<tDixd))?.8:0}); }
    else plaqueCentE(c,96,500,14,zoom(T,tCentaine2,.5),T<t340r?.8:0);
    const pastille=(txt,t,coul)=>{ const z=zoom(T,t,.5); if(z<=0) return; bandeauE(c,400,420,180*Math.min(1,z),104,Math.min(1,z)); ecrire(c,txt,400,422,76*Math.min(1.1,z),coul); };
    if(T>=t340Q&&!rep) pastille('340',t340Q,CRAIE.jaune);
    if(rep&&T>=t400r) pastille('400',t400r,CRAIE.ok);
    if(T>=tManqueQ2&&!rep) ecrire(c,'?',270,420,120*zoom(T,tManqueQ2,.5),CRAIE.jaune);
    bandeauE(c,258,80,510,104,rep?1:entreE(T,t340Q-.2,t340Q+.1));
    if(!rep||T<t340r) formuleM(c,T,258,80,['340','→','400',':','?'],[t340Q,tAQ2,t400Q,tManqueQ2,tManqueQ2],62,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
    else formuleM(c,T,258,80,['340','+','60','=','400'],[t340r,tP2b,t60r,t400r,t400r],62,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
    if(rep&&T>=tQd){ bandeauE(c,262,630,510,100,entreE(T,tQd-.2,tQd+.1));
      if(T<tUne) formuleM(c,T,262,630,['4 d','+','6 d','=','10 d'],[tQd,tP2,tSixd,tDixd,tDixd],56,[CRAIE.r1,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r1]);
      else formuleM(c,T,262,630,['10 d','=','1 c'],[tUne,tUne,tCentaine2],72,[CRAIE.r1,CRAIE.blanc,CRAIE.r2]); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[['1.',"je vais d'abord à la dizaine",mA('Je')],['2.','puis à la centaine',mA('Puis')],['3.',"j'ajoute les bonds",mA("J'ajoute")]];
      L.forEach(([n,s,t],k)=>{ if(T<t) return; const y=220+k*150; ecrire(c,n,110,y,66*zoom(T,t,.4),CRAIE.jaune); ecrire(c,s,150,y,60*zoom(T,t,.12),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }

    if(T<dz){ salle(c,T);
      if(T>=tCent0){ bandeauE(c,410,80,800,120,entreE(T,tCent0-.2,tCent0+.1)); ecrire(c,'il faut 100 chaises',410,80,80*zoom(T,tCent0,.4),CRAIE.ok); }
      if(T>=t64_0) rondNombreE(c,'64',882,80,60,{z:zoom(T,t64_0,.5)});
      if(T>=tCombien0) ecrire(c,'?',1003,80,116*zoom(T,tCombien0,.5),CRAIE.jaune);
      tab.maj(); return; }
    droite(c,T);
    if(T<to){
      if(T>=tDizaine&&T<ct){ bandeauE(c,528,80,560,104,entreE(T,tDizaine-.2,tDizaine+.1)); ecrire(c,'à la dizaine',528,80,72*zoom(T,tDizaine,.4),CRAIE.r1); }
      if(T>=tCentaine){ bandeauE(c,528,80,580,104,entreE(T,tCentaine-.2,tCentaine+.1)); ecrire(c,'à la centaine',528,80,72*zoom(T,tCentaine,.4),CRAIE.r0); }
    } else {
      bandeauE(c,528,80,520,104,1); formuleM(c,T,528,80,['6','+','30','=','36'],[tSix3,tP3,t30c,t36a,t36a],84,[CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      if(T>=t64c){ bandeauE(c,528,640,620,96,entreE(T,t64c-.2,t64c+.1)); formuleM(c,T,528,640,['64','+','36','=','100'],[t64c,tP3b,t36c,t100c,t100c],76,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('De 47 à 50, il manque…',[mq1('De'),t47Q,tAQ,t50Q,mq1('il'),tManqueQ])],pause:pause1,
      choix:[['7',tqa('A'),tqa('sept')],['3',tqa('B'),tqa('trois')],['13',tqa('C'),tqa('treize')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('47 + 3 = 50',[t47r,tP1b,t3b,t50r,t50r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('De 340 à 400, il manque…',[mq2('De'),t340Q,tAQ2,t400Q,mq2('il'),tManqueQ2])],pause:pause2,
      choix:[['60',tqb('A'),tqb('soixante')],['160',tqb('B'),tqb('soixante',2)],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('340 + 60 = 400',[t340r,tP2b,t60r,t400r,t400r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-centaine')-.3,'64 → 100 :<br>il manque<br>combien ?');
  return { clips,FIN,titre:'Les chaises du spectacle',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dz,ct,to,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t100c&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
