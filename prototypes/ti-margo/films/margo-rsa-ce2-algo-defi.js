/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 86 : « Le tour du terrain » (micro ce2_algo_defi), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-algo-defi-short.json.
   Un terrain de sport quadrillé ; l'entraîneur tient le panneau du programme :
   « répéter 2 fois : courir 5 cases, tourner à gauche, courir 3 cases, tourner à gauche ».
   Q : combien de cases en tout ? A 8, B 16, C 10 → B (5 + 3 = 8 ; 2 × 8 = 16 ; ✗ 8 un seul passage ; ✗ 10 = 5 × 2, les 3 cases oubliées).
   À toi : le tour d'un carré de 6 cases de côté, avec une répétition. Suffixe Tt86. Ceinture blanche.
   ============================================================ */

/* Le stade : ciel, tribune, pelouse */
function stadeTt86E(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#a5d8ff'); g.addColorStop(.3,'#d0ebff'); g.addColorStop(.31,'#2f9e44'); g.addColorStop(1,'#2b8a3e');
  c.fillStyle=g; c.fillRect(-200,-200,1456,1120); c.fillStyle='#868e96'; c.fillRect(-200,150,1456,70);
  for(let k=0;k<30;k++){ c.fillStyle=['#fa5252','#fab005','#4c6ef5','#f8f9fa'][k%4]; c.beginPath(); c.arc(-20+k*38,176+(k%2)*18,9,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.06)'; for(let x=-40;x<1100;x+=120) c.fillRect(x,221,60,500); }
/* Le terrain quadrillé : G = {x, y, s, cols, rows} (coin haut gauche) ; lignes blanches */
function terrainTt86E(c,G){ const {x,y,s,cols,rows}=G; c.fillStyle='#40c057'; c.fillRect(x,y,cols*s,rows*s);
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; for(let i=1;i<cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); }
  for(let j=1;j<rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=7; c.strokeRect(x,y,cols*s,rows*s); }
/* L'entraîneur, de face, avec un sifflet : (x, y) = pieds ; k = taille */
function entraineurTt86E(c,x,y,k,panneau=false){ c.save(); c.translate(x,y); c.scale(k,k); const PEAU='#8d5524';
  c.strokeStyle='#212529'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(-12,-60); c.lineTo(-14,-4); c.moveTo(12,-60); c.lineTo(14,-4); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-30,-140,60,84,14); c.fill(); c.fillStyle='#fff'; c.fillRect(-30,-112,60,8);
  c.strokeStyle='#1c7ed6'; c.lineWidth=12; c.beginPath(); c.moveTo(-28,-130); c.lineTo(-46,-84); c.moveTo(28,-130); c.lineTo(46,-84); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-162,22,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(0,-170,22,Math.PI,0); c.fill(); c.fillRect(-4,-188,32,8);
  c.beginPath(); c.arc(-7,-160,3,0,7); c.arc(7,-160,3,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.arc(0,-153,7,.2,Math.PI-.2); c.stroke();
  if(panneau){ /* le panneau du programme, tenu à bout de bras */
    c.strokeStyle='#1c7ed6'; c.lineWidth=12; c.beginPath(); c.moveTo(28,-130); c.lineTo(52,-104); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(48,-150,92,96,8); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.fillRect(56,-142,76,16); c.fillRect(56,-126,8,62);
    c.fillStyle='#4c6ef5'; for(let k=0;k<4;k++) c.fillRect(68,-120+k*14,62,10);
    c.fillStyle=PEAU; c.beginPath(); c.arc(52,-102,7,0,7); c.fill(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(-12,-140); c.lineTo(0,-118); c.lineTo(12,-140); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(0,-116,6,0,7); c.fill();
  c.restore(); }

FILMS['algo-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.33,'01-question':19.33,'01b-reponse':17.02,'02-commentaire':8.935,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tEntr0=m0('entraîneur'), tProg0=m0('programme'), tTour0=m0('tour');
  const mq=(w,k=1)=>mot('01-question',w,k), tRepQ=mq('répéter'), tCinqQ=mq('cinq'), tTourneQ=mq('tourner'), tTroisQ=mq('trois'), tTourne2Q=mq('tourner',2), tCombienQ=mq('combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tPassage=mr('passage'), tCinq=mr('cinq'), tPlus=mr('plus'), tTrois=mr('trois'), tHuit=mr('huit'),
    tRepete=mr('répété'), tDeux2=mr('deux',2), tFois2=mr('fois',2), tHuit2=mr('huit',2), tSeize=mr('seize'),
    tHuit3=mr('huit',3), tSeul=mr('seul'), tDix=mr('dix'), tCinq2=mr('cinq',2), tFois3=mr('fois',3), tDeux3=mr('deux',3), tOublie=mr('oubliant'), tTrois2=mr('trois',2);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tRepC=mc('répétition'), tCarreC=mc('carré'), tSixC=mc('six'), tReponds=mc('Réponds');
  const finTitre=tEntr0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a', VERTC='#2f9e44';
  const G={x:590,y:262,s:76,cols:5,rows:3};
  const pt=(i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];
  /* le chemin d'un passage : 5 → , tourner à gauche, 3 ↑ , tourner à gauche ; le 2e passage : 5 ← , 3 ↓ */
  const COINS=[[0,0],[5,0],[5,3],[0,3],[0,0]];
  const course=d=>{ d=Math.max(0,Math.min(16,d)); let k=0, L=[5,3,5,3]; while(k<3&&d>L[k]){ d-=L[k]; k++; } const [a,b]=COINS[k], [m,n]=COINS[k+1], u=Math.min(1,d/L[k]); return {i:a+(m-a)*u,j:b+(n-b)*u,k}; };
  const DIRS=['d','h','g','b'];
  const prog=(c,{ec=[0,0,0,0],tour=0,z=1}={})=>blocRepeterRSA(c,16,250,470,2,[
    {txt:'courir 5 cases',dir:'d',enCours:ec[0],taille:28},{txt:'tourner à gauche',enCours:ec[1],taille:28},
    {txt:'courir 3 cases',dir:'h',enCours:ec[2],taille:28},{txt:'tourner à gauche',enCours:ec[3],taille:28}],{hTete:56,hb:48,tour,z,taille:30});
  const traceCourse=(c,d,coul)=>{ if(d<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=11; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...pt(0,0));
    let reste=d; const L=[5,3,5,3]; for(let k=0;k<4&&reste>0;k++){ const u=Math.min(1,reste/L[k]); const [a,b]=COINS[k], [m,n]=COINS[k+1]; c.lineTo(...pt(a+(m-a)*u,b+(n-b)*u)); reste-=L[k]; } c.stroke(); c.restore(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    stadeTt86E(c);
    if(T>=com){ /* à toi : le carré de 6 cases de côté */
      const H={x:348,y:240,s:60,cols:6,rows:6}; terrainTt86E(c,H);
      pionRSA(c,H.x,240+6*H.s,{r:24,dir:'d',coul:VERTC});
      if(T>=tReponds) etiquetteME(c,'?',H.x+3*H.s,240+3*H.s,90,{z:zoom(T,tReponds,.45),coul:ROSE});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tSixC) etiquetteME(c,'6 cases',H.x+3*H.s,240+6*H.s+50,44,{z:zoom(T,tSixC,.45),coul:BLEU});
      if(T>=tSixC) etiquetteME(c,'6 cases',H.x+6*H.s+110,240+3*H.s,44,{z:zoom(T,tSixC,.45),coul:BLEU});
      if(T>=tRepC) etiquetteME(c,`répéter … fois${NBSP}: …`,528,176,46,{z:zoom(T,tRepC,.45),coul:ROSE,lueur:T>=tReponds?1:0});
      tab.maj(); return; }

    terrainTt86E(c,G);
    if(T<q){ /* l'accroche : l'entraîneur, son panneau, le coin de départ */
      entraineurTt86E(c,150,640,1.6,true);
      const [x0,y0]=pt(0,0); pionRSA(c,x0,y0,{r:26,dir:'d',coul:VERTC});
      if(T>=tProg0) etiquetteME(c,'un programme',300,140,52,{z:zoom(T,tProg0,.45),coul:ORANGE});
      if(T>=tTour0) etiquetteME(c,'le tour du terrain',810,140,48,{z:zoom(T,tTour0,.45),coul:BLEU});
      tab.maj(); return; }

    const enR=T>=r;
    /* la distance courue : passage 1 entre cinq et huit, passage 2 entre « répété » et seize */
    let d=0;
    if(enR){ d=8*douxE(entreE(T,tCinq,tHuit))+8*douxE(entreE(T,tRepete,tSeize)); }
    const tour=enR?(T>=tRepete?2:(T>=tCinq?1:0)):0;
    traceCourse(c,Math.min(d,8),'rgba(255,212,59,.9)'); if(d>8){
      /* le 2e passage, en orange, par-dessus */ c.save(); c.strokeStyle='#ff922b'; c.lineWidth=11; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...pt(5,3));
      const u1=Math.min(1,(d-8)/5); c.lineTo(...pt(5-5*u1,3)); if(d>13) c.lineTo(...pt(0,3-3*Math.min(1,(d-13)/3))); c.stroke(); c.restore(); }
    const p=course(d); const [px,py]=pt(p.i,p.j); pionRSA(c,px,py,{r:26,dir:d>0&&d<16?DIRS[p.k]:'d',coul:VERTC});
    /* les côtés, en questions : 5 et 3 */
    if(!enR){
      if(T>=tCinqQ) ecrire(c,'5',G.x+2.5*G.s,G.y+G.rows*G.s+40,46,'#fff');
      if(T>=tTroisQ) ecrire(c,'3',G.x+G.cols*G.s+34,G.y+1.5*G.s,46,'#fff');
      const ec=[T>=tCinqQ&&T<tTourneQ?1:0,T>=tTourneQ&&T<tTroisQ?1:0,T>=tTroisQ&&T<tTourne2Q?1:0,T>=tTourne2Q&&T<tCombienQ?1:0];
      prog(c,{ec,z:1});
      if(T>=tCombienQ) etiquetteME(c,`combien de cases${NBSP}?`,528,140,54,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    ecrire(c,'5',G.x+2.5*G.s,G.y+G.rows*G.s+40,46,'#fff'); ecrire(c,'3',G.x+G.cols*G.s+34,G.y+1.5*G.s,46,'#fff');
    const seg=dd=>{ const x=dd%8; return [x>0&&x<5?1:0,0,x>=5&&x<8?1:0,0]; };
    prog(c,{ec:(d>0&&d<16)?seg(d):[0,0,0,0],tour:0,z:1});
    if(tour>0) etiquetteME(c,`tour ${tour}`,250,645,40,{fond:'#fff',coul:tour===2?'#e8590c':'#e67700'});
    if(T<tHuit3){
      if(T>=tCinq&&T<tRepete){ const s=T>=tHuit?'5 + 3 = 8':(T>=tTrois?'5 + 3':(T>=tPlus?'5 +':'5')); etiquetteME(c,s,528,140,60,{fond:'#fff',coul:VERT}); }
      if(T>=tRepete){ const s=T>=tSeize?'2 × 8 = 16':(T>=tHuit2?'2 × 8':(T>=tFois2?'2 ×':(T>=tDeux2?'2':'5 + 3 = 8'))); etiquetteME(c,s,528,140,60,{fond:'#fff',coul:VERT,lueur:T>=tSeize?1:0}); }
    } else {
      etiquetteME(c,`✗ 8${NBSP}: un seul passage`,528,100,42,{z:zoom(T,tHuit3,.45),coul:ROUGE});
      if(T>=tDix){ const s=T>=tDeux3?'✗ 10 = 5 × 2':(T>=tFois3?'✗ 10 = 5 ×':(T>=tCinq2?'✗ 10 = 5':'✗ 10')); etiquetteME(c,s,528,180,42,{z:zoom(T,tDix,.45),coul:ROUGE}); }
      if(T>=tTrois2) etiquetteME(c,'les 3 cases oubliées',810,650,40,{z:zoom(T,tTrois2,.45),coul:ROUGE}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Combien'); const phraseQ=[qd('Combien de cases'),qd(`je cours en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('2 × 8 = 16',[tDeux2,tFois2,tHuit2,tSeize,tSeize])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#2f9e44"/>`+
    `<rect x="60" y="130" width="200" height="120" fill="#40c057"/><line x1="100" y1="130" x2="100" y2="250" stroke="#fff" stroke-opacity=".55" stroke-width="3"/><line x1="140" y1="130" x2="140" y2="250" stroke="#fff" stroke-opacity=".55" stroke-width="3"/><line x1="180" y1="130" x2="180" y2="250" stroke="#fff" stroke-opacity=".55" stroke-width="3"/><line x1="220" y1="130" x2="220" y2="250" stroke="#fff" stroke-opacity=".55" stroke-width="3"/><line x1="60" y1="170" x2="260" y2="170" stroke="#fff" stroke-opacity=".55" stroke-width="3"/><line x1="60" y1="210" x2="260" y2="210" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>`+
    `<path d="M60 250 H260 V130" fill="none" stroke="#ffd43b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`+
    `<path d="M260 130 H60 V250" fill="none" stroke="#ff922b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`+
    `<circle cx="60" cy="250" r="17" fill="#2f9e44" stroke="#fff" stroke-width="5"/>`+
    `<text x="160" y="288" font-family="Segoe UI" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">5</text>`+
    `<text x="290" y="202" font-family="Segoe UI" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">3</text>`+
    `<rect x="70" y="28" width="190" height="78" rx="16" fill="#fff9db" stroke="#868e96" stroke-width="4"/>`+
    `<text x="165" y="88" font-family="Segoe UI" font-weight="900" font-size="54" text-anchor="middle" fill="#2b8a3e">2 × ?</text></svg>`;
  poserMiniature(outils,q-.3,`Combien<br>de cases${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le tour du terrain',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['8',tq('A'),tq('huit')],['16',tq('B'),tq('seize')],['10',tq('C'),tq('dix')]],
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
      else if(T<com){ T>=tSeize?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
