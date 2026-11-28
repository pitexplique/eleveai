/* ============================================================
   Série Ti Margo, calcul CP — SHORT 17 : « Les sauts à la corde » (micro cp_calcul_ajouter_9), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-ajouter-9-short.json.
   Je saute à la corde : 44 sauts, puis encore 9. Bonne réponse A (53) ; 44 + 10 = 54, 54 − 1 = 53 (barres de dix et cubes).
   Commentaire : 17 + 9 = ? Ceinture blanche.
   ============================================================ */
FILMS['ajouter-9']=function(outils){
  const DUR={'00-accroche':6.465,'01-question':12.995,'01b-reponse':7.7,'02-commentaire':6.35,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tJai=m0("J'ai"), t44=m0('quarante-quatre'), tCorde=m0('corde'), tNeuf0=m0('neuf');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), t44r=mr('Quarante-quatre'), tPlus=mr('plus'), tDix=mr('dix'), t54=mr('cinquante-quatre'), tMoins=mr('Moins'), tUn=mr('un'), t53=mr('cinquante-trois');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t17=mc('dix-sept'), tPlusC=mc('plus'), tNeufC=mc('neuf'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* Ti Margo (petit, vert) qui saute à la corde : (x, ySol) ; T fait tourner la corde */
  function sauteurE(c,x,ySol,s,T){ const ph=(T*2.2)%1, h=Math.max(0,Math.sin(ph*Math.PI))*60*s, y=ySol-h;
    /* la corde : derrière quand elle est en haut, devant quand elle passe en bas */
    const a=ph*Math.PI*2, cy=ySol-150*s-Math.cos(a)*130*s;
    const corde=()=>{ c.strokeStyle='#e64980'; c.lineWidth=6; c.beginPath(); c.moveTo(x-70*s,y-130*s); c.quadraticCurveTo(x,cy,x+70*s,y-130*s); c.stroke(); };
    if(Math.cos(a)<0) corde();
    c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x,ySol+6,60*s*(1-h/(150*s)),12*s,0,0,7); c.fill();
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
    c.beginPath(); c.ellipse(x,y-95*s,44*s,62*s,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x,y-85*s,26*s,44*s,0,0,7); c.fill();
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x,y-185*s,48*s,40*s,0,0,7); c.fill(); c.stroke();
    for(const sx of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(x+sx*22*s,y-205*s,17*s,0,7); c.fill(); c.strokeStyle='#2b8a3e'; c.stroke();
      c.fillStyle='#212529'; c.beginPath(); c.arc(x+sx*22*s,y-203*s,8*s,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y-178*s,16*s,.2,Math.PI-.2); c.stroke();
    c.strokeStyle='#51cf66'; c.lineWidth=12*s; c.lineCap='round';
    for(const sx of [-1,1]){ c.beginPath(); c.moveTo(x+sx*30*s,y-115*s); c.lineTo(x+sx*70*s,y-130*s); c.stroke(); c.beginPath(); c.moveTo(x+sx*18*s,y-40*s); c.lineTo(x+sx*24*s,y); c.stroke(); }
    c.lineCap='butt'; c.fillStyle='#8a5a2b'; for(const sx of [-1,1]){ c.beginPath(); c.roundRect(x+sx*70*s-7,y-150*s,14,30,5); c.fill(); }
    if(Math.cos(a)>=0) corde(); }
  function compteurE(c,x,y,txt,z=1){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-150,-90,300,180,24); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.stroke();
    c.fillStyle='#0b3d0b'; c.beginPath(); c.roundRect(-125,-68,250,136,12); c.fill(); ecrire(c,txt,0,6,112,'#8ce99a'); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 17 + 9 = ? : 1 barre et 7 cubes, puis 9 cubes */
      ecrire(c,'17 + 9 = ?',528,95,112*zoom(T,t17,.4),CRAIE.blanc);
      costumeE(c,110,560,46,1,7,{zb:()=>T>=t17?1:0,zu:i=>T>=t17+.2+i*.05?1:0,ligne:4});
      if(T>=tNeufC) costumeE(c,560,560,46,0,9,{zu:i=>zoom(T,tNeufC+i*.06,.4),ligne:5});
      if(T>=tPlusC) ecrire(c,'+',500,470,110,CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    if(!enRep){
      c.fillStyle='#868e96'; c.fillRect(0,600,1056,120); c.fillStyle='#adb5bd'; for(let x=0;x<1056;x+=120) c.fillRect(x,600,6,120);
      sauteurE(c,300,600,1.9,T>=tCorde?T:0);
      if(T>=t44) compteurE(c,780,250,'44',zoom(T,t44,.4));
      if(T>=tNeuf0) ecrire(c,'+ 9',780,440,120*zoom(T,tNeuf0,.4),CRAIE.jaune);
      if(T>=tQCombien) ecrire(c,'?',780,580,110*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      /* 44 = 4 barres et 4 cubes ; + 10 : une barre arrive ; − 1 : un cube s'en va */
      const arr=entreE(T,tDix,tDix+.6), part=entreE(T,tUn,tUn+.7);
      const L=costumeE(c,150,665,40,5,4,{zb:i=>i<4?1:(T>=tDix?1:0),lb:i=>i===4&&T>=tDix&&T<tMoins?.8:0,zu:i=>i===3?(T>=tUn?0:1):1,lu:i=>i===3&&T>=tMoins&&T<tUn?.8:0});
      if(T>=tDix&&arr<1){ /* la barre qui arrive (par-dessus) */ barreDixE(c,L.xb[4]+(1-douxE(arr))*700,665,40,1,.8); }
      if(T>=tUn&&part<1){ const p=sautE([L.xu[3],665],[1000,330],part,-120); cubeUniteE(c,p[0],p[1],40,1-part); }
      if(T>=t44r){ bandeauE(c,528,72,660,110,entreE(T,t44r-.2,t44r+.1));
        formuleE(c,T,528,72,['44','+','10','=','54'],[t44r,tPlus,tDix,t54,t54],88,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=tMoins) formuleE(c,T,528,190,['54','−','1','=','53'],[tMoins,tMoins,tUn,t53,t53],88,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de sauts en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('44 + 9 = 53',[t44r,tPlus,tUn,t53,t53]);

  poserMiniature(outils,q-.3,'44 + 9<br>= ?',ardoiseMini([['44 sauts','#ffd43b'],['+ 9']]));
  return { clips,FIN,titre:'Les sauts à la corde',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['53',tq('A'),tq('cinquante-trois')],['54',tq('B'),tq('cinquante-quatre')],['45',tq('C'),tq('quarante-cinq')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=t53?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
