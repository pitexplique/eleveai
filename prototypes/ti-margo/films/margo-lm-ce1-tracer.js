/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 08 : « Le mât du drapeau » (micro ce1_longueur_tracer), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-tracer-short.json.
   Je dessine un drapeau ; pour le mât, un trait de 10 cm : premier point sur le 0, où mettre le deuxième ?
   Bonne réponse C (sur le 10). La règle est DEBOUT (le mât monte) : règle verticale locale, ses nombres restent droits,
   le 0 un peu après le bord du bas. Commentaire : je pars du 3 pour un trait de 5 cm. Ceinture blanche.
   ============================================================ */

/* La règle DEBOUT : xE = le bord qui mesure (à gauche), y0 = le trait du 0, pas = 1 cm en pixels, n = nombre de cm.
   cases = [[a, b, u]] éclaire les cm de a à b (u 0→1, de bas en haut) ; lueurs = {k: 0→1} fait briller le nombre k. */
function reglevLm8E(c,xE,y0,pas,{n=10,z=1,cases=[],lueurs={}}={}){ if(z<=0) return; const w=pas*2.3, m=pas*.6, k=Math.min(1.1,z), cy=y0-n*pas/2, cx=xE+w/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(xE+8,y0-n*pas-m+8,w,n*pas+2*m,12); c.fill();
  c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(xE,y0-n*pas-m,w,n*pas+2*m,12); c.fill(); c.stroke();
  for(const [a,b,u] of cases){ const h=(b-a)*pas*Math.max(0,Math.min(1,u??1)); if(h>0){ c.fillStyle='rgba(255,212,59,.6)'; c.fillRect(xE+3,y0-a*pas-h,w-6,h); } }
  c.strokeStyle='#343a40';
  for(let i=0;i<=n*2;i++){ const y=y0-i*pas/2, L=i%2===0?pas*.62:pas*.34; c.lineWidth=i%2===0?4:2.5; c.beginPath(); c.moveTo(xE,y); c.lineTo(xE+L,y); c.stroke(); }
  for(let i=0;i<=n;i++){ const y=y0-i*pas, x=xE+pas*1.45, l=Math.min(1,lueurs[i]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,pas*.5,0,7); c.fill(); }
    c.save(); c.translate(x,y); c.scale(1+.22*l,1+.22*l); c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(pas*.74)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),0,2); c.restore(); }
  c.restore(); }
/* Un point de crayon (rond noir, halo jaune pour le faire voir) */
function pointLm8E(c,x,y,z=1){ if(z<=0) return; const k=Math.min(1.3,z); c.fillStyle='rgba(255,212,59,.75)'; c.beginPath(); c.arc(x,y,26*k,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,14*k,0,7); c.fill(); }
/* Le tissu du drapeau, accroché en (x, y) = le haut du mât, qui flotte vers la gauche */
function drapeauLm8E(c,x,y,w,T,z=1){ if(z<=0) return; const k=Math.min(1.15,z); w*=k; const h=w*.62, o=Math.sin(T*3)*w*.05;
  c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  c.beginPath(); c.moveTo(x,y); c.bezierCurveTo(x-w*.35,y-o,x-w*.65,y+o,x-w,y); c.lineTo(x-w,y+h); c.bezierCurveTo(x-w*.65,y+h+o,x-w*.35,y+h-o,x,y+h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x-w*.5,y+h/2,h*.24,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=5;
  for(let i=0;i<8;i++){ const a=i*Math.PI/4, cx=x-w*.5, cy=y+h/2; c.beginPath(); c.moveTo(cx+Math.cos(a)*h*.31,cy+Math.sin(a)*h*.31); c.lineTo(cx+Math.cos(a)*h*.42,cy+Math.sin(a)*h*.42); c.stroke(); } }
/* Un crayon couché (pointe à gauche) */
function crayonLm8E(c,x,y,L){ c.save(); c.translate(x,y); c.rotate(-.5);
  c.fillStyle='#fab005'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(0,-14,L,28,4); c.fill(); c.stroke();
  c.fillStyle='#ffd8a8'; c.beginPath(); c.moveTo(0,-14); c.lineTo(-38,0); c.lineTo(0,14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-26,-5); c.lineTo(-38,0); c.lineTo(-26,5); c.closePath(); c.fill();
  c.fillStyle='#f783ac'; c.fillRect(L-4,-14,26,28); c.restore(); }

FILMS['tracer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.355,'01-question':15.05,'01b-reponse':6.965,'02-commentaire':10.3,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDrap0=m0('drapeau'), tMat0=m0('mât'), tTrait0=m0('trait'), tDix0=m0('dix');
  const mq=(w,n=1)=>mot('01-question',w,n), tPointQ=mq('point'), tZeroQ=mq('zéro'), tOuQ=mq('Où');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tZeroR=mr('zéro'), tDixR=mr('dix'), tDixR2=mr('dix',2), tDrapR=mr('drapeau'), tPretR=mr('prêt');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTroisC=mc('trois'), tCinqC=mc('cinq'), tOuC=mc('Où'), tDis=mc('Dis-le');
  const finTitre=tDrap0-.3;

  const XE=450, Y0=646, PAS=52, XM=XE-56; /* la règle debout (5 % plus petite : de l'air en haut et en bas de la feuille) ; XM = le mât, écarté du bord pour que le drapeau ne touche pas la règle */

  function feuille(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
    c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(60,14,936,692,14); c.fill(); c.stroke();
    c.strokeStyle='#d0ebff'; c.lineWidth=2; for(let y=70;y<700;y+=46){ c.beginPath(); c.moveTo(70,y); c.lineTo(986,y); c.stroke(); } }

  function dessiner(T){ const c=tab.c; tab.effacer(); feuille(c);
    if(T>=com){ /* à toi : je pars du 3, pour un trait de 5 cm */
      if(T>=tToiC) ecrire(c,'À toi !',780,90,72*zoom(T,tToiC,.4),'#c2255c');
      reglevLm8E(c,XE,Y0,PAS,{n:10,lueurs:{3:T>=tTroisC?1:0}});
      if(T>=tTroisC) pointLm8E(c,XM,Y0-3*PAS,zoom(T,tTroisC,.5));
      if(T>=tCinqC) etiquetteME(c,`5${NBSP}cm`,780,330,70,{z:zoom(T,tCinqC,.45),coul:'#e67700'});
      if(T>=tOuC) rondNombreE(c,'?',780,500,62,{z:zoom(T,tOuC,.5),coul:'#e67700'});
      tab.maj(); return; }

    const enQ=T>=q, enR=T>=r;
    /* le drapeau sans son mât (accroche), puis la règle debout */
    if(!enQ){
      if(T>=tDrap0-.2) drapeauLm8E(c,XM,Y0-10*PAS,300,T,zoom(T,tDrap0-.2,.45));
      if(T>=tMat0){ c.strokeStyle='#adb5bd'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(XM,Y0-10*PAS); c.lineTo(XM,Y0); c.stroke(); c.setLineDash([]);
        rondNombreE(c,'?',XM-150,Y0-3*PAS,52,{z:zoom(T,tMat0,.5),coul:'#e67700'}); }
      if(T>=tTrait0) reglevLm8E(c,XE,Y0,PAS,{n:11,z:zoom(T,tTrait0,.45)});
      if(T>=tDix0) etiquetteME(c,`10${NBSP}cm`,800,330,76,{z:zoom(T,tDix0,.45),coul:'#e67700'});
      crayonLm8E(c,720,600,220);
      tab.maj(); return; }

    const casesR=enR&&T>=tDixR?[[0,10,entreE(T,tDixR,tDixR+.7)]]:[];
    reglevLm8E(c,XE,Y0,PAS,{n:11,cases:casesR,lueurs:{0:T>=tZeroQ&&!enR?1:0,10:enR&&T>=tDixR?1:0}});
    if(T>=tPointQ) pointLm8E(c,XM,Y0,zoom(T,tPointQ,.5));
    if(!enR){ if(T>=tOuQ) rondNombreE(c,'?',800,330,62,{z:zoom(T,tOuQ,.5),coul:'#e67700'}); crayonLm8E(c,720,600,220); }
    else {
      /* le trait du 0 au 10 : le mât monte */
      if(T>=tDixR){ const u=entreE(T,tDixR,tDixR+.7); c.strokeStyle='#212529'; c.lineWidth=13; c.lineCap='round';
        c.beginPath(); c.moveTo(XM,Y0); c.lineTo(XM,Y0-10*PAS*u); c.stroke(); c.lineCap='butt';
        if(u>=1) pointLm8E(c,XM,Y0-10*PAS,1); }
      if(T>=tDixR2) etiquetteME(c,`10${NBSP}cm`,800,330,76,{z:zoom(T,tDixR2,.45),coul:'#e67700',lueur:T<tDrapR?1:0});
      if(T>=tDrapR) drapeauLm8E(c,XM,Y0-10*PAS,300,T,zoom(T,tDrapR,.45)); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question\u00a0!'); const phraseQ=[qd('Mon premier point'),qd('est sur le zéro.'),qd('Où je mets'),qd('le deuxième\u00a0?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd('et choisis\u00a0!')];
  const rd=dit('01b-reponse'); rd('Réponse C\u00a0!');
  const rep1=rd('Du zéro au dix\u00a0:'), rep2=rd('dix centimètres.'), rep3=rd('Mon drapeau'), rep4=rd('est prêt\u00a0!');

  const miniDrapeau=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#ffffff" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="190" y="22" width="44" height="210" rx="6" fill="#ffe8a3" stroke="#b08900" stroke-width="3"/>`+
    [0,1,2,3,4,5,6,7,8,9,10].map(i=>`<line x1="190" y1="${215-i*18.5}" x2="${i%5?200:206}" y2="${215-i*18.5}" stroke="#343a40" stroke-width="2"/>`).join('')+
    `<line x1="180" y1="215" x2="180" y2="30" stroke="#212529" stroke-width="7" stroke-linecap="round"/>`+
    `<path d="M180 30 C150 22 120 38 90 30 L90 95 C120 103 150 87 180 95 Z" fill="#37b24d" stroke="#2b8a3e" stroke-width="3"/><circle cx="135" cy="62" r="14" fill="#ffd43b"/></svg>`;
  poserMiniature(outils,q-.3,`Un trait<br>de 10${NBSP}cm`,miniDrapeau);
  return { clips,FIN,titre:'Le mât du drapeau',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['sur le 9',tq('A'),tq('neuf')],['sur le 11',tq('B'),tq('onze')],['sur le 10',tq('C'),tq('dix')]],
      tete:[[r+.1,'Réponse '],[tC,'C\u00a0!']],reponse:[rep1,rep2,rep3,rep4],suite:[] },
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
      else if(T<com){ T>=tDrapR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
