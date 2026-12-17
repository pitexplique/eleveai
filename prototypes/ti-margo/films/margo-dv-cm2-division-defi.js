/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 37 : « Les pélicans », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-defi-short.json.
   5 pélicans, 135 poissons, 9 par repas : combien de repas chacun ? A 15, B 27, C 3 → C (135 ÷ 5 = 27, puis 27 ÷ 9 = 3). À toi : 6 repas chacun.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DV37).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV37(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV37(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Un PÉLICAN qui flotte, (x, y) = la ligne d'eau, ≈ 210 px de haut à s = 1 ; d = 1 vers la droite */
function pelicanDV37(c,x,y,s,T,{d=1,poisson=0,lueur=0}={}){ c.save(); c.translate(x,y+Math.sin(T*1.5+x*.02)*4); c.scale(d*s,s); c.lineJoin='round'; c.lineCap='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(10,-82,100,112,0,0,7); c.fill(); }
  c.strokeStyle='#5c636a'; c.lineWidth=4; c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-92,-58); c.quadraticCurveTo(-60,-74,-20,-72); c.quadraticCurveTo(52,-70,58,-22); c.quadraticCurveTo(44,10,-12,10); c.quadraticCurveTo(-70,8,-92,-58); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e3e7ea'; c.beginPath(); c.moveTo(-84,-56); c.quadraticCurveTo(-30,-74,22,-46); c.quadraticCurveTo(0,-14,-44,-20); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-92,-58); c.lineTo(-58,-46); c.lineTo(-52,-32); c.closePath(); c.fill();
  for(const [k,e] of [['#5c636a',34],['#f8f9fa',27]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(36,-38); c.bezierCurveTo(70,-78,-2,-98,18,-150); c.stroke(); } c.strokeStyle='#5c636a'; c.lineWidth=4; c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(24,-160,23,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffa94d'; c.beginPath(); c.moveTo(42,-156); c.quadraticCurveTo(58,-96,104,-106); c.lineTo(128,-122); c.closePath(); c.fill(); c.stroke(); if(poisson){ c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(82,-132,26,9,.3,0,7); c.fill(); c.stroke(); } c.fillStyle='#f76707'; c.beginPath(); c.moveTo(40,-172); c.lineTo(134,-124); c.lineTo(126,-114); c.lineTo(42,-153); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(30,-164,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(32,-164,5,0,7); c.fill(); c.strokeStyle='#5c636a'; c.lineWidth=5; c.beginPath(); c.moveTo(6,-176); c.lineTo(-12,-182); c.moveTo(4,-168); c.lineTo(-14,-168); c.stroke(); c.restore();
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-82*s,y+14*s); c.quadraticCurveTo(x,y+26*s,x+74*s,y+14*s); c.stroke(); }
/* Un POISSON, (x, y) = le centre, L */
function poissonDV37(c,x,y,L,k=0,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(k%2?-L/100:L/100,L/100); c.fillStyle=['#ced4da','#a5b4c4','#8fc3ea'][k%3]; c.strokeStyle='#2b4257'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-28,0); c.lineTo(-50,-19); c.lineTo(-44,0); c.lineTo(-50,19); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(6,0,42,19,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(32,-4,4,0,7); c.fill(); c.restore(); }
/* Un REPAS : une assiette et 9 poissons, (x, y) = le centre, w */
function repasDV37(c,x,y,w,{lueur=0}={}){ const h=w*.56; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.ellipse(x,y,w/2+12,h/2+12,0,0,7); c.fill(); } c.fillStyle='#fff'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,w/2,h/2,0,0,7); c.fill(); c.stroke(); for(let k=0;k<9;k++) poissonDV37(c,x+((k%3)-1)*w*.235,y+(Math.floor(k/3)-1)*h*.24,w*.2,k*2); }
/* La LAGUNE : ciel, île, palmiers, eau à yE */
function laguneDV37(c,T,yE=300){ c.fillStyle='#bfe9ff'; c.fillRect(0,0,1056,yE+5); c.fillStyle='#8ccf9a'; c.beginPath(); c.moveTo(0,yE); c.quadraticCurveTo(150,yE-70,360,yE); c.moveTo(700,yE); c.quadraticCurveTo(900,yE-80,1056,yE-20); c.lineTo(1056,yE); c.fill(); const g=c.createLinearGradient(0,yE,0,720); g.addColorStop(0,'#63d4cf'); g.addColorStop(1,'#1c8fb0'); c.fillStyle=g; c.fillRect(0,yE,1056,720); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<16;k++){ const a=((k*167+T*14)%1200)-80, b=yE+26+(k*61)%Math.max(40,690-yE); c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+26,b-9,a+52,b); c.stroke(); } }

FILMS['division-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.165,'01-question':15.78,'01b-reponse':14.73,'02-commentaire':7.705,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-defi'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Cinq')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV37(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV37(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ laguneDV37(c,T,230); for(let k=0;k<5;k++) pelicanDV37(c,95+k*203,395,.97,T,{poisson:T>=m0('pêché')}); if(T>=m0('cent')){ let i=0; [25,23,21,19,17,15,15].forEach((n,j)=>{ for(let k=0;k<n;k++,i++) poissonDV37(c,XG+(k-(n-1)/2)*38+Math.sin(i*7)*3,690-j*24+Math.cos(i*5)*3,42,i,Math.sin(i*3)*.25); }); }
      et(m0('pélicans'),'5 pélicans',250,75,62,BLEU); et(m0('cent'),T>=m0('poissons')?'135 poissons':'135',740,75,66,ROSE,{lueur:1}); et(m0('autant'),'autant chacun',XG,470,50,ORANGE); tab.maj(); return; }
    if(T>=com){ laguneDV37(c,T,180); for(let k=0;k<5;k++) pelicanDV37(c,95+k*203,400,.97,T); et(mc('toi'),`À toi${NBSP}!`,XG,68,58,ORANGE); if(T>=mc('six')) for(let k=0;k<5;k++){ repasDV37(c,108+k*210,485,150); et(mc('six'),'6 repas',108+k*210,564,42,BLEU); } et(mc('repas'),'1 repas = 9 poissons',XG,165,52,ORANGE); et(mc('repas'),`combien de poissons en tout${NBSP}?`,XG,660,56,ROSE,{lueur:1,maxW:900}); tab.maj(); return; }
    if(!enR){ laguneDV37(c,T,150); for(let k=0;k<5;k++) pelicanDV37(c,92+k*135,375,.68,T); et(q,'135 poissons pour 5 pélicans',XG,68,56,BLEU); if(T>=mq('neuf')) repasDV37(c,895,335,270); et(mq('neuf'),'1 repas = 9 poissons',690,500,54,ORANGE); et(mq('Combien'),`chaque pélican : ? repas`,XG,640,58,ROSE,{lueur:1,maxW:900}); tab.maj(); return; }
    laguneDV37(c,T,130); const t27=mr('vingt-sept'), tv=mr('Vingt-sept',2), t3=mr('trois'), tX=mr('compte')-.2;
    fo([[mr('Cent'),'135'],[mr('divisé'),' ÷ '],[mr('cinq'),'5'],[t27,' = 27 poissons chacun',ORANGE]],XG,62,62,{maxW:1010}); for(let k=0;k<5;k++){ pelicanDV37(c,112+k*203,262,.72,T,{lueur:T>=t27&&T<tv?1:0}); if(T>=t27) et(t27,'27',104+k*203,312,44,ORANGE); }
    fo([[tv,'27'],[mr('divisé',2),' ÷ '],[mr('neuf'),'9'],[t3,' = 3 repas',VERT]],XG,415,74,{lueur:T>=t3&&T<tX?1:0}); if(T>=mr('neuf')) for(let k=0;k<3;k++) if(T>=mr('neuf')+k*.2) repasDV37(c,255+k*273,545,205,{lueur:T>=t3&&T<tX?1:0});
    et(tX,'✗ A : repas des 5 ensemble',270,667,44,ROUGE,{maxW:510}); et(mr("s'arrête")-.2,'✗ B : étape 2 oubliée',800,667,41,ROUGE,{maxW:490});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('9 poissons par repas.',[mq('neuf'),mq('poissons'),mq('par'),mq('repas')])]; qd.jusque('Combien'); phraseQ.push(qd('Combien de repas'),qd(`pour chaque pélican${NBSP}?`));
  const rep=[phraseE('27 ÷ 9 = 3 repas',[mr('Vingt-sept',2),mr('divisé',2),mr('neuf'),mr('trois'),mr('trois'),mr('repas')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`135 poissons,<br>5 pélicans${NBSP}!`,ardoiseMini([["135 ÷ 5","#ffd43b"],["puis ÷ 9","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les pélicans",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["15","27","3"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','C'),'C !']],reponse:rep,suite:[] },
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
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
