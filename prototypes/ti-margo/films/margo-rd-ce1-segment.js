/* ============================================================
   Série Ti Margo, repérage + droites CE1 — SHORT 09 : « La corde à linge » (micro ce1_droite_segment_reconnaitre), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-segment-short.json.
   J'aide à étendre le linge : la corde est tendue entre deux poteaux. La corde, d'un poteau à l'autre : un segment (elle s'arrête aux poteaux).
   Bonne réponse C (un segment). Commentaire : un triangle à la craie, combien de segments ? Ceinture blanche.
   ============================================================ */

/* Le jardin : ciel, soleil, haie au fond, pelouse */
function jardinRd9E(c,T){ const g=c.createLinearGradient(0,0,0,520); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,90,46,0,7); c.fill();
  c.fillStyle='#fff'; for(const [x,y,r] of [[300,80,34],[340,70,42],[385,84,30],[640,120,28],[675,110,36],[710,122,26]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; for(let x=-20;x<1100;x+=70){ c.beginPath(); c.arc(x,470,56,0,7); c.fill(); }
  c.fillStyle='#69db7c'; c.fillRect(0,500,1056,220);
  c.strokeStyle='#40c057'; c.lineWidth=3; for(let x=20;x<1056;x+=46){ c.beginPath(); c.moveTo(x,720-(x*7)%60); c.lineTo(x+6,700-(x*7)%60); c.stroke(); } }
/* Un poteau de bois planté (x = le milieu, du haut yH au sol yB), avec un crochet en haut ; lueur éclaire le haut (le bout de la corde) */
function poteauRd9E(c,x,yH,yB,{lueur=0}={}){ c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x+10,yB,34,10,0,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.roundRect(x-16,yH-20,32,yB-yH+20,6); c.fill(); c.stroke();
  c.strokeStyle='#a0703f'; c.lineWidth=3; for(let y=yH+30;y<yB-20;y+=70){ c.beginPath(); c.moveTo(x-8,y); c.lineTo(x-4,y+30); c.stroke(); }
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,yH,52,0,7); c.fill(); } }
/* Une pince à linge en bois (x, y = le haut, posé sur la corde) */
function pinceRd9E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e9a23b'; c.strokeStyle='#8a5a2b'; c.lineWidth=2.5;
  c.beginPath(); c.roundRect(-9,-14,8,44,3); c.roundRect(1,-14,8,44,3); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(-11,4,22,6); c.restore(); }
/* Le linge : une serviette, un tee-shirt, une chaussette, accrochés à la corde (y) */
function lingeRd9E(c,y,T){ const b=Math.sin(T*1.6)*4;
  c.fillStyle='#ff8787'; c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.moveTo(270,y); c.lineTo(400,y); c.lineTo(404+b,y+170); c.lineTo(266+b,y+170); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(268+b,y+140); c.lineTo(402+b,y+140); c.stroke();
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.moveTo(500,y); c.lineTo(640,y); c.lineTo(690,y+50); c.lineTo(660,y+80); c.lineTo(636,y+62);
  c.lineTo(636+b,y+190); c.lineTo(504+b,y+190); c.lineTo(504,y+62); c.lineTo(480,y+80); c.lineTo(450,y+50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.beginPath(); c.moveTo(740,y); c.lineTo(780,y); c.lineTo(782+b,y+90); c.lineTo(820+b,y+110); c.lineTo(812+b,y+135); c.lineTo(752+b,y+120); c.closePath(); c.fill(); c.stroke();
  for(const x of [280,390,510,630,746,774]) pinceRd9E(c,x,y-12,1); }
/* La corde tendue de (x1, y) à (x2, y) ; lueur éclaire toute la corde */
function cordeRd9E(c,x1,x2,y,{lw=9,lueur=0}={}){ if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.lineWidth=lw+22; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke(); }
  /* 04/12 (relecture HD) : corde PLEINE, épaisse et foncée (la blanche fine en pointillé se voyait mal) */
  /* 05/12 (2e relecture HD) : corde BLEU MARINE (plus du brun des poteaux), avec un très léger creux et un reflet de cordage */
  const creux=(x1+x2)/2, sag=7, trace=()=>{ c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo(creux,y+2*sag,x2,y); c.stroke(); };
  c.lineCap='round'; c.strokeStyle='#14213d'; c.lineWidth=lw*1.5+4; trace();
  c.strokeStyle='#2b4a80'; c.lineWidth=lw*1.5; trace();
  c.strokeStyle='rgba(165,190,235,.7)'; c.lineWidth=3; c.setLineDash([14,10]); c.beginPath(); c.moveTo(x1,y-3); c.quadraticCurveTo(creux,y-3+2*sag,x2,y-3); c.stroke(); c.setLineDash([]); }

FILMS['segment']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.525,'01-question':13.23,'01b-reponse':9.175,'02-commentaire':7.61,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJaide0=m0("J'aide"), tCorde0=m0('corde'), tPot0=m0('poteaux');
  const mq=(w,n=1)=>mot('01-question',w,n), tCordeQ=mq('corde'), tCestQ=mq("c'est");
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tArr=mr("s'arrête"), tPotR=mr('poteaux'), tSegR=mr('segment'), tDroiteR=mr('droite'), tJamais=mr('jamais');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tSegC=mc('segments'), tTriC=mc('triangle'), tDis=mc('Dis-le');
  const finTitre=tJaide0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const X1=160, X2=896, YC=230;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un triangle à la craie */
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,74,68*zoom(T,tToiC,.4),CRAIE.jaune);
      const P=[[528,170],[790,600],[266,600]], u=douxE(entreE(T,tSegC-.2,tTriC+.4));
      c.strokeStyle=CRAIE.blanc; c.lineWidth=10; c.lineCap='round'; c.lineJoin='round';
      for(let k=0;k<3;k++){ const v=Math.max(0,Math.min(1,u*3-k)); if(v<=0) continue; const a=P[k], b=P[(k+1)%3];
        c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v); c.stroke(); }
      if(T>=tTriC) rondNombreE(c,'?',880,250,62,{z:zoom(T,tTriC,.5),coul:ORANGE});
      tab.maj(); return; }

    jardinRd9E(c,T);
    if(T>=r){ /* la réponse : la corde s'arrête aux deux poteaux */
      if(T>=tDroiteR){ /* une droite, elle, ne s'arrêterait jamais : on la voit filer, en bleu pâle */
        segmentRD(c,X1,YC,X2,YC,{u:douxE(entreE(T,tDroiteR,tJamais+.3)),coul:BLEU,lw:10,droite:true,deb:66}); }
      poteauRd9E(c,X1,YC,640,{lueur:T>=tArr?1:0}); poteauRd9E(c,X2,YC,640,{lueur:T>=tArr?1:0});
      cordeRd9E(c,X1,X2,YC,{lw:12,lueur:T>=tSegR&&T<tDroiteR?1:0});
      if(T>=tSegR) etiquetteME(c,'un segment',528,420,70,{z:zoom(T,tSegR,.45),coul:ROSE,lueur:T<tDroiteR?1:0});
      if(T>=tDroiteR) etiquetteME(c,'une droite…',528,560,58,{z:zoom(T,tDroiteR,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=q){ /* la question : la corde seule, en grand */
      poteauRd9E(c,X1,YC,640); poteauRd9E(c,X2,YC,640);
      cordeRd9E(c,X1,X2,YC,{lw:12,lueur:T>=tCordeQ&&T<tCestQ+.6?1:0});
      if(T>=tCestQ) rondNombreE(c,'?',528,420,62,{z:zoom(T,tCestQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* le jardin, le linge sur la corde */
    poteauRd9E(c,X1,YC,640,{lueur:T>=tPot0?1:0}); poteauRd9E(c,X2,YC,640,{lueur:T>=tPot0?1:0});
    cordeRd9E(c,X1,X2,YC,{lueur:T>=tCorde0&&T<tPot0?1:0});
    lingeRd9E(c,YC,T);
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(600,560); c.lineTo(860,560); c.lineTo(830,650); c.lineTo(630,650); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e7f5ff'; c.beginPath(); c.ellipse(730,556,120,22,0,0,7); c.fill(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(700,548,60,16,.2,0,7); c.fill();
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("La corde, d'un poteau"),qd(`à l'autre, c'est…`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd("La corde s'arrête"),rd(`aux deux poteaux${NBSP}:`),rd("c'est un segment."),rd('Une droite, elle,'),rd(`ne s'arrêterait jamais${NBSP}!`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="0" y="0" width="330" height="250" rx="22" fill="#a5d8ff"/><rect x="0" y="180" width="330" height="70" fill="#69db7c"/>`+
    `<rect x="30" y="50" width="22" height="160" rx="4" fill="#8a5a2b"/><rect x="278" y="50" width="22" height="160" rx="4" fill="#8a5a2b"/>`+
    `<line x1="41" y1="62" x2="289" y2="62" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="41" cy="62" r="20" fill="#ffd43b" opacity=".6"/><circle cx="289" cy="62" r="20" fill="#ffd43b" opacity=".6"/>`+
    `<text x="165" y="150" font-family="Segoe UI" font-weight="900" font-size="64" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Segment<br>ou droite&nbsp;?',miniC);
  return { clips,FIN,titre:'La corde à linge',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un point',tq('A'),tq('point')],['une droite',tq('B'),tq('droite')],['un segment',tq('C'),tq('segment')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tSegR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
