/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 24 : « Les canoës » (micro ce2_division_probleme), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-division-probleme-short.json.
   Sortie canoë : 27 enfants (gilets de sauvetage) sur la berge, 3 par canoë. Combien de canoës ? A 9, B 30, C 24 → A.
   Réponse : les enfants montent par 3 dans 9 canoës ; 3 × 9 = 27 ; 27 ÷ 3 = 9. Commentaire : 36 enfants, 4 par canoë.
   Dessins propres à l'épisode (suffixe Md24). Ceinture blanche.
   ============================================================ */

/* Un enfant en gilet de sauvetage : (x, yBas), h ; k varie la peau, les cheveux et le t-shirt */
function enfantMd24E(c,x,yBas,h,{k=0,z=1,lueur=0}={}){ if(z<=0) return; const s=h/100*Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], CHEV=['#212529','#6f4518','#3b1f0e','#e0a526','#212529'][k%5], TS=['#1c7ed6','#2b8a3e','#7048e8','#e64980'][k%4];
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-50,40,58,0,0,7); c.fill(); }
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-15,-36,12,36,4); c.roundRect(3,-36,12,36,4); c.fill();
  c.fillStyle=TS; c.beginPath(); c.roundRect(-22,-74,44,42,10); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-18,-74,36,40,8); c.fill(); c.fillStyle='#f8f9fa'; c.fillRect(-18,-58,36,5);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-88,17,0,7); c.fill();
  c.fillStyle=CHEV; c.beginPath(); c.arc(0,-92,17,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-88,2.6,0,7); c.arc(6,-88,2.6,0,7); c.fill();
  c.restore(); }
/* Un canoë vu de côté : (x, y) le haut de la coque, w ; lueur */
function canoeMd24E(c,x,y,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); const h=w*.16;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-h*.6,w*.58,h*2.6,0,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-w/2,-h*.2); c.quadraticCurveTo(-w*.3,h*1.1,0,h*1.05); c.quadraticCurveTo(w*.3,h*1.1,w/2,-h*.2); c.lineTo(w*.42,0); c.lineTo(-w*.42,0); c.closePath(); c.fill();
  c.fillStyle='#fab005'; c.fillRect(-w*.42,-2,w*.84,h*.22);
  c.restore(); }
/* La rivière : ciel, rive d'en face, eau calme, berge de sable devant */
function riviereMd24E(c,T=0,bas=430){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#69db7c'; c.fillRect(-200,150,1456,60);
  c.fillStyle='#4dabf7'; c.fillRect(-200,210,1456,bas-210); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4;
  for(let k=0;k<10;k++){ const x=k*130+((T*20)%130)-60; for(let y=250;y<bas-20;y+=75){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-8,x+60,y); c.stroke(); } }
  c.fillStyle='#f3d9a4'; c.fillRect(-200,bas,1456,1200-bas); }
/* Un bandeau OPAQUE : (x, y) le centre */
function bandeauMd24E(c,x,y,w,h=120,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); c.globalAlpha=1; }

FILMS['division-probleme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.77,'01-question':12.3,'01b-reponse':7.405,'02-commentaire':7.71,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSortie0=m0('Sortie'), tCanoe0=m0('canoë'), tNous0=m0('nous'), t27_0=m0('vingt-sept'), tTrois0=m0('trois'), tCanoe0b=m0('canoë',2);
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tTroisR=mr('Trois'), tFoisR=mr('fois'), tNeufR=mr('neuf'), t27R=mr('vingt-sept'), t27R2=mr('vingt-sept',2),
    tDivR=mr('divisé'), tTroisR2=mr('trois',2), tNeufR2=mr('neuf',2), tCanoesR=mr('canoës');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t36C=mc('trente-six'), tQuatreC=mc('quatre'), tCombienC=mc('combien'), tReponds=mc('Réponds');
  const finTitre=tSortie0-.08;

  /* 27 enfants sur la berge (3 rangées de 9) ; à la réponse, 9 canoës (3 × 3) sur l'eau, 3 enfants dans chacun */
  const XK=i=>80+i*112, YK=[528,615,702], HK=78, HC=64;
  const XC=[190,528,866], YC=[260,375,490], WC=290;
  const K=[]; for(let n=0;n<27;n++){ const g=Math.floor(n/3), s=n%3; K.push({x0:XK(n%9),y0:YK[Math.floor(n/9)],x1:XC[g%3]+(s-1)*72,y1:YC[Math.floor(g/3)]+8,k:n}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 36 enfants, 4 par canoë */
      c.fillStyle='#1b3a4b'; c.fillRect(-200,-200,1456,1120);
      canoeMd24E(c,160,640,240); canoeMd24E(c,896,640,240);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,100,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=t36C) ecrire(c,'36 enfants',528,250,96*Math.min(1.06,zoom(T,t36C,.4)),CRAIE.blanc);
      if(T>=tQuatreC) ecrire(c,'4 par canoë',528,380,96*Math.min(1.06,zoom(T,tQuatreC,.4)),CRAIE.jaune);
      if(T>=tCombienC) etiquetteME(c,`combien de canoës${NBSP}?`,528,520,54,{z:zoom(T,tCombienC,.45),coul:'#c2255c'});
      tab.maj(); return; }

    const enR=T>=r;
    riviereMd24E(c,T,enR?545:430);
    if(!enR){ /* un canoë d'exemple, ses 3 places */
      if(T>=tCanoe0) canoeMd24E(c,528,370,WC,{z:zoom(T,tCanoe0,.4)});
      if(T>=tTrois0) for(let s=0;s<3;s++){ c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(528+(s-1)*72,352,16*Math.min(1.1,zoom(T,tTrois0+s*.12,.4)),0,7); c.fill(); c.stroke(); } }
    else for(let g=0;g<9;g++){ const t=r+.2+g*.06; if(T>=t) canoeMd24E(c,XC[g%3],YC[Math.floor(g/3)],WC,{z:zoom(T,t,.4)}); }
    K.forEach((p,n)=>{ const t=enR||T>=q?0:tNous0+n*.04; if(T<t) return;
      const tn=r+.7+n*((tTroisR-.9-r)/27), u=enR?entreE(T,tn,tn+.4):0;
      const x=p.x0+(p.x1-p.x0)*u, y=p.y0+(p.y1-p.y0)*u-Math.sin(Math.PI*u)*40;
      enfantMd24E(c,x,y,HK+(HC-HK)*u,{k:p.k,z:enR||T>=q?1:zoom(T,t,.4)});
      if(u>=1) canoeMd24E(c,XC[Math.floor(n/3)%3],YC[Math.floor(n/9)],WC); });
    /* le bandeau du haut */
    if(T>=t27_0){ const deux=!enR&&T>=tTrois0; bandeauMd24E(c,528,85,enR?640:deux?940:600,120,enR?1:entreE(T,t27_0-.2,t27_0+.1));
      if(!enR) ecrire(c,deux?'27 enfants, 3 par canoë':'27 enfants',528,85,(deux?66:76)*Math.min(1.04,zoom(T,deux?tTrois0:t27_0,.4)),CRAIE.blanc);
      else if(T<tTroisR) ecrire(c,'27 enfants',528,85,76,CRAIE.blanc);
      else formuleE(c,T,528,85,['3','×','9','=','27'],[tTroisR,tFoisR,tNeufR,t27R,t27R],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(!enR&&T>=q&&T>=tCombienQ) etiquetteME(c,`combien de canoës${NBSP}?`,528,200,50,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
    if(enR&&T>=t27R2){ /* le tableau du bas, OPAQUE : 27 ÷ 3 = 9 */
      c.fillStyle='#212529'; c.beginPath(); c.roundRect(238,560,580,104,26); c.fill();
      formuleE(c,T,528,612,['27','÷','3','=','9'],[t27R2,tDivR,tTroisR2,tNeufR2,tNeufR2],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('27 enfants, 3 par canoë.',[q+.1,q+.1,q+.1,q+.1,q+.1]),qd('Combien de canoës'),qd(`faut-il${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`27 ÷ 3 = 9${NBSP}canoës`,[t27R2,tDivR,tTroisR2,tNeufR2,tCanoesR])];

  poserMiniature(outils,q-.3,'Combien<br>de canoës&nbsp;?',ardoiseMini([['27 enfants','#ffd43b'],['3 par canoë'],['= ?']]));
  return { clips,FIN,titre:'Les canoës',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['9',tq('A'),tq('neuf')],['30',tq('B'),tq('trente')],['24',tq('C'),tq('vingt-quatre')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tNeufR2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
