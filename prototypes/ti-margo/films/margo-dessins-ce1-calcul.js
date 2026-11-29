/* Dessins communs aux films Ti Margo « margo-cal-ce1 » (calcul du CE1, 29/11/2026). Relu en dernier, après margo-dessins-cp-calcul.js.
   ⛔ Une seule session écrit ici : la mère de la série (calcul-ce1). Un dessin qui manque à un film : fonction LOCALE dans le film.
   (x, y) = centre ou (x, yBas) = milieu du bas ; z = zoom d'apparition (0 → rien) ; lueur 0 → 1. */

/* Une PLAQUE de cent (10 × 10 petits carrés), même rouge-orangé que les barres de dix : (x, yBas) = le milieu du bas ; s = le côté d'un petit carré */
function plaqueCentE(c,x,yBas,s,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.15,z), w=10*s*k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-s*.6,yBas-w-s*.6,w+s*1.2,w+s*1.2,s*.8); c.fill(); }
  c.fillStyle=COUL_BARRE; c.strokeStyle='#7a3b00'; c.lineWidth=Math.max(2,s*.12); c.beginPath(); c.roundRect(x-w/2,yBas-w,w,w,s*.25); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,59,0,.55)'; c.lineWidth=Math.max(1.2,s*.06); c.beginPath();
  for(let i=1;i<10;i++){ c.moveTo(x-w/2+i*w/10,yBas-w); c.lineTo(x-w/2+i*w/10,yBas); c.moveTo(x-w/2,yBas-i*w/10); c.lineTo(x+w/2,yBas-i*w/10); } c.stroke(); }

/* Un nombre en MATÉRIEL : p plaques, b barres, u cubes, posés de gauche à droite à partir de x0 ; renvoie les milieux {xp, xb, xu, fin}.
   zp/zb/zu(i) : zoom de chaque pièce ; lp/lb/lu(i) : sa lueur. */
function materielE(c,x0,yBas,s,p,b,u,{zp=()=>1,zb=()=>1,zu=()=>1,lp=()=>0,lb=()=>0,lu=()=>0,ligne=5}={}){ const xp=[]; let x=x0;
  for(let i=0;i<p;i++){ xp.push(x+5*s); plaqueCentE(c,x+5*s,yBas,s,zp(i),lp(i)); x+=s*11.2; } if(p) x+=s*.4;
  const r=costumeE(c,x,yBas,s,b,u,{zb,zu,lb,lu,ligne}); return {xp,xb:r.xb,xu:r.xu,fin:r.fin}; }

/* L'opération POSÉE du CE1, jusqu'à trois colonnes « c d u » : (x, y) = le milieu de la colonne des unités, sur la ligne du nombre du haut.
   haut, bas : nombres (< 1000) ; signe : '+' ou '−' ; res : le résultat (nombre) ; tRes = [tu, td, tc] : instants où chaque chiffre du résultat paraît ;
   retenue : {col:'d'|'c', t} : un « 1 » orange au-dessus de cette colonne à partir de t ;
   casse : {col:'d', t, nouveau:'5', unites:'14'} : soustraction par cassage : le chiffre du haut de la colonne est barré, « nouveau » écrit au-dessus,
     et le chiffre des unités du haut devient « unites » (écrit au-dessus, plus petit) ;
   lueurs : {u, d, c} : la colonne s'éclaire ; entetes : écrire « c d u » ; decalBas = 1 décale le nombre du bas d'une colonne à gauche (mauvaise pose). */
function poseeCe1(c,T,x,y,haut,bas,{taille=110,signe='+',res=null,tRes=[0,0,0],retenue=null,casse=null,lueurs={},entetes=true,decalBas=0,z=1,coulRes=CRAIE.ok}={}){ if(z<=0) return;
  const col=taille*.8, X={u:x,d:x-col,c:x-2*col}, pasY=taille*1.15, nCol=Math.max(String(haut).length,String(bas).length+decalBas,res!=null?String(res).length:0);
  const cols=['u','d','c'].slice(0,Math.max(2,nCol));
  cols.forEach(k=>{ const l=lueurs[k]||0; if(l>0){ c.fillStyle=`rgba(255,212,59,${.28*l})`; c.beginPath(); c.roundRect(X[k]-col*.48,y-taille*1.45,col*.96,pasY*3+taille*.55,16); c.fill(); } });
  if(entetes) cols.forEach(k=>ecrire(c,k,X[k],y-taille*1.15,taille*.45,k==='u'?CRAIE.r0:k==='d'?CRAIE.r1:CRAIE.r2));
  const ecrireNombre=(n,dx,yy,coul,barre=null)=>{ const s=String(n), ks=['u','d','c'];
    for(let i=0;i<s.length;i++){ const k=ks[s.length-1-i], cx=X[k]-dx*col; ecrire(c,s[i],cx,yy,taille,coul);
      if(barre&&barre[k]){ c.strokeStyle=CRAIE.faux; c.lineWidth=Math.max(4,taille*.06); c.beginPath(); c.moveTo(cx-taille*.28,yy+taille*.3); c.lineTo(cx+taille*.28,yy-taille*.3); c.stroke(); } } };
  let barre=null;
  if(casse&&T>=casse.t){ barre={[casse.col]:true}; const u=Math.min(1,(T-casse.t)/.4), kh=casse.col==='d'?'u':'d';
    ecrire(c,casse.nouveau,X[casse.col],y-taille*.72,taille*.5*u,CRAIE.ret);
    if(casse.unites){ barre[kh]=true; ecrire(c,casse.unites,X[kh],y-taille*.72,taille*.5*u,CRAIE.ret); } }
  ecrireNombre(haut,0,y,CRAIE.blanc,barre); ecrireNombre(bas,decalBas,y+pasY,CRAIE.blanc);
  const xs=X[cols[cols.length-1]]-col*1.05;
  if(signe) ecrire(c,signe,xs,y+pasY,taille*.9,CRAIE.jaune);
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,taille*.06); c.beginPath(); c.moveTo(xs-col*.45,y+pasY*1.55); c.lineTo(x+col*.5,y+pasY*1.55); c.stroke();
  if(retenue&&T>=retenue.t) ecrire(c,'1',X[retenue.col]+col*.05,y-taille*.72,taille*.5*zoom(T,retenue.t,.4),CRAIE.ret);
  if(res!=null){ const s=String(res), ks=['u','d','c'], yr=y+pasY*2.15;
    for(let i=0;i<s.length;i++){ const j=s.length-1-i, k=ks[j]; if(T>=tRes[j]) ecrire(c,s[i],X[k],yr,taille*zoom(T,tRes[j],.4),coulRes); } } }
