/* Dessins communs aux films Ti Margo « margo-ta-cm1 » (tables de multiplication du CM1, lot 3 de la fin du CM1, n° 17-27, 16/12/2026).
   Relu en dernier, après margo-dessins-cm1-nombres.js (mêmes aides : ecrire, zoom, CRAIE).
   ⛔ Une seule session écrit ici : la mère du CM1. Un dessin propre à un épisode : fonction LOCALE dans le film, avec le suffixe de l'épisode. */

/* Un trait rouge qui barre, de (x0, y0) à (x1, y1), u de 0 à 1 */
function barreTA(c,x0,y0,x1,y1,u=1,ep=8){ if(u<=0) return; u=Math.min(1,u); c.save(); c.strokeStyle='#ff6b6b'; c.lineWidth=ep; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); c.restore(); }

/* Une LIGNE DE CALCUL écrite morceau par morceau, au mot : parts = [[texte, instant, couleur], …], centrée en cx (ou align 'left' : cx = bord gauche),
   réduite d'elle-même si elle dépasse maxW. Les signes « = », « + », « × » : un morceau à part, l'espace est toujours le même.
   Renvoie [[x début, x fin], …], un couple par morceau. */
/* 22/12 : zoom plafonné à 1 (plus de rebond à 1,08) : le rebond collait les mots voisins pendant leur apparition (« Lesalpagas », « 5rochers »). */
function ligneTA(c,T,cx,y,parts,taille=90,{maxW=1000,align='center'}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; let esp=taille*.28;
  let L=parts.map(([s])=>c.measureText(s).width), W=L.reduce((a,b)=>a+b,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; esp*=k; W*=k; L=L.map(l=>l*k);
  let x=align==='left'?cx:cx-W/2; const X=[];
  parts.forEach(([s,t,coul],i)=>{ X.push([x,x+L[i]]); if(T>=t) ecrire(c,s,x+L[i]/2,y,taille*Math.min(1,zoom(T,t,.35)),coul||CRAIE.blanc); x+=L[i]+esp; });
  c.restore(); return X; }

/* Une CHAÎNE DE DOUBLES (ou de moitiés) : nombres = [[7, t], [14, t], [28, t]] ; un arc au-dessus de chaque flèche, avec le mot (« double », « moitié », « × 2 »).
   (cx, y) = le centre de la ligne des nombres ; il faut 1,5 × taille de libre au-dessus. Le dernier nombre est vert (coulFin). Chaque flèche paraît
   à l'instant du nombre vers lequel elle va. maxW : largeur permise (500 à gauche d'une carte). Renvoie les centres X des nombres. */
function chaineTA(c,T,cx,y,nombres,{taille=110,mot='double',maxW=1000,coulFin=null}={}){ c.save();
  c.font='800 100px "Segoe UI"'; const n=nombres.length, lN=nombres.map(([v])=>c.measureText(String(v)).width/100), tMot=.42, lM=c.measureText(mot).width/100*tMot;
  /* entre deux centres : assez pour le mot au-dessus, et pour la flèche entre les nombres */
  const pas=i=>Math.max((lN[i-1]+lN[i])/2+.75,lM+.16); let W=lN[0]/2+lN[n-1]/2; for(let i=1;i<n;i++) W+=pas(i);
  const t0=Math.min(taille,maxW/W), X=[]; let x=cx-W*t0/2+lN[0]*t0/2;
  nombres.forEach(([v,t],i)=>{ if(i) x+=pas(i)*t0; X.push(x); });
  nombres.forEach(([v,t],i)=>{ if(T<t) return; const z=Math.min(1.08,zoom(T,t,.4));
    if(i){ const a=X[i-1],b=X[i],m=(a+b)/2,y0=y-t0*.56,yH=y-t0*.98; c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=Math.max(4,t0*.055); c.lineCap='round';
      const e=(b-a)*.1; c.beginPath(); c.moveTo(a+e,y0); c.quadraticCurveTo(m,yH-t0*.12,b-e,y0); c.stroke();
      const p=t0*.17, an=Math.atan2(y0-(yH-t0*.12),b-e-m); c.save(); c.translate(b-e,y0); c.rotate(an); c.beginPath(); c.moveTo(p*.5,0); c.lineTo(-p,-p*.62); c.lineTo(-p,p*.62); c.fill(); c.restore();
      ecrire(c,mot,m,y-t0*1.12,t0*tMot,CRAIE.jaune); }
    ecrire(c,String(v),X[i],y,t0*z,i===n-1?(coulFin||CRAIE.ok):CRAIE.blanc); });
  c.restore(); return X; }

/* Un PIÈGE, dans une réponse : la lettre dans un rond orange à t, l'explication (tableau de lignes courtes, à droite de la lettre) à tTxt ;
   à tBar la lettre se barre ; faux = true barre AUSSI l'explication (calcul faux ; pas une phrase vraie comme « il manque un double »).
   (x, y) = le centre du rond. maxW : largeur permise pour le texte, réduit s'il dépasse. */
function piegeTA(c,T,lettre,x,y,lignes,t,tTxt,tBar,{taille=46,r=30,faux=false,maxW=440}={}){ if(T<t) return; if(!Array.isArray(lignes)) lignes=[lignes];
  c.save(); const R=r*Math.min(1.08,zoom(T,t,.4)); c.fillStyle='#e67700'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); ecrire(c,lettre,x,y+1,R*1.15,'#fff');
  barreTA(c,x-R-5,y+R+5,x+R+5,y-R-5,(T-tBar)/.4);
  if(T>=tTxt){ c.font=`800 ${taille}px "Segoe UI"`; const L=Math.max(...lignes.map(s=>c.measureText(s).width)), k=L>maxW?maxW/L:1, tt=taille*k, x0=x+r+18;
    lignes.forEach((s,i)=>{ const yy=y+(i-(lignes.length-1)/2)*tt*1.2; ecrire(c,s,x0,yy,tt,'#ff8787','left');
      if(faux){ c.font=`800 ${tt}px "Segoe UI"`; barreTA(c,x0-6,yy+3,x0+c.measureText(s).width+6,yy+3,(T-tBar)/.5); } }); }
  c.restore(); }

/* Les PLACES de n groupes rangés en lignes de parLigne, bien séparés, dans le cadre centré en (cx, cy), de largeur w et de hauteur h ;
   la dernière ligne, si elle est incomplète, est centrée. Renvoie [{x, y, w, h, i}] : w, h = la place d'UN groupe, jour déjà retiré (jour = part vide, 0,16 par défaut). */
function placesTA(n,parLigne,cx,cy,w,h,{jour=.16}={}){ const L=Math.ceil(n/parLigne), pw=w/parLigne, ph=h/L, P=[];
  for(let i=0;i<n;i++){ const l=Math.floor(i/parLigne), k=i%parLigne, nb=Math.min(parLigne,n-l*parLigne);
    P.push({x:cx+(k-(nb-1)/2)*pw,y:cy+(l-(L-1)/2)*ph,w:pw*(1-jour),h:ph*(1-jour),i}); } return P; }
