/* ============================================================
   Série Suites CP — SHORT 04 : « La tache de peinture » (micro cp_suite_completer). Outils : cp-commun.js + cp-suite.js (+ cp-entier.js).
   Voix : manim/voix/cp-suite-completer-short.json (validée le 28/11). Ti Margo peint 5, 10, 15, 20, 25… Oups ! Une tache cache un nombre.
   Quel nombre est caché ? C (20). Commentaire : 60, 61, ?, 63. Ceinture blanche. Rebours 8 s.
   ⭐ La question se joue SUR l'ardoise : les cartes et la tache restent visibles et calmes ; la carte est à droite sous l'ardoise.
   ============================================================ */
FILMS['completer']=function(outils){
  const DUR={'00-accroche':7.79,'01-question':15.73,'01b-reponse':5.86,'02-commentaire':9.4,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes();
  carteCoteE(); finCourteS();

  const tPeins=mot('00-accroche','peins'), tCinq=mot('00-accroche','cinq'), tOups=mot('00-accroche','Oups'), tTache=mot('00-accroche','tache');
  const lu=[mot('01-question','Cinq'),mot('01-question','dix'),mot('01-question','quinze'),mot('01-question','tache'),mot('01-question','vingt-cinq')];
  const tQuel=mot('01-question','Quel'), tNombre=mot('01-question','nombre'), tCache=mot('01-question','caché');
  const tDe=mot('01b-reponse','De'), t15=mot('01b-reponse','quinze'), t20=mot('01b-reponse','vingt'), t25=mot('01b-reponse','vingt-cinq');
  const c60=mot('02-commentaire','soixante'), c61=mot('02-commentaire','un'), cTrou=mot('02-commentaire','trou'), c63=mot('02-commentaire','soixante-trois');
  const tQuel2=mot('02-commentaire','Quel'), tRep=mot('02-commentaire','Réponds');
  const finTitre=tPeins-.08;

  const XS=[120,322,528,734,936], YC=330, W=170, N=['5','10','15','20','25'], COUL=['#e03131','#1971c2','#2f9e44','#f08c00','#9c36b5'];
  /* les cartes se peignent une à une pendant « Je peins des nombres de cinq en cinq » */
  const tP=XS.map((_,i)=>tPeins+.1+i*(tOups-.6-tPeins)/5);
  /* le pinceau : (x, y) = la pointe */
  function pinceauS(c,x,y,a=-.6){ c.save(); c.translate(x,y); c.rotate(a);
    c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-14,-30,-10,-46); c.lineTo(10,-46); c.quadraticCurveTo(14,-30,0,0); c.fill();
    c.fillStyle='#adb5bd'; c.fillRect(-12,-70,24,26); c.fillStyle='#8d5524'; c.beginPath(); c.roundRect(-9,-190,18,122,8); c.fill(); c.restore(); }
  /* la tache de peinture bleue (des ronds qui se chevauchent), qui grossit de 0 à 1 */
  function tacheS(c,x,y,z,lueur=0){ if(z<=0) return; const k=Math.min(1.15,z);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,125*k,0,7); c.fill(); }
    c.fillStyle='#3b5bdb';
    for(const [dx,dy,rr] of [[0,0,88],[-62,-40,40],[66,-46,34],[70,40,44],[-58,54,38],[0,-86,24],[96,-4,22],[-104,6,24],[24,90,26]]){ c.beginPath(); c.arc(x+dx*k,y+dy*k,rr*k,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-28*k,y-30*k,22*k,12*k,-.5,0,7); c.fill(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 60, 61, ?, 63 */
      const xs=[150,390,630,870];
      if(T>=c60) caseS(c,'60',xs[0],400,190,zoom(T,c60,.5));
      if(T>=c61) caseS(c,'61',xs[1],400,190,zoom(T,c61,.5));
      if(T>=cTrou) caseS(c,'',xs[2],400,190,zoom(T,cTrou,.5),{trou:true,lueur:T>=tQuel2?pulseS(T,tQuel2,tRep):0});
      if(T>=c63) caseS(c,'63',xs[3],400,190,zoom(T,c63,.5));
      if(T>=c61) arcS(c,xs[0],xs[1],295,'+1',entreE(T,c61,c61+.4),CRAIE.jaune,56);
      if(T>=tRep) for(const [x,y] of [[200,640],[528,660],[860,640]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
      tab.maj(); return; }
    /* les 5 cartes peintes */
    XS.forEach((x,i)=>{ if(T<tP[i]) return; const lueur=T>=q&&T<r?pulseS(T,lu[i],lu[i]+.9):0;
      if(i===3&&T>=t20) caseS(c,'20',x,YC,W,1,{coul:'#2b8a3e',lueur:pulseS(T,t20,t20+2)});
      else caseS(c,N[i],x,YC,W,zoom(T,tP[i],.4),{coul:COUL[i],lueur}); });
    /* le pinceau suit les cartes pendant qu'il peint */
    if(T>=tPeins&&T<tOups+.3){ const k=Math.min(4,Math.floor((T-tPeins)/((tOups-.6-tPeins)/5))); const w=Math.sin(T*14)*10;
      pinceauS(c,XS[k]+40+w,YC-60+Math.cos(T*14)*6); }
    /* la tache : elle vole du pinceau à « Oups », se pose sur le 20 à « tache » ; elle s'efface à « vingt » (réponse) */
    if(T>=tOups){ const v=douxE(entreE(T,tOups,tTache)), x=XS[4]+(XS[3]-XS[4])*v, y=YC-260+260*v-120*Math.sin(Math.PI*v);
      const z=T<t20?(.35+.65*v):1-entreE(T,t20,t20+.5), lue=T>=q&&T<r?pulseS(T,lu[3],lu[3]+.9):0;
      if(z>0) tacheS(c,x,y,z,lue);
      if(T>=tCache&&T<t20) ecrire(c,'?',XS[3],YC+6,110,CRAIE.jaune); }
    /* la réponse : de 5 en 5 */
    if(T>=tDe&&T<com) for(let i=0;i<4;i++){ const t=tDe+.25+i*.2; if(T>=t) arcS(c,XS[i],XS[i+1],YC-W/2-8,'+5',entreE(T,t,t+.35),CRAIE.jaune,56); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const lA=lettreS(A,'01-question','A'), lB=lettreS(A,'01-question','B'), lC=lettreS(A,'01-question','C'), lR=lettreS(A,'01b-reponse','C').t;

  poserMiniature(outils,tTache+.8,'Quel nombre<br>est caché ?'+PARI,ardoiseMini([['5 10 15 ? 25','#ffd43b']],420,180));
  return { clips,FIN,titre:'La tache de peinture',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lR-r,
      phrase:[phraseE('Quel nombre est caché ?',[tQuel,tNombre,tCache,tCache,tCache])],pause:pauseQ,
      choix:[['16',lA.t-q,lA.apres-q],['30',lB.t-q,lB.apres-q],['20',lC.t-q,lC.apres-q]],
      tete:[[r+.1,'Réponse '],[lR,'C !']],reponse:[phraseE('15, 20, 25',[t15,t20,t25])],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<com) tiMargoCoteE();
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.fier();
      else if(T<q){ T<tOups?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<com) g.fier();
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
