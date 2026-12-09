/* Dessins communs aux films Ti Margo « margo-na-ce2 » (nombres jusqu'à 10 000 + addition-soustraction du CE2, lot 1 de la fin du CE2, 09/12/2026).
   Relu en dernier, après margo-dessins-ce1-calcul.js (mêmes aides : ecrire, zoom, CRAIE).
   ⛔ Une seule session écrit ici : la mère du CE2. Un dessin qui manque à un film : fonction LOCALE dans le film, avec le suffixe de l'épisode.
   Couleurs des rangs (comme le coach et le CE1) : unités CRAIE.r0 (bleu), dizaines CRAIE.r1 (orange), centaines CRAIE.r2 (rose), milliers CRAIE.r3 (violet). */

const RANGS_NA=['u','d','c','m'];
/* couleur d'un rang, lue au dessin (CRAIE n'existe pas encore au chargement de ce fichier) */
function coulRangNA(r){ return {u:CRAIE.r0,d:CRAIE.r1,c:CRAIE.r2,m:CRAIE.r3}[r]; }
const NOM_RANG_NA={u:'unités',d:'dizaines',c:'centaines',m:'milliers'};

/* Le TABLEAU M C D U : (x, y) = le centre du tableau ; w = largeur d'une case.
   chiffres : tableau de 4 caractères dans l'ordre m, c, d, u (« '' » = case vide) ; tCh = [tm, tc, td, tu] : instant où chaque chiffre paraît (0 = dès le début) ;
   longs : en-têtes en toutes lettres (« milliers »…) au lieu de « M C D U » ; lueurs = {m,c,d,u} : la case s'éclaire (0 → 1) ;
   coul : couleur des chiffres (sinon celle du rang). Renvoie les centres X des cases {m,c,d,u}. */
function mcduNA(c,T,x,y,w,chiffres,{tCh=[0,0,0,0],longs=false,lueurs={},coul=null,z=1}={}){ const X={}; if(z<=0) return X;
  const h=w*1.05, hE=longs?w*.42:w*.5, x0=x-2*w, k=Math.min(1,z);
  ['m','c','d','u'].forEach((r,i)=>{ X[r]=x0+w*(i+.5); });
  c.save(); c.globalAlpha=k;
  ['m','c','d','u'].forEach((r,i)=>{ const cx=X[r], l=lueurs[r]||0;
    c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x0+i*w,y-h/2,w,h);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.32*l})`; c.fillRect(x0+i*w,y-h/2-hE,w,h+hE); }
    ecrire(c,longs?NOM_RANG_NA[r]:r.toUpperCase(),cx,y-h/2-hE/2,longs?Math.min(w*.2,40):w*.34,coulRangNA(r)); });
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(3,w*.03); c.strokeRect(x0,y-h/2-hE,4*w,h+hE);
  c.beginPath(); c.moveTo(x0,y-h/2); c.lineTo(x0+4*w,y-h/2); for(let i=1;i<4;i++){ c.moveTo(x0+i*w,y-h/2-hE); c.lineTo(x0+i*w,y+h/2); } c.stroke();
  ['m','c','d','u'].forEach((r,i)=>{ const s=chiffres[i]; if(s==null||s==='') return; if(T<tCh[i]) return;
    ecrire(c,String(s),X[r],y+h*.04,w*.62*zoom(T,tCh[i],.4),coul||coulRangNA(r)); });
  c.restore(); return X; }

/* L'opération POSÉE du CE2, jusqu'à quatre colonnes « m c d u » : (x, y) = le milieu de la colonne des unités, sur la ligne du nombre du haut.
   haut, bas : nombres (< 10 000) ; signe : '+' ou '−' ; res : le résultat ; tRes = [tu, td, tc, tm] : instant où chaque chiffre du résultat paraît ;
   retenues : [{col:'d'|'c'|'m', t}] : un « 1 » orange au-dessus de cette colonne à partir de t (ADDITION) ;
   casses : [{col, t, nouveau}] : SOUSTRACTION par cassage : le chiffre du haut de la colonne col est barré et « nouveau » s'écrit au-dessus, en orange
     (ex. 3 250 − 1 175 : {col:'d',t,nouveau:'4'} puis {col:'u',t,nouveau:'10'}) ; plusieurs casses sur la même colonne : la dernière gagne ;
   lueurs = {u,d,c,m} : la colonne s'éclaire ; entetes : écrire « m c d u » ; decalBas = 1 ou 2 : décale le nombre du bas à gauche (mauvaise pose) ;
   coulRes : couleur du résultat (CRAIE.faux pour un résultat faux d'un élève). */
function poseeNA(c,T,x,y,haut,bas,{taille=100,signe='+',res=null,tRes=[0,0,0,0],retenues=[],casses=[],lueurs={},entetes=true,decalBas=0,z=1,coulRes=CRAIE.ok}={}){ if(z<=0) return;
  const col=taille*.8, X={u:x,d:x-col,c:x-2*col,m:x-3*col}, pasY=taille*1.15;
  const nCol=Math.min(4,Math.max(String(haut).length,String(bas).length+decalBas,res!=null?String(res).length:0));
  const cols=RANGS_NA.slice(0,Math.max(2,nCol));
  cols.forEach(k=>{ const l=lueurs[k]||0; if(l>0){ c.fillStyle=`rgba(255,212,59,${.28*l})`; c.beginPath(); c.roundRect(X[k]-col*.48,y-taille*1.45,col*.96,pasY*3+taille*.55,16); c.fill(); } });
  if(entetes) cols.forEach(k=>ecrire(c,k,X[k],y-taille*1.15,taille*.45,coulRangNA(k)));
  /* le chiffre du haut de chaque colonne cassée : barré, et sa nouvelle valeur au-dessus */
  const barre={}, dessus={};
  for(const k of casses){ if(T>=k.t){ barre[k.col]=true; dessus[k.col]=k; } }
  const ecrireNombre=(n,dx,yy,coul,bar)=>{ const s=String(n);
    for(let i=0;i<s.length;i++){ const r=RANGS_NA[s.length-1-i+dx]; if(!r) continue; const cx=X[r]; ecrire(c,s[i],cx,yy,taille,coul);
      if(bar&&bar[r]){ c.strokeStyle=CRAIE.faux; c.lineWidth=Math.max(4,taille*.06); c.beginPath(); c.moveTo(cx-taille*.28,yy+taille*.3); c.lineTo(cx+taille*.28,yy-taille*.3); c.stroke(); } } };
  ecrireNombre(haut,0,y,CRAIE.blanc,barre); ecrireNombre(bas,decalBas,y+pasY,CRAIE.blanc,null);
  for(const r in dessus){ const k=dessus[r], u=zoom(T,k.t,.4); ecrire(c,String(k.nouveau),X[r],y-taille*.72,taille*(String(k.nouveau).length>1?.42:.5)*u,CRAIE.ret); }
  const xs=X[cols[cols.length-1]]-col*1.05;
  if(signe) ecrire(c,signe,xs,y+pasY,taille*.9,CRAIE.jaune);
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,taille*.06); c.beginPath(); c.moveTo(xs-col*.45,y+pasY*1.55); c.lineTo(x+col*.5,y+pasY*1.55); c.stroke();
  for(const rt of retenues) if(T>=rt.t) ecrire(c,'1',X[rt.col]+col*.05,y-taille*.72,taille*.42*zoom(T,rt.t,.4),CRAIE.ret);
  if(res!=null){ const s=String(res), yr=y+pasY*2.15;
    for(let i=0;i<s.length;i++){ const j=s.length-1-i, k=RANGS_NA[j]; if(!k) continue; if(T>=tRes[j]) ecrire(c,s[i],X[k],yr,taille*zoom(T,tRes[j],.4),coulRes); } } }

/* La DROITE GRADUÉE : de (x0, y) à (x1, y), n pas égaux. ecrits = {indice: 'texte'} : SEULES graduations écrites (jamais la valeur cherchée) ;
   lueurs = {indice: 0..1} : le trait s'éclaire ; pasLueur(i) : le i-ème pas (de i à i+1) s'éclaire (0..1) ;
   marque = {i, t, coul, dessin(c,x,y)} : un repère au trait i à partir de t (sinon une flèche jaune) ; taille = hauteur des chiffres.
   Renvoie la fonction xDe(i) (abscisse du trait i). */
function droiteNA(c,T,x0,x1,y,n,{ecrits={},lueurs={},pasLueur=null,marques=[],taille=40,z=1,coul=CRAIE.blanc}={}){ const xDe=i=>x0+(x1-x0)*i/n; if(z<=0) return xDe;
  c.save(); c.globalAlpha=Math.min(1,z);
  if(pasLueur) for(let i=0;i<n;i++){ const l=pasLueur(i); if(l>0){ c.strokeStyle=`rgba(255,212,59,${.85*l})`; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(xDe(i),y); c.lineTo(xDe(i+1),y); c.stroke(); } }
  c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0-20,y); c.lineTo(x1+20,y); c.stroke();
  for(let i=0;i<=n;i++){ const l=lueurs[i]||0, grand=(i in ecrits); c.strokeStyle=l>0?CRAIE.jaune:coul; c.lineWidth=l>0?7:4;
    c.beginPath(); c.moveTo(xDe(i),y-(grand?22:15)); c.lineTo(xDe(i),y+(grand?22:15)); c.stroke();
    if(grand) ecrire(c,ecrits[i],xDe(i),y+22+taille*.75,taille,coul); }
  for(const m of marques){ if(T<m.t) continue; const u=zoom(T,m.t,.4), xm=xDe(m.i);
    if(m.dessin) m.dessin(c,xm,y,u); else { c.fillStyle=m.coul||CRAIE.jaune; c.beginPath(); c.moveTo(xm,y-26); c.lineTo(xm-16*u,y-58*u); c.lineTo(xm+16*u,y-58*u); c.closePath(); c.fill(); } }
  c.restore(); return xDe; }
