/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 21 : « Les équipes de handball » (micro ce2_division_sens), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-partage-short.json.
   28 enfants en chasubles de 4 couleurs, mélangés : 4 équipes pareilles. Combien dans chaque équipe ? A 24, B 7, C 32 → B.
   Réponse : les enfants se rangent par couleur, 4 rangées de 7 ; 28 ÷ 4 = 7 ; car 4 × 7 = 28. Commentaire : 20 ÷ 5 = ?
   Dessins propres à l'épisode (suffixe Md21). Ceinture blanche.
   ============================================================ */

/* Un joueur en chasuble : (x, yBas), h la hauteur ; coul la chasuble ; k varie la peau et les cheveux */
function joueurMd21E(c,x,yBas,h,coul,{k=0,z=1,lueur=0}={}){ if(z<=0) return; const s=h/100*Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], CHEV=['#212529','#6f4518','#3b1f0e','#e0a526','#212529'][k%5];
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-50,40,58,0,0,7); c.fill(); }
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-15,-36,12,36,4); c.roundRect(3,-36,12,36,4); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-22,-74,44,42,10); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-20,-74,40,44,9); c.fill();
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; c.beginPath(); c.moveTo(-20,-52); c.lineTo(20,-52); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-88,17,0,7); c.fill();
  c.fillStyle=CHEV; c.beginPath(); c.arc(0,-92,17,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-88,2.6,0,7); c.arc(6,-88,2.6,0,7); c.fill();
  c.restore(); }
/* Un ballon de handball : (x, y), r */
function ballonMd21E(c,x,y,r){ c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=Math.max(3,r*.08); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#1c7ed6'; c.lineWidth=Math.max(3,r*.12); c.beginPath(); c.arc(x,y,r*.62,-.4,1.9); c.stroke(); c.beginPath(); c.arc(x,y,r*.62,2.7,5); c.stroke(); }
/* Le gymnase : mur, but de handball au fond, parquet et ses lignes */
function gymnaseMd21E(c){ c.fillStyle='#e9ecef'; c.fillRect(-200,-200,1456,420); c.fillStyle='#ced4da'; for(let k=0;k<10;k++) c.fillRect(-40+k*120,-200,6,420);
  c.fillStyle='#e8a86b'; c.fillRect(-200,220,1456,700); c.strokeStyle='rgba(138,90,43,.3)'; c.lineWidth=3; for(let y=260;y<760;y+=48){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
  c.strokeStyle='#1c7ed6'; c.lineWidth=7; c.beginPath(); c.ellipse(528,230,330,120,0,0,Math.PI); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=10; c.strokeRect(640,60,256,160); c.strokeStyle='rgba(73,80,87,.35)'; c.lineWidth=2;
  for(let x=660;x<896;x+=22){ c.beginPath(); c.moveTo(x,64); c.lineTo(x,216); c.stroke(); } for(let y=82;y<216;y+=22){ c.beginPath(); c.moveTo(644,y); c.lineTo(892,y); c.stroke(); } }

FILMS['partage']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.12,'01-question':11.7,'01b-reponse':8.27,'02-commentaire':6.005,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAu0=m0('Au'), tNous0=m0('nous'), t28_0=m0('vingt-huit'), tEnfants0=m0('enfants'), tQuatre0=m0('quatre'), tEquipes0=m0('équipes'), tPareilles0=m0('pareilles');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tChaqueQ=mq('chaque');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), t28R=mr('Vingt-huit'), tDivR=mr('divisé'), tQuatreR=mr('quatre'), tSeptR=mr('sept'), tCar=mr('Car'),
    tQuatreR2=mr('quatre',2), tFoisR=mr('fois'), tSeptR2=mr('sept',2), t28R2=mr('vingt-huit',2);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tVingtC=mc('vingt'), tDivC=mc('divisé'), tCinqC=mc('cinq'), tReponds=mc('Réponds');
  const finTitre=tAu0-.08;

  /* 28 joueurs mélangés (7 colonnes × 4 rangées) ; à la réponse, chacun rejoint la rangée de sa couleur */
  const COUL=['#e03131','#1c7ed6','#2b8a3e','#f59f00'], XJ=j=>95+j*125, YR=[330,430,530,630], HJ=92;
  const J=[]; const vus=[0,0,0,0];
  for(let k=0;k<28;k++){ const g=(3*k)%4, i=k%7, rg=Math.floor(k/7); J.push({g,x0:XJ(i),y0:YR[rg],x1:XJ(vus[g]),y1:YR[g],k}); vus[g]++; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 20 ÷ 5 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      ballonMd21E(c,200,590,58); ballonMd21E(c,856,590,58);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleE(c,T,528,360,['20','÷','5','=','?'],[tVingtC,tDivC,tCinqC,tCinqC+.3,tCinqC+.3],130,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    gymnaseMd21E(c);
    const enR=T>=r, u=enR?entreE(T,r+.3,t28R-.1):0;
    J.forEach((p,n)=>{ const t=enR||T>=q?0:tNous0+n*.045; if(T<t) return;
      const x=p.x0+(p.x1-p.x0)*u, y=p.y0+(p.y1-p.y0)*u-Math.sin(Math.PI*u)*30;
      joueurMd21E(c,x,y,HJ,COUL[p.g],{k:p.k,z:enR||T>=q?1:zoom(T,t,.4),lueur:enR&&T>=tSeptR&&T<tCar?.8:0}); });
    if(enR&&T>=tSeptR) YR.forEach((y,g)=>rondNombreE(c,'7',925,y-50,44,{z:zoom(T,tSeptR+g*.08,.5),coul:CRAIE.ok}));
    if(!enR){
      if(T>=t28_0){ const deux=T>=tQuatre0; bandeauE(c,528,85,deux?940:560,120,entreE(T,t28_0-.2,t28_0+.1));
        ecrire(c,deux?`28 enfants, 4 équipes`:'28 enfants',528,85,(deux?66:76)*Math.min(1.04,zoom(T,deux?tQuatre0:t28_0,.4)),CRAIE.blanc); }
      if(T<q&&T>=tPareilles0) etiquetteME(c,'pareilles',300,178,50,{z:zoom(T,tPareilles0,.45),coul:'#c2255c'});
      if(T>=q&&T>=tChaqueQ) etiquetteME(c,`combien par équipe${NBSP}?`,310,178,44,{z:zoom(T,tChaqueQ,.45),coul:'#c2255c',lueur:1});
    } else {
      bandeauE(c,528,85,720,120,1);
      if(T<tCar) formuleE(c,T,528,85,['28','÷','4','=','7'],[t28R,tDivR,tQuatreR,tSeptR,tSeptR],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      else formuleE(c,T,528,85,['4','×','7','= ','28'],[tQuatreR2,tFoisR,tSeptR2,t28R2,t28R2],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T<t28R) ecrire(c,'4 couleurs, 4 équipes',528,178,50,'#212529');
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE(`28 enfants, 4 équipes${NBSP}:`,[q+.1,q+.1,q+.1,q+.1]),qd(`Combien d'enfants`),qd(`dans chaque équipe${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('28 ÷ 4 = 7',[t28R,tDivR,tQuatreR,tSeptR,tSeptR])];

  poserMiniature(outils,q-.3,'Combien<br>par équipe&nbsp;?',ardoiseMini([['28 enfants','#ffd43b'],['4 équipes'],['= ?']]));
  return { clips,FIN,titre:'Les équipes de handball',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['24',tq('A'),tq('vingt-quatre')],['7',tq('B'),tq('sept')],['32',tq('C'),tq('trente-deux')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tSeptR&&T<tCar?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
