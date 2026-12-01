/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 01 : « Les coquillages de la plage » (micro ce1_probleme_operation), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-operation-short.json.
   J'ai 18 coquillages, c'est 5 de plus que Nour : Nour en a MOINS. Bonne réponse C (13) : 18 − 5 = 13.
   Les coquillages vont en rangées de 10 ; les 13 de Nour s'alignent sous les miens, mes 5 « de plus » s'éclairent.
   Commentaire : Tom a 20 billes, c'est 6 de plus que Léa. Ceinture blanche.
   ============================================================ */

/* Ti Margo, tout petit, sur son seau (tête verte, grands yeux) */
function margoTeteOp1E(c,x,y,r){ c.fillStyle='#82c91e'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,r*1.15,r,0,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(x+sx*r*.5,y-r*.55,r*.42,0,7); c.fill(); c.stroke(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(x+sx*r*.5,y-r*.5,r*.2,0,7); c.fill(); }
  c.strokeStyle='#5c3d0a'; c.lineWidth=3; c.beginPath(); c.arc(x,y+r*.15,r*.5,.2*Math.PI,.8*Math.PI); c.stroke(); }
/* Une petite tête d'enfant (Nour, Tom, Léa) : k choisit peau et cheveux ; fille = deux couettes */
function teteEnfantOp1E(c,x,y,r,k,fille){ const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69'][k%4], CHEV=['#212529','#7a4a2a','#343a40','#a0522d'][k%4];
  if(fille){ c.fillStyle=CHEV; c.beginPath(); c.arc(x-r*1.02,y-r*.1,r*.36,0,7); c.arc(x+r*1.02,y-r*.1,r*.36,0,7); c.fill(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle=CHEV; c.beginPath(); c.arc(x,y-r*.15,r*1.03,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(x+sx*r*.35,y+r*.05,r*.12,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y+r*.3,r*.35,.2*Math.PI,.8*Math.PI); c.stroke(); }
/* La plage calme : ciel, mer avec vaguelettes, sable */
function plageOp1E(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); merE(c,T,120); sableE(c,180); }

FILMS['operation']=function(outils){
  const DUR={'00-accroche':8.255,'01-question':12.28,'01b-reponse':11.955,'02-commentaire':10.76,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tSur=m0('Sur'), tTrouve=m0('trouvé'), tDixHuit0=m0('dix-huit'), tCinq0=m0('cinq'), tPlus0=m0('plus'), tNour0=m0('Nour');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tMoi=mr('moi'), tPlusR=mr('plus'), tNour=mr('Nour'), tMoinsR=mr('moins'), tDixHuit=mr('Dix-huit'), tMoins=mr('moins',2), tCinq=mr('cinq'), tTreize=mr('treize'), tMot=mr('mot'), tEnleve=mr("j'enlève");
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTom=mc('Tom'), tVingtC=mc('vingt'), tSixC=mc('six'), tPlusC=mc('plus'), tLea=mc('Léa'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tSur-.08;

  /* les rangées sur toute la largeur : mes 18 (10 + 8) en haut, les 13 de Nour (10 + 3) en bas, alignés colonne par colonne */
  const X0=78, PAS=100, RC=44, YM=[222,318], YN=[540,636];
  const COQ=['#ffc9c9','#ffe8cc','#fff3bf','#e5dbff','#d3f9d8'];
  const pos=(k,Y)=>[X0+(k%10)*PAS,Y[Math.floor(k/10)]];
  function coquillages(c,T){
    /* mes coquillages ; pendant la réponse, les 5 « de plus » (14e à 18e) s'éclairent */
    for(let k=0;k<18;k++){ const t=tTrouve+k*.07; if(T<t) continue; const [x,y]=pos(k,YM);
      const lu=(T>=r&&T>=tMoi&&T<tNour)?.6:(T>=r&&k>=13&&T>=tCinq?.8:0);
      coquillageE(c,x,y+RC*.8,RC,COQ[k%5],T>=q?1:zoom(T,t,.35),lu); }
    /* ceux de Nour, pendant la réponse */
    if(T>=r) for(let k=0;k<13;k++){ const t=tMoinsR+.4+k*.12; if(T<t) continue; const [x,y]=pos(k,YN);
      coquillageE(c,x,y+RC*.8,RC,COQ[(k+2)%5],zoom(T,t,.35)); }
  }
  /* les seaux en étiquette, au-dessus de chaque groupe : le mien (vert, ma tête) et celui de Nour (rose, plus petit) */
  function seaux(c,T){
    if(T>=tSur-.3){ seauCoulE(c,80,128,120,'#69db7c','#2b8a3e'); margoTeteOp1E(c,80,84,22); }
    if(T>=tDixHuit0) rondNombreE(c,'18',200,82,48,{z:zoom(T,tDixHuit0,.5)});
    if(T>=tNour0){ const z=zoom(T,tNour0,.4); c.save(); c.translate(80,476); c.scale(Math.min(1.1,z),Math.min(1.1,z));
      seauCoulE(c,0,0,96,'#ffa8a8','#c92a2a'); teteEnfantOp1E(c,0,-40,20,0,true); c.restore();
      ecrire(c,'Nour',190,440,46*z,CRAIE.blanc); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* Tom a 20 billes (2 rangées de 10) ; Léa « ? » ; « 6 de plus » */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      if(T>=tTom-.2){ const z=zoom(T,tTom-.2,.4); sacE(c,80,135,110,'#c08550',z); teteEnfantOp1E(c,80,84,20,2,false); ecrire(c,'Tom',180,82,46*z,CRAIE.blanc); }
      if(T>=tVingtC) rondNombreE(c,'20',300,82,48,{z:zoom(T,tVingtC,.5)});
      for(let k=0;k<20;k++){ const t=tVingtC+k*.05; if(T<t) continue; const [x,y]=pos(k,[215,315]);
        billeE(c,x,y,42,COUL_BILLE[k%5],zoom(T,t,.35)); }
      if(T>=tSixC) ecrire(c,'6 de plus',560,425,66*zoom(T,tSixC,.4),'#ffa94d');
      if(T>=tLea){ const z=zoom(T,tLea,.4); sacE(c,80,580,100,'#e599f7',z); teteEnfantOp1E(c,80,534,19,3,true); ecrire(c,'Léa',178,532,46*z,CRAIE.blanc); }
      if(T>=tCombienC) ecrire(c,'?',560,590,170*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }

    plageOp1E(c,T);
    seaux(c,T); coquillages(c,T);
    if(T>=tPlus0) ecrire(c,'5 de plus',578,425,62*zoom(T,tPlus0,.4),'#e8590c');
    if(T>=r&&T>=tCinq){ c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.roundRect(X0+3*PAS-56,YM[1]-56,4*PAS+112,108,30); c.stroke(); }
    if(T<r&&T>=q&&T>=tQCombien) ecrire(c,'?',560,600,160*zoom(T,tQCombien,.5),'#e67700');
    if(T>=r){
      if(T>=tDixHuit){ bandeauE(c,640,82,620,124,entreE(T,tDixHuit-.2,tDixHuit+.1));
        formuleE(c,T,640,82,['18','−','5','=','13'],[tDixHuit,tMoins,tCinq,tTreize,tTreize],90,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
      if(T>=tTreize) rondNombreE(c,'13',300,440,44,{z:zoom(T,tTreize,.5),coul:CRAIE.ok});
      if(T>=tMot){ bandeauE(c,670,650,640,90,entreE(T,tMot-.2,tMot+.1)); c.font='800 52px "Segoe UI"'; const wa=c.measureText('« plus »').width, wb=c.measureText("… et j'enlève !").width, x0=670-(wa+wb)/2;
        ecrire(c,'« plus »',x0,652,52,'#ffa94d','left');
        if(T>=tEnleve) ecrire(c,"… et j'enlève !",x0+wa,652,52,CRAIE.jaune,'left'); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de coquillages a Nour ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('18 − 5 = 13',[tDixHuit,tMoins,tCinq,tTreize,tTreize]);

  poserMiniature(outils,q-.3,'Plus,<br>ou moins ?',ardoiseMini([['18 coquillages','#ffd43b'],['5 de plus'],['Nour ?']]));
  return { clips,FIN,titre:'Les coquillages de la plage',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['23',tq('A',2),tq('vingt-trois')],['5',tq('B'),tq('cinq')],['13',tq('C'),tq('treize')]],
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
      else if(T<com){ T>=tTreize?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
