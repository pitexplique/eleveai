/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 36 : « L'escargot sur la branche » (micro ce2_fraction_droite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fraction-droite-short.json.
   Une branche de 0 à 1 partagée en 4 parts égales ; l'escargot est sur la 3e graduation. Où est-il ? A 1/4, B 3/4, C 2/4 → B.
   Réponse : 3 bonds orange depuis 0 : 3/4 ; il reste 1/4 jusqu'au 1. Commentaire : branche en 10, 7 bonds, « ? ».
   Dessins propres à l'épisode (suffixe Fc36). Fractions EMPILÉES. Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc36E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc36E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* L'escargot, tourné vers la droite : (x, yBas) = le milieu du pied, posé sur la branche */
/* Le repère orange sur la graduation : un trait et un point, le pied de l'escargot s'arrête pile dessus */
function repereFc36E(c,x,y,s=1){ c.strokeStyle='#f76707'; c.lineWidth=9*s; c.lineCap='round'; c.beginPath(); c.moveTo(x,y-46*s); c.lineTo(x,y+34*s); c.stroke();
  c.fillStyle='#f76707'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,y,15*s,0,7); c.fill(); c.stroke(); }
function escargotFc36E(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const v=Math.sin(T*3)*3;
  /* le pied */
  c.fillStyle='#e9c46a'; c.strokeStyle='#9c6f12'; c.lineWidth=4; c.beginPath(); c.roundRect(-74,-28,154,28,14); c.fill(); c.stroke();
  /* la tête */
  c.beginPath(); c.ellipse(70,-46,22,34,.35,0,7); c.fill(); c.stroke();
  /* les cornes et les yeux */
  c.strokeStyle='#9c6f12'; c.lineWidth=6; c.beginPath(); c.moveTo(68,-74); c.lineTo(56+v,-116); c.moveTo(82,-70); c.lineTo(100+v,-108); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(56+v,-118,8,0,7); c.arc(100+v,-110,8,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(58+v,-120,3,0,7); c.arc(102+v,-112,3,0,7); c.fill();
  c.strokeStyle='#7a4a1d'; c.lineWidth=4; c.beginPath(); c.arc(80,-44,10,.2*Math.PI,.8*Math.PI); c.stroke();
  /* la coquille en spirale */
  c.fillStyle='#d9822b'; c.strokeStyle='#7a3e12'; c.lineWidth=6; c.beginPath(); c.arc(-8,-74,52,0,7); c.fill(); c.stroke();
  c.strokeStyle='#8a4512'; c.lineWidth=7; c.beginPath();
  for(let a=0;a<4.6*Math.PI;a+=.15){ const r=46-a*3.0; if(r<3) break; const px=-8+Math.cos(a)*r, py=-74+Math.sin(a)*r; a===0?c.moveTo(px,py):c.lineTo(px,py); } c.stroke();
  c.restore(); }
/* La branche graduée : de x0 à x1 à la hauteur y, n parts égales ; nT = traits déjà tracés (0 → n+1) ; renvoie xDe(i) */
function brancheFc36E(c,x0,x1,y,n,{nT=99,lueurPas=null}={}){ const xDe=i=>x0+(x1-x0)*i/n;
  /* le bois */
  c.fillStyle='#8d5524'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-50,y-16,x1-x0+100,32,16); c.fill(); c.stroke();
  c.strokeStyle='rgba(92,51,23,.55)'; c.lineWidth=3; for(let x=x0-30;x<x1+40;x+=46){ c.beginPath(); c.moveTo(x,y-6); c.lineTo(x+24,y-6); c.stroke(); }
  /* deux feuilles aux bouts */
  for(const [fx,fa] of [[x0-38,-.9],[x1+40,-2.3]]){ c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.ellipse(fx,y-40,16,36,fa,0,7); c.fill(); c.stroke(); }
  if(lueurPas) for(let i=0;i<n;i++){ const l=lueurPas(i); if(l>0){ c.fillStyle=`rgba(255,212,59,${.9*l})`; c.beginPath(); c.roundRect(xDe(i)+4,y-18,xDe(i+1)-xDe(i)-8,36,10); c.fill(); } }
  /* les traits de partage */
  c.strokeStyle='#212529'; c.lineWidth=7; c.lineCap='round';
  for(let i=0;i<=n&&i<nT;i++){ c.beginPath(); c.moveTo(xDe(i),y-38); c.lineTo(xDe(i),y+38); c.stroke(); }
  return xDe; }
/* Un bond orange au-dessus de la branche, de xa à xb ; u de 0 à 1 (le bond se dessine) */
function bondFc36E(c,xa,xb,y,u=1,h=100){ if(u<=0) return; u=Math.min(1,u); const m=(xa+xb)/2, N=24, k=Math.ceil(N*u);
  c.strokeStyle='#f76707'; c.lineWidth=9; c.lineCap='round'; c.beginPath();
  for(let j=0;j<=k;j++){ const s=j/N, px=xa+(xb-xa)*s, py=y-4*h*s*(1-s); j===0?c.moveTo(px,py):c.lineTo(px,py); } c.stroke();
  if(u>=1){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(xb,y-2); c.lineTo(xb-22,y-30); c.lineTo(xb+4,y-34); c.closePath(); c.fill(); } }

FILMS['fraction-droite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.435,'01-question':11.755,'01b-reponse':8.255,'02-commentaire':8.82,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:150px;}'; document.head.append(css);
  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:1.3em;padding:4px 0"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const m0=(w,k=1)=>mot('00-accroche',w,k), tUn0=m0('Un'), tEscargot0=m0('escargot'), tAvance0=m0('avance'), tBranche0=m0('branche'), tPartagee0=m0('partagée'),
    tQuatre0=m0('quatre'), tParts0=m0('parts'), tEgales0=m0('égales'), tZero0=m0('zéro'), tUn0b=m0('un',2);
  const mq=(w,k=1)=>mot('01-question',w,k), tOuQ=mq('Où'), tEscargotQ=mq("l'escargot");
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTroisR=mr('Trois'), tBondsR=mr('bonds'), tDepuisR=mr('depuis'), tZeroR=mr('zéro'), tTroisR2=mr('trois',2),
    tQuartsR=mr('quarts'), tUnR=mr('Un'), tQuartR=mr('quart'), tResteR=mr('reste');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tBrancheC=mc('branche'), tDixC=mc('dix'), tSeptC=mc('sept'), tBondsC=mc('bonds'), tOuC=mc('Où'), tReponds=mc('Réponds');
  const finTitre=tUn0-.08;
  const NOIR='#212529', OK='#2b8a3e', ORG='#e8590c', BL=CRAIE.blanc, JA=CRAIE.jaune;
  const X0=150, X1=906, Y=440;

  function decor(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#c5f6fa'); g.addColorStop(1,'#d3f9d8'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : branche en 10, 7 bonds, « ? » */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=tBrancheC){ const xDe=brancheFc36E(c,X0,X1,470,10,{nT:T>=tDixC?99:0});
        if(T>=tDixC) etiquetteME(c,'10 parts',528,620,56,{z:zoom(T,tDixC,.45),coul:'#1864ab'});
        ecrire(c,'0',xDe(0),560,64,BL); ecrire(c,'1',xDe(10),560,64,BL);
        const v=T>=tSeptC?Math.min(7,(T-tSeptC)/.18):0;
        for(let i=0;i<7;i++) bondFc36E(c,xDe(i),xDe(i+1),448,v-i,84);
        escargotFc36E(c,xDe(0)+(xDe(7)-64-xDe(0))*douxE(Math.min(1,v/7)),454,.8,T); if(v>=7) repereFc36E(c,xDe(7),470,.85);
        if(T>=tBondsC) etiquetteME(c,'7 bonds',380,200,56,{z:zoom(T,tBondsC,.45),coul:ORG});
        if(T>=tOuC) etiquetteME(c,'?',xDe(7),270,64,{z:zoom(T,tOuC,.45),coul:'#c2255c',lueur:1}); }
      tab.maj(); return; }

    decor(c);
    const xDe=brancheFc36E(c,X0,X1,Y,4,{nT:T<q?Math.floor(entreE(T,tPartagee0,tQuatre0+.2)*5.01):99,
      lueurPas:i=>T>=tUnR&&i===3?Math.min(1,(T-tUnR)/.4):0});
    if(T>=tZero0||T>=q) ecrire(c,'0',xDe(0),Y+86,76,NOIR);
    if(T>=tUn0b||T>=q) ecrire(c,'1',xDe(4),Y+86,76,NOIR);
    /* l'escargot : avance un peu à l'accroche, puis jusqu'au 3e trait au début de la question */
    let xs=xDe(0)+30*entreE(T,tAvance0,tAvance0+2);
    if(T>=q) xs=xDe(0)+30+(xDe(3)-80-xDe(0)-30)*douxE(entreE(T,q+.2,tOuQ));
    if(T>=tEscargot0&&T<r){ escargotFc36E(c,xs,Y-16,1,T); if(T>=tOuQ) repereFc36E(c,xDe(3),Y); }
    /* les 3 bonds de la réponse (sous l'escargot, qui reste devant) */
    if(T>=r){ for(let i=0;i<3;i++) bondFc36E(c,xDe(i),xDe(i+1),Y-18,entreE(T,tTroisR+i*.25,tTroisR+i*.25+.35),104);
      escargotFc36E(c,xDe(3)-80,Y-16,1,T); repereFc36E(c,xDe(3),Y); }

    /* le haut : « 4 parts égales », puis « 3 bonds depuis 0 » */
    if(T<tTroisR){ if(T>=tQuatre0){ bandeauFc36E(c,528,75,640,100); ligneFc36E(c,T,528,77,[['4',tQuatre0,BL],['parts',tParts0,BL],['égales',tEgales0,'#8ce99a']],68,600); } }
    else { bandeauFc36E(c,528,75,760,100); ligneFc36E(c,T,528,77,[['3',tTroisR,'#ffa94d'],['bonds',tBondsR,BL],['depuis',tDepuisR,BL],['0',tZeroR,BL]],68,700); }
    if(T>=q&&T<r&&T>=tOuQ) etiquetteME(c,'?',xDe(3),230,72,{z:zoom(T,tOuQ,.45),coul:'#c2255c',lueur:1});
    if(T>=r&&T>=tTroisR2) fractionE(c,3,4,xDe(3),210,66,{coul:NOIR,coulNum:ORG,z:zoom(T,tTroisR2,.4),lueur:T>=tQuartsR&&T<tUnR?1:0});
    if(T>=r&&T>=tQuartR){ const xm=(xDe(3)+xDe(4))/2; fractionE(c,1,4,xm,Y+120,60,{coul:'#1864ab',z:zoom(T,tQuartR,.4)});
      if(T>=tResteR) etiquetteME(c,'reste',xm,Y+232,44,{z:zoom(T,tResteR,.45),coul:'#1864ab'}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd(`Où est l'escargot${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`3${NBSP}bonds${NBSP}: trois quarts`,[tTroisR,tTroisR2,tQuartsR])];

  poserMiniature(outils,tOuQ+.5,"Où est<br>l'escargot&nbsp;?",ardoiseMini([['de 0 à 1','#ffd43b'],['4 parts égales'],['= ?']]));
  return { clips,FIN,titre:"L'escargot sur la branche",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracH(1,4),tq('A'),tq('quart')],[fracH(3,4),tq('B'),tq('quarts')],[fracH(2,4),tq('C'),tq('quarts',2)]],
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
      else if(T<com){ T>=tTroisR2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
