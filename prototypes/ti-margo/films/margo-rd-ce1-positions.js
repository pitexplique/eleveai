/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 01 : « Ma chambre à ranger » (micro ce1_espace_positions), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-positions-short.json.
   Maman : « Range ton ballon entre le lit et l'armoire ! ». Places A (sur le lit), B (par terre, entre le lit et l'armoire), C (à droite de l'armoire).
   Bonne réponse B. Commentaire : un chat couché sous une chaise. Ceinture blanche.
   ============================================================ */

/* La chambre : mur jaune pâle à pois, parquet */
function chambreRd1E(c,{sol=560}={}){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
  c.fillStyle='#ffec99'; for(let y=30;y<sol;y+=70) for(let x=(y/70%2)*45;x<1056;x+=90){ c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
  c.fillStyle='#c08552'; c.fillRect(0,sol,1056,720-sol); c.strokeStyle='#a0703f'; c.lineWidth=3;
  for(let x=0;x<1100;x+=120){ c.beginPath(); c.moveTo(x,sol); c.lineTo(x-40,720); c.stroke(); } c.fillStyle='#a0703f'; c.fillRect(0,sol,1056,8); }
/* Le lit, vu de face : (x, yBas) = le milieu du bas, w = la largeur */
function litRd1E(c,x,yBas,w,{lueur=0}={}){ const h=w*.5;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-16,yBas-h*1.2-16,w+32,h*1.2+24,20); c.fill(); }
  c.fillStyle='#8a5a2b'; c.fillRect(x-w/2,yBas-h*1.2,w*.07,h*1.2); c.fillRect(x+w/2-w*.07,yBas-h*.8,w*.07,h*.8); c.fillRect(x-w/2,yBas-h*.35,w,h*.14);
  c.fillStyle='#74c0fc'; c.fillRect(x-w/2+w*.05,yBas-h*.7,w*.9,h*.38); c.fillStyle='#f1f3f5'; c.fillRect(x-w/2+w*.05,yBas-h*.78,w*.9,h*.1);
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.ellipse(x-w*.3,yBas-h*.86,w*.13,h*.1,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; for(const d of [-.1,.15,.38]){ c.beginPath(); c.arc(x+d*w,yBas-h*.52,8,0,7); c.fill(); }
  return yBas-h*.78; }
/* L'armoire : (x, yBas) = le milieu du bas */
function armoireRd1E(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-16,yBas-h-16,w+32,h+24,20); c.fill(); }
  c.fillStyle='#b5651d'; c.strokeStyle='#7c4a12'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h-14,8); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x,yBas-h+10); c.lineTo(x,yBas-24); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x-16,yBas-h/2,8,0,7); c.arc(x+16,yBas-h/2,8,0,7); c.fill();
  c.fillStyle='#7c4a12'; c.fillRect(x-w/2+10,yBas-16,16,16); c.fillRect(x+w/2-26,yBas-16,16,16); }
/* Le ballon rouge et blanc */
function ballonRd1E(c,x,y,r,{lueur=0,a=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
  c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.save(); c.clip();
  c.fillStyle='#e03131'; c.fillRect(-r,-r,r*2,r*.55); c.fillRect(-r,r*.45,r*2,r*.6); c.restore();
  c.strokeStyle='#862e2e'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.stroke(); c.restore(); }
/* Une place en pointillés (un rond par terre ou sur le lit), avec sa lettre */
function placeRd1E(c,x,y,lettre,{z=1,r=58}={}){ if(z<=0) return; c.save(); c.setLineDash([12,9]); c.strokeStyle='#495057'; c.lineWidth=5;
  c.beginPath(); c.ellipse(x,y,r*1.15,r*.5,0,0,7); c.stroke(); c.restore(); rondNombreE(c,lettre,x,y-r*1.15,40,{z,coul:'#e8590c',fond:'rgba(255,255,255,.95)'}); }
/* Une chaise vue de face (dossier, assise, 4 pieds) */
function chaiseRd1E(c,x,yBas,s){ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4;
  c.beginPath(); c.roundRect(x-s*.5,yBas-s*1.7,s,s*.75,12); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.fillRect(x-s*.55,yBas-s*.92,s*1.1,s*.14);
  c.fillRect(x-s*.5,yBas-s*.8,s*.1,s*.8); c.fillRect(x+s*.4,yBas-s*.8,s*.1,s*.8); c.fillRect(x-s*.5,yBas-s*1.7,s*.1,s*.8); c.fillRect(x+s*.4,yBas-s*1.7,s*.1,s*.8); }
/* Un chat gris couché, qui dort */
function chatRd1E(c,x,yBas,s){ c.save(); c.translate(x,yBas); const k=s/200; c.scale(k,k);
  c.strokeStyle='#868e96'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(80,-14); c.quadraticCurveTo(116,-8,100,-44); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(10,-40,90,42,0,0,7); c.fill(); c.beginPath(); c.arc(-72,-46,40,0,7); c.fill();
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(-72+sg*14,-78); c.lineTo(-72+sg*34,-104); c.lineTo(-72+sg*36,-68); c.closePath(); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.arc(-72+sg*15,-50,8,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.fillStyle='#e64980'; c.beginPath(); c.arc(-72,-38,5,0,7); c.fill(); c.restore(); }
/* Des jouets par terre : un camion, des cubes */
function jouetsRd1E(c){ c.fillStyle='#fab005'; c.fillRect(470,600,90,44); c.fillStyle='#e03131'; c.fillRect(530,580,40,64);
  c.fillStyle='#343a40'; c.beginPath(); c.arc(490,650,13,0,7); c.arc(552,650,13,0,7); c.fill();
  [['#40c057',640,640],['#339af0',690,640],['#be4bdb',665,594]].forEach(([co,x,y])=>{ c.fillStyle=co; c.fillRect(x-22,y-22,44,44); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.strokeRect(x-22,y-22,44,44); }); }

FILMS['positions']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.595,'01-question':8.36,'01b-reponse':7.95,'02-commentaire':7.385,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaman0=m0('Maman'), tRange0=m0('range'), tEntre0=m0('entre'), tEt0=m0('et');
  const mq=(w,n=1)=>mot('01-question',w,n), tOuQ=mq('Où'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tEntreR=mr('Entre'), tMilieuR=mr('milieu'), tLitR=mr('lit'), tArmoireR=mr("l'armoire"), tRangeR=mr('Rangé');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tChatC=mc('chat'), tChaiseC=mc('chaise'), tDis=mc('Dis-le');
  const finTitre=tMaman0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';
  const LIT=[260,560,460], ARM=[790,560,230,420], PL={A:[260,0],B:[540,650],C:[980,650]};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le chat sous la chaise */
      chambreRd1E(c,{sol:560});
      chaiseRd1E(c,528,660,290);
      chatRd1E(c,528,656,240);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,180,70,68*zoom(T,tToiC,.4),ROSE);
      if(T>=tChaiseC) rondNombreE(c,'?',900,140,62,{z:zoom(T,tChaiseC,.5),coul:ORANGE});
      tab.maj(); return; }

    chambreRd1E(c,{sol:560});
    const enR=T>=r;
    const yLit=litRd1E(c,LIT[0],640,LIT[2],{lueur:enR&&T>=tLitR&&T<tRangeR?1:0});
    armoireRd1E(c,ARM[0],640,ARM[2],ARM[3],{lueur:enR&&T>=tArmoireR&&T<tRangeR?1:0});
    PL.A[1]=yLit+10;

    if(T>=q){ /* la question, puis la réponse */
      if(!enR||T<tB){ placeRd1E(c,...PL.A,'A',{z:zoom(T,tAQ,.5)}); placeRd1E(c,...PL.C,'C',{z:zoom(T,tCQ,.5),r:48}); }
      placeRd1E(c,...PL.B,'B',{z:zoom(T,tBQ,.5)});
      /* le ballon : en bas à gauche, puis il roule jusqu'à B */
      const u=enR?douxE(entreE(T,tB,tEntreR+.2)):0, bx=110+(PL.B[0]-110)*u;
      ballonRd1E(c,bx,PL.B[1]-46+(1-u)*20,54,{a:u*9,lueur:enR&&T>=tMilieuR&&T<tLitR?1:0});
      if(!enR&&T>=tOuQ) rondNombreE(c,'?',528,90,56,{z:zoom(T,tOuQ,.5),coul:ORANGE});
      if(enR&&T>=tEntreR) etiquetteME(c,'entre',540,340,64,{z:zoom(T,tEntreR,.45),coul:'#2b8a3e',lueur:1});
      if(enR&&T>=tLitR) flecheRD(c,470,450,380,450,{u:entreE(T,tLitR,tLitR+.3)});
      if(enR&&T>=tArmoireR) flecheRD(c,610,450,670,450,{u:entreE(T,tArmoireR,tArmoireR+.3)});
      if(enR&&T>=tRangeR) ecrire(c,`Rangé${NBSP}!`,528,90,72*zoom(T,tRangeR,.4),ROSE);
      tab.maj(); return; }

    /* l'accroche : la chambre en désordre, la bulle de maman */
    jouetsRd1E(c);
    ballonRd1E(c,380,610,54,{lueur:T>=tRange0+.3&&T<tEntre0?1:0});
    if(T>=tMaman0){ const z=Math.min(1.06,zoom(T,tMaman0,.4)); c.save(); c.translate(528,150); c.scale(z,z); c.translate(-528,-150);
      c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(170,20,716,290,40); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(780,305); c.lineTo(870,370); c.lineTo(730,308); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(734,298,54,14);
      ecrire(c,'Maman :',528,66,44,'#868e96');
      if(T>=tRange0) ecrire(c,'Range ton ballon',528,135,68,'#212529');
      if(T>=tEntre0) ecrire(c,'entre le lit',528,205,68,'#2b8a3e');
      if(T>=tEt0) ecrire(c,`et l'armoire${NBSP}!`,528,272,68,'#2b8a3e');
      c.restore(); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où dois-je poser'),qd('mon ballon ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep=[rd('Entre, c\'est au milieu :'),rd('le lit d\'un côté,'),rd('l\'armoire de l\'autre.'),rd('Rangé !')];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect x="0" y="0" width="330" height="300" rx="24" fill="#fff9db"/><rect x="0" y="210" width="330" height="90" fill="#c08552"/>`+
    `<rect x="20" y="130" width="110" height="60" fill="#74c0fc"/><rect x="14" y="90" width="12" height="150" fill="#8a5a2b"/><rect x="124" y="150" width="12" height="90" fill="#8a5a2b"/>`+
    `<rect x="220" y="60" width="90" height="180" rx="6" fill="#b5651d" stroke="#7c4a12" stroke-width="5"/>`+
    `<circle cx="176" cy="216" r="26" fill="#fff" stroke="#862e2e" stroke-width="4"/><rect x="150" y="190" width="52" height="15" fill="#e03131"/>`+
    `<text x="176" y="60" font-family="Segoe UI" font-weight="900" font-size="64" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où ranger<br>le ballon&nbsp;?',miniC);
  return { clips,FIN,titre:'Ma chambre à ranger',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tRangeR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
