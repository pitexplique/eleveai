/* ============================================================
   Série Suites CP — SHORT 01 : « Le ballon suivant » (micro cp_suite_compter_avant). Outils : cp-commun.js + cp-suite.js (+ cp-entier.js).
   Voix : manim/voix/cp-suite-avant-short.json (validée le 28/11). La fête : ballons 37, 38, 39. J'en gonfle encore un : quel numéro ?
   B (40) : une nouvelle dizaine. Commentaire : quel nombre vient juste après 69 ? Ceinture blanche. Compte à rebours 8 s (règle du 28/11).
   ⭐ La question se joue SUR l'ardoise : les ballons restent visibles et IMMOBILES ; la carte est à droite sous l'ardoise (carteCoteE).
   ============================================================ */
FILMS['avant']=function(outils){
  const DUR={'00-accroche':8.76,'01-question':14.37,'01b-reponse':5.97,'02-commentaire':6.31,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes();
  carteCoteE(); finCourteS();

  const tFete=mot('00-accroche','fête'), tChaque=mot('00-accroche','Chaque');
  const tN=[mot('00-accroche','trente-sept'),mot('00-accroche','trente-huit'),mot('00-accroche','trente-neuf')];
  const tGonfle=mot('01-question','gonfle'), tQuel=mot('01-question','Quel'), tNum=mot('01-question','numéro');
  const tApres=mot('01b-reponse','Après'), t39r=mot('01b-reponse','trente-neuf'), tDiz=mot('01b-reponse','dizaine'), t40r=mot('01b-reponse','quarante');
  const t69=mot('02-commentaire','soixante-neuf'), tJuste=mot('02-commentaire','juste'), tRep=mot('02-commentaire','Réponds');
  const finTitre=tFete-.3;

  const XB=[150,385,620,870], YB=265, RB=100, COUL=['#ff6b6b','#4dabf7','#ffd43b','#69db7c'];
  /* un ballon numéroté : le ballon de cp-entier.js + son nombre au feutre ; bouge doucement SAUF pendant la question */
  function ballonN(c,i,s,T,z,lueur,coulTxt='#212529'){ if(z<=0) return;
    const calme=T>=q&&T<r, dy=calme?0:6*Math.sin(T*2.2+i*1.3);
    ballonAir(c,XB[i],YB+dy,RB,COUL[i],z,lueur);
    if(s&&z>=.6) ecrire(c,s,XB[i],YB+dy+4,s==='?'?92:76*Math.min(1.1,z),coulTxt); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 69, et juste après ? */
      if(T>=t69) caseS(c,'69',330,380,220,zoom(T,t69,.5));
      if(T>=tJuste){ caseS(c,'',730,380,220,zoom(T,tJuste,.5),{trou:true}); arcS(c,330,730,262,'+1',entreE(T,tJuste+.2,tJuste+.7),CRAIE.jaune,70); }
      if(T>=tRep) for(const [x,y] of [[200,620],[528,640],[860,620]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
      tab.maj(); return; }
    if(T>=tFete) fanionsS(c,20,1036,40,12);
    for(let i=0;i<3;i++){ const t0=tChaque+i*.18; if(T<t0) continue;
      const lu=T>=q&&T<r?0:pulseS(T,tN[i],tN[i]+.8);
      ballonN(c,i,T>=tN[i]?['37','38','39'][i]:'',T,zoom(T,t0,.45),lu); }
    for(let i=0;i<2;i++){ const t=tN[i+1]-.3; if(T>=t) arcS(c,XB[i],XB[i+1],132,'+1',entreE(T,t,t+.35),CRAIE.jaune,48); }
    /* le 4e ballon se gonfle pendant « Je gonfle encore un ballon », puis reste calme */
    if(T>=tGonfle){ const g=.15+.85*douxE(entreE(T,tGonfle,tGonfle+1.6));
      const s=T>=t40r?'40':(T>=tNum?'?':''), lu=T>=t40r?pulseS(T,t40r,t40r+2):0;
      ballonN(c,3,s,T,g,lu,T>=t40r?'#2b8a3e':'#212529');
      if(T>=t40r) arcS(c,XB[2],XB[3],132,'+1',entreE(T,t40r-.1,t40r+.3),CRAIE.ok,48); }
    /* la réponse : 39 → 40, le chiffre des dizaines change */
    if(T>=t39r&&T<com){ caseDizS(c,'39',330,630,140,zoom(T,t39r,.5),0);
      if(T>=tDiz) flecheS(c,528,630,110,1,CRAIE.jaune,entreE(T,tDiz,tDiz+.4));
      if(T>=t40r) caseDizS(c,'40',726,630,140,zoom(T,t40r,.5),1,pulseS(T,t40r,t40r+2)); }
    if(T>=t40r&&T<com) for(const [x,y] of [[1000,120],[960,420]]) etincelle(c,x,y,16+6*Math.sin(T*6+x));
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const lA=lettreS(A,'01-question','A'), lB=lettreS(A,'01-question','B'), lC=lettreS(A,'01-question','C'), lR=lettreS(A,'01b-reponse','B').t;

  poserMiniature(outils,tN[2]+.8,'37, 38, 39…<br>et après ?'+PARI,ardoiseMini([['37 38 39','#ffd43b'],['?','#8ce99a']]));
  return { clips,FIN,titre:'Le ballon suivant',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lR-r,
      phrase:[phraseE('Quel numéro ?',[tQuel,tNum,tNum])],pause:pauseQ,
      choix:[['<span style="font-size:42px">trente-dix</span>',lA.t-q,lA.apres-q],['40',lB.t-q,lB.apres-q],['30',lC.t-q,lC.apres-q]],
      tete:[[r+.1,'Réponse '],[lR,'B !']],reponse:[phraseE('Après 39 → 40',[tApres,t39r,tDiz,t40r])],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<com) tiMargoCoteE();
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.fier();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.fier();
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
