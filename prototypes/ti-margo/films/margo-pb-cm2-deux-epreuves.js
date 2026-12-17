/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 57 : « Pierre, feuille, ciseaux », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-deux-epreuves-short.json.
   Égalité : A 1 sur 9, B 3 sur 9, C 1 sur 6 → B (tableau 3 × 3, la diagonale). Jamais de fraction. À toi : la chance que je gagne (3 sur 9).
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB57).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB57(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB57(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoPB57(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Les trois SIGNES, (x, y) = le centre, ≈ 100 × 100 à s = 1 ; k = 0 pierre, 1 feuille, 2 ciseaux */
function signePB57(c,k,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; if(k===0){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-44,22); c.lineTo(-36,-16); c.lineTo(-8,-36); c.lineTo(28,-28); c.lineTo(46,6); c.lineTo(36,32); c.lineTo(-28,36); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#dee2e6'; c.lineWidth=5; c.beginPath(); c.moveTo(-24,-10); c.lineTo(-4,-23); c.stroke(); }
  else if(k===1){ c.rotate(.08); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-34,-46); c.lineTo(18,-46); c.lineTo(34,-28); c.lineTo(34,46); c.lineTo(-34,46); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#74c0fc'; c.lineWidth=4; c.beginPath(); for(const b of [-18,0,18]){ c.moveTo(-22,b); c.lineTo(22,b); } c.stroke(); }
  else { for(const d of [-1,1]){ c.save(); c.scale(d,1); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-4,8); c.lineTo(18,-50); c.lineTo(25,-42); c.lineTo(8,14); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=9; c.beginPath(); c.arc(-20,32,14,0,7); c.stroke(); c.restore(); } c.fillStyle='#495057'; c.beginPath(); c.arc(0,6,5,0,7); c.fill(); } c.restore(); }
/* Le RATON LAVEUR debout, (x, yBas) = ses pieds, ≈ 250 à s = 1 ; il regarde à gauche (dir = -1) */
function ratonPB57(c,x,yBas,s,{dir=-1,t=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s); c.lineJoin='round'; c.lineCap='round'; const G='#8d949b', F='#343a40', CL='#e9ecef';
  for(let k=0;k<7;k++){ const a=k/6, px=-38-70*a, py=-38-72*a*a-Math.sin(t*1.8)*8*a; c.fillStyle=k%2?F:G; c.beginPath(); c.arc(px,py,22-3*a,0,7); c.fill(); }
  c.fillStyle=F; for(const q of [-18,18]){ c.beginPath(); c.roundRect(q-13,-40,26,38,9); c.fill(); c.beginPath(); c.ellipse(q+6,-5,21,8,0,0,7); c.fill(); } c.strokeStyle=F; c.lineWidth=15; c.beginPath(); c.moveTo(-24,-122); c.quadraticCurveTo(-58,-100,-44,-72); c.stroke();
  c.fillStyle=G; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-88,42,58,0,0,7); c.fill(); c.stroke(); c.fillStyle=CL; c.beginPath(); c.ellipse(10,-82,24,42,0,0,7); c.fill();
  for(const q of [-32,36]){ c.fillStyle=G; c.beginPath(); c.arc(q,-212,17,0,7); c.fill(); c.stroke(); c.fillStyle=F; c.beginPath(); c.arc(q,-210,8,0,7); c.fill(); } c.fillStyle=G; c.beginPath(); c.ellipse(2,-174,56,44,0,0,7); c.fill(); c.stroke(); c.fillStyle=CL; c.beginPath(); c.ellipse(6,-190,40,15,0,0,7); c.fill(); c.beginPath(); c.ellipse(12,-152,30,18,0,0,7); c.fill();
  c.fillStyle=F; for(const q of [-18,30]){ c.beginPath(); c.ellipse(q,-176,19,13,q<0?-.35:.35,0,7); c.fill(); } for(const q of [-16,30]){ c.fillStyle='#fff'; c.beginPath(); c.arc(q,-177,8,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(q+2,-177,4.5,0,7); c.fill(); } c.fillStyle='#111'; c.beginPath(); c.ellipse(14,-160,8,6,0,0,7); c.fill(); c.strokeStyle='#111'; c.lineWidth=3.5; c.beginPath(); c.arc(14,-152,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.strokeStyle=F; c.lineWidth=15; c.beginPath(); c.moveTo(24,-118); c.quadraticCurveTo(52,-104,62,-122); c.stroke(); c.restore(); }
/* La CLAIRIÈRE */
function clairierePB57(c,yS=420){ c.fillStyle='#cfeaff'; c.fillRect(0,0,1056,yS); for(const [x,r] of [[40,120],[230,90],[430,105],[640,95],[840,110],[1020,125]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-14,yS-240,28,260); c.fillStyle='#5fb35a'; for(const [a,b,k] of [[0,0,1],[-.6,.35,.7],[.6,.35,.7]]){ c.beginPath(); c.arc(x+a*r,yS-290+b*r,r*k,0,7); c.fill(); } } c.fillStyle='#8fd16f'; c.fillRect(0,yS-15,1056,735-yS); for(let k=0;k<14;k++){ const x=(k*271)%1040+8, y=yS+40+(k*97)%240; c.fillStyle=['#fff','#ffd43b','#f783ac'][k%3]; for(let j=0;j<5;j++){ const a=j*1.257; c.beginPath(); c.arc(x+7*Math.cos(a),y+7*Math.sin(a),5,0,7); c.fill(); } c.fillStyle='#e67700'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } }

FILMS['deux-epreuves']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.545,'01-question':16.585,'01b-reponse':13.715,'02-commentaire':5.47,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['deux-epreuves'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;} #carte .choix{font-size:50px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('joue')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB57(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB57(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    const N3=['pierre','feuille','ciseaux'];
    if(T<q){ clairierePB57(c); margoPB57(c,215,660,1.55); ratonPB57(c,845,660,1.5,{t:T}); for(let k=0;k<3;k++){ const t=m0(N3[k]); if(T>=t){ const x=328+k*200; c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-82,30,164,190,18); c.fill(); c.stroke(); signePB57(c,k,x,98,1.05); ecrire(c,N3[k],x,186,40,GRIS); } } et(m0('contre'),'contre',530,330,48,GRIS); if(T>=m0('choisit')){ for(const x of [430,630]) ecrire(c,'?',x,470,130,'#fff'); } et(m0('hasard'),'au hasard !',530,620,54,ROSE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ clairierePB57(c,470); et(mc('toi'),`À toi${NBSP}!`,XG,54,50,ORANGE); margoPB57(c,190,680,1.4); ratonPB57(c,870,680,1.35,{t:T}); et(mc('chance'),'quelle chance',XG,160,56,BLEU); et(mc('gagne'),`que je gagne${NBSP}?`,XG,282,68,ROSE,{lueur:1}); for(let k=0;k<3;k++) signePB57(c,k,400+k*128,580,.95); tab.maj(); return; }
    if(!enR){ clairierePB57(c,430); margoPB57(c,165,540,1.3); ratonPB57(c,870,540,1.25,{t:T}); if(T>=mq('même')){ const k=Math.floor(T/1.3)%3; for(const x of [385,671]){ c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-85,215,170,170,20); c.fill(); c.stroke(); signePB57(c,k,x,300,1.35); } ecrire(c,'=',XG,300,110,'#212529'); } et(mq('égalité'),T>=mq('même')?'égalité : le même signe':'égalité',XG,85,60,BLEU); et(mq('chance'),`quelle chance${NBSP}?`,XG,630,66,ROSE,{lueur:1}); tab.maj(); return; }
    const t9=mr('neuf'), tD=[mr('pierres'),mr('feuilles'),mr('ciseaux')], t3=mr('trois',3), LA=lettre('01b-reponse','A'), LC=lettre('01b-reponse','C'), m=112, x0=46, y0=72;
    ecrire(c,'raton',x0+m*2.5,38,42,'#f8f9fa'); ecrire(c,'moi',x0+m/2,y0+m/2,38,'#f8f9fa'); for(let i=0;i<4;i++) for(let j=0;j<4;j++){ if(!i&&!j) continue; const x=x0+j*m, y=y0+i*m, te=!i||!j, on=!te&&i===j&&T>=tD[i-1]; c.fillStyle=te?'#d0ebff':on?'#ffd43b':'#fff9db'; c.strokeStyle='#495057'; c.lineWidth=4; c.fillRect(x,y,m,m); c.strokeRect(x,y,m,m); if(te) signePB57(c,(i||j)-1,x+m/2,y+m/2,.88); else if(T>=mr('Trois')+((i-1)*3+j-1)*.1){ signePB57(c,i-1,x+m*.27,y+m/2,.5); signePB57(c,j-1,x+m*.74,y+m/2,.5); } }
    fo([[mr('Trois'),'3'],[mr('fois'),' × '],[mr('trois',2),'3'],[t9,' = 9 issues',BLEU]],783,120,58,{maxW:490}); et(tD[0],'3 égalités',783,245,58,ORANGE); et(t3,['3 chances','sur 9'],783,410,66,VERT,{lueur:T<LA?1:0}); et(LA-.2,'✗ A : une seule égalité',276,628,46,ROUGE,{maxW:488}); et(LC-.2,'✗ C : 3 + 3, pas 3 × 3',790,628,46,ROUGE,{maxW:495});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[]; qd.jusque('Quelle'); phraseQ.push(qd('Quelle est la chance'),qd('de faire égalité,'),qd('avec le même signe'),qd(`tous les deux${NBSP}?`));
  const rep=[phraseE('3 × 3 = 9 issues',[mr('Trois'),mr('fois'),mr('trois',2),mr('neuf'),mr('neuf'),mr('issues')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Pierre, feuille,<br>ciseaux : quelle<br>chance d'égalité${NBSP}?`,ardoiseMini([["pierre","#ffd43b"],["feuille","#8ce99a"],["ciseaux","#a5d8ff"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Pierre, feuille, ciseaux",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["1 chance sur 9","3 chances sur 9","1 chance sur 6"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
