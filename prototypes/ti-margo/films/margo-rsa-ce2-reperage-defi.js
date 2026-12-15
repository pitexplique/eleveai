/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 77 : « Le terrier du lapin » (micro ce2_reperage_defi), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-reperage-defi-short.json.
   Un lapin en (1 ; 1), son terrier en (4 ; 3), sur mon carnet quadrillé.
   Q : quel déplacement le ramène à son terrier ? A 4 → puis 3 ↑, B 2 → puis 3 ↑, C 3 → puis 2 ↑ → C (4 − 1 = 3, 3 − 1 = 2) ; A = le repère du terrier, pas le chemin.
   À toi : il monte d'une case, puis redescend d'une case : sur quelle ligne ? Dessins propres à l'épisode (suffixe Rd77). Ceinture blanche.
   ============================================================ */

function etiquetteLignesRd77(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Le pré au printemps : herbe, fleurettes ; la haie en bas */
function preRd77E(c){ c.fillStyle='#d8f5a2'; c.fillRect(-200,-200,1456,1120);
  for(let k=0;k<24;k++){ const x=(k*191+50)%1056, y=30+(k*113)%600; if(x>40&&x<1015&&y>45) continue; c.fillStyle=['#fff','#ffd43b','#f783ac'][k%3]; for(let a=0;a<5;a++){ c.beginPath(); c.arc(x+Math.cos(a*1.26)*7,y+Math.sin(a*1.26)*7,5,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; for(let x=-40;x<1100;x+=60){ c.beginPath(); c.arc(x,705,48,Math.PI,0); c.fill(); } c.fillStyle='#2b8a3e'; for(let x=-10;x<1100;x+=60){ c.beginPath(); c.arc(x,716,36,Math.PI,0); c.fill(); } }
/* Le carnet : la page du quadrillage avec des anneaux en haut */
function anneauxRd77(c,x0,x1,y){ c.strokeStyle='#868e96'; c.lineWidth=6; for(let x=x0+30;x<x1-10;x+=56){ c.beginPath(); c.ellipse(x,y,10,18,0,0,7); c.stroke(); } }
/* Le lapin assis, vu de côté, centré sur (x, y) (le bas des pattes à y + 0,45 s), s = taille ; tourné vers la droite */
function lapinRd77(c,x,y,s=60,{lueur=0,z=1}={}){ if(z<=0) return; s*=Math.min(1.15,z); if(lueur>0) haloRSA(c,x,y,s*.9,lueur);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.ellipse(x-s*.08,y+s*.12,s*.42,s*.34,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(x-s*.48,y+s*.08,s*.12,0,7); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; for(const d of [-.05,.1]){ c.beginPath(); c.ellipse(x+s*(.18+d),y-s*.6,s*.08,s*.28,.2,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(x+s*.26,y-s*.22,s*.24,0,7); c.fill(); c.stroke();
  c.fillStyle='#f783ac'; c.beginPath(); c.arc(x+s*.48,y-s*.2,s*.05,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x+s*.33,y-s*.28,s*.05,0,7); c.fill(); }
/* Le terrier : un trou sombre dans une petite butte de terre, centré sur (x, y) */
function terrierRd77(c,x,y,s=70,{lueur=0}={}){ if(lueur>0) haloRSA(c,x,y,s*.85,lueur);
  c.fillStyle='#b07a3f'; c.beginPath(); c.ellipse(x,y+s*.08,s*.55,s*.32,0,Math.PI,0); c.fill(); c.fillRect(x-s*.55,y+s*.07,s*1.1,s*.1);
  c.fillStyle='#3b2410'; c.beginPath(); c.ellipse(x,y+s*.08,s*.3,s*.2,0,Math.PI,0); c.fill(); c.fillRect(x-s*.3,y+s*.07,s*.6,s*.06); }

FILMS['reperage-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.7,'01-question':18.5,'01b-reponse':13.94,'02-commentaire':10.06,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLapin0=m0('lapin'), tUn0=m0('un',2), tTerrier0=m0('terrier'), tTrois0=m0('trois'), tRentrer0=m0('rentrer');
  const mq=(w,k=1)=>mot('01-question',w,k), tDeplQ=mq('déplacement'), tTerrierQ=mq('terrier');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tQuatre1=mr('Quatre'), tMoins1=mr('moins'), tUn1=mr('un'), tTrois1=mr('trois'), tDroite1=mr('droite'),
    tTroisB=mr('trois',2), tMoinsB=mr('moins',2), tUnB=mr('un',2), tDeuxB=mr('deux'), tHaut1=mr('haut'), tPlonge=mr('plonge'), tTerrierR=mr('terrier'), tA=mr('A'), tChemin=mr('chemin');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tMonteC=mc('monte'), tCaseC=mc('case'), tRedescC=mc('redescend'), tCaseC2=mc('case',2), tLigneC=mc('ligne'), tReponds=mc('Réponds');
  const finTitre=tLapin0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e8590c', ROUGE='#c92a2a';
  const G={x:100,y:160,s:90,cols:5,rows:4}, XC=818;
  const xy=(i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];
  const carnet=(c,o={})=>{ const R=quadrillageRSA(c,G,{texteDepart:null,...o}); if((o.z??1)>=1) anneauxRd77(c,G.x-27,G.x+G.cols*G.s+27,G.y-27); return R; };
  const reperes=(c,T,t1,t2)=>{ if(T>=t1){ lapinRd77(c,712,112,52); coupleRSA(c,1,1,870,112,{taille:50,z:zoom(T,t1,.45)}); }
    if(T>=t2){ terrierRd77(c,712,232,72); coupleRSA(c,4,3,870,232,{taille:50,z:zoom(T,t2,.45)}); } };

  function dessiner(T){ const c=tab.c; tab.effacer(); preRd77E(c);
    if(T>=com){ /* à toi : le lapin monte d'une case, puis redescend d'une case */
      const R=carnet(c); const u=entreE(T,tMonteC,tCaseC+.3)-entreE(T,tRedescC,tCaseC2+.3); const [x,y]=R.xy(2,1);
      if(T>=tMonteC) flecheRD(c,x+40,y,x+40,y-G.s,{u:entreE(T,tMonteC,tCaseC+.3),coul:BLEU,lw:8});
      if(T>=tRedescC) flecheRD(c,x-40,y-G.s,x-40,y,{u:entreE(T,tRedescC,tCaseC2+.3),coul:ORANGE,lw:8});
      lapinRd77(c,x,y-G.s*douxE(Math.max(0,u))-Math.sin(Math.PI*Math.max(0,Math.min(1,u)))*0,56);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,XC,110,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tMonteC) etiquetteME(c,`↑${NBSP}1`,XC,240,62,{z:zoom(T,tMonteC,.45),coul:BLEU});
      if(T>=tRedescC) etiquetteME(c,`puis${NBSP}↓${NBSP}1`,XC,370,58,{z:zoom(T,tRedescC,.45),coul:ORANGE});
      if(T>=tLigneC) etiquetteLignesRd77(c,['sur quelle',`ligne${NBSP}?`],XC,540,56,{z:zoom(T,tLigneC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ const enR=T>=r;
      const ux=enR?entreE(T,tQuatre1,tDroite1+.3):0, uy=enR&&T>=tTroisB?entreE(T,tTroisB,tHaut1+.3):0;
      const R=carnet(c,{lueurX:enR&&T>=tQuatre1?{1:1,4:1}:{},lueurY:enR&&T>=tTroisB?{1:1,3:1}:{}});
      if(enR) cheminRSA(c,R,3,2,{u:ux+uy,etiquettes:false,lw:9,depuis:[1,1]});
      const [tx,ty]=R.xy(4,3); terrierRd77(c,tx,ty,80,{lueur:enR&&T>=tTerrierR?1:0});
      /* le lapin bondit le long du chemin, puis plonge dans le terrier */
      const [x0,y0]=R.xy(1,1), hop=(u)=>Math.abs(Math.sin(Math.PI*3*u))*26*(u>0&&u<1?1:0);
      const x=x0+3*G.s*douxE(ux), y=y0-2*G.s*douxE(uy)-hop(ux)-hop(uy), pl=enR?entreE(T,tPlonge,tTerrierR+.2):0;
      if(pl<1) lapinRd77(c,x,y-14*pl,56*(1-pl*.85));
      reperes(c,T,q,q);
      /* le repère A (5 ; 4), au-dessus des anneaux du carnet : point blanc bien visible, pastille à DROITE (hors du carnet), loin du terrier */
      if(enR&&T>=tA){ const [ax,ay]=R.xy(5,4); haloRSA(c,ax,ay,30,.9); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(ax,ay,11,0,7); c.fill(); c.stroke(); choixSurDessinRSA(c,'A',ax,ay,{cote:[80,4],coul:'#868e96'}); }
      if(!enR){ if(T>=tDeplQ) etiquetteLignesRd77(c,['quel',`déplacement${NBSP}?`],XC,420,54,{z:zoom(T,tDeplQ,.45),coul:ROSE,lueur:1}); }
      else {
        if(T>=tQuatre1) ecrire(c,T>=tTrois1?`4 − 1 = 3${NBSP}→`:(T>=tUn1?'4 − 1':(T>=tMoins1?'4 −':'4')),XC,360,64,ORANGE);
        if(T>=tTroisB) ecrire(c,T>=tDeuxB?`3 − 1 = 2${NBSP}↑`:(T>=tUnB?'3 − 1':(T>=tMoinsB?'3 −':'3')),XC,460,64,BLEU);
        if(T>=tA) etiquetteLignesRd77(c,[`✗ A${NBSP}: le repère`,'du terrier,','pas le chemin'],XC,610,40,{z:zoom(T,tA,.45),coul:ROUGE}); }
      tab.maj(); return; }

    /* l'accroche : le pré ; mon carnet quadrillé ; le lapin en (1 ; 1), le terrier en (4 ; 3) */
    const R=carnet(c,{z:T>=finTitre?zoom(T,finTitre,.6):0});
    if(T>=tLapin0){ const [x,y]=R.xy(1,1); lapinRd77(c,x,y,56,{z:zoom(T,tLapin0,.45),lueur:T>=tUn0&&T<tTerrier0?1:0}); }
    if(T>=tTerrier0){ const [x,y]=R.xy(4,3); terrierRd77(c,x,y,80,{lueur:T>=tTrois0?1:0}); }
    reperes(c,T,tUn0,tTrois0);
    if(T>=tRentrer0) etiquetteME(c,`chez lui${NBSP}!`,XC,400,58,{z:zoom(T,tRentrer0,.45),coul:VERT});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel déplacement'),qd('le ramène'),qd(`à son terrier${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE(`3${NBSP}→ puis 2${NBSP}↑`,[tTrois1,tDeuxB,tDeuxB])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d8f5a2"/><rect x="30" y="40" width="270" height="230" fill="#fffdf5"/>`+
    `<g stroke="#868e96" stroke-width="3">`+[0,1,2,3,4,5].map(i=>`<line x1="${45+i*48}" y1="55" x2="${45+i*48}" y2="255"/>`).join('')+[0,1,2,3,4].map(j=>`<line x1="45" y1="${55+j*50}" x2="285" y2="${55+j*50}"/>`).join('')+`</g>`+
    `<ellipse cx="237" cy="110" rx="34" ry="20" fill="#b07a3f"/><ellipse cx="237" cy="112" rx="18" ry="11" fill="#3b2410"/><circle cx="93" cy="205" r="20" fill="#ced4da" stroke="#495057" stroke-width="3"/>`+
    `<ellipse cx="98" cy="170" rx="6" ry="16" fill="#ced4da" stroke="#495057" stroke-width="3"/><text x="165" y="170" font-family="Segoe UI" font-weight="900" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Quel<br>déplacement${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le terrier du lapin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`4${NBSP}→ puis 3${NBSP}↑`,tq('A',2),tq('haut')],[`2${NBSP}→ puis 3${NBSP}↑`,tq('B'),tq('haut',2)],[`3${NBSP}→ puis 2${NBSP}↑`,tq('C'),tq('haut',3)]],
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
      else if(T<com){ T>=tPlonge?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
