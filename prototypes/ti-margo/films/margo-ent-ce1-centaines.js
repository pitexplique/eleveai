/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 04 : « Le grand bac de cubes » (micro ce1_entier_centaines), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-centaines-short.json.
   20 barres de 10 cubes : 10 barres font une plaque, donc 2 plaques (200 cubes). Bonne réponse C (2).
   Commentaire : combien de dizaines dans 4 centaines ? Matériel du coach (barres, plaques). Ceinture blanche.
   ============================================================ */

/* Le grand bac en bois (vu de face, ouvert) : (x0, y0) coin haut gauche, w, h */
function bacCeE(c,x0,y0,w,h){ c.fillStyle='#e9c79a'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(x0,y0,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.25)'; c.lineWidth=3; for(let y=y0+50;y<y0+h;y+=60){ c.beginPath(); c.moveTo(x0+8,y); c.lineTo(x0+w-8,y); c.stroke(); } }
/* L'atelier clair, avec des copeaux */
function atelierCeE(c){ c.fillStyle='#f1dcc0'; c.fillRect(0,0,1056,720);
  c.fillStyle='#c9a77c'; c.fillRect(0,640,1056,80);
  c.fillStyle='#f4d58d'; for(let k=0;k<18;k++){ const x=(k*157)%1056, y=656+(k*37)%54; c.beginPath(); c.ellipse(x,y,12,5,k,0,7); c.fill(); } }
/* Une suite de morceaux de texte écrits mot à mot, centrée sur x */
function motsCeE(c,T,x,y,parts,ts,taille,cols){ c.font=`800 ${taille}px "Segoe UI"`; const w=parts.map(s=>c.measureText(s).width+taille*.32), L=w.reduce((a,b)=>a+b,0);
  let xx=x-L/2; parts.forEach((s,k)=>{ const cx=xx+w[k]/2; xx+=w[k]; if(T>=ts[k]) ecrire(c,s,cx,y,taille,cols?cols[k]:CRAIE.blanc); }); }

FILMS['centaines']=function(outils){
  const DUR={'00-accroche':4.87,'01-question':12.08,'01b-reponse':8.39,'02-commentaire':7.445,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tBac=m0('bac'), tVingt0=m0('vingt'), tDix0=m0('dix');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien'), tQCent=mq('cent');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tDix=mr('Dix'), tFont=mr('font'), tPlaque=mr('plaque'), tVingt=mr('Vingt'), tDeux=mr('deux'), tPlaques=mr('plaques'), t200=mr('Deux',2), tCubes=mr('cubes');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDizC=mc('dizaines'), tQuatreC=mc('quatre'), tCentC=mc('centaines'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  /* le bac : 2 rangées de 10 barres ; en réponse, chaque rangée se serre et devient une plaque */
  const S=22, X0=330, PAS=40, YR=[430,668], XP=X0+4.5*PAS;
  function rangee(c,T,j,tSerre){ const u=T>=r?douxE(entreE(T,tSerre,tSerre+.7)):0, fait=T>=r&&T>=tSerre+.75;
    if(fait){ plaqueCentE(c,XP,YR[j],S,1,(T<tSerre+1.6)||(T>=t200)?.7:0); return; }
    for(let i=0;i<10;i++){ const x0=X0+i*PAS, x1=XP-4.5*S+i*S; const t=tVingt0+(j*10+i)*.04;
      barreDixE(c,x0+(x1-x0)*u,YR[j],S,T>=q?1:zoom(T,t,.35),T>=r&&T>=tDix&&j===0&&u===0?.6:0); } }
  function dessiner(T){ const c=tab.c; tab.effacer();
    atelierCeE(c);
    if(T>=com){ /* À toi : 4 plaques, combien de dizaines ? */
      for(let i=0;i<4;i++){ const t=tQuatreC+i*.12; if(T>=t) plaqueCentE(c,160+i*245,500,22,zoom(T,t,.4)); }
      if(T>=tCentC){ bandeauE(c,600,580,420,80,1); ecrire(c,'4 centaines',600,582,52*zoom(T,tCentC,.4),CRAIE.r2); }
      if(T>=tDizC){ bandeauE(c,600,120,460,110,1); ecrire(c,'? dizaines',600,122,72*zoom(T,tDizC,.4),CRAIE.jaune); }
      tab.maj(); return; }

    bacCeE(c,250,180,520,520);
    rangee(c,T,0,tDix+.2); rangee(c,T,1,tVingt+.2);
    if(T<r){
      if(T>=tVingt0){ bandeauE(c,528,80,760,104,1); motsCeE(c,T,528,82,['20 barres','de 10 cubes'],[tVingt0,tDix0],66,[CRAIE.jaune,CRAIE.blanc]); }
      if(T>=q&&T>=tQCombien){ ecrire(c,'?',900,330,170*zoom(T,tQCombien,.5),'#e67700');
        if(T>=tQCent){ bandeauE(c,900,495,270,140,1); ecrire(c,'plaques',900,465,52,CRAIE.blanc); ecrire(c,'de 100',900,527,52,CRAIE.r2); } }
    } else {
      if(T>=tDix) bandeauE(c,528,80,760,104,1);
      if(T<tVingt) motsCeE(c,T,528,82,['10 barres','=','1 plaque'],[tDix,tFont,tPlaque],66,[CRAIE.r1,CRAIE.blanc,CRAIE.r2]);
      else motsCeE(c,T,528,82,['20 barres','=','2 plaques'],[tVingt,tDeux,tDeux],66,[CRAIE.r1,CRAIE.blanc,CRAIE.ok]);
      if(T>=t200){ bandeauE(c,915,420,250,190,1); ecrire(c,'200',915,390,90*zoom(T,t200,.4),CRAIE.ok); if(T>=tCubes) ecrire(c,'cubes',915,465,48,CRAIE.blanc); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de plaques de cent peut-on faire ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('20 barres : 2 plaques',[tVingt,tVingt+.3,tDeux-.05,tDeux,tPlaques]);

  poserMiniature(outils,q-.3,'Combien<br>de plaques ?',ardoiseMini([['20 barres de 10','#ffd43b'],['? plaques de 100']]));
  return { clips,FIN,titre:'Le grand bac de cubes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['10',tq('A'),tq('dix')],['20',tq('B'),tq('vingt')],['2',tq('C'),tq('deux')]],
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
      else if(T<com){ T>=t200?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
