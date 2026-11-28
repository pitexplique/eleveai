/* ============================================================
   Série Ti Margo, calcul CP — SHORT 05 : « Les carottes du lapin » (micro cp_sous_calculer), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-sous-calculer-short.json.
   Mon lapin a 7 carottes, il en croque 3 : combien en reste-t-il ? Bonne réponse C (4) ; je recule de 3 : 6, 5, 4.
   Commentaire : 8 − 2, recule de deux. Ceinture blanche.
   ============================================================ */
FILMS['sous-calculer']=function(outils){
  const DUR={'00-accroche':5.69,'01-question':11.705,'01b-reponse':7.73,'02-commentaire':7.725,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tMon=m0('Mon'), tLapin=m0('lapin'), tSept0=m0('sept'), tCroque=m0('croque'), tTrois0=m0('trois');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tRecule=mr('recule'), tTrois=mr('trois'), tSix=mr('six'), tCinq=mr('cinq'), tQuatre=mr('quatre'), tQuatre2=mr('quatre',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tHuitC=mc('huit'), tMoinsC=mc('moins'), tDeuxC=mc('deux'), tRecule2=mc('Recule'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  /* une carotte debout : (x, yBas) = la pointe en bas ; h = la hauteur ; mangee (0 → 1) : il n'en reste que le haut */
  function carotte(c,x,yBas,h,{z=1,lueur=0,mangee=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,-h*.5,h*.3,lueur);
    const w=h*.36, haut=-h*.78;
    c.fillStyle='#2f9e44'; for(const a of [-.45,0,.45]){ c.save(); c.translate(0,haut); c.rotate(a); c.beginPath(); c.ellipse(0,-h*.12,w*.16,h*.14,0,0,7); c.fill(); c.restore(); }
    if(mangee<1){ c.globalAlpha=1-mangee*.8; c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=4;
      c.beginPath(); c.moveTo(-w/2,haut); c.quadraticCurveTo(0,haut-w*.25,w/2,haut); c.lineTo(0,0); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#d9480f'; c.lineWidth=3; for(const v of [.3,.5,.7]){ c.beginPath(); c.moveTo(-w*.5*(1-v)+2,haut*(1-v)); c.lineTo(-w*.5*(1-v)+w*.18,haut*(1-v)); c.stroke(); }
      c.globalAlpha=1; }
    c.restore(); }
  /* un lapin assis, de profil vers la droite : (x, yBas) ; s = l'échelle (≈ 230 px de haut à s = 1) ; machoire = il croque */
  function lapin(c,x,yBas,s,{T=0,croque=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=4;
    c.beginPath(); c.arc(-70,-55,22,0,7); c.fill(); c.stroke();                        /* la queue */
    c.beginPath(); c.ellipse(-10,-70,75,70,0,0,7); c.fill(); c.stroke();               /* le corps */
    c.beginPath(); c.ellipse(40,-8,32,14,0,0,7); c.fill(); c.stroke();                 /* la patte */
    const ty=-160+Math.sin(T*2)*3;
    for(const [dx,a] of [[30,-.25],[58,.12]]){ c.save(); c.translate(dx,ty-30); c.rotate(a); c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(0,-55,17,58,0,0,7); c.fill(); c.stroke();
      c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,-55,8,42,0,0,7); c.fill(); c.restore(); }
    c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(52,ty,52,44,0,0,7); c.fill(); c.stroke();  /* la tête */
    c.fillStyle='#212529'; c.beginPath(); c.arc(68,ty-10,7,0,7); c.fill();
    c.fillStyle='#ff8787'; c.beginPath(); c.arc(100,ty+4,7,0,7); c.fill();
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(88,ty+20+croque*6); c.quadraticCurveTo(96,ty+26+croque*8,104,ty+18); c.stroke();
    c.restore(); }

  const CX=k=>350+k*105, CY=560, CH=300;       /* 7 carottes, de gauche à droite */
  const MANGEES=[6,5,4];
  /* la droite des nombres de 0 à 8, sous les carottes */
  const DX=k=>130+k*105, DY=640;
  function droite(c,T,{hi={},jusqua=8}={}){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(70,DY); c.lineTo(DX(jusqua)+40,DY); c.stroke();
    for(let k=0;k<=jusqua;k++){ c.beginPath(); c.moveTo(DX(k),DY-14); c.lineTo(DX(k),DY+14); c.stroke(); ecrire(c,String(k),DX(k),DY+46,52,hi[k]||CRAIE.blanc); } }

  function decor(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,300); c.fillStyle='#8f5b34'; c.fillRect(0,300,1056,420);
    c.fillStyle='#69db7c'; c.fillRect(0,290,1056,22); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 8 − 2 = ? avec 8 carottes */
      c.fillStyle='#8f5b34'; c.fillRect(0,0,1056,720);
      for(let k=0;k<8;k++){ const t=tHuitC+k*.08; if(T>=t) carotte(c,130+k*114,580,320,{z:zoom(T,t,.4),lueur:T>=tRecule2&&T<tDis&&k>=6?.7:0}); }
      if(T>=tHuitC){ bandeauE(c,528,110,560,140,entreE(T,tHuitC-.2,tHuitC+.1)); formuleE(c,T,528,110,['8','−','2','=','?'],[tHuitC,tMoinsC,tDeuxC,tDeuxC+.4,tDeuxC+.4],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tRecule2){ /* une flèche vers la gauche */ const u=entreE(T,tRecule2,tRecule2+.6); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=10; c.lineCap='round';
        c.beginPath(); c.moveTo(1000,650); c.lineTo(1000-300*u,650); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(680,650); c.lineTo(720,622); c.lineTo(720,678); c.closePath(); c.fill(); } }
      tab.maj(); return; }

    decor(c);
    const enRep=T>=r;
    lapin(c,130,580,1.3,{T,croque:T>=tCroque&&T<tCroque+1.5?Math.abs(Math.sin(T*14)):0});
    for(let k=0;k<7;k++){ const t=tSept0-.2+k*.08; if(T<t) continue;
      const j=MANGEES.indexOf(k), tm=tCroque+j*.4, mangee=j>=0?entreE(T,tm,tm+.5):0;
      const lu=enRep&&T>=tQuatre2&&j<0?.7:0;
      carotte(c,CX(k),CY,CH,{z:zoom(T,t,.4),mangee,lueur:lu}); }
    if(!enRep){
      if(T>=tSept0) rondNombreE(c,'7',CX(3),95,56,{z:zoom(T,tSept0,.5)});
      if(T>=tTrois0) rondNombreE(c,'3',CX(5),95,56,{z:zoom(T,tTrois0,.5),coul:CRAIE.faux});
      if(T>=q&&T>=tQCombien) ecrire(c,'?',CX(5)+50,620,140*zoom(T,tQCombien,.5),CRAIE.jaune); }
    else {
      /* je recule de 3 sur la droite des nombres : 6, 5, 4 */
      const hi={7:CRAIE.jaune}; [[6,tSix],[5,tCinq],[4,tQuatre]].forEach(([n,t])=>{ if(T>=t) hi[n]=n===4?CRAIE.ok:CRAIE.jaune; });
      droite(c,T,{hi});
      let pos=DX(7), py=DY-26;
      [[7,6,tSix],[6,5,tCinq],[5,4,tQuatre]].forEach(([a,b,t])=>{ const u=entreE(T,t-.45,t); if(u>0){ arcSautE(c,[DX(a),DY-20],[DX(b),DY-20],u,70);
        if(u>0){ const p=sautE([DX(a),DY-26],[DX(b),DY-26],u,70); pos=p[0]; py=p[1]; } } });
      c.fillStyle='#e64980'; c.beginPath(); c.arc(pos,py,16,0,7); c.fill();
      if(T>=tTrois){ bandeauE(c,528,95,520,140,entreE(T,tTrois-.2,tTrois+.1)); formuleE(c,T,528,95,['7','−','3','=','4'],[tTrois,tTrois,tTrois,tQuatre,tQuatre],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de carottes restent ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('7 − 3 = 4',[tTrois,tTrois,tTrois,tQuatre,tQuatre]);

  poserMiniature(outils,q-.3,'Combien<br>de carottes ?',ardoiseMini([['7 − 3','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les carottes du lapin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['10',tq('A'),tq('dix')],['3',tq('B'),tq('trois')],['4',tq('C'),tq('quatre')]],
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
      else if(T<com){ T>=tQuatre2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
