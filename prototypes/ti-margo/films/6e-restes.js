/* ============================================================
   Série « 6e fin », LOT 6 « les restes » (09/12/2026) : les SHORTS en dessin animé (ceinture blanche), et les outils
   de craie relus par les PAYSAGES (films/6e-restes-paysage.js).
   Épisodes : fraction-quotient 01 (P + S), calcul-pose-defi 02 (P bleue + S), aire-longueur-convertir 03 (short seul).
   Voix : manim/voix/6e-<ep>[-short].json. Outils : films/6e-commun.js + films/6e-algebre.js (al* : alProg, etiqCraie,
   alAp, alZ, alPh, finShortAl, alInsecables, alSansVide…), relu ici s'il n'est pas déjà chargé.
   Chaque film vit dans son fichier : films/6e-restes-<ep>.js (short), films/6e-restes-paysage-<ep>.js (paysage).
   ⛔ Fractions en VRAIE fraction (barre horizontale) : rsFrac, rsLigne. Opérations POSÉES alignées sur les rangs : rsColonnes,
   rsPotence (division). « ÷ » toujours. Longueurs JUSTES : alVerifier (« BARRE FAUSSE » dans la console).
   ============================================================ */
(function(){ if(typeof alBarre!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/6e-algebre.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

/* Les instants des mots : un nombre long (« 1 250 », « 2 720 euros », « 1,75 ») a une marque par syllabe, toutes au même
   texte. On garde AUTANT de marques que de mots écrits (réparties du début à la fin), pour voixDe et pour K(clip, i).
   ⚠ La bouche de Ti Margo (short.js) relit window.CUES APRÈS la construction du film : rendre() remet les marques d'origine. */
function rsVoix(){ const C=window.CUES||(window.CUES={}), orig=C[VIDEO]||{}, nv={};
  for(const k in orig){ const l=orig[k], res=[]; let j=0;
    while(j<l.length){ const s=l[j][1]; let e=j; while(e+1<l.length&&l[e+1][1]===s) e++;
      const m=e-j+1, n=Math.min(m,s.trim().split(/\s+/).length);
      for(let q=0;q<n;q++){ const i=n===1?j:j+Math.round(q*(m-1)/(n-1)); res.push([l[i][0],s]); } j=e+1; }
    nv[k]=res; }
  C[VIDEO]=nv;
  return { CL:nv, rendre(){ C[VIDEO]=orig; },
    K:A=>(clip,i)=>{ const l=nv[clip]; if(!l||!l[i]) throw new Error(`${clip} : pas de mot n° ${i}`); return A[clip]+l[i][0]; } }; }

/* ── Les fractions, en vraie fraction ── (x, y) = le centre de la barre ; renvoie la largeur */
function rsFracL(c,n,d,taille){ c.font=`800 ${taille}px "Segoe UI"`; return Math.max(c.measureText(String(n)).width,c.measureText(String(d)).width)+taille*.34; }
function rsFrac(c,n,d,x,y,taille,coul=AL_BLANC,{coulN=null,coulD=null,z=1}={}){ if(z<=0) return 0; const t=taille*z, w=rsFracL(c,n,d,t);
  ecrire(c,String(n),x,y-t*.6,t,coulN||coul);
  c.strokeStyle=coul; c.lineWidth=Math.max(4,t*.075); c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.stroke();
  ecrire(c,String(d),x,y+t*.64,t,coulD||coul); return w; }
/* Une ligne de calcul écrite au fil de la voix : items [{s:'7 ÷ 4 =', t} | {f:[7,4], t}], chacun avec coul, coulN, coulD ;
   la place de chaque morceau est celle de la ligne FINIE (rien ne bouge quand un morceau arrive) ; (x, y) = le centre */
function rsLigne(c,T,items,x,y,taille,coul=AL_BLANC,{align='center',pop=true}={}){
  c.font=`800 ${taille}px "Segoe UI"`; const g=taille*.3;
  const ws=items.map(it=>it.f?rsFracL(c,it.f[0],it.f[1],taille):(c.font=`800 ${taille}px "Segoe UI"`,c.measureText(it.s).width));
  const W=ws.reduce((a,b)=>a+b,0)+g*(items.length-1); let xx=align==='left'?x:x-W/2;
  items.forEach((it,i)=>{ const w=ws[i], cx=xx+w/2; xx+=w+g; if(it.t!=null&&T<it.t) return;
    const z=pop&&it.t!=null?Math.min(1.12,alZ(T,it.t)):1, co=it.coul||coul;
    if(it.f) rsFrac(c,it.f[0],it.f[1],cx,y,taille,co,{coulN:it.coulN,coulD:it.coulD,z});
    else ecrire(c,it.s,cx,y,taille*z,co); });
  return W; }

/* ── Le bois : planche, poutre, morceaux ── */
function rsBois(c,x,y,w,h,{coul='#d9a066',bord='#7c4a03',alpha=1,veines=true}={}){ if(w<=0||alpha<=0) return; c.save(); c.globalAlpha=alpha;
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,6); c.fill();
  if(veines){ c.save(); c.clip(); c.strokeStyle='rgba(124,74,3,.45)'; c.lineWidth=3;
    for(let k=1;k<4;k++){ const yy=y+h*k/4; c.beginPath(); c.moveTo(x,yy); for(let xx=x;xx<=x+w;xx+=40) c.lineTo(xx,yy+Math.sin(xx*.05+k)*4); c.stroke(); }
    c.restore(); }
  c.beginPath(); c.roundRect(x,y,w,h,6); c.stroke(); c.restore(); }
/* Une poutre de longueur w coupée en n morceaux ÉGAUX : écart gap entre les morceaux (0 = bout à bout) ;
   traits de scie rouges en pointillé si coupe > 0 (avant la coupe) ; txt(i) = l'étiquette du morceau i (fonction de c, cx, cy) */
function rsPoutre(c,x,y,w,h,n,{u=1,gap=0,coupe=0,txt=null,coul='#d9a066',alpha=1}={}){ if(u<=0) return; const p=w/n;
  if(gap<=0&&n>0&&!txt&&coupe<=0){ rsBois(c,x,y,w*Math.min(1,u),h,{coul,alpha}); return; }
  if(u<1){ rsBois(c,x,y,w*u,h,{coul,alpha}); return; }
  for(let i=0;i<n;i++){ const xi=x+i*(p+gap); rsBois(c,xi,y,p,h,{coul,alpha}); if(txt) txt(c,xi+p/2,y+h/2,i); }
  if(coupe>0&&gap<=0){ c.save(); c.globalAlpha=Math.min(1,coupe)*alpha; c.strokeStyle='#ff6b6b'; c.lineWidth=6; c.setLineDash([12,9]);
    for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x+p*i,y-22); c.lineTo(x+p*i,y+h+22); c.stroke(); } c.setLineDash([]); c.restore(); } }
/* Une cote : flèche double de x1 à x2 à la hauteur y, le texte au-dessus (dir −1) ou au-dessous (dir 1) */
function rsCote(c,x1,x2,y,txt,{taille=46,coul=AL_TOTAL,dir=-1,u=1,ecart=36}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u*1.5);
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke();
  for(const [xa,s] of [[x1,1],[x2,-1]]){ c.beginPath(); c.moveTo(xa,y); c.lineTo(xa+16*s,y-10); c.lineTo(xa+16*s,y+10); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(xa,y-16); c.lineTo(xa,y+16); c.stroke(); }
  c.restore(); if(txt&&u>=1) etiqCraie(c,txt,(x1+x2)/2,y+dir*ecart,taille,coul); }

/* ── Les opérations POSÉES, alignées sur les rangs ──
   o = { xd : centre de la colonne de DROITE, y : centre de la 1re ligne, cw : largeur d'une colonne, rh : hauteur d'une ligne, taille,
     lignes : [{s, t, coul, signe, dec (décalage vers la gauche, en colonnes), virg (virgule après le k-ième caractère)}],
     barres : [{apres (n° de ligne), t, de (colonne de gauche, en colonnes depuis la droite)}], retenues : [{t, col, ligne, s, dx, dy (en colonnes / lignes), k (taille relative)}] }
   Un « · » dans s laisse la colonne vide. Renvoie X(k) (centre de la colonne k comptée depuis la droite) et Y(i). */
function rsColonnes(c,T,o){ const {xd,y,cw,rh,taille,lignes=[],barres=[],retenues=[]}=o;
  const X=k=>xd-k*cw, Y=i=>y+i*rh, ncol=Math.max(...lignes.map(L=>L.s.length+(L.dec||0)));
  lignes.forEach((L,i)=>{ if(L.t!=null&&T<L.t) return; const s=L.s, dec=L.dec||0, co=L.coul||AL_BLANC, z=L.t!=null?Math.min(1.1,alZ(T,L.t)):1, yy=Y(L.ligne??i);
    for(let j=0;j<s.length;j++){ const k=s.length-1-j+dec; if(s[j]!=='·') ecrire(c,s[j],X(k),yy,taille*z,co);
      if(L.virg!=null&&j===L.virg) ecrire(c,',',X(k)+cw*.5,yy+taille*.2,taille*z,co); }
    if(L.signe) ecrire(c,L.signe,X(ncol)-cw*.1,yy,taille*.92,co); });
  for(const B of barres){ if(B.t!=null&&T<B.t) continue; const u=B.t!=null?alAp(T,B.t,.35):1, yb=Y(B.apres)+rh*.52, xg=X(B.de)-cw*.62, xr=X(0)+cw*.55;
    c.strokeStyle=B.coul||AL_BLANC; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(xg,yb); c.lineTo(xg+(xr-xg)*u,yb); c.stroke(); }
  for(const R of retenues){ if(T<R.t) continue; const z=Math.min(1.1,alZ(T,R.t)); ecrire(c,R.s,X(R.col)+cw*(R.dx??.18),Y(R.ligne)+rh*(R.dy??-.62),taille*(R.k??.5)*z,'#ff922b'); }
  return {X,Y}; }
/* La potence de la division (à la française) : trait vertical à xv de la ligne 0 à la ligne nb, trait horizontal sous le diviseur ;
   diviseur écrit en ligne 0, quotient en ligne 1 (étapes [[t, texte]]) ; u = tracé des traits */
function rsPotence(c,T,{xv,y,rh,taille,diviseur,quotient=[],nb=4,larg=220,u=1,coulQ=AL_OK,tDiv=null}){ if(u<=0) return;
  c.strokeStyle=AL_BLANC; c.lineWidth=7; c.lineCap='round'; const y0=y-rh*.55, y1=y-rh*.55+(nb*rh)*Math.min(1,u), yh=y+rh*.52;
  c.beginPath(); c.moveTo(xv,y0); c.lineTo(xv,y1); c.stroke();
  c.beginPath(); c.moveTo(xv,yh); c.lineTo(xv+larg*Math.min(1,u),yh); c.stroke();
  if(tDiv==null||T>=tDiv) ecrire(c,diviseur,xv+28,y,taille*(tDiv==null?1:Math.min(1.1,alZ(T,tDiv))),AL_BLANC,'left');
  let s=''; for(const [t,e] of quotient) if(T>=t) s=e; if(s) ecrire(c,s,xv+28,y+rh*1.05,taille,coulQ,'left'); }

/* ── Petits dessins de la vie ── */
/* Une pizza (centre x, y ; rayon r) coupée en n parts ; parts : couleur de chaque part (null = pâte normale) ; enleve[i] = 0 → 1 (la part s'éloigne) */
function rsPizza(c,x,y,r,n=4,{parts=[],enleve=[],coupe=1,alpha=1}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  for(let i=0;i<n;i++){ const a0=-Math.PI/2+i*2*Math.PI/n, a1=a0+2*Math.PI/n, am=(a0+a1)/2, e=(enleve[i]||0)*r*.35, cx=x+Math.cos(am)*e, cy=y+Math.sin(am)*e;
    c.fillStyle='#e8a33d'; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,r,a0,a1); c.closePath(); c.fill();
    c.fillStyle='#f4c542'; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,r*.86,a0,a1); c.closePath(); c.fill();
    c.fillStyle='#d9480f'; for(const [rr,da] of [[.45,.3],[.66,.62],[.3,.75],[.62,.2]]){ const aa=a0+(a1-a0)*da; c.beginPath(); c.arc(cx+Math.cos(aa)*r*rr,cy+Math.sin(aa)*r*rr,r*.09,0,7); c.fill(); }
    if(parts[i]){ c.strokeStyle=parts[i]; c.lineWidth=Math.max(6,r*.09); c.lineJoin='round'; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,r-3,a0+.03,a1-.03); c.closePath(); c.stroke(); } }
  if(coupe>0){ c.strokeStyle='rgba(92,61,0,.9)'; c.lineWidth=4; for(let i=0;i<n;i++){ if(enleve[i]||enleve[(i+n-1)%n]) continue; const a=-Math.PI/2+i*2*Math.PI/n; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*r*Math.min(1,coupe),y+Math.sin(a)*r*Math.min(1,coupe)); c.stroke(); } }
  c.restore(); }
/* Un parpaing (bloc gris à deux alvéoles) : coin (x, y), w × h */
function rsParpaing(c,x,y,w,h){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x,y,w,h,3); c.fill(); c.stroke();
  c.fillStyle='#6c757d'; c.fillRect(x+w*.12,y+h*.3,w*.3,h*.4); c.fillRect(x+w*.58,y+h*.3,w*.3,h*.4); }
/* Une palette de parpaings : (x, yBas) = le bas gauche, w de large, rangs × colonnes de blocs ; etiq sur une étiquette */
function rsPalette(c,x,yBas,w,{rangs=4,cols=3,etiq='',taille=34,alpha=1}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  c.fillStyle='#b07a45'; c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.fillRect(x,yBas-16,w,16); c.strokeRect(x,yBas-16,w,16);
  for(const f of [0,.45,.9]) { c.fillRect(x+w*f,yBas-30,w*.1,14); c.strokeRect(x+w*f,yBas-30,w*.1,14); }
  c.fillRect(x,yBas-40,w,10); c.strokeRect(x,yBas-40,w,10);
  const bw=w/cols, bh=bw*.5; for(let r=0;r<rangs;r++) for(let k=0;k<cols;k++) rsParpaing(c,x+k*bw+2,yBas-40-(r+1)*bh,bw-4,bh-3);
  if(etiq){ etiqCraie(c,etiq,x+w/2,yBas-40-rangs*bh/2,taille,'#5c3d00','#fff3bf'); }
  c.restore(); }
/* Une brique rouge (coin x, y ; w × h) */
function rsBrique(c,x,y,w,h){ c.fillStyle='#c0503a'; c.strokeStyle='#6b2414'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x,y,w,h,2); c.fill(); c.stroke(); }
/* Un sac (ciment) : centre bas (x, yBas), taille s */
function rsSac(c,x,yBas,s=1,txt='ciment'){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-40,0); c.lineTo(-44,-80); c.quadraticCurveTo(0,-96,44,-80); c.lineTo(40,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.font='800 18px "Segoe UI"'; c.textAlign='center'; c.fillText(txt,0,-34); c.restore(); }
/* Un seau : centre bas (x, yBas), taille s */
function rsSeau(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d7a'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-30,-70); c.lineTo(30,-70); c.lineTo(24,0); c.lineTo(-24,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,-70,30,Math.PI,0); c.stroke(); c.restore(); }
/* Un minibus vu de côté : (x, yBas) = le bas gauche (roues comprises), largeur w ; places (8), occ = nombre de passagers ;
   coul = carrosserie ; num = numéro sur la porte */
function rsMinibus(c,x,yBas,w,{places=8,occ=0,coul='#fab005',num='',alpha=1,tete='#c68e5a'}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  const h=w*.46, yH=yBas-w*.07-h; c.fillStyle=coul; c.strokeStyle='#5c3d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x,yH,w,h,[w*.06,w*.12,w*.04,w*.04]); c.fill(); c.stroke();
  const nf=places/2, fw=(w*.78)/nf; for(let k=0;k<nf;k++){ const fx=x+w*.04+k*fw;
    c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(fx+4,yH+h*.12,fw-8,h*.38,6); c.fill(); c.stroke();
    for(let r=0;r<2;r++){ const idx=k*2+r; if(idx<occ){ c.fillStyle=r?'#8d5524':tete; c.beginPath(); c.arc(fx+fw*(r?.66:.34),yH+h*.36,fw*.17,0,7); c.fill(); } } }
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(x+w*.84,yH+h*.12,w*.13,h*.38,[4,w*.08,4,4]); c.fill(); c.stroke();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x,yH+h*.66,w,h*.08);
  if(num) ecrire(c,num,x+w*.42,yH+h*.82,h*.26,'#5c3d00');
  for(const f of [.2,.8]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x+w*f,yBas-w*.07,w*.07,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x+w*f,yBas-w*.07,w*.03,0,7); c.fill(); }
  c.restore(); }
/* Un joueur de basket (bonhomme simple, maillot) : pieds en (x, yBas), taille s (1 → 120 px) */
function rsJoueur(c,x,yBas,s=1,{maillot='#e03131',peau='#c68e5a',bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#212529'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-10,0); c.lineTo(-6,-40); c.moveTo(10,0); c.lineTo(6,-40); c.stroke();
  c.fillStyle=maillot; c.beginPath(); c.roundRect(-20,-88,40,52,8); c.fill();
  c.strokeStyle=peau; c.lineWidth=8; c.beginPath(); c.moveTo(-20,-82); c.lineTo(-30,-50-bras*40); c.moveTo(20,-82); c.lineTo(30,-50-bras*40); c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-104,17,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-106,2.5,0,7); c.arc(6,-106,2.5,0,7); c.fill();
  c.restore(); }
/* Deux morceaux dits (dit / alPh) réunis sur UNE ligne de la carte (les mots entre les deux ne sont pas écrits) */
const rsJoin=(...ps)=>[ps[0][0],ps[ps.length-1][1],ps.map(p=>p[2]).join(' '),ps.flatMap(p=>p[3])];
/* Une vraie fraction dans la carte (HTML) : rsFracH(7,4) */
const rsFracH=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
function rsCssFrac(){ const css=document.createElement('style');
  css.textContent='.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1;font-size:.86em;margin:0 .08em;}'+
    '.fr>span:first-child{border-bottom:.09em solid currentColor;padding:0 .12em .04em;}.fr>span:last-child{padding-top:.04em;}';
  document.head.append(css); }
