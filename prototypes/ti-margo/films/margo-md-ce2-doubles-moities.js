/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 26 : « Les deux mi-temps » (micro ce2_calcul_doubles_moities), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-doubles-moities-short.json.
   Ti Margo arbitre ; un match de foot dure 90 minutes, en deux mi-temps égales. Combien dure une mi-temps ? A 180, B 45, C 60 → B.
   Réponse : moitié de 80 = 40 ; moitié de 10 = 5 ; 45 minutes ; « 180 » barré : c'était le double. Commentaire : moitié de 70 = ?
   Dessins propres à l'épisode (suffixe Md26). Ceinture blanche.
   ============================================================ */

/* Une ligne de morceaux écrits chacun à son instant : parts = [[texte, t, couleur]] ; centrée en cx, réduite si plus large que maxW */
function ligneMd26E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push(x+w/2); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Le stade : gradins entiers, pelouse rayée, lignes blanches */
function stadeMd26E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(30,150,996,120,16); c.fill();
  for(let r=0;r<3;r++) for(let i=0;i<24;i++){ c.fillStyle=['#e03131','#1c7ed6','#fab005','#2b8a3e'][(i+r)%4]; c.beginPath(); c.arc(70+i*40,180+r*34,10,0,7); c.fill(); }
  for(let k=0;k<8;k++){ c.fillStyle=k%2?'#51cf66':'#40c057'; c.fillRect(-200+k*190,270,190,900); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=5; c.beginPath(); c.moveTo(528,270); c.lineTo(528,760); c.stroke(); c.beginPath(); c.arc(528,520,90,0,7); c.stroke(); }

FILMS['doubles-moities']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.575,'01-question':13.425,'01b-reponse':12.17,'02-commentaire':5.85,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAujourd0=m0("Aujourd'hui"), tArbitre0=m0("j'arbitre"), tMatch0=m0('match'), t90_0=m0('quatre-vingt-dix'), tDeux0=m0('deux'), tEgales0=m0('égales');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tUneQ=mq('une');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tMoitieR=mr('moitié'), t80R=mr('quatre-vingts'), t40R=mr('quarante'), tMoitieR2=mr('moitié',2), tDixR=mr('dix'), tCinqR=mr('cinq'),
    t45R=mr('Quarante-cinq'), tMinutesR=mr('minutes'), tCentR=mr('Cent'), tDoubleR=mr('double');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tMoitieC=mc('moitié'), t70C=mc('soixante-dix'), tReponds=mc('Réponds');
  const finTitre=tAujourd0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;

  /* la barre du match : 90 minutes en deux mi-temps égales */
  function barreMatch(c,T,y,{txt='',u=1}={}){ const x0=128, x1=928, h=120, xm=(x0+x1)/2;
    c.fillStyle='#212529'; c.beginPath(); c.roundRect(x0-8,y-h/2-8,x1-x0+16,h+16,22); c.fill();
    c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(x0,y-h/2,(xm-x0)-4,h,16); c.fill();
    c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(xm+4,y-h/2,(x1-xm)-4,h,16); c.fill();
    if(txt) for(const x of [(x0+xm)/2,(xm+x1)/2]) ecrire(c,txt,x,y,txt.length>3?56:76,txt==='?'?'#fff3bf':'#ffffff'); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : moitié de 70 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneMd26E(c,T,528,360,[['moitié de',tMoitieC,BL],['70',t70C,BL],['=',t70C+.3,BL],['?',t70C+.3,JA]],110);
      tab.maj(); return; }

    stadeMd26E(c);
    const enR=T>=r;
    /* le bandeau du haut, OPAQUE */
    if(T>=tMatch0){ c.globalAlpha=enR||T>=q?1:entreE(T,tMatch0-.2,tMatch0+.1); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(118,25,820,120,60); c.fill(); c.globalAlpha=1;
      ecrire(c,T>=t90_0?`match${NBSP}: 90 minutes`:'match',528,85,70*(enR||T>=q?1:Math.min(1.04,zoom(T,T>=t90_0?t90_0:tMatch0,.4))),BL); }
    if(T>=tDeux0) barreMatch(c,T,330,{txt:!enR?(T>=q?'?':(T>=tEgales0?'mi-temps':'')):(T>=t45R?'45':'?')});
    if(!enR){
      if(T<q&&T>=tEgales0) etiquetteME(c,'2 mi-temps égales',528,480,60,{z:zoom(T,tEgales0,.45),coul:'#c2255c'});
      if(T>=q&&T>=tUneQ) etiquetteME(c,`une mi-temps${NBSP}?`,528,480,60,{z:zoom(T,tUneQ,.45),coul:'#c2255c',lueur:1});
    } else {
      /* tableau OPAQUE sous la barre : les moitiés faciles */
      c.fillStyle='#212529'; c.beginPath(); c.roundRect(158,425,740,270,28); c.fill();
      ligneMd26E(c,T,528,495,[['moitié de',tMoitieR,BL],['80',t80R,BL],['=',t40R,BL],['40',t40R,OK]],70);
      ligneMd26E(c,T,528,600,[['moitié de',tMoitieR2,BL],['10',tDixR,BL],['=',tCinqR,BL],['5',tCinqR,OK]],70);
      if(T>=tCentR){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(158,425,740,270,28); c.fill();
        ecrire(c,'180',320,560,92*Math.min(1.06,zoom(T,tCentR,.4)),CRAIE.faux);
        const u=entreE(T,tDoubleR,tDoubleR+.5); if(u>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(225,560); c.lineTo(225+190*u,560); c.stroke(); }
        if(T>=tDoubleR) etiquetteME(c,'le double',665,560,62,{z:zoom(T,tDoubleR,.45),coul:'#c92a2a'}); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('90 minutes,',[q+.1,q+.1]),phraseE('2 mi-temps.',[q+.1,q+.1]),qd('Combien de minutes'),qd(`dure une mi-temps${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('45 minutes',[t45R,tMinutesR])];

  poserMiniature(outils,q-.3,'Une<br>mi-temps&nbsp;?',ardoiseMini([['90 minutes','#ffd43b'],['2 mi-temps'],['= ?']]));
  return { clips,FIN,titre:'Les deux mi-temps',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['180',tq('A'),tq('quatre-vingts')],['45',tq('B'),tq('quarante-cinq')],['60',tq('C'),tq('soixante')]],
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
      else if(T<com){ T>=t45R&&T<tCentR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
