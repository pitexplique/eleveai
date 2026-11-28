/* ============================================================
   Série Ti Margo, calcul CP — SHORT 08 : « Les tours de cubes » (micro cp_mult_sens), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-mult-sens-short.json.
   Trois tours de 4 cubes (rouge, verte, bleue). Combien de cubes ? Bonne réponse C (12) : 3 fois 4 = 4 + 4 + 4 = 12.
   Commentaire : deux tables, quatre chaises à chaque table. Au CP on écrit « 3 fois 4 », jamais le signe. Ceinture blanche.
   ============================================================ */

/* Une table ronde vue de face, avec ses chaises autour (n chaises : 2 à gauche, 2 à droite) */
function chaiseE_ms(c,x,yBas,s,dir,coul,z=1,lueur=0){ if(z<=0) return; const k=s*Math.min(1.12,z);
  c.save(); c.translate(x,yBas); c.scale(dir*k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-70,70,95,0,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.lineWidth=5;
  c.beginPath(); c.roundRect(-38,-150,16,150,6); c.fill(); c.stroke();          /* le dossier et le pied arrière */
  c.beginPath(); c.roundRect(-38,-150,62,22,8); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-38,-72,82,18,6); c.fill(); c.stroke();            /* l'assise */
  c.beginPath(); c.roundRect(28,-58,14,58,5); c.fill(); c.stroke();             /* le pied avant */
  c.restore(); }
function tableE_ms(c,x,yBas,w){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=6;
  c.beginPath(); c.ellipse(x,yBas-120,w/2,26,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#b07a43'; c.beginPath(); c.roundRect(x-14,yBas-110,28,110,6); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(x,yBas-4,60,12,0,0,7); c.fill(); c.stroke(); }

FILMS['mult-sens']=function(outils){
  const DUR={'00-accroche':6.17,'01-question':10.395,'01b-reponse':7.675,'02-commentaire':9.53,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tJe=m0('Je'), tTrois0=m0('trois'), tTours0=m0('tours'), tChaque0=m0('Chaque'), tQuatre0=m0('quatre'), tCubes0=m0('cubes');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tTrois=mr('Trois'), tFois=mr('fois'), tQuatre=mr('quatre'), tQ2=mr('quatre',2), tPlus1=mr('plus'), tQ3=mr('quatre',3), tPlus2=mr('plus',2), tQ4=mr('quatre',4), tDouze=mr('Douze');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDeuxC=mc('deux'), tTables=mc('tables'), tQuatreC=mc('quatre'), tChaises=mc('chaises'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tJe-.08;

  /* trois tours de 4 cubes : la rouge, la verte, la bleue */
  const XS=[250,528,806], COUL=['#ff6b6b','#51cf66','#4dabf7'], S=102, SOL=600;
  const tTour=k=>tJe+.25+k*.35;
  function decor(c){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720); c.fillStyle='#b07a43'; c.fillRect(0,SOL,1056,80);
    c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let x=0;x<1056;x+=120){ c.beginPath(); c.moveTo(x,SOL); c.lineTo(x-40,720); c.stroke(); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* deux tables, quatre chaises à chaque table */
      decor(c);
      const CH=[[-1,-112,0,-34],[1,112,1,-34],[-1,-182,2,0],[1,182,3,0]];
      [[268,0],[788,1]].forEach(([x,k])=>{ if(T<tDeuxC+k*.3) return;
        const z=zoom(T,tDeuxC+k*.3,.4), lu=T>=tChaises&&T<tCombienC?.6:0, coul=k?'#4dabf7':'#ff922b';
        const ch=j=>{ const [d,dx,,dy]=CH[j], t=tQuatreC+k*.5+j*.1; if(T>=t) chaiseE_ms(c,x+dx,SOL+20+dy,1.45,-d,coul,zoom(T,t,.4),lu); };
        ch(0); ch(1);
        c.save(); c.translate(x,SOL+20); c.scale(1.4*Math.min(1.1,z),1.4*Math.min(1.1,z)); tableE_ms(c,0,0,200); c.restore();
        ch(2); ch(3); });
      if(T>=tDeuxC) ecrire(c,'2 tables',528,80,80*zoom(T,tDeuxC,.4),CRAIE.blanc);
      if(T>=tQuatreC){ rondNombreE(c,'4',268,250,50,{z:zoom(T,tQuatreC,.5),coul:'#ffc078'}); rondNombreE(c,'4',788,250,50,{z:zoom(T,tQuatreC+.5,.5),coul:'#74c0fc'}); }
      if(T>=tCombienC) ecrire(c,'?',528,260,170*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }

    decor(c);
    const enRep=T>=r;
    XS.forEach((x,k)=>{ const t0=tTour(k);
      if(T<t0&&!enRep) return;
      const lu=enRep&&T>=[tQ2,tQ3,tQ4][k]&&T<tDouze+.6?.8:(T>=tQCombien&&T<r?.35:0);
      for(let j=0;j<4;j++){ const t=t0+j*.08; if(T<t&&!enRep) continue;
        cubeE(c,x,SOL-j*S*.98,S,COUL[k],enRep?1:zoom(T,t,.4),lu); }
      if(T>=tQuatre0+k*.25&&!enRep) rondNombreE(c,'4',x,SOL-4*S-46,42,{z:zoom(T,tQuatre0+k*.25,.5)}); });
    if(!enRep){
      if(T>=tTrois0) ecrire(c,T>=tQuatre0?'3 tours de 4':'3 tours',528,58,74*zoom(T,tTrois0,.4),CRAIE.blanc);
      if(T>=tQCombien&&T<r) ecrire(c,'?',960,300,150*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      /* 4 + 4 + 4 : un « 4 » sous chaque tour, puis le résultat */
      [[tQ2,0],[tQ3,1],[tQ4,2]].forEach(([t,k])=>{ if(T>=t) rondNombreE(c,'4',XS[k],SOL-4*S-46,44,{z:zoom(T,t,.5),coul:CRAIE.ok}); });
      bandeauE(c,528,58,540,96,entreE(T,tTrois-.2,tTrois+.1));
      if(T>=tTrois) formuleE(c,T,528,58,['3','fois','4'],[tTrois,tFois,tQuatre],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      if(T>=tQ2){ bandeauE(c,528,670,820,84,entreE(T,tQ2-.2,tQ2+.1));
        formuleE(c,T,528,670,['4','+','4','+','4','=','12'],[tQ2,tPlus1,tQ3,tPlus2,tQ4,tDouze,tDouze],70); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de cubes en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('3 fois 4 = 12',[tTrois,tFois,tQuatre,tDouze,tDouze]);

  poserMiniature(outils,q-.3,'3 tours<br>de 4 cubes',ardoiseMini([['3 fois 4','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les tours de cubes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['7',tq('A'),tq('sept')],['3',tq('B'),tq('trois')],['12',tq('C'),tq('douze')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tDouze?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
