/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 05 : « La toile de la brodeuse » (micro ce1_reperage_cases_noeuds), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-cases-noeuds-paysage.json.
   Inès, la brodeuse (bobines, tambour à broder, aiguille). Case = le petit carré (on la colorie, une croix brodée dedans) ;
   nœud = là où deux traits se croisent (point rouge, l'aiguille s'y pique). Compter : 5 + 5 + 5 = 15 cases.
   Q1 : la perle sur un nœud → B. Q2 : deux lignes de quatre cases → 4 + 4 = 8 (A). Questions et réponses à x < 512. Ceinture blanche.
   Le quadrillage commun quadrillageRD sert sans lettres ni nombres (lettres:false, nombres:false).
   ============================================================ */

/* L'atelier de broderie : mur rose pâle, étagère de bobines */
function atelierRd5PE(c,{bobines=true}={}){ c.fillStyle='#fff0f6'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ffdeeb'; for(let x=-170;x<1230;x+=80) c.fillRect(x,-40,30,680); c.fillStyle='#c08552'; c.fillRect(-170,640,1396,160);
  if(!bobines) return; c.fillStyle='#a0703f'; c.fillRect(600,90,420,16);
  ['#e03131','#fab005','#40c057','#1c7ed6','#be4bdb','#fd7e14','#12b886'].forEach((co,k)=>bobineRd5PE(c,630+k*58,90,co)); }
/* Une bobine de fil posée : (x, yBas) */
function bobineRd5PE(c,x,yBas,coul){ c.fillStyle='#e9c46a'; c.fillRect(x-22,yBas-8,44,8); c.fillRect(x-22,yBas-62,44,8); c.fillStyle=coul; c.fillRect(x-16,yBas-54,32,46);
  c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=2; for(let y=yBas-50;y<yBas-8;y+=7){ c.beginPath(); c.moveTo(x-16,y); c.lineTo(x+16,y+3); c.stroke(); } }
/* Le tambour à broder : un cercle de bois, une fleur brodée dedans */
function tambourRd5PE(c,x,y,r){ c.fillStyle='#fff8f0'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#a0703f'; c.lineWidth=r*.12; c.stroke();
  c.fillStyle='#f06595'; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.arc(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3,r*.18,0,7); c.fill(); }
  c.fillStyle='#fab005'; c.beginPath(); c.arc(x,y,r*.16,0,7); c.fill(); }
/* Une croix brodée dans une case (points de fil) : (x, y) = le centre, s = le côté de la case, u = 0 → 1 */
function croixBrodeeRd5PE(c,x,y,s,u=1,coul='#e03131'){ if(u<=0) return; const d=s*.32; c.strokeStyle=coul; c.lineWidth=s*.09; c.lineCap='round';
  const v1=Math.min(1,u*2), v2=Math.max(0,u*2-1);
  c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x-d+2*d*v1,y-d+2*d*v1); c.stroke(); if(v2>0){ c.beginPath(); c.moveTo(x+d,y-d); c.lineTo(x+d-2*d*v2,y-d+2*d*v2); c.stroke(); } }
/* Une aiguille (avec son fil) qui pique vers (x, y) ; p = 0 (haut) → 1 (piquée) */
function aiguilleRd5PE(c,x,y,p){ const L=150, yh=y-40-(1-p)*70; c.strokeStyle='#868e96'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x+L*.45,yh-L*.85); c.lineTo(x+6,yh+30*p); c.stroke();
  c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.ellipse(x+L*.43,yh-L*.8,2,6,.5,0,7); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(x+L*.45,yh-L*.85); c.quadraticCurveTo(x+L*.9,yh-L*.9,x+L,yh-L*.4); c.stroke(); }
/* Une perle ronde, avec un reflet */
function perleRd5PE(c,x,y,r,coul,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*2,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.28,0,7); c.fill(); }
/* INÈS, la brodeuse : cheveux noirs en tresse, robe bleue, un tablier à poche, l'aiguille levée */
function brodeuseRd5PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle=PEAU; c.fillRect(-24,-60,16,50); c.fillRect(8,-60,16,50);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,30,16,6); c.roundRect(4,-16,30,16,6); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-46,-252); c.lineTo(46,-252); c.lineTo(64,-56); c.lineTo(-64,-56); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-34,-200,68,130,10); c.fill(); c.fillStyle='#f06595'; c.beginPath(); c.roundRect(-20,-130,40,30,6); c.fill();
  const hd=[92,-232+Math.sin(T*3)*6];
  c.strokeStyle='#1c7ed6'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-236); c.lineTo(-62,-180); c.lineTo(-36,-140); c.stroke();
  c.beginPath(); c.moveTo(40,-236); c.lineTo(hd[0],hd[1]); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-36,-140,11,0,7); c.arc(hd[0],hd[1],11,0,7); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(hd[0],hd[1]-8); c.lineTo(hd[0]+8,hd[1]-50); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=2; c.beginPath(); c.moveTo(hd[0]+8,hd[1]-48); c.quadraticCurveTo(hd[0]+40,hd[1]-30,hd[0]+30,hd[1]+20); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-298,36,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(-36,-250,12,40,.2,0,7); c.fill();
  c.beginPath(); c.ellipse(-12,-288,4,5,0,0,7); c.ellipse(12,-288,4,5,0,0,7); c.fill();
  c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Faire briller les deux traits qui se croisent sur le nœud (i, j) d'un quadrillage G */
function traitsNoeudRd5PE(c,G,i,j,l){ if(l<=0) return; const x=G.x+i*G.s, y=G.y+(G.rows-j)*G.s;
  c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,l)})`; c.lineWidth=14; c.lineCap='round';
  c.beginPath(); c.moveTo(G.x,y); c.lineTo(G.x+G.cols*G.s,y); c.moveTo(x,G.y); c.lineTo(x,G.y+G.rows*G.s); c.stroke(); }

FILMS['cases-noeuds']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.16,'01-case':5.89,'02-noeud':6.76,'03-compter':10.515,'04-question':10.195,'04b-reponse':11.775,
    '05-question':15.41,'05b-reponse':6.56,'06-appris':8.61,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-case':1.2,'02-noeud':1.2,'03-compter':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,no,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local : la zone visible du tableau va de x ≈ −170 à 1226 ; on agrandit (×1,2), les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tInes0=m0('Inès'), tBrode0=m0('brode'), tFil0=m0('fil'), tToile0=m0('toile'), tQuad0=m0('quadrillage');
  const m1=(w,n=1)=>mot('01-case',w,n), tCarre1=m1('carré'), tCase1=m1('case'), tCroix1=m1('croix');
  const m2=(w,n=1)=>mot('02-noeud',w,n), tTraits2=m2('traits'), tCroisent2=m2('croisent'), tNoeud2=m2('nœud'), tPoint2=m2('point'), tPique2=m2('pique'), tAig2=m2('aiguille');
  const m3=(w,n=1)=>mot('03-compter',w,n), tLigne3=m3('ligne'), tC3=[m3('cinq'),m3('cinq',2),m3('cinq',3),m3('cinq',4)], tTroisL3=m3('trois'), tPlus3=[m3('plus'),m3('plus',2)], tEgale3=m3('égale'), tQuinze3=m3('quinze');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPerleQ1=mq1('perle'), tLaquelleQ1=mq1('Laquelle'), tAQ1=apres('04-question','A',tLaquelleQ1), tBQ1=mq1('B'), tCQ1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tCroisent1r=mr1('croisent'), tNoeud1r=mr1('nœud'), tA1r=apres('04b-reponse','A',tNoeud1r), tCase1r=mr1('case'),
    tC1r=apres('04b-reponse','C',tCase1r), tTrait1r=mr1('trait'), tCrois1r=mr1('croisement');
  const mq2=(w,n=1)=>mot('05-question',w,n), tMorceauQ2=mq2('morceau'), tDeuxQ2=mq2('deux'), tQuatreQ2=mq2('quatre'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tQuatre2r=mr2('Quatre'), tDeux2r=mr2('deux'), tQ2r=mr2('quatre',2), tPlus2r=mr2('plus'), tQ3r=mr2('quatre',3), tHuit2r=mr2('huit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCaseA=mA('case'), tColorieA=mA('colorie'), tNoeudA=mA('nœud'), tCroisentA=mA('croisent'), tMarqueA=mA('marque');
  const finTitre=tInes0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const TOILE={fond:'#fffaf0',trait:'#868e96',lettres:false,nombres:false};
  const eq=(c,parts,x,y,taille,T)=>{ c.font=`800 ${taille}px "Segoe UI"`; parts.forEach(([t,s,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille*zoom(T,t,.4),coul||'#212529'); x+=w+taille*.3; }); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tCaseA-.2){ const G={x:120,y:150,s:100,cols:3,rows:2}; quadrillageRD(c,G,{...TOILE,fond:'#f8f9fa',z:zoom(T,tCaseA-.2,.4),cases:{B1:{coul:'#ffd43b',u:entreE(T,tColorieA,tColorieA+.4)}}});
        ecrire(c,'case :',270,420,48*zoom(T,tCaseA,.4),CRAIE.jaune); ecrire(c,'un petit carré',270,478,48*zoom(T,tCaseA,.4),CRAIE.jaune); if(T>=tColorieA) ecrire(c,'je la colorie',270,548,48*zoom(T,tColorieA,.4),CRAIE.blanc); }
      if(T>=tNoeudA-.2){ const G={x:630,y:150,s:100,cols:3,rows:2}; quadrillageRD(c,G,{...TOILE,fond:'#f8f9fa',z:zoom(T,tNoeudA-.2,.4),noeuds:[[2,1,entreE(T,tMarqueA,tMarqueA+.4)]]});
        ecrire(c,'nœud : là où',780,420,42*zoom(T,tNoeudA,.4),CRAIE.faux); if(T>=tCroisentA) ecrire(c,'deux traits se croisent',780,478,42*zoom(T,tCroisentA,.4),CRAIE.faux);
        if(T>=tMarqueA) ecrire(c,"je le marque d'un point",780,548,42*zoom(T,tMarqueA,.4),CRAIE.blanc); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : deux lignes de quatre cases */
      atelierRd5PE(c,{bobines:false}); const enR=T>=r2, G={x:50,y:200,s:100,cols:4,rows:2};
      const lig=enR&&T>=tQuatre2r?(T<tQ3r?{j:2,u:1}:{j:1,u:1}):null;
      quadrillageRD(c,G,{...TOILE,ligne:lig,z:zoom(T,tMorceauQ2-.2,.4)});
      if(enR&&T>=tQ3r){ c.fillStyle='rgba(116,192,252,.45)'; c.fillRect(G.x,G.y,G.s*4,G.s); }
      if(!enR&&T>=tCombienQ2) rondNombreE(c,'?',470,90,46,{z:zoom(T,tCombienQ2,.5),coul:ORANGE});
      if(enR){ if(T>=tQuatre2r) ecrire(c,'4',480,G.y+G.s*.5,52*zoom(T,tQuatre2r,.4),ROSE); if(T>=tQ3r) ecrire(c,'4',480,G.y+G.s*1.5,52*zoom(T,tQ3r,.4),ROSE);
        eq(c,[[tQ2r,'4'],[tPlus2r,'+'],[tQ3r,'4'],[tHuit2r,'='],[tHuit2r,'8',ROSE]],110,560,66,T); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois perles ; laquelle est sur un nœud ? */
      atelierRd5PE(c,{bobines:false}); const enR=T>=r1, G={x:36,y:160,s:118,cols:4,rows:3};
      const P={A:[G.x+1.5*G.s,G.y+.5*G.s],B:[G.x+3*G.s,G.y+2*G.s],C:[G.x+G.s,G.y+2.5*G.s]};
      /* 04/12 relecture HD : chaque lettre au MILIEU d'une case voisine, loin de tout nœud */
      const L={A:[G.x+2.5*G.s,G.y+.5*G.s],B:[G.x+3.5*G.s,G.y+1.5*G.s],C:[G.x+.5*G.s,G.y+2.5*G.s]};
      quadrillageRD(c,G,{...TOILE,cases:enR&&T>=tCase1r?{B3:{coul:'#d0ebff',u:entreE(T,tCase1r,tCase1r+.4)}}:{}});
      if(enR) traitsNoeudRd5PE(c,G,3,1,T>=tCroisent1r&&T<tA1r?1:0);
      if(enR&&T>=tTrait1r&&T<tCrois1r+.8){ c.strokeStyle='rgba(116,192,252,.9)'; c.lineWidth=14; c.beginPath(); c.moveTo(G.x+G.s,G.y+2*G.s); c.lineTo(G.x+G.s,G.y+3*G.s); c.stroke(); }
      [['A','#e03131',tAQ1],['B','#1c7ed6',tBQ1],['C','#be4bdb',tCQ1]].forEach(([l,coul,t])=>{ const [x,y]=P[l];
        perleRd5PE(c,x,y,26,coul,{lueur:enR&&l==='B'&&T>=tB1?1:0}); if(T>=t) rondNombreE(c,l,L[l][0],L[l][1],34,{z:zoom(T,t,.5),coul:enR&&l==='B'?VERT:'#e8590c',fond:'rgba(255,255,255,.95)'}); });
      if(!enR&&T>=tLaquelleQ1) rondNombreE(c,'?',470,90,46,{z:zoom(T,tLaquelleQ1,.5),coul:ORANGE});
      if(enR&&T>=tNoeud1r) etiquetteME(c,'nœud',G.x+3*G.s,G.y+3*G.s+80,46,{z:zoom(T,tNoeud1r,.45),coul:ROSE});
      if(enR&&T>=tCase1r) etiquetteME(c,'case',P.A[0],G.y-50,42,{z:zoom(T,tCase1r,.45),coul:BLEU});
      if(enR&&T>=tTrait1r) etiquetteME(c,'trait',P.C[0]-10,G.y+3*G.s+80,42,{z:zoom(T,tTrait1r,.45)});
      tab.maj(); return; }

    const G={x:200,y:170,s:115,cols:5,rows:3};
    if(T>=co){ /* compter : une ligne de 5, puis 3 lignes */
      atelierRd5PE(c,{bobines:false});
      const k=T<tC3[1]?(T>=tLigne3?1:0):(T<tC3[2]?1:(T<tC3[3]?2:3));
      quadrillageRD(c,G,{...TOILE,ligne:k>=1&&T<tEgale3?{j:3-(k-1),u:1}:null});
      [tC3[0],tC3[2],tC3[3]].forEach((t,j)=>{ if(T>=t) ecrire(c,'5',G.x+G.s*5+50,G.y+G.s*(j+.5),56*zoom(T,t,.4),ROSE); });
      if(T>=tTroisL3) etiquetteME(c,'3 lignes',G.x-95,G.y+G.s*1.5,36,{z:zoom(T,tTroisL3,.45),coul:BLEU}); /* 05/12 : décollée du cadre */
      eq(c,[[tC3[1],'5'],[tPlus3[0],'+'],[tC3[2],'5'],[tPlus3[1],'+'],[tC3[3],'5'],[tEgale3,'='],[tQuinze3,'15',ROSE]],330,606,66,T); /* 05/12 : 14 px plus haut (touchait le bas du tableau) */
      tab.maj(); return; }

    if(T>=ca){ /* la case, puis le nœud */
      atelierRd5PE(c,{bobines:false});
      const enN=T>=no;
      quadrillageRD(c,G,{...TOILE,cases:!enN&&T>=tCase1?{C2:{coul:'#ffd43b',u:entreE(T,tCase1,tCase1+.4)}}:{},noeuds:enN&&T>=tNoeud2?[[3,1,entreE(T,tNoeud2,tNoeud2+.4)]]:[]});
      if(!enN){ const [x,y]=[G.x+2.5*G.s,G.y+1.5*G.s];
        if(T>=tCarre1){ c.strokeStyle='#e8590c'; c.lineWidth=8; c.strokeRect(x-G.s/2,y-G.s/2,G.s,G.s); }
        croixBrodeeRd5PE(c,x,y,G.s,entreE(T,tCroix1,tCroix1+.8));
        if(T>=tCarre1) etiquetteME(c,'le petit carré',x,90,44,{z:zoom(T,tCarre1,.45)});
        if(T>=tCase1) etiquetteME(c,'une case',x,G.y+G.s*3+70,50,{z:zoom(T,tCase1,.45),coul:BLEU}); }
      else { traitsNoeudRd5PE(c,G,3,1,T>=tTraits2&&T<tNoeud2+.5?1:0);
        const [x,y]=[G.x+3*G.s,G.y+2*G.s];
        if(T>=tNoeud2) etiquetteME(c,'un nœud',x,G.y+G.s*3+70,50,{z:zoom(T,tNoeud2,.45),coul:ROSE});
        if(T>=tCroisent2) etiquetteME(c,'deux traits se croisent',x,90,40,{z:zoom(T,tCroisent2,.45)});
        if(T>=tPique2-.4) aiguilleRd5PE(c,x,y,entreE(T,tPique2-.4,tAig2)); }
      tab.maj(); return; }

    /* l'atelier : Inès, les bobines, le tambour, la toile quadrillée */
    atelierRd5PE(c);
    brodeuseRd5PE(c,150,690,1.6,{T});
    if(T>=tBrode0-.2) tambourRd5PE(c,400,420,90);
    if(T>=tToile0-.2){ quadrillageRD(c,{x:560,y:220,s:80,cols:5,rows:4},{...TOILE,z:zoom(T,tToile0-.2,.4),lueurLettre:{}});
      croixBrodeeRd5PE(c,560+80*1.5,220+80*1.5,80,1); croixBrodeeRd5PE(c,560+80*2.5,220+80*1.5,80,1,'#1c7ed6'); croixBrodeeRd5PE(c,560+80*3.5,220+80*2.5,80,1,'#40c057'); }
    if(T>=tQuad0) etiquetteME(c,'un quadrillage',760,610,44,{z:zoom(T,tQuad0,.45),coul:BLEU});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Inès pose une perle'),qa('sur un nœud.'),qa('Laquelle ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Ce petit morceau'),qb('de toile a deux lignes'),qb('de quatre cases.'),qb('Combien de cases'),qb('en tout ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['',tAQ1-q1,tAQ1-q1],['',tBQ1-q1,tBQ1-q1],['',tCQ1-q1,tCQ1-q1]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('La perle B est là'),ra('où deux traits'),ra('se croisent :'),ra("c'est un nœud."),ra('La A est dans une case.'),ra('La C est sur un trait,'),ra('mais pas'),ra('sur un croisement.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['8',apres('05-question','A',tCombienQ2)-q2,tqb('huit')],['6',tqb('B'),tqb('six')],['10',tqb('C'),tqb('dix')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Quatre cases par ligne,'),rb('et deux lignes :'),rb('quatre plus quatre,'),rb('huit.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tAig2+.4,'Case<br>ou nœud&nbsp;?');
  return { clips,FIN,titre:'La toile de la brodeuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,no,co,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
