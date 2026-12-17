/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — SHORT 48 : « La pétanque », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-calcul-defi-short.json.
   3 parties à 13 points, la dernière à 7, il faut 60 points : A 46, B 14, C 28 → B (39 + 7 = 46, 60 − 46 = 14). À toi : pour 100 points.
   Ceinture blanche. Dessins propres à l'épisode (suffixe CA48).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleCA48(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA48(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoCA48(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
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
/* Le TERRAIN de terre sous les arbres */
function terrainCA48(c){ c.fillStyle='#cfeaff'; c.fillRect(0,0,1056,400); for(const [x,r] of [[60,120],[290,104],[560,110],[800,100],[1010,120]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-16,150,32,260); c.fillStyle='#6abf5e'; for(const [a,b,k] of [[0,0,1],[-.6,.35,.7],[.6,.35,.7]]){ c.beginPath(); c.arc(x+a*r,100+b*r,r*k,0,7); c.fill(); } } c.fillStyle='#8fd16f'; c.fillRect(0,372,1056,40); c.fillStyle='#e3c49a'; c.fillRect(0,405,1056,315); c.fillStyle='#8a5a2b'; c.fillRect(0,398,1056,16); c.fillStyle='#cfa875'; for(let k=0;k<40;k++) c.fillRect((k*197)%1056,430+(k*83)%280,9,4); }
/* Une BOULE d'acier, (x, y) = le centre */
function bouleCA48(c,x,y,r,ombre=1){ if(ombre){ c.fillStyle='rgba(90,60,20,.25)'; c.beginPath(); c.ellipse(x,y+r*.95,r*1.05,r*.28,0,0,7); c.fill(); } c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=Math.max(3,r*.1); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.lineWidth=Math.max(2,r*.06); for(const k of [-.35,.35]){ c.beginPath(); c.ellipse(x,y+k*r,r*.92,r*.24,0,0,Math.PI); c.stroke(); } c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x-r*.35,y-r*.4,r*.2,0,7); c.fill(); }
/* Le COCHONNET */
function cochonnetCA48(c,x,y,r=15){ c.fillStyle='#ff922b'; c.strokeStyle='#a33c00'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }
/* Une CARTE de score, (x, y) = le centre */
function scoreCA48(c,x,y,w,h,n,coul,txt='points'){ c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); ecrire(c,n,x,y-h*.1,h*.5,coul); ecrire(c,txt,x,y+h*.33,h*.2,'#495057'); }
/* La COUPE, (x, yBas) = le milieu du bas, 150 × 190 à s = 1 */
function coupeCA48(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#a86a00'; c.lineWidth=12; for(const k of [-1,1]){ c.beginPath(); c.arc(k*52,-138,28,0,7); c.stroke(); } c.fillStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(-56,-186); c.lineTo(56,-186); c.quadraticCurveTo(52,-82,0,-76); c.quadraticCurveTo(-52,-82,-56,-186); c.closePath(); c.fill(); c.stroke(); c.fillRect(-10,-78,20,40); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-46,-40,92,40,7); c.fill(); c.stroke(); c.restore(); }

FILMS['calcul-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.79,'01-question':15.935,'01b-reponse':15.995,'02-commentaire':4.98,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['calcul-defi'];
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
  const finTitre=m0('pétanque')-.2;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA48(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleCA48(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    terrainCA48(c); const cartes=(y,h,w,x0,dx,t)=>{ for(let k=0;k<4;k++) if(T>=(k<3?t[0]+k*.15:t[1])) scoreCA48(c,x0+k*dx,y,w,h,k<3?'13':'7',k<3?BLEU:ORANGE); };
    if(T<q){ const b=Math.sin(T*2); margoCA48(c,200,690,1.6,{maillot:'#1c7ed6',coiffe:'casquette'}); bouleCA48(c,318+b*4,440+b*6,32,0); cochonnetCA48(c,900,655); bouleCA48(c,790,650,32); bouleCA48(c,985,668,32);
      cartes(430,185,132,505,148,[m0('treize'),m0('sept')]); et(m0('pétanque'),'pétanque',190,75,56,VERT); et(m0('trois'),T>=m0('treize')?'3 parties : 13 points chacune':'3 parties',650,170,50,BLEU,{maxW:740}); et(m0('sept'),'la dernière : 7 points',720,275,50,ORANGE); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,66,58,ORANGE); cartes(235,180,150,150,175,[0,0]); coupeCA48(c,915,330,1.1); et(mc('cent'),`pour 100 points${NBSP}?`,XG,430,74,BLEU,{lueur:1}); et(mc('points')+.4,`combien m'en manque-t-il${NBSP}?`,XG,600,58,ROSE); tab.maj(); return; }
    if(!enR){ cartes(135,180,150,125,170,[0,0]); coupeCA48(c,905,235,1.1); et(mq('soixante'),'il me faut 60 points',XG,320,66,ORANGE); margoCA48(c,135,555,.62,{maillot:'#1c7ed6',coiffe:'casquette'}); cochonnetCA48(c,760,495); bouleCA48(c,690,485,30); bouleCA48(c,850,490,30); bouleCA48(c,480,495,30); et(mq('Combien'),`combien m'en manque-t-il${NBSP}?`,XG,640,58,ROSE,{lueur:1}); tab.maj(); return; }
    const t39=mr('trente-neuf'), t46=mr('quarante-six'), t14=mr('quatorze'); fo([[mr('Trois'),'3'],[mr('fois'),' × '],[mr('treize'),'13'],[t39,' = 39',BLEU]],XG,70,78); fo([[mr('Plus'),'39 + '],[mr('sept'),'7'],[t46,' = 46',ORANGE]],XG,200,78); fo([[mr('Soixante'),'60'],[mr('moins'),' − '],[mr('quarante-six',2),'46'],[t14,' = 14',VERT]],XG,345,78,{lueur:T>=t14&&T<mr('donne')?1:0});
    /* la barre des 60 points */
    { const x0=78, W=900, y=445, h=100, w=n=>W*n/60; c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.rect(x0,y,W,h); c.fill(); if(T>=t39){ c.fillStyle='#74c0fc'; c.fillRect(x0,y,w(39)*entreE(T,t39,t39+.5),h); } if(T>=t46){ c.fillStyle='#ffc078'; c.fillRect(x0+w(39),y,w(7)*entreE(T,t46,t46+.4),h); } if(T>=t14){ c.fillStyle='#8ce99a'; c.fillRect(x0+w(46),y,w(14),h); } c.strokeRect(x0,y,W,h); if(T>=t39+.5) ecrire(c,'39',x0+w(19.5),y+h/2+3,58,'#17303f'); if(T>=t46+.4) ecrire(c,'7',x0+w(42.5),y+h/2+3,58,'#17303f'); if(T>=mr('Soixante')) ecrire(c,T>=t14?'14':'?',x0+w(53),y+h/2+3,58,'#17303f'); }
    et(mr('donne')-.2,'✗ A : mes points',285,640,48,ROUGE); et(mr('ajoute')-.2,'✗ C : 7 ajoutés',790,640,48,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Il me faut 60 points',[mq('Il'),mq('me'),mq('faut'),mq('soixante'),mq('points')]),phraseE('pour la coupe.',[mq('pour'),mq('la'),mq('coupe')])]; qd.jusque('Combien'); phraseQ.push(qd("Combien m'en"),qd(`manque-t-il${NBSP}?`));
  const rep=[phraseE('60 − 46 = 14',[mr('Soixante'),mr('moins'),mr('quarante-six',2),mr('quatorze'),mr('quatorze')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`3 parties à 13,<br>une à 7. Et pour<br>avoir 60${NBSP}?`,ardoiseMini([["3 × 13 + 7","#ffd43b"],["60 − ?","#8ce99a"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La pétanque",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["46","14","28"]),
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
