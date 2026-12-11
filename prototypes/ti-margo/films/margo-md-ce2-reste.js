/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 23 : « Les noisettes des écureuils » (micro ce2_division_reste), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-reste-short.json.
   Une forêt d'automne ; 26 noisettes à partager entre 3 écureuils, autant à chacun. Combien chacun ? A 9 chacun, B 8 chacun, reste 2, C 7 chacun, reste 5 → B.
   Réponse : 8 noisettes devant chaque écureuil, 2 à côté ; 3 × 8 = 24 ; « 3 × 9 = 27 » barré (il en faudrait 27). Commentaire : 17 noisettes, 5 écureuils.
   Dessins propres à l'épisode (suffixe Md23). Ceinture blanche.
   ============================================================ */

/* Une noisette : (x, y) le centre, r */
function noisetteMd23E(c,x,y,r){ c.fillStyle='#a0522d'; c.strokeStyle='#5c2e0e'; c.lineWidth=Math.max(2,r*.12);
  c.beginPath(); c.ellipse(x,y+r*.12,r*.92,r,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(x,y-r*.62,r*.82,r*.42,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-r*.35,y+r*.1,r*.18,r*.4,-.3,0,7); c.fill(); }
/* Un écureuil assis, de face, la queue en panache : (x, yBas), h la hauteur */
function ecureuilMd23E(c,x,yBas,h,{z=1,lueur=0,dir=1}={}){ if(z<=0) return; const k=Math.min(1.12,z)*h/100; c.save(); c.translate(x,yBas); c.scale(k*dir,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-55,72,72,0,0,7); c.fill(); }
  c.fillStyle='#c9611c'; c.beginPath(); c.moveTo(18,-8); c.bezierCurveTo(78,-10,86,-80,58,-108); c.bezierCurveTo(40,-126,70,-140,52,-150); c.bezierCurveTo(20,-140,10,-100,30,-70); c.bezierCurveTo(36,-50,24,-30,10,-20); c.closePath(); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(0,-38,30,38,0,0,7); c.fill();
  c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(0,-32,17,26,0,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.arc(0,-84,24,0,7); c.fill();
  c.beginPath(); c.moveTo(-18,-98); c.lineTo(-14,-124); c.lineTo(-4,-104); c.closePath(); c.moveTo(18,-98); c.lineTo(14,-124); c.lineTo(4,-104); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-9,-88,4,0,7); c.arc(9,-88,4,0,7); c.fill(); c.beginPath(); c.arc(0,-78,3.5,0,7); c.fill();
  c.fillStyle='#c9611c'; c.beginPath(); c.ellipse(-12,-4,12,6,0,0,7); c.ellipse(12,-4,12,6,0,0,7); c.fill();
  c.restore(); }
/* Un bandeau OPAQUE (rien du décor ne se voit derrière) : (x, y) le centre */
function bandeauMd23E(c,x,y,w,h=120,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); c.globalAlpha=1; }
/* La forêt d'automne : ciel pâle, arbres entiers (rien de coupé au bord), sol de feuilles */
function foretMd23E(c,arbres=true){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120);
  if(arbres) for(const [x,coul] of [[95,'#f76707'],[961,'#fab005']]){ c.fillStyle='#6b4423'; c.fillRect(x-20,260,40,240);
    c.fillStyle=coul; c.beginPath(); c.arc(x,230,72,0,7); c.moveTo(x-40+48,280); c.arc(x-40,280,48,0,7); c.moveTo(x+40+48,280); c.arc(x+40,280,48,0,7); c.fill(); }
  c.fillStyle='#b08968'; c.fillRect(-200,470,1456,700);
  c.fillStyle='rgba(232,89,12,.35)'; for(let k=0;k<18;k++){ const x=30+k*58, y=500+(k*71)%200; c.beginPath(); c.ellipse(x,y,12,6,k,0,7); c.fill(); } }

FILMS['reste']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.25,'01-question':14.86,'01b-reponse':10.465,'02-commentaire':8.715,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJai0=m0("J'ai"), tTrouve0=m0('trouvé'), t26_0=m0('vingt-six'), tTrois0=m0('trois'), tEcur0=m0('écureuils'), tAutant0=m0('autant');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTroisR=mr('Trois'), tFoisR=mr('fois'), tHuitR=mr('huit'), t24R=mr('vingt-quatre'), tHuitR2=mr('huit',2), tChacunR=mr('chacun'),
    tResteR=mr('reste'), tDeuxR=mr('deux'), tNeufR=mr('Neuf'), t27R=mr('vingt-sept');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t17C=mc('dix-sept'), tCinqC=mc('cinq'), tEcurC=mc('écureuils'), tCombienC=mc('combien'), tCombienC2=mc('combien',2), tResteC=mc('reste'), tReponds=mc('Réponds');
  const finTitre=tJai0-.08;

  /* le tas de 26 noisettes (rangées 7, 6, 5, 4, 3, 1) ; les 3 écureuils ; les places devant chacun (2 rangées de 4) */
  const TAS=[]; [9,8,6,3].forEach((nb,rg)=>{ for(let i=0;i<nb;i++) TAS.push([528+(i-(nb-1)/2)*50,300-rg*36]); });
  const XE=[190,528,866], YE=600, HE=160, RN=22;
  const place=(g,j)=>[XE[g]+((j%4)-1.5)*48,630+Math.floor(j/4)*46];
  /* à la réponse : la noisette n du tas va à l'écureuil n % 3 (8 chacun) ; les 2 dernières restent à côté */
  const DEST=TAS.map((p,n)=>n<24?place(n%3,Math.floor(n/3)):[n===24?410:470,215]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 17 noisettes, 5 écureuils */
      c.fillStyle='#3b2a1a'; c.fillRect(-200,-200,1456,1120);
      ecureuilMd23E(c,130,700,150); ecureuilMd23E(c,926,700,150,{dir:-1});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,100,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=t17C) ecrire(c,'17 noisettes',528,250,96*Math.min(1.06,zoom(T,t17C,.4)),CRAIE.blanc);
      if(T>=tCinqC) ecrire(c,'5 écureuils',528,380,96*Math.min(1.06,zoom(T,tCinqC,.4)),CRAIE.jaune);
      if(T>=tCombienC) etiquetteME(c,`combien chacun${NBSP}?`,528,520,54,{z:zoom(T,tCombienC,.45),coul:'#c2255c'});
      if(T>=tCombienC2) etiquetteME(c,`combien de reste${NBSP}?`,528,620,54,{z:zoom(T,tCombienC2,.45),coul:'#c2255c'});
      tab.maj(); return; }

    const enR=T>=r;
    foretMd23E(c,!(enR&&T>=tHuitR2));
    XE.forEach((x,g)=>{ const t=enR||T>=q?0:tTrois0+g*.15; if(T>=t) ecureuilMd23E(c,x,YE,HE,{z:enR||T>=q?1:zoom(T,t,.4),dir:g===2?-1:1,lueur:enR&&T>=tHuitR2&&T<tResteR?.8:0}); });
    TAS.forEach(([x0,y0],n)=>{ const t=enR||T>=q?0:tTrouve0+n*.03; if(T<t) return;
      const tn=r+.3+n*((tTroisR-.2-r)/26), u=enR?entreE(T,tn,tn+.4):0, [x1,y1]=DEST[n];
      noisetteMd23E(c,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*40,RN); });
    /* le bandeau du haut */
    if(T>=t26_0){ bandeauMd23E(c,528,85,enR&&T>=tTroisR?640:620,120,enR?1:entreE(T,t26_0-.2,t26_0+.1));
      if(!enR||T<tTroisR) ecrire(c,'26 noisettes',528,85,76*(enR?1:Math.min(1.04,zoom(T,t26_0,.4))),CRAIE.blanc);
      else formuleE(c,T,528,85,['3','×','8','=','24'],[tTroisR,tFoisR,tHuitR,t24R,t24R],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(!enR){
      if(T<q&&T>=tAutant0) etiquetteME(c,'autant à chacun',528,660,58,{z:zoom(T,tAutant0,.45),coul:'#c2255c'});
      if(T>=q&&T>=tCombienQ) etiquetteME(c,`combien chacun${NBSP}?`,528,660,58,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
    } else {
      if(T>=tHuitR2) XE.forEach((x,g)=>rondNombreE(c,'8',x+(g===2?100:-100),YE-130,40,{z:zoom(T,tHuitR2+g*.08,.5),coul:CRAIE.ok}));
      if(T>=tResteR) etiquetteME(c,'reste 2',640,208,60,{z:zoom(T,tResteR,.45),coul:'#2b8a3e',lueur:T<tNeufR?1:0});
      if(T>=tNeufR){ /* le piège : 9 chacun, il en faudrait 27 ; tableau OPAQUE, barré d'un trait */
        c.fillStyle='#212529'; c.beginPath(); c.roundRect(258,280,540,92,24); c.fill();
        formuleE(c,T,528,326,['3','×','9','=','27'],[tNeufR,tNeufR,tNeufR,t27R,t27R],78,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.faux]);
        const u=entreE(T,t27R+.4,t27R+.9); if(u>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(310,326); c.lineTo(310+436*u,326); c.stroke(); } }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('26 noisettes,',[q+.1,q+.1]),phraseE(`3 écureuils${NBSP}:`,[q+.1,q+.1]),qd(`Combien chacun${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('8 chacun, reste 2',[tHuitR2,tChacunR,tResteR,tDeuxR])];

  poserMiniature(outils,q-.3,'Combien<br>chacun&nbsp;?',ardoiseMini([['26 noisettes','#ffd43b'],['3 écureuils'],['= ?']]));
  return { clips,FIN,titre:'Les noisettes des écureuils',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['9 chacun',tq('A'),tq('chacun',2)],['8 chacun, reste 2',tq('B'),tq('deux')],['7 chacun, reste 5',tq('C'),tq('cinq')]],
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
      else if(T<com){ T>=tHuitR2&&T<tNeufR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
