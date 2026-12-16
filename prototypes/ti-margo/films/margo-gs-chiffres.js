/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 04 : « Les œufs du nid » (notion « Voir et compter jusqu'à 10 »,
   micro gs_quantite_chiffres), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-chiffres-short.json.
   Un arbre au printemps, un nid, la maman oiseau s'envole : cinq œufs bleus en vrac.
   Q : combien d'œufs ? Choix = trois grands chiffres : A orange « 2 », B vert « 5 », C bleu « 3 » → B. La voix dit la COULEUR, pas le nombre.
   Réponse : je montre chaque œuf sans le toucher ; « un, et encore un, ça fait deux… » dans UNE bulle ; le chapeau plat du 5 ; la maman revient.
   Parents : écrire 7 sur un papier, poser autant de pâtes. Compte à rebours 10 s. Ceinture blanche. Rien à lire sauf les chiffres.
   Les chiffres sont TRACÉS en traits (pas une police), mêmes formes que le paysage margo-gs-paysage-chiffres.js.
   ============================================================ */

/* ---- Les chiffres tracés (copie des fonctions du paysage : chaque film se charge seul) ---- */
const arcCH=(cx,cy,rx,ry,a0,a1,n=30)=>Array.from({length:n+1},(_,k)=>{ const a=a0+(a1-a0)*k/n; return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]; });
function traitsCH(n){ const P=Math.PI;
  switch(n){
    case 0: return [{nom:'rond',p:arcCH(0,0,.27,.5,-P/2,-P/2-2*P)}];
    case 1: return [{nom:'petit',p:[[-.19,-.28],[.06,-.5]]},{nom:'tige',p:[[.06,-.5],[.06,.5]]}];
    case 2: return [{nom:'haut',p:[...arcCH(0,-.22,.26,.27,P*1.08,P*2.25),[-.27,.5]]},{nom:'bas',p:[[-.27,.5],[.3,.5]]}];
    case 3: return [{nom:'haut',p:arcCH(0,-.25,.23,.25,-2.6,P/2)},{nom:'bas',p:arcCH(0,.25,.27,.25,-P/2,2.6)}];
    case 4: return [{nom:'coin',p:[[.13,-.5],[-.3,.17],[.33,.17]]},{nom:'tige',p:[[.13,-.5],[.13,.5]]}];
    case 5: return [{nom:'ventre',p:[[-.2,-.5],[-.22,0],...arcCH(0,.19,.27,.29,-2.5,2.55)]},{nom:'chapeau',p:[[-.2,-.5],[.28,-.5]]}];
    case 6: return [{nom:'tige',p:arcCH(.22,.2,.48,.69,-1.72,-P)},{nom:'ventre',p:arcCH(0,.22,.26,.27,P,-P,40)}];
    case 7: return [{nom:'plat',p:[[-.28,-.5],[.3,-.5]]},{nom:'descend',p:[[.3,-.5],[-.06,.5]]}];
    case 8: return [{nom:'haut',p:arcCH(0,-.27,.2,.23,P/2,P/2+2*P,36)},{nom:'bas',p:arcCH(0,.23,.26,.27,-P/2,-P/2+2*P,40)}];
    case 9: return traitsCH(6).reverse().map(t=>({nom:t.nom==='ventre'?'tete':'tige',p:t.p.map(([x,y])=>[-x,-y]).reverse()}));
  } return []; }
const lgCH=p=>{ let s=0; for(let i=1;i<p.length;i++) s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]); return s; };
/* Les traits d'un nombre de 1 à 10 (10 = un 1 et un 0 côte à côte), décalés */
function traitsNbCH(n){ if(n!==10) return traitsCH(n).map(t=>({...t,lu:t.nom}));
  return [...traitsCH(1).map(t=>({...t,lu:'un',p:t.p.map(([x,y])=>[x-.34,y])})),...traitsCH(0).map(t=>({...t,lu:'zero',p:t.p.map(([x,y])=>[x+.3,y])}))]; }
/* La part de la longueur faite après les k premiers traits */
function partCH(n,k){ const T=traitsNbCH(n), L=T.reduce((s,t)=>s+lgCH(t.p),0); return T.slice(0,k).reduce((s,t)=>s+lgCH(t.p),0)/L; }
function cheminCH(c,p,reste){ c.beginPath(); c.moveTo(...p[0]); let bout=p[0];
  for(let i=1;i<p.length&&reste>0;i++){ const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
    if(d<=reste){ c.lineTo(...p[i]); bout=p[i]; reste-=d; } else { const v=reste/d; bout=[p[i-1][0]+(p[i][0]-p[i-1][0])*v,p[i-1][1]+(p[i][1]-p[i-1][1])*v]; c.lineTo(...bout); reste=0; } }
  return bout; }
/* Dessine le nombre n (1 → 10) centré sur (x, y), de hauteur h. u (0 → 1) = la part tracée ; lueur = {nom du trait : 0 → 1} ;
   lumineux = un halo doré sous le trait (le doigt qui trace dans l'air). Renvoie le bout du trait (pour y poser le doigt). */
function chiffreCH(c,n,x,y,h,coul,{u=1,z=1,lueur={},ep=.14,lumineux=false,ombre=true,alpha=1}={}){
  if(z<=0||u<=0) return null; const k=Math.min(1.3,z), s=k*h;
  const T=traitsNbCH(n), L=T.reduce((a,t)=>a+lgCH(t.p),0);
  c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  /* les halos des parties allumées (la boucle, le trait plat…) */
  T.forEach(t=>{ const a=lueur[t.lu]||0; if(a<=0) return; c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,a)})`; c.lineWidth=ep*2.3; cheminCH(c,t.p,9); c.stroke(); });
  if(lueur.ouvert>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur.ouvert)})`; c.beginPath(); c.ellipse(-.2,0,.17,.27,0,0,7); c.fill(); }
  const passe=(fn)=>{ let reste=u*L, bout=null; for(const t of T){ if(reste<=0) break; const l=lgCH(t.p); bout=cheminCH(c,t.p,reste); fn(); reste-=l; } return bout; };
  if(lumineux){ c.strokeStyle='rgba(255,212,59,.55)'; c.lineWidth=ep*2.4; passe(()=>c.stroke()); }
  if(ombre){ c.save(); c.translate(.025,.035); c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=ep; passe(()=>c.stroke()); c.restore(); }
  c.strokeStyle=coul; c.lineWidth=ep; const bout=passe(()=>c.stroke());
  c.restore(); return bout?[x+bout[0]*s,y+bout[1]*s]:null; }
/* Le même chiffre en SVG (pour la carte des choix) */
function chiffreSvgCH(n,coul,h=90){ const W=n===10?1.35:.8, T=traitsNbCH(n);
  const lignes=T.map(t=>`<polyline points="${t.p.map(([x,y])=>`${(x+W/2).toFixed(3)},${(y+.6).toFixed(3)}`).join(' ')}" fill="none" stroke="${coul}" stroke-width=".15" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<svg width="${Math.round(h*W/1.2)}" height="${h}" viewBox="0 0 ${W} 1.2" style="vertical-align:middle">${lignes}</svg>`; }

/* ---- Le décor : l'arbre au printemps, le nid, les œufs, la maman oiseau ---- */
function arbreCH(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(70,70,46,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-200,640,1456,400);
  c.fillStyle='#7c4a1e'; c.beginPath(); c.moveTo(130,740); c.lineTo(180,160); c.lineTo(270,160); c.lineTo(290,740); c.closePath(); c.fill();
  c.strokeStyle='#7c4a1e'; c.lineCap='round'; c.lineWidth=40; c.beginPath(); c.moveTo(250,520); c.quadraticCurveTo(560,500,980,470); c.stroke();
  c.lineWidth=18; c.beginPath(); c.moveTo(800,480); c.lineTo(880,410); c.stroke(); c.lineCap='butt';
  c.fillStyle='#51cf66'; for(const [x,y,r] of [[110,150,130],[300,70,130],[520,40,120],[740,60,130],[950,120,140],[880,410,60]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#40c057'; for(const [x,y,r] of [[200,200,80],[640,130,70],[1000,230,80]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  for(const [x,y] of [[90,110],[220,60],[330,150],[470,70],[600,30],[720,120],[820,40],[930,90],[1010,190],[160,240],[870,390]]){ c.fillStyle='#fcc2d7';
    for(let p=0;p<5;p++){ const a=p*1.2566; c.beginPath(); c.arc(x+Math.cos(a)*10,y+Math.sin(a)*10,8,0,7); c.fill(); }
    c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } }
const NID={x:528,y:470,w:930,h:225}; /* 16/12 : grands dessins (maternelle), le nid remplit la scène */
function nidDosCH(c){ const {x,y,w}=NID; c.fillStyle='#5c3b1e'; c.beginPath(); c.ellipse(x,y,w/2,82,0,0,7); c.fill(); }
function nidDevantCH(c){ const {x,y,w,h}=NID; c.fillStyle='#a0703a'; c.strokeStyle='#6b4423'; c.lineWidth=4;
  c.beginPath(); c.moveTo(x-w/2-10,y-4); c.quadraticCurveTo(x,y+30,x+w/2+10,y-4); c.quadraticCurveTo(x+w/2,y+h,x,y+h); c.quadraticCurveTo(x-w/2,y+h,x-w/2-10,y-4); c.fill(); c.stroke();
  c.strokeStyle='rgba(92,59,30,.7)'; c.lineWidth=4; for(let k=0;k<9;k++){ const yy=y+24+k*20, dx=w*.48*(1-k/12);
    c.beginPath(); c.moveTo(x-dx,yy+(k%2)*6); c.quadraticCurveTo(x,yy+14-(k%2)*10,x+dx,yy+((k+1)%2)*6); c.stroke(); } }
function oeufCH(c,x,y,r,{a=0,lueur=0}={}){ c.save(); c.translate(x,y); c.rotate(a);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,0,r*1.12,r*1.32,0,0,7); c.fill(); }
  const g=c.createRadialGradient(-r*.3,-r*.4,r*.1,0,0,r*1.1); g.addColorStop(0,'#e7f5ff'); g.addColorStop(1,'#74c0fc');
  c.fillStyle=g; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,r*.78,r,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(25,113,194,.35)'; for(const [dx,dy,rr] of [[-.3,-.2,.07],[.25,.1,.06],[-.1,.35,.05],[.2,-.45,.05],[.4,-.15,.04]]){ c.beginPath(); c.arc(dx*r,dy*r,rr*r,0,7); c.fill(); }
  c.restore(); }
/* La maman oiseau : (x, y) = le corps ; dir = 1 regarde à droite, −1 à gauche ; bat (0 → 1) = les ailes */
function oiseauCH(c,x,y,s,{dir=1,bat=0}={}){ c.save(); c.translate(x,y); c.scale(s*dir,s);
  c.fillStyle='#6b4423'; c.beginPath(); c.moveTo(-60,-10); c.lineTo(-112,-34); c.lineTo(-104,6); c.closePath(); c.fill();
  c.fillStyle='#8d5a3b'; c.strokeStyle='#4a2c17'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,72,52,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(26,14,40,32,-.3,0,7); c.fill();
  c.fillStyle='#8d5a3b'; c.beginPath(); c.arc(56,-38,34,0,7); c.fill(); c.stroke();
  c.fillStyle='#ff922b'; c.beginPath(); c.arc(62,-24,18,0,Math.PI); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(66,-46,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(68,-48,2,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(86,-44); c.lineTo(110,-36); c.lineTo(86,-30); c.closePath(); c.fill();
  c.save(); c.translate(-8,-12); c.rotate(-1.1*bat); c.fillStyle='#6b4423'; c.beginPath(); c.ellipse(-14,0,48,24,-.2,0,7); c.fill(); c.stroke(); c.restore();
  c.restore(); }

FILMS['chiffres']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.365,'01-question':15.695,'01b-reponse':21.82,'02-commentaire':10.62,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tArbre0=m0('arbre'), tNid0=m0('nid'), tMaman0=m0('maman'), tEnvole0=m0("s'envole"), tOeufs0=m0('œufs');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tOeufsQ=mq("d'œufs"), tMontreQ=mq('Montre-le');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tCompte=mr('compte');
  const NB=['un','deux','trois','quatre','cinq'];
  const dits=NB.map((w,k)=>k===0?mr('un'):mr(w)), toucher=dits.map((t,k)=>k===0?t-.55:mr('encore',k));
  const tCinqB=mr('cinq',2), tCinqC=mr('cinq',3), tChapeau=mr('chapeau'), tPlat=mr('plat');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tEcrivez=mc('Écrivez'), tSeptC=mc('sept'), tPatesC=mc('pâtes'), tEcrivezB=mc('Écrivez',2), tCombienC=mc('combien');
  const finTitre=tArbre0-.3;

  /* les cinq œufs, en vrac, comptés de gauche à droite ; dessinés du fond vers le devant */
  const OEUFS=[[190,408,-.2],[359,362,.1],[528,414,-.05],[697,358,.18],[866,404,.16]], R=94;
  const ORDRE=[3,1,0,4,2];
  const tRetour=tChapeau+.25;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : un 7 écrit sur un papier, des pâtes à côté ; combien en a-t-il posé ? */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#e3b778'; c.fillRect(-200,520,1456,400);
      c.strokeStyle='#b5651d'; c.lineWidth=4; c.beginPath(); c.moveTo(-200,520); c.lineTo(1256,520); c.stroke();
      if(T>=tEcrivez){ c.save(); c.translate(290,350); c.rotate(-.05); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3;
        c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(-155,-195,320,410); c.fillStyle='#fff'; c.beginPath(); c.rect(-165,-205,320,410); c.fill(); c.stroke(); c.restore();
        if(T>=tSeptC) chiffreCH(c,7,285,345,290,'#343a40',{z:zoom(T,tSeptC,.4),ep:.11}); }
      if(T>=tPatesC){ const P=[[610,580,.3],[712,572,1.6],[812,584,.9],[908,570,2.4],[1000,582,.1],[572,668,2],[668,672,3.4],[766,664,.4],[864,674,1.2],[962,666,2.8]];
        P.forEach(([x,y,a],k)=>{ const z=zoom(T,tPatesC+k*.04,.4); if(z<=0) return;
          c.strokeStyle='#d9a400'; c.lineWidth=27; c.lineCap='round'; c.beginPath(); c.arc(x,y,25,a,a+Math.PI*1.1); c.stroke();
          c.strokeStyle='#ffd43b'; c.lineWidth=17; c.beginPath(); c.arc(x,y,25,a,a+Math.PI*1.1); c.stroke(); c.lineCap='butt'; }); }
      if(T>=tCombienC) etiquetteME(c,'?',800,270,170,{z:zoom(T,tCombienC,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    arbreCH(c); nidDosCH(c);
    const enR=T>=r, n=enR?nbDitGS(T,dits):0;
    ORDRE.forEach(i=>{ const [x,y,a]=OEUFS[i]; oeufCH(c,x,y,R,{a,lueur:enR&&T>=dits[i]?(T>=tCinqB&&T<tCinqC?1:.55):0}); });
    nidDevantCH(c);
    /* la maman : couvée, puis envolée ; elle revient à la fin de la réponse, au bord du nid */
    if(!enR){ const u=douxE(entreE(T,tEnvole0-.2,tEnvole0+1.4));
      if(u<1){ const x=500+900*u, y=350-560*u+(-100*Math.sin(Math.PI*u)); oiseauCH(c,x,y,3.1-1.2*u,{bat:u>0?.5+.5*Math.sin(T*24):0}); } }
    else if(T>=tRetour){ const u=douxE(entreE(T,tRetour,tRetour+1.2)), x=-180+650*u, y=-80+(150+80)*u+(u<1?0:Math.sin((T-tRetour)*3)*8); /* elle vole sur place au-dessus des œufs */
      oiseauCH(c,x,y,1.3,{dir:1,bat:.5+.5*Math.sin(T*(u<1?24:12))}); }
    if(enR){ /* je montre chaque œuf du doigt, sans le toucher */
      OEUFS.forEach(([x,y],i)=>{ if(T>=toucher[i]&&T<dits[i]+.35) mainToucheGS(c,x+4,y-R-22,1.35); });
      if(n) bulleNbGS(c,528,596,n,{r:88,z:zoom(T,dits[n-1],.45),lueur:T>=tCinqB?1:0});
      if(T>=tCinqC){ c.fillStyle='#fff'; c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.roundRect(800,14,210,236,30); c.fill(); c.stroke();
        chiffreCH(c,5,905,133,172,'#2f9e44',{z:zoom(T,tCinqC,.4),lueur:{chapeau:T>=tChapeau?1:0}}); } }
    tab.maj();
  }

  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d0ebff"/><rect y="230" width="330" height="70" fill="#8ce99a"/>`+
    `<path d="M0 190 Q170 175 330 165" stroke="#7c4a1e" stroke-width="22" fill="none"/><ellipse cx="165" cy="175" rx="120" ry="26" fill="#5c3b1e"/>`+
    [[95,165,-.3],[135,150,.1],[175,168,0],[212,148,.25],[240,166,.2]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="20" ry="26" transform="rotate(${(a*57).toFixed(0)} ${x} ${y})" fill="#a5d8ff" stroke="#1971c2" stroke-width="3"/>`).join('')+
    `<path d="M40 172 Q165 190 290 172 Q285 255 165 255 Q45 255 40 172Z" fill="#a0703a" stroke="#6b4423" stroke-width="4"/></svg>`;
  poserMiniature(outils,q-.3,`Combien<br>d'œufs${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les œufs du nid',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:1,tBon:tB-r,
      phrase:[phraseE('🥚 ?',[tCombienQ,tOeufsQ])],pause:[phraseE('✋',[tMontreQ])],
      choix:[[chiffreSvgCH(2,'#f76707',92),tq('A'),tq('orange')],[chiffreSvgCH(5,'#2f9e44',92),tq('B'),tq('vert')],[chiffreSvgCH(3,'#1c7ed6',92),tq('C'),tq('bleu')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseE('5 🥚',[tCinqB,tCinqB])],suite:[] },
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
      else if(T<com){ T>=tCinqB?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivezB?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
