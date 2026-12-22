/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 87 : « La gymnaste » (micro angle_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-angles-defi-short.json.
   Ti Margo, en justaucorps brillant, lève la jambe à l'horizontale (angle droit entre ses jambes) ; une grenouille (gros yeux sur la tête, pattes palmées) fait pareil.
   Q : la moitié d'un angle droit → A (un angle aigu) ; B oublie qu'elle a baissé la jambe, C est plus grand que l'angle du départ. Commentaire : un quart de tour + un quart de tour ?
   Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As87).
   ============================================================ */

/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauAs87(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const radAs87=d=>d*Math.PI/180, lisseAs87=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
/* TI MARGO GYMNASTE (dessinée pour cet épisode) : (x, yBas) le pied d'appui, s ; a = la jambe levée, en degrés sous l'horizontale (0 = à l'horizontale, vers la droite) ;
   hanche en (x, yBas − 62 s). Justaucorps rose à paillettes, bras levés. */
function margoGymAs87(c,T,x,yBas,s,a=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(2,-6); c.stroke(); c.fillStyle=VF; c.beginPath(); c.ellipse(12,-4,16,7,0,0,7); c.fill();
  const t=radAs87(a), fx=64*Math.cos(t), fy=-62+64*Math.sin(t); c.strokeStyle=V; c.beginPath(); c.moveTo(0,-62); c.lineTo(fx,fy); c.stroke(); c.fillStyle=V; c.save(); c.translate(fx,fy); c.rotate(t-Math.PI/2); c.beginPath(); c.ellipse(0,8,7,15,0,0,7); c.fill(); c.restore();
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); c.lineTo(-48,-178); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke(); c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  c.fillStyle='#7048e8'; c.strokeStyle='#3b1f9e'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-140,68,80,16); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; for(const [p,q] of [[-18,-120],[6,-104],[20,-128],[-10,-86],[16,-78]]){ const k=2.5+1.5*Math.sin(T*6+p); c.beginPath(); c.arc(p,q,k,0,7); c.fill(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  c.fillStyle='#7048e8'; c.beginPath(); c.arc(-14,-200,9,0,7); c.fill();
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); c.lineTo(62,-182); c.stroke(); c.restore(); }
/* La GRENOUILLE debout (même figure) : gros yeux sur le dessus de la tête, large sourire, dos tacheté, pattes palmées ; a = sa jambe levée */
function grenouilleAs87(c,T,x,yBas,s,a=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const G='#2f9e44', GF='#1b5e20', VE='#e9fac8'; c.lineCap='round'; c.lineJoin='round';
  const palme=(px,py,ang,coul)=>{ c.save(); c.translate(px,py); c.rotate(ang); c.fillStyle=coul; for(const k of [-.5,0,.5]){ c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(k)*26,Math.cos(k)*26); c.lineWidth=7; c.strokeStyle=coul; c.stroke(); c.beginPath(); c.arc(Math.sin(k)*27,Math.cos(k)*27,6,0,7); c.fill(); } c.restore(); };
  c.strokeStyle=GF; c.lineWidth=20; c.beginPath(); c.moveTo(-4,-66); c.lineTo(-18,-38); c.lineTo(-4,-16); c.stroke(); palme(-4,-16,-.1,GF);
  const t=radAs87(a), fx=70*Math.cos(t), fy=-66+70*Math.sin(t); c.strokeStyle=G; c.lineWidth=20; c.beginPath(); c.moveTo(4,-66); c.lineTo(fx,fy); c.stroke(); palme(fx,fy,t-Math.PI/2,G);
  c.strokeStyle=GF; c.lineWidth=13; c.beginPath(); c.moveTo(-16,-126); c.lineTo(-56,-176); c.stroke(); palme(-56,-176,Math.PI*.8,GF);
  c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-102,42,52,0,0,7); c.fill(); c.stroke(); c.fillStyle=VE; c.beginPath(); c.ellipse(8,-96,24,38,0,0,7); c.fill();
  c.fillStyle='#5c940d'; for(const [p,q,r] of [[-26,-118,8],[-22,-84,6],[-32,-100,5],[20,-140,5]]){ c.beginPath(); c.arc(p,q,r,0,7); c.fill(); }
  c.fillStyle=G; c.strokeStyle=GF; c.beginPath(); c.ellipse(4,-166,58,34,0,0,7); c.fill(); c.stroke();
  for(const ex of [-26,34]){ c.fillStyle=G; c.beginPath(); c.arc(ex,-198,21,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,-199,15,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.arc(ex,-199,13,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex+2,-199,10,5,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,-203,2.5,0,7); c.fill(); }
  c.strokeStyle='#1b4332'; c.lineWidth=5; c.beginPath(); c.moveTo(-38,-160); c.quadraticCurveTo(4,-128,46,-160); c.stroke(); c.fillStyle='#ffa8a8'; for(const p of [-42,50]){ c.beginPath(); c.ellipse(p,-152,9,6,0,0,7); c.fill(); }
  c.strokeStyle=G; c.lineWidth=13; c.beginPath(); c.moveTo(16,-126); c.lineTo(60,-178); c.stroke(); palme(60,-178,Math.PI*1.2,G); c.restore(); }
/* Le GYMNASE : mur, praticable bleu */
function gymnaseAs87(c){ c.fillStyle='#e5dbff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#d0bfff'; for(let i=0;i<6;i++) c.fillRect(-50+i*200,-50,12,620);
  c.strokeStyle='#868e96'; c.lineWidth=5; for(const x of [880,960]){ c.beginPath(); c.moveTo(x,-50); c.lineTo(x,170); c.stroke(); c.beginPath(); c.arc(x,196,26,0,7); c.stroke(); }
  c.fillStyle='#1c7ed6'; c.fillRect(-50,560,1160,260); c.strokeStyle='#e7f5ff'; c.lineWidth=6; c.strokeRect(20,590,1016,200); }
/* L'ANGLE à la craie : sommet V, côté « bas » (vers le bas) et côté « droite », longueur L ; bis = la ligne pointillée du milieu ; moitie = arc de la moitié du bas */
function angleGymAs87(c,T,V,L,{carre=1,bis=0,egaux=0,moitie=0,feuille=0}={}){ const [x,y]=V; c.save(); c.strokeStyle=CRAIE.blanc; c.lineWidth=10; c.lineCap='round';
  if(feuille>0){ c.globalAlpha=Math.min(1,feuille)*.85; c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,L*.82,L*.82); c.fill(); c.stroke(); c.globalAlpha=1; c.strokeStyle=CRAIE.blanc; c.lineWidth=10; }
  c.beginPath(); c.moveTo(x,y+L); c.lineTo(x,y); c.lineTo(x+L,y); c.stroke();
  if(moitie>0){ const u=Math.min(1,moitie); c.fillStyle='rgba(255,146,43,.45)'; c.strokeStyle='#ff922b'; c.lineWidth=7; c.beginPath(); c.moveTo(x,y); c.arc(x,y,L*.42,Math.PI/2,Math.PI/2-Math.PI/4*u,true); c.closePath(); c.fill(); c.beginPath(); c.arc(x,y,L*.42,Math.PI/2,Math.PI/2-Math.PI/4*u,true); c.stroke(); }
  if(bis>0){ const u=Math.min(1,bis), d=L*.92/Math.SQRT2; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.setLineDash([16,13]); c.beginPath(); const d0=L*.11*1.2; c.moveTo(x+d0,y+d0); c.lineTo(x+d0+(d-d0)*u,y+d0+(d-d0)*u); c.stroke(); c.setLineDash([]); }
  if(egaux>0){ c.strokeStyle=`rgba(116,192,252,${Math.min(1,egaux)})`; c.lineWidth=6; for(const [a1,a2] of [[0,Math.PI/4],[Math.PI/4,Math.PI/2]]){ c.beginPath(); c.arc(x,y,L*.3,a1+.06,a2-.06); c.stroke(); }
    c.lineWidth=5; for(const m of [Math.PI/8,3*Math.PI/8]){ const px=x+Math.cos(m)*L*.3, py=y+Math.sin(m)*L*.3; c.beginPath(); c.moveTo(px-Math.cos(m)*10,py-Math.sin(m)*10); c.lineTo(px+Math.cos(m)*10,py+Math.sin(m)*10); c.stroke(); } }
  c.restore(); if(carre>0) codeFA(c,V,[x,y+1],[x+1,y],{t:L*.11,u:carre}); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); }

FILMS['angles-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.56, '01-question':18.015, '01b-reponse':13.98, '02-commentaire':8.675, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['angles-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:52px!important;line-height:1.08;min-height:100px;}'; document.head.append(s2); }
  const finTitre=m0('En')-.08, tGy=m0('gymnastique'), tLe=m0('lève'), tHo=m0("l'horizontale"), tEn=m0('Entre'), tDr=m0('droit');
  const qBa=mq('baisse'), qMo=mq('moitié'), qDr=mq('droit'), qEg=mq('égaux'), qQu=mq('Quel');
  const rMo=mr('moitié'), rPe=mr('petite'), rAi=mr('aigu'), rB=mr('B'), rOu=mr('oublie'), rJa=mr('jambe'), rC=mr('C'), rGr=mr('grand'), rIm=mr('impossible');
  const cQ1=mc('quart'), cPu=mc('puis'), cQ2=mc('quart',2), cQu=mc('Quel');
  const leve=T=>T<tLe?70:70*(1-lisseAs87((T-tLe)/1.2));
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le gymnase */
      gymnaseAs87(c); const a=leve(T); margoGymAs87(c,T,330,640,1.6,a); grenouilleAs87(c,T,760,640,1.5,a);
      if(T>=tDr){ const H=[330,640-62*1.6], u=Math.min(1,(T-tDr)/.4); c.save(); c.strokeStyle='#ff922b'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(H[0],H[1]+92*u); c.lineTo(...H); c.lineTo(H[0]+118*u,H[1]); c.stroke(); c.restore(); codeFA(c,H,[H[0],H[1]+1],[H[0]+1,H[1]],{t:36,u:(T-tDr-.2)/.4}); }
      if(T<tHo) et(c,T,tGy,'la gymnastique',528,72,70,ROSE); else if(T<tDr) et(c,T,tHo,'bien à l’horizontale',528,72,66,BLEU); else et(c,T,tDr,`un angle droit${NBSP}!`,528,72,68,VERT,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,270,[['1/4 de tour',cQ1],['+',cPu,J],['1/4 de tour',cQ2],['=',cQu],['?',cQu+.1,J]],96,{maxW:980});
      et(c,T,cQu,`quel angle${NBSP}?`,528,410,64,ROSE); margoGymAs87(c,T,528,690,.9,0); }
    else if(T>=r){ /* la moitié d'un angle droit : un angle aigu */
      ardoise(c); const V=[200,200], L=280;
      angleGymAs87(c,T,V,L,{bis:1,moitie:(T-rMo)/.5,feuille:T>=rPe?(T-rPe)/.4:0,carre:T>=rMo?0:1});
      margoGymAs87(c,T,900,500,1,45); if(T>=rAi) et(c,T,rAi,'angle aigu',640,300,60,VERT,1);
      bandeauAs87(c,T,[['la moitié',r],[':',r],[T>=rAi?'aigu':'?',r,T>=rAi?OK:J]],92);
      piegeTA(c,T,'B',80,580,['c’est l’angle entier'],rB,rOu,rJa+.3,{taille:64,r:40,maxW:880}); piegeTA(c,T,'C',80,672,['plus grand que l’angle entier'],rC,rGr,rIm+.3,{taille:64,r:40,maxW:880}); }
    else { /* l'angle droit des jambes, partagé en deux */
      ardoise(c); const V=[230,230], L=400, a=T<qMo?0:45*lisseAs87((T-qMo)/1);
      angleGymAs87(c,T,V,L,{bis:(T-qMo)/.6,egaux:T>=qEg?(T-qEg)/.4:0});
      margoGymAs87(c,T,890,640,1.25,a); et(c,T,qDr,'angle droit',860,250,58,BLEU); if(T>=qEg) et(c,T,qEg,'2 angles égaux',480,662,54,ORANGE);
      bandeauAs87(c,T,[['une moitié',qQu],[':',qQu],['?',qQu+.1,J]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Quel angle',qQu,mq('angle')),ph(`me reste-t-il${NBSP}?`,mq('me'),mq('reste-t-il'))],pause:pauseQ,
    choix:[['Un angle aigu','angle',2],['Un angle droit','angle',3],['Un angle obtus','angle',4]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('un angle aigu',mr('un'),mr('angle',2),rAi)],suite:[] };
  poserMiniature(outils,q+5,'Une moitié<br>d’angle droit ?',ardoiseMini([['Je baisse la jambe','#ffd43b'],[`de moitié${NBSP}:`],[`quel angle${NBSP}?`]],560,310));
  return { clips,FIN,titre:"La gymnaste",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
