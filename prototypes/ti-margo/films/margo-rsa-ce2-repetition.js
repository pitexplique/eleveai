/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 84 : « Les bonds du kangourou » (micro ce2_algo_repetition), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-repetition-short.json.
   Mon kangourou suit un programme : « répéter 3 fois : bondir de 4 cases », sur une piste quadrillée.
   Q : de combien de cases avance-t-il ? A 12, B 4, C 7 → A (3 × 4 = 12 ; hop, hop, hop ; ✗ 7 = 3 + 4).
   À toi : bonds de 8 m, répétés 4 fois : combien de mètres ? Suffixe Kg84. Ceinture blanche.
   ============================================================ */

/* La plaine d'herbes sèches */
function plaineKg84E(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#ffd8a8'); g.addColorStop(.45,'#ffe8cc'); g.addColorStop(.46,'#e9c46a'); g.addColorStop(1,'#d4a373');
  c.fillStyle=g; c.fillRect(-200,-200,1456,1120); c.fillStyle='#fd7e14'; c.beginPath(); c.arc(140,120,46,0,7); c.fill();
  c.strokeStyle='#b08968'; c.lineWidth=4; for(let k=0;k<40;k++){ const x=(k*113)%1100-20, y=340+(k*61)%380; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-22); c.moveTo(x,y); c.lineTo(x+7,y-20); c.stroke(); } }
/* La piste : une rangée de n cases de côté s, (x, y) = coin haut gauche */
function pisteKg84E(c,x,y,s,n){ c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(x+5,y+7,n*s,s); c.fillStyle='#f4e3c1'; c.fillRect(x,y,n*s,s);
  c.strokeStyle='#8a5a2b'; c.lineWidth=4; for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+s); c.stroke(); } c.strokeRect(x,y,n*s,s); }
/* Le kangourou de profil, tourné vers la droite : (x, y) = entre les pieds ; k = taille ; saut (0 → 1) = jambes tendues */
function kangourouKg84E(c,x,y,{k=1,saut=0}={}){ c.save(); c.translate(x,y); c.scale(k,k); const B='#b5651d', C='#e8b27a';
  /* la queue */ c.strokeStyle=B; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(-20,-40); c.quadraticCurveTo(-70,-10,-110,-4+saut*10); c.stroke();
  /* les grands pieds */ c.fillStyle='#8b4513'; c.beginPath(); c.ellipse(16+saut*8,-6+saut*4,34,9,saut*.4,0,7); c.fill();
  /* la cuisse */ c.fillStyle=B; c.beginPath(); c.ellipse(-4,-46,34,40,-.3+saut*.4,0,7); c.fill();
  /* le corps */ c.beginPath(); c.ellipse(10,-96,30,52,.35,0,7); c.fill(); c.fillStyle=C; c.beginPath(); c.ellipse(22,-86,16,30,.35,0,7); c.fill();
  /* les petits bras */ c.strokeStyle=B; c.lineWidth=9; c.beginPath(); c.moveTo(34,-112); c.lineTo(50,-92); c.stroke();
  /* la tête, les oreilles */ c.fillStyle=B; c.beginPath(); c.ellipse(40,-150,24,18,.25,0,7); c.fill(); c.beginPath(); c.ellipse(60,-142,14,10,.2,0,7); c.fill();
  for(const dx of [22,34]){ c.beginPath(); c.ellipse(dx,-178,7,18,-.2,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(46,-154,4,0,7); c.fill(); c.beginPath(); c.arc(73,-142,4,0,7); c.fill();
  c.restore(); }

FILMS['repetition']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.125,'01-question':12.575,'01b-reponse':11.1,'02-commentaire':11.14,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tKang0=m0('kangourou'), tProg0=m0('programme'), tRep0=m0('répéter'), tBondir0=m0('bondir');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tTrois=mr('Trois'), tFois=mr('fois'), tQuatre=mr('quatre'), tDouze=mr('douze'), tHop=[mr('Hop'),mr('hop',2),mr('hop',3)],
    tSept=mr('Sept'), tTrois2=mr('trois',2), tPlus=mr('plus'), tQuatre2=mr('quatre',2);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tHuitC=mc('huit'), tMetresC=mc('mètres'), tQuatreC=mc('quatre'), tMetres2C=mc('mètres',2), tReponds=mc('Réponds');
  const finTitre=tKang0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  const PX=108, PY=380, S=70, N=12, X=p=>PX+p*S;
  const prog=(c,T,{enCours=0,tour=0,z=1}={})=>blocRepeterRSA(c,268,14,520,3,[{txt:'bondir de 4 cases',dir:'d',enCours:enCours,taille:38}],{hTete:70,hb:66,enCours:0,tour,z,taille:38});
  /* position du kangourou (en croisements) et hauteur du saut à l'instant T, bonds aux instants ts */
  const pos=(T,ts)=>{ let p=0, h=0, s=0; ts.forEach((t,k)=>{ const u=entreE(T,t,t+.42); if(u>0){ p=4*k+4*u; if(u<1){ h=Math.sin(Math.PI*u)*70; s=1; } } }); return {p,h,s}; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    plaineKg84E(c);
    if(T>=com){ /* à toi : des bonds de 8 m, répétés 4 fois */
      const u=((T-com)*.45)%1, x=160+u*740, h=Math.sin(Math.PI*u)*110;
      c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=5; c.setLineDash([12,10]); c.beginPath(); for(let v=0;v<=1;v+=.05){ const X=160+v*740, Y=560-Math.sin(Math.PI*v)*110; v?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke(); c.setLineDash([]);
      kangourouKg84E(c,x,560-h,{k:1.05,saut:h>20?1:0});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tHuitC) etiquetteME(c,`1 bond${NBSP}: jusqu'à 8${NBSP}m`,528,170,52,{z:zoom(T,tHuitC,.45),coul:BLEU});
      if(T>=tQuatreC) etiquetteME(c,T>=tMetres2C?`répéter 4 fois${NBSP}: ?${NBSP}m`:'répéter 4 fois',528,655,52,{z:zoom(T,tQuatreC,.45),coul:ROSE,lueur:T>=tMetres2C?1:0});
      tab.maj(); return; }

    pisteKg84E(c,PX,PY,S,N);
    const enR=T>=r&&T<com, {p,h,s}=enR?pos(T,tHop):{p:0,h:0,s:0};
    /* les arrivées 4, 8, 12 sous la piste */
    if(enR) [4,8,12].forEach((n,k)=>{ if(T>=tHop[k]+.42) ecrire(c,String(n),X(n),PY+S+38,40,VERT); });
    if(enR) tHop.forEach((t,k)=>{ const u=entreE(T,t,t+.42); if(u<=0) return; c.strokeStyle='rgba(43,138,62,.6)'; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath();
      for(let v=0;v<=u;v+=.05){ const xx=X(4*k+4*v), yy=PY-12-Math.sin(Math.PI*v)*70; v?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); c.setLineDash([]); });
    kangourouKg84E(c,X(p),PY-h,{k:.8,saut:s});
    const tour=enR?tHop.filter(t=>T>=t).length:0, enC=enR&&T>=tHop[0]&&T<tHop[2]+.5?1:0;
    if(T>=tRep0||T>=q) prog(c,T,{enCours:enC,tour,z:T<q?zoom(T,tRep0,.45):1});
    if(T<q){ if(T>=tProg0&&T<tRep0) etiquetteME(c,'un programme',528,100,58,{z:zoom(T,tProg0,.45),coul:ORANGE}); }
    else if(T<r){ if(T>=tCombienQ) etiquetteME(c,`combien de cases${NBSP}?`,528,575,56,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1}); }
    else {
      if(T>=tTrois){ const sx=T>=tDouze?'3 × 4 = 12':(T>=tQuatre?'3 × 4':(T>=tFois?'3 ×':'3')); etiquetteME(c,sx,528,584,60,{fond:'#fff',coul:VERT,lueur:T>=tDouze?1:0}); }
      if(T>=tSept) etiquetteME(c,T>=tQuatre2?`✗ 7 = 3 + 4`:(T>=tPlus?'✗ 7 = 3 +':(T>=tTrois2?'✗ 7 = 3':'✗ 7')),528,678,44,{z:zoom(T,tSept,.45),coul:ROUGE}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('De combien de cases'),qd(`avance mon kangourou${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('3 × 4 = 12',[tTrois,tFois,tQuatre,tDouze,tDouze])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#e9c46a"/>`+
    `<path d="M22 250 Q 62 170 102 250 Q 142 170 182 250 Q 222 170 262 250" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-dasharray="12 9"/>`+
    `<g fill="#b5651d"><path d="M262 250 Q 230 262 200 270 L204 278 Q 240 270 270 256 Z"/><ellipse cx="278" cy="220" rx="22" ry="36" transform="rotate(15 278 220)"/>`+
    `<ellipse cx="292" cy="174" rx="14" ry="12"/><ellipse cx="286" cy="152" rx="5" ry="14"/><ellipse cx="296" cy="152" rx="5" ry="14"/><ellipse cx="282" cy="256" rx="22" ry="7"/></g>`+
    `<ellipse cx="282" cy="224" rx="10" ry="20" fill="#f4c28a"/><circle cx="296" cy="172" r="3" fill="#212529"/>`+
    `<text x="165" y="90" font-family="Segoe UI" font-weight="900" font-size="40" text-anchor="middle" fill="#e8590c">répéter 3 fois</text></svg>`;
  poserMiniature(outils,q-.3,`Combien<br>de cases${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les bonds du kangourou',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['12',tq('A'),tq('douze')],['4',tq('B'),tq('quatre')],['7',tq('C'),tq('sept')]],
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
      else if(T<com){ T>=tDouze?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
