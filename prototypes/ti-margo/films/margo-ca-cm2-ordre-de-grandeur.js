/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — SHORT 47 : « Le koala », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-ordre-de-grandeur-short.json.
   512 g par jour, 7 jours, environ : A 3 500 g, B 35 000 g, C 500 g → A (512 ≈ 500, 7 × 500 = 3 500). À toi : 689 g par jour, 7 jours.
   Ceinture blanche. Dessins propres à l'épisode (suffixe CA47).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleCA47(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA47(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoCA47(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une FEUILLE d'eucalyptus, (x, y) = le pied, a = l'angle */
function feuilleCA47(c,x,y,L,a,coul='#5fae57'){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=coul; c.strokeStyle='#2b6a32'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(L*.45,-L*.24,L,0); c.quadraticCurveTo(L*.45,L*.2,0,0); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,0); c.lineTo(L*.85,0); c.stroke(); c.restore(); }
/* Un RAMEAU : une tige et ses feuilles, (x, y) = le pied */
function rameauCA47(c,x,y,L,a,n=6){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle='#7a5230'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(L,0); c.stroke(); for(let k=0;k<n;k++) feuilleCA47(c,L*(.25+.75*k/(n-1)),0,L*.42,k%2?.75:-.75,k%3?'#5fae57':'#7cc47a'); feuilleCA47(c,L,0,L*.4,0); c.restore(); }
/* Une BOTTE de feuilles, (x, y) = le centre */
function botteCA47(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); for(let k=0;k<7;k++) feuilleCA47(c,0,26,62,-Math.PI/2+(k-3)*.34,k%2?'#5fae57':'#7cc47a'); c.fillStyle='#c98f4e'; c.strokeStyle='#7a4f1f'; c.lineWidth=3; c.beginPath(); c.roundRect(-13,14,26,17,5); c.fill(); c.stroke(); c.restore(); }
/* Le KOALA assis, (x, y) = le ventre, ≈ 300 px de haut à s = 1 ; m = la mâchoire de 0 à 1 */
function koalaCA47(c,x,y,s=1,m=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const G='#a3acb5', F='#5c6670'; c.fillStyle=G; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.ellipse(0,40,78,98,0,0,7); c.fill(); c.stroke(); c.fillStyle='#eef1f4'; c.beginPath(); c.ellipse(0,52,44,66,0,0,7); c.fill();
  c.fillStyle=G; for(const k of [-1,1]){ c.beginPath(); c.ellipse(k*58,116,40,30,k*.3,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(k*92,-122,46,0,7); c.fill(); c.stroke(); c.fillStyle='#f8d7da'; c.beginPath(); c.arc(k*92,-118,26,0,7); c.fill(); c.fillStyle=G; } c.beginPath(); c.ellipse(0,-82,92,80,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const k of [-1,1]){ c.beginPath(); c.arc(k*42,-98,10,0,7); c.fill(); } c.fillStyle='#fff'; for(const k of [-1,1]){ c.beginPath(); c.arc(k*42+3,-102,3.5,0,7); c.fill(); } c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,-76,21,32,0,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(0,-40+m*5,17+m*4,.1*Math.PI,.9*Math.PI); c.stroke(); c.restore(); }
/* Le BOIS : ciel doux, collines, sol */
function boisCA47(c){ c.fillStyle='#d9f2e3'; c.fillRect(0,0,1056,720); c.fillStyle='#b5dfb9'; for(let k=0;k<6;k++){ c.beginPath(); c.ellipse(60+k*190,600,170,120+(k%2)*40,0,0,7); c.fill(); } c.fillStyle='#9ccf8a'; c.fillRect(0,610,1056,110); }

FILMS['ordre-de-grandeur']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.71,'01-question':14.605,'01b-reponse':13.21,'02-commentaire':6.85,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ordre-de-grandeur'];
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
  const finTitre=m0('Ce')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA47(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleCA47(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    boisCA47(c); const M=.5+.5*Math.sin(T*7), jours=['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'], semaine=(y,h,t)=>{ for(let k=0;k<7;k++){ if(T<t+k*.1) continue; const x=56+k*135; c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,122,h,12); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(x,y,122,40,[12,12,0,0]); c.fill(); ecrire(c,jours[k],x+61,y+22,28,'#fff'); botteCA47(c,x+61,y+h/2+20,Math.min(.8,(h-60)/95)); } };
    const arbre=()=>{ c.fillStyle='#b08968'; c.strokeStyle='#7a5230'; c.lineWidth=6; c.beginPath(); c.moveTo(790,730); c.quadraticCurveTo(820,360,800,-10); c.lineTo(905,-10); c.quadraticCurveTo(900,360,940,730); c.closePath(); c.fill(); c.stroke(); c.lineCap='round'; for(const [co,w] of [['#7a5230',56],['#b08968',45]]){ c.strokeStyle=co; c.lineWidth=w; c.beginPath(); c.moveTo(850,505); c.quadraticCurveTo(700,515,520,470); c.stroke(); } rameauCA47(c,528,480,95,Math.PI-.6,5); rameauCA47(c,905,130,130,.5,5); };
    if(T<q){ arbre(); koalaCA47(c,680,350,1.12,M); rameauCA47(c,360,446,165,-.8); margoCA47(c,235,680,1.75,{});
      et(m0('koala'),'un koala',240,80,60,VERT); et(m0('cinq'),'512 g par jour',265,200,62,ORANGE,{lueur:1,maxW:425}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,66,58,ORANGE); koalaCA47(c,170,330,.95,M); et(mc('six'),'689 g par jour',640,190,70,BLEU); et(mc('jour'),'7 jours',640,325,66,VERT); et(mc('jour')+.5,`environ combien${NBSP}?`,XG,580,78,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ koalaCA47(c,150,165,.78,M); et(q,'512 g par jour',640,90,66,BLEU); semaine(315,170,mq('sept')); et(mq('jours'),'en 7 jours',640,225,56,VERT); et(mq('à'),`environ combien${NBSP}?`,XG,600,70,ROSE,{lueur:1}); tab.maj(); return; }
    const t5=mr('cinq',2), t3=mr('trois'); semaine(25,130,0); fo([[mr('Cinq'),'512',BLEU],[mr('presque'),' ≈ '],[t5,'500',VERT]],XG,245,92);
    fo([[mr('Sept'),'7'],[mr('fois'),' × '],[mr('cinq',3),'500'],[t3,' = 3 500',ORANGE]],XG,395,92); et(mr('environ'),'environ 3 500 g',XG,552,66,VERT,{lueur:T<mr('zéro')?1:0});
    et(mr('zéro')-.2,'✗ B : un zéro de trop',280,655,46,ROUGE); et(mr('compte')-.1,'✗ C : un seul jour',800,655,46,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('512 g par jour.',[q+.1,q+.1,q+.1,q+.1]),phraseE('En 7 jours,',[mq('en'),mq('sept'),mq('jours')]),phraseE(`à peu près${NBSP}?`,[mq('à'),mq('peu'),mq('près')])];
  const rep=[phraseE('7 × 500 = 3 500',[mr('Sept'),mr('fois'),mr('cinq',3),mr('trois'),mr('trois')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`512 g par jour.<br>Et en 7 jours,<br>environ${NBSP}?`,ardoiseMini([["7 × 512","#ffd43b"],["≈ ?","#8ce99a"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le koala",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["3 500 g","35 000 g","500 g"]),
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
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
