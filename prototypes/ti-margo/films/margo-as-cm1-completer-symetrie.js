/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 89 : « La fusée en briques » (micro symetrie_completer), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-completer-symetrie-short.json.
   Ti Margo construit une fusée en briques ; un canard en plastique, en astronaute, attend le départ. La moitié gauche est finie, l'aile en bas pointe vers la gauche.
   A en bas vers la gauche (glissée), B en bas vers la droite, C en haut vers la droite → B. Commentaire : un hublot à 1 carreau à gauche de l'axe, où est son jumeau ? (non dit).
   Ceinture blanche. Dessins propres à l'épisode (suffixe As89).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs89(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeAs89=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs89=u=>u*u*(3-2*u);

/* UNE BRIQUE de jeu (une case s × s) : (x, y) le coin haut gauche ; deux plots ronds */
function briqueAs89(c,x,y,w,h,coul,bord){ c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.roundRect(x+2,y+2,w-4,h-4,6); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.28)'; const r=Math.min(w,h)*.13; for(let k=0;k<Math.round(w/h*2);k++){ c.beginPath(); c.arc(x+(k+.5)*w/Math.round(w/h*2),y+h*.36,r,0,7); c.fill(); } }
/* LE HUBLOT : (x, y) le centre, r ; vitre bleue, reflet */
function hublotAs89(c,x,y,r){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(x,y,r*.7,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x-r*.25,y-r*.25,r*.18,r*.1,-.7,0,7); c.fill(); }

/* LA DEMI-FUSÉE en briques, collée à l'axe ax : y0 = le haut de la pointe, s = une case ; cote −1 = la moitié gauche, 1 = la moitié droite (retournée) ;
   u = ouverture de la moitié droite (0 → 1, comme une page qui se déplie) ; colonnes : corps 2 cases, aile 3 cases (lignes 5 à 8), tuyère ligne 8 → 9 */
function fuseeAs89(c,ax,y0,s,{cote=-1,u=1}={}){ if(u<=0) return; c.save(); c.translate(ax,y0); c.scale(cote<0?1:-Math.max(.001,Math.min(1,u)),1); c.lineJoin='round';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-s*1.2,s*.9,-2*s,2*s); c.lineTo(0,2*s); c.closePath(); c.fill(); c.stroke(); /* la pointe */
  c.fillStyle='#e03131'; c.fillRect(-1.7*s,1.55*s,1.7*s,.3*s);
  for(let r=2;r<8;r++) for(const k of [-2,-1]) briqueAs89(c,k*s,r*s,s,s,'#e03131','#a61e1e'); /* le corps */
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=4; c.beginPath(); c.moveTo(-2*s,5*s); c.lineTo(-2*s,8*s); c.lineTo(-5*s,8*s); c.closePath(); c.fill(); c.stroke(); /* l'aile, en bas, vers l'extérieur */
  c.fillStyle='rgba(255,255,255,.3)'; for(const [a,b] of [[-2.5,7.4],[-3.4,7.4],[-2.5,6.5]]){ c.beginPath(); c.arc(a*s,b*s,s*.13,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(-1.4*s,8*s); c.lineTo(-1.8*s,9*s); c.lineTo(0,9*s); c.lineTo(0,8*s); c.closePath(); c.fill(); c.stroke(); /* la tuyère */
  c.save(); c.beginPath(); c.rect(-3*s,0,3*s,10*s); c.clip(); hublotAs89(c,0,3.6*s,.72*s); c.restore(); /* la moitié du hublot, coupée par l'axe */
  c.restore(); }
/* UNE AILE FANTÔME (les pièges) : le triangle pts (en cases depuis l'axe et le haut), en pointillés */
function aileFAs89(c,ax,y0,s,pts,coul){ c.save(); c.globalAlpha=.9; c.setLineDash([12,8]); c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); pts.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](ax+a*s,y0+b*s)); c.closePath(); c.stroke(); c.restore(); } /* contour seul, sans remplissage */
/* LES LIGNES de la plaque, discrètes, sur l'ardoise : de ax − n s à ax + n s, lignes 0 à rows */
function plaqueAs89(c,ax,y0,s,n,rows){ c.strokeStyle='rgba(255,255,255,.13)'; c.lineWidth=2; for(let k=-n;k<=n;k++){ c.beginPath(); c.moveTo(ax+k*s,y0); c.lineTo(ax+k*s,y0+rows*s); c.stroke(); }
  for(let r=0;r<=rows;r++){ c.beginPath(); c.moveTo(ax-n*s,y0+r*s); c.lineTo(ax+n*s,y0+r*s); c.stroke(); } }

/* LE CANARD EN PLASTIQUE, en astronaute, de profil vers la gauche : (x, yBas), s ; bulle de casque, sac à dos */
function canardAs89(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas+Math.sin(T*1.6)*2); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(40,-150,46,80,10); c.fill(); c.stroke(); /* le sac à dos */
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.moveTo(-70,-60); c.quadraticCurveTo(-80,0,0,0); c.quadraticCurveTo(80,0,96,-60); c.quadraticCurveTo(110,-110,82,-96); c.quadraticCurveTo(40,-80,0,-92); c.quadraticCurveTo(-60,-96,-70,-60); c.closePath(); c.fill(); c.stroke(); /* le corps */
  c.fillStyle='#fab005'; c.beginPath(); c.ellipse(20,-46,40,22,-.15,0,7); c.fill(); /* l'aile */
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.beginPath(); c.arc(-30,-140,48,0,7); c.fill(); c.stroke(); /* la tête */
  c.fillStyle='#fd7e14'; c.strokeStyle='#c2410c'; c.beginPath(); c.moveTo(-72,-140); c.quadraticCurveTo(-112,-140,-108,-122); c.quadraticCurveTo(-90,-114,-70,-124); c.closePath(); c.fill(); c.stroke(); /* le bec */
  c.fillStyle='#212529'; c.beginPath(); c.arc(-44,-154,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-42,-157,2.5,0,7); c.fill();
  c.fillStyle='rgba(208,235,255,.35)'; c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); c.arc(-30,-140,74,0,7); c.fill(); c.stroke(); /* la bulle du casque */
  c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-62,-180,18,8,-.7,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-74,-74,92,18,8); c.fill(); c.stroke(); /* le col du casque */
  c.restore(); }

/* LA CHAMBRE : mur, tapis bleu, briques éparpillées */
function chambreAs89(c,T){ c.fillStyle='#fff3bf'; c.fillRect(-50,-50,1160,830); c.fillStyle='#ffe066'; for(let x=-40;x<1100;x+=90) c.fillRect(x,-50,10,560);
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-40,500,1140,300,40); c.fill(); c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.beginPath(); c.roundRect(-10,520,1080,260,30); c.stroke();
  for(const [x,y,w,coul,bord] of [[40,640,60,'#2f9e44','#1b5e20'],[330,690,40,'#fab005','#e67700'],[760,700,60,'#e03131','#a61e1e'],[990,640,40,'#7048e8','#4c2ab0'],[110,560,40,'#e03131','#a61e1e'],[960,560,60,'#2f9e44','#1b5e20']]) briqueAs89(c,x,y,w,30,coul,bord); }

FILMS['completer-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.98, '01-question':19.11, '01b-reponse':14.76, '02-commentaire':8.025, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['completer-symetrie'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Je')-.08, tFu=m0('fusée'), tMo=m0('moitié'), tAi=m0('aile'), tGa2=m0('gauche',2);
  const tCo=mq('Comment');
  const tMi=mr('miroir'), tRe=mr('retourne'), tDr=mr('droite'), LA=lettreT('01b-reponse','A'), tGl=mr('glisser'), tRt=mr('retourner'), LC=lettreT('01b-reponse','C'), tHa=mr('hauteur');
  const cHu=mc('hublot'), cCa=mc('carreau'), cOu=mc('Où');
  const AX=528, Y0=140, S=52; /* l'axe, le haut de la pointe, une case */
  const axe=(c,y0,s,o={})=>axeRSA(c,AX,y0-24,AX,y0+9*s+24,{coul:'#69db7c',lw:8,...o});
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la chambre, la fusée à moitié construite */
      chambreAs89(c,T); fuseeAs89(c,620,210,50); canardAs89(c,880,650,1.15,T); margoAs89(c,190,690,1.3,{coiffe:'casquette',teinte:'#e03131'});
      if(T<tMo) et(c,T,tFu,'une fusée en briques',528,80,66,BLEU); else if(T<tAi) et(c,T,tMo,'la moitié gauche',528,80,66,ROSE); else et(c,T,tAi,'son aile pointe à gauche',528,80,62,ORANGE);
      if(T>=tAi){ flecheRD(c,500,646,340,646,{u:rampeAs89(T,tGa2-.3,.5),coul:'#e67700',lw:14}); } }
    else if(T>=com){ /* à toi : le hublot à 1 carreau */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE); const G={x:198,y:160,s:110,cols:6,rows:3}; /* grand quadrillage : 660 px de large, l'axe au milieu */
      quadrillageRSA(c,G,{fond:'#f8f9fa',trait:'#adb5bd',lw:3,nombres:false,depart:0}); axeRSA(c,AX,150,AX,500,{coul:'#2b8a3e',lw:8});
      if(T>=cHu) hublotAs89(c,AX-110,270,44*Math.min(1.08,zoom(T,cHu,.35))); /* le hublot sur un nœud, à 1 carreau à gauche de l'axe */
      if(T>=cCa){ c.strokeStyle='#c2255c'; c.lineWidth=7; c.beginPath(); c.moveTo(AX-106,345); c.lineTo(AX-4,345); c.stroke(); for(const x of [AX-110,AX]){ c.beginPath(); c.moveTo(x,327); c.lineTo(x,363); c.stroke(); } et(c,T,cCa,'1 carreau',AX-55,410,58,ROSE); }
      et(c,T,cOu,`où est son jumeau${NBSP}?`,528,610,72,VERT); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); const v=douxAs89(rampeAs89(T,LA-.12,.6)), s=S-9*v, y0=Y0+8*v; /* la fusée reste grande (52 → 43) : juste la place des deux pièges dessous */
      plaqueAs89(c,AX,y0,s,9,9); fuseeAs89(c,AX,y0,s); fuseeAs89(c,AX,y0,s,{cote:1}); axe(c,y0,s); et(c,T,r+.1,'en bas, vers la droite',528,80,62,'#2b8a3e');
      /* A : l'aile GLISSÉE (même sens que l'aile gauche, pointe vers la gauche), en contour seul, posée à côté de la vraie aile pour ne pas la cacher */
      if(T>=tGl){ aileFAs89(c,AX,y0,s,[[9,5],[9,8],[6,8]],'#ffa94d'); ecrire(c,'A',AX+9.7*s,y0+6.9*s,46,'#ffa94d'); }
      if(T>=tHa){ aileFAs89(c,AX,y0,s,[[2,2],[2,5],[5,5]],'#ffa94d'); ecrire(c,'C',AX+5.8*s,y0+3.4*s,46,'#ffa94d'); }
      piegeTA(c,T,'A',90,590,['pas retournée'],LA,tGl,tRt,{taille:68,r:38,maxW:800}); piegeTA(c,T,'C',90,674,['pas à la même hauteur'],LC,tHa-.3,tHa+.3,{taille:66,r:38,maxW:800}); }
    else if(T>=r){ /* comme dans un miroir : la moitié droite se déplie */
      ardoise(c); plaqueAs89(c,AX,Y0,S,6,9); fuseeAs89(c,AX,Y0,S); fuseeAs89(c,AX,Y0,S,{cote:1,u:douxAs89(rampeAs89(T,tMi-.2,1.1))}); axe(c,Y0,S);
      if(T<tDr) et(c,T,tMi,'comme dans un miroir',528,80,66,BLEU); else et(c,T,tDr,'en bas, vers la droite',528,80,62,'#2b8a3e');
      if(T>=tDr) marqueFA(c,900,420,true,{s:90,u:rampeAs89(T,tDr,.4)}); }
    else { /* la demi-fusée et la question */
      ardoise(c); plaqueAs89(c,AX,Y0,S,6,9); fuseeAs89(c,AX,Y0,S); axe(c,Y0,S);
      if(T>=tCo){ et(c,T,tCo,`l’autre aile${NBSP}?`,528,80,66,ORANGE); ecrire(c,'?',AX+3*S,Y0+6.4*S,130*Math.min(1.1,zoom(T,tCo,.4)),'#ffd43b'); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Comment sera l’autre aile${NBSP}?`,tCo,mq('sera'),mq("l'autre"),mq('aile'))],pause:pauseQ,
    choix:[['En bas, vers la gauche','gauche'],['En bas, vers la droite','droite'],['En haut, vers la droite','droite',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('En bas, vers la droite',mr('en'),mr('bas'),mr('vers'),mr('la'),tDr)],suite:[] };
  poserMiniature(outils,q+3.5,'La fusée<br>en briques',ardoiseMini([['Comment sera','#ffd43b'],['l’autre aile ?']],560,310));
  return { clips,FIN,titre:"La fusée en briques",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
