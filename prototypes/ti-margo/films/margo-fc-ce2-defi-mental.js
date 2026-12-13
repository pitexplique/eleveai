/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 46 : « Les buts de la saison » (micro ce2_calcul_defi), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-defi-mental-short.json.
   Buts sur trois mois : 25, 48, 75. Combien en tout ? A 138, B 148, C 128 → B.
   Réponse : 25 et 75 reliés = 100 ; 100 + 48 = 148 buts.
   Commentaire : 199 + 56 = ? Dessins propres à l'épisode (suffixe Fc46). Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, barré], …], centrée en cx, réduite si plus large que maxW */
function ligneFc46E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc46E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* Le terrain de foot : ciel, tribune, pelouse rayée, but (hHerbe = haut de la pelouse) */
function terrainFc46E(c,hHerbe=330){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,hHerbe+200);
  c.fillStyle='#868e96'; c.fillRect(-200,hHerbe-120,1456,120);
  for(let x=-200;x<1300;x+=120){ c.fillStyle=(Math.floor(x/120)%2)?'#69db7c':'#51cf66'; c.fillRect(x,hHerbe,120,1000); }
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,hHerbe+40); c.lineTo(1300,hHerbe+40); c.stroke();
  c.lineWidth=10; c.beginPath(); c.moveTo(860,hHerbe+60); c.lineTo(860,hHerbe-60); c.lineTo(1100,hHerbe-60); c.stroke(); }
/* Un ballon de foot */
function ballonFc46E(c,x,y,r=30){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.stroke();
  c.fillStyle='#212529'; c.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.lineTo(x+Math.cos(a)*r*.38,y+Math.sin(a)*r*.38); } c.fill(); }
/* Le tableau de la saison : trois cases, une par mois */
function tableauSaisonFc46E(c,T,x,y,w,h,cases){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.fillStyle='#495057'; c.fillRect(x+w/2-10,y+h,20,90);
  cases.forEach(([txt,t],i)=>{ const cx=x+w*(i+.5)/3; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(cx-w/6+12,y+16,w/3-24,h-32,12); c.fill();
    if(T>=t){ ecrire(c,txt,cx,y+h/2-10,Math.min(96,h*.5)*Math.min(1.06,zoom(T,t,.4)),'#ffd43b'); ballonFc46E(c,cx,y+h-48,20); } }); }
/* Ti Margo en petit (margouillat vert), un ballon sous le bras */
function margoFc46E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0,0,60,12,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-18,-60,14,60,6); c.roundRect(4,-60,14,60,6); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-36,-150,72,96,24); c.fill(); c.fillStyle='#fff'; c.fillRect(-36,-80,72,14);
  c.strokeStyle='#69db7c'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-130); c.lineTo(-50,-92); c.moveTo(30,-130); c.lineTo(46,-100); c.stroke();
  ballonFc46E(c,58,-104,30);
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-182,40,34,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-200,11,0,7); c.arc(15,-200,11,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-15,-199,6,0,7); c.arc(15,-199,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-178,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un arc orange qui relie deux nombres (xa, xb) au-dessus de la ligne y, étiquette au sommet (u = 0..1 tracé) */
function relierFc46E(c,xa,xb,y,h,u,txt,taille=50){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#f76707'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, yy=y-4*h*s*(1-s); i?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke();
  if(u>=1) etiquetteME(c,txt,(xa+xb)/2,y-h-30,taille,{coul:'#d9480f'}); }

FILMS['defi-mental']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.775,'01-question':13.085,'01b-reponse':8.62,'02-commentaire':7.145,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tVoici0=m0('Voici'), tButs0=m0('buts'), tMois0=m0('mois'), tClub0=m0('club'), t25_0=m0('vingt-cinq'), t48_0=m0('quarante-huit'), t75_0=m0('soixante-quinze');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), t25R=mr('Vingt-cinq'), tPlusR=mr('plus'), t75R=mr('soixante-quinze'), t100R=mr('cent'), tPlusR2=mr('plus',2), t48R=mr('quarante-huit'), t148R=mr('cent',2), tButsR=mr('buts');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t199C=mc('cent'), tPlusC=mc('plus'), t56C=mc('cinquante-six'), tReponds=mc('Réponds');
  const finTitre=tVoici0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 199 + 56 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc46E(c,T,528,360,[['199',t199C,JA],['+',tPlusC,BL],['56',t56C,JA],['=',t56C+.4,BL],['?',t56C+.4,'#ff8787']],120,900);
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    const cases=[['25',t25_0],['48',t48_0],['75',t75_0]];
    if(!enQ){ /* l'accroche : le terrain, le tableau de la saison, Ti Margo et son ballon */
      terrainFc46E(c,420);
      tableauSaisonFc46E(c,T,300,170,680,250,cases);
      margoFc46E(c,130,600,1.3);
      if(T>=tButs0){ bandeauFc46E(c,528,62,620,96); ligneFc46E(c,T,528,64,[['les buts',tButs0,BL],['de mon club',tClub0,JA]],58,580); }
      if(T>=tMois0) etiquetteME(c,'3 mois',640,500,62,{z:zoom(T,tMois0,.45),coul:'#e67700'});
      tab.maj(); return; }
    /* question et réponse : le haut = le tableau de la saison, le bas = le calcul */
    terrainFc46E(c,280);
    tableauSaisonFc46E(c,T,250,124,560,170,cases);
    margoFc46E(c,110,330,.8);
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(60,340,940,350,26); c.fill();
    if(!enR){ bandeauFc46E(c,528,62,700,96); ligneFc46E(c,T,528,64,[['25',q,'#74c0fc'],['+',q,BL],['48',q,JA],['+',q,BL],['75',q,'#74c0fc'],['=',tCombienQ,BL],['?',tCombienQ,'#ff8787']],64,660);
      if(T>=tCombienQ) etiquetteME(c,'? buts en tout',528,515,84,{z:zoom(T,tCombienQ,.45),coul:'#c2255c'}); }
    else {
      bandeauFc46E(c,528,62,720,96); ligneFc46E(c,T,528,64,[['25',r,'#74c0fc'],['+',r,BL],['48',r,JA],['+',r,BL],['75',r,'#74c0fc'],['=',t148R,BL],['148',t148R,OK]],64,680);
      const X=ligneFc46E(c,T,528,520,[['25',r,'#1864ab'],['+',r,'#212529'],['48',r,'#495057'],['+',r,'#212529'],['75',r,'#1864ab']],90,860);
      relierFc46E(c,(X[0][0]+X[0][1])/2,(X[4][0]+X[4][1])/2,468,60,entreE(T,tPlusR,t75R+.4),T>=t100R?'100':'',54);
      if(T>=tPlusR2) ligneFc46E(c,T,528,598,[['100',tPlusR2,'#d9480f'],['+',tPlusR2,'#212529'],['48',t48R,'#495057'],['=',t148R,'#212529'],['148',t148R,'#2b8a3e']],60,700);
      if(T>=tButsR){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(338,636,380,46,23); c.fill(); ligneFc46E(c,T,528,659,[['148 buts',tButsR,OK]],42,340); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de buts'),qd(`en tout${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('25 + 75 = 100',[t25R,tPlusR,t75R,t100R,t100R]),phraseE('100 + 48 = 148',[tPlusR2,tPlusR2,t48R,t148R,t148R])];

  poserMiniature(outils,tCombienQ+.5,`25 + 48 + 75${NBSP}?`,ardoiseMini([['25 + 48 + 75','#ffd43b'],['buts'],['en tout ?']]));
  return { clips,FIN,titre:'Les buts de la saison',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['138',tq('A'),tq('trente-huit')],['148',tq('B'),tq('quarante-huit')],['128',tq('C'),tq('vingt-huit')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=t148R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
