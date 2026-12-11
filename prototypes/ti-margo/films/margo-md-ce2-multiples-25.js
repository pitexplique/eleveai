/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 28 : « Les longueurs de piscine » (micro ce2_calcul_multiples_25), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-multiples-25-short.json.
   Ti Margo à la piscine : une longueur fait 25 m. Six longueurs : combien de mètres ? A 125, B 150, C 31 → B.
   Réponse : 4 × 25 = 100 ; 2 × 25 = 50 ; 150 m. Commentaire : 10 longueurs : ? m
   Dessins propres à l'épisode (suffixe Md28). Ceinture blanche.
   ============================================================ */

/* Une ligne de morceaux écrits chacun à son instant : parts = [[texte, t, couleur]] ; centrée en cx, réduite si plus large que maxW */
function ligneMd28E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push(x+w/2); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* La piscine : plage carrelée en haut, eau bleue, lignes d'eau rouges et blanches, plots de départ à gauche */
function piscineMd28E(c,cordes=true){ c.fillStyle='#e9ecef'; c.fillRect(-200,-200,1456,1120);
  c.strokeStyle='rgba(134,142,150,.35)'; c.lineWidth=3; for(let x=-200;x<1260;x+=70){ c.beginPath(); c.moveTo(x,-200); c.lineTo(x,190); c.stroke(); }
  c.fillStyle='#4dabf7'; c.fillRect(-200,190,1456,930);
  c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=4; for(let y=230;y<760;y+=48){ c.beginPath(); for(let x=-200;x<1260;x+=40) c.lineTo(x,y+Math.sin(x*.03)*6); c.stroke(); }
  if(cordes) [320,460,600].forEach(y=>{ for(let x=-180,i=0;x<1260;x+=34,i++){ c.fillStyle=i%2?'#f8f9fa':'#e03131'; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); } });
  c.fillStyle='#1864ab'; [250,390,530,670].forEach(y=>{ c.beginPath(); c.roundRect(-40,y-30,90,60,8); c.fill(); }); }
/* Une flèche de longueur : de x0 à x1 à la hauteur y ; sens 1 → , −1 ← ; u (0 → 1) la flèche qui avance */
function flecheMd28E(c,x0,x1,y,{sens=1,u=1,coul='#212529',ep=10}={}){ if(u<=0) return; const a=sens>0?x0:x1, b=sens>0?x1:x0, xe=a+(b-a)*Math.min(1,u);
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=ep; c.lineCap='round'; c.beginPath(); c.moveTo(a,y); c.lineTo(xe-sens*ep*2,y); c.stroke();
  c.beginPath(); c.moveTo(xe,y); c.lineTo(xe-sens*ep*3.4,y-ep*2.2); c.lineTo(xe-sens*ep*3.4,y+ep*2.2); c.closePath(); c.fill(); }

FILMS['multiples-25']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.2,'01-question':14.82,'01b-reponse':8.34,'02-commentaire':5.87,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tA0=m0('À'), tPiscine0=m0('piscine'), tLongueur0=m0('longueur'), t25_0=m0('vingt-cinq'), tMetres0=m0('mètres');
  const mq=(w,k=1)=>mot('01-question',w,k), tJeQ=mq('Je'), tNageQ=mq('nage'), tSixQ=mq('six'), tLongQ=mq('longueurs'), tCombienQ=mq('Combien'), tMetresQ=mq('mètres');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tQuatreR=mr('Quatre'), tCentR=mr('cent'), tDeuxR=mr('deux'), tPlusR=mr('plus'), t50R=mr('cinquante'), tCentR2=mr('cent',2), t150R=mr('cinquante',2);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tDixC=mc('dix'), tLongC=mc('longueurs'), tMetresC=mc('mètres'), tReponds=mc('Réponds');
  const finTitre=tA0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;

  /* le bandeau du haut, OPAQUE */
  function bandeau(c,txt,taille=70){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(118,25,820,120,60); c.fill(); ecrire(c,txt,528,85,taille,BL); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 10 longueurs : ? m */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneMd28E(c,T,528,340,[['10',tDixC,BL],[`longueurs${NBSP}:`,tLongC,BL]],110,900);
      ligneMd28E(c,T,528,520,[['?',tMetresC,JA],['m',tMetresC,BL]],130);
      tab.maj(); return; }

    const enR=T>=r; piscineMd28E(c,T<q||enR);
    if(T<q){ /* l'accroche : une longueur, 25 m */
      if(T>=tLongueur0) bandeau(c,T>=t25_0?`1 longueur${NBSP}: 25 m`:'1 longueur');
      if(T>=tLongueur0) flecheMd28E(c,90,970,390,{u:entreE(T,tLongueur0,tLongueur0+.8),ep:14});
      if(T>=t25_0) etiquetteME(c,`25${NBSP}m`,530,530,72,{z:zoom(T,t25_0,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    /* la question : 6 longueurs, aller et retour, numérotées */
    if(T>=tSixQ) bandeau(c,enR&&T>=t150R?`6 longueurs${NBSP}: 150 m`:(T>=tCombienQ?`6 longueurs${NBSP}: ? m`:'6 longueurs'));
    if(!enR){
      for(let i=0;i<6;i++){ const t=tSixQ+i*.2, y=230+i*84; if(T<t) continue;
        flecheMd28E(c,150,960,y,{sens:i%2?-1:1,u:entreE(T,t,t+.35),coul:i%2?'#1864ab':'#212529',ep:9});
        c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.arc(95,y,34,0,7); c.fill(); c.stroke();
        ecrire(c,String(i+1),95,y+2,50,'#212529'); }
      tab.maj(); return; }
    /* la réponse : tableau OPAQUE, 4 × 25 = 100 ; 2 × 25 = 50 ; 150 m */
    c.fillStyle='#212529'; c.beginPath(); c.roundRect(88,180,880,520,28); c.fill();
    ligneMd28E(c,T,528,280,[['4',tQuatreR,BL],['×',tQuatreR,JA],['25',tQuatreR,BL],['=',tCentR,BL],['100',tCentR,OK]],100,800);
    ligneMd28E(c,T,528,430,[['2',tDeuxR,BL],['×',tDeuxR,JA],['25',tPlusR,BL],['=',t50R,BL],['50',t50R,OK]],100,800);
    if(T>=tCentR2) etiquetteME(c,`150${NBSP}m`,528,590,80,{z:zoom(T,tCentR2,.45),coul:'#2b8a3e',lueur:T>=t150R?1:0});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('Je nage 6 longueurs.',[tJeQ,tNageQ,tSixQ,tLongQ]),phraseE(`Combien de mètres${NBSP}?`,[tCombienQ,mq('de'),tMetresQ])];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`150${NBSP}mètres`,[t150R])];

  poserMiniature(outils,q-.3,'6 longueurs<br>de piscine&nbsp;?',ardoiseMini([['1 longueur : 25 m','#ffd43b'],['6 longueurs'],['= ? m']]));
  return { clips,FIN,titre:'Les longueurs de piscine',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['125',tq('A'),tq('vingt-cinq')],['150',tq('B'),tq('cinquante')],['31',tq('C'),tq('un')]],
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
      else if(T<com){ T>=tCentR2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
