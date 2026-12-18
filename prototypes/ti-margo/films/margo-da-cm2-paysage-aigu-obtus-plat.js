/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 85 : « Le fauteuil de la dentiste », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-aigu-obtus-plat-paysage.json.
   Salomé : l'angle entre l'assise et le dossier ; droit (90), aigu (55), obtus (130), plat (180).
   Q1 : dossier incliné, plus ouvert que le coin d'une feuille, pas couché (140) : A aigu, B obtus, C plat → B.
   Q2 : bras de la lampe plié, plus fermé que le coin d'une feuille (50) : A aigu, B obtus, C droit → A.
   Angles contrôlés dans le code (droit = 90 exact, aigu / obtus à 20 au moins de l'angle droit, plat aligné). Aucun degré écrit.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DA85P) ; coin de feuille recopié de la fille 2.
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA85P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA85P(c,s,0,0,q,'',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA85P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDA85P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA85P(c,txt,0,0,taille,'',false); texteDA85P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul); }
/* Un texte ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA85P(c,s,x,y,taille,coul,trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(String(s)).width; if(trace){ c.fillStyle=coul; c.fillText(String(s),x,y); } c.restore(); return w; }
/* La DENTISTE, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; blouse blanche, masque baissé sous le menton */
function dentisteDA85P(c,x,yBas,s,{peau='#e0ac69',cheveux='#5a3214',mains=[[-74,-250],[74,-250]],pied=0}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,110,30); c.fill();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200+pied,38,186-pied,10); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-52,-24,50,24,9); c.roundRect(2,-24+pied,50,24,9); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.roundRect(-66,-385,132,250,26); c.fill(); c.stroke();
  c.strokeStyle='#ced4da'; c.beginPath(); c.moveTo(0,-370); c.lineTo(0,-140); c.moveTo(-30,-385); c.lineTo(0,-330); c.lineTo(30,-385); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(28,-330,24,32,4); c.fill(); c.fillStyle='#e03131'; c.fillRect(34,-344,4,22); c.fillStyle='#ffd43b'; c.fillRect(42,-340,4,18);
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='#ced4da'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=26; c.stroke();
    c.fillStyle='#a5d8ff'; c.beginPath(); c.arc(mx,my,18,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  /* le masque baissé, sous le menton, ses élastiques vers les oreilles */
  c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(-30,-400); c.lineTo(-42,-440); c.moveTo(30,-400); c.lineTo(42,-440); c.stroke();
  c.fillStyle='#99e9f2'; c.strokeStyle='#3bc9db'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-414,64,30,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-404); c.lineTo(26,-404); c.moveTo(-26,-394); c.lineTo(26,-394); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-448,5,0,7); c.arc(14,-448,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-434,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* LE FAUTEUIL de profil : S = l'articulation (le sommet), l'assise vers la droite (0), le dossier vers « a » degrés ; Ls, Ld = longueurs ;
   les deux côtés de l'angle sont tracés en foncé SUR les coussins, depuis S. pied = la colonne et le socle (sol à yS) */
function fauteuilDA85P(c,S,a,{Ls=300,Ld=260,pied=1,yS=null,traits=1}={}){ const t=-a*Math.PI/180, D=[S[0]+Ld*Math.cos(t),S[1]+Ld*Math.sin(t)], E=[S[0]+Ls,S[1]];
  c.save(); c.lineCap='round'; c.lineJoin='round';
  if(pied){ const xp=S[0]+Ls*.45, y0=yS||S[1]+150; c.fillStyle='#868e96'; c.fillRect(xp-16,S[1]+20,32,y0-S[1]-30); c.fillStyle='#495057'; c.beginPath(); c.roundRect(xp-90,y0-16,180,22,8); c.fill(); }
  c.strokeStyle='#1971c2'; c.lineWidth=50; c.beginPath(); c.moveTo(...S); c.lineTo(...E); c.stroke(); c.beginPath(); c.moveTo(...S); c.lineTo(...D); c.stroke();
  c.strokeStyle='#4dabf7'; c.lineWidth=38; c.beginPath(); c.moveTo(...S); c.lineTo(...E); c.stroke(); c.beginPath(); c.moveTo(...S); c.lineTo(...D); c.stroke();
  c.fillStyle='#1971c2'; c.beginPath(); c.arc(D[0]+18*Math.cos(t),D[1]+18*Math.sin(t),30,0,7); c.fill();
  if(traits){ c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(...D); c.lineTo(...S); c.lineTo(...E); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(...S,9,0,7); c.fill(); }
  c.restore(); return {D,E}; }
/* UN COIN DE FEUILLE (recopié de la fille 2) : coin droit en S, un bord vers « a » degrés (long L1), l'autre vers a + 90 × sens (long L2) */
function coinFeuilleDA85P(c,S,a,sens,{L1=260,L2=200,z=1,lueurCoin=0,ombre=true}={}){ if(!(z>0)) return; const k=Math.min(1.06,z), t1=a*Math.PI/180, t2=(a+90*sens)*Math.PI/180;
  const u1=[Math.cos(t1),-Math.sin(t1)], u2=[Math.cos(t2),-Math.sin(t2)], P=(s1,s2)=>[S[0]+(u1[0]*s1+u2[0]*s2)*k,S[1]+(u1[1]*s1+u2[1]*s2)*k];
  if(Math.abs(u1[0]*u2[0]+u1[1]*u2[1])>1e-9) throw new Error('coinFeuille : coin pas droit');
  const bord=[P(0,0),P(L1,0)]; for(let i=1;i<=8;i++) bord.push(P(L1-(i%2)*10,L2*i/8*.98)); for(let i=7;i>=0;i--) bord.push(P(L1*i/8,L2-(i%2)*10));
  c.save(); if(ombre){ c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x+8,y+8):c.moveTo(x+8,y+8)); c.closePath(); c.fill(); }
  c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#a5d8ff'; c.lineWidth=2.5; for(let s=34;s<L2;s+=30){ c.beginPath(); c.moveTo(...P(0,s)); c.lineTo(...P(L1,s)); c.stroke(); } c.restore();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(0,L2*.9)); c.lineTo(...P(0,0)); c.lineTo(...P(L1*.9,0)); c.stroke();
  if(lueurCoin>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurCoin)})`; c.beginPath(); c.arc(...P(16,16),44,0,7); c.fill(); c.strokeStyle=`rgba(240,140,0,${Math.min(1,lueurCoin)})`; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(...P(70,0)); c.lineTo(...P(0,0)); c.lineTo(...P(0,70)); c.stroke(); }
  c.restore(); }
/* CONTRÔLES (recopiés de la fille 2) */
function droitDA85P(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)>1e-9) throw new Error('angle dit droit = '+d+'°'); return true; }
function pasDroitDA85P(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)<20) throw new Error('angle aigu/obtus trop proche du droit : '+d+'°'); return d; }
const versDA85P=(S,a,L)=>[S[0]+L*Math.cos(a*Math.PI/180),S[1]-L*Math.sin(a*Math.PI/180)];
/* L'arc qui marque l'ouverture d'un angle, de a1 à a2 degrés, rayon r */
function arcDA85P(c,S,a1,a2,r,coul='#ffd43b',fond='rgba(255,212,59,.35)'){ c.fillStyle=fond; c.beginPath(); c.moveTo(...S); c.arc(...S,r,-a1*Math.PI/180,-a2*Math.PI/180,true); c.closePath(); c.fill(); c.strokeStyle=coul; c.lineWidth=7; c.beginPath(); c.arc(...S,r,-a1*Math.PI/180,-a2*Math.PI/180,true); c.stroke(); }
/* Un trait en pointillés de S vers « a » degrés (un repère) */
function repereDA85P(c,S,a,L,coul='#f8f9fa'){ c.strokeStyle=coul; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(...S); c.lineTo(...versDA85P(S,a,L)); c.stroke(); c.setLineDash([]); }
/* LA LAMPE de la dentiste : le coude en S ; le bras du bas vers a1 (jusqu'à la pince), le bras du haut vers a2 (jusqu'à la tête de lampe) */
function lampeDA85P(c,S,a1,a2,L1,L2){ const P=versDA85P(S,a1,L1), Q=versDA85P(S,a2,L2); c.save(); c.lineCap='round';
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(P[0]-22,P[1]-10,44,44,8); c.fill(); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=26; c.beginPath(); c.moveTo(...P); c.lineTo(...S); c.lineTo(...Q); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(...P); c.lineTo(...S); c.lineTo(...Q); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(...S,16,0,7); c.fill();
  c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(Q[0]-58,Q[1]+34); c.quadraticCurveTo(Q[0],Q[1]-50,Q[0]+58,Q[1]+34); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(Q[0],Q[1]+34,48,10,0,0,7); c.fill(); c.restore(); }

FILMS['aigu-obtus-plat']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.12,'01-droit-aigu':8.63,'02-obtus':6.685,'03-plat':8.01,'04-question':19.64,'04b-reponse':12.345,'05-question':16.99,'05b-reponse':12.91,'06-appris':9.295,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-droit-aigu':1.2,'02-obtus':1.2,'03-plat':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['aigu-obtus-plat'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-droit-aigu'), m2=M('02-obtus'), m3=M('03-plat'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Salomé')-.08;
  /* les angles du film, contrôlés */
  const AIGU=55, OBTUS=130, Q1=140, LAMPE=[-20,30]; droitDA85P(0,90); pasDroitDA85P(0,AIGU); pasDroitDA85P(0,OBTUS); pasDroitDA85P(0,Q1); pasDroitDA85P(...LAMPE);
  const anim=(T,t0,a0,a1,d=1)=>T<t0?a0:T>t0+d?a1:a0+(a1-a0)*(.5-.5*Math.cos(Math.PI*(T-t0)/d));

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA85P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris : du plus fermé au plus ouvert */
      const y=400, L=150, liste=[[0,AIGU,'aigu',mA('aigu'),20],[0,90,'droit',mA('droit'),320],[0,OBTUS,'obtus',mA('obtus'),640],[0,180,'plat',mA('plat'),990]];
      ligneDA85P(c,T,mA('Du'),'du plus fermé  →  au plus ouvert',-60,110,60,CRAIE.jaune,1150);
      for(const [a1,a2,nom,t,x] of liste){ if(T<t) continue; const S=[x,y]; arcDA85P(c,S,a1,a2,62); c.strokeStyle='#f8f9fa'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(...versDA85P(S,a2,L)); c.lineTo(...S); c.lineTo(...versDA85P(S,a1,L)); c.stroke(); if(nom==='droit') codeFA(c,S,versDA85P(S,0,1),versDA85P(S,90,1),{t:32}); et(t,nom,nom==='plat'?x:x+60,y+90,56,nom==='droit'?BLEU:VERT); }
      et(mA('compare'),"je compare avec le coin d'une feuille",528,630,54,ORANGE,{maxW:1150});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : le bras de la lampe */
      const S=[50,405]; lampeDA85P(c,S,...LAMPE,300,290); arcDA85P(c,S,...LAMPE,80);
      if(T>=n2('fermé')) coinFeuilleDA85P(c,S,LAMPE[0],1,{L1:250,L2:190,z:Math.min(1,(T-n2('fermé'))/.5),lueurCoin:rep&&T>=p2('fermé')?1:0});
      if(T>=n2('fermé')){ c.strokeStyle='#212529'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(...versDA85P(S,LAMPE[1],290)); c.lineTo(...S); c.stroke(); }
      if(!rep){ et(n2('plié'),'le bras est plié',205,50,44,BLEU); et(n2('fermé'),["plus fermé que le coin","d'une feuille"],205,152,38,ORANGE,{maxW:560}); et(n2('Comment'),`comment est-il${NBSP}?`,205,650,52,ROSE,{lueur:1,maxW:560}); }
      else { et(p2('aigu'),["aigu : plus petit","que l'angle droit"],205,110,46,VERT,{lueur:T<p2('Obtus')-.3?1:0,maxW:560}); et(p2('Obtus'),'✗ obtus : plus ouvert',205,596,42,ROUGE,{maxW:560}); et(p2('droit',2),'✗ droit : la feuille collerait',205,670,40,ROUGE,{maxW:560}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : le dossier incliné */
      const S=[300,480]; fauteuilDA85P(c,S,Q1,{Ls:200,Ld:330,yS:590});
      if(!rep){ arcDA85P(c,S,0,Q1,70);
        if(T>=n1('ouvert')){ coinFeuilleDA85P(c,S,0,1,{L1:190,L2:230,z:Math.min(1,(T-n1('ouvert'))/.5)}); c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(...versDA85P(S,Q1,330)); c.lineTo(...S); c.stroke(); }
        if(T>=n1('coin')){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.moveTo(...S); c.arc(...S,230,-90*Math.PI/180,-Q1*Math.PI/180,true); c.closePath(); c.fill(); }
        et(n1('ouvert'),["plus ouvert que le coin","d'une feuille"],205,80,40,ORANGE,{maxW:560}); et(n1('couché'),'pas couché',230,185,48,BLEU); et(n1('Comment'),`comment est cet angle${NBSP}?`,205,655,46,ROSE,{lueur:1,maxW:510}); }
      else { if(T>=p1('droit')) repereDA85P(c,S,90,250,'#74c0fc'); if(T>=p1('plat')) repereDA85P(c,S,180,370,'#b2f2bb'); arcDA85P(c,S,0,Q1,70);
        if(T>=p1('droit')){ codeFA(c,S,versDA85P(S,0,1),versDA85P(S,90,1),{t:30}); ecrire(c,'droit',S[0]+70,S[1]-215,40,'#74c0fc'); } if(T>=p1('plat')) ecrire(c,'plat',S[0]-300,S[1]+40,40,'#b2f2bb');
        et(p1('obtus'),'droit < obtus < plat',205,80,50,VERT,{lueur:T<p1('Un')-.3?1:0,maxW:560}); et(p1('aigu'),'✗ aigu : plus fermé',230,178,44,ROUGE,{maxW:560}); et(p1('tout'),'✗ plat : tout couché',205,665,44,ROUGE,{maxW:560}); }
    } else if(T>=l1){ /* le fauteuil de profil : droit, aigu, obtus, plat */
      const S=[300,470]; let a=90, nom='', col=VERT;
      if(T<l2){ a=anim(T,m1('referme'),90,AIGU); } else if(T<l3){ a=anim(T,m2('part'),90,OBTUS); } else a=anim(T,m3('couché')-.6,OBTUS,180,1.2);
      if(T>=l2&&T<l3&&T>=m2('droit')||(T<l2&&T>=m1('referme'))) repereDA85P(c,S,90,280,'#74c0fc');
      fauteuilDA85P(c,S,a,{Ls:400,Ld:330,yS:690}); arcDA85P(c,S,0,a,80);
      if(T<l2&&a===90&&T>=m1('droit')) codeFA(c,S,versDA85P(S,0,1),versDA85P(S,90,1),{t:40});
      if(T<l2){ et(m1('droit',2),'angle droit',960,140,60,BLEU); et(m1('aigu'),'aigu',960,330,72,VERT); et(m1('petit'),["plus petit que","l'angle droit"],960,500,50,'#212529',{maxW:390}); }
      else if(T<l3){ et(m2('obtus'),'obtus',960,200,72,VERT); et(m2('grand'),["plus grand que","l'angle droit"],960,400,50,'#212529',{maxW:390}); }
      else { et(m3('ligne'),'une même ligne',900,170,54,BLEU,{maxW:470}); et(m3('plat'),'angle plat',900,320,66,VERT,{lueur:1}); if(T>=m3('ligne')){ c.strokeStyle='rgba(255,212,59,.6)'; c.lineWidth=18; c.beginPath(); c.moveTo(S[0]-350,S[1]); c.lineTo(S[0]+420,S[1]); c.stroke(); } }
    } else { /* l'accroche : le cabinet */
      c.fillStyle='#e3fafc'; c.fillRect(-120,0,1300,720); c.fillStyle='#c5f6fa'; c.fillRect(-120,560,1300,160); c.fillStyle='#fff'; c.strokeStyle='#99e9f2'; c.lineWidth=6; c.beginPath(); c.rect(-60,60,240,180); c.fill(); c.stroke(); c.beginPath(); c.moveTo(60,60); c.lineTo(60,240); c.moveTo(-60,150); c.lineTo(180,150); c.stroke();
      c.strokeStyle='#adb5bd'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(560,0); c.lineTo(560,110); c.lineTo(470,190); c.stroke(); c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(470,210,60,26,0,0,7); c.fill(); c.stroke();
      const S=[360,450], a=125+22*Math.sin(T*1.6); fauteuilDA85P(c,S,a,{Ls:300,Ld:250,yS:640,traits:T>=m0('angle')});
      if(T>=m0('angle')) arcDA85P(c,S,0,a,80);
      dentisteDA85P(c,880,690,.92,{mains:[[-84,-250],[80,-250]],pied:14+10*Math.sin(T*1.6)}); c.fillStyle='#495057'; c.beginPath(); c.roundRect(860,672,70,18,5); c.fill();
      et(m0('Salomé'),'Salomé',300,70,58,BLEU); et(m0('dentiste'),'dentiste',640,70,56,VERT); et(m0('angle'),'un angle',180,560,56,ORANGE,{lueur:1});
    }
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[phraseE("Plus ouvert que le coin d'une feuille,",[n1('plus'),n1('ouvert'),n1('que'),n1('le',2),n1('coin'),n1("d'une"),n1('feuille')]),phraseE('mais pas couché.',[n1('mais'),n1('pas'),n1('couché')]),phraseE('Comment est',[n1('Comment'),n1('est',2)]),phraseE(`cet angle${NBSP}?`,[n1('cet'),n1('angle')])],['aigu','obtus','plat'],[phraseE('Entre droit',[p1('Plus'),p1('droit')]),phraseE(`et plat${NBSP}: obtus.`,[p1('mais'),p1('plat'),p1('obtus')])]),
    question('05-question','05b-reponse','A',[phraseE('Le bras de la lampe',[n2('Le'),n2('bras'),n2('de'),n2('la'),n2('lampe')]),phraseE('est plié.',[n2('est'),n2('plié')]),phraseE("Plus fermé que le coin d'une feuille.",[n2('plus'),n2('fermé'),n2('que'),n2('le',2),n2('coin'),n2("d'une"),n2('feuille')]),phraseE(`Comment est-il${NBSP}?`,[n2('Comment'),n2('est-il')])],['aigu','obtus','droit'],[phraseE('Plus fermé : aigu.',[p2('plus'),p2('fermé'),p2('il',2),p2('aigu')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-plat')-.3,'Aigu, obtus<br>ou plat&nbsp;?');
  return { clips,FIN,titre:"Le fauteuil de la dentiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
