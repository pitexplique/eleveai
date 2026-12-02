/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 06 : « Les cases du jeu » (micro ce1_fraction_vocabulaire), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-vocabulaire-short.json.
   Sur mon jeu, quatre cases sur six sont coloriées : quatre sixièmes (fraction empilée 4 sur 6).
   Quel est le dénominateur ? A 4, B 6 (bonne réponse), C 2 : le 6 du bas s'éclaire, « dénominateur ».
   Commentaire : « 5 sur 8 », « numérateur ? ». Ceinture blanche.
   ============================================================ */

const NB6=' ';
/* Un pion de jeu : (x, yBas) ; coul */
function pionFr6(c,x,yBas,s,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-26*s,yBas); c.lineTo(x+26*s,yBas); c.lineTo(x+12*s,yBas-46*s); c.lineTo(x-12*s,yBas-46*s); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(x,yBas-58*s,17*s,0,7); c.fill(); c.stroke(); }
/* Un dé (face 4) */
function deFr6(c,x,y,w){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-w/2,w,w,w*.18); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const [u,v] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.beginPath(); c.arc(x+u*w*.25,y+v*w*.25,w*.09,0,7); c.fill(); } }

FILMS['vocabulaire']=function(outils){
  const DUR={'00-accroche':6.63,'01-question':11.575,'01b-reponse':5.375,'02-commentaire':7.875,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSur0=m0('Sur'), tJeu0=m0('jeu'), tQuatre0=m0('quatre'), tSix0=m0('six'), tQuatre0b=m0('quatre',2), tSixiemes0=m0('sixièmes');
  const mq=(w,n=1)=>mot('01-question',w,n), tDenQ=mq('dénominateur');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDenR=mr('dénominateur'), tBas=mr('bas'), tSixR=mr('six');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCinqC=mc('cinq'), tHuitC=mc('huitièmes'), tNumC=mc('numérateur'), tDis=mc('Dis-le');
  const finTitre=tSur0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const GX=330, GY=330, GW=540, GH=360;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* « 5 sur 8 » : quel est le numérateur ? */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(320,70,420,420,40); c.fill();
      fractionE(c,T>=tCinqC?5:null,T>=tHuitC?8:null,530,280,120,{coul:CRAIE.blanc,coulNum:CRAIE.jaune,coulDen:'#74c0fc'});
      if(T>=tNumC){ bandeauE(c,528,600,560,110,1); ecrire(c,'numérateur ?',528,602,66*zz(T,tNumC),'#ffa94d'); }
      tab.maj(); return; }

    /* le plateau de jeu : 6 cases égales, 4 coloriées */
    c.fillStyle='#e6fcf5'; c.fillRect(0,0,1056,720);
    if(T>=tJeu0){ c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=6; c.beginPath(); c.roundRect(GX-GW/2-26,GY-GH/2-26,GW+52,GH+52,22); c.fill(); c.stroke();
      grillePartsE(c,GX,GY,GW,GH,3,2,i=>T>=tQuatre0+i*.18&&i<4?1:0,{fond:'#fff',bord:'#495057',coul:'#4dabf7',z:zz(T,tJeu0),jeu:10}); }
    if(T>=tJeu0){ pionFr6(c,GX-GW/2+40,700,1.9,'#e03131'); deFr6(c,GX+GW/2-50,630,110); }
    /* la fraction : 4 en haut, 6 en bas */
    const xf=830, yf=330, lu=T>=r&&T>=tBas?.5+.5*Math.sin((T-tBas)*6):0;
    if(T>=tQuatre0b){ c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(xf-110,yf-200,220,400,30); c.fill();
      if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45*lu})`; c.beginPath(); c.roundRect(xf-95,yf+12,190,170,22); c.fill(); }
      fractionE(c,4,T>=tSixiemes0?6:null,xf,yf,110,{coul:CRAIE.blanc,coulNum:CRAIE.jaune,coulDen:'#74c0fc'}); }
    if(T>=q&&T<r&&T>=tDenQ) rondNombreE(c,'?',xf,640,50,{z:zz(T,tDenQ),coul:'#e8590c'});
    if(T>=r&&T>=tDenR){ bandeauE(c,xf,650,380,96,1); ecrire(c,'dénominateur',xf,652,52*zz(T,tDenR),'#74c0fc'); }
    if(T>=r&&T>=tSixR){ bandeauE(c,GX,60,520,96,1); ecrire(c,`6${NB6}parts égales`,GX,62,60*zz(T,tSixR),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel est le dénominateur ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep1=[rd('Le dénominateur'),rd(`est en bas${NB6}:`),phraseE(`6${NB6}parts égales.`,[tSixR,mr('égales')])];

  poserMiniature(outils,tSixiemes0+.8,'Le<br>dénominateur ?',ardoiseMini([['4 cases sur 6','#ffd43b']]));
  return { clips,FIN,titre:'Les cases du jeu',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['6',tq('B'),tq('six')],['2',tq('C'),tq('deux')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep1,suite:[] },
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
      else if(T<com){ T>=tSixR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
