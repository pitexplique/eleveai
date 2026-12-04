/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 08 : « Le défi de Filou » (micro ce1_reperage_defi), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-reperage-defi-paysage.json.
   Clara dresse des chiens ; Filou avance CASE PAR CASE sur un quadrillage tracé à la craie (bitume gris, traits blancs).
   Aller-retour 3 → puis 3 ← ; regrouper 2 →, 1 ←, 3 → : 2 + 3 = 5, 5 − 1 = 4 ; sans biais : 2 → + 1 ↑ = 3.
   Q1 : 2 →, 2 ↑, 2 ←, 2 ↓ → B (au départ). Q2 : l'os 3 → et 2 ↑, sans biais → C (5). Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Le terrain : ciel, herbe, bitume (sol en y) */
function terrainRd8PE(c,{sol=560}={}){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,800); c.fillStyle='#8ce99a'; c.fillRect(-170,sol-120,1396,920);
  c.fillStyle='#69db7c'; for(let k=0;k<26;k++){ const x=-150+k*55, y=sol-112+(k*37)%60; c.beginPath(); c.moveTo(x,y); c.lineTo(x+6,y-16); c.lineTo(x+12,y); c.fill(); } }
const CRAIE_RD8={fond:'#868e96',trait:'#f8f9fa',lw:5,lettres:false,nombres:false};
/* Filou, le chien (vu de côté, tourné vers la droite) : (x, yBas), s = la taille */
function filouRd8PE(c,x,yBas,s,{lueur=0,os=false,queue=0}={}){ c.save(); c.translate(x,yBas); const k=s/100; c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,-45,62,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,0,44,7,0,0,7); c.fill();
  c.strokeStyle='#a0612b'; c.lineWidth=7; c.lineCap='round'; const a=Math.sin(queue*14)*.35; c.beginPath(); c.moveTo(-36,-50); c.quadraticCurveTo(-56,-62,-52+Math.sin(a)*14,-82); c.stroke();
  c.fillStyle='#a0612b'; for(const dx of [-28,-14,16,30]) c.fillRect(dx-5,-34,10,34);
  c.fillStyle='#c68642'; c.beginPath(); c.ellipse(0,-46,40,20,0,0,7); c.fill(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(22,-40,14,12,0,0,7); c.fill();
  c.fillStyle='#e03131'; c.fillRect(28,-64,12,10);
  c.fillStyle='#c68642'; c.beginPath(); c.arc(42,-72,19,0,7); c.fill(); c.beginPath(); c.ellipse(60,-66,13,9,0,0,7); c.fill();
  c.fillStyle='#7a4419'; c.beginPath(); c.ellipse(34,-80,8,16,-.4,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(72,-68,4.5,0,7); c.arc(48,-77,3.5,0,7); c.fill();
  if(os) osRd8PE(c,62,-56,34);
  c.restore(); }
/* Un os (blanc), centré en (x, y), largeur s */
function osRd8PE(c,x,y,s,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,s*.75,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=Math.max(2,s*.06);
  c.beginPath(); c.roundRect(x-s*.36,y-s*.1,s*.72,s*.2,s*.06); c.fill(); c.stroke();
  for(const dx of [-1,1]) for(const dy of [-1,1]){ c.beginPath(); c.arc(x+dx*s*.38,y+dy*s*.1,s*.13,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.roundRect(x-s*.36,y-s*.09,s*.72,s*.18,s*.05); c.fill(); }
/* Clara, la dresseuse (polo vert, casquette, sifflet) : (x, yBas), s = la taille */
function claraRd8PE(c,x,yBas,s,{montre=0}={}){ c.save(); c.translate(x,yBas); const k=s/300; c.scale(k,k);
  c.fillStyle='#364fc7'; c.fillRect(-32,-125,26,125); c.fillRect(6,-125,26,125); c.fillStyle='#212529'; c.fillRect(-36,-10,34,10); c.fillRect(4,-10,34,10);
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-42,-235,84,120,16); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-220); c.lineTo(-52,-140); c.stroke();
  const ang=-.25-.9*montre; c.beginPath(); c.moveTo(36,-220); c.lineTo(36+Math.cos(ang)*90,-220-Math.sin(ang)*90*(-1)); c.stroke();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(-52,-134,10,0,7); c.arc(36+Math.cos(ang)*94,-220+Math.sin(ang)*94,10,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-14,-232); c.lineTo(0,-200); c.lineTo(14,-232); c.stroke(); c.fillStyle='#fab005'; c.beginPath(); c.arc(0,-196,7,0,7); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(0,-268,32,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-262,12,28,.3,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-278,33,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,-282,50,9);
  c.fillStyle='#212529'; c.beginPath(); c.arc(10,-266,4,0,7); c.arc(24,-266,4,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(17,-254,8,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
const caseRd8=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-j+.5)*G.s];
function pionRd8PE(T,i0,j0,pas){ let i=i0, j=j0; for(const [t,di,dj] of pas){ const u=douxE(entreE(T,t,t+.28)); i+=di*u; j+=dj*u; } return [i,j]; }
const pasRd8=(t,n,di,dj,dt=.32)=>Array.from({length:n},(_,k)=>[t+k*dt,di,dj]);
/* Le trait en biais, barré (interdit) */
function biaisRd8PE(c,x1,y1,x2,y2,u,barre){ if(u<=0) return; c.strokeStyle='#e03131'; c.lineWidth=6; c.setLineDash([14,10]);
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); c.setLineDash([]);
  if(barre>0){ const mx=(x1+x2)/2, my=(y1+y2)/2, r=26*Math.min(1.1,barre); c.lineWidth=10; c.lineCap='round';
    c.beginPath(); c.moveTo(mx-r,my-r); c.lineTo(mx+r,my+r); c.moveTo(mx+r,my-r); c.lineTo(mx-r,my+r); c.stroke(); } }

FILMS['reperage-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.23,'01-aller-retour':8.255,'02-regrouper':12.2,'03-raccourci':7.275,'04-question':20.185,'04b-reponse':9.22,
    '05-question':18.805,'05b-reponse':9.175,'06-appris':8.15,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aller-retour':1.2,'02-regrouper':1.4,'03-raccourci':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ar,rg,rc,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local : on agrandit (×1,2) ; les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;} #carte .q{font-size:44px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tClara0=m0('Clara'), tChien0=m0('chien'), tFilou0=m0('Filou'), tCase0=m0('case'), tCaseB0=m0('case',2), tQuad0=m0('quadrillage'), tCraie0=m0('craie');
  const m1=(w,n=1)=>mot('01-aller-retour',w,n), tDroite1=m1('droite'), tGauche1=m1('gauche'), tRevient1=m1('revient'), tAnnule1=m1('annule');
  const m2=(w,n=1)=>mot('02-regrouper',w,n), tLong2=m2('long'), tRegroupe2=m2('regroupe'), tDroite2=m2('droite'), tDeux2=m2('deux'), tPlus2=m2('plus'), tTrois2=m2('trois'), tCinq2=m2('cinq'),
    tGauche2=m2('gauche'), tUn2=m2('un',2), tCinqB2=m2('cinq',2), tMoins2=m2('moins'), tUnB2=m2('un',3), tQuatre2=m2('quatre');
  const m3=(w,n=1)=>mot('03-raccourci',w,n), tBiais3=m3('biais'), tCompte3=m3('compte'), tDeux3=m3('deux'), tPlus3=m3('plus'), tUne3=m3('une'), tTrois3=m3('trois');
  const mq1=(w,n=1)=>mot('04-question',w,n), tVaQ1=mq1('va'), tDroiteQ1=mq1('droite'), tHautQ1=mq1('haut'), tGaucheQ1=mq1('gauche'), tBasQ1=mq1('bas'), tOuQ1=mq1('Où'),
    tAQ1=apres('04-question','A',tOuQ1), tBQ1=apres('04-question','B',tAQ1), tCQ1=apres('04-question','C',tBQ1),
    tAQ1f=apres('04-question','départ',tAQ1), tBQ1f=apres('04-question','départ',tBQ1), tCQ1f=apres('04-question','haut',tCQ1);
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tGauche1r=mr1('gauche'), tBas1r=mr1('bas'), tCarre1r=mr1('carré'), tDepart1r=mr1('départ');
  const mq2=(w,n=1)=>mot('05-question',w,n), tOsQ2=mq2("L'os"), tHautQ2=mq2('haut'), tBiaisQ2=mq2('biais'), tCombienQ2=mq2('combien'), tMinQ2=mq2('minimum'),
    tAQ2=apres('05-question','A',tMinQ2), tBQ2=apres('05-question','B',tMinQ2), tCQ2=apres('05-question','C',tMinQ2);
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tTrois2r=mr2('Trois'), tDeux2r=mr2('deux'), tTroisB2r=mr2('trois',2), tPlusB2r=mr2('plus',2), tDeuxB2r=mr2('deux',2), tCinq2r=mr2('cinq'), tBravo2r=mr2('Bravo');
  const mA=(w,n=1)=>mot('06-appris',w,n), tContrA=mA('contraires'), tRegroupeA=mA('regroupe'), tCompteA=mA('compte');
  const finTitre=tClara0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  let T_=0;
  const cartes=(c,liste,x,y,s,gap=14)=>{ let xx=x; liste.forEach(([t,d,nb,lu])=>{ if(T_>=t) carteFlecheRD(c,xx,y,s,d,{z:zoom(T_,t,.4),nb,lueur:lu||0}); xx+=s+gap+(nb!=null?s*.7:0); }); };
  const calcul=(c,morceaux,x,y,h)=>{ c.font=`800 ${h}px "Segoe UI"`; morceaux.reduce((xx,[t,s,co])=>{ const w=c.measureText(s).width;
    if(T_>=t) ecrire(c,s,xx+w/2,y,h*zoom(T_,t,.4),co||'#212529'); return xx+w+20; },x); };
  const traceRd8=(c,G,chemin,coul)=>{ if(chemin.length<2) return; c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; c.lineJoin='round'; c.globalAlpha=.75;
    c.beginPath(); chemin.forEach(([i,j],k)=>{ const [x,y]=caseRd8(G,i,j); k?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke(); c.globalAlpha=1; };
  /* le chemin déjà parcouru (points de passage), d'après la position fractionnaire */
  const parcours=(i0,j0,pas,T)=>{ const pts=[[i0,j0]]; let i=i0, j=j0; for(const [t,di,dj] of pas){ const u=douxE(entreE(T,t,t+.28)); if(u<=0) break; i+=di*u; j+=dj*u; pts.push([i,j]); if(u<1) break; } return pts; };

  function dessiner(T){ const c=tab.c; tab.effacer(); T_=T;
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tContrA,"les sens contraires s'annulent",200,CRAIE.blanc],[tRegroupeA,'je regroupe le même sens',310,CRAIE.r1],[tCompteA,'puis je compte',420,CRAIE.ok]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(80,y,12,0,7); c.fill(); ecrire(c,s,108,y,50*zoom(T,t,.4),co,'left'); });
      if(T>=tContrA){ /* 04/12 : le nombre écrit à la craie (en noir, il disparaissait sur l'ardoise) */
        carteFlecheRD(c,380,570,130,'d',{z:zoom(T,tContrA,.4)}); ecrire(c,'3',482,574,68*zoom(T,tContrA,.4),CRAIE.blanc,'left');
        carteFlecheRD(c,660,570,130,'g',{z:zoom(T,tContrA+.2,.4)}); ecrire(c,'3',762,574,68*zoom(T,tContrA+.2,.4),CRAIE.blanc,'left'); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : l'os, sans passer en biais */
      terrainRd8PE(c,{sol:160}); const enR=T>=r2, G={x:45,y:180,s:92,cols:5,rows:4};
      const pas=enR?[...pasRd8(tTrois2r+.1,3,1,0,.3),...pasRd8(tDeux2r,2,0,1,.3)]:[];
      quadrillageRD(c,G,CRAIE_RD8);
      const [ox,oy]=caseRd8(G,3,3); if(T>=tOsQ2-.2) osRd8PE(c,ox,oy,64*Math.min(1.1,zoom(T,tOsQ2-.2,.4)),{lueur:enR&&T>=tBravo2r?1:0});
      const [sx,sy]=caseRd8(G,0,1);
      if(!enR||T<tTrois2r) biaisRd8PE(c,sx,sy,ox,oy,T>=tBiaisQ2?entreE(T,tBiaisQ2,tBiaisQ2+.4):0,T>=tBiaisQ2+.4?zoom(T,tBiaisQ2+.4,.4):0);
      if(enR) traceRd8(c,G,parcours(0,1,pas,T),BLEU);
      const [i,j]=pionRd8PE(T,0,1,pas), [x,y]=caseRd8(G,i,j);
      /* 04/12 (relecture HD) : Filou plus petit, posé dans le coin bas gauche de sa case ; les chiffres au CENTRE des cases, dessinés par-dessus */
      filouRd8PE(c,x-G.s*.12,y+G.s*.42,G.s*.72,{os:enR&&T>=tBravo2r,queue:enR&&T>=tBravo2r?T:0});
      if(enR) pas.forEach(([t],k)=>{ if(T<t+.28) return; const [pi,pj]=parcours(0,1,pas.slice(0,k+1),1e9).pop(), [px,py]=caseRd8(G,pi,pj);
        rondNombreE(c,String(k<3?k+1:k-2),px+G.s*.14,py-G.s*.14,24,{z:zoom(T,t+.28,.4),coul:k<3?'#74c0fc':'#ffa94d'}); });
      if(enR) calcul(c,[[tTroisB2r,'3',BLEU],[tPlusB2r,'+'],[tDeuxB2r,'2',BLEU],[tCinq2r,'='],[tCinq2r,'5',ROSE]],120,610,60);
      if(!enR&&T>=tCombienQ2) rondNombreE(c,'?',470,110,40,{z:zoom(T,tCombienQ2,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 2 →, 2 ↑, 2 ←, 2 ↓ ; le chemin n'est pas dessiné */
      terrainRd8PE(c,{sol:160}); const enR=T>=r1, G={x:55,y:210,s:90,cols:5,rows:4};
      quadrillageRD(c,G,{...CRAIE_RD8,cases:{B1:{coul:'#b2f2bb',u:1}}});
      const [dx,dy]=caseRd8(G,1,1); ecrire(c,'départ',dx,G.y+G.rows*G.s+30,32,VERT);
      cartes(c,[[tDroiteQ1,'d',2],[tHautQ1,'h',2],[tGaucheQ1,'g',2],[tBasQ1,'b',2]],70,150,56,14);
      const pas=enR?[...pasRd8(r1+.15,2,1,0,.25),...pasRd8(r1+.7,2,0,1,.25),...pasRd8(tGauche1r,2,-1,0,.3),...pasRd8(tBas1r,2,0,-1,.3)]:[];
      if(enR) traceRd8(c,G,parcours(1,1,pas,T),BLEU);
      const [i,j]=pionRd8PE(T,1,1,pas), [x,y]=caseRd8(G,i,j);
      filouRd8PE(c,x,y+G.s*.4,G.s*.95,{lueur:enR&&T>=tDepart1r?1:0,queue:enR&&T>=tDepart1r?T:0});
      if(enR&&T>=tCarre1r) etiquetteME(c,'un carré !',400,612,40,{z:zoom(T,tCarre1r,.45),coul:ROSE});
      if(!enR&&T>=tOuQ1) rondNombreE(c,'?',470,110,40,{z:zoom(T,tOuQ1,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=rc){ /* sans passer en biais : 2 → + 1 ↑ = 3 */
      terrainRd8PE(c,{sol:120}); const G={x:250,y:150,s:115,cols:5,rows:3};
      quadrillageRD(c,G,CRAIE_RD8);
      const [ox,oy]=caseRd8(G,2,2); osRd8PE(c,ox,oy,74); const [sx,sy]=caseRd8(G,0,1);
      biaisRd8PE(c,sx,sy,ox,oy,entreE(T,rc+.1,rc+.6),T>=tBiais3?zoom(T,tBiais3,.4):0);
      const pas=[...pasRd8(tDeux3,2,1,0,.32),[tUne3,0,1]];
      traceRd8(c,G,parcours(0,1,pas,T),BLEU);
      const [i,j]=pionRd8PE(T,0,1,pas), [x,y]=caseRd8(G,i,j); filouRd8PE(c,x-G.s*.12,y+G.s*.42,G.s*.72,{queue:T>=tTrois3?T:0});
      pas.forEach(([t],k)=>{ if(T<t+.28) return; const [pi,pj]=parcours(0,1,pas.slice(0,k+1),1e9).pop(), [px,py]=caseRd8(G,pi,pj);
        rondNombreE(c,String(k+1),px+G.s*.14,py-G.s*.14,28,{z:zoom(T,t+.28,.4),coul:'#faa2c1'}); });
      calcul(c,[[tDeux3,'2',BLEU],[tPlus3,'+'],[tUne3,'1',BLEU],[tTrois3,'='],[tTrois3,'3',ROSE]],380,590,66);
      if(T>=tCompte3) etiquetteME(c,'je compte les pas',528,110,40,{z:zoom(T,tCompte3,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=rg){ /* regrouper : 2 →, 1 ←, 3 → */
      terrainRd8PE(c,{sol:120}); const G={x:530,y:420,s:75,cols:6,rows:1};
      cartes(c,[[tLong2,'d',2,T>=tDroite2&&T<tGauche2?1:0],[tLong2+.2,'g',1,T>=tGauche2&&T<tCinqB2?1:0],[tLong2+.4,'d',3,T>=tDroite2&&T<tGauche2?1:0]],290,140,90,26);
      if(T>=tRegroupe2) etiquetteME(c,'je regroupe',820,140,40,{z:zoom(T,tRegroupe2,.45),coul:ROSE});
      if(T>=tDroite2) carteFlecheRD(c,110,300,70,'d',{z:zoom(T,tDroite2,.4)});
      calcul(c,[[tDeux2,'2',BLEU],[tPlus2,'+'],[tTrois2,'3',BLEU],[tCinq2,'='],[tCinq2,'5',ROSE]],170,300,60);
      if(T>=tGauche2) carteFlecheRD(c,110,410,70,'g',{z:zoom(T,tGauche2,.4)});
      calcul(c,[[tUn2,'1',BLEU]],170,410,60);
      calcul(c,[[tCinqB2,'5',ROSE],[tMoins2,'−'],[tUnB2,'1',BLEU],[tQuatre2,'='],[tQuatre2,'4',VERT]],100,540,66);
      quadrillageRD(c,G,{...CRAIE_RD8,cases:T>=tQuatre2?{A1:{coul:'#b2f2bb',u:1}}:{}});
      const pas=pasRd8(tQuatre2,4,1,0,.25), [i,j]=pionRd8PE(T,0,1,pas), [x,y]=caseRd8(G,i,j);
      filouRd8PE(c,x,y+G.s*.4,G.s*.95);
      if(T>=tQuatre2+1.1) ecrire(c,'4 cases vers la droite',G.x+G.cols*G.s/2,G.y+G.s+40,34*zoom(T,tQuatre2+1.1,.4),VERT);
      tab.maj(); return; }

    if(T>=ar){ /* aller-retour : 3 → puis 3 ← */
      terrainRd8PE(c,{sol:120}); const G={x:95,y:280,s:125,cols:7,rows:1};
      quadrillageRD(c,G,{...CRAIE_RD8,cases:{A1:{coul:'#b2f2bb',u:1}}});
      ecrire(c,'sa place',caseRd8(G,0,1)[0],G.y+G.s+36,34,VERT);
      const pas=[...pasRd8(tDroite1,3,1,0,.32),...pasRd8(tGauche1,3,-1,0,.32)];
      const [i,j]=pionRd8PE(T,0,1,pas), [x,y]=caseRd8(G,i,j);
      filouRd8PE(c,x,y+G.s*.4,G.s*.95,{lueur:T>=tRevient1?1:0,queue:T>=tRevient1?T:0});
      cartes(c,[...pasRd8(tDroite1,3,0,0,.32).map(([t])=>[t,'d']),...pasRd8(tGauche1,3,0,0,.32).map(([t])=>[t,'g'])],230,170,72,10);
      if(T>=tAnnule1) etiquetteME(c,'la gauche annule la droite',530,560,46,{z:zoom(T,tAnnule1,.45),coul:ROSE});
      tab.maj(); return; }

    /* l'accroche : Clara, Filou, le quadrillage à la craie */
    terrainRd8PE(c,{sol:500});
    const G={x:-60,y:520,s:110,cols:11,rows:1};
    if(T>=tQuad0-.3){ c.save(); c.globalAlpha=Math.min(1,entreE(T,tQuad0-.3,tQuad0+.3)); quadrillageRD(c,G,CRAIE_RD8); c.restore(); }
    if(T>=tCraie0){ /* le morceau de craie */ c.fillStyle='#fff'; c.save(); c.translate(900,610); c.rotate(-.3); c.fillRect(-26,-9,52,18); c.restore(); }
    claraRd8PE(c,220,640,380,{montre:T>=tChien0?1:0});
    const pas=[[tCase0,1,0],[tCaseB0,1,0]], [i]=pionRd8PE(T,4,1,pas), [x]=caseRd8(G,i,1);
    if(T>=tChien0-.3) filouRd8PE(c,x,620,170*Math.min(1,zoom(T,tChien0-.3,.4)),{queue:T>=tFilou0?T:0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Filou va deux cases'),qa('vers la droite,'),qa('deux vers le haut,'),qa('deux vers la gauche'),qa('et deux vers le bas.'),qa('Où arrive-t-il ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb("L'os est trois cases"),qb('à droite et deux cases'),qb('plus haut. Sans passer'),qb('en biais, combien'),qb('de cases Filou doit-il'),qb('parcourir au minimum ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      /* 04/12 : choix un peu plus petits (innerHTML) pour que la carte ne déborde pas */
      choix:[[`<span style="font-size:.8em">2${NBSP}cases à droite<br>du départ</span>`,tAQ1-q1,tAQ1f-q1],['<span style="font-size:.8em;white-space:nowrap">au point de départ</span>',tBQ1-q1,tBQ1f-q1],[`<span style="font-size:.8em;white-space:nowrap">4${NBSP}cases plus haut</span>`,tCQ1-q1,tCQ1f-q1]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('La gauche annule'),ra('la droite,'),ra('et le bas annule le haut.'),ra('Filou a fait un carré :'),ra('il est revenu au départ.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tAQ2-q2,apres('05-question','trois',tAQ2)-q2],['6',tBQ2-q2,mq2('six')-q2],['5',tCQ2-q2,mq2('cinq')-q2]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Trois vers la droite,'),rb('plus deux vers le haut :'),rb('trois plus deux,'),rb('cinq cases.'),rb('Bravo Filou !')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCinq2+.6,'Je regroupe,<br>je compte');
  return { clips,FIN,titre:'Le défi de Filou',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ar,rg,rc,q1,r1,q2,r2,ap,f],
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
