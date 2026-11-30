/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 09 : « Les pattes du pré » (micro ce1_probleme_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-defi-short.json.
   3 vaches et 4 poules : combien de pattes ? Bonne réponse A (20) ; 3 × 4 = 12, 4 × 2 = 8, 12 + 8 = 20.
   Commentaire : 2 araignées et 3 chats ; « ? ». Ceinture blanche.
   ============================================================ */

/* Une vache de profil (centre x, yBas ; L ≈ 200 px), pattes qui peuvent briller */
function vacheS9E(c,x,yBas,L=200,{dir=1,z=1,lueur=0,pattes=0,T=0,k=0}={}){ if(z<=0) return; const q=Math.min(1.15,z);
  c.save(); c.translate(x,yBas); c.scale(dir*q*L/200,q*L/200);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.ellipse(10,-80,130,80,0,0,7); c.fill(); }
  for(const px of [-62,-36,40,64]){ if(pattes>0){ c.fillStyle=`rgba(255,212,59,${.6*pattes})`; c.beginPath(); c.roundRect(px-14,-66,28,72,10); c.fill(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(px-9,-62,18,60,5); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.fillRect(px-9,-12,18,12); }
  c.strokeStyle='#495057'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-82,-110); c.quadraticCurveTo(-104,-80,-96+5*Math.sin(T*3+k),-50); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-84,-138,170,84,36); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-40,-112,26,18,.3,0,7); c.fill(); c.beginPath(); c.ellipse(30,-90,22,16,-.2,0,7); c.fill();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(-2,-56,18,10,0,0,7); c.fill();
  const b=Math.sin(T*1.5+k)*3; c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(70,-160+b,56,62,20); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.roundRect(84,-118+b,48,30,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(98,-142+b,5,0,7); c.fill(); c.beginPath(); c.arc(100,-104+b,3,0,7); c.arc(116,-104+b,3,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(74,-158+b); c.lineTo(62,-180+b); c.lineTo(84,-162+b); c.fill(); c.beginPath(); c.moveTo(112,-160+b); c.lineTo(120,-182+b); c.lineTo(122,-160+b); c.fill();
  c.restore(); }
/* Une araignée (centre x, y ; r = rayon du corps) */
function araigneeS9E(c,x,y,r=40,{z=1,T=0,k=0}={}){ if(z<=0) return; const q=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(q,q);
  c.strokeStyle='#868e96'; c.lineWidth=7; c.lineCap='round';
  for(const sx of [-1,1]) for(let i=0;i<4;i++){ const a=-.7+i*.45, w=Math.sin(T*4+i+k)*4; c.beginPath(); c.moveTo(sx*r*.6,0);
    c.quadraticCurveTo(sx*r*1.5,-r*.9+i*r*.5+w,sx*r*2.1,r*.2+i*r*.35); c.stroke(); }
  c.lineCap='butt'; c.fillStyle='#495057'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.ellipse(0,r*.3,r*.85,r*.75,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-r*.5,r*.55,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*r*.22,-r*.58,r*.17,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*r*.22,-r*.56,r*.08,0,7); c.fill(); }
  c.restore(); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':4.68,'01-question':10.565,'01b-reponse':10.84,'02-commentaire':8.845,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tTrois0=m0('trois'), tVaches0=m0('vaches'), tQuatre0=m0('quatre'), tPoules0=m0('poules');
  const tPattesQ=mot('01-question','pattes');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tTrois=mr('Trois'), tFois1=mr('fois'), tQuatre1=mr('quatre'), tDouze=mr('douze'), tQuatre2=mr('Quatre',2), tFois2=mr('fois',2), tDeux=mr('deux'), tHuit=mr('huit'),
    tDouze2=mr('Douze',2), tPlus=mr('plus'), tHuit2=mr('huit',2), tVingt=mr('vingt');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDeuxC=mc('deux'), tAraignees=mc('araignées'), tTroisC=mc('trois'), tChats=mc('chats'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  const VACHES=[[160,250],[390,250],[275,420]], POULES=[[650,250],[870,250],[650,420],[870,420]];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 2 araignées, 3 chats */
      [[280,210],[620,210]].forEach(([x,y],k)=>{ const t=tDeuxC+k*.15; if(T<t) return; c.strokeStyle='rgba(248,249,250,.5)'; c.lineWidth=2; c.beginPath(); c.moveTo(x,24); c.lineTo(x,y-40); c.stroke();
        araigneeS9E(c,x,y,58,{z:zoom(T,t,.4),T,k}); });
      [[250,520],[540,520],[830,520]].forEach(([x,y],k)=>{ if(T>=tTroisC+k*.12) chatE(c,x,y,1.15,{T,z:zoom(T,tTroisC+k*.12,.4)}); });
      if(T>=tDeuxC) rondNombreE(c,'2',80,210,50,{z:zoom(T,tDeuxC,.5)});
      if(T>=tTroisC) rondNombreE(c,'3',80,480,50,{z:zoom(T,tTroisC,.5),coul:'#ffa8a8'});
      if(T>=tCombienC) rondNombreE(c,'?',920,210,60,{z:zoom(T,tCombienC,.5)});
      tab.maj(); return; }

    /* le pré */
    c.save(); c.beginPath(); c.roundRect(40,24,976,412,22); c.clip();
    c.fillStyle='#a5d8ff'; c.fillRect(40,24,976,412); c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(40,150); c.quadraticCurveTo(528,90,1016,150); c.lineTo(1016,436); c.lineTo(40,436); c.fill();
    c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(528,140); c.lineTo(528,436); c.stroke();
    const lueV=T>=r&&T>=tTrois&&T<tDouze+.6?1:0, lueP=T>=r&&T>=tQuatre2&&T<tHuit+.6?1:0;
    VACHES.forEach(([x,y],k)=>{ const t=tTrois0+k*.12; if(T>=t) vacheS9E(c,x,y,195,{z:T>=q?1:zoom(T,t,.4),lueur:T>=tVaches0-.3&&T<tQuatre0?.7:0,pattes:lueV,T,k}); });
    POULES.forEach(([x,y],k)=>{ const t=tQuatre0+k*.1; if(T>=t){ if(lueP){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.ellipse(x,y-8,46,16,0,0,7); c.fill(); }
      pouleE(c,x,y,.62,{T,dir:k%2?-1:1,z:T>=q?1:zoom(T,t,.4),lueur:T>=tPoules0-.3&&T<tPoules0+1?.7:0}); } });
    c.restore();
    if(T>=tTrois0) rondNombreE(c,'3',260,70,46,{z:zoom(T,tTrois0,.5)});
    if(T>=tQuatre0) rondNombreE(c,'4',740,70,46,{z:zoom(T,tQuatre0,.5),coul:'#ffa8a8'});
    if(T>=tPattesQ&&T<r) ecrire(c,'? pattes',528,560,80*zoom(T,tPattesQ,.4),CRAIE.jaune);
    if(T>=r&&T>=tTrois) formuleE(c,T,528,480,['3','×','4','=','12'],[tTrois,tFois1,tQuatre1,tDouze,tDouze],70);
    if(T>=r&&T>=tQuatre2) formuleE(c,T,528,570,['4','×','2','=','8'],[tQuatre2,tFois2,tDeux,tHuit,tHuit],70);
    if(T>=r&&T>=tDouze2) formuleE(c,T,528,660,['12','+','8','=','20'],[tDouze2,tPlus,tHuit2,tVingt,tVingt],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de pattes en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('12 + 8 = 20',[tDouze2,tPlus,tHuit2,tVingt,tVingt]);

  poserMiniature(outils,q-.3,'Le défi<br>des pattes',ardoiseMini([['3 vaches','#ffd43b'],['4 poules'],['? pattes']]));
  return { clips,FIN,titre:'Les pattes du pré',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['20',tq('A'),tq('vingt')],['7',tq('B'),tq('sept')],['14',tq('C'),tq('quatorze')]],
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
      else if(T<com){ T>=tVingt?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
