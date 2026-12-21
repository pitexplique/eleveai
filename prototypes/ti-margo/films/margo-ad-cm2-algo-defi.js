/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — SHORT 118 : « Le skate », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-algo-defi-short.json.
   répète 4 fois : roule 10 m, quart de tour à droite → C au point de départ (un carré ; A oublie les quarts de tour). À toi : répète 3 fois (non donné).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD118).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD118(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD118(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD118(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAD118(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD118(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyAD118(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceAD118(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeAD118(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsAD118(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD118(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD118(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD118(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD118(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD118(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir);
  /* relecture 4 (20/12) : Ti Margo roule sur son SKATE, vu d'en haut (planche bleue, roues jaunes), dans le sens de la marche */
  c.fillStyle='#fab005'; for(const sx of [-1,1]) for(const sy of [-1,1]){ c.beginPath(); c.roundRect(sx*r*.8-r*.17,sy*r*1.1-r*.24,r*.34,r*.48,r*.08); c.fill(); }
  c.fillStyle='#1971c2'; c.strokeStyle='#0b3d6e'; c.lineWidth=r*.1; c.beginPath(); c.roundRect(-r*.62,-r*1.65,r*1.24,r*3.3,r*.6); c.fill(); c.stroke();
  c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD118(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* LA GRANDE PLACE : dalles grises */
function placeAD118(c){ c.fillStyle='#dee2e6'; c.fillRect(0,0,1056,720); c.strokeStyle='#ced4da'; c.lineWidth=3; for(let x=0;x<1056;x+=88){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,720); c.stroke(); } for(let y=0;y<720;y+=88){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); } }

FILMS['algo-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.37,"01-question":13.605,"01b-reponse":10.345,"02-commentaire":6.595,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['algo-defi'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  /* relecture 4 (20/12) : « sur mon skate » : un skate 3D sous les pieds de Ti Margo pendant tout le film (planche bleue, roues jaunes) ; Ti Margo est monté dessus */
  const skate=new THREE.Group(); racine.add(skate); const bois=toon(0x1971c2), jaune=toon(0xfab005), gris=toon(0xadb5bd);
  piece(skate,new RoundedBoxGeometry(1.5,.07,.6,4,.03),bois,[0,-.045,.16],CONTOUR_SOMBRE);
  for(const sx of [-.52,.52]){ piece(skate,new THREE.BoxGeometry(.1,.05,.46),gris,[sx,-.1,.16],CONTOUR_FIN);
    for(const sz of [-.11,.43]){ const g=new THREE.CylinderGeometry(.075,.075,.08,18); g.rotateX(Math.PI/2); piece(skate,g,jaune,[sx,-.15,sz],CONTOUR_FIN); } }
  const HSK=.225; /* hauteur du skate sous les pieds (roues comprises), en unités de Ti Margo */
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('skate')-.08, tB=lettre('01b-reponse','C');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const VI='#ae3ec9', BLC='#4263eb', X0=640, Y0=640, CT=260; /* corr-3 (20/12) : carré remonté de 20 px, « 10 m » du bas loin du cadre */
  function repete(c,T,t,x,y,w,txt,lignes,tl){ if(T<t) return; const h=tl*1.6, g=h+tl*.35, n=lignes.length; c.fillStyle=VI; c.fillRect(x,y+h-6,tl*.7,n*g+12); c.beginPath(); c.roundRect(x,y+h+n*g,w*.45,tl*.8,8); c.fill();
    blocAD118(c,T,t,x,y,w,txt,VI,tl); lignes.forEach(([tt,s],i)=>blocAD118(c,T,tt,x+tl*.9,y+h+tl*.25+i*g,w-tl*.9,s,BLC,tl)); }
  const P=[[X0,Y0],[X0,Y0-CT],[X0+CT,Y0-CT],[X0+CT,Y0],[X0,Y0]];
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAD118(c,T,t,txt,x,y,taille,coul,o);
    placeAD118(c);
    const n4=T>=com?'3':'4'; repete(c,T,T>=com?com:m0('fois'),30,30,540,`répète ${n4} fois`,[[T>=com?com:m0('mètres'),`roule 10 m`],[T>=com?com:m0('droite'),`quart de tour à droite`]],42);
    c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(X0,Y0,12,0,7); c.fill();
    if(T<q){ pionAD118(c,X0,Y0,26,0); tab.maj(); return; }
    if(T<com){ const rep=T>=r;
      if(!rep){ pionAD118(c,X0,Y0,26,0); et(mq('arriver'),`où vais‑je arriver${NBSP}?`,528,330,46,ROSE,{lueur:1,fond:'#fff'}); }
      else { const t0=mr('Quatre'), t1=mr('carré'), k=pr(T,t0,t1-t0)*4, n=Math.floor(k), fr=k-n, pts=P.slice(0,Math.min(4,n)+1); if(n<4&&fr>0) pts.push([P[n][0]+(P[n+1][0]-P[n][0])*fr,P[n][1]+(P[n+1][1]-P[n][1])*fr]);
        if(k>0) cheminAD118(c,pts,ORANGE,9,1); const fin=pts[pts.length-1]; pionAD118(c,fin[0],fin[1],26,(Math.min(3,n)+(n<3?(fr>.85?(fr-.85)/.15:0):n>=4?douxE(entreE(T,t1+.1,t1+.7)):0))*Math.PI/2);   /* relecture 7 : le 4e quart de tour se voit, à l'arrivée ; le skate finit comme au départ, vers le haut */
        for(let i=0;i<Math.min(4,k>=4?4:Math.min(3,Math.ceil(k)));i++){ const M=[[X0-88,Y0-CT/2],[X0+CT/2,Y0-CT-62],[X0+CT+88,Y0-CT/2],[X0+CT/2,Y0+38]][i]; /* corr-3b (20/12) : « 10 m » des côtés écartés, le pion ne les frôle plus */ et(i<3?t0:t1+.1,'10 m',M[0],M[1],30,'#343a40',{fond:'#fff'}); }
        if(T>=mr('départ')) et(mr('départ'),[`je reviens`,`au départ${NBSP}!`],820,212,42,VERT,{lueur:1,fond:'#fff',maxW:440}); /* corr-3 : sur 2 lignes, au-dessus du « 10 m » du haut */
        if(T>=mr('oublie')){ flecheAD118(c,X0-150,Y0,X0-150,350,ROUGE,7,pr(T,mr('oublie'),.6),1); et(mr('oublie'),[`A : sans quart`,`de tour, tout droit`],260,560,42,ROUGE,{fond:'#fff',maxW:420}); } }
      tab.maj(); return; }
    pionAD118(c,X0,Y0,26,0); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(0,312,1056,408); /* corr-3b : voile sous le programme */ et(com,`À${NBSP}toi${NBSP}!`,850,60,56,ORANGE);
    et(mc('arrivé'),`où serais‑je arrivé${NBSP}?`,528,400,46,ROSE,{lueur:1,fond:'#fff'});
    tab.maj();
  }
  const phraseQ=[phraseE(`Où vais‑je arriver${NBSP}?`,[mq('Où'),mq('vais-je'),mq('arriver')])];
  const rep=[phraseE(`4${NBSP}côtés, 4${NBSP}quarts${NBSP}de${NBSP}tour${NBSP}:`,[mr('Quatre'),mr('quatre',2)]),phraseE(`un carré, je reviens au${NBSP}départ${NBSP}!`,[mr('un'),mr('carré'),mr('je',2),mr('reviens'),mr('au')])];
  poserMiniature(outils,q-.3,`Où vais‑je arriver${NBSP}?`,ardoiseMini([["le skate","#f8f9fa"],["répète 4 fois","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le skate",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["40\u00a0m devant moi","10\u00a0m à droite","à mon point de départ"]).map((x,i)=>i===2?[`<span style="font-size:37px;white-space:nowrap;letter-spacing:-.4px">${x[0]}</span>`,x[1],x[2]]:x),   /* ml6 : la carte C sur une seule ligne */
      tete:[[r+.1,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();
      if(!gros) cam.y-=dansF?.62:.2; /* relecture 4 (2) : toute la scène un peu plus haut, les roues du skate restent au-dessus de y 1680 (zone sûre) */
      scene.y=HSK*(scene.taille||1); /* relecture 4 : debout SUR le skate, les roues posées au sol */
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); scene.y=HSK*(scene.taille||1); }
    } };
};
