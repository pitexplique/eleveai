/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 81 : « Le but en branches » (micro angle_droit), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-angle-droit-short.json.
   Un pré ; un but de foot fait de trois branches bien droites. Le coin d'une feuille colle dans le coin du but : combien mesure cet angle ?
   A 90°, B 180°, C 45° → A (180° = deux angles droits, 45° = la moitié). Je tire… but ! À toi : combien d'angles droits sur une porte ?
   Seul degré à retenir : 90°. Coins du but et de la feuille : angles droits exacts (contrôlés). Ceinture blanche. Suffixe DA81.
   ============================================================ */

const radDA81=d=>d*Math.PI/180, versDA81=(S,a,L)=>[S[0]+L*Math.cos(radDA81(a)),S[1]-L*Math.sin(radDA81(a))];
function droitDA81(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)>1e-9) throw new Error('angle dit droit = '+d+'°'); return true; }
function etiqDA81(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le COIN DE FEUILLE (dessin partagé du lot 9) : coin droit en S, bords vers a et a + 90 × sens */
function coinFeuilleDA81(c,S,a,sens,{L1=260,L2=200,z=1,lueurCoin=0,ombre=true}={}){ if(!(z>0)) return; const k=Math.min(1.06,z), t1=a*Math.PI/180, t2=(a+90*sens)*Math.PI/180;
  const u1=[Math.cos(t1),-Math.sin(t1)], u2=[Math.cos(t2),-Math.sin(t2)], P=(s1,s2)=>[S[0]+(u1[0]*s1+u2[0]*s2)*k,S[1]+(u1[1]*s1+u2[1]*s2)*k];
  if(Math.abs(u1[0]*u2[0]+u1[1]*u2[1])>1e-9) throw new Error('coinFeuille : coin pas droit');
  const bord=[P(0,0),P(L1,0)]; for(let i=1;i<=8;i++) bord.push(P(L1-(i%2)*10,L2*i/8*.98)); for(let i=7;i>=0;i--) bord.push(P(L1*i/8,L2-(i%2)*10));
  c.save(); if(ombre){ c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x+8,y+8):c.moveTo(x+8,y+8)); c.closePath(); c.fill(); }
  c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#a5d8ff'; c.lineWidth=2.5; for(let s=34;s<L2;s+=30){ c.beginPath(); c.moveTo(...P(0,s)); c.lineTo(...P(L1,s)); c.stroke(); } c.restore();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(0,L2*.9)); c.lineTo(...P(0,0)); c.lineTo(...P(L1*.9,0)); c.stroke();
  if(lueurCoin>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurCoin)})`; c.beginPath(); c.arc(...P(16,16),44,0,7); c.fill(); c.strokeStyle=`rgba(240,140,0,${Math.min(1,lueurCoin)})`; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(...P(70,0)); c.lineTo(...P(0,0)); c.lineTo(...P(0,70)); c.stroke(); }
  c.restore(); }
/* Le pré : ciel, collines, herbe rayée, fleurs */
function preDA81(c){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='#fff'; for(const [x,y] of [[140,80],[890,80]]){ for(const [a,b,r] of [[0,0,34],[38,-12,42],[80,0,32]]){ c.beginPath(); c.arc(x+a,y+b,r,0,7); c.fill(); } }
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,420); c.quadraticCurveTo(260,330,540,410); c.quadraticCurveTo(800,350,1056,400); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  for(let k=0;k<7;k++){ c.fillStyle=k%2?'#51cf66':'#69db7c'; c.fillRect(0,440+k*40,1056,40); }
  for(let k=0;k<12;k++){ const x=(k*257)%990+30, y=455+(k*83)%225;   /* fleurs à 24 du cadre au moins */ c.fillStyle=['#fff','#ffd43b','#f783ac'][k%3]; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); } }
/* Une BRANCHE bien droite de P à Q (écorce, nœuds) ; lueur = elle brille */
function brancheDA81(c,P,Q,{lw=26,lueur=0}={}){ c.save(); c.lineCap='round';
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=lw+22; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.stroke(); }
  c.strokeStyle='#5c3a1e'; c.lineWidth=lw+6; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=lw; c.stroke();
  const L=Math.hypot(Q[0]-P[0],Q[1]-P[1]), u=[(Q[0]-P[0])/L,(Q[1]-P[1])/L]; c.fillStyle='#5c3a1e'; for(const f of [.25,.6,.85]){ c.beginPath(); c.ellipse(P[0]+u[0]*L*f,P[1]+u[1]*L*f,6,4,Math.atan2(u[1],u[0]),0,7); c.fill(); }
  c.restore(); }
/* Le BALLON (cx, cy, r) */
function ballonDA81(c,x,y,r=34,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; const pent=(px,py,s)=>{ c.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.lineTo(px+s*Math.cos(a),py+s*Math.sin(a)); } c.closePath(); c.fill(); };
  pent(0,0,r*.32); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.save(); c.beginPath(); c.arc(0,0,r-2,0,7); c.clip(); pent(Math.cos(a)*r*.86,Math.sin(a)*r*.86,r*.3); c.restore(); } c.restore(); }

FILMS['angle-droit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.28,'01-question':18.095,'01b-reponse':12.51,'02-commentaire':7.135,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['angle-droit'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:56px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0("J'ai")-.08;
  /* le but : deux poteaux verticaux et une barre horizontale ; les coins du haut sont des angles droits exacts */
  const lw=26, G=[300,190], D=[860,190], BG=[300,600], BD=[860,600], CI=[G[0]+lw/2,G[1]+lw/2];   /* CI = le coin intérieur en haut à gauche */
  droitDA81(0,-90);   /* barre vers la droite (0°), poteau vers le bas (−90°) */

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA81(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ /* à toi : une porte rectangulaire vue de face */
      preDA81(c); et(mc('toi'),`À toi${NBSP}!`,528,66,50,ORANGE);
      if(T>=mc('porte')-.6){ const z=Math.min(1,zoom(T,mc('porte')-.6,.5)), x=420, y=130, w=230*z, h=420*z; c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+10,y+10,w,h); c.fillStyle='#b5835a'; c.strokeStyle='#6b3e1f'; c.lineWidth=8; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h);
        c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.strokeRect(x+30*z,y+36*z,w-60*z,h*.36); c.strokeRect(x+30*z,y+h*.5,w-60*z,h*.42); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+w-36*z,y+h*.5,12*z,0,7); c.fill(); }
      et(mc('droits'),`combien d'angles droits${NBSP}?`,528,640,46,ROSE,{lueur:1});   /* halo loin du bas et de la porte */
      tab.maj(); return; }
    preDA81(c);
    const enQ=T>=q, enR=T>=r, tb=m0('branches');
    /* l'accroche : les trois branches arrivent une à une */
    const vu=k=>enQ||T>=m0('but')+k*.35;
    if(vu(0)) brancheDA81(c,BG,[G[0],G[1]-lw/2],{lueur:!enQ&&T>=tb&&T<tb+.5?1:0});
    if(vu(1)) brancheDA81(c,BD,[D[0],D[1]-lw/2],{lueur:!enQ&&T>=tb+.3&&T<tb+.8?1:0});
    if(vu(2)) brancheDA81(c,[G[0]-lw/2,G[1]],[D[0]+lw/2,D[1]],{lueur:!enQ&&T>=tb+.6&&T<tb+1.1?1:0});
    /* le ballon, puis le tir */
    const tir=enR?entreE(T,mr('tire')-.1,mr('but')):0, bx=150+tir*550, by=370+tir*5+Math.sin(tir*Math.PI)*-90;
    if(!enQ){ ballonDA81(c,180,650,34); if(T>=m0('coins')){ for(const P of [CI,[D[0]-lw/2,D[1]+lw/2]]){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.arc(...P,46,0,7); c.fill(); } }
      et(m0('but'),'un but de foot',580,70,52,BLEU); et(m0('branches'),'3 branches',580,285,52,'#6b3e1f'); et(m0('droits'),['des coins',`bien droits${NBSP}?`],580,445,48,ROSE,{lueur:1});   /* entre les poteaux, loin des deux */ tab.maj(); return; }
    /* la question : le coin de la feuille glisse dans le coin du but, il colle */
    const pose=enR?1:douxE(entreE(T,mq('feuille')-.3,mq('colle')+.2));
    coinFeuilleDA81(c,[CI[0]+(1-pose)*140,CI[1]+(1-pose)*170],0,-1,{L1:230,L2:180,lueurCoin:(!enR&&T>=mq('parfaitement')&&T<mq('dans')+.8)||(enR&&T>=mr('droit')&&T<mr('Cent'))?1:0});
    if(!enR){ et(mq('colle'),'il colle !',700,330,52,VERT); if(T>=mq('angle')) rondNombreE(c,'?',640,470,56,{z:zoom(T,mq('angle'),.5),coul:ROSE,fond:'#fff'}); ballonDA81(c,150,370,34); tab.maj(); return; }
    /* la réponse : le petit carré, 90° ; 180° = deux angles droits ; 45° = la moitié */
    if(T>=mr('droit')) codeFA(c,CI,[CI[0]+100,CI[1]],[CI[0],CI[1]+100],{t:40,u:entreE(T,mr('droit'),mr('droit')+.5)});
    et(mr('quatre-vingt-dix'),'angle droit : 90°',540,80,52,VERT,{lueur:1});
    if(T>=mr('Cent')){ c.fillStyle=`rgba(255,255,255,${Math.min(1,(T-mr('Cent'))/.3)})`; c.beginPath(); c.roundRect(28,420,1000,276,24); c.fill();
      const S=[290,660]; droitDA81(0,90); droitDA81(90,180); c.strokeStyle='#212529'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(S[0]-200,S[1]); c.lineTo(S[0]+200,S[1]); c.stroke();
      /* un petit carré dans CHAQUE angle droit, séparés par le trait vertical (plein sur les carrés, pointillé au-dessus) */
      for(const sx of [1,-1]){ const g=11, t=40, x0=S[0]+sx*g+(sx<0?-t:0), y0=S[1]-5-t; c.fillStyle='rgba(255,201,201,.8)'; c.fillRect(x0,y0,t,t); c.strokeStyle=FA_CODE; c.lineWidth=5; c.lineJoin='miter'; c.strokeRect(x0,y0,t,t); }   /* deux carrés FERMÉS, à 8 px du trait vertical */
      c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(...S); c.lineTo(S[0],S[1]-56); c.stroke();
      c.setLineDash([12,9]); c.beginPath(); c.moveTo(S[0],S[1]-56); c.lineTo(S[0],S[1]-150); c.stroke(); c.setLineDash([]); c.fillStyle='#212529'; c.beginPath(); c.arc(...S,10,0,7); c.fill();
      et(mr('double'),'180° : 2 angles droits',290,462,40,ROUGE); }
    if(T>=mr('quarante-cinq')){ const S=[640,680]; c.setLineDash([12,9]); c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(...S); c.lineTo(S[0],S[1]-160); c.stroke(); c.setLineDash([]);
      c.strokeStyle='#212529'; c.lineWidth=10; c.lineCap='round'; for(const a of [0,45]){ c.beginPath(); c.moveTo(...S); c.lineTo(...versDA81(S,a,230)); c.stroke(); }
      c.fillStyle='#212529'; c.beginPath(); c.arc(...S,10,0,7); c.fill(); et(mr('moitié'),'45° : la moitié',800,462,40,ROUGE); }
    if(tir<1) ballonDA81(c,bx,by,34,tir*9);
    else { ballonDA81(c,700,375,30); et(mr('but'),'BUT !',700,270,56,ORANGE,{lueur:1}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Le'); const phraseQ=[qd('Le coin de ma feuille'),qd('colle parfaitement'),qd('dans le coin du but.'),qd('Combien mesure'),qd(`cet angle${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd.jusque("C'est"); const rep1=rd("C'est un angle"), rep2=rd('droit :'); const rep=[rep1,[rep2[0],mr('quatre-vingt-dix'),'droit : 90°',rep2[3].concat([mr('quatre-vingt-dix')])]];
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#51cf66"/>`+
    `<path d="M70 230V50H260V230" fill="none" stroke="#8a5a2b" stroke-width="18"/><path d="M79 59H189V139L179 149H79Z" fill="#fffdf5" stroke="#495057" stroke-width="4"/>`+
    `<circle cx="180" cy="205" r="22" fill="#fff" stroke="#212529" stroke-width="4"/></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de degrés&nbsp;?',miniC);
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'Le but en branches',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['90°','180°','45°']),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','A'),'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=mr('but')?g.fier():g.montre(); }
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
