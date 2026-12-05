/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 04 : « Les blocs du tailleur de pierre » (micro ce1_espace_assemblages), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-assemblages-paysage.json.
   Hugo, le tailleur de pierre (lunettes de protection, maillet et ciseau). Cube / pavé ; copier un modèle (le bas d'abord) ; compter étage par étage.
   Q1 : un muret de trois étages de quatre cubes → 4 + 4 + 4 = 12 (C). Q2 : modèle en escalier 3-2-1 collé à gauche ; A (cube du haut à droite),
   B (pareille), C (il manque un cube au milieu) → B. Questions et réponses à x < 512 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* L'atelier de pierre : mur gris clair, poussière blanche, sol de dalles */
function atelierRd4PE(c,T=0,{sol=600}={}){ c.fillStyle='#e9ecef'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='#ced4da'; c.lineWidth=3; for(let y=20;y<sol;y+=70){ for(let x=-170+(y/70%2)*60;x<1230;x+=120) c.strokeRect(x,y,120,70); }
  c.fillStyle='#adb5bd'; c.fillRect(-170,sol,1396,200); c.strokeStyle='#868e96'; for(let x=-170;x<1230;x+=140){ c.beginPath(); c.moveTo(x,sol); c.lineTo(x,760); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.55)'; for(let k=0;k<26;k++){ const x=(k*137)%1100, y=(k*71+T*12)%sol; c.beginPath(); c.arc(x,y,3+(k%3),0,7); c.fill(); } }
/* Un PAVÉ (une brique) en petite perspective, comme cubesRD : (x0, yBas) = le coin bas gauche, w × h, profondeur s*0.3 */
function paveRd4PE(c,x0,yBas,w,h,coul,{lueur=0,z=1}={}){ if(z<=0) return; const d=Math.min(w,h)*.3, k=Math.min(1.06,z);
  c.save(); c.translate(x0,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(w/2+d/2,-h/2-d/2,w*.75,h*.95,0,0,7); c.fill(); }
  const n=parseInt(coul.slice(1),16), so=f=>`rgb(${(n>>16)*f|0},${((n>>8)&255)*f|0},${(n&255)*f|0})`;
  c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.55)'; c.lineJoin='round';
  c.fillStyle=so(.72); c.beginPath(); c.moveTo(w,0); c.lineTo(w+d,-d); c.lineTo(w+d,-h-d); c.lineTo(w,-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=so(1.15>1?1:1); c.beginPath(); c.moveTo(0,-h); c.lineTo(d,-h-d); c.lineTo(w+d,-h-d); c.lineTo(w,-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.fill(); c.fillStyle=coul; c.fillRect(0,-h,w,h); c.strokeRect(0,-h,w,h); c.restore(); }
/* HUGO, le tailleur de pierre : salopette grise, t-shirt bleu, lunettes de protection, un maillet levé et un ciseau */
function tailleurRd4PE(c,x,yBas,s=1,{T=0,tape=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#d8a06b';
  c.fillStyle='#868e96'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-18,36,18,6); c.roundRect(2,-18,36,18,6); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-36,-200,72,100,10); c.fill(); c.fillRect(-30,-240,10,42); c.fillRect(20,-240,10,42);
  c.fillStyle='rgba(255,255,255,.5)'; for(const [dx,dy] of [[-20,-150],[10,-170],[20,-120],[-8,-125]]){ c.beginPath(); c.arc(dx,dy,5,0,7); c.fill(); }
  const a=tape?Math.max(0,Math.sin(T*6))*.9:0;
  c.strokeStyle='#1c7ed6'; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-64,-180); c.lineTo(-30,-150); c.stroke();
  const mx=60+Math.sin(a)*10, my=-250+a*60; c.beginPath(); c.moveTo(38,-232); c.lineTo(mx,my); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-30,-150,12,0,7); c.arc(mx,my,12,0,7); c.fill();
  /* le ciseau (main gauche) et le maillet (main droite) */
  c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-150); c.lineTo(-10,-110); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(mx,my); c.lineTo(mx,my-44); c.stroke();
  c.fillStyle='#a0703f'; c.beginPath(); c.roundRect(mx-26,my-74,52,34,8); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,35,0,7); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.arc(0,-300,36,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill();
  c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#fd7e14'; c.lineWidth=4; c.beginPath(); c.roundRect(-30,-300,60,22,8); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-289,4,0,7); c.arc(12,-289,4,0,7); c.fill();
  c.strokeStyle='#6b3410'; c.lineWidth=3; c.beginPath(); c.arc(0,-270,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un muret de pierres taillées, au fond */
function muretRd4PE(c,x,yBas,n,etages,s){ for(let j=0;j<etages;j++) for(let i=0;i<n;i++){ const dx=j%2?s*.5:0; if(j%2&&i===n-1) continue;
  c.fillStyle=(i+j)%2?'#dee2e6':'#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.fillRect(x+i*s+dx,yBas-(j+1)*s*.55,s-4,s*.55-4); c.strokeRect(x+i*s+dx,yBas-(j+1)*s*.55,s-4,s*.55-4); } }

FILMS['assemblages']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.555,'01-cube-pave':6.66,'02-modele':9.135,'03-etages':5.925,'04-question':14.715,'04b-reponse':7.415,
    '05-question':9.135,'05b-reponse':14.25,'06-appris':10.265,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-cube-pave':1.2,'02-modele':1.2,'03-etages':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cp,mo,et,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse().pot.visible=false; const tab=cadrePaysageE(); /* 05/12 (HD 3e passe) : la plante du décor, cachée par la carte, laissait dépasser son pot rouge sous le tableau */
  /* zoom local : la zone visible du tableau va de x ≈ −170 à 1226 ; on agrandit (×1,2), les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} body.repRd4 #carte .q{font-size:44px!important;line-height:1.04;margin-bottom:18px;} body.repRd4 #pause{min-height:0;margin:0;} body.repRd4 #carte .choix{min-height:64px;margin:6px 10px;} body.repRd4 .choix b{width:62px;height:62px;font-size:44px;line-height:1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tHugo0=m0('Hugo'), tTaille0=m0('taille'), tBlocs0=m0('blocs'), tMurets0=m0('murets');
  const m1=(w,n=1)=>mot('01-cube-pave',w,n), tCube1=m1('cube'), tCarrees1=m1('carrées'), tPareilles1=m1('pareilles'), tPave1=m1('pavé'), tLong1=m1('long'), tBrique1=m1('brique');
  const m2=(w,n=1)=>mot('02-modele',w,n), tModele2=m2('modèle'), tBas2=m2('bas'), tUn2=m2('un',2), tDeux2=m2('deux'), tTrois2=m2('trois'), tDessus2=m2('au-dessus'), tMilieu2=m2('milieu');
  const m3=(w,n=1)=>mot('03-etages',w,n), tEtage3=m3('étage'), tDeux3=m3('deux'), tQuatre3=m3('quatre'), tSix3=m3('six');
  const mq1=(w,n=1)=>mot('04-question',w,n), tMuretQ1=mq1('muret'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tQ1r=[mr1('quatre'),mr1('quatre',2),mr1('quatre',3)], tPlus1r=[mr1('plus'),mr1('plus',2)], tEgale1r=mr1('égale'), tDouze1r=mr1('douze');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuelleQ2=mq2('Quelle'), tModeleQ2=mq2('modèle'), tAQ2=apres('05-question','A',tModeleQ2), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tCompare2r=mr2('compare'), tTrois2r=mr2('trois'), tDeux2r=mr2('deux'), tUn2r=mr2('un'), tColles2r=mr2('collés'),
    tSurA2r=mr2('Sur'), tHaut2r=mr2('haut',2), tSurC2r=mr2('Sur',2), tManque2r=mr2('manque');
  const mA=(w,n=1)=>mot('06-appris',w,n), tBasA=mA('bas'), tAvanceA=mA("j'avance"), tCompterA=mA('compter'), tCompteA=mA('compte');
  const finTitre=tHugo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const PIERRE='#ced4da', BOIS='#e9c46a';
  const MODELE=[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tBasA,"je pose d'abord le bas",165,CRAIE.blanc],[tAvanceA,"puis j'avance étage par étage",255,CRAIE.r1],[tCompteA,'je compte étage par étage',345,CRAIE.ok]] /* 04/12 : remontées, l'escalier ne les touche plus */;
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(80,y,12,0,7); c.fill(); ecrire(c,s,110,y,50*zoom(T,t,.4),co,'left'); });
      if(T>=tBasA-.2){ const vis=MODELE.map(([i,j])=>j===0?entreE(T,tBasA-.2,tBasA+.3):entreE(T,tAvanceA+.3*j,tAvanceA+.3*j+.4));
        cubesRD(c,440,665,70,MODELE.map(([i,j])=>[i,j,BOIS]),{vis,lueurs:MODELE.map(([i,j])=>T>=tCompteA?(j===Math.floor((T-tCompteA)/.6)%3?1:0):0)}); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : quelle construction est pareille au modèle ? */
      atelierRd4PE(c,T); const enR=T>=r2;
      cubesRD(c,190,270,52,MODELE.map(([i,j])=>[i,j,'#e9c46a']),{lueurs:MODELE.map(([i,j])=>enR&&((T>=tTrois2r&&T<tDeux2r&&j===0)||(T>=tDeux2r&&T<tUn2r&&j===1)||(T>=tUn2r&&T<tSurA2r&&j===2))?1:0)});
      if(T>=tModeleQ2) ecrire(c,'modèle',400,165,40*zoom(T,tModeleQ2,.4),'#495057');
      if(enR){ [[tTrois2r,'3',0],[tDeux2r,'2',1],[tUn2r,'1',2]].forEach(([t,s,j])=>{ if(T>=t) ecrire(c,s,150,270-52*j-26,42*zoom(T,t,.4),ROSE); }); }
      const CA=[[0,0],[1,0],[2,0],[0,1],[1,1],[1,2]], CC=[[0,0],[1,0],[2,0],[0,1],[0,2]];
      const blink=T>=tHaut2r&&T<tSurC2r?(Math.sin(T*12)>0?1:.3):0;
      cubesRD(c,22,570,46,CA.map(([i,j])=>[i,j,'#e9c46a']),{z:zoom(T,tAQ2-.2,.4),lueurs:CA.map((q,k)=>k===5?blink:0)});
      cubesRD(c,198,570,46,MODELE.map(([i,j])=>[i,j,'#e9c46a']),{z:zoom(T,tBQ2-.2,.4),lueurs:MODELE.map(()=>enR&&T>=tB2&&T<tCompare2r+.6?1:0)});
      cubesRD(c,374,570,46,CC.map(([i,j])=>[i,j,'#e9c46a']),{z:zoom(T,tCQ2-.2,.4),manque:enR&&T>=tManque2r?[[1,1]]:[]});
      if(enR&&T>=tManque2r){ c.fillStyle=`rgba(255,212,59,${.5*entreE(T,tManque2r,tManque2r+.4)})`; c.fillRect(374+46,570-92,46,46); }
      [[tAQ2,'A',91],[tBQ2,'B',267],[tCQ2,'C',443]].forEach(([t,l,x])=>{ if(T>=t) rondNombreE(c,l,x,630,34,{z:zoom(T,t,.5),coul:l==='B'&&enR&&T>=tB2?VERT:'#e8590c'}); });
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : un muret de trois étages de quatre cubes */
      atelierRd4PE(c,T); const enR=T>=r1;
      const cubes=[]; for(let j=0;j<3;j++) for(let i=0;i<4;i++) cubes.push([i,j,PIERRE]);
      const lue=cubes.map(([i,j])=>enR&&T>=tQ1r[j]?(T<tEgale1r?(T<(tQ1r[j+1]??tEgale1r)?1:.35):0):0);
      /* 05/12 (HD 3e passe) : muret et « 4 » 24 px à droite, le halo jaune de la colonne de gauche ne touche plus le bord du tableau */
      /* 05/12 (HD 6e passe) : le muret est POSÉ au sol (bas à y 600, la ligne des dalles) au lieu de flotter 60 px au-dessus ; ses « 4 » et le halo suivent */
      cubesRD(c,64,600,95,cubes,{lueurs:lue,z:zoom(T,tMuretQ1-.2,.4)});
      if(enR) tQ1r.forEach((t,j)=>{ if(T>=t) ecrire(c,'4',510,600-95*j-58,50*zoom(T,t,.4),ROSE); });
      if(!enR&&T>=tCombienQ1) rondNombreE(c,'?',470,90,46,{z:zoom(T,tCombienQ1,.5),coul:ORANGE});
      if(enR){ const parts=[[tQ1r[0],'4'],[tPlus1r[0],'+'],[tQ1r[1],'4'],[tPlus1r[1],'+'],[tQ1r[2],'4'],[tEgale1r,'='],[tDouze1r,'12']];
        let x=60; c.font='800 60px "Segoe UI"'; parts.forEach(([t,s],k)=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,640,60*zoom(T,t,.4),s==='12'?ROSE:'#212529'); x+=w+22; }); }
      tab.maj(); return; }

    if(T>=et){ /* compter étage par étage : 2, 4, 6 */
      atelierRd4PE(c,T); const cubes=[]; for(let j=0;j<3;j++) for(let i=0;i<2;i++) cubes.push([i,j,BOIS]);
      const tt=[tDeux3,tQuatre3,tSix3];
      /* 05/12 (HD 5e passe) : cubes 130 px (au lieu de 140), tour 10 px à droite ; « étage par étage » 40 px à y 120 :
         haut de la tour à y ≈ 181, étiquette de 89 à 151 → ≈ 30 px au-dessus de la tour, ≈ 27 px sous le haut du tableau */
      cubesRD(c,370,610,130,cubes,{lueurs:cubes.map(([i,j])=>T>=tt[j]&&T<(tt[j+1]??1e9)?1:0)});
      tt.forEach((t,j)=>{ if(T>=t) etiquetteME(c,String(2*(j+1)),760,610-130*j-65,60,{z:zoom(T,t,.45),coul:ROSE}); });
      if(T>=tEtage3) etiquetteME(c,'étage par étage',528,120,40,{z:zoom(T,tEtage3,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=mo){ /* copier un modèle : le bas d'abord (1, 2, 3), puis le cube du dessus */
      atelierRd4PE(c,T); const M=[[0,0],[1,0],[2,0],[1,1]];
      cubesRD(c,60,560,80,M.map(([i,j])=>[i,j,'#e9c46a']));
      if(T>=tModele2) ecrire(c,'modèle',190,330,46*zoom(T,tModele2,.4),'#495057');
      const tv=[tUn2,tDeux2,tTrois2,tDessus2];
      cubesRD(c,470,620,135,M.map(([i,j])=>[i,j,PIERRE]),{vis:tv.map(t=>entreE(T,t-.25,t+.15)),lueurs:M.map(([i,j])=>(j===0&&T>=tBas2&&T<tDessus2)?.6:0)});
      ['1','2','3'].forEach((s,k)=>{ if(T>=tv[k]&&T<tDessus2+1.5) ecrire(c,s,470+135*k+67,620-67,64*zoom(T,tv[k],.4),ROSE); });
      if(T>=tMilieu2) etiquetteME(c,'au milieu',740,140,46,{z:zoom(T,tMilieu2,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=cp){ /* le cube et le pavé */
      atelierRd4PE(c,T);
      cubesRD(c,150,560,230,[[0,0,PIERRE]],{z:zoom(T,tCube1-.2,.4),lueurs:[T>=tCarrees1&&T<tPave1?1:0]});
      if(T>=tCube1) etiquetteME(c,'cube',265,90,60,{z:zoom(T,tCube1,.45),coul:BLEU});
      if(T>=tCarrees1) etiquetteME(c,'faces carrées',265,640,44,{z:zoom(T,tCarrees1,.45)});
      if(T>=tPave1-.2) paveRd4PE(c,560,560,380,150,'#e8a87c',{z:zoom(T,tPave1-.2,.4),lueur:T>=tLong1?1:0});
      if(T>=tPave1) etiquetteME(c,'pavé',770,90,60,{z:zoom(T,tPave1,.45),coul:ROSE});
      if(T>=tBrique1) etiquetteME(c,'comme une brique',770,640,44,{z:zoom(T,tBrique1,.45)});
      tab.maj(); return; }

    /* l'atelier : Hugo, ses blocs, un muret */
    atelierRd4PE(c,T);
    muretRd4PE(c,540,600,4,4,120);
    if(T>=tBlocs0-.3){ cubesRD(c,420,640,110,[[0,0,PIERRE]],{z:zoom(T,tBlocs0-.3,.4)}); paveRd4PE(c,600,660,200,80,'#dee2e6',{z:zoom(T,tBlocs0,.4)}); }
    tailleurRd4PE(c,230,690,1.55,{T,tape:T>=tTaille0&&T<tMurets0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Hugo construit'),qa('un muret :'),qa('trois étages'),qa('de quatre cubes.'),qa('Combien de cubes'),qa('en tout ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Quelle construction'),qb('est pareille'),qb('au modèle ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse B !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',apres('04-question','A',tCombienQ1)-q1,tqa('sept')],['4',tqa('B'),tqa('quatre',2)],['12',tqa('C'),tqa('douze')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Étage par étage :'),ra('quatre, plus quatre,'),ra('plus quatre,'),ra('égale douze.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tAQ2-q2,tAQ2-q2],['',tBQ2-q2,tBQ2-q2],['',tCQ2-q2,tCQ2-q2]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Je compare'),rb('étage par étage :'),rb('trois en bas,'),rb('deux au milieu,'),rb('un en haut,'),rb('collés à gauche.'),
        rb('Sur la A,'),rb('le cube du haut'),rb('est à droite.'),rb('Sur la C,'),rb('il manque un cube.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSix3+.6,'Compter<br>les cubes');
  return { clips,FIN,titre:'Les blocs du tailleur de pierre',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cp,mo,et,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      { const cl=document.body&&document.body.classList; if(cl&&cl.toggle) cl.toggle('repRd4',T>=r2&&T<ap); } const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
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
