/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 71 : « Le terrain de beach-volley » (micro ce2_figure_construire), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-construire-short.json.
   Je trace un terrain de beach-volley en rectangle dans le sable ; la corde donne la longueur des côtés.
   Des angles droits aux coins ? A la corde seule, B un cerceau, C une grande équerre → C (la corde seule laisse les coins pencher).
   À toi : quels instruments pour tracer un rectangle sur ton cahier ? Dessins propres à l'épisode (suffixe Gp71). Ceinture blanche.
   ============================================================ */

/* La plage : ciel, mer, sable */
function plageGp71E(c){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe066'; c.beginPath(); c.arc(930,70,46,0,7); c.fill();
  c.fillStyle='#339af0'; c.fillRect(-200,130,1456,70); c.fillStyle='#74c0fc'; for(let k=0;k<8;k++){ c.beginPath(); c.ellipse(60+k*140,150,40,6,0,0,7); c.fill(); }
  c.fillStyle='#f3d9a4'; c.fillRect(-200,200,1456,720); c.fillStyle='rgba(201,160,90,.35)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc((k*197)%1100,230+(k*131)%480,4,0,7); c.fill(); } }
/* La corde bleue tendue de A à B (u = tracé) */
function cordeGp71E(c,A,B,u=1){ if(u<=0) return; const x=A[0]+(B[0]-A[0])*Math.min(1,u), y=A[1]+(B[1]-A[1])*Math.min(1,u);
  c.strokeStyle='#1864ab'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(...A); c.lineTo(x,y); c.stroke();
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; c.setLineDash([10,10]); c.beginPath(); c.moveTo(...A); c.lineTo(x,y); c.stroke(); c.setLineDash([]); }
/* Un piquet planté dans le sable */
function piquetGp71E(c,x,y){ c.fillStyle='#8a5a2b'; c.fillRect(x-7,y-46,14,50); c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y-46,11,0,7); c.fill(); }
/* Un rouleau de corde */
function rouleauGp71E(c,x,y,r){ c.strokeStyle='#1864ab'; c.lineWidth=12; for(let k=0;k<4;k++){ c.beginPath(); c.ellipse(x,y,r-k*12,(r-k*12)*.55,0,0,7); c.stroke(); }
  c.beginPath(); c.moveTo(x+r,y); c.quadraticCurveTo(x+r+40,y+30,x+r+70,y+10); c.stroke(); }
/* Un cerceau */
function cerceauGp71E(c,x,y,r){ c.strokeStyle='#e64980'; c.lineWidth=16; c.beginPath(); c.ellipse(x,y,r,r*.9,0,0,7); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=16; c.setLineDash([30,30]); c.beginPath(); c.ellipse(x,y,r,r*.9,0,0,7); c.stroke(); c.setLineDash([]); }
/* Un ballon de volley */
function volleyGp71E(c,x,y,r){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=6; c.beginPath(); c.arc(x-r*.9,y,r,-.9,.9); c.stroke(); c.strokeStyle='#1c7ed6'; c.beginPath(); c.arc(x+r*.9,y,r,Math.PI-.9,Math.PI+.9); c.stroke(); }
/* Une page de cahier à carreaux */
function cahierGp71E(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+10,y+12,w,h); c.fillStyle='#fff'; c.fillRect(x,y,w,h);
  c.strokeStyle='#d0ebff'; c.lineWidth=2; for(let i=x+30;i<x+w;i+=30){ c.beginPath(); c.moveTo(i,y); c.lineTo(i,y+h); c.stroke(); } for(let j=y+30;j<y+h;j+=30){ c.beginPath(); c.moveTo(x,j); c.lineTo(x+w,j); c.stroke(); }
  c.strokeStyle='#ff8787'; c.lineWidth=4; c.beginPath(); c.moveTo(x+70,y); c.lineTo(x+70,y+h); c.stroke(); }

FILMS['construire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.795,'01-question':13.79,'01b-reponse':9.19,'02-commentaire':7.57,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTrace0=m0('trace'), tRect0=m0('rectangle'), tSable0=m0('sable'), tCorde0=m0('corde'), tLongueur0=m0('longueur');
  const mq=(w,k=1)=>mot('01-question',w,k), tDroitsQ=mq('droits'), tCoinsQ=mq('coins');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tEquerreR=mr("L'équerre"), tDroitsR=mr('droits'), tCordeR=mr('corde'), tSeuleR=mr('seule'), tPencherR=mr('pencher');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tInstrC=mc('instruments'), tCahierC=mc('cahier'), tReponds=mc('Réponds');
  const finTitre=tTrace0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  /* le terrain : rectangle de piquets (110, 260) → (950, 640) */
  const T0=[110,280], T1=[950,280], T2=[950,630], T3=[110,630];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un cahier, un rectangle à tracer, quels instruments ? */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); cahierGp71E(c,160,110,740,520);
      c.strokeStyle='#adb5bd'; c.lineWidth=6; c.setLineDash([18,14]); c.strokeRect(310,230,480,270); c.setLineDash([]);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,60,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tInstrC) etiquetteME(c,`quels instruments${NBSP}?`,550,561,45,{z:zoom(T,tInstrC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    plageGp71E(c);
    if(T>=q){ /* un coin du terrain, en grand ; trois objets ; puis l'équerre dans le coin */
      const enR=T>=r, S=[160,330];
      cordeGp71E(c,S,[1000,330]); cordeGp71E(c,S,[160,700]); piquetGp71E(c,...S);
      if(!enR){ if(T>=tCoinsQ){ c.fillStyle=`rgba(255,212,59,${.4+.3*Math.sin(T*5)})`; c.beginPath(); c.arc(...S,90,0,Math.PI/2); c.lineTo(...S); c.fill(); }
        rouleauGp71E(c,350,500,80); cerceauGp71E(c,650,500,90); equerreFA(c,800,590,{a:0,sens:1,L1:200,L2:160});
        [['A',350,640],['B',650,640],['C',900,640]].forEach(([s,x,y])=>etiquetteME(c,s,x,y,48,{coul:BLEU}));
        if(T>=tDroitsQ) etiquetteME(c,`des angles droits${NBSP}?`,560,250,52,{z:zoom(T,tDroitsQ,.45),coul:ROSE}); }
      else if(T<tSeuleR){ equerreFA(c,S[0],S[1],{a:0,sens:-1,L1:360,L2:260,z:zoom(T,tEquerreR-.2,.4),lueurCoin:1});
        if(T>=tDroitsR) codeFA(c,S,[1000,330],[160,700],{t:56,lw:8,lueur:1});
        if(T>=tDroitsR) etiquetteME(c,'angle droit',620,450,58,{z:zoom(T,tDroitsR,.45),coul:VERT,lueur:1}); }
      else { /* la corde seule : le côté penche (trait rouge en pointillés), l'équerre est rangée */
        c.strokeStyle='#c92a2a'; c.lineWidth=10; c.setLineDash([20,14]); c.beginPath(); c.moveTo(...S); c.lineTo(340,690); c.stroke(); c.setLineDash([]);
        etiquetteME(c,`✗ la corde seule${NBSP}:`,680,470,50,{z:zoom(T,tSeuleR,.45),coul:ROUGE});
        if(T>=tPencherR) etiquetteME(c,'les coins penchent',680,570,50,{z:zoom(T,tPencherR,.45),coul:ROUGE}); }
      tab.maj(); return; }

    /* l'accroche : je tends la corde de piquet en piquet ; un terrain en rectangle */
    const u=T>=tRect0?entreE(T,tRect0,tSable0+1.4):0;
    [[T0,T1],[T1,T2],[T2,T3],[T3,T0]].forEach(([a,b],i)=>cordeGp71E(c,a,b,Math.min(1,Math.max(0,u*4-i))));
    [T0,T1,T2,T3].forEach(p=>piquetGp71E(c,...p)); volleyGp71E(c,800,216,40); /* HD : ballon au-dessus de la corde du haut */
    if(T>=tRect0) etiquetteME(c,'un rectangle dans le sable',528,455,54,{z:zoom(T,tRect0,.45),coul:ORANGE});
    if(T>=tCorde0) etiquetteME(c,'la corde : la longueur'.replace(' :',NBSP+':'),528,560,52,{z:zoom(T,tCorde0,.45),coul:BLEU});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Pour avoir des angles'),qd("droits aux coins, j'utilise :".replace(' :',NBSP+':'))];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE("L'équerre donne les angles droits",[tEquerreR,mr('donne'),mr('les'),mr('angles'),tDroitsR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#f3d9a4"/>`+
    `<rect x="45" y="60" width="240" height="160" fill="none" stroke="#1864ab" stroke-width="10"/><polyline points="45,100 85,100 85,60" fill="none" stroke="#e03131" stroke-width="7"/>`+
    `<text x="165" y="170" font-family="Segoe UI" font-weight="800" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Des coins<br>bien droits${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le terrain de beach-volley',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['la corde seule',tq('A'),tq('seule')],['un cerceau',tq('B'),tq('cerceau')],['une grande équerre',tq('C'),tq('équerre')]],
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
      else if(T<com){ T>=tDroitsR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
