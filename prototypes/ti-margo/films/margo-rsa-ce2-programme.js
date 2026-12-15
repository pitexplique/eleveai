/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 82 : « Le hérisson du jardin » (micro ce2_algo_instruction), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-programme-short.json.
   Le soir au jardin, sur un quadrillage d'herbe, mon hérisson regarde vers le haut ; trois pommes A, B, C.
   Q : avancer de 2 cases, tourner à droite, avancer d'1 case → quelle pomme ? B (2 ↑ puis 1 →) ; A = 2 ↑ puis 1 ← ; C = 2 → puis 1 ↑.
   Le chemin n'est PAS dessiné avant la réponse. À toi : un programme pour revenir au départ. Suffixe He82. Ceinture blanche.
   ============================================================ */

/* Le jardin le soir : ciel violet, lune, haie sombre */
function jardinHe82E(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#5f3dc4'); g.addColorStop(.5,'#9775fa'); g.addColorStop(1,'#2b8a3e');
  c.fillStyle=g; c.fillRect(-200,-200,1456,1120); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(960,70,36,0,7); c.fill();
  c.fillStyle='#1b4d2b'; for(let x=-40;x<1100;x+=70){ c.beginPath(); c.arc(x,170,48,Math.PI,0); c.fill(); } c.fillRect(-200,168,1456,560); }
/* Le quadrillage d'herbe : G = {x, y, s, cols, rows} en CASES ; centre de la case (i, j), j depuis le bas */
function grilleHe82E(c,G){ const {x,y,s,cols,rows}=G;
  c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x+8,y+10,cols*s,rows*s);
  for(let i=0;i<cols;i++) for(let j=0;j<rows;j++){ c.fillStyle=(i+j)%2?'#69db7c':'#8ce99a'; c.fillRect(x+i*s,y+j*s,s,s); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); } }
const caseHe82=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-1-j+.5)*G.s];
/* Le hérisson vu de dessus : corps de piquants, museau pointu dans la direction a (radians, 0 = vers la droite) */
function herissonHe82E(c,x,y,a,{r=40,croque=0}={}){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(4,6,r*1.1,r*.9,0,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); for(let k=0;k<=28;k++){ const b=Math.PI*.35+k*(Math.PI*1.3/28), R=k%2?r*1.05:r*1.32; const X=Math.cos(b)*R-r*.1, Y=Math.sin(b)*R*.85; k?c.lineTo(X,Y):c.moveTo(X,Y); } c.closePath(); c.fill();
  c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(r*.1,-r*.62); c.quadraticCurveTo(r*1.5,-r*.2,r*1.55+croque*6,0); c.quadraticCurveTo(r*1.5,r*.2,r*.1,r*.62); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(r*1.55+croque*6,0,7,0,7); c.fill(); c.beginPath(); c.arc(r*.75,-r*.28,5,0,7); c.arc(r*.75,r*.28,5,0,7); c.fill();
  c.restore(); }
/* Une pomme tombée : (x, y) = centre ; mord (0 → 1) = croquée */
function pommeHe82E(c,x,y,{r=32,mord=0,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x-r*.35,y,r*.8,0,7); c.arc(x+r*.35,y,r*.8,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc(x-r*.45,y-r*.3,r*.22,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.moveTo(x,y-r*.7); c.lineTo(x+4,y-r*1.15); c.stroke();
  c.fillStyle='#40c057'; c.beginPath(); c.ellipse(x+r*.4,y-r*1.05,r*.35,r*.16,-.4,0,7); c.fill();
  if(mord>0){ c.fillStyle='#8ce99a'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(x+r*1.05,y-r*.35+k*r*.35,r*.32*Math.min(1,mord),0,7); c.fill(); } } }

FILMS['programme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.315,'01-question':15.71,'01b-reponse':8.845,'02-commentaire':7.765,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tHer0=m0('hérisson'), tFaim0=m0('faim'), tProg0=m0('programme'), tPomme0=m0('pomme');
  const mq=(w,k=1)=>mot('01-question',w,k), tHautQ=mq('haut'), tAvQ=mq('avance'), tTourneQ=mq('tourne'), tAv2Q=mq('avance',2), tQuelleQ=mq('Quelle');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tDeux=mr('Deux'), tHaut=mr('haut'), tTourne=mr('tourne'), tDroite=mr('droite'), tUne=mr('une'), tDroite2=mr('droite',2), tB2=mr('B',2), tMiam=mr('Miam');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tProgC=mc('programme'), tDepartC=mc('départ'), tReponds=mc('Réponds');
  const finTitre=tHer0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700';
  const G={x:40,y:235,s:115,cols:5,rows:3}, S=[2,0], PA=[1,2], PB=[3,2], PC=[4,1];
  const BX=650, BW=390, BH=82, BY=[240,340,440];
  const PROG=[['avancer de 2 cases','h'],['tourner à droite','d'],["avancer d'1 case",'d']];
  const blocs=(c,T,{vides=false,enCours=[0,0,0],z=1}={})=>PROG.forEach(([t,d],k)=>blocRSA(c,BX,BY[k],BW,BH,vides?'?':t,{dir:vides?null:(k===1?null:d),taille:32,enCours:enCours[k],z,coul:k===1?'#7048e8':COUL_BLOC_RSA.mouvement}));
  const pommes=(c,{lueurB=0,mordB=0,lettres=true}={})=>[[PA,'A'],[PB,'B'],[PC,'C']].forEach(([p,l])=>{ const [x,y]=caseHe82(G,...p);
    pommeHe82E(c,x,y,{lueur:l==='B'?lueurB:0,mord:l==='B'?mordB:0}); if(lettres) choixSurDessinRSA(c,l,x,y,{cote:[-36,-34],r:22}); });
  const depart=(c,l=0)=>{ const [x,y]=caseHe82(G,...S); haloRSA(c,x,y,52,l); c.strokeStyle='#2f9e44'; c.lineWidth=7; c.setLineDash([12,9]); c.strokeRect(x-48,y-48,96,96); c.setLineDash([]); };
  const HAUT=-Math.PI/2;

  function dessiner(T){ const c=tab.c; tab.effacer();
    jardinHe82E(c); grilleHe82E(c,G);
    if(T>=com){ /* à toi : retour au départ */
      depart(c,.5+.5*Math.sin(T*6)); pommes(c,{mordB:1,lettres:false}); const [x,y]=caseHe82(G,...PB); herissonHe82E(c,x-6,y,0,{r:38});
      blocs(c,T,{vides:true,z:T>=tProgC?zoom(T,tProgC,.45):1});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,80,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tDepartC){ const [a,b]=caseHe82(G,3,0); etiquetteME(c,'?',a,b,60,{z:zoom(T,tDepartC,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=q){ depart(c); const enR=T>=r;
      /* position et direction du hérisson : 2 ↑, tourne à droite, 1 → */
      let [i,j]=S, a=HAUT;
      if(enR){ const u1=douxE(entreE(T,tDeux,tHaut+.3)), u2=douxE(entreE(T,tTourne,tDroite+.3)), u3=douxE(entreE(T,tUne,tDroite2+.3)); j=S[1]+2*u1; a=HAUT*(1-u2); i=S[0]+u3;
        /* la trace du chemin, une fois parcouru */
        const [x0,y0]=caseHe82(G,...S), [x1,y1]=caseHe82(G,S[0],S[1]+2*u1); if(u1>0) flecheRD(c,x0,y0+30,x1,y1+30*(1-u1),{u:1,coul:'#1c7ed6',lw:9});
        if(u3>0){ const [x2,y2]=caseHe82(G,S[0],S[1]+2), [x3]=caseHe82(G,S[0]+u3,S[1]+2), xf=Math.max(x2+8,x3-72); flecheRD(c,x2,y2,xf,y2,{u:1,coul:'#e8590c',lw:9}); } }
      pommes(c,{lueurB:enR&&T>=tB2?1:0,mordB:enR?entreE(T,tMiam,tMiam+.6):0});
      const [x,y]=caseHe82(G,i,j); herissonHe82E(c,x,y,a,{r:38,croque:enR&&T>=tMiam?Math.abs(Math.sin((T-tMiam)*10)):0});
      { const [xb,yb]=caseHe82(G,...PB); choixSurDessinRSA(c,'B',xb,yb,{cote:[-36,-34],r:22}); }
      const ec=enR?[T>=tDeux&&T<tTourne?1:0,T>=tTourne&&T<tUne?1:0,T>=tUne&&T<tB2?1:0]:[T>=tAvQ&&T<tTourneQ?1:0,T>=tTourneQ&&T<tAv2Q-.1?1:0,T>=tAv2Q&&T<tQuelleQ?1:0];
      blocs(c,T,{enCours:ec});
      if(!enR&&T>=tHautQ&&T<tAvQ) etiquetteME(c,'il regarde vers le haut ↑',528,95,48,{z:zoom(T,tHautQ,.45),coul:BLEU});
      if(!enR&&T>=tQuelleQ) etiquetteME(c,`quelle pomme${NBSP}?`,528,95,54,{z:zoom(T,tQuelleQ,.45),coul:ROSE,lueur:1});
      if(enR){ const lab=T>=tB2?['la pomme B !',VERT]:T>=tUne?['1 case vers la droite',ORANGE]:T>=tTourne?['il tourne à droite','#7048e8']:T>=tDeux?['2 cases vers le haut',BLEU]:null;
        if(lab) etiquetteME(c,lab[0].replace(' !',NBSP+'!'),528,95,52,{coul:lab[1],lueur:T>=tB2?1:0}); }
      tab.maj(); return; }

    /* l'accroche : le jardin, le hérisson tourné vers le haut, les pommes ; le programme */
    depart(c,0); pommes(c,{lettres:T>=tPomme0}); const [x,y]=caseHe82(G,...S); herissonHe82E(c,x,y,HAUT,{r:38});
    if(T>=tProg0) blocs(c,T,{z:zoom(T,tProg0,.45)});
    if(T>=tFaim0) etiquetteME(c,'il a faim',528,95,56,{z:zoom(T,tFaim0,.45),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Quelle'); const phraseQ=[qd('Quelle pomme'),qd(`trouve-t-il${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('la pomme B',[mr('la',2),mr('pomme'),tB2])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#8ce99a"/>`+
    `<circle cx="90" cy="90" r="28" fill="#e03131"/><circle cx="240" cy="90" r="28" fill="#e03131"/><circle cx="270" cy="200" r="28" fill="#e03131"/>`+
    `<ellipse cx="160" cy="230" rx="40" ry="34" fill="#5c3d1e"/><polygon points="140,205 160,160 180,205" fill="#d9a066"/>`+
    `<text x="165" y="130" font-family="Segoe UI" font-weight="900" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Quelle<br>pomme${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le hérisson du jardin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['la pomme A',tq('A',2),tq('A',2)],['la pomme B',tq('B'),tq('B')],['la pomme C',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tB2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
