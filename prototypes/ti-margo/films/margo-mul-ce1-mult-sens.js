/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 01 : « Les trèfles à quatre feuilles » (micro ce1_multiplication_sens), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-mult-sens-short.json.
   Trois trèfles à quatre feuilles. Combien de feuilles ? Bonne réponse B (12) : 4 + 4 + 4 ; 3 fois 4 = 12.
   Commentaire : 2 + 2 + 2 + 2 + 2 = ? fois 2 (cinq paires de cerises). Épisode 01 : « fois » écrit en toutes lettres, pas de signe. Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur (les mots « fois » ne se touchent pas) */
function formuleMs1(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)+(s.length>1&&/^[0-9?]+$/.test(s)?taille*.12:0)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un trèfle à quatre feuilles vu de face : (x, y) = le cœur ; s = la longueur d'une feuille ; lus[k] = la lueur de chaque feuille */
function trefleMs1(c,x,y,s,{z=1,lueur=0,tige=1}={}){ if(z<=0) return; const k=Math.min(1.12,z);
  c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,0,s*1.25,0,7); c.fill(); }
  if(tige){ c.strokeStyle='#2b8a3e'; c.lineWidth=s*.12; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(s*.25,s*1.1,s*.05,s*2.1); c.stroke(); c.lineCap='butt'; }
  for(let i=0;i<4;i++){ c.save(); c.rotate(Math.PI/4+i*Math.PI/2);
    /* une feuille en cœur, pointe vers le centre */
    c.fillStyle=['#40c057','#37b24d','#2f9e44','#51cf66'][i]; c.strokeStyle='#1b5e20'; c.lineWidth=4;
    c.beginPath(); c.moveTo(0,-s*.06);
    c.bezierCurveTo(-s*.25,-s*.3,-s*.78,-s*.5,-s*.62,-s*.86);
    c.bezierCurveTo(-s*.5,-s*1.1,-s*.12,-s*1.08,0,-s*.84);
    c.bezierCurveTo(s*.12,-s*1.08,s*.5,-s*1.1,s*.62,-s*.86);
    c.bezierCurveTo(s*.78,-s*.5,s*.25,-s*.3,0,-s*.06); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-s*.12); c.lineTo(0,-s*.78); c.stroke();
    c.restore(); }
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,0,s*.09,0,7); c.fill();
  c.restore(); }
/* Une paire de cerises sur leur queue commune : (x, y) = le bas des cerises */
function pairCerisesMs1(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(x,y-r*1.6,r*2.4,r*2.6,0,0,7); c.fill(); }
  c.strokeStyle='#2f9e44'; c.lineWidth=Math.max(3,r*.14); c.lineCap='round';
  c.beginPath(); c.moveTo(x-r*.8,y-r); c.quadraticCurveTo(x-r*.5,y-r*2.6,x+r*.1,y-r*3.3); c.moveTo(x+r*.8,y-r); c.quadraticCurveTo(x+r*.6,y-r*2.4,x+r*.1,y-r*3.3); c.stroke(); c.lineCap='butt';
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x+r*.6,y-r*3.3,r*.6,r*.25,-.4,0,7); c.fill();
  for(const sx of [-1,1]){ c.fillStyle='#c92a2a'; c.strokeStyle='#7d1515'; c.lineWidth=3; c.beginPath(); c.arc(x+sx*r*.85,y-r*.15,r,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x+sx*r*.85-r*.35,y-r*.5,r*.25,0,7); c.fill(); } }

FILMS['mult-sens']=function(outils){
  const DUR={'00-accroche':4.565,'01-question':10.43,'01b-reponse':7.42,'02-commentaire':8.905,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai=m0("J'ai"), tTrois0=m0('trois'), tTrefles0=m0('trèfles'), tA0=m0('à'), tQuatre0=m0('quatre'), tFeuilles0=m0('feuilles');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tQ=[mr('Quatre'),mr('quatre',2),mr('quatre',3)], tP=[mr('plus'),mr('plus',2)], tTrois=mr('Trois'), tFois=mr('fois'), tQuatre=mr('quatre',4), tDouze=mr('douze');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tD=[1,2,3,4,5].map(n=>mc('deux',n)), tPc=[1,2,3,4].map(n=>mc('plus',n)), tCest=mc("c'est"), tCombienC=mc('combien'), tFoisC=mc('fois'), tDeuxF=mc('deux',6), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* la prairie : ciel, colline, herbe ; trois GRANDS trèfles */
  const XS=[200,528,856], YT=360, S=118;
  function prairie(c){ c.fillStyle='#74c0fc'; c.fillRect(0,0,1056,720);
    c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,250); c.quadraticCurveTo(300,170,620,230); c.quadraticCurveTo(860,270,1056,210); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
    c.fillStyle='#69db7c'; c.fillRect(0,420,1056,300);
    c.strokeStyle='rgba(43,138,62,.7)'; c.lineWidth=3; for(let k=0;k<46;k++){ const x=(k*137)%1056, y=440+(k*71)%270; c.beginPath(); c.moveTo(x,y); c.lineTo(x-5,y-14); c.moveTo(x+6,y); c.lineTo(x+9,y-13); c.stroke(); } }

  /* commentaire : cinq paires de cerises */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    const PX=[120,324,528,732,936];
    PX.forEach((x,k)=>{ if(T<tD[k]) return; pairCerisesMs1(c,x,560,40,{z:zoom(T,tD[k],.4),lueur:T>=tD[k]&&T<tD[k]+.5?.8:0});
      rondNombreE(c,'2',x,650,40,{z:zoom(T,tD[k],.5)}); });
    bandeauE(c,528,90,900,120,entreE(T,tD[0]-.2,tD[0]+.1));
    formuleMs1(c,T,528,90,['2','+','2','+','2','+','2','+','2'],[tD[0],tPc[0],tD[1],tPc[1],tD[2],tPc[2],tD[3],tPc[3],tD[4]],86,
      [CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
    if(T>=tCest){ bandeauE(c,528,230,560,120,entreE(T,tCest-.2,tCest+.1));
      formuleMs1(c,T,528,230,['=','?','fois','2'],[tCest,tCombienC,tFoisC,tDeuxF],90,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc]); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    prairie(c); const enRep=T>=r;
    XS.forEach((x,k)=>{ const t0=tTrois0+k*.22; if(T<t0&&!enRep) return;
      const lu=enRep?(T>=tQ[k]&&T<tDouze+.6?.8:0):(T>=tQuatre0&&T<tFeuilles0+.6?.5:0);
      trefleMs1(c,x,YT,S,{z:enRep||T>=tQuatre0?1:zoom(T,t0,.4),lueur:lu});
      if(!enRep){ if(T>=tQuatre0) rondNombreE(c,'4',x,YT+295,44,{z:zoom(T,tQuatre0+k*.15,.5)}); }
      else if(T>=tQ[k]) rondNombreE(c,'4',x,YT+295,46,{z:zoom(T,tQ[k],.5),coul:CRAIE.ok}); });
    if(T<q){
      if(T>=tTrois0){ bandeauE(c,528,64,820,108,entreE(T,tTrois0-.2,tTrois0+.1));
        formuleMs1(c,T,528,64,['3','trèfles','à','4','feuilles'],[tTrois0,tTrefles0,tA0,tQuatre0,tFeuilles0],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]); }
    } else if(!enRep){
      bandeauE(c,528,64,820,108,1);
      formuleMs1(c,T,528,64,['3','trèfles','à','4','feuilles'],[q,q,q,q,q],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]);
      if(T>=tQCombien){ bandeauE(c,528,170,420,96,entreE(T,tQCombien-.2,tQCombien+.1)); formuleMs1(c,T,528,170,['?','feuilles'],[tQCombien,mq('feuilles')],74,[CRAIE.jaune,CRAIE.jaune]); }
    } else {
      bandeauE(c,528,62,640,100,entreE(T,tQ[0]-.2,tQ[0]+.1));
      formuleMs1(c,T,528,62,['4','+','4','+','4'],[tQ[0],tP[0],tQ[1],tP[1],tQ[2]],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
      if(T>=tTrois){ bandeauE(c,528,176,660,96,entreE(T,tTrois-.2,tTrois+.1));
        formuleMs1(c,T,528,176,['3','fois','4','=','12'],[tTrois,tFois,tQuatre,tDouze,tDouze],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de feuilles en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('3 fois 4 = 12',[tTrois,tFois,tQuatre,tDouze,tDouze]);

  poserMiniature(outils,q-.3,'3 trèfles<br>à 4 feuilles',ardoiseMini([['3 fois 4','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les trèfles à quatre feuilles',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['7',tq('A'),tq('sept')],['12',tq('B'),tq('douze')],['3',tq('C'),tq('trois')]],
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
      else if(T<com){ T>=tDouze?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
