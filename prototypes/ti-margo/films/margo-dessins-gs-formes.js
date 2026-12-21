/* ============================================================
   Dessins et cadre communs du LOT 6 de grande section : « Les formes » et « Se repérer dans l'espace » (épisodes 32 → 41, 21/12/2026).
   Chargé en dernier par films/margo-gs.js et films/margo-gs-paysage.js. Suffixe GF. Modèles : margo-gs-paysage-forme-pareille.js, margo-gs-forme-pareille.js.

   UNE FORME est un objet F = { type, x, y, t, r, h, a, pts } ; (x, y) = son centre, a = l'angle (rotation PURE, jamais d'aplatissement) :
     'triangle'  t = la base ; équilatéral, sauf si h = la hauteur. Pointe en haut si a = 0.   Côtés : 0 = droit, 1 = bas (la base), 2 = gauche.
     'carre'     t = le côté.                                                                  Côtés : 0 = haut, 1 = droit, 2 = bas, 3 = gauche.
     'rectangle' t = la longueur, r = longueur ÷ largeur (1.8). COUCHÉ si a = 0, debout si a = PI/2.  Longs = LONGS_GF [0, 2], courts = COURTS_GF [1, 3].
     'disque'    t = le diamètre. Ni côté ni sommet.
     'polygone'  pts = [[u, v], …] dans le sens des aiguilles d'une montre, autour de (0, 0), multipliés par t. Côté k = du sommet k au suivant.
     trou        { s, g } : forme OUVERTE au sommet s, un trou de g pixels de chaque côté du sommet, bouts droits (g ≥ 3 × ep : le trou se voit bien). À dessiner avec creux: true (rien dedans).
   LES CADRES : l'ardoise (tab, x de -105 à 1162 en paysage, 0 à 1056 en short ; y de 0 à 720), ou le PLEIN ÉCRAN (K.fond : pixels 1920 × 1080 ou
   1080 × 1920, Ti Margo en 3D par-dessus). La carte n'a rien à lire : « Question ! », A, B, C et trois grands dessins.
   ============================================================ */

/* ---------- couleurs : le nom dit par la voix → [remplissage, bord] ; PLOMB_GF = le bord des vitres ---------- */
const COUL_GF={rouge:['#f03e3e','#8f1111'],jaune:['#ffd43b','#a86f00'],bleu:['#3b8ef0','#0b4a8f'],vert:['#40c057','#1b6e2d'],violet:['#9775fa','#4a2aa8'],orange:['#ff922b','#a84300'],
  rose:['#ff8fc0','#a61e5a'],blanc:['#ffffff','#495057'],marron:['#a9744f','#5c3317'],gris:['#adb5bd','#495057'],noir:['#343a40','#101214']};
const PLOMB_GF='#343a46', LONGS_GF=[0,2], COURTS_GF=[1,3];

/* ---------- géométrie ---------- */
/* les sommets autour du centre, sans rotation */
function pointsGF(F){ const t=F.t;
  if(F.type==='triangle'){ const h=F.h??t*Math.sqrt(3)/2; return [[0,-h*2/3],[t/2,h/3],[-t/2,h/3]]; }
  if(F.type==='carre'||F.type==='rectangle'){ const l=F.type==='carre'?t:t/(F.r??1.8); return [[-t/2,-l/2],[t/2,-l/2],[t/2,l/2],[-t/2,l/2]]; }
  if(F.type==='polygone') return F.pts.map(([u,v])=>[u*t,v*t]);
  return []; }
/* les sommets à l'écran */
function sommetsGF(F){ const co=Math.cos(F.a||0), si=Math.sin(F.a||0); return pointsGF(F).map(([u,v])=>[F.x+u*co-v*si,F.y+u*si+v*co]); }
/* le point du côté k, à la fraction u (0 → 1) ; sur un disque : le point du bord, u = un tour */
function pointCoteGF(F,k,u){ if(F.type==='disque'){ const p=-Math.PI/2+u*2*Math.PI+(F.a||0); return [F.x+Math.cos(p)*F.t/2,F.y+Math.sin(p)*F.t/2]; }
  const S=sommetsGF(F), [x0,y0]=S[k%S.length], [x1,y1]=S[(k+1)%S.length]; return [x0+(x1-x0)*u,y0+(y1-y0)*u]; }
/* de la forme F0 à la forme F1 (place, taille, angle) ; u = 0 → 1 */
const melangeGF=(F0,F1,u)=>{ const m=k=>(F0[k]||0)+((F1[k]||0)-(F0[k]||0))*u; return {...F0,x:m('x'),y:m('y'),t:m('t'),a:m('a')}; };
/* monte à t0 (l'instant du mot), s'éteint à t1 en e secondes */
const lumGF=(T,t0,t1=1e9,d=.2,e=.15)=>douxE(entreE(T,t0-.08,t0-.08+d))*(1-douxE(entreE(T,t1,t1+e)));
/* les sommets écartés de d vers l'extérieur (d < 0 : vers l'intérieur) : les coins restent nets */
function ecarteGF(P,d){ const n=P.length, N=P.map((p,k)=>{ const q=P[(k+1)%n], L=Math.hypot(q[0]-p[0],q[1]-p[1])||1; return [(q[1]-p[1])/L,(p[0]-q[0])/L]; });
  return P.map((p,k)=>{ const a=N[(k+n-1)%n], b=N[k], m=d/Math.max(.15,1+a[0]*b[0]+a[1]*b[1]); return [p[0]+(a[0]+b[0])*m,p[1]+(a[1]+b[1])*m]; }); }
/* le bord droit de la forme à l'écran, grossie de 8 % (z) et côtés allumés : à comparer au bord de la carte (745 sur l'ardoise en paysage) */
const droiteGF=(F,{ep=14,z=1.08}={})=>F.type==='disque'?F.x+F.t*z/2+ep*1.05:Math.max(...ecarteGF(sommetsGF({...F,t:F.t*z,...(F.h?{h:F.h*z}:{})}),ep*1.05).map(p=>p[0]));
/* le contour d'une forme ouverte : du bord du trou au bord du trou */
function ouvertGF(P,{s,g}){ const n=P.length, S=P[s], vers=q=>{ const L=Math.hypot(q[0]-S[0],q[1]-S[1]); return [S[0]+(q[0]-S[0])*g/L,S[1]+(q[1]-S[1])*g/L]; };
  return [vers(P[(s+1)%n]),...Array.from({length:n-1},(_,i)=>P[(s+1+i)%n]),vers(P[(s+n-1)%n])]; }

/* ---------- dessiner une forme ----------
   coul = un nom de COUL_GF ou une couleur ; bord, ep = le contour (épais, sommets nets) ; verre = une vitre (plomb, reflets, lumière de couleur autour) ;
   cotes = l'intensité de chaque côté [0 → 1, …] (l'or s'amincit en s'éteignant, il ne pâlit pas : jamais de contour marron) ; tour = l'intensité du bord entier
   (le disque) ; lueur = halo derrière ; alpha ; pointille = le contour seul ; creux = rien dedans, une bande de la couleur, large de ep, cernée (planches, forme ouverte). */
function formeGF(c,F,{coul='bleu',bord=null,ep=12,verre=false,cotes=[],tour=0,lueur=0,alpha=1,pointille=false,decor=null,creux=!!F.trou}={}){ if(alpha<=0||F.t<=0) return;
  const [f,b0]=COUL_GF[coul]||[coul,'#343a40'], b=bord||(verre?PLOMB_GF:b0), P=pointsGF(F), O=F.trou?ouvertGF(P,F.trou):null;
  const chemin=()=>{ c.beginPath(); if(F.type==='disque') c.arc(0,0,F.t/2,0,2*Math.PI); else (O||P).forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); if(!O) c.closePath(); };
  c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.globalAlpha*=alpha; c.lineJoin='miter'; c.miterLimit=12;
  if(pointille){ c.strokeStyle=b0; c.lineWidth=ep; c.setLineDash([ep*2.2,ep*1.6]); chemin(); c.stroke(); c.restore(); return; }
  if(lueur>0){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=46; c.strokeStyle='#ffd43b'; c.lineWidth=ep*2.6; chemin(); c.stroke(); c.stroke(); c.restore(); }
  if(creux){ c.save(); if(O){ /* les bouts, cernés eux aussi */ c.lineCap='butt'; const m=O.length-1, bout=(p,q)=>{ const L=Math.hypot(p[0]-q[0],p[1]-q[1]); return [p[0]+(p[0]-q[0])*4/L,p[1]+(p[1]-q[1])*4/L]; }; c.strokeStyle=b; c.lineWidth=ep+8; c.beginPath(); c.moveTo(...bout(O[0],O[1])); for(let k=1;k<m;k++) c.lineTo(...O[k]); c.lineTo(...bout(O[m],O[m-1])); c.stroke(); } else { c.strokeStyle=b; c.lineWidth=ep+8; chemin(); c.stroke(); }
    c.strokeStyle=f; c.lineWidth=ep; chemin(); c.stroke(); c.restore(); }
  else { if(verre){ c.save(); c.shadowColor=f; c.shadowBlur=60; c.fillStyle=f; chemin(); c.fill(); c.fill(); c.restore(); }
  c.fillStyle=f; chemin(); c.fill();
  if(verre||decor){ c.save(); chemin(); c.clip();
    if(verre){ const R=F.t*.75, g=c.createRadialGradient(-F.t*.08,-F.t*.08,0,0,0,R); g.addColorStop(0,'rgba(255,255,255,.5)'); g.addColorStop(.75,'rgba(255,255,255,.06)'); g.addColorStop(1,'rgba(0,0,0,.08)'); c.fillStyle=g; c.fillRect(-R*2,-R*2,R*4,R*4);
      c.fillStyle='rgba(255,255,255,.34)'; for(const [p,w] of [[-.3,.13],[-.1,.05]]){ c.beginPath(); c.moveTo((p-.6)*F.t,F.t); c.lineTo((p-.6+w)*F.t,F.t); c.lineTo((p+.6+w)*F.t,-F.t); c.lineTo((p+.6)*F.t,-F.t); c.closePath(); c.fill(); } }
    if(decor) decor(c,F); c.restore(); }
  if(ep>0){ c.strokeStyle=b; c.lineWidth=ep; chemin(); c.stroke(); } }
  /* les côtés allumés : or, liseré orange ; un côté s'allume EN ENTIER. Deux côtés allumés voisins se raccordent en coin net ;
     à côté d'un côté éteint, bout droit au ras du contour ; au bord d'un trou, bout droit. */
  const n=P.length, halo=l=>{ c.shadowColor=`rgba(255,136,0,${Math.min(1,l)})`; c.shadowBlur=30; }, L=P.map((_,k)=>Math.min(1,cotes[k]||0));
  const T1=Math.max(Math.min(1,tour),!O&&n&&L.every(l=>l===L[0])?L[0]:0);
  if(T1>.02){ c.save(); halo(T1); c.strokeStyle='#e8590c'; c.lineWidth=ep*2.1*T1; chemin(); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffe34d'; c.lineWidth=ep*1.35*T1; chemin(); c.stroke(); c.restore(); }
  else if(L.some(l=>l>.02)){ const {s=-1,g=0}=F.trou||{};
    const W=ep*2.1, h0=ep/2, allume=k=>L[k]>.02;
    /* e = de combien la bande dépasse le sommet p (vers l'extérieur du côté) pour finir au ras du contour du côté voisin éteint, qui part vers v ; u = la direction du côté, depuis p */
    const bandes=(w,rentre)=>{ c.beginPath(); P.forEach((p,k)=>{ if(!allume(k)) return; const d=w*L[k]/2, D=W*L[k]/2, E=ecarteGF(P,d), I=ecarteGF(P,-d), k1=(k+1)%n, q=P[k1], l=Math.hypot(q[0]-p[0],q[1]-p[1]), u=[(q[0]-p[0])/l,(q[1]-p[1])/l], N=[u[1]*d,-u[0]*d];
        const bout=(S,sg,v,trou)=>{ const m=Math.hypot(v[0]-S[0],v[1]-S[1]), co=sg*(u[0]*(v[0]-S[0])+u[1]*(v[1]-S[1]))/m, si=Math.sqrt(Math.max(.02,1-co*co)), e=(trou?4-g:Math.max(-h0,Math.min(h0,(h0-D*co)/si)))-rentre*L[k], a=[S[0]-sg*u[0]*e,S[1]-sg*u[1]*e]; return [[a[0]+N[0],a[1]+N[1]],[a[0]-N[0],a[1]-N[1]]]; };
        const kp=(k+n-1)%n, k2=(k+2)%n, a=k===s||!allume(kp)?bout(p,1,P[kp],k===s):[E[k],I[k]], b=k1===s||!allume(k1)?bout(q,-1,P[k2],k1===s):[E[k1],I[k1]];
        [a[0],b[0],b[1],a[1]].forEach((r,i)=>i?c.lineTo(...r):c.moveTo(...r)); c.closePath(); }); c.fill(); };
    c.save(); halo(Math.max(...L)); c.fillStyle='#e8590c'; bandes(W,0); c.shadowBlur=0; c.fillStyle='#ffe34d'; bandes(ep*1.35,(W-ep*1.35)/2); c.restore(); }
  c.restore(); }
/* les intensités des côtés : ks = les côtés allumés, l = leur intensité */
const cotesGF=(n,ks,l=1)=>Array.from({length:n},(_,k)=>ks.includes(k)?l:0);

/* Une petite lumière qui fait le tour du bord (« pas de sommet », « pas de côté ») ; u = 0 → 1, un tour */
function lumiereTourGF(c,F,u,r=20){ if(u<=0||u>=1) return; const [x,y]=pointCoteGF(F,0,u); c.save(); c.shadowColor='#ff8800'; c.shadowBlur=30; c.fillStyle='#fff3bf'; c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.restore(); }

/* ---------- la même forme en SVG (carte, miniatures) : mêmes couleurs, même angle, même contour ---------- */
let _idGF=0;
/* un <g>, à poser dans un <svg> */
function formeSvgGF(F,{coul='bleu',bord=null,ep=12,verre=false,decor='',creux=!!F.trou}={}){ const [f,b0]=COUL_GF[coul]||[coul,'#343a40'], b=bord||(verre?PLOMB_GF:b0), id='gf'+(++_idGF), t=F.t, n=v=>+v.toFixed(2);
  const corps=att=>F.type==='disque'?`<circle r="${n(t/2)}" ${att}/>`:`<polygon points="${pointsGF(F).map(p=>p.map(n).join(',')).join(' ')}" ${att}/>`;
  const bande=(p,w)=>`<polygon points="${[[p-.6,1],[p-.6+w,1],[p+.6+w,-1],[p+.6,-1]].map(q=>q.map(v=>n(v*t)).join(',')).join(' ')}" fill="#fff" fill-opacity=".34"/>`;
  if(creux){ const P=pointsGF(F), O=F.trou?ouvertGF(P,F.trou):null, bout=(p,q)=>{ const L=Math.hypot(p[0]-q[0],p[1]-q[1]); return [p[0]+(p[0]-q[0])*4/L,p[1]+(p[1]-q[1])*4/L]; }, m=O&&O.length-1;
    const trait=(Q,k,w)=>{ const at=`fill="none" stroke="${k}" stroke-width="${w}" stroke-linejoin="miter" stroke-miterlimit="12"`; return O?`<polyline points="${Q.map(p=>p.map(n).join(',')).join(' ')}" ${at}/>`:corps(at); };
    return `<g transform="translate(${n(F.x||0)} ${n(F.y||0)}) rotate(${n((F.a||0)*180/Math.PI)})">${trait(O&&[bout(O[0],O[1]),...O.slice(1,m),bout(O[m],O[m-1])],b,ep+8)}${trait(O,f,ep)}</g>`; }
  return `<g transform="translate(${n(F.x||0)} ${n(F.y||0)}) rotate(${n((F.a||0)*180/Math.PI)})"><clipPath id="${id}">${corps('')}</clipPath>${corps(`fill="${f}"`)}`
    +(verre||decor?`<g clip-path="url(#${id})">${verre?`<radialGradient id="${id}r" gradientUnits="userSpaceOnUse" cx="${n(-t*.08)}" cy="${n(-t*.08)}" r="${n(t*.75)}"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".75" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></radialGradient><rect x="${n(-t*1.5)}" y="${n(-t*1.5)}" width="${n(t*3)}" height="${n(t*3)}" fill="url(#${id}r)"/>`+bande(-.3,.13)+bande(-.1,.05):''}${decor}</g>`:'')
    +corps(`fill="none" stroke="${b}" stroke-width="${ep}" stroke-linejoin="miter" stroke-miterlimit="12"`)+'</g>'; }
/* le milieu et la taille de l'encombrement d'une forme (avec son angle) : [xm, ym, largeur, hauteur], sans le contour */
function boiteGF(F){ if(F.type==='disque') return [F.x,F.y,F.t,F.t]; const S=sommetsGF(F), X=S.map(p=>p[0]), Y=S.map(p=>p[1]), a=Math.min(...X), b=Math.max(...X), d=Math.min(...Y), e=Math.max(...Y); return [(a+b)/2,(d+e)/2,b-a,e-d]; }
/* un choix de la carte : F centrée dans un cadre w × h ; k = zoom, le MÊME pour les trois choix (l'encombrement × k + le contour doit tenir dans h) */
const CHOIX_GF={paysage:[330,222],short:[380,186]};
function choixSvgGF(F,o={},{w=330,h=222,k=1}={}){ return `<svg width="${w}" height="${h}" viewBox="${-w/2} ${-h/2} ${w} ${h}" style="display:block;overflow:visible"><g transform="scale(${k})">${(([x,y])=>formeSvgGF({...F,x:-x,y:-y},o))(boiteGF({...F,x:0,y:0}))}</g></svg>`; }

/* ---------- les pastilles A, B, C du tableau (mêmes couleurs que la carte) ----------
   placePastilleGF : le centre d'une pastille de rayon r posée à côté de F, dans la direction dir (-2.2 = en haut à gauche), sans jamais la toucher, même grossie et côtés allumés ; tourne = la forme va tourner sur place, on laisse passer ses coins.
   Dans un film : K.pastilles(c, T, i, [FA, FB, FC], {dirs}), voir kitGF. */
function placePastilleGF(F,dir=-2.2,{r=34,ep=14,marge=9,z=1.08,tourne=false}={}){ const m=r+marge+ep*1.05, co=Math.cos(dir), si=Math.sin(dir); if(F.type==='disque'){ const d=F.t*z/2+m; return [F.x+co*d,F.y+si*d]; }
  const S=sommetsGF({...F,t:F.t*z,...(F.h?{h:F.h*z}:{})}), n=S.length; let d=tourne?Math.max(...pointsGF(F).map(p=>Math.hypot(...p)))+r+marge+ep/2:0; for(;d<3000;d+=1){ const x=F.x+co*d, y=F.y+si*d; let dans=false, min=1e9;
    for(let k=0;k<n;k++){ const [a,b]=S[k], [e,f]=S[(k+1)%n], X=e-a, Y=f-b, u=Math.max(0,Math.min(1,((x-a)*X+(y-b)*Y)/(X*X+Y*Y))); min=Math.min(min,Math.hypot(x-a-u*X,y-b-u*Y)); if((b>y)!==(f>y)&&x<a+(y-b)*X/Y) dans=!dans; }
    if(!dans&&min>=m) break; } return [F.x+co*d,F.y+si*d]; }
function pastilleGF(c,x,y,lettre,{r=34,z=1,bon=0,pale=0}={}){ if(z<=0) return; const k=z*(1+.16*bon); c.save(); c.translate(x,y); c.scale(k,k); 
  if(bon>0){ c.save(); c.shadowColor='#ffb700'; c.shadowBlur=34*bon; c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,r+9*bon,0,7); c.fill(); c.restore(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,r+4,0,7); c.fill(); c.fillStyle=bon>0?'#2f9a3a':pale>0?`rgb(${23+137*pale},${69+107*pale},${42+125*pale})`:'#17452a'; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  c.fillStyle='#fff'; c.font=`800 ${Math.round(r*1.42)}px ${getComputedStyle(document.body).fontFamily}`; c.textAlign='center'; c.textBaseline='alphabetic'; const h=c.measureText(lettre); c.fillText(lettre,0,(h.actualBoundingBoxAscent-h.actualBoundingBoxDescent)/2); c.restore(); }

/* ---------- le doigt ----------
   doigtGF : le bout de l'index touche (x, y) ; a = la direction d'où vient le bras (0 = de la droite, PI/2 = d'en bas, PI = de la gauche, -PI/2 = d'en haut).
   qui = 'margo' (vert, « mon doigt »), 'enfant', 'gant' (une personne de métier). Le bras est long : il est coupé net au bord intérieur
   du cadre = [x, y, w, h] (par défaut CADRE_GF, l'établi du film 32, sur l'ardoise ; rien en plein écran). Table ou panneau différent : donner SON intérieur.
   Dans un petit panneau, le doigt entre par le BAS : a entre PI/2 - 0.15 et PI/2 + 0.15 pour tous les côtés. */
const CADRE_GF=[-83,23,1222,674];
const PEAU_GF={margo:['#8cc81e','#2c6b1f','#8cc81e'],enfant:['#f1c27d','#a0612b','#ffd43b'],gant:['#f59f00','#8f4d00','#4263eb']};   /* gants : le même orange partout, sur la personne aussi */
function doigtGF(c,x,y,s=1,a=Math.PI/2,{qui='margo',manche=null,bras=1500,cadre=c.canvas.pleinGF?null:CADRE_GF}={}){ const [p,b,m0]=PEAU_GF[qui], m=manche||m0; c.save(); if(cadre){ c.beginPath(); c.rect(...cadre); c.clip(); } c.translate(x,y); c.rotate(a+Math.PI/2); c.scale(s,s);
  c.strokeStyle=b; c.lineWidth=5; c.lineJoin='round';
  c.fillStyle=m; c.beginPath(); c.roundRect(-14,-190-bras,54,bras+40,10); c.fill(); c.stroke();
  if(qui==='margo'){ c.fillStyle='#4aa02c'; for(let k=0;k*74<Math.min(bras,900);k++){ c.beginPath(); c.ellipse(k%2?26:0,-230-k*74,8,11,.4,0,7); c.fill(); } }
  c.fillStyle=p; if(qui!=='margo'){ c.beginPath(); c.roundRect(-20,-176,66,34,10); c.fill(); c.stroke(); }
  c.beginPath(); c.roundRect(-34,-128,24,58,12); c.fill(); c.stroke();                                    /* le pouce */
  c.beginPath(); c.roundRect(-22,-160,70,84,24); c.fill(); c.stroke();                                    /* la paume */
  for(const dx of [40,23]){ c.beginPath(); c.roundRect(dx-11,-104,23,42,11); c.fill(); c.stroke(); }      /* les doigts repliés */
  c.beginPath(); c.roundRect(-13,-112,26,112,13); c.fill(); c.stroke();                                   /* l'index */
  if(qui==='margo'){ c.beginPath(); c.arc(0,-12,17,0,7); c.fill(); c.stroke(); }
  c.fillStyle=p; c.fillRect(-10.5,-118,21,30); c.restore(); }
/* Le doigt suit les côtés : etapes = [[k, tDépart, tArrivée, direction du bras], …]. Renvoie {x, y, a} à l'instant T (avant : au départ ; après : à l'arrivée). */
function suiviGF(T,F,etapes){ let [k,t0,t1,a]=etapes[0], a0=a; for(const e of etapes){ if(T>=e[1]){ a0=a; [k,t0,t1,a]=e; } } const i=etapes.findIndex(e=>e[0]===k&&e[1]===t0); a0=i>0?etapes[i-1][3]:a;
  const u=douxE(entreE(T,t0,t1)), [x,y]=pointCoteGF(F,k,u); return {x,y,a:a0+(a-a0)*Math.min(1,u*1.6)}; }

/* ---------- un décor peint une seule fois ---------- */
/* peindre(c) reçoit les coordonnées de l'ardoise (ou du plein écran si plein) ; renvoie une fonction (c) => recopie */
function decorGF(peindre,plein=false){ let cv=null; const [x0,w,h,k]=plein?[0,LARGEUR,HAUTEUR,1]:[-106,1268,720,1.25];
  return c=>{ if(!cv){ cv=document.createElement('canvas'); cv.width=Math.round(w*k); cv.height=Math.round(h*k); const d=cv.getContext('2d'); d.setTransform(k,0,0,k,-x0*k,0); peindre(d); } c.drawImage(cv,x0,0,w,h); }; }

/* ---------- LE CADRE D'UN FILM ----------
   K = kitGF(outils, DUR, apres, {paysage}) : clips, A, m, lettre, fin, t, FIN (comme kitCT), tab (l'ardoise), fond (la toile plein écran, contexte 2D), question({…}).
   K.pastilles(c, T, i, [FA, FB, FC], {dirs:[a, b, c], tourne:[…], r, ep}) : A, B, C à côté des trois grands dessins de la question i (0, 1…), en haut à gauche par défaut.
   À appeler APRÈS les formes, dans la question ET dans la réponse, avec les formes à leur place de départ (ou avec la forme qui bouge, si la pastille doit la suivre).
   Sur le chemin de la bonne forme et du bras du doigt, rien : mettre la pastille de l'autre côté (-0.9 = en haut à droite).
   Chaque lettre arrive quand la voix la dit, reste pendant le compte à rebours, et la bonne s'allume au mot de la réponse. Erreur si une forme passe sous la carte.
   Rien à lire, pas d'écran eleveai.fr : le dernier clip dit « C'est fini. À bientôt ! », puis l'écran s'assombrit tout seul. */
function kitGF(outils,DUR,apres,{paysage=PAYSAGE,yTab=5.15}={}){ const clips=enchainer(.4,Object.keys(DUR),DUR,apres), A=Object.fromEntries(clips), {mot}=voixDe(A), avant=new Set(scene3d.children);
  const m=clip=>(w,k=1)=>mot(clip,w,k), dernier=clips[clips.length-1][0], fin=x=>A[x]+DUR[x];
  const lettre=(clip,l)=>{ let k=1,t=null; for(;;k++){ try{ t=mot(clip,l,k); }catch(e){ break; } } if(t===null) throw new Error(clip+' : lettre introuvable '+l); return t; };
  let tab; if(paysage){ poserClasse(); tab=cadrePaysageE(); } else { poserClasse().pot.visible=false; tab=poserTableau({L:4.4,H:3,x:0,y:yTab}); carteCoteE(); }
  const classe=scene3d.children.filter(o=>!avant.has(o)&&o!==tab.g);
  outils.panneau.style.display='none'; cssCartes(); const css=document.createElement('style'); css.textContent=`#fin,#cq,#pause{display:none!important;} #carte .choix>span{flex:1;display:flex;justify-content:center;align-items:center;line-height:0;}`+(paysage
    ?`#titre{font-size:52px;} #carte .tete{margin-bottom:4px;} #carte .choix{padding:2px 14px;margin:8px 0;gap:8px;min-height:${CHOIX_GF.paysage[1]+14}px;}`
    :`#titre{font-size:60px;} #carte{top:968px!important;} #carte .tete{margin-bottom:2px;} #carte .choix{padding:0 14px;gap:8px;min-height:${CHOIX_GF.short[1]+8}px;}
      #carte{padding:8px 14px!important;} #carte .tete{font-size:40px;padding:2px 26px;line-height:1.3;} #carte .choix{margin:4px 2px;} #carte #rebours{height:20px;margin:6px 14px 2px;}`); document.head.append(css);
  const toile=document.createElement('canvas'); toile.pleinGF=true; toile.width=LARGEUR; toile.height=HAUTEUR; toile.style.cssText='position:fixed;left:0;top:0;z-index:1;display:none;'; document.body.append(toile);
  const voile=document.createElement('div'); voile.style.cssText='position:fixed;inset:0;z-index:40;background:#101830;opacity:0;pointer-events:none;'; document.body.append(voile);
  const tBye=mot(dernier,'bientôt'), FIN=+(fin(dernier)+1.9).toFixed(2);
  const Qs=[];
  return {clips,A,mot,m,lettre,tab,Qs,fond:toile.getContext('2d'),fin,t:clips.map(x=>x[1]),FIN,tBye,dernier,paysage,
    /* plein écran (la classe et l'ardoise disparaissent) ou classe */
    plein(v){ toile.style.display=v?'block':'none'; for(const o of classe) o.visible=!v; tab.g.visible=!v; },
    /* l'écran s'assombrit après « À bientôt ! » */
    nuit(T){ voile.style.opacity=window.MINI?0:.94*douxE(entreE(T,tBye+.65,FIN-.25)); },
    pastilles(c,T,i,formes,{dirs=[],tourne=[],r=paysage?32:40,ep=14}={}){ const [,,L,tOk,bonne]=Qs[i], lim=c.canvas.pleinGF?1280:738;
      formes.forEach((F,k)=>{ if(paysage&&droiteGF(F,{ep})>lim) throw new Error(`forme ${'ABC'[k]} sous la carte : ${Math.round(droiteGF(F,{ep}))} > ${lim}`);
        const [x,y]=placePastilleGF(F,dirs[k]??-2.2,{r,ep,tourne:tourne[k]}), l=lumGF(T,tOk,1e9,.3); if(paysage&&x+r+4>lim+6) throw new Error(`pastille ${'ABC'[k]} sous la carte : ${Math.round(x+r+4)} > ${lim+6}`); pastilleGF(c,x,y,'ABC'[k],{r,z:T<L[k]?0:zoom(T,L[k],.3),bon:k===bonne?l:0,pale:k===bonne?0:l}); }); },
    /* une question : choix = [[svg, instant du contenu], …] ; bonne = 0, 1 ou 2 ; finR = quand la carte s'en va */
    question({qc,rc,bonne,finR,choix}){ const tOk=mot(rc,'ABC'[bonne]); Qs.push([A[qc],A[rc],choix.map((_,i)=>lettre(qc,'ABC'[i])),tOk,bonne]); return { qc,rc,finR:finR??fin(rc)+.8,cpt:fin(qc)+.1,rebours:10,bonne,tBon:tOk-A[rc],phrase:[],pause:[],
      choix:choix.map(([s,t],i)=>[s,lettre(qc,'ABC'[i])-A[qc],t-A[qc]]),tete:[[A[rc]+.1,'Réponse '],[tOk,'ABC'[bonne]+' !']],reponse:[],suite:[] }; }}; }

/* ---------- Ti Margo en plein écran : ses pieds à (x, sol) en pixels, ech = pixels par unité (il mesure environ 3,3 × ech de haut) ---------- */
function camPleinGF(cam,{x,sol,ech,ry=-.12}){ cam.x=0; cam.e=0; cam.d=HAUTEUR/(ech*2*Math.tan(20*Math.PI/180)); cam.y=(sol-HAUTEUR/2)/ech; scene.x=(x-LARGEUR/2)/ech; scene.y=0; scene.z=0; scene.ry=ry; scene.taille=.9; }
/* sa main droite va au pixel (px, py) ; même réglage que camPleinGF */
function mainVersGF(P,px,py,{sol,ech},geste='poing'){ const D=HAUTEUR/(ech*2*Math.tan(20*Math.PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=1, k=1;
  for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.gesteD=geste; P.md.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cd.set(.45+mx*.45,1.62,.2); }

/* ---------- Ti Margo joue ----------
   plein(T) → {x, sol, ech, ry} si la scène est en plein écran, null si on est devant l'ardoise.
   geste(P, T, g) → true si le film a posé son propre geste. Entre une question et la fin de sa réponse, en paysage, la caméra s'approche :
   l'ardoise remplit l'écran (x de -103 à 1159, la carte couvre x > 745), Ti Margo est hors champ. qs = [[début question, début réponse, fin], …] */
function jouerGF(K,dessiner,{acc=.4,qs,f,plein=()=>null,geste=null}){ return (P,T,cam)=>{ const g=gestes(P,T), pl=plein(T), i=qs.findIndex(([a,,b])=>T>=a&&T<b), Q=qs[i]; K.plein(!!pl); K.nuit(T);
  /* la carte grandit : la ligne A, B ou C arrive avec sa lettre (pas de grand cadre vide pendant la question) */
  for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
  if(pl) camPleinGF(cam,pl);
  else if(K.paysage){ camPaysageE(cam,{gros:false,fin:false}); if(Q&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } }
  else { cadrer(cam,{gros:false,large:false}); tiMargoCoteE(); }
  dessiner(T);
  if(T>=f) g.salut(T-f,K.FIN-f+1); else if(geste&&geste(P,T,g)){ /* geste du film */ } else if(T<acc+1.4) g.salut(T-acc,1.4);
  else if(Q) T<Q[1]?g.reflechit():g.fier(); else if(pl) g.ouvre(); else g.montre();
  if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=0; scene.taille=.9; scene.cacherOmbre=false; P.jaw=.62; g.fier();
    if(K.paysage){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; } else { scene.z=-1.2; scene.taille=.6; scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; } } }; }
