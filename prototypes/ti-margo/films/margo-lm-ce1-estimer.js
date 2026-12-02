/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 07 : « Le bus de l'école » (micro ce1_longueur_estimer), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-estimer-short.json.
   Le bus scolaire jaune arrive devant l'école ; à peu près combien mesure-t-il ?
   Bonne réponse A (12 m) : douze grands pas le long du bus ; « 12 km » barré : impossible. Commentaire : une cuillère.
   ⚠ « À peu près » se normalise en « a » : le choix A est le 2e « A » du clip. Ceinture blanche.
   ============================================================ */

/* L'école : un bâtiment crème, un toit rouge, des fenêtres et une horloge ; (x, yBas) = le milieu du bas */
function ecoleLm7E(c,x,yBas,w){ const h=w*.62, x0=x-w/2, y0=yBas-h;
  c.fillStyle='#fff3bf'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.fillRect(x0,y0,w,h); c.strokeRect(x0,y0,w,h);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x0-24,y0); c.lineTo(x,y0-w*.3); c.lineTo(x0+w+24,y0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; c.beginPath(); c.arc(x,y0-w*.12,w*.07,0,7); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y0-w*.12); c.lineTo(x,y0-w*.17); c.moveTo(x,y0-w*.12); c.lineTo(x+w*.04,y0-w*.12); c.stroke();
  c.fillStyle='#a5d8ff'; c.strokeStyle='#8a5a2b'; c.lineWidth=4;
  for(const k of [.12,.36,.64,.88]){ c.fillRect(x0+w*k-w*.08,y0+h*.14,w*.16,h*.26); c.strokeRect(x0+w*k-w*.08,y0+h*.14,w*.16,h*.26); }
  c.fillStyle='#1c7ed6'; c.fillRect(x-w*.09,yBas-h*.42,w*.18,h*.42); c.strokeRect(x-w*.09,yBas-h*.42,w*.18,h*.42); }
/* Une empreinte de pas (un grand pas le long du bus) */
function pasLm7E(c,x,y,s=1,coul='#495057'){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul;
  c.beginPath(); c.ellipse(0,0,13,22,0,0,7); c.fill(); for(let i=0;i<4;i++){ c.beginPath(); c.arc(-9+i*6,-28+Math.abs(i-1.5)*2,4.5,0,7); c.fill(); } c.restore(); }
/* Une grande cuillère couchée : (x, y) = le milieu, L = la longueur */
function cuillereLm7E(c,x,y,L,z=1){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k); c.rotate(-.12);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5;
  c.beginPath(); c.roundRect(-L/2,-20,L*.7,40,20); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(L/2-L*.17,0,L*.19,L*.14,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(L/2-L*.2,-L*.03,L*.07,L*.035,-.3,0,7); c.fill(); c.restore(); }

FILMS['estimer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.085,'01-question':13.59,'01b-reponse':8.49,'02-commentaire':7.39,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBus0=m0('bus'), tEcole0=m0('l\'école'), tLong0=m0('long');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDouzeR=mr('Douze'), tPasR=mr('pas'), tDouzeR2=mr('douze',2), tMetresR=mr('mètres'), tDouzeR3=mr('Douze',3), tKmR=mr('kilomètres'), tImpR=mr('Impossible');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCombienC=mc('combien'), tCuillereC=mc('cuillère'), tDis=mc('Dis-le');
  const finTitre=tBus0-.3;

  const BX=560, BY=520, BW=780; /* le bus : milieu, bas des roues, longueur */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la cuillère */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,70,72*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tCuillereC-.2) cuillereLm7E(c,528,330,720,zoom(T,tCuillereC-.2,.45));
      if(T>=tCombienC) rondNombreE(c,'?',528,575,80,{z:zoom(T,tCombienC,.5),coul:'#e67700'});
      tab.maj(); return; }

    /* le ciel, l'école, le trottoir, la route */
    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
    c.fillStyle='#ced4da'; c.fillRect(0,560,1056,40); c.fillStyle='#495057'; c.fillRect(0,600,1056,120);
    if(T<r) { c.fillStyle='#f8f9fa'; for(let i=0;i<6;i++) c.fillRect(40+i*190,656,110,10); }
    const enQ=T>=q;
    if(!enQ) ecoleLm7E(c,215,560,330);
    /* le bus arrive de la droite pendant l'accroche, puis reste en grand */
    const arr=enQ?1:douxE(entreE(T,acc+.2,tEcole0+.6)), bx=enQ?BX:740+(1-arr)*620, bw=enQ?BW:520;
    busE(c,bx,enQ?BY:590,bw);
    if(!enQ&&T>=tLong0){ /* « Il est long ! » : une flèche le long du bus */
      const u=entreE(T,tLong0,tLong0+.5), x0=bx-bw/2, y=330; c.strokeStyle='#e67700'; c.lineWidth=8; c.lineCap='round';
      c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+bw*u,y); c.stroke(); c.lineCap='butt'; }
    if(enQ){ const x0=BX-BW/2, x1=BX+BW/2, yF=160;
      /* la flèche de la longueur, d'un bout à l'autre du bus */
      c.strokeStyle='#e67700'; c.lineWidth=8; c.beginPath(); c.moveTo(x0,yF); c.lineTo(x1,yF); c.stroke();
      c.fillStyle='#e67700'; for(const [xx,sg] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(xx,yF); c.lineTo(xx+sg*30,yF-18); c.lineTo(xx+sg*30,yF+18); c.closePath(); c.fill(); }
      repereME(c,x0,yF,BY-330,1,'#e67700'); repereME(c,x1,yF,BY-330,1,'#e67700');
      const enR=T>=r;
      if(!enR){ if(T>=tCombienQ) rondNombreE(c,'?',BX,yF-72,60,{z:zoom(T,tCombienQ,.5),coul:'#e67700'}); }
      else {
        /* douze grands pas le long du bus, posés un à un */
        for(let i=0;i<12;i++){ const t=tDouzeR+i*.09; if(T>=t) pasLm7E(c,x0+(i+.5)*BW/12,668+(i%2?12:-12),1.6*Math.min(1.1,zoom(T,t,.4)),'#ffd43b'); }
        if(T>=tDouzeR&&T<tDouzeR2) ecrire(c,`12 grands pas`,BX,yF-70,60*zoom(T,tDouzeR,.4),'#e67700');
        if(T>=tDouzeR2) etiquetteME(c,`à peu près 12${NBSP}m`,330,yF-94,60,{z:zoom(T,tDouzeR2,.45),lueur:T>=tMetresR&&T<tDouzeR3?1:0,coul:'#e67700'});
        if(T>=tDouzeR3){ /* 12 km ? impossible */
          const hw=etiquetteME(c,`12${NBSP}km${NBSP}?`,820,yF-94,60,{z:zoom(T,tDouzeR3,.45),coul:'#c92a2a'});
          /* 2e relecture : « 12 km ? » barré d'un trait (comme la paysage), le texte reste lisible */
          if(T>=tImpR){ const u=entreE(T,tImpR,tImpR+.5); c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(820-hw+14,yF-94); c.lineTo(820-hw+14+(2*hw-28)*u,yF-94); c.stroke(); c.lineCap='butt'; } } }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('À peu près combien'),qd('mesure le bus\u00a0?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd('et choisis\u00a0!')];
  const rd=dit('01b-reponse'); rd('Réponse A\u00a0!');
  const rep1=rd('Douze grands pas\u00a0:'), rep2=rd('à peu près'), rep3=rd('douze mètres.'), rep4=rd('Douze kilomètres\u00a0?'), rep5=rd('Impossible\u00a0!');

  const miniBus=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#d0ebff" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="30" y="80" width="270" height="110" rx="22" fill="#fcc419" stroke="#5c3d0a" stroke-width="5"/>`+
    [0,1,2,3].map(i=>`<rect x="${88+i*52}" y="108" width="40" height="34" rx="6" fill="#a5d8ff" stroke="#5c3d0a" stroke-width="3"/>`).join('')+
    `<rect x="40" y="108" width="34" height="44" rx="6" fill="#a5d8ff" stroke="#5c3d0a" stroke-width="3"/>`+
    `<circle cx="85" cy="192" r="20" fill="#343a40"/><circle cx="245" cy="192" r="20" fill="#343a40"/>`+
    `<line x1="30" y1="50" x2="300" y2="50" stroke="#e67700" stroke-width="7"/><text x="165" y="40" font-size="34" font-weight="800" text-anchor="middle" fill="#e67700" font-family="Segoe UI">?</text></svg>`;
  poserMiniature(outils,q-.3,'À peu près<br>combien ?',miniBus);
  return { clips,FIN,titre:'Le bus de l\'école',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`12${NBSP}m`,tq('A',2),tq('douze')],[`12${NBSP}cm`,tq('B'),tq('douze',2)],[`12${NBSP}km`,tq('C'),tq('douze',3)]],
      tete:[[r+.1,'Réponse '],[tA,'A\u00a0!']],reponse:[rep1,rep2,rep3,rep4,rep5],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 3e relecture : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tImpR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
