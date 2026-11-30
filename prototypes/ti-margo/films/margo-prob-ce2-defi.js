/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 10 : « Les gâteaux de la kermesse » (micro ce2_probleme_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-defi-short.json.
   4 plateaux de 9 gâteaux ; j'en vends 20. Bonne réponse C (16) : 4 × 9 = 36, puis 36 − 20 = 16. A (36) = la 1re étape seulement.
   Commentaire : 3 équipes de 8 joueurs, 2 partent : combien restent ? Ceinture blanche.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe10(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Un petit gâteau (cupcake) : centre x, y ; largeur w ; couleur du glaçage */
function cupcakeDe10(c,x,y,w,coul,{z=1,terne=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k); c.globalAlpha=terne?.25:1;
  c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=2; c.beginPath(); c.moveTo(-w*.38,0); c.lineTo(w*.38,0); c.lineTo(w*.28,w*.42); c.lineTo(-w*.28,w*.42); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.arc(-w*.2,-w*.02,w*.22,0,7); c.arc(w*.2,-w*.02,w*.22,0,7); c.arc(0,-w*.2,w*.26,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-w*.44,w*.09,0,7); c.fill(); c.globalAlpha=1; c.restore(); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':6.93,'01-question':13.0,'01b-reponse':11.1,'02-commentaire':11.285,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:56px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tPour=m0('Pour'), tQuatre0=m0('quatre'), tNeuf0=m0('neuf'), tVends=m0('vends'), tVingt0=m0('vingt');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), t4=mr('Quatre'), tFois=mr('fois'), t9=mr('neuf'), t36=mr('trente-six'), t36b=mr('Trente-six',2), tMoins=mr('moins'), t20=mr('vingt'), t16=mr('seize'), tA=mr('A');
  const mc=w=>mot('02-commentaire',w), tTroisC=mc('trois'), tHuitC=mc('huit'), tDeuxC=mc('Deux'), tPartent=mc('partent'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tPour-.08;

  const COUL=['#f783ac','#ffd43b','#74c0fc','#b197fc'], PL=[[290,375],[766,375],[290,605],[766,605]];
  const vendu=(p,k)=>p<2||(p===2&&k<2);
  function plateaux(c,T){
    PL.forEach(([x,y],p)=>{ const t=tQuatre0+p*.15; if(T<t) return; const z=Math.min(1.08,zoom(T,t,.4));
      c.save(); c.translate(x,y); c.scale(z,z); c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-130,-108,260,216,30); c.fill(); c.stroke(); c.restore();
      for(let k=0;k<9;k++){ const tk=tNeuf0+(p*9+k)*.02; if(T<tk) continue; const cx=x-72+(k%3)*72, cy=y-62+Math.floor(k/3)*68;
        const v=vendu(p,k)&&T>=tVends, lu=T>=r&&T>=t16&&!vendu(p,k)&&T<tA;
        if(lu){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.arc(cx,cy,34,0,7); c.fill(); }
        cupcakeDe10(c,cx,cy,62,COUL[p],{z:T>=q?1:zoom(T,tk,.4),terne:v?1:0}); if(v) croixE(c,cx,cy,44,entreE(T,tVends+(p*9+k)*.04,tVends+(p*9+k)*.04+.3)); } });
  }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 3 équipes de 8 joueurs ; 2 partent */
      const COLE=[0,1,2];
      for(let e=0;e<3;e++) for(let j=0;j<8;j++){ const t=tHuitC+(e*8+j)*.03; if(T<t) continue; let x=90+j*125, y=300+e*165, al=1;
        if(e===2&&j>=6&&T>=tPartent){ const u=entreE(T,tPartent+(j-6)*.2,tPartent+(j-6)*.2+1); x+=u*300; al=1-u; if(al<=0) continue; }
        c.globalAlpha=al; enfantE(c,x,y,.62,{k:COLE[e]+ (j%2?3:0),T}); c.globalAlpha=1; }
      if(T>=tTroisC) pastilleDe10(c,'3 équipes',182,90,84,{z:zoom(T,tTroisC,.5)});
      if(T>=tHuitC) pastilleDe10(c,'8 joueurs',548,90,84,{z:zoom(T,tHuitC,.5)});
      if(T>=tDeuxC) pastilleDe10(c,'−2',800,90,84,{z:zoom(T,tDeuxC,.5),coul:'#ff8787'});
      if(T>=tCombienC) ecrire(c,'?',955,92,120*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(0,20); c.quadraticCurveTo(528,70,1056,20); c.stroke();
    for(let i=0;i<12;i++){ const x=40+i*88, y=20+50*(1-Math.pow((x-528)/528,2))*.9; c.fillStyle=['#e03131','#fcc419','#1c7ed6','#2f9e44'][i%4]; c.beginPath(); c.moveTo(x-24,y); c.lineTo(x+24,y); c.lineTo(x,y+48); c.closePath(); c.fill(); }
    plateaux(c,T);
    if(T<r){
      if(T>=tQuatre0) pastilleDe10(c,'4 plateaux',230,175,80,{z:zoom(T,tQuatre0,.5)});
      if(T>=tNeuf0) pastilleDe10(c,'9 gâteaux',560,175,80,{z:zoom(T,tNeuf0,.5)});
      if(T>=tVingt0) pastilleDe10(c,'−20',850,175,80,{z:zoom(T,tVingt0,.5),coul:'#ff8787'});
      if(T>=q&&T>=tQCombien) ecrire(c,'?',528,490,150*zoom(T,tQCombien,.5),'#e67700');
    } else {
      if(T>=t4){ bandeauE(c,528,130,600,96,entreE(T,t4-.2,t4+.1)); formuleE(c,T,528,130,['4','×','9','=','36'],[t4,tFois,t9,t36,t36],78,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
        if(T>=tA){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.roundRect(224,80,608,100,50); c.stroke(); } }
      if(T>=t36b){ bandeauE(c,528,228,600,96,entreE(T,t36b-.2,t36b+.1)); formuleE(c,T,528,228,['36','−','20','=','16'],[t36b,tMoins,t20,t16,t16],78,[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de gâteaux me reste‑t‑il ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const reps=[phraseE('4 × 9 = 36',[t4,tFois,t9,t36,t36]),phraseE('36 − 20 = 16',[t36b,tMoins,t20,t16,t16])];

  poserMiniature(outils,q-.3,'Les<br>défis',ardoiseMini([['4 × 9 gâteaux','#ffd43b'],['− 20'],['?']]));
  return { clips,FIN,titre:'Les gâteaux de la kermesse',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['36',tq('A'),tq('trente-six')],['56',tq('B'),tq('cinquante-six')],['16',tq('C'),tq('seize')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:reps,suite:[] },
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
      else if(T<com){ T>=t16?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
