/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 90 : « La peinture du lapereau » (micro symetrie_construire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-symetrique-point-short.json.
   Le lapereau blanc a marché dans la peinture bleue, puis sur la feuille de Ti Margo. La tache est tout en haut, à 2 carreaux du pli ; on referme la feuille, on l'ouvre.
   A 2 carreaux tout en bas, B 4 carreaux tout en haut, C 2 carreaux tout en haut → C. Commentaire : une tache à 3 carreaux du pli, combien entre les deux taches ? (non dit).
   Ceinture blanche. Dessins propres à l'épisode (suffixe As90).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs90(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeAs90=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs90=u=>u*u*(3-2*u);

/* LE PLI DE LA FEUILLE : la moitié GAUCHE (x < pos) se replie sur la droite ; p de 0 (ouverte) à 1 (refermée) ; dessin(c, dos) ; dos = le dos de la feuille, pâle */
function pliGAs90(c,pos,dessin,p=0){ p=Math.max(0,Math.min(1,p)); if(p<=0){ dessin(c,false); return; } const k=Math.cos(Math.PI*p)||1e-3;
  c.save(); c.beginPath(); c.rect(pos,-1e4,1e4,2e4); c.clip(); dessin(c,false); c.restore();
  c.save(); if(p>.5) c.globalAlpha=.8; c.translate(pos,0); c.scale(k,1); c.translate(-pos,0); c.beginPath(); c.rect(-1e4,-1e4,pos+1e4,2e4); c.clip(); dessin(c,p>.5); c.restore(); }

/* LA FEUILLE QUADRILLÉE : G = {x, y, s, cols, rows} ; le pli au milieu, en pointillés ; dos : la feuille vue de dos (pâle, sans quadrillage) */
function feuilleAs90(c,G,{dos=false,pli=true}={}){ const {x,y,s,cols,rows}=G, W=cols*s, H=rows*s;
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+8,y+8,W,H); c.fillStyle=dos?'#e9ecef':'#fff'; c.fillRect(x,y,W,H);
  if(!dos){ c.strokeStyle='#c5d3e3'; c.lineWidth=2; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+H); c.stroke(); } for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+W,y+j*s); c.stroke(); } }
  c.strokeStyle='#868e96'; c.lineWidth=3; c.strokeRect(x,y,W,H);
  if(pli) axeRSA(c,x+W/2,y-14,x+W/2,y+H+14,{coul:'#e8590c',lw:6}); }

/* L'EMPREINTE DE PATTE bleue : (x, y) le centre, r ; miroir = retournée (l'autre moitié de la feuille) ; fantome = pointillés */
function patteAs90(c,x,y,r,{miroir=false,fantome=false,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale((miroir?-1:1)*k,k);
  const P=[[0,.22,.48,.4,-.25],[-.5,-.36,.17,.24,-.5],[-.2,-.68,.16,.24,-.2],[.2,-.62,.16,.24,.25],[.5,-.22,.15,.22,.6]];
  if(fantome){ c.fillStyle='rgba(255,169,77,.32)'; for(const [a,b,rx,ry,t] of P){ c.beginPath(); c.ellipse(a*r,b*r,rx*r,ry*r,t,0,7); c.fill(); }
    c.strokeStyle='#e8590c'; c.lineWidth=Math.max(4,r*.09); for(const [a,b,rx,ry,t] of P){ c.beginPath(); c.ellipse(a*r,b*r,rx*r,ry*r,t,0,7); c.stroke(); } }
  else { c.fillStyle='#1c7ed6'; for(const [a,b,rx,ry,t] of P){ c.beginPath(); c.ellipse(a*r,b*r,rx*r,ry*r,t,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-.12*r,.12*r,.14*r,.07*r,-.4,0,7); c.fill(); }
  c.restore(); }

/* LE LAPEREAU blanc, de profil vers la droite : (x, yBas) le bas, s ; longues oreilles roses dedans, nez rose, queue en pompon, pattes de devant bleues */
function lapereauAs90(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; const N='#868e96', o=Math.sin(T*2.2)*.05;
  c.fillStyle='#fff'; c.strokeStyle=N; c.lineWidth=4; c.beginPath(); c.arc(-92,-60,20,0,7); c.fill(); c.stroke(); /* la queue */
  c.beginPath(); c.ellipse(-20,-62,82,60,0,0,7); c.fill(); c.stroke(); /* le corps */
  c.beginPath(); c.ellipse(-50,-14,40,16,0,0,7); c.fill(); c.stroke(); /* la patte arrière */
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; for(const a of [30,56]){ c.beginPath(); c.ellipse(a,-8,18,10,0,0,7); c.fill(); c.stroke(); } /* les pattes de devant, pleines de peinture */
  c.fillStyle='#fff'; c.strokeStyle=N; for(const [a,t] of [[40,-.25+o],[70,.1+o]]){ c.save(); c.translate(a,-150); c.rotate(t); c.beginPath(); c.ellipse(0,-62,18,62,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,-58,8,46,0,0,7); c.fill(); c.restore(); c.fillStyle='#fff'; } /* les oreilles */
  c.beginPath(); c.ellipse(58,-130,52,46,0,0,7); c.fill(); c.stroke(); /* la tête */
  c.fillStyle='#212529'; c.beginPath(); c.arc(74,-140,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(77,-143,3,0,7); c.fill();
  c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(108,-124,8,6,0,0,7); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=2; for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(100,-118+d*.3); c.lineTo(134,-122+d*1.6); c.stroke(); }
  c.restore(); }
/* LE POT DE PEINTURE renversé */
function potAs90(c,x,y){ c.save(); c.translate(x,y); c.rotate(-1.35); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-36,-50,72,90,8); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(-34,-48,68,16); c.restore();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(x-80,y+18,70,18,0,0,7); c.fill(); }
/* LA PIÈCE : mur, parquet */
function pieceAs90(c){ c.fillStyle='#e6fcf5'; c.fillRect(-50,-50,1160,830); c.fillStyle='#c3fae8'; for(let x=-40;x<1100;x+=110) c.fillRect(x,-50,14,440);
  c.fillStyle='#d9a066'; c.fillRect(-50,390,1160,400); c.strokeStyle='#b07d45'; c.lineWidth=3; for(let y=430;y<760;y+=50){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y); c.stroke(); } }
/* UNE COTE ÉTROITE « 2 carreaux » sur deux lignes (« 2 », puis « carreaux »), centrée sur sa flèche, pour ne pas toucher le pli */
function cote2As90(c,x1,x2,y,n,mot,{coul='#c2255c',u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u*2); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x1+4,y); c.lineTo(x2-4,y); c.stroke(); for(const [x,d] of [[x1,1],[x2,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+d*14,y-9); c.lineTo(x+d*14,y+9); c.closePath(); c.fill(); }
  c.font='900 30px "Segoe UI"'; const w=Math.min(x2-x1-16,c.measureText(mot).width+14), xm=(x1+x2)/2; c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.roundRect(xm-w/2,y-96,w,82,10); c.fill(); c.restore();
  ecrire(c,n,xm,y-72,38,coul); ecrire(c,mot,xm,y-35,30,coul); }
/* UNE COTE « 2 » : double flèche de x1 à x2 à la hauteur y, texte au-dessus */
function coteAs90(c,x1,x2,y,txt,{coul='#c2255c',taille=40,u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u*2); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x1+4,y); c.lineTo(x2-4,y); c.stroke(); for(const [x,d] of [[x1,1],[x2,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+d*14,y-9); c.lineTo(x+d*14,y+9); c.closePath(); c.fill(); }
  c.font=`900 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+18, ty=y-taille*.62-10; c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.roundRect((x1+x2)/2-w/2,ty-taille*.6,w,taille*1.2,10); c.fill(); c.restore();
  ecrire(c,txt,(x1+x2)/2,ty+2,taille,coul); }

FILMS['symetrique-point']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.31, '01-question':17.97, '01b-reponse':13.255, '02-commentaire':8.645, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['symetrique-point'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Mon')-.08, tLa=m0('lapereau'), tPe=m0('peinture'), tFe=m0('feuille'), tRf=m0('referme'), tPl=m0('pli'), tAu=m0("l'autre");
  const tHa=mq('haut'), tDe=mq('deux'), tOu=mq('Où');
  const tMe=mr('Même'), tDe2=mr('deux'), tHt=mr('haut'), LA=lettreT('01b-reponse','A'), tCh=mr('change'), tHa2=mr('hauteur',2), LB=lettreT('01b-reponse','B'), tEl=mr("s'éloigne"), tPl2=mr('pli',2), tPa=mr('pattes');
  const cTr=mc('trois'), cEn=mc('entre');
  const G={x:128,y:150,s:80,cols:10,rows:5}, PL=528, yH=G.y+G.s, R=68; /* la feuille, le pli x = 528 ; « tout en haut » = la ligne du haut */
  const xT=PL-2*G.s; /* la tache, à 2 carreaux du pli */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le lapereau sur la feuille */
      pieceAs90(c); const F={x:240,y:440,s:72,cols:10,rows:3}; feuilleAs90(c,F,{pli:T>=tPl}); potAs90(c,1000,560); lapereauAs90(c,340,620,1.05,T); margoAs90(c,135,700,1.15,{coiffe:'foulard'});
      c.fillStyle='#ffd43b'; c.beginPath(); c.arc(135+64*1.15,700-262*1.15,20,0,7); c.fill(); ecrire(c,'!',135+64*1.15,700-262*1.15,32,'#212529');
      if(T>=tFe) patteAs90(c,525,535,32,{z:zoom(T,tFe,.35)}); if(T>=tFe+.4) patteAs90(c,560,605,32,{z:zoom(T,tFe+.4,.35)});
      if(T<tPe) et(c,T,tLa,'mon lapereau',528,80,70,BLEU); else if(T<tPl) et(c,T,tPe,'la peinture bleue',528,80,66,BLEU); else et(c,T,tPl,'le pli',600,80,70,ORANGE);
      if(T>=tAu) ecrire(c,'?',750,500,110*Math.min(1.1,zoom(T,tAu,.4)),'#e8590c'); }
    else if(T>=com){ /* à toi : une tache à 3 carreaux du pli */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE); feuilleAs90(c,G); if(T>=cTr){ patteAs90(c,PL-3*G.s,G.y+3*G.s,R,{z:zoom(T,cTr,.35)}); coteAs90(c,PL-3*G.s,PL,G.y+3*G.s+112,'3',{u:rampeAs90(T,cTr,.3)}); }
      et(c,T,cEn,`entre les deux taches${NBSP}?`,528,610,64,VERT); }
    else if(T>=LA-.12){ /* les deux pièges */
      /* la feuille reste grande : pas 80 → 66 en douceur, 12 carreaux pour loger le piège B (4 carreaux) et sa croix ; taches « tout en haut » sur la 1re ligne, « tout en bas » sur la 4e */
      const k=douxAs90(rampeAs90(T,LA-.12,.3)), s=80+(66-80)*k, n=2*Math.round(400/s), g={x:PL-n/2*s,y:150+(116-150)*k,s,cols:n,rows:5}, yh=g.y+s, yb=g.y+4*s, rp=.85*s;
      feuilleAs90(c,g); patteAs90(c,PL-2*s,yh,rp); patteAs90(c,PL+2*s,yh,rp,{miroir:true}); et(c,T,r+.1,'2 carreaux, tout en haut',528,80,58,OK);
      if(T>=LA){ patteAs90(c,PL+2*s,yb,rp,{miroir:true,fantome:true}); marqueFA(c,PL+3.25*s,yb,false,{s:40,u:rampeAs90(T,tCh,.4)}); }
      if(T>=LB){ patteAs90(c,PL+4*s,yh,rp,{miroir:true,fantome:true}); marqueFA(c,PL+5.25*s,yh,false,{s:40,u:rampeAs90(T,tEl,.4)}); }
      piegeTA(c,T,'A',110,522,['la hauteur','ne change pas'],LA,tCh,tHa2,{taille:68,r:44,maxW:800}); piegeTA(c,T,'B',110,652,['trop loin du pli'],LB,tEl,tPl2,{taille:68,r:44,maxW:800}); }
    else if(T>=r){ /* la feuille se ferme, puis s'ouvre : la tache s'imprime de l'autre côté */
      ardoise(c); const p=T<r+1.9?douxAs90(rampeAs90(T,r+.7,1.1)):1-douxAs90(rampeAs90(T,r+2,1.1)), imp=T>=r+1.8;
      pliGAs90(c,PL,(g,dos)=>{ feuilleAs90(g,G,{dos}); if(!dos) patteAs90(g,xT,yH,R); if(imp&&!dos) patteAs90(g,2*PL-xT,yH,R,{miroir:true}); },p);
      if(T>=tDe2){ coteAs90(c,xT,PL,yH+112,'2',{u:rampeAs90(T,tDe2,.3)}); coteAs90(c,PL,2*PL-xT,yH+112,'2',{u:rampeAs90(T,tDe2+.3,.3),coul:'#1c7ed6'}); }
      if(T>=tHt) marqueFA(c,840,yH,true,{s:70,u:rampeAs90(T,tHt,.4)});
      if(T<tDe2) et(c,T,tMe,'même hauteur, même distance',528,80,52,BLEU); else et(c,T,tDe2,'2 carreaux, tout en haut',528,80,58,OK); }
    else { /* la feuille, la tache tout en haut à 2 carreaux du pli */
      ardoise(c); feuilleAs90(c,G); if(T>=q+1.6) patteAs90(c,xT,yH,R,{z:zoom(T,q+1.6,.35)}); if(T>=tDe) cote2As90(c,xT,PL,yH+150,'2','carreaux',{u:rampeAs90(T,tDe,.3)});
      if(T<tOu) et(c,T,q+1.6,'la tache, tout en haut',528,80,62,BLEU); else et(c,T,tOu,`l’autre tache${NBSP}?`,528,80,66,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`Où sera l’autre tache${NBSP}?`,tOu,mq('sera'),mq("l'autre"),mq('tache',2))],pause:pauseQ,
    choix:[['À 2 carreaux, tout en bas','bas'],['À 4 carreaux, tout en haut','haut',2],['À 2 carreaux, tout en haut','haut',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph('À 2 carreaux, tout en haut',mr('à'),tDe2,mr('carreaux'),mr('tout'),mr('en'),tHt)],suite:[] };
  poserMiniature(outils,q+3.5,'La peinture<br>du lapereau',ardoiseMini([['Où sera','#ffd43b'],['l’autre tache ?']],560,310));
  return { clips,FIN,titre:"La peinture du lapereau",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
