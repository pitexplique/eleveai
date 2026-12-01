/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 02 : « Les poules et les canards » (micro ce1_probleme_add_sous), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-parties-tout-short.json.
   40 oiseaux dans la cour : 25 poules, combien de canards ? Le tout « 40 » en haut, les parts « 25 » et « ? » dessous.
   Bonne réponse B (15) : je cherche une part, j'enlève, 40 − 25 = 15.
   Les oiseaux vont par rangées de 5, deux rangées = un groupe de 10 : 25 poules (5 rangées), 15 canards (3 rangées) sur la mare.
   Commentaire : un bouquet de 30 fleurs, 12 roses, combien de tulipes ? Ceinture blanche.
   ============================================================ */

/* Un canard blanc (x, yBas = les pattes ; s = échelle ; ≈ 130 px de haut à s = 1) */
function canardOp2E(c,x,yBas,s=1,{z=1,lueur=0,T=0,k=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const e=s*Math.min(1.12,z); c.scale(e,e);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-60,95,80,0,0,7); c.fill(); }
  const b=Math.sin(T*2.2+k)*3;
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.ellipse(-6,-40+b,62,36,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-60,-50+b); c.lineTo(-84,-72+b); c.lineTo(-56,-30+b); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(42,-92+b,28,0,7); c.fill(); c.stroke(); c.fillRect(26,-80+b,30,30);
  c.fillStyle='#f59f00'; c.beginPath(); c.ellipse(78,-86+b,20,9,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(50,-100+b,5,0,7); c.fill();
  c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.ellipse(-12,-42+b,30,15,.2,0,Math.PI); c.stroke();
  c.restore(); }
/* Une rose (x, yBas ; h = la hauteur de la tige) */
function roseOp2E(c,x,yBas,h,{z=1,lueur=0,s=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const e=Math.min(1.12,z)*s; c.scale(e,e);
  c.strokeStyle='#2f9e44'; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(9,-h*.45,11,5,.6,0,7); c.fill();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(0,-h,30,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=2.5; c.beginPath(); c.arc(0,-h,18,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,-h-2,10,.5,5.5); c.stroke(); c.beginPath(); c.arc(-2,-h,5,0,7); c.stroke(); c.restore(); }
/* Une tulipe jaune (x, yBas ; h) */
function tulipeOp2E(c,x,yBas,h,{z=1,s=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const e=Math.min(1.12,z)*s; c.scale(e,e);
  c.strokeStyle='#2f9e44'; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(-9,-h*.4,11,5,-.6,0,7); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-15,-h+4); c.lineTo(-15,-h-18); c.lineTo(-7,-h-10); c.lineTo(0,-h-22); c.lineTo(7,-h-10); c.lineTo(15,-h-18); c.lineTo(15,-h+4);
  c.quadraticCurveTo(0,-h+16,-15,-h+4); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['parties-tout']=function(outils){
  const DUR={'00-accroche':8.865,'01-question':12.435,'01b-reponse':9.68,'02-commentaire':12.17,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tQuarante0=m0('quarante'), tPoules0=m0('poules'), tCanards0=m0('canards'), tVingtCinq0=m0('Vingt-cinq');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tPart=mr('part'), tEnleve=mr("j'enlève"), tQuarante=mr('Quarante'), tMoins=mr('moins'), tVingtCinq=mr('vingt-cinq'), tQuinze=mr('quinze');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tBouquet=mc('bouquet'), tTrenteC=mc('trente'), tDouzeC=mc('Douze'), tTulipesC=mc('tulipes'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  /* 8 rangées de 5 en deux colonnes : à gauche 4 rangées de poules ; à droite 1 rangée de poules puis 3 de canards (sur la mare) */
  const COLX=[70,560], PAS=98, RY=[372,462,580,665];
  const place=k=>{ const rg=Math.floor(k/5), col=rg<4?0:1, li=rg%4; return [COLX[col]+(k%5)*PAS,RY[li]]; };
  function cour(c,T){ c.fillStyle='#c3fae8'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,245,1056,475);
    c.fillStyle='#74c0fc'; c.strokeStyle='#4dabf7'; c.lineWidth=6; c.beginPath(); c.ellipse(765,585,272,138,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; for(const [x,y] of [[640,520],[860,600],[700,640]]){ c.beginPath(); c.ellipse(x,y+Math.sin(T*1.5+x)*2,40,6,0,0,7); c.stroke(); } }
  function oiseaux(c,T){
    for(let k=0;k<40;k++){ const poule=k<25, t=(poule?tPoules0:tCanards0)+(poule?k:k-25)*.04; if(T<t-.6&&T<q) continue;
      const [x,y]=place(k), z=T>=q?1:zoom(T,t-.6,.35);
      if(poule) pouleE(c,x,y,.4,{z,T,dir:k%2?-1:1,lueur:T>=r&&T>=tVingtCinq&&T<tQuinze?.6:0});
      else canardOp2E(c,x,y,.5,{z,T,k,lueur:T>=r&&T>=tQuinze?.75:(T>=r&&T>=tPart&&T<tQuarante?.5:0)}); }
  }
  /* le schéma en barre : le tout en haut, les parts dessous */
  function barre(c,T,tout,p1,p2,v1,v2,{t0,c1='rgba(255,169,77,.45)',c2='rgba(116,192,252,.4)',q2=0}){
    if(T<t0) return; const u=entreE(T,t0,t0+.6);
    barreE(c,60,22,936,84,{tout:u>=1?tout:null,parts:[[p1,v1,c1],[p2,v2,c2]],u,taille:62,qLueur:q2}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* un bouquet de 30 fleurs : 12 roses, les autres des tulipes */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      barre(c,T,'30',T>=tDouzeC?'12':null,T>=tCombienC?'?':null,12,18,{t0:tTrenteC,c1:'rgba(224,49,49,.45)',c2:'rgba(252,196,25,.35)',q2:T>=tCombienC?1:0});
      for(let k=0;k<30;k++){ const rose=k<12, t=tBouquet+k*.03; if(T<t) continue;
        const x=80+(k%10)*99, y=375+Math.floor(k/10)*140, lu=rose&&T>=tDouzeC&&T<tDouzeC+1.6?.7:0;
        if(rose) roseOp2E(c,x,y,80,{z:zoom(T,t,.35),s:1.3,lueur:lu}); else tulipeOp2E(c,x,y,80,{z:zoom(T,t,.35),s:1.3}); }
      tab.maj(); return; }

    cour(c,T); oiseaux(c,T);
    c.fillStyle='rgba(30,58,44,.93)'; c.beginPath(); c.roundRect(36,8,984,284,22); c.fill();
    barre(c,T,'40',T>=tVingtCinq0?(T>=r&&T>=tVingtCinq?'25':'25'):null,T>=q&&T>=tQCombien?(T>=r&&T>=tQuinze?'15':'?'):null,25,15,{t0:tQuarante0,q2:T>=q&&T<r?1:0});
    if(T>=tPoules0&&T<r) ecrire(c,'poules',352,250,46*zoom(T,tPoules0,.4),'#ffa94d');
    if(T>=tCanards0&&T<r) ecrire(c,'canards',820,250,46*zoom(T,tCanards0,.4),'#74c0fc');
    if(T>=r){
      if(T>=tEnleve&&T<tQuarante) ecrire(c,"une part → j'enlève",528,262,52*zoom(T,tEnleve,.4),'#ffa94d');
      if(T>=tQuarante){ bandeauE(c,528,262,560,74,entreE(T,tQuarante-.2,tQuarante+.1));
        formuleE(c,T,528,262,['40','−','25','=','15'],[tQuarante,tMoins,tVingtCinq,tQuinze,tQuinze],68,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de canards ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('40 − 25 = 15',[tQuarante,tMoins,tVingtCinq,tQuinze,tQuinze]);

  poserMiniature(outils,q-.3,'Le tout et<br>les parts',ardoiseMini([['40 oiseaux','#ffd43b'],['25 poules'],['canards ?']]));
  return { clips,FIN,titre:'Les poules et les canards',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['65',tq('A'),tq('soixante-cinq')],['15',tq('B'),tq('quinze')],['25',tq('C'),tq('vingt-cinq')]],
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
      else if(T<com){ T>=tQuinze?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
