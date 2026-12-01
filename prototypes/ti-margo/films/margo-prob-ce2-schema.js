/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 08 : « Les cartes de mon album » (micro ce2_probleme_schema_barre), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-schema-short.json.
   90 cartes : animaux et voitures ; 55 animaux. Le schéma : le tout 90, les parts 55 et « ? ».
   Bonne réponse B (35) : le « ? » est sur une part, 90 − 55 = 35. Commentaire : 60 bonbons en 2 parts pareilles. Ceinture blanche.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe8(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Une case de schéma (x0, y ; w × h) avec son texte ; lueur = halo doré */
function caseDe8(c,x0,y,w,h,txt,{coul='rgba(255,255,255,.12)',tc=CRAIE.blanc,u=1,lueur=0}={}){ if(u<=0) return; const W=w*Math.min(1,u);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x0-8,y-8,W+16,h+16,14); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y,W,h,8); c.fill(); c.stroke();
  if(u>=1&&txt) ecrire(c,txt,x0+w/2,y+h/2+h*.04,h*.62,tc); }
/* Une petite carte d'album (x, y ; w) : sorte 0 = animal (un chat), 1 = voiture */
function carteAlbumDe8(c,x,y,w,sorte,k){ const h=w*1.3; c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,6); c.fill(); c.stroke();
  c.fillStyle=sorte?['#d0ebff','#e3fafc'][k%2]:['#fff3bf','#d3f9d8'][k%2]; c.fillRect(x-w/2+5,y-h/2+5,w-10,h-10);
  if(sorte){ c.fillStyle=['#e03131','#1c7ed6','#fcc419'][k%3]; c.beginPath(); c.roundRect(x-w*.36,y-w*.05,w*.72,w*.22,5); c.roundRect(x-w*.2,y-w*.2,w*.38,w*.18,5); c.fill();
    c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(x+sx*w*.2,y+w*.18,w*.09,0,7); c.fill(); } }
  else { c.fillStyle=['#ff922b','#868e96','#e8590c'][k%3]; c.beginPath(); c.arc(x,y,w*.24,0,7); c.fill();
    c.beginPath(); c.moveTo(x-w*.22,y-w*.1); c.lineTo(x-w*.16,y-w*.34); c.lineTo(x-w*.02,y-w*.2); c.moveTo(x+w*.22,y-w*.1); c.lineTo(x+w*.16,y-w*.34); c.lineTo(x+w*.02,y-w*.2); c.fill();
    c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(x+sx*w*.09,y-w*.02,w*.035,0,7); c.fill(); } } }
/* Un bonbon emballé (x, y ; w) */
function bonbonDe8(c,x,y,w,coul){ c.fillStyle=coul; c.beginPath(); c.ellipse(x,y,w*.3,w*.22,0,0,7); c.fill();
  c.beginPath(); c.moveTo(x-w*.28,y); c.lineTo(x-w*.5,y-w*.18); c.lineTo(x-w*.5,y+w*.18); c.closePath(); c.moveTo(x+w*.28,y); c.lineTo(x+w*.5,y-w*.18); c.lineTo(x+w*.5,y+w*.18); c.closePath(); c.fill();
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-w*.08,y-w*.08,w*.08,w*.05,0,0,7); c.fill(); }

FILMS['schema']=function(outils){
  const DUR={'00-accroche':9.34,'01-question':13.785,'01b-reponse':10.785,'02-commentaire':12.205,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tAlbum=m0('album'), t90=m0('quatre-vingt-dix'), tAnimaux0=m0('animaux'), tVoitures0=m0('voitures'), t55=m0('Cinquante-cinq');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tInterro=mr("d'interrogation"), tPart=mr('part'), t90r=mr('Quatre-vingt-dix'), tMoins=mr('moins'), t55r=mr('cinquante-cinq'), t35r=mr('trente-cinq'), tVroum=mr('Vroum');
  const mc=w=>mot('02-commentaire',w), tSchema=mc('schéma'), t60=mc('Soixante'), tDeuxC=mc('deux'), tPareilles=mc('pareilles'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  const X0=78, W=900, H=100, Y1=340, Y2=Y1+H+18, WA=W*55/90;
  function schema(c,T){
    if(T>=t90) caseDe8(c,X0,Y1,W,H,'90',{u:entreE(T,t90,t90+.6)});
    if(T>=tAnimaux0) caseDe8(c,X0,Y2,WA,H,T>=t55?'55':'',{coul:'rgba(255,146,43,.35)',u:entreE(T,tAnimaux0,tAnimaux0+.6),lueur:T>=r&&T>=t55r&&T<t35r?.7:0});
    if(T>=tVoitures0){ const rep=T>=r&&T>=t35r; caseDe8(c,X0+WA,Y2,W-WA,H,rep?'35':'?',{coul:'rgba(77,171,247,.35)',tc:rep?CRAIE.ok:CRAIE.jaune,u:entreE(T,tVoitures0,tVoitures0+.6),lueur:T>=r&&T>=tInterro&&T<t90r?.8:0}); }
    if(T>=tAnimaux0) ecrire(c,'animaux',X0+WA/2,Y2+H+44,46,'#ffc078');
    if(T>=tVoitures0) ecrire(c,'voitures',X0+WA+(W-WA)/2,Y2+H+44,46,'#a5d8ff');
  }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 60 bonbons, 2 parts pareilles */
      if(T>=t60){ for(let i=0;i<6;i++) bonbonDe8(c,200+i*130,110,110,['#e64980','#fcc419','#4dabf7','#51cf66','#be4bdb','#ff922b'][i]);
        caseDe8(c,X0,250,W,H,'60',{u:entreE(T,t60,t60+.6)}); pastilleDe8(c,'60 bonbons',528,192,76,{z:zoom(T,t60,.5)}); }
      if(T>=tDeuxC){ const u=entreE(T,tDeuxC,tDeuxC+.6); caseDe8(c,X0,250+H+18,W/2,H,'?',{coul:'rgba(255,212,59,.2)',tc:CRAIE.jaune,u}); caseDe8(c,X0+W/2,250+H+18,W/2,H,'?',{coul:'rgba(255,212,59,.2)',tc:CRAIE.jaune,u}); }
      if(T>=tPareilles) ecrire(c,'2 parts pareilles',528,560,60*zoom(T,tPareilles,.4),CRAIE.ok);
      if(T>=tCombienC) ecrire(c,'?',528,660,100*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T<r){ /* l'album ouvert : des animaux à gauche, des voitures à droite (décor) */
      if(T>=tAlbum){ const z=Math.min(1,zoom(T,tAlbum,.4)); c.save(); c.translate(528,170); c.scale(z*.95,z*.95);
        c.fillStyle='#862e9c'; c.beginPath(); c.roundRect(-440,-150,880,300,16); c.fill(); c.fillStyle='#fff9db'; c.fillRect(-425,-138,415,276); c.fillRect(10,-138,415,276);
        for(let k=0;k<8;k++){ const sorte=k>=4?1:0, i=k%4; carteAlbumDe8(c,(sorte?60:-375)+i*100+(i>1?0:0),-62+(i%2)*0+0,80,sorte,k); }
        for(let k=0;k<8;k++){ const sorte=k>=4?1:0, i=k%4; carteAlbumDe8(c,(sorte?60:-375)+i*100,62,80,sorte,k+1); }
        c.restore(); }
      schema(c,T);
      if(T>=q&&T>=tQCombien) ecrire(c,'voitures : ?',528,672,52*zoom(T,tQCombien,.5),'#e67700');
    } else {
      schema(c,T);
      if(T>=t90r){ bandeauE(c,528,190,700,140,entreE(T,t90r-.2,t90r+.1)); formuleE(c,T,528,190,['90','−','55','=','35'],[t90r,tMoins,t55r,t35r,t35r],100,[CRAIE.blanc,CRAIE.blanc,'#ffc078',CRAIE.blanc,CRAIE.ok]); }
      if(T>=tVroum){ const u=entreE(T,tVroum-.2,tVroum+1.3); voitureE(c,-150+1350*u,312,120,'#e03131'); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de cartes de voitures ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('90 − 55 = 35',[t90r,tMoins,t55r,t35r,t35r]);

  poserMiniature(outils,q-.3,'Le schéma<br>en barres',ardoiseMini([['90 cartes','#ffd43b'],['55 animaux'],['? voitures']]));
  return { clips,FIN,titre:'Les cartes de mon album',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['145',tq('A'),tq('quarante-cinq')],['35',tq('B'),tq('trente-cinq')],['45',tq('C'),tq('quarante-cinq',2)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=t35r?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
