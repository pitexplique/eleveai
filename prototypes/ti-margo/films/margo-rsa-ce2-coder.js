/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 83 : « Le crabe sur le sable » (micro ce2_algo_deplacement), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-coder-short.json.
   Un crabe marche de côté sur le sable quadrillé : « 3 →, 1 ← ».
   Q : quel code plus court l'amène au même endroit ? A 1 →, B 4 →, C 2 → → C (3 − 1 = 2) ; ✗ 3 + 1 : mais il a reculé !
   À toi : pour aller à la mer, 2 ↓ puis 3 → : combien de cases en tout ? Suffixe Cr83. Ceinture blanche.
   ============================================================ */

/* La plage : sable, petits coquillages */
function plageCr83E(c){ c.fillStyle='#ffe8a3'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#f5d36b';
  for(let k=0;k<70;k++){ const x=(k*137)%1100-20, y=(k*89)%760-20; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#e8a3b9'; c.lineWidth=3; for(const [x,y] of [[60,640],[990,120],[90,110],[1000,650]]){ c.beginPath(); c.arc(x,y,14,Math.PI,0); c.closePath(); c.fill(); c.stroke(); } }
/* Le sable quadrillé : G = {x, y, s, cols, rows} en CASES */
function sableCr83E(c,G){ const {x,y,s,cols,rows}=G; c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(x+6,y+8,cols*s,rows*s);
  c.fillStyle='#fcd581'; c.fillRect(x,y,cols*s,rows*s); c.strokeStyle='#c9a227'; c.lineWidth=4;
  for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); } }
const caseCr83=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-1-j+.5)*G.s];
/* La mer sur les cases (i0..i1, j0..j1), vagues blanches */
function merCr83E(c,G,i0,i1,j0,j1,T=0){ const [x0,y0]=[G.x+i0*G.s,G.y+(G.rows-1-j1)*G.s], w=(i1-i0+1)*G.s, h=(j1-j0+1)*G.s;
  c.fillStyle='#4dabf7'; c.fillRect(x0,y0,w,h); c.strokeStyle='#e7f5ff'; c.lineWidth=5;
  for(let y=y0+30;y<y0+h;y+=44){ c.beginPath(); for(let x=x0+10;x<=x0+w-10;x+=8){ const Y=y+Math.sin(x/22+T*2)*6; x===x0+10?c.moveTo(x,Y):c.lineTo(x,Y); } c.stroke(); } }
/* Le crabe vu de face : (x, y) = centre ; pas = petit balancement des pattes */
function crabeCr83E(c,x,y,{r=44,pas=0}={}){ c.save(); c.translate(x,y);
  c.strokeStyle='#c92a2a'; c.lineWidth=7; c.lineCap='round';
  for(const s of [-1,1]) for(let k=0;k<3;k++){ const b=Math.sin(pas*8+k)*6; c.beginPath(); c.moveTo(s*r*.7,r*.1+k*10); c.lineTo(s*(r*1.35),r*.4+k*14+b); c.stroke(); }
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*r*.6,-r*.2); c.lineTo(s*r*1.05,-r*.75); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.ellipse(s*r*1.15,-r*.98,r*.32,r*.24,s*.5,0,7); c.fill(); c.fillStyle='#fcd581'; c.beginPath(); c.moveTo(s*r*1.2,-r*.98); c.lineTo(s*r*1.5,-r*1.12); c.lineTo(s*r*1.42,-r*.9); c.closePath(); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(3,r*.45,r*.95,r*.3,0,0,7); c.fill();
  c.fillStyle='#f03e3e'; c.beginPath(); c.ellipse(0,0,r,r*.68,0,0,7); c.fill();
  c.strokeStyle='#c92a2a'; c.lineWidth=5; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*r*.25,-r*.55); c.lineTo(s*r*.3,-r*.95); c.stroke(); }
  c.fillStyle='#fff'; for(const s of [-1,1]){ c.beginPath(); c.arc(s*r*.3,-r*1.02,8,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const s of [-1,1]){ c.beginPath(); c.arc(s*r*.3,-r*1.02,4,0,7); c.fill(); }
  c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.arc(0,r*.05,r*.25,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }

FILMS['coder']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.235,'01-question':14.505,'01b-reponse':13.06,'02-commentaire':10.935,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCrabe0=m0('crabe'), tCote0=m0('côté'), tTrois0=m0('trois'), tDroite0=m0('droite'), tUne0=m0('une'), tGauche0=m0('gauche');
  const mq=(w,k=1)=>mot('01-question',w,k), tCourtQ=mq('court'), tEndroitQ=mq('endroit');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tTroisR=mr('trois',2), tMoins=mr('moins'), tUnR=mr('un',2), tDeuxR=mr('deux'), tSeul=mr('seul'), tDeux2=mr('deux',2), tDroite2=mr('droite',2), tQuatre=mr('Quatre'), tRecule=mr('reculé');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tMerC=mc('mer'), tDeuxC=mc('deux'), tBasC=mc('bas'), tTroisC=mc('trois'), tDroiteC=mc('droite'), tToutC=mc('tout'), tReponds=mc('Réponds');
  const finTitre=tCrabe0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  const G={x:178,y:170,s:100,cols:7,rows:4}, S=[1,2];
  const carte=(c,txt,{z=1,lueur=0,coul='#212529'}={})=>etiquetteME(c,txt,528,86,62,{fond:'#fff',coul,z,lueur});
  const depart=c=>{ const [x,y]=caseCr83(G,...S); c.strokeStyle='#2f9e44'; c.lineWidth=6; c.setLineDash([12,9]); c.strokeRect(x-42,y-42,84,84); c.setLineDash([]); };
  /* les flèches du chemin, posées 30 px sous / sur la rangée des centres pour ne pas couvrir le crabe */
  const fl=(c,i0,j0,i1,j1,u,coul,dy=36)=>{ const [a,b]=caseCr83(G,i0,j0), [m,n]=caseCr83(G,i1,j1); flecheRD(c,a,b+dy,m,n+dy,{u,coul,lw:10}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    plageCr83E(c);
    if(T>=com){ /* à toi : 2 ↓ puis 3 → pour aller à la mer */
      sableCr83E(c,G); merCr83E(c,G,4,6,0,1,T); const D=[1,3];
      const u1=douxE(entreE(T,tDeuxC,tBasC+.4)), u2=douxE(entreE(T,tTroisC,tDroiteC+.4));
      if(u1>0){ const [a,b]=caseCr83(G,...D), [m,n]=caseCr83(G,1,1); flecheRD(c,a-36,b,m-36,b+(n-b)*u1,{u:1,coul:BLEU,lw:10}); }
      if(u2>0){ const [a,b]=caseCr83(G,1,1), [m]=caseCr83(G,4,1); flecheRD(c,a,b+36,a+(m-a)*u2,b+36,{u:1,coul:ORANGE,lw:10}); }
      const [x,y]=caseCr83(G,...D); crabeCr83E(c,x,y,{pas:T});
      if(T>=tToiC) carte(c,T>=tTroisC?`2 ↓, puis 3 →`:(T>=tDeuxC?'2 ↓':`À toi${NBSP}!`),{coul:T>=tDeuxC?'#212529':ORANGE,z:zoom(T,T>=tDeuxC?tDeuxC:tToiC,.45)});
      if(T>=tMerC){ const [a,b]=caseCr83(G,5,0); etiquetteME(c,'la mer',a,b,44,{z:zoom(T,tMerC,.45),coul:BLEU}); }
      if(T>=tToutC) etiquetteME(c,`en tout${NBSP}: ? cases`,528,640,52,{z:zoom(T,tToutC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    sableCr83E(c,G); depart(c);
    if(T<r){ /* accroche et question : 3 → puis 1 ← ; le crabe finit sur la case (3, 2) */
      const u1=T<q?douxE(entreE(T,tTrois0,tDroite0+.4)):1, u2=T<q?douxE(entreE(T,tUne0,tGauche0+.3)):1;
      if(u1>0) fl(c,1,2,1+3*u1,2,1,ORANGE,36); if(u2>0) fl(c,4,2,4-u2,2,1,BLEU,-78);
      const [x,y]=caseCr83(G,1+3*u1-u2,2); crabeCr83E(c,x,y,{pas:T});
      if(T<q){ if(T>=tTrois0) carte(c,T>=tUne0?'3 →, 1 ←':'3 →',{z:zoom(T,T>=tUne0?tUne0:tTrois0,.45)});
        if(T>=tCote0&&T<tTrois0) etiquetteME(c,'il marche de côté',528,86,52,{z:zoom(T,tCote0,.45),coul:ORANGE}); }
      else { carte(c,'3 →, 1 ←');
        if(T>=tCourtQ) etiquetteME(c,T>=tEndroitQ?`plus court, même endroit${NBSP}?`:'un code plus court',528,635,48,{coul:ROSE,lueur:T>=tEndroitQ?1:0}); }
      tab.maj(); return; }

    /* réponse : 3 − 1 = 2 ; puis le crabe repart du départ et fait 2 → d'un coup */
    const reprise=T>=tSeul;
    if(!reprise){ fl(c,1,2,4,2,1,ORANGE,36); fl(c,4,2,3,2,1,BLEU,-78); const [x,y]=caseCr83(G,3,2); crabeCr83E(c,x,y,{pas:T}); }
    else { const u=douxE(entreE(T,tDeux2,tDroite2+.5)); if(u>0) fl(c,1,2,1+2*u,2,1,VERT,36);
      if(u>=1){ const [a,b]=caseCr83(G,2,2); etiquetteME(c,'2 →',a,b+100,48,{coul:VERT}); }
      const [x,y]=caseCr83(G,1+2*u,2); crabeCr83E(c,x,y,{pas:T}); }
    const s=T>=tDeuxR?'3 − 1 = 2':(T>=tUnR?'3 − 1':(T>=tMoins?'3 −':(T>=tTroisR?'3':'3 →, 1 ←')));
    if(T<tSeul) carte(c,s,{coul:T>=tTroisR?VERT:'#212529'}); else carte(c,'2 →',{coul:VERT,lueur:1,z:zoom(T,tSeul,.45)});
    if(T>=tQuatre) etiquetteME(c,`✗ 3 + 1${NBSP}: mais il a reculé${NBSP}!`,528,640,42,{z:zoom(T,tQuatre,.45),coul:ROUGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel code plus court'),qd("l'amène au même"),qd(`endroit${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('2 →',[tDeux2,tDroite2])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fcd581"/>`+
    `<g stroke="#c92a2a" stroke-width="9" stroke-linecap="round" fill="none"><path d="M112 185 L68 205 M110 200 L66 228 M114 214 L74 250 M218 185 L262 205 M220 200 L264 228 M216 214 L256 250"/>`+
    `<path d="M120 160 L92 118 M210 160 L238 118 M150 140 L146 112 M180 140 L184 112"/></g>`+
    `<ellipse cx="84" cy="104" rx="26" ry="19" fill="#e03131" transform="rotate(-30 84 104)"/><ellipse cx="246" cy="104" rx="26" ry="19" fill="#e03131" transform="rotate(30 246 104)"/>`+
    `<path d="M70 90 L52 70 L80 82 Z M260 90 L278 70 L250 82 Z" fill="#fcd581"/>`+
    `<ellipse cx="165" cy="185" rx="72" ry="50" fill="#f03e3e"/><path d="M147 192 Q165 210 183 192" stroke="#862e2e" stroke-width="5" fill="none" stroke-linecap="round"/>`+
    `<circle cx="146" cy="106" r="14" fill="#fff"/><circle cx="184" cy="106" r="14" fill="#fff"/>`+
    `<circle cx="146" cy="106" r="7" fill="#212529"/><circle cx="184" cy="106" r="7" fill="#212529"/>`+
    `<text x="165" y="70" font-family="Segoe UI" font-weight="900" font-size="54" text-anchor="middle" fill="#1864ab">3 →, 1 ←</text></svg>`;
  poserMiniature(outils,q-.3,`Un code<br>plus court${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le crabe sur le sable',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['1 →',tq('A'),tq('droite')],['4 →',tq('B'),tq('droite',2)],['2 →',tq('C'),tq('droite',3)]],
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
      else if(T<com){ T>=tSeul?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
