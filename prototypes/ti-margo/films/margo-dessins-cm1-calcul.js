/* Dessins communs aux films Ti Margo « margo-ca-cm1 » (défi des tables et calcul du CM1, lot 4 de la fin du CM1, n° 28-38, 17/12/2026).
   Relu en dernier, après margo-dessins-cm1-tables.js (mêmes aides : ecrire, zoom, CRAIE ; ligneTA, piegeTA, chaineTA, placesTA restent utilisables).
   ⛔ Une seule session écrit ici : la mère du CM1. Un dessin propre à un épisode : fonction LOCALE dans le film, avec le suffixe de l'épisode. */

const ROUGE_CA='#ff6b6b';
/* rang → place, de gauche à droite ; u = 0, les décimales après un petit jour pour la virgule */
const PLACE_CA={m:-3,c:-2,d:-1,u:0,di:1.28,ce:2.28};
const RANGS_CA=['u','d','c','m'], DECIM_CA=['di','ce'];
function coulRangCA(r){ return {u:CRAIE.r0,d:CRAIE.r1,c:CRAIE.r2,m:CRAIE.r3,di:'#63e6be',ce:'#e599f7'}[r]; }
/* '8,2' → {u:'8', di:'2'} */
function rangsCA(n){ const [e,d='']=String(n).replace('.',',').split(','), R={}; [...e].reverse().forEach((s,i)=>{ R[RANGS_CA[i]]=s; }); [...d].forEach((s,i)=>{ R[DECIM_CA[i]]=s; }); return R; }

/* L'OPÉRATION POSÉE du CM1 : +, −, ×, entiers et décimaux, deux ou trois nombres, multiplication à deux lignes.
   (x, y) = le milieu de la colonne des UNITÉS, sur la première ligne ; une colonne = 0,8 × taille ; une ligne = 1,15 × taille.
   ⚠️ Place à prévoir : 1,5 × taille au-dessus de y (en-têtes + retenues), 2,3 × taille à droite de x avec des centièmes.
   nombres : ['1278', '645'] ou ['8,2', '3,5'] ou ['158', '74', '209'] (du texte, sans espace) ; tNb = [t, …] : instant où chaque nombre paraît ;
   signe : '+', '−' ou '×' ; res : le résultat (texte ; null = rien) ; tRes = {u:t, d:t, c:t, m:t, di:t, ce:t} : instant de CHAQUE chiffre (absent = pas écrit) ;
     la virgule du résultat est ROUGE, à tVirgule (sinon avec le chiffre des dixièmes) ;
   zeros : [{l, r, t}] : un 0 ROUGE ajouté sur la ligne l (0 = première) au rang r ; sur un entier (5 → 5,0) la virgule rouge vient avec ;
   retenues : [{r, t, v, fin}] : v (1 par défaut ; 2, 3, 4…) en ORANGE au-dessus du rang r, de t à fin ;
   casses : [{r, t, v}] : SOUSTRACTION : le chiffre du haut du rang r est barré, v s'écrit au-dessus en orange ('2', '14', '10'…) ;
     deux casses au même rang (0 → 10 → 9) : la deuxième remplace la première ;
   partiels : MULTIPLICATION à deux chiffres : [{n:'144', t:{u:t,d:t,c:t}}, {n:'720', t:{…}, zero:true}] : les deux lignes, le 0 de la 2e en ROUGE si zero ;
     un deuxième trait et un « + » arrivent à tSomme, puis res dessous ;
   lueurs = {u: 0..1, …} : la colonne s'éclaire ; entetes : écrire « m c d u » (rien au-dessus des décimales) ; coulRes : couleur du résultat.
   Renvoie {X:{rang → abscisse}, yL:[ordonnée de chaque ligne], yRes}. */
function poseeCA(c,T,x,y,nombres,{taille=100,signe='+',tNb=[],res=null,tRes={},tVirgule=null,zeros=[],retenues=[],casses=[],partiels=[],tSomme=0,lueurs={},entetes=false,z=1,coulRes=null}={}){
  const col=taille*.8, pas=taille*1.15, X={}; for(const r in PLACE_CA) X[r]=x+PLACE_CA[r]*col;
  const n=nombres.length, N=nombres.map(rangsCA), P=partiels.map(p=>rangsCA(p.n)), R=res!=null?rangsCA(res):{};
  const yL=nombres.map((_,i)=>y+i*pas), yT1=y+(n-1)*pas+taille*.62, yP=partiels.map((_,i)=>yT1+taille*.66+i*pas);
  const yT2=partiels.length?yP[yP.length-1]+taille*.62:yT1, yRes=yT2+taille*.66;
  if(z<=0) return {X,yL,yRes};
  const pris=new Set(['u']); [...N,...P,R].forEach(o=>Object.keys(o).forEach(r=>pris.add(r))); zeros.forEach(o=>pris.add(o.r));
  const cols=Object.keys(PLACE_CA).filter(r=>pris.has(r)); c.save(); c.globalAlpha*=Math.min(1,z);
  for(const r of cols){ const l=lueurs[r]||0; if(l>0){ const h0=y-taille*(entetes?1.6:1.12); c.fillStyle=`rgba(255,212,59,${.26*Math.min(1,l)})`; c.beginPath(); c.roundRect(X[r]-col*.47,h0,col*.94,yRes+taille*.55-h0,16); c.fill(); } }
  if(entetes) cols.forEach(r=>{ if(RANGS_CA.includes(r)) ecrire(c,r,X[r],y-taille*1.32,taille*.42,coulRangCA(r)); });
  const virg=(yy,coul,k=1)=>ecrire(c,',',x+col*.64,yy+taille*.04,taille*k,coul);
  const ligne=(o,yy,coul,zoomT=1)=>{ for(const r in o) ecrire(c,o[r],X[r],yy,taille*zoomT,coul); if('di' in o) virg(yy,coul,zoomT); };
  N.forEach((o,i)=>{ const t=tNb[i]||0; if(T>=t) ligne(o,yL[i],CRAIE.blanc,tNb[i]?Math.min(1.06,zoom(T,t,.35)):1); });
  for(const o of zeros){ if(T<o.t) continue; const k=zoom(T,o.t,.4); ecrire(c,'0',X[o.r],yL[o.l],taille*k,ROUGE_CA); if(o.r==='di'&&!('di' in N[o.l])) virg(yL[o.l],ROUGE_CA,k); }
  /* cassages : la dernière valeur écrite gagne */
  const haut={}; for(const k of casses) if(T>=k.t) haut[k.r]=k;
  for(const r in haut){ const k=haut[r], v=String(k.v); c.strokeStyle=CRAIE.faux; c.lineWidth=Math.max(4,taille*.065); c.lineCap='round';
    c.beginPath(); c.moveTo(X[r]-taille*.27,y+taille*.3); c.lineTo(X[r]+taille*.27,y-taille*.3); c.stroke();
    ecrire(c,v,X[r],y-taille*.74,taille*(v.length>1?.46:.54)*zoom(T,k.t,.4),CRAIE.ret); }
  for(const k of retenues){ if(T<k.t||(k.fin!=null&&T>=k.fin)) continue; ecrire(c,String(k.v??1),X[k.r],y-taille*.74,taille*.52*zoom(T,k.t,.4),CRAIE.ret); }
  const xD=X[cols[cols.length-1]]+col*.5, xG=X[cols[0]]-col*1.1, trait=yy=>{ c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,taille*.055); c.lineCap='round'; c.beginPath(); c.moveTo(xG-col*.4,yy); c.lineTo(xD,yy); c.stroke(); };
  if(T>=(tNb[n-1]||0)){ ecrire(c,signe,xG,yL[n-1],taille*.9,CRAIE.jaune); trait(yT1); }
  partiels.forEach((p,i)=>{ const o=P[i]; for(const r in o){ const t=p.t[r]; if(t==null||T<t) continue; ecrire(c,o[r],X[r],yP[i],taille*Math.min(1.1,zoom(T,t,.4)),p.zero&&r==='u'?ROUGE_CA:CRAIE.blanc); } });
  if(partiels.length&&T>=tSomme){ ecrire(c,'+',xG,yP[yP.length-1],taille*.9,CRAIE.jaune); trait(yT2); }
  for(const r in R){ const t=tRes[r]; if(t==null||T<t) continue; ecrire(c,R[r],X[r],yRes,taille*zoom(T,t,.4),coulRes||CRAIE.ok); }
  const tv=tVirgule??tRes.di; if('di' in R&&tv!=null&&T>=tv) virg(yRes,ROUGE_CA,zoom(T,tv,.4));
  c.restore(); return {X,yL,yRes}; }

/* La PRIORITÉ : une expression en morceaux, dont une partie est ENTOURÉE puis remplacée par son résultat à la ligne du dessous.
   parts = ['6', '+', '4', '×', '5'] (les parenthèses : un morceau à part) ; de..a = les indices entourés (2..4) ; tE = l'instant du rond ;
   dessous = [[texte, t], …] : la ligne du dessous, morceau par morceau, au mot : [['6', t], ['+', t], ['20', t], ['=', t], ['26', t]] ; le dernier est vert.
   Une flèche descend du rond vers la ligne du dessous à tF (si donné). (cx, y) = le centre de la première ligne ; les deux lignes sont à 1,75 × taille l'une de l'autre.
   tP : instant où l'expression paraît, ou tableau [t de chaque morceau]. maxW : largeur permise. */
function prioriteCA(c,T,cx,y,parts,{taille=92,de=0,a=0,tE=1e9,tF=null,dessous=[],tP=0,maxW=1000,coulFin=null}={}){
  c.save(); const serre=s=>s==='('||s===')', mes=(L,t)=>{ c.font=`800 ${t}px "Segoe UI"`; return L.map(s=>c.measureText(s).width); };
  const jour=(L,i,t)=>((L[i]==='('||L[i+1]===')')?t*.06:t*.26)+(L===parts&&a>de&&(i===de-1||i===a)?t*.3:0);
  const placer=(L,t)=>{ const w=mes(L,t); let W=0; L.forEach((s,i)=>{ W+=w[i]+(i<L.length-1?jour(L,i,t):0); }); return {w,W}; };
  let t=taille, o=placer(parts,t); if(o.W>maxW){ t*=maxW/o.W; o=placer(parts,t); }
  let x=cx-o.W/2, x0=0, x1=0; parts.forEach((s,i)=>{ const ti=Array.isArray(tP)?tP[i]:tP; if(i===de) x0=x; if(i===a) x1=x+o.w[i];
    if(T>=ti) ecrire(c,s,x+o.w[i]/2,y,t*Math.min(1.08,zoom(T,ti,.35)),serre(s)||/[+−×÷]/.test(s)?CRAIE.jaune:CRAIE.blanc); x+=o.w[i]+(i<parts.length-1?jour(parts,i,t):0); });
  if(T>=tE){ const u=Math.min(1,(T-tE)/.5); c.strokeStyle=CRAIE.ret; c.lineWidth=Math.max(5,t*.07); c.lineCap='round'; c.beginPath(); c.ellipse((x0+x1)/2,y,(x1-x0)/2+t*(parts[de]==='('?.34:.26),t*.7,0,-Math.PI/2,-Math.PI/2+2*Math.PI*u); c.stroke(); }
  const y2=y+taille*1.75, L=dessous.map(p=>p[0]); if(L.length){ let t2=taille, q=placer(L,t2); if(q.W>maxW){ t2*=maxW/q.W; q=placer(L,t2); }
    let xx=cx-q.W/2; L.forEach((s,i)=>{ const ti=dessous[i][1]; if(T>=ti) ecrire(c,s,xx+q.w[i]/2,y2,t2*Math.min(1.08,zoom(T,ti,.35)),i===L.length-1?(coulFin||CRAIE.ok):/[+−×÷=]/.test(s)?CRAIE.jaune:CRAIE.blanc); xx+=q.w[i]+(i<L.length-1?jour(L,i,t2):0); }); }
  if(tF!=null&&T>=tF){ const xm=(x0+x1)/2, u=Math.min(1,(T-tF)/.4), ya=y+t*.74, yb=ya+(y2-taille*.56-ya)*u; c.strokeStyle=CRAIE.ret; c.fillStyle=CRAIE.ret; c.lineWidth=Math.max(4,t*.055); c.beginPath(); c.moveTo(xm,ya); c.lineTo(xm,yb-t*.1); c.stroke();
    c.beginPath(); c.moveTo(xm,yb); c.lineTo(xm-t*.13,yb-t*.2); c.lineTo(xm+t*.13,yb-t*.2); c.fill(); }
  c.restore(); return {x0,x1,y2}; }

/* Une DROITE SANS GRADUATION, avec des sauts : pts = [[valeur, t], …] (croissants), sauts = [[texte, t], …] entre deux points qui se suivent.
   Les sauts sont à l'échelle, mais jamais plus courts que mini × la longueur (pour que le texte tienne). (x0, x1, y) ; taille = les nombres sous la droite. */
function sautsCA(c,T,x0,x1,y,pts,sauts,{taille=70,mini=.27,coulFin=null}={}){ c.save();
  const V=pts.map(p=>p[0]), tot=V[V.length-1]-V[0]; let L=V.slice(1).map((v,i)=>Math.max(mini,(v-V[i])/tot)); const S=L.reduce((a,b)=>a+b,0); L=L.map(l=>l/S);
  const X=[x0]; L.forEach(l=>X.push(X[X.length-1]+l*(x1-x0)));
  c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0-24,y); c.lineTo(x1+24,y); c.stroke();
  pts.forEach(([v,t],i)=>{ if(T<t) return; c.strokeStyle=CRAIE.blanc; c.lineWidth=7; c.beginPath(); c.moveTo(X[i],y-18); c.lineTo(X[i],y+18); c.stroke();
    ecrire(c,String(v),X[i],y+24+taille*.62,taille*Math.min(1.1,zoom(T,t,.4)),i===pts.length-1?(coulFin||CRAIE.blanc):CRAIE.blanc); });
  sauts.forEach(([s,t],i)=>{ if(T<t) return; const a=X[i]+7,b=X[i+1]-7,m=(a+b)/2,h=Math.min(taille*1.5,(b-a)*.62), u=Math.min(1,(T-t)/.5);
    c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); for(let k=0;k<=24*u;k++){ const p=k/24, xx=a+(b-a)*p, yy=y-24-h*.72*4*p*(1-p); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
    if(u>=1){ c.fillStyle=CRAIE.jaune; c.save(); c.translate(b,y-20); c.rotate(Math.atan2(h*2.88,b-a)); c.beginPath(); c.moveTo(6,0); c.lineTo(-20,-12); c.lineTo(-20,12); c.fill(); c.restore(); }
    ecrire(c,s,m,y-24-h*.72-taille*.56,taille*.84*Math.min(1.1,zoom(T,t,.4)),CRAIE.jaune); });
  c.restore(); return X; }

/* La MACHINE À CALCULER (38, code secret) : des boîtes reliées par des flèches, ? → × 3 → + 5 → 26, puis les flèches repartent à l'envers, dessous.
   vals = [['?', t], ['', 0], ['26', t]] : les boîtes ('' = boîte vide : le nombre du milieu) ; ops = [['× 3', t], ['+ 5', t]] : au-dessus des flèches jaunes ;
   inverses = [['÷ 3', t], ['− 5', t]] : même ordre que ops, SOUS les flèches orange qui vont vers la gauche ;
   trouves = [['7', t], ['21', t], null] : le nombre trouvé remplace le contenu de la boîte, en vert. (cx, cy) = le centre ; w = la largeur totale. */
function machineCA(c,T,cx,cy,w,vals,ops,{inverses=[],trouves=[],taille=78}={}){ c.save(); const n=vals.length, bw=w/(n+(n-1)*.95), pas=bw*1.95, h=Math.max(taille*1.5,bw*.72), X=vals.map((_,i)=>cx+(i-(n-1)/2)*pas);
  const tient=(s,m,t)=>{ c.font=`800 ${t}px "Segoe UI"`; const l=c.measureText(s).width; return l>m?t*m/l:t; };
  const fleche=(a,b,y,coul,u)=>{ const x=a+(b-a)*u, s=Math.sign(b-a); c.strokeStyle=c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(a,y); c.lineTo(x-s*16,y); c.stroke(); c.beginPath(); c.moveTo(x,y); c.lineTo(x-s*24,y-15); c.lineTo(x-s*24,y+15); c.fill(); };
  vals.forEach(([s,t],i)=>{ const q=trouves[i], ok=q&&T>=q[1]; c.fillStyle='rgba(255,255,255,.1)'; c.strokeStyle=ok?CRAIE.ok:CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.roundRect(X[i]-bw/2,cy-h/2,bw,h,20); c.fill(); c.stroke();
    if(ok) ecrire(c,q[0],X[i],cy,tient(q[0],bw*.86,taille)*zoom(T,q[1],.4),CRAIE.ok); else if(s!==''&&T>=t) ecrire(c,s,X[i],cy,tient(s,bw*.86,taille)*Math.min(1.1,zoom(T,t,.4)),s==='?'?CRAIE.jaune:CRAIE.blanc); });
  const g=pas-bw, ta=s=>tient(s,g*1.12,taille*.82);
  ops.forEach(([s,t],i)=>{ if(T<t) return; const a=X[i]+bw/2+12, b=X[i+1]-bw/2-12; fleche(a,b,cy-h*.2,CRAIE.jaune,Math.min(1,(T-t)/.35)); ecrire(c,s,(a+b)/2,cy-h/2-taille*.5,ta(s),CRAIE.jaune); });
  inverses.forEach((q,i)=>{ if(!q||T<q[1]) return; const a=X[i+1]-bw/2-12, b=X[i]+bw/2+12; fleche(a,b,cy+h*.2,CRAIE.ret,Math.min(1,(T-q[1])/.35)); ecrire(c,q[0],(a+b)/2,cy+h/2+taille*.5,ta(q[0]),CRAIE.ret); });
  c.restore(); return X; }
