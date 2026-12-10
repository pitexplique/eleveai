/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 12 : « Les supporters » (micro ce2_add_sous_estimer), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-estimer-short.json.
   512 supporters en car, 289 en train : environ combien en tout ? A environ 800, B environ 1 200, C environ 700 → A.
   Réponse : 512 → environ 500, 289 → environ 300 ; 500 + 300 = 800. Commentaire : 301 + 499 ≈ ?
   Dessins propres à l'épisode (suffixe Na12). Ceinture blanche.
   ============================================================ */

/* Un car, de profil : (x, yRoute) ; s ; coul */
function carNa12E(c,x,y,s,coul='#1c7ed6'){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=coul; c.beginPath(); c.roundRect(-160,-150,320,120,22); c.fill(); c.fillStyle='#d0ebff'; for(let k=0;k<5;k++) c.fillRect(-140+k*58,-132,46,44);
  c.fillStyle='#212529'; for(const rx of [-100,100]){ c.beginPath(); c.arc(rx,-30,28,0,7); c.fill(); } c.fillStyle='#adb5bd'; for(const rx of [-100,100]){ c.beginPath(); c.arc(rx,-30,11,0,7); c.fill(); }
  c.fillStyle='#ffd43b'; c.fillRect(144,-70,14,18); c.restore(); }
/* Un train (locomotive + un wagon), de profil : (x, yRail) ; s */
function trainNa12E(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-330,-12,660,8);
  for(const [x0,col] of [[-320,'#e03131'],[-10,'#f08c00']]){ c.fillStyle=col; c.beginPath(); c.roundRect(x0,-140,300,118,18); c.fill(); c.fillStyle='#fff3bf'; for(let k=0;k<4;k++) c.fillRect(x0+22+k*68,-122,50,42);
    c.fillStyle='#212529'; for(const rx of [60,240]){ c.beginPath(); c.arc(x0+rx,-22,20,0,7); c.fill(); } }
  c.restore(); }
/* Des supporters (têtes et écharpes) : (x, yBas), nb, s */
function supportersNa12E(c,x,yBas,nb,s,T=0){ for(let i=0;i<nb;i++){ const xx=x+(i-(nb-1)/2)*60*s, saut=Math.max(0,Math.sin(T*5+i))*10*s; c.save(); c.translate(xx,yBas-saut); c.scale(s,s);
  c.fillStyle=['#e03131','#1c7ed6','#2b8a3e','#f08c00'][i%4]; c.beginPath(); c.roundRect(-24,-90,48,90,14); c.fill();
  c.fillStyle=['#f1c27d','#8d5a3b','#e0ac69','#c68642'][i%4]; c.beginPath(); c.arc(0,-112,22,0,7); c.fill();
  c.fillStyle='#fff'; c.fillRect(-24,-80,48,10); c.restore(); } }
/* Un panneau : (x, y) le centre ; deux lignes */
function panneauNa12E(c,x,y,l1,l2,z=1,coul='#1c7ed6'){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=8; c.beginPath(); c.roundRect(-190,-95,380,190,22); c.fill(); c.stroke();
  ecrire(c,l1,0,-42,48,coul); if(l2) ecrire(c,l2,0,38,86,'#212529'); c.restore(); }
/* Le stade : tribunes, pelouse, poteaux de rugby */
function stadeNa12E(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(0,330); c.lineTo(160,120); c.lineTo(896,120); c.lineTo(1056,330); c.closePath(); c.fill();
  for(let r=0;r<5;r++){ c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(130-r*26,160+r*36); c.lineTo(926+r*26,160+r*36); c.stroke(); }
  c.fillStyle='#69db7c'; c.fillRect(0,330,1056,390); c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.moveTo(528,250); c.lineTo(528,330); c.moveTo(488,270); c.lineTo(568,270); c.moveTo(488,170); c.lineTo(488,330); c.moveTo(568,170); c.lineTo(568,330); c.stroke(); }

FILMS['estimer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.225,'01-question':14.48,'01b-reponse':11.315,'02-commentaire':7.78,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);
  const ENV=v=>`environ${NBSP}${v}`;

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRugby0=m0('rugby'), t512=m0('cinq'), tCar0=m0('car'), t289=m0('deux'), tTrain0=m0('train');
  const mq=(w,k=1)=>mot('01-question',w,k), tEnvQ=mq('Environ'), tToutQ=mq('tout');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), t512R=mr('Cinq'), t500R=mr('cinq',2), t289R=mr('Deux'), t300R=mr('trois'), tEnv3=mr('Environ',3), t800R=mr('huit'), tSuppR=mr('supporters');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tEnvC=mc('environ'), t301=mc('trois'), tPlusC=mc('plus'), t499=mc('quatre'), tReponds=mc('Réponds');
  const finTitre=tRugby0-.3;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 301 + 499 ≈ ? */
      supportersNa12E(c,528,700,8,1.1,T);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=tEnvC) ecrire(c,'environ',528,210,64*zoom(T,tEnvC,.4),'#ffa94d');
      formuleE(c,T,528,350,['301','+','499','≈ ?'],[t301,tPlusC,t499,t499+.8],104,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    stadeNa12E(c);
    if(T<q){ /* l'accroche : le car et le train arrivent */
      const a=douxE(entreE(T,tCar0-1.2,tCar0+.3)), b=douxE(entreE(T,tTrain0-1.2,tTrain0+.3));
      if(T>=t512-.8) carNa12E(c,-200+460*a,560,.9);
      if(T>=t289-.8) trainNa12E(c,1300-560*b,700,.75);
      if(T>=t512) panneauNa12E(c,260,190,`en car${NBSP}:`,'512',zoom(T,t512,.4));
      if(T>=t289) panneauNa12E(c,800,190,`en train${NBSP}:`,'289',zoom(T,t289,.4),'#e67700');
      tab.maj(); return; }

    const enR=T>=r;
    if(!enR){ panneauNa12E(c,260,190,`en car${NBSP}:`,'512'); panneauNa12E(c,800,190,`en train${NBSP}:`,'289',1,'#e67700'); supportersNa12E(c,528,690,9,1.05,T);
      if(T>=tEnvQ) etiquetteME(c,`environ combien${NBSP}?`,528,420,56,{z:zoom(T,tEnvQ,.45),coul:'#c2255c',lueur:T>=tToutQ?1:0});
      tab.maj(); return; }
    /* la réponse : des nombres ronds tout proches */
    c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(20,20,1016,680,26); c.fill();
    const L=(t1,t2,a,b,y)=>{ if(T<t1) return; ecrire(c,a,260,y,96*zoom(T,t1,.4),CRAIE.blanc); if(T>=t2){ ecrire(c,'→',470,y,90,CRAIE.jaune); ecrire(c,ENV(b),760,y,80*zoom(T,t2,.4),CRAIE.ok); } };
    L(t512R,t500R,'512','500',130); L(t289R,t300R,'289','300',300);
    if(T>=tEnv3) formuleE(c,T,528,500,['500','+','300','≈','800'],[tEnv3,tEnv3,tEnv3,t800R,t800R],96);
    if(T>=tSuppR) etiquetteME(c,`environ 800 supporters`.replace(' 800',NBSP+'800'),528,640,52,{z:zoom(T,tSuppR,.45),coul:'#2b8a3e',lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Environ combien'),qd(`de supporters en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`${ENV('800')} supporters`,[tEnv3,tSuppR])];

  poserMiniature(outils,q-.3,'Environ<br>combien&nbsp;?',ardoiseMini([['512 + 289','#f8f9fa'],['≈ ?','#ffd43b']]));
  return { clips,FIN,titre:'Les supporters',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[ENV('800'),tq('A'),tq('huit')],[ENV(`1${NBSP}200`),tq('B'),tq('mille')],[ENV('700'),tq('C'),tq('sept')]],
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
      else if(T<com){ T>=t800R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
