/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 59 : « Les kilomètres de la semaine » (micro ce2_donnees_probleme), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-donnees-probleme-short.json.
   Tableau « mes courses » : lundi 3 km, mercredi 5 km, samedi 8 km.
   Combien de kilomètres en tout ? A 16, B 8, C 13 → A (3 + 5 = 8 ; 8 + 8 = 16). À toi : samedi − lundi ?
   Dessins propres à l'épisode (suffixe Dd59) : tableau, chemin de campagne, basket. Ceinture blanche.
   ============================================================ */

/* Un tableau (blanc, opaque) : lc = largeurs des colonnes, lh = hauteurs des lignes ; en-tête bleu pâle */
function tableauDd59E(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.65*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  c.restore(); return R; }
function encreDd59(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd59E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) encreDd59(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Une basket de course (x, y = la semelle, pointe vers la droite ; s ≈ 1 → 200 px) */
function basketDd59E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-100,0); c.lineTo(-100,-70); c.quadraticCurveTo(-90,-96,-56,-92); c.lineTo(-10,-70); c.quadraticCurveTo(60,-56,96,-20); c.quadraticCurveTo(108,-4,96,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-100,-40); c.quadraticCurveTo(0,-30,60,-50); c.quadraticCurveTo(80,-36,96,-18); c.quadraticCurveTo(20,-14,-100,-18); c.closePath(); c.fill();
  c.fillStyle='#ff922b'; c.fillRect(-106,-6,212,14); c.strokeStyle='#212529'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-40+k*14,-84+k*4); c.lineTo(-20+k*14,-74+k*4); c.stroke(); } c.restore(); }
/* Le chemin de campagne : collines, arbres, clôture, le chemin qui serpente */
function campagneDd59E(c,T){ const g=c.createLinearGradient(0,-200,0,300); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#b2f2bb'; c.beginPath(); c.moveTo(-200,320); c.quadraticCurveTo(200,160,600,300); c.quadraticCurveTo(900,200,1256,300); c.lineTo(1256,920); c.lineTo(-200,920); c.closePath(); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-200,400,1456,520);
  c.fillStyle='#e9c995'; c.beginPath(); c.moveTo(420,400); c.quadraticCurveTo(300,520,560,600); c.quadraticCurveTo(900,700,700,920); c.lineTo(1000,920); c.quadraticCurveTo(1200,700,760,580); c.quadraticCurveTo(480,500,520,400); c.closePath(); c.fill();
  for(const [x,y,h] of [[80,420,200],[960,410,220],[200,440,150]]){ c.fillStyle='#6b4423'; c.fillRect(x-10,y-h*.35,20,h*.35); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,y-h*.55,h*.3,0,7); c.fill(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=6; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(-180+i*70,520); c.lineTo(-180+i*70,470); c.stroke(); } c.beginPath(); c.moveTo(-200,485); c.lineTo(330,485); c.moveTo(-200,505); c.lineTo(330,505); c.stroke(); }

FILMS['donnees-probleme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.9,'01-question':12.505,'01b-reponse':7.09,'02-commentaire':6.855,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tEntraine0=m0("m'entraîne"), tCross0=m0('cross'), tVoici0=m0('Voici'), tKm0=m0('kilomètres');
  const mq=(w,k=1)=>mot('01-question',w,k), tToutQ=mq('tout');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tTroisR=mr('Trois'), tPlusR=mr('plus'), tCinqR=mr('cinq'), tHuitR=mr('huit'), tPlusR2=mr('Plus',2), tHuitR2=mr('huit',2), tSeizeR=mr('seize'), tKmR=mr('kilomètres');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tPlusC=mc('plus'), tSamediC=mc('samedi'), tLundiC=mc('lundi'), tReponds=mc('Réponds');
  const finTitre=tEntraine0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const LIG=[['lundi','3 km'],['mercredi','5 km'],['samedi','8 km']];
  /* le tableau à gauche (x 40 → 540, y 110 → 580), la zone des calculs à droite (x 590 → 1030) */
  const TB={x:20,y:110,lc:[270,250],lh:[100,120,120,120]}; /* HD : en-têtes de même taille, marges dans chaque case */
  function grand(c,T,{z=1,lL={}}={}){ return tableauDd59E(c,{...TB,z,lueurL:lL,cell:(c,ri,k,x,y)=>{
    if(ri===0){ encreDd59(c,k?'distance':'jour',x,y,48,'#1864ab'); return; }
    const [j,n]=LIG[ri-1]; encreDd59(c,k?n:j,x,y,k?74:44,'#212529'); }}); }
  const titre=(c,z=1)=>etiquetteME(c,'mes courses',280,46,54,{coul:BLEU,z});
  const panneau=c=>{ c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(598,128,440,420,24); c.fill(); c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(590,120,440,420,24); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=5; c.stroke(); };
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : samedi − lundi ? */
      campagneDd59E(c,T); voile(c);
      grand(c,T,{lL:{1:T>=tLundiC?.8:0,3:T>=tSamediC?.8:0}}); titre(c);
      panneau(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,810,190,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tPlusC) encreDd59(c,'de plus',810,300,60,ROSE);
      if(T>=tSamediC) ligneDd59E(c,T,810,420,[['samedi',tSamediC,'#212529'],['−',tLundiC,ORANGE],['lundi',tLundiC,'#212529'],['?',tLundiC+.3,'#e03131']],70,360);
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; campagneDd59E(c,T); voile(c,.3);
      const lL={}; if(!enR){ if(T>=tToutQ) { lL[1]=.6; lL[2]=.6; lL[3]=.6; } }
      else { if(T>=tTroisR) lL[1]=1; if(T>=tCinqR) lL[2]=1; if(T>=tHuitR2) lL[3]=1; }
      grand(c,T,{lL}); titre(c);
      if(!enR){ basketDd59E(c,810,420,1.3); if(T>=tToutQ) etiquetteME(c,`en tout${NBSP}?`,810,620,62,{z:zoom(T,tToutQ,.45),coul:ROSE,lueur:1}); }
      else { panneau(c);
        ligneDd59E(c,T,810,240,[['3',tTroisR,BLEU],['+',tPlusR,'#212529'],['5',tCinqR,BLEU],['=',tHuitR,'#212529'],['8',tHuitR,ORANGE]],84,400);
        ligneDd59E(c,T,810,410,[['8',tPlusR2,ORANGE],['+',tPlusR2,'#212529'],['8',tHuitR2,BLEU],['=',tSeizeR,'#212529'],['16',tSeizeR,VERT]],84,400);
        if(T>=tSeizeR) etiquetteME(c,'16 km en tout',800,640,50,{z:zoom(T,tSeizeR,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : le chemin, la basket ; puis le tableau */
    campagneDd59E(c,T);
    if(T<tVoici0) basketDd59E(c,560+30*Math.sin(T*3),600-20*Math.abs(Math.sin(T*3)),1.2);
    if(T>=tCross0&&T<tVoici0) etiquetteME(c,'un cross',528,130,64,{z:zoom(T,tCross0,.45),coul:ORANGE});
    if(T>=tVoici0){ voile(c,.35*Math.min(1,entreE(T,tVoici0,tVoici0+.3))); grand(c,T,{z:zoom(T,tVoici0,.45)}); titre(c,zoom(T,tVoici0,.45));
      basketDd59E(c,810,560,1.1); /* la basket à côté du tableau, plus dessous */
      if(T>=tKm0) etiquetteME(c,'mes kilomètres',810,330,54,{z:zoom(T,tKm0,.45),coul:VERT}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de kilomètres'),qd(`ai-je courus en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('8 + 8 = 16',[tPlusR2,tPlusR2,tHuitR2,tSeizeR,tSeizeR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#69db7c"/>`+
    `<rect x="30" y="30" width="270" height="240" rx="12" fill="#fffdf3" stroke="#343a40" stroke-width="5"/>`+
    `<line x1="185" y1="30" x2="185" y2="270" stroke="#343a40" stroke-width="4"/><line x1="30" y1="90" x2="300" y2="90" stroke="#343a40" stroke-width="4"/><line x1="30" y1="150" x2="300" y2="150" stroke="#343a40" stroke-width="4"/><line x1="30" y1="210" x2="300" y2="210" stroke="#343a40" stroke-width="4"/>`+
    `<text x="107" y="134" font-family="Segoe UI" font-weight="800" font-size="28" text-anchor="middle">lundi</text><text x="242" y="136" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">3 km</text>`+
    `<text x="107" y="194" font-family="Segoe UI" font-weight="800" font-size="28" text-anchor="middle">mercredi</text><text x="242" y="196" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">5 km</text>`+
    `<text x="107" y="254" font-family="Segoe UI" font-weight="800" font-size="28" text-anchor="middle">samedi</text><text x="242" y="256" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">8 km</text>`+
    `<text x="165" y="74" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle" fill="#c2255c">en tout ?</text></svg>`;
  poserMiniature(outils,q-.3,`Combien de km<br>en tout${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les kilomètres de la semaine',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['16',tq('A'),tq('seize')],['8',tq('B'),tq('huit')],['13',tq('C'),tq('treize')]],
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
      else if(T<com){ T>=tSeizeR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
