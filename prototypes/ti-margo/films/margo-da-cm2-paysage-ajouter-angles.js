/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 84 : « Les caméras de l'agent de sécurité », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-ajouter-angles-paysage.json.
   Bakary : deux angles bord contre bord s'ajoutent ; le même deux fois = le double, trois fois = le triple ; 3 angles égaux remplissent l'équerre.
   Q1 : 3 caméras par angle droit, angle plat = 2 angles droits : A 5 (3 + 2), B 3 (un seul angle droit), C 6 → C.
   Q2 : un angle droit + un petit angle : A un angle droit, B plus grand que l'angle droit, C plus petit → B.
   Angles exacts (30°, 90°, 180°) sans aucun degré écrit. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DA84P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA84P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA84P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA84P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA84P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA84P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA84P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDA84P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA84P(c,txt,0,0,taille,'','',false); texteDA84P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul); }
/* Un texte ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA84P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(String(s)).width; if(trace){ c.fillStyle=coul; c.fillText(String(s),x,y); } c.restore(); return w; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains ; casquette = casquette d'agent ; badge = « SÉCURITÉ » sur la poitrine ; talkie = talkie-walkie dans la main droite */
function persoDA84P(c,x,yBas,s,{peau='#7a4a2a',haut='#243b6b',bas='#1b2a4a',chauss='#111',cheveux='#111',casquette=1,badge=1,talkie=1,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; c.beginPath(); c.roundRect(-52,-24,50,24,9); c.roundRect(2,-24,50,24,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  c.fillStyle='#111'; c.fillRect(-62,-200,124,16); c.fillStyle='#adb5bd'; c.fillRect(-10,-200,20,16);
  if(badge){ c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d00'; c.lineWidth=2; c.beginPath(); c.moveTo(-40,-350); c.lineTo(-22,-356); c.lineTo(-4,-350); c.lineTo(-8,-324); c.lineTo(-22,-316); c.lineTo(-36,-324); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-58,-298,116,26); c.font='900 19px "Segoe UI"'; c.fillStyle='#243b6b'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('SÉCURITÉ',0,-284); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    if(i&&talkie){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(mx-14,my-54,28,62,6); c.fill(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(mx+8,my-54); c.lineTo(mx+8,my-84); c.stroke(); c.fillStyle='#69db7c'; c.fillRect(mx-8,my-46,16,10); }
    c.fillStyle=peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(casquette){ c.fillStyle='#1b2a4a'; c.strokeStyle='#0b1324'; c.lineWidth=3; c.beginPath(); c.arc(0,-462,46,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-464,62,11,0,0,Math.PI); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-484,9,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-440,5,0,7); c.arc(14,-440,5,0,7); c.fill();
  c.strokeStyle='#3b1a08'; c.lineWidth=4; c.beginPath(); c.arc(0,-426,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Un SECTEUR d'angle : sommet S, de a1 à a2 degrés (0 = vers la droite, 90 = vers le haut), rayon r */
function secteurDA84P(c,S,a1,a2,r,{fond='rgba(116,192,252,.55)',trait='#1864ab',lw=6,cotes=1,pointille=0}={}){ const [x,y]=S, t1=-a1*Math.PI/180, t2=-a2*Math.PI/180;
  c.fillStyle=fond; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,t1,t2,true); c.closePath(); c.fill(); c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.lineCap='round'; if(pointille) c.setLineDash([16,12]);
  c.beginPath(); if(cotes){ c.moveTo(x,y); c.lineTo(x+r*Math.cos(t1),y+r*Math.sin(t1)); } c.arc(x,y,r,t1,t2,true); if(cotes) c.lineTo(x,y); c.stroke(); c.setLineDash([]); }
/* Le point du bord d'un secteur : sommet S, direction a degrés, à la distance d */
const ptDA84P=(S,a,d)=>[S[0]+d*Math.cos(-a*Math.PI/180),S[1]+d*Math.sin(-a*Math.PI/180)];
/* Une CAMÉRA de surveillance, vue de dessus, au point (x, y), tournée vers a degrés */
function cameraDA84P(c,x,y,a,s=1,coul='#495057'){ c.save(); c.translate(x,y); c.rotate(-a*Math.PI/180); c.scale(s,s); c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,13,0,7); c.fill(); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-8,-16,56,32,7); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.arc(50,0,10,0,7); c.fill(); c.stroke(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(8,-6,4,0,7); c.fill(); c.restore(); }
/* Le PLAN de la salle (feuille claire) */
function planDA84P(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
/* L'ANGLE PLAT = 2 ANGLES DROITS : un petit carré dans CHAQUE quart, séparés par le rayon vertical (plein sur les carrés) */
function deuxCarresDA84P(c,S,t,coul='#e67700'){ const g=6; c.save(); c.setLineDash([]); c.lineWidth=4; c.strokeStyle='#e03131'; c.fillStyle='rgba(250,82,82,.22)';
  for(const x0 of [S[0]+g,S[0]-g-t]){ c.beginPath(); c.rect(x0,S[1]-t-3,t,t); c.fill(); c.stroke(); } c.restore();
  c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.setLineDash([]); c.beginPath(); c.moveTo(...S); c.lineTo(S[0],S[1]-t-14); c.stroke(); }
/* L'angle dit droit doit faire 90° exact (contrôle au banc) */
function droitDA84P(a1,a2){ if(Math.abs(Math.abs(a2-a1)-90)>1e-9) throw new Error('angle dit droit = '+Math.abs(a2-a1)+'°'); }
/* Un petit MARQUEUR d'égalité : un arc court au rayon r dans le secteur a1 → a2 */
function egalDA84P(c,S,a1,a2,r,coul='#e8590c'){ c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.arc(S[0],S[1],r,-a1*Math.PI/180,-a2*Math.PI/180,true); c.stroke(); }

FILMS['ajouter-angles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.015,'01-ajouter':9.785,'02-doubler':7.475,'03-trois-font-droit':6.875,'04-question':18.275,'04b-reponse':12.365,'05-question':22.095,'05b-reponse':11.75,'06-appris':9.97,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ajouter':1.2,'02-doubler':1.2,'03-trois-font-droit':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ajouter-angles'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-ajouter'), m2=M('02-doubler'), m3=M('03-trois-font-droit'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Bakary')-.08;
  const BL={fond:'rgba(116,192,252,.6)',trait:'#1864ab'}, OR={fond:'rgba(255,192,120,.7)',trait:'#d9480f'}, JA={fond:'rgba(255,212,59,.75)',trait:'#e67700'};

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA84P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA84P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA84P(c,T,mA('bord'),'1. bord contre bord : j\'ajoute',-60,110,58,CRAIE.jaune,960);
      if(T>=mA('bord')){ const S=[960,190]; secteurDA84P(c,S,0,35,140,BL); secteurDA84P(c,S,35,75,140,OR); }
      ligneDA84P(c,T,mA('Deux'),'2. le même 2 fois : le double',-60,300,58,CRAIE.jaune,960);
      if(T>=mA('Deux')){ const S=[960,380]; secteurDA84P(c,S,0,30,140,BL); secteurDA84P(c,S,30,60,140,BL); egalDA84P(c,S,0,30,95); egalDA84P(c,S,30,60,95); }
      ligneDA84P(c,T,mA('Et'),'3. angle plat = 2 angles droits',-60,490,58,CRAIE.jaune,960);
      if(T>=mA('Et')){ const S=[1000,640]; secteurDA84P(c,S,0,90,120,JA); secteurDA84P(c,S,90,180,120,JA); deuxCarresDA84P(c,S,30); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const S=[190,540], R=280; planDA84P(c,-80,28,585,656); droitDA84P(40,130);
      /* les caméras d'abord : les secteurs passent dessus, le sommet reste visible */
      cameraDA84P(c,...S,85,1.1); if(T>=n2('ajoute')) cameraDA84P(c,S[0]+6,S[1]+4,25,1.1,'#d9480f');
      secteurDA84P(c,S,40,130,R,BL); codeFA(c,S,ptDA84P(S,40,1),ptDA84P(S,130,1),{t:38});
      if(T>=n2('ajoute')){ const lu=rep&&T>=p2('dépasse')&&T<p2('C')-.2; if(lu){ c.fillStyle='rgba(255,212,59,.5)'; c.beginPath(); c.moveTo(...S); c.arc(...S,R+8,-40*Math.PI/180,-8*Math.PI/180); c.closePath(); c.fill(); } secteurDA84P(c,S,10,40,R,OR); }
      c.fillStyle='#212529'; c.beginPath(); c.arc(...S,7,0,7); c.fill();
      if(!rep){ et(n2('droit'),'un angle droit',205,80,50,BLEU); et(n2('petit'),'+ un petit angle',205,172,50,ORANGE); et(n2('Que'),`ensemble${NBSP}?`,205,636,56,ROSE,{lueur:1}); }
      else { if(T>=r2+.3) equerreFA(c,...S,{a:40,sens:1,L1:270,L2:230,z:Math.min(1,(T-r2-.3)/.5)});
        et(p2('encore'),'droit + un peu',205,80,52,VERT,{lueur:T>=p2('encore')&&T<p2('C')-.3?1:0}); et(lettre('05b-reponse','C'),'✗ C : la petite caméra seule',205,175,44,ROUGE,{maxW:470}); et(lettre('05b-reponse','A'),"✗ A : oublie le petit angle",205,622,36,ROUGE,{maxW:560}); }   /* remontée : loin du bas de la feuille et de la caméra */
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const S=[205,530], R=250; planDA84P(c,-80,28,585,656);
      c.fillStyle='#868e96'; c.fillRect(-80,S[1],585,26); c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(-80,S[1],585,26);
      if(!rep){ c.save(); if(T>=n1('deux')) c.globalAlpha=.3; cameraDA84P(c,S[0],S[1]-2,90,1.1); c.restore(); secteurDA84P(c,S,0,180,R,{fond:'rgba(255,212,59,.35)',trait:'#e67700',cotes:0});
        if(T>=n1('deux')){ c.strokeStyle='#e67700'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.moveTo(...S); c.lineTo(S[0],S[1]-R); c.stroke(); c.setLineDash([]); deuxCarresDA84P(c,S,36); }
        et(n1('Trois'),'3 caméras : 1 angle droit',205,74,44,BLEU,{maxW:480}); et(n1('plat'),'angle plat = 2 angles droits',205,176,46,ORANGE,{maxW:480}); et(n1('Combien'),`combien de caméras${NBSP}?`,205,630,50,ROSE,{lueur:1,maxW:460}); }
      else { const tD=p1('Deux'), t3=p1('trois'), tc=p1('chacun'); c.save(); if(T>=tD) c.globalAlpha=.3; cameraDA84P(c,S[0],S[1]-2,90,1.1); c.restore();
        for(let k=0;k<6;k++){ const tk=k<3?t3+k*.2:tc+(k-3)*.2; if(T>=tk){ secteurDA84P(c,S,30*k,30*k+30,R,k<3?BL:OR); numDA84P(c,S,30*k+15,R*.72,String(k+1)); } }
        if(T<t3) secteurDA84P(c,S,0,180,R,{fond:'rgba(255,212,59,.35)',trait:'#e67700',cotes:0});
        if(T>=tD){ c.strokeStyle='#e67700'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.moveTo(...S); c.lineTo(S[0],S[1]-R); c.stroke(); c.setLineDash([]); deuxCarresDA84P(c,S,36); }
        c.fillStyle='#212529'; c.beginPath(); c.arc(...S,7,0,7); c.fill();
        const t6=p1('six'); fo([[p1('trois',2),'3'],[p1('fois'),' × '],[p1('deux',2),'2'],[t6,' = 6 caméras',VERT]],205,78,52,{lueur:T>=t6&&T<lettre('04b-reponse','A')-.3?1:0,maxW:580});
        et(lettre('04b-reponse','A'),'✗ A : 3 + 2',205,180,40,ROUGE); et(lettre('04b-reponse','B'),'✗ B : un seul angle droit',205,628,40,ROUGE,{maxW:520}); }   /* même taille visible : ✗ B n'est plus rétrécie */
    } else if(T>=l1){ /* la salle vue de dessus : ajouter, doubler, l'équerre */
      const S=[0,640], R=540; planDA84P(c,-80,28,680,656);
      c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; for(const [x,y,w,h] of [[260,520,180,46],[260,400,180,46],[450,250,46,180],[140,180,46,170],[470,580,90,50]]){ c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
      if(T<l2){ const J=m1; if(T>=J('deux')) secteurDA84P(c,S,0,40,R,BL); if(T>=J('deux')+.4) secteurDA84P(c,S,40,75,R,OR);
        if(T>=J('côté')){ const [x2,y2]=ptDA84P(S,40,R); c.strokeStyle='rgba(255,212,59,.95)'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(...S); c.lineTo(x2,y2); c.stroke(); }
        if(T>=J('grand')){ c.strokeStyle='#e8590c'; c.lineWidth=12; c.beginPath(); c.arc(...S,R*.42,0,-75*Math.PI/180,true); c.stroke(); }
        cameraDA84P(c,...S,20,1.2); if(T>=J('deux')+.4) cameraDA84P(c,S[0]+4,S[1]-4,57,1.2,'#d9480f');
        et(J('deux'),['2 caméras','au même endroit'],878,120,50,BLEU,{maxW:470}); et(J('côté'),'bord contre bord',878,265,50,ORANGE,{maxW:470}); et(J('grand'),['un plus','grand angle'],878,400,52,'#d9480f',{maxW:470}); et(J("j'ajoute"),["j'ajoute",'les angles'],878,580,56,VERT,{lueur:1,maxW:450}); }
      else { const J=m2, K=m3, n=T>=l3?3:T>=J('trois')?3:T>=J('deux')?2:1;
        for(let k=0;k<n;k++){ secteurDA84P(c,S,30*k,30*k+30,R,BL); egalDA84P(c,S,30*k,30*k+30,R*.36); }
        for(let k=0;k<n;k++) cameraDA84P(c,S[0]+3*k,S[1]-3*k,15+30*k,1.2);
        if(T<l3){ et(J('pareilles'),['2 caméras','pareilles'],890,115,50,BLEU,{maxW:470}); et(J('doublé'),'le double',890,250,62,VERT); et(J('pareilles',2),['3 caméras','pareilles'],890,410,50,BLEU,{maxW:470}); et(J('triplé'),'le triple',890,550,62,VERT); }
        else { const te=K('équerre'); if(T>=te) equerreFA(c,...S,{a:0,sens:1,L1:460,L2:400,z:Math.min(1,(T-te)/.5),lueurCoin:T>=K('droit')?1:0}); if(T>=K('droit')) codeFA(c,S,ptDA84P(S,0,1),ptDA84P(S,90,1),{t:52,u:Math.min(1,(T-K('droit'))/.5)});
          et(te,"l'équerre",890,150,62,BLEU); et(K('exactement'),['3 caméras','= 1 angle droit'],890,420,58,VERT,{lueur:T>=K('droit')?1:0,maxW:450}); }
      }
    } else { /* l'accroche : le magasin, la nuit */
      c.fillStyle='#1b2340'; c.fillRect(-120,0,1300,720); c.fillStyle='#2b3557'; c.fillRect(-120,0,1300,60);
      for(const [x,y] of [[560,240],[760,240],[960,240],[560,430],[760,430],[960,430]]){ c.fillStyle='#3d4a70'; c.fillRect(x,y,170,150); c.fillStyle='#52608a'; c.fillRect(x,y+70,170,8); c.fillRect(x,y+142,170,8); for(let k=0;k<5;k++){ c.fillStyle=['#a14d5c','#5c7f9e','#9e8a4a','#5c9e6b','#8a5c9e'][(k+x/40)%5|0]; c.fillRect(x+10+k*32,y+30,22,40); c.fillRect(x+14+k*32,y+102,18,40); } }
      /* la caméra au plafond et ce qu'elle voit */
      const C=[860,70], lu=T>=m0('angle'); c.fillStyle=lu?'rgba(255,212,59,.42)':'rgba(255,244,200,.2)'; c.beginPath(); c.moveTo(...C); c.lineTo(620,700); c.lineTo(1100,700); c.closePath(); c.fill(); if(lu){ c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.moveTo(620,700); c.lineTo(...C); c.lineTo(1100,700); c.stroke(); c.lineWidth=8; c.beginPath(); c.arc(...C,130,Math.atan2(630,-240),Math.atan2(630,240),true); c.stroke(); }
      c.fillStyle='#868e96'; c.fillRect(C[0]-6,40,12,22); c.save(); c.translate(C[0],C[1]+8); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-42,-12,84,40,10); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(0,26,15,0,7); c.fill(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(28,2,5,0,7); c.fill(); c.restore();
      /* le poste de surveillance */
      c.fillStyle='#5c3a1e'; c.fillRect(250,560,300,24); c.fillRect(268,584,18,108); c.fillRect(514,584,18,108);
      for(const [x,y] of [[270,440],[410,440],[340,330]]){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y,128,96,8); c.fill(); c.fillStyle='#74c0fc'; c.fillRect(x+8,y+8,112,80); c.fillStyle='#4c6ef5'; c.fillRect(x+14,y+56,40,26); c.fillStyle='#a5d8ff'; c.fillRect(x+64,y+20,46,30); } c.fillStyle='#212529'; c.fillRect(330,536,10,24); c.fillRect(470,536,10,24);
      const b=8*Math.sin(T*3); persoDA84P(c,130,690,.95,{mains:[[-74,-230],[58,-410+b]]});
      et(m0('Bakary'),'Bakary',70,90,56,BLEU); et(m0('agent'),'agent de sécurité',505,200,48,VERT,{maxW:500}); et(m0('caméras'),'des caméras',640,80,46,ORANGE); et(m0('angle'),'un angle',855,605,52,'#e67700',{lueur:1});   /* carte à gauche de la caméra ; « un angle » au large, entre les deux côtés du cône */
    }
    tab.maj();
  }
  const numDA84P=(c,S,a,r,txt)=>{ const [x,y]=ptDA84P(S,a,r); ecrire(c,txt,x,y,40,'#212529'); };

  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`3 caméras : 1${NBSP}angle${NBSP}droit.`,[n1('Trois'),n1('caméras'),n1('couvrent'),n1('un'),n1('angle'),n1('droit')]),phraseE(`Angle plat = 2${NBSP}angles${NBSP}droits.`,[n1('angle',2),n1('plat'),n1("c'est"),n1('deux'),n1('angles'),n1('droits')]),phraseE(`Combien de caméras pour 1 angle plat${NBSP}?`,[n1('Combien'),n1('de'),n1('caméras',2),n1('pour'),n1('un',3),n1('angle',3),n1('plat',2)])],['5','3','6'],[phraseE('3 × 2 = 6',[p1('trois',2),p1('fois'),p1('deux',2),p1('six'),p1('six')])]),
    question('05-question','05b-reponse','B',[phraseE('1 caméra : 1 angle droit.',[n2('Une'),n2('caméra'),n2('voit'),n2('un'),n2('angle'),n2('droit')]),phraseE(`Une autre : 1${NBSP}petit${NBSP}angle.`,[n2('une',2),n2('autre'),n2('avec'),n2('un',2),n2('petit'),n2('angle',2)]),phraseE(`Les${NBSP}2${NBSP}ensemble${NBSP}?`,[n2('ensemble')])],['un angle droit',`plus${NBSP}grand${NBSP}que l'angle${NBSP}droit`,`plus petit que l'angle${NBSP}droit`],[phraseE('droit + un peu',[p2('droit'),p2('et'),p2('un',2),p2('peu')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-trois-font-droit')-.3,'Ajouter<br>des angles&nbsp;!');
  return { clips,FIN,titre:"Les caméras de l'agent de sécurité",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
