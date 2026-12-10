/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 11 : « La course cycliste » (micro ce2_add_sous_complement), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-complement-short.json.
   Course de 100 km ; les coureurs en ont fait 64 : 64 + … = 100 ? A 36, B 164, C 46 → A.
   Réponse : la frise : + 6 de 64 à 70, + 30 de 70 à 100 ; 6 + 30 = 36 km. Commentaire : 340 + … = 1 000 ?
   Dessins propres à l'épisode (suffixe Na11). Ceinture blanche.
   ============================================================ */

/* La FRISE des sauts : de (x0, y) à (x1, y), valeurs v0 → v1 ; reperes = [{v, txt, t}] (le trait et son nombre, écrits à t) ;
   sauts = [{a, b, txt, t, coul}] : un arc de a à b, tracé à partir de t, son étiquette au-dessus ; taille = les chiffres */
function friseNa11E(c,T,x0,x1,y,v0,v1,{reperes=[],sauts=[],taille=46,coul=CRAIE.blanc}={}){ const X=v=>x0+(x1-x0)*(v-v0)/(v1-v0);
  c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0-30,y); c.lineTo(x1+30,y); c.stroke();
  for(const r of reperes){ if(T<r.t) continue; const x=X(r.v); c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x,y-22); c.lineTo(x,y+22); c.stroke();
    ecrire(c,r.txt,x,y+30+taille*.6,taille*zoom(T,r.t,.4),CRAIE.jaune); }
  for(const s of sauts){ if(T<s.t) continue; const xa=X(s.a), xb=X(s.b), u=douxE(entreE(T,s.t,s.t+.6)), h=Math.min(150,40+(xb-xa)*.35), col=s.coul||'#ff922b';
    c.strokeStyle=col; c.lineWidth=7; c.beginPath(); const N=30; for(let k=0;k<=N*u;k++){ const p=k/N, xx=xa+(xb-xa)*p, yy=y-6-4*h*p*(1-p); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
    if(u>=1){ c.fillStyle=col; c.beginPath(); c.moveTo(xb,y-6); c.lineTo(xb-20,y-30); c.lineTo(xb+4,y-34); c.closePath(); c.fill();
      ecrire(c,s.txt,(xa+xb)/2,y-6-h-taille*.55,taille*1.05*zoom(T,s.t+.6,.4),col); } }
  return X; }
/* Un coureur à vélo, de profil : (x, yRoute) ; coul = le maillot ; T fait tourner les jambes */
function coureurNa11E(c,x,y,s,coul,T){ c.save(); c.translate(x,y); c.scale(s,s);
  for(const rx of [-60,60]){ c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.arc(rx,-40,38,0,7); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,-40); c.lineTo(-5,-40); c.lineTo(30,-95); c.lineTo(-25,-95); c.closePath(); c.moveTo(30,-95); c.lineTo(60,-40); c.stroke();
  const a=T*8; c.strokeStyle='#343a40'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-20,-120); c.lineTo(-5+18*Math.cos(a),-40+18*Math.sin(a)); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.ellipse(5,-140,48,22,-.5,0,7); c.fill();
  c.strokeStyle='#e0ac69'; c.lineWidth=10; c.beginPath(); c.moveTo(30,-150); c.lineTo(48,-100); c.stroke();
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(50,-172,20,0,7); c.fill(); c.fillStyle=coul; c.beginPath(); c.arc(48,-178,22,Math.PI,2*Math.PI); c.fill();
  c.restore(); }
/* La route de campagne : ciel, champs, la route */
function campagneNa11E(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.beginPath(); c.moveTo(0,340); c.quadraticCurveTo(300,260,600,330); c.quadraticCurveTo(850,380,1056,300); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  c.fillStyle='#ffe066'; c.fillRect(0,420,1056,100); c.strokeStyle='rgba(201,163,0,.5)'; c.lineWidth=3; for(let k=0;k<30;k++){ c.beginPath(); c.moveTo(k*40,420); c.lineTo(k*40-20,520); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(0,540,1056,130); c.fillStyle='#fff'; for(let k=0;k<9;k++) c.fillRect(20+k*125,600,70,10); }
/* Un panneau kilométrique : (x, yBas) */
function borneNa11E(c,x,yBas,txt,z=1,coul='#c92a2a'){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#868e96'; c.fillRect(-7,-120,14,120); c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=8; c.beginPath(); c.roundRect(-110,-230,220,110,16); c.fill(); c.stroke();
  ecrire(c,txt,0,-174,60,'#212529'); c.restore(); }

FILMS['complement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.375,'01-question':14.165,'01b-reponse':12.11,'02-commentaire':6.83,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCourse0=m0('course'), t100=m0('cent'), t64=m0('soixante-quatre');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tDe1=mr('De'), t70a=mr('soixante-dix'), tSix1=mr('six'), t70b=mr('soixante-dix',2), tCentR=mr('cent'), tTrente1=mr('trente'),
    tSix2=mr('Six',2), tPlusR=mr('plus'), tTrente2=mr('trente',2), t36=mr('trente-six'), tKmR=mr('kilomètres');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t340=mc('trois'), tPlusC=mc('plus'), tCombC=mc('combien'), tEgaleC=mc('égale'), t1000C=mc('mille'), tReponds=mc('Réponds');
  const finTitre=tCourse0-.3;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 340 + … = 1 000 */
      coureurNa11E(c,200,640,1,'#e03131',T); coureurNa11E(c,860,640,1,'#1c7ed6',T+.5);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleE(c,T,528,300,['340','+','…','=',`1${NBSP}000`],[t340,tPlusC,tCombC,tEgaleC,t1000C],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      if(T>=t1000C+.4) ecrire(c,'?',528,470,110*zoom(T,t1000C+.4,.5),CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q){ /* 64 + … = 100 ; la réponse : la frise des sauts */
      const enR=T>=r;
      coureurNa11E(c,130,250,.8,'#e03131',T);
      formuleE(c,T,580,110,['64','+',enR&&T>=t36?'36':'…','=','100'],[q,q,q,q,q],100,[CRAIE.blanc,CRAIE.jaune,enR&&T>=t36?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      if(!enR){ coureurNa11E(c,300,660,1.15,'#e03131',T); borneNa11E(c,820,660,`100${NBSP}km`,1,'#2b8a3e'); if(T>=tCombienQ) ecrire(c,'?',580,300,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombienQ,.5),CRAIE.jaune); tab.maj(); return; }
      friseNa11E(c,T,140,960,460,64,100,{taille:50,reperes:[{v:64,txt:'64',t:tDe1},{v:70,txt:'70',t:t70a},{v:100,txt:'100',t:tCentR}],
        sauts:[{a:64,b:70,txt:'+ 6',t:tSix1-.3},{a:70,b:100,txt:'+ 30',t:tTrente1-.3,coul:'#4dabf7'}]});
      if(T>=tSix2) formuleE(c,T,560,640,['6','+','30','=','36'],[tSix2,tPlusR,tTrente2,t36,t36],64);
      if(T>=tKmR) etiquetteME(c,'km',860,640,50,{z:zoom(T,tKmR,.45),coul:'#2b8a3e',lueur:1});
      tab.maj(); return; }

    /* l'accroche : la route, les coureurs passent ; 100 km, déjà 64 */
    campagneNa11E(c);
    for(let k=0;k<3;k++){ const x=((T*160+k*330)%1400)-200; coureurNa11E(c,x,600,.9,['#e03131','#1c7ed6','#fab005'][k],T+k); }
    if(T>=t100-.2) borneNa11E(c,840,420,`100${NBSP}km`,zoom(T,t100-.2,.4),'#2b8a3e');
    if(T>=t100) etiquetteME(c,'arrivée',840,90,44,{z:zoom(T,t100,.45),coul:'#2b8a3e'});
    if(T>=t64) borneNa11E(c,240,420,`64${NBSP}km`,zoom(T,t64,.4));
    if(T>=t64) etiquetteME(c,'déjà',240,90,44,{z:zoom(T,t64,.45),coul:'#c92a2a'});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de kilomètres'),qd(`leur reste-t-il${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`36 kilomètres`,[t36,tKmR])];

  poserMiniature(outils,q-.3,'Combien<br>reste-t-il&nbsp;?',ardoiseMini([['64 + …','#f8f9fa'],['= 100','#ffd43b']]));
  return { clips,FIN,titre:'La course cycliste',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['36',tq('A'),tq('trente-six')],['164',tq('B'),tq('cent')],['46',tq('C'),tq('quarante-six')]],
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
      else if(T<com){ T>=t36?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
