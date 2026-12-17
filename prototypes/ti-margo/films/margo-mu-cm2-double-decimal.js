/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 29 : « Le guépard », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-double-decimal-short.json.
   Une foulée de guépard : 6,7 m ; deux foulées : A 12,7, B 12,14, C 13,4 → C (12 + 1,4) ; ✗ A partie entière seule ; ✗ B 14 dixièmes = 1,4. À toi : 7,8 m.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU29).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU29(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU29(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoMU29(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Un GUÉPARD en pleine course vers la droite, (x, y) = le milieu du corps, ≈ 330 px à s = 1 ; ph = la phase de la foulée */
function guepardMU29(c,x,y,s,ph){ const e=Math.sin(ph), F='#f0b35a', B='#8a5a1c', V='#fdf0d5'; c.save(); c.translate(x,y-Math.abs(e)*8); c.scale(s,s); c.rotate(-.03+e*.03); c.lineCap='round'; c.lineJoin='round';
  const patte=(x0,y0,a1,a2,co,ar)=>{ const k=ar?58:54, xk=x0+Math.cos(a1)*k, yk=y0+Math.sin(a1)*k, xp=xk+Math.cos(a2)*62, yp=yk+Math.sin(a2)*62; for(const [cc,w] of [[B,1],[co,0]]){ c.strokeStyle=cc; c.lineWidth=(ar?27:21)+w*6; c.beginPath(); c.moveTo(x0,y0); c.lineTo(xk,yk); c.stroke(); c.lineWidth=14+w*6; c.beginPath(); c.moveTo(xk,yk); c.lineTo(xp,yp); c.lineTo(xp+15,yp+3); c.stroke(); } };
  c.strokeStyle=B; c.lineWidth=20; c.beginPath(); c.moveTo(-112,-12); c.bezierCurveTo(-165,-30,-190,-52+e*14,-235,-34+e*24); c.stroke(); c.strokeStyle=F; c.lineWidth=14; c.stroke(); c.strokeStyle='#3b2a14'; c.lineWidth=15; for(const u of [.72,.86,1]){ const v=1-u, px=v*v*v*-112+3*v*v*u*-165+3*v*u*u*-190+u*u*u*-235, py=v*v*v*-12+3*v*v*u*-30+3*v*u*u*(-52+e*14)+u*u*u*(-34+e*24); c.beginPath(); c.moveTo(px-1,py); c.lineTo(px+1,py); c.stroke(); }
  patte(-92,8,1.9+e*.75,2.5+e*.6,'#d99a45',1); patte(78,14,1.25-e*.8,1.5-e*.9,'#d99a45',0);
  c.fillStyle=F; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.moveTo(-128,-6); c.bezierCurveTo(-125,-46,-70,-38,-30,-32+e*8); c.bezierCurveTo(20,-30+e*8,60,-52,112,-40); c.bezierCurveTo(128,-10,112,30,78,36); c.bezierCurveTo(30,34,0,12+e*4,-40,18); c.bezierCurveTo(-90,42,-128,32,-128,-6); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip(); c.fillStyle=V; c.beginPath(); c.ellipse(20,38,95,17,0,0,7); c.fill(); c.fillStyle='#3b2a14'; for(let k=0;k<36;k++){ c.beginPath(); c.ellipse(-118+(k*37)%230,-32+(k*19)%52,4.6,3.8,k,0,7); c.fill(); } c.restore();
  patte(-100,10,2.1-e*.85,2.6-e*.6,F,1); patte(88,14,1.1+e*.8,1.35+e*.95,F,0); c.fillStyle='#3b2a14'; for(const [a,b] of [[-104,16],[-96,2],[-112,4],[86,10],[92,22]]){ c.beginPath(); c.arc(a,b,4,0,7); c.fill(); }
  c.strokeStyle=B; c.lineWidth=45; c.beginPath(); c.moveTo(102,-18); c.lineTo(142,-40); c.stroke(); c.strokeStyle=F; c.lineWidth=38; c.stroke(); c.fillStyle='#3b2a14'; for(const [a,b] of [[112,-30],[124,-18],[128,-40],[108,-12]]){ c.beginPath(); c.arc(a,b,4,0,7); c.fill(); }
  c.fillStyle=F; c.strokeStyle=B; c.lineWidth=4; for(const [a,b] of [[140,-74],[160,-76]]){ c.beginPath(); c.arc(a,b,10,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(158,-50,28,0,7); c.fill(); c.stroke(); c.fillStyle=V; c.beginPath(); c.ellipse(180,-40,15,12,.1,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(192,-45,6,5,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(166,-57,7.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(168,-57,4.4,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3.5; c.beginPath(); c.moveTo(171,-50); c.quadraticCurveTo(170,-40,177,-33); c.stroke(); c.lineWidth=2.5; c.beginPath(); c.moveTo(191,-39); c.quadraticCurveTo(184,-31,176,-33); c.stroke(); c.fillStyle='#3b2a14'; for(const [a,b] of [[146,-58],[148,-44],[156,-69],[141,-50]]){ c.beginPath(); c.arc(a,b,2.8,0,7); c.fill(); } c.restore(); }
/* La SAVANE : ciel, soleil, acacias, herbe sèche qui défile */
function savaneMU29(c,T){ const g=c.createLinearGradient(0,0,0,330); g.addColorStop(0,'#8fd0f5'); g.addColorStop(1,'#fff0c9'); c.fillStyle=g; c.fillRect(0,0,1056,330); c.fillStyle='#e3c16f'; c.fillRect(0,318,1056,402); c.fillStyle='#d6b05a'; c.fillRect(0,318,1056,8); for(const [x,s] of [[130,1],[930,1.15]]){ c.save(); c.translate(x,326); c.scale(s,s); c.strokeStyle='#6b4a2b'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-85); c.moveTo(0,-60); c.lineTo(-40,-108); c.moveTo(0,-72); c.lineTo(38,-112); c.stroke(); c.fillStyle='#5c8a3a'; c.beginPath(); c.ellipse(0,-122,105,25,0,0,7); c.fill(); c.fillStyle='#6fa048'; c.beginPath(); c.ellipse(-10,-131,78,16,0,0,7); c.fill(); c.restore(); }
  c.strokeStyle='#b98f3c'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<26;k++){ const x=1090-((k*173)%1120), y=365+(k*71)%330; c.beginPath(); c.moveTo(x,y); c.lineTo(x-7,y-17); c.moveTo(x,y); c.lineTo(x+1,y-21); c.moveTo(x,y); c.lineTo(x+9,y-15); c.stroke(); } }
/* Ti Margo aux jumelles, sur son rocher */
function guetteurMU29(c,x,yBas,s){ c.fillStyle='#9a9088'; c.strokeStyle='#5f574f'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x-165,yBas+110); c.quadraticCurveTo(x-155,yBas+10,x-95,yBas-6); c.lineTo(x+85,yBas-8); c.quadraticCurveTo(x+150,yBas+20,x+165,yBas+110); c.closePath(); c.fill(); c.stroke(); margoMU29(c,x,yBas,s); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); c.lineTo(52,-134); c.lineTo(56,-174); c.stroke(); for(const dy of [-204,-184]){ c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=4; c.beginPath(); c.roundRect(30,dy,62,21,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(92,dy+10.5,5,11,0,0,7); c.fill(); c.stroke(); } c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.arc(58,-180,10,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une FOULÉE : une accolade droite de x0 à x1 sous le sol, avec sa longueur */
function fouleeMU29(c,x0,x1,y,txt,t,{coul='#c2255c',u=1}={}){ const x=x0+(x1-x0)*u; c.strokeStyle='#fff9db'; c.lineCap='round'; for(const [k,w] of [['#fff9db',15],[coul,8]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y-17); c.lineTo(x0,y+17); c.moveTo(x0,y); c.lineTo(x,y); if(u>=1){ c.moveTo(x1,y-17); c.lineTo(x1,y+17); } c.stroke(); } if(u>=1&&txt) etiqMU29(c,1,0,txt,(x0+x1)/2,y+56,t,coul); }

FILMS['double-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.255,'01-question':14.3,'01b-reponse':18.065,'02-commentaire':8.385,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['double-decimal'];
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
  const finTitre=m0('Le')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU29(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU29(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    savaneMU29(c,T); const ph=T*9;
    if(T<q){ guetteurMU29(c,160,590,1.3); guepardMU29(c,680+12*Math.sin(T*1.5),420,1.3,ph); et(m0('guépard'),'le guépard',300,70,56,BLEU); et(m0('plus'),'le plus rapide',745,70,54,VERT); if(T>=m0('foulées')) fouleeMU29(c,400,960,606,T>=m0('six')?'1 foulée : 6,7 m':'1 foulée',52,{u:entreE(T,m0('foulées'),m0('foulées')+.6)}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,70,58,ORANGE); guepardMU29(c,528,272,1.15,ph); if(T>=mc('foulée')) fouleeMU29(c,270,790,468,T>=mc('sept')?'1 foulée : 7,8 m':'1 foulée',52,{u:entreE(T,mc('foulée'),mc('foulée')+.5)}); et(mc('double'),`le double${NBSP}?`,XG,650,60,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ guepardMU29(c,528+200*Math.sin(T*.5),255,.95,ph); const t2=mq('deux'); fouleeMU29(c,70,520,420,'6,7 m',50,{u:entreE(T,t2,t2+.5)}); if(T>=t2+.5) fouleeMU29(c,536,986,420,'6,7 m',50,{coul:'#1c7ed6',u:entreE(T,t2+.5,t2+1)}); et(q,'2 foulées',XG,75,58,BLEU); fo([[mq('foulées'),`6,7 × 2 = ?`]],XG,640,76,{coul:ROSE,lueur:1}); tab.maj(); return; }
    const t12=mr('douze'), tz=mr('Zéro'), tu=mr('un'), tD=mr('Douze',2), t13=mr('treize'); guepardMU29(c,190,120,.62,ph);
    fouleeMU29(c,370,680,75,'6,7 m',42); fouleeMU29(c,694,1004,75,'6,7 m',42,{coul:'#1c7ed6'});
    fo([[mr('Six'),'6'],[mr('fois'),' × '],[mr('deux'),'2'],[t12,' = 12',BLEU]],262,265,66); fo([[tz,'0,7'],[mr('fois',2),' × '],[mr('deux',2),'2'],[tu,' = 1,4',ORANGE]],784,265,66);
    fo([[tD,'12',BLEU],[mr('plus'),' + '],[mr('un',2),'1,4',ORANGE],[t13,' = 13,4 m',VERT]],XG,430,86,{lueur:T>=t13&&T<mr('double')?1:0});
    et(mr('double')-.1,'✗ A : partie entière seule',XG,565,48,ROUGE); et(mr('oublie'),'✗ B : 14 dixièmes = 1,4',XG,658,48,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Combien'); const phraseQ=[phraseE('1 foulée : 6,7 m.',[q+.3,q+.3,q+.3,q+.3,q+.3]),qd('Combien mesurent'),qd(`deux foulées${NBSP}?`)]; phraseQ[2][2]=`2 foulées${NBSP}?`;
  const rep=[phraseE('12 + 1,4 = 13,4 m',[mr('Douze',2),mr('plus'),mr('un',2),mr('treize'),mr('treize'),mr('mètres')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`1 foulée : 6,7 m.<br>Et 2 foulées${NBSP}?`,ardoiseMini([["6,7 × 2","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le guépard",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["12,7","12,14","13,4"]),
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
