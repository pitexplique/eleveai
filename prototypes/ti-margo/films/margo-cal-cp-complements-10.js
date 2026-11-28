/* ============================================================
   Série Ti Margo, calcul CP — SHORT 11 : « La jardinière » (micro cp_calcul_complements_10), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-complements-10-short.json.
   Ma jardinière a 10 trous, 4 fleurs plantées. Combien encore pour la remplir ? Bonne réponse C (6) : 4 + 6 = 10, des amis de dix.
   Commentaire : 3 + … = 10 (la jardinière, 3 fleurs). Ceinture blanche.
   ============================================================ */

/* La jardinière vue de face : un long bac de terre cuite ; trous = les x des 10 trous (dessinés dans la terre) */
function jardiniereE_c10(c,x0,x1,yHaut,h){ c.fillStyle='#d9480f'; c.strokeStyle='#862e1c'; c.lineWidth=6;
  c.beginPath(); c.moveTo(x0,yHaut); c.lineTo(x1,yHaut); c.lineTo(x1-24,yHaut+h); c.lineTo(x0+24,yHaut+h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(x0-14,yHaut-16,x1-x0+28,32,10); c.fill(); c.stroke();
  c.strokeStyle='rgba(134,46,28,.5)'; c.lineWidth=4; c.beginPath(); c.moveTo(x0+30,yHaut+h*.55); c.lineTo(x1-30,yHaut+h*.55); c.stroke(); }
function trouE_c10(c,x,y,{lueur=0,T=0}={}){ if(lueur>0) lueurCP(c,x,y,46,lueur);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(x,y,32,13,0,0,7); c.fill(); c.strokeStyle='#3b2412'; c.lineWidth=3; c.stroke(); }
/* Une fleur plantée (tige + tulipe), grandie de z (0 → 1) depuis le trou */
function fleurE_c10(c,x,y,coul,z=1,lueur=0){ if(z<=0) return; const h=250*Math.min(1,z);
  c.save(); c.translate(x,y); c.scale(2,2);
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(-14,-h/2*.35,16,6,-.6,0,7); c.ellipse(14,-h/2*.5,16,6,.6,0,7); c.fill();
  tulipeE(c,0,0,0,-h/2,coul,Math.min(1,z*1.2),lueur); c.restore(); }

FILMS['complements-10']=function(outils){
  const DUR={'00-accroche':6.185,'01-question':13.06,'01b-reponse':6.89,'02-commentaire':6.93,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tMa=m0('Ma'), tJard=m0('jardinière'), tDix0=m0('dix'), tTrous=m0('trous'), tPlante=m0('planté'), tQuatre0=m0('quatre');
  const mq=w=>mot('01-question',w), tQEncore=mq('encore'), tQRemplir=mq('remplir');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tQuatre=mr('Quatre'), tEt=mr('et'), tSix=mr('six'), tAmis=mr('amis'), tDix=mr('dix'), tSix2=mr('Six',2), tPlanter=mr('planter');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tPlusC=mc('plus'), tCombienC=mc('combien'), tEgale=mc('égale'), tDixC=mc('dix'), tDis=mc('Dis-le');
  const finTitre=tMa-.08;

  const TX=i=>98+i*95, TY=470, COUL=['#ff6b6b','#fcc419','#cc5de8','#ff922b','#f783ac','#4dabf7','#ff6b6b','#fcc419','#cc5de8','#ff922b'];
  function decor(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(220,90,90,30,0,0,7); c.ellipse(860,70,70,26,0,0,7); c.fill();
    c.fillStyle='#e9ecef'; c.fillRect(0,600,1056,120); }

  function dessiner(T){ const c=tab.c; tab.effacer(); decor(c);
    const enCom=T>=com, n0=enCom?3:4;
    jardiniereE_c10(c,40,1016,TY-10,150);
    for(let i=0;i<10;i++){ const plante=i<n0, pousse=!enCom&&T>=r&&i>=4;
      const lu=(!enCom&&T>=tQEncore&&T<r&&i>=4)?.6:0;
      trouE_c10(c,TX(i),TY,{lueur:lu,T});
      if(plante){ const t=enCom?tTroisC+i*.15:tPlante+i*.2; if(T>=t||(!enCom&&T>=q)) fleurE_c10(c,TX(i),TY,COUL[i],enCom?entreE(T,t,t+.5):(T>=q?1:entreE(T,t,t+.5)),(!enCom&&T>=tQuatre&&T<tEt)?.6:0); }
      if(pousse){ const t=tSix+(i-4)*.12; if(T>=t) fleurE_c10(c,TX(i),TY,COUL[i],entreE(T,t,t+.6),T<tAmis+.6?.6:0); } }
    /* les nombres */
    if(!enCom){
      if(T>=tDix0) rondNombreE(c,'10',528,TY+80,44,{z:zoom(T,tDix0,.5)});
      if(T>=tQuatre0&&T<r) rondNombreE(c,'4',TX(1.5),110,50,{z:zoom(T,tQuatre0,.5)});
      if(T>=tQEncore&&T<r) ecrire(c,'?',TX(6.5),110,130*zoom(T,tQEncore,.5),CRAIE.jaune);
      if(T>=r){ bandeauE(c,528,100,560,112,entreE(T,tQuatre-.2,tQuatre+.1)); if(T>=tQuatre) formuleE(c,T,528,100,['4','+','6','=','10'],[tQuatre,tEt,tSix,tDix,tDix],92,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
        if(T>=tAmis) ecrire(c,'des amis de dix',528,TY+192,62*zoom(T,tAmis,.4),'#1864ab'); }
    } else {
      if(T>=tDixC) rondNombreE(c,'10',528,TY+80,44,{z:zoom(T,tDixC,.5)});
      if(T>=tTroisC){ bandeauE(c,528,100,600,112,entreE(T,tTroisC-.2,tTroisC+.1));
        formuleE(c,T,528,100,['3','+','…','=','10'],[tTroisC,tPlusC,tCombienC,tEgale,tDixC],92,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de fleurs encore pour la remplir ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('4 + 6 = 10',[tQuatre,tEt,tSix,tDix,tDix]);

  poserMiniature(outils,q-.3,'4 + … = 10',ardoiseMini([['10 trous','#ffd43b'],['4 fleurs']]));
  return { clips,FIN,titre:'La jardinière',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['14',tq('A'),tq('quatorze')],['4',tq('B'),tq('quatre')],['6',tq('C'),tq('six')]],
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
      else if(T<com){ T>=tSix2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
