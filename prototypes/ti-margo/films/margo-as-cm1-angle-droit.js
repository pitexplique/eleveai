/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 83 : « Le yoga » (micro angle_droit), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-angle-droit-short.json.
   Ti Margo assise de profil sur un tapis, jambes allongées, dos droit ; un bouledogue l'imite. L'équerre touche le dos et les jambes sans trou → B (un angle droit).
   A : penchée en avant, l'angle devient plus petit ; C : en arrière, plus grand. Commentaire : trouve un angle droit autour de toi.
   Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As83).
   ============================================================ */

/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauAs83(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const eaAs83=u=>u<=0?0:u>=1?1:u*u*(3-2*u), radAs83=d=>d*Math.PI/180;
/* TI MARGO ASSISE, DE PROFIL (regarde à droite) : (x, y) = le COIN entre le devant du buste et le dessus des jambes ; dos = l'angle buste / jambes
   (90 = dos bien droit ; moins = penchée en avant ; plus = en arrière). Le devant du buste et le dessus des jambes sont des traits DROITS (l'équerre y colle). */
function margoAssiseAs83(c,T,x,y,s,dos=90){ const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=20; c.beginPath(); c.moveTo(-60,26); c.quadraticCurveTo(-150,34,-196,22); c.stroke(); c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-60,36); c.quadraticCurveTo(-150,44,-196,32); c.stroke();
  c.save(); c.rotate(radAs83(90-dos));
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.roundRect(-86,-196,86,206,[40,0,0,40]); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(-16,-92,12,62,0,0,7); c.fill();
  c.strokeStyle=VF; c.lineWidth=15; c.beginPath(); c.moveTo(-48,-160); c.lineTo(-40,-96); c.lineTo(-30,-44); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(-30,-40,10,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(-22,-244,64,46,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-40,-284],[-4,-286]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,18,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,13,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+5,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+7,ey-3,2.5,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(14,-236,20,.05*Math.PI,.6*Math.PI); c.stroke(); c.fillStyle='#5c1f0e'; c.beginPath(); c.arc(36,-252,3,0,7); c.fill();
  c.restore();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.roundRect(-30,0,290,38,[0,18,18,18]); c.fill(); c.stroke();
  c.fillStyle=V; c.beginPath(); c.ellipse(266,-16,15,30,.15,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Le BOULEDOGUE assis qui IMITE Ti Margo : pattes arrière allongées devant lui (vers la droite), tête de face : museau écrasé, grosses bajoues, langue qui pend, rides ; (x, yBas), s (de −100 à +196 × s en largeur, 330 × s de haut) */
function bouledogueAs83(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const F='#d4a373', FS='#7f5539', BL='#f8f1e7';
  c.fillStyle=F; c.strokeStyle=FS; c.lineWidth=4; c.beginPath(); c.ellipse(-84,-34,16,12,-.5,0,7); c.fill(); c.stroke();
  c.fillStyle='#c4925e'; c.beginPath(); c.roundRect(-10,-44,176,40,20); c.fill(); c.stroke(); c.beginPath(); c.ellipse(170,-30,15,24,.15,0,7); c.fill(); c.stroke();
  c.fillStyle=F; c.beginPath(); c.ellipse(-6,-112,84,104,0,0,7); c.fill(); c.stroke();
  c.fillStyle=BL; c.beginPath(); c.ellipse(14,-98,46,70,0,0,7); c.fill();
  c.fillStyle=F; c.beginPath(); c.roundRect(-4,-42,180,40,20); c.fill(); c.stroke(); c.fillStyle=BL; c.beginPath(); c.ellipse(180,-26,16,26,.15,0,7); c.fill(); c.stroke();
  for(const dx of [30,62]){ c.fillStyle=F; c.beginPath(); c.roundRect(dx-15,-120,30,84,14); c.fill(); c.stroke(); c.fillStyle=BL; c.beginPath(); c.ellipse(dx+4,-44,20,10,0,0,7); c.fill(); c.stroke(); }
  for(const sg of [-1,1]){ c.fillStyle='#6f4518'; c.strokeStyle=FS; c.beginPath(); c.moveTo(sg*60,-310); c.quadraticCurveTo(sg*104,-322,sg*108,-282); c.quadraticCurveTo(sg*92,-290,sg*74,-282); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle=F; c.strokeStyle=FS; c.beginPath(); c.ellipse(0,-246,96,74,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#9c6644'; c.lineWidth=4; for(const [yy,w] of [[-296,34],[-284,46],[-272,30]]){ c.beginPath(); c.moveTo(-w,yy); c.quadraticCurveTo(0,yy-10,w,yy); c.stroke(); }
  for(const sg of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(sg*44,-258,12,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*44+4,-262,4,0,7); c.fill(); }
  c.fillStyle='#4a3326'; c.beginPath(); c.ellipse(0,-226,50,30,0,0,7); c.fill();
  const lg=6*Math.sin(T*5); c.fillStyle='#f06595'; c.strokeStyle='#a61e4d'; c.lineWidth=3; c.beginPath(); c.roundRect(-14,-212,28,62+lg,14); c.fill(); c.stroke(); c.strokeStyle='#a61e4d'; c.beginPath(); c.moveTo(0,-206); c.lineTo(0,-170+lg); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#e9c79f'; c.strokeStyle=FS; c.lineWidth=4; c.beginPath(); c.ellipse(sg*30,-200,36,30,sg*.25,0,7); c.fill(); c.stroke(); c.fillStyle='#5c3d2e'; for(const [a,b] of [[18,-206],[34,-198],[44,-210]]){ c.beginPath(); c.arc(sg*a,b,2.5,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-236,24,14,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-7,-241,7,3.5,0,0,7); c.fill();
  c.restore(); }
/* Le JARDIN du yoga : ciel, soleil, herbe, un arbre ; le TAPIS violet de x0 à x1, dessus à y */
function jardinAs83(c,x0,x1,y,arbre=true){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#ffe066'; c.beginPath(); c.arc(930,160,56,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-50,360,1160,420); c.fillStyle='#69db7c'; for(let i=0;i<22;i++){ const a=(i*97)%1060, b=380+(i*53)%330; c.beginPath(); c.moveTo(a,b); c.lineTo(a+6,b-18); c.lineTo(a+12,b); c.closePath(); c.fill(); }
  if(arbre){ c.fillStyle='#8a5a2b'; c.fillRect(156,170,30,200); c.fillStyle='#2f9e44'; for(const [a,b,r] of [[170,150,70],[120,200,52],[222,196,54]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } }
  c.fillStyle='#9775fa'; c.strokeStyle='#6741d9'; c.lineWidth=4; c.beginPath(); c.moveTo(x0+30,y); c.lineTo(x1+30,y); c.lineTo(x1-10,y+40); c.lineTo(x0-10,y+40); c.closePath(); c.fill(); c.stroke(); }

FILMS['angle-droit']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.765, '01-question':18.09, '01b-reponse':12.315, '02-commentaire':7.155, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['angle-droit'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:44px!important;line-height:1.05;min-height:84px!important;}'; document.head.append(s2); }
  const finTitre=m0('Ce')-.08, tYo=m0('yoga'), tAs=m0("m'assois"), tJa=m0('jambes'), tAl=m0('allongées'), tDos=m0('dos'), tDr=m0('droit');
  const tEq=mq("L'équerre"), tMDos=mq('dos'), tMJa=mq('jambes'), tTr=mq('trou'), tQuel=mq('Quel'), tFo=mq('forment-ils');
  const rEq=mr("L'équerre"), rPile=mr('pile'), rDr=mr('droit'), rSi=mr('Si'), rPe=mr('penche'), rAv=mr('avant'), rPt=mr('petit'), rEt=mr('Et'), rPe2=mr('penche',2), rAr=mr('arrière'), rGr=mr('grand');
  const cTr=mc('trouve'), cAu=mc('autour'), cOu=mc('Où');
  /* l'angle du dos : droit, puis penché en avant, puis en arrière */
  const dosT=T=>T<rPe?90:T<rEt?90-30*eaAs83((T-rPe)/.8):T<rPe2?60+30*eaAs83((T-rEt)/.5):90+30*eaAs83((T-rPe2)/.8);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le yoga dans le jardin */
      jardinAs83(c,170,1000,600); margoAssiseAs83(c,T,360,600,1.15,90); bouledogueAs83(c,T,800,632,.78);
      if(T>=tAl&&T<tDos){ c.fillStyle=`rgba(255,212,59,${.35+.25*Math.sin((T-tAl)*7)})`; c.beginPath(); c.roundRect(326,592,320,62,20); c.fill(); }
      if(T>=tDr){ c.fillStyle=`rgba(255,212,59,${.35+.25*Math.sin((T-tDr)*7)})`; c.beginPath(); c.roundRect(252,365,116,240,20); c.fill(); }
      if(T<tAs) et(c,T,tYo,'le yoga',528,72,70,ROSE); else if(T<tAl) et(c,T,tAs,'je m’assois',528,72,70,BLEU); else if(T<tDr) et(c,T,tAl,'les jambes allongées',528,72,66,ORANGE); else et(c,T,tDr,'le dos bien droit',528,72,70,VERT,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cTr) ecrire(c,'trouve un angle droit',528,210,80,B); if(T>=cAu) ecrire(c,'autour de toi',528,310,80,B); if(T>=cOu) ecrire(c,`Où est-il${NBSP}?`,528,420,86,J);
      if(T>=cOu+.3){ c.save(); c.strokeStyle='#74c0fc'; c.lineWidth=10; c.lineJoin='round'; c.beginPath(); c.rect(150,500,190,170); c.stroke(); c.beginPath(); c.moveTo(245,500); c.lineTo(245,670); c.moveTo(150,585); c.lineTo(340,585); c.stroke();
        c.strokeStyle='#ffc078'; c.beginPath(); c.moveTo(420,560); c.lineTo(660,560); c.moveTo(440,560); c.lineTo(440,680); c.moveTo(640,560); c.lineTo(640,680); c.stroke();
        c.strokeStyle='#faa2c1'; c.beginPath(); c.rect(740,520,170,150); c.stroke(); c.beginPath(); c.moveTo(770,520); c.lineTo(770,670); c.stroke(); c.restore(); } }
    else if(T>=rSi){ /* en avant, l'angle se ferme ; en arrière, il s'ouvre */
      jardinAs83(c,60,640,640,false); const d=dosT(T), O=[250,640], tA=rPe-.2, tC=rPe2-.2; if(T>=tA){ c.fillStyle='rgba(31,59,44,.94)'; c.beginPath(); c.roundRect(18,124,640,214,26); c.fill(); }
      margoAssiseAs83(c,T,O[0],O[1],.95,d); angleFA(c,O,0,d,{L:1,coul:'rgba(0,0,0,0)',arc:1,r:96,coulArc:ORANGE,sommet:false});
      bouledogueAs83(c,T,820,660,.64);
      if(T<tC) piegeTA(c,T,'A',80,230,['en avant :','plus petit'],tA,tA,rPt+.3,{taille:80,r:44,maxW:560}); else piegeTA(c,T,'C',80,230,['en arrière :','plus grand'],tC,tC,rGr+.3,{taille:80,r:44,maxW:560}); }
    else { /* la question, puis la réponse : l'équerre contre le dos et les jambes */
      jardinAs83(c,160,960,630,false); const O=[400,590];
      bouledogueAs83(c,T,880,646,.7); margoAssiseAs83(c,T,O[0],O[1],1.4,90);
      equerreFA(c,O[0],O[1],{a:0,sens:1,L1:300,L2:230,z:T>=tEq?Math.min(1,zoom(T,tEq,.4)):0});
      if(T>=rPile) codeFA(c,O,[O[0],O[1]-100],[O[0]+100,O[1]],{t:52,u:(T-rPile)/.4,lueur:T<rDr+1?1:0});
      if(T>=tMDos&&T<r) et(c,T,tMDos,'mon dos',148,360,56,BLEU);
      if(T<tTr) et(c,T,tMJa,'mes jambes',720,210,56,ORANGE); else if(T<r) et(c,T,tTr,'sans trou',720,210,56,ROSE);
      if(T<rPile) bandeauAs83(c,T,[[`le dos et les jambes${NBSP}:`,tQuel,'#74c0fc'],['?',tFo,J]],80); else bandeauAs83(c,T,[['un angle droit',rPile,OK]],88); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Quel angle',tQuel,mq('angle')),ph(`forment-ils${NBSP}?`,tFo)],pause:pauseQ,
    choix:[['Plus petit qu’un angle droit','plus'],['Un angle droit','un'],['Plus grand qu’un angle droit','grand']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('un angle droit',mr('un'),mr('angle'),mr('droit'))],suite:[] };
  poserMiniature(outils,q-.3,'Le dos<br>et les jambes',ardoiseMini([['L’équerre touche','#ffd43b'],['dos et jambes :'],['quel angle ?']],560,310));
  return { clips,FIN,titre:"Le yoga",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
