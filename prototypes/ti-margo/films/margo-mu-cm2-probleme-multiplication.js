/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 26 : « Les hippocampes », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-probleme-multiplication-short.json.
   4 papas portent chacun 150 bébés : A 154, B 600, C 450 → B (150 × 4) ; ✗ A 150 + 4 ; ✗ C 150 × 3. À toi : 6 papas.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU26).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU26(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU26(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoMU26(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Un HIPPOCAMPE tourné vers la droite (dir = -1 : vers la gauche) : (x, yBas) = le bas de la queue, ≈ 250 px à s = 1 ; la poche du papa au ventre */
function hippoMU26(c,x,yBas,s,{coul='#f59f00',fonce='#b35c00',clair='#ffe3a3',dir=1,T=0,lueur=0,bebes=0,poche=1}={}){ c.save(); c.translate(x,yBas+Math.sin(T*1.5+x)*5); c.scale(dir*s,s); c.lineCap='round'; c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(2,-130,80,135,0,0,7); c.fill(); }
  const pt=[]; const bez=(a,b,d,e,r0,r1,n)=>{ for(let i=0;i<=n;i++){ const u=i/n, v=1-u; pt.push([v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*d[0]+u*u*u*e[0],v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*d[1]+u*u*u*e[1],r0+(r1-r0)*u]); } };
  bez([6,-212],[-34,-206],[-30,-170],[-6,-146],21,30,26); bez([-6,-146],[14,-124],[6,-92],[-6,-72],30,19,26); bez([-6,-72],[-16,-48],[-6,-12],[20,-14],19,9,26); bez([20,-14],[46,-18],[42,-50],[22,-46],9,6,22); bez([22,-46],[10,-42],[14,-28],[24,-30],6,4,12);
  const nag=Math.sin(T*9+x)*5; c.fillStyle=clair; c.strokeStyle=fonce; c.lineWidth=3; c.beginPath(); c.moveTo(-32,-160); c.quadraticCurveTo(-66,-150+nag,-56,-112-nag); c.quadraticCurveTo(-36,-104,-22,-112); c.closePath(); c.fill(); c.stroke(); for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-30,-148+k*13); c.lineTo(-55,-142+k*14+nag*.5); c.stroke(); }
  c.fillStyle=fonce; for(const p of pt){ c.beginPath(); c.arc(p[0],p[1],p[2]+4,0,7); c.fill(); } for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-24+k*9,-226-(k%2)*2); c.lineTo(-22+k*10,-252+Math.abs(k-2)*5); c.lineTo(-12+k*10,-228); c.fill(); }
  c.beginPath(); c.roundRect(14,-222,58,24,11); c.fill(); c.beginPath(); c.arc(12,-212,29,0,7); c.fill(); c.fillStyle=coul; for(const p of pt){ c.beginPath(); c.arc(p[0],p[1],p[2],0,7); c.fill(); } c.beginPath(); c.arc(12,-212,25,0,7); c.fill(); c.beginPath(); c.roundRect(14,-218,54,16,8); c.fill(); c.beginPath(); c.roundRect(61,-221,9,22,4); c.fill();
  c.strokeStyle=fonce; c.globalAlpha=.55; c.lineWidth=3; for(const i of [14,20,26,32,38,44,50,56,62,68,74]){ const p=pt[i], q=pt[i+1], a=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2; c.beginPath(); c.moveTo(p[0]-Math.cos(a)*p[2]*.9,p[1]-Math.sin(a)*p[2]*.9); c.lineTo(p[0]+Math.cos(a)*p[2]*.3,p[1]+Math.sin(a)*p[2]*.3); c.stroke(); } c.globalAlpha=1;
  if(poche){ c.fillStyle=clair; c.strokeStyle=fonce; c.lineWidth=3.5; c.beginPath(); c.ellipse(17,-112,24,34,.12,0,7); c.fill(); c.stroke(); } if(bebes) for(const [a,b] of [[8,-128],[22,-122],[12,-108],[26,-104],[16,-92]]){ c.fillStyle=coul; c.beginPath(); c.arc(a,b,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(a+2,b-1,1.8,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(20,-218,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(22,-218,5,0,7); c.fill(); c.restore(); }
/* Une ALGUE de l'herbier : (x, yBas), h = hauteur */
function algueMU26(c,x,yBas,h,T,coul='#2f9e44'){ c.strokeStyle=coul; c.lineCap='round'; for(const d of [-1,0,1]){ c.lineWidth=13-Math.abs(d)*3; const b=Math.sin(T*1.1+x+d)*14; c.beginPath(); c.moveTo(x+d*9,yBas); c.bezierCurveTo(x+d*18,yBas-h*.35,x+d*30+b*.6,yBas-h*.6,x+d*34+b,yBas-h*(1-.2*Math.abs(d))); c.stroke(); } }
/* Le fond de la MER et son herbier */
function merMU26(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#4dc3e8'); g.addColorStop(1,'#0f6fa8'); c.fillStyle=g; c.fillRect(0,0,1056,720); c.fillStyle='rgba(255,255,255,.1)'; for(let k=0;k<4;k++){ const x=120+k*260; c.beginPath(); c.moveTo(x,0); c.lineTo(x+70,0); c.lineTo(x-60,620); c.lineTo(x-190,620); c.fill(); }
  c.fillStyle='#e6cf9a'; c.beginPath(); c.moveTo(0,610); c.quadraticCurveTo(260,580,528,612); c.quadraticCurveTo(800,640,1056,600); c.lineTo(1056,720); c.lineTo(0,720); c.fill(); for(let k=0;k<12;k++) algueMU26(c,20+k*93,650,150+(k*53)%90,T,k%2?'#1f7a3a':'#37a852'); c.fillStyle='rgba(255,255,255,.55)'; for(let k=0;k<9;k++){ const u=(T*.09+k*.137)%1; c.beginPath(); c.arc(60+(k*311)%960,600-u*600,5+k%3*3,0,7); c.fill(); } }
/* Ti Margo, masque et tuba */
function plongeurMU26(c,x,yBas,s){ margoMU26(c,x,yBas,s); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; for(const [k,e] of [['#8a3a00',15],['#ff922b',9]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(20,-146); c.quadraticCurveTo(-34,-138,-36,-190); c.lineTo(-38,-262); c.stroke(); }
  c.strokeStyle='#0b3a5c'; c.lineWidth=6; c.beginPath(); c.moveTo(-14,-196); c.lineTo(-34,-190); c.stroke(); c.fillStyle='rgba(190,235,255,.35)'; c.strokeStyle='#1971c2'; c.lineWidth=8; c.beginPath(); c.roundRect(-17,-219,81,47,17); c.fill(); c.stroke(); c.restore(); }

FILMS['probleme-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.44,'01-question':17.655,'01b-reponse':10.795,'02-commentaire':4.835,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-multiplication'];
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
  const finTitre=m0('Chez')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU26(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU26(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    merMU26(c,T); const COL=[['#f59f00','#b35c00','#ffe3a3'],['#f06595','#a61e4d','#ffdeeb'],['#fab005','#a66a00','#fff3bf'],['#9775fa','#5f3dc4','#e5dbff'],['#ff8787','#c92a2a','#ffe3e3'],['#63e6be','#087f5b','#e6fcf5']];
    const papa=(i,x,y,s,o={})=>{ algueMU26(c,x+22*s,o.sol||y+40*s,280*s,T,'#2b8a3e'); hippoMU26(c,x,y,s,{coul:COL[i][0],fonce:COL[i][1],clair:COL[i][2],T,bebes:1,...o}); };
    if(T<q){ plongeurMU26(c,180,690,1.65); papa(0,500,580,1.75,{sol:606,lueur:T>=m0('papa')&&T<m0('bébés')?1:0}); papa(1,850,560,1.4,{sol:606,dir:-1,bebes:0,poche:0});
      et(m0('hippocampes'),'les hippocampes',700,70,58,BLEU); et(m0('papa'),'le papa',278,160,52,VERT); if(T>=m0('poche')){ c.strokeStyle='#e67700'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(680,588); c.lineTo(584,430); c.moveTo(584,466); c.lineTo(584,430); c.lineTo(616,442); c.stroke(); } et(m0('poche'),'ses bébés dans une poche',710,655,44,ORANGE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,70,58,ORANGE); for(let i=0;i<6;i++) papa(i,95+i*172,545,1.25); et(mc('six'),`6 papas × 150 bébés = ?`,XG,650,56,ROSE,{lueur:1}); tab.maj(); return; }
    for(let i=0;i<4;i++) papa(i,160+i*240,505,1.32,{lueur:enR&&T>=mr('Cent')+i*.35&&T<mr('six')+.4&&(i<3||T>=mr('quatre'))?1:0});
    const tC=enR?r:mq('cent'); if(T>=tC) for(let i=0;i<4;i++) et(tC+i*.12*(enR?0:1),'150',165+i*240,553,46,ORANGE);
    if(!enR){ et(mq('Quatre'),'4 papas',190,70,56,BLEU); et(mq('cent'),'150 bébés chacun',700,70,56,ORANGE); et(mq('Combien'),`combien de bébés en tout${NBSP}?`,XG,654,48,ROSE,{lueur:1}); tab.maj(); return; }
    et(mr('Chacun'),'chacun → ×',230,70,56,ORANGE,{lueur:T<mr('Cent')?1:0}); fo([[mr('Cent'),'150'],[mr('fois'),' × '],[mr('quatre'),'4'],[mr('six'),' = 600',VERT]],745,70,66,{lueur:T>=mr('six')&&T<mr('ajoute')?1:0});
    et(mr('ajoute')-.3,'✗ A : 150 + 4',270,660,50,ROUGE); et(mr('oublie')-.3,'✗ C : 150 × 3',785,660,50,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Quatre'); const phraseQ=[phraseE('150 bébés chacun.',[mq('cent'),mq('bébés'),mq('bébés')])]; qd.jusque('Combien'); phraseQ.push(qd('Combien de bébés'),qd(`en tout${NBSP}?`));
  const rep=[phraseE('150 × 4 = 600',[mr('Cent'),mr('fois'),mr('quatre'),mr('six'),mr('six')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`4 papas,<br>150 bébés chacun${NBSP}?`,ardoiseMini([["150 × 4","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les hippocampes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["154","600","450"]),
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
