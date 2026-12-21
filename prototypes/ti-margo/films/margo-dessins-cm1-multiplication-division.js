/* Dessins communs aux films Ti Margo « margo-mu-cm1 » (multiplication et division du CM1, lot 5 de la fin du CM1, n° 39-50, 21/12/2026).
   Relu en dernier, après margo-dessins-cm1-calcul.js (mêmes aides : ecrire, zoom, CRAIE ; ligneTA, piegeTA, barreTA, placesTA, poseeCA restent utilisables).
   ⛔ Une seule session écrit ici : la mère du CM1. Un dessin propre à un épisode : fonction LOCALE dans le film, avec le suffixe de l'épisode. */

const ROUGE_MU='#ff6b6b';
const douxMU=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u); };

/* Le TABLEAU DES RANGS où les chiffres GLISSENT vers la gauche (41 : × 10, × 100, × 1 000).
   (x, y) = le centre de la ligne des chiffres ; w = la largeur d'une colonne ; n = 4 (milliers, centaines, dizaines, unités) ou 5, 6 (deux classes : « milliers » et « unités »).
   chiffres = '46' ; tCh = l'instant où ils paraissent ; sauts = [[t, k], …] : à t, les chiffres glissent de k rangs (en dur secondes), puis k zéros ROUGES
   arrivent à droite ; pour repartir de 46, rappeler la fonction avec d'autres sauts. Couleurs : une par chiffre, gardée pendant le glissement.
   Place : 0,55 × w sous y ; 1,35 × w au-dessus (1,75 × w avec les classes). Renvoie {X:[abscisse de chaque rang, 0 = unités], fin: l'instant où tout est posé}. */
function glisseMU(c,T,x,y,w,chiffres,{n=4,tCh=0,sauts=[],dur=.9,zeros=true,tT=0,taille=null}={}){
  const x0=x-n*w/2, h=w*1.05, X=[]; for(let r=0;r<n;r++) X[r]=x0+w*(n-r-.5);
  const fin=sauts.length?sauts[sauts.length-1][0]+dur+.35:tCh; if(T<tT) return {X,fin};
  const classes=n>4, hE=w*.42, hK=classes?w*.42:0, yH=y-h/2, C=[CRAIE.r0,CRAIE.r1,CRAIE.r2], N=n>4?['u','d','c','u','d','c']:['unités','dizaines','centaines','milliers'];
  c.save(); c.globalAlpha*=Math.min(1,zoom(T,tT,.35)); c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x0,yH,n*w,h);
  let tE=w*.36; if(!classes){ c.font='800 100px "Segoe UI"'; tE=Math.min(44,w*86/c.measureText('centaines').width); }
  for(let r=0;r<n;r++) ecrire(c,N[r],X[r],yH-hE/2+1,tE,r===3&&!classes?CRAIE.r3:C[r%3]);
  if(classes){ const xm=x0+(n-3)*w, t=Math.min(46,w*.36); ecrire(c,'unités',(xm+x0+n*w)/2,yH-hE-hK/2,t,CRAIE.blanc); c.font='800 100px "Segoe UI"'; ecrire(c,'milliers',(x0+xm)/2,yH-hE-hK/2,Math.min(t,(n-3)*w*90/c.measureText('milliers').width),CRAIE.blanc); }
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(3,w*.03); c.strokeRect(x0,yH-hE-hK,n*w,h+hE+hK); c.beginPath(); c.moveTo(x0,yH); c.lineTo(x0+n*w,yH); if(classes){ c.moveTo(x0,yH-hE); c.lineTo(x0+n*w,yH-hE); }
  for(let i=1;i<n;i++){ const gros=classes&&i===n-3; c.moveTo(x0+i*w,yH-hE-(gros?hK:0)); c.lineTo(x0+i*w,y+h/2); } c.stroke();
  if(classes){ c.lineWidth=Math.max(6,w*.06); c.beginPath(); c.moveTo(x0+(n-3)*w,yH-hE-hK); c.lineTo(x0+(n-3)*w,y+h/2); c.stroke(); }
  if(T>=tCh){ const S=String(chiffres), t=taille||w*.72, coul=['#74c0fc','#ffd43b','#8ce99a']; let k=0; for(const [ts,q] of sauts) k+=q*douxMU((T-ts)/dur);
    [...S].reverse().forEach((s,i)=>{ const p=i+k; ecrire(c,s,X[0]-p*w,y+2,t*Math.min(1.06,zoom(T,tCh,.35)),coul[(S.length-1-i)%3]); });
    if(zeros){ let deja=0; for(const [ts,q] of sauts){ for(let j=0;j<q;j++){ const tz=ts+dur+j*.12; if(T>=tz) ecrire(c,'0',X[deja+j],y+2,t*Math.min(1.1,zoom(T,tz,.35)),ROUGE_MU); } deja+=q; } } }
  c.restore(); return {X,fin}; }

/* La DIVISION POSÉE en potence (47) : (x, y) = le pied du chiffre des UNITÉS du dividende ; une colonne = 0,66 × taille ; une ligne = 1,12 × taille.
   div = '96' ; par = '6' ; tDiv, tPar (la potence paraît avec tPar) ; quot = [['1', t], ['6', t]] : les chiffres du quotient, sous le diviseur, en vert ;
   lignes = [[ ['3', col, t, coul], ['6', col, t, coul] ], [ ['0', 1, t] ] ] : les lignes sous le dividende ; col = rang du chiffre dans le dividende (0 = le premier) ;
     un 5e élément true : le chiffre DESCEND depuis le dividende, avec une flèche ;
   rond = [[col0, col1, ligne, t, fin]] : un rond orange autour des chiffres dont on parle (ligne 0 = le dividende).
   bas = longueur de la barre sous le dividende, en lignes (dans une question, sans résultat : bas:.4).
   Place : à gauche 0,66 × taille × (chiffres du dividende), à droite 0,55 × taille + le quotient ; en bas (nombre de lignes + 1) × 1,12 × taille.
   Renvoie {X:[abscisse des chiffres du dividende], xB: la barre, xQ:[abscisses du quotient], yL: ligne → ordonnée}. */
function potenceMU(c,T,x,y,{div,par,tDiv=0,tPar=0,quot=[],lignes=[],rond=[],taille=130,coulQ=null,bas=null}={}){
  const pc=taille*.66, pl=taille*1.12, D=[...String(div)], X=D.map((_,i)=>x-(D.length-1-i)*pc), xB=x+taille*.52, x1=xB+taille*.26, xQ=quot.map((_,i)=>x1+pc*(i+.5)), yL=i=>y+i*pl;
  const lar=Math.max(quot.length,String(par).length,1.6)*pc+taille*.5, nl=bas??Math.max(1,lignes.length);
  c.save(); c.lineCap='round';
  if(T>=tDiv) D.forEach((s,i)=>ecrire(c,s,X[i],y,taille*Math.min(1.06,zoom(T,tDiv,.35)),CRAIE.blanc));
  if(T>=tPar){ const u=douxMU((T-tPar)/.4); c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(5,taille*.055); c.beginPath(); c.moveTo(xB,y-taille*.52); c.lineTo(xB,y-taille*.52+(pl*nl+taille*1.04)*u); c.moveTo(xB,y+taille*.56); c.lineTo(xB+lar*u,y+taille*.56); c.stroke();
    [...String(par)].forEach((s,i)=>ecrire(c,s,x1+pc*(i+.5),y,taille*Math.min(1.06,zoom(T,tPar,.35)),CRAIE.jaune)); }
  quot.forEach(([s,t],i)=>{ if(T>=t) ecrire(c,s,xQ[i],yL(1),taille*zoom(T,t,.4),coulQ||CRAIE.ok); });
  lignes.forEach((L,l)=>L.forEach(([s,col,t,coul,descend])=>{ if(T<t) return; const u=descend?douxMU((T-t)/.45):1, y1=yL(l+1);
    if(descend){ const a=y+taille*.52, b=y1-taille*.5; if(b-a>taille*.2){ c.strokeStyle=c.fillStyle=CRAIE.ret; c.lineWidth=5; c.beginPath(); c.moveTo(X[col],a); c.lineTo(X[col],a+(b-a)*u-10); c.stroke(); } }
    ecrire(c,s,X[col],y+(y1-y)*u,taille*(descend?1:zoom(T,t,.4)),coul||CRAIE.ret); }));
  for(const [a,b,l,t,fin] of rond){ if(T<t||(fin!=null&&T>=fin)) continue; const u=Math.min(1,(T-t)/.4), xm=(X[a]+X[b])/2; c.strokeStyle=CRAIE.ret; c.lineWidth=Math.max(5,taille*.05); c.beginPath(); c.ellipse(xm,yL(l),(X[b]-X[a])/2+taille*.36,taille*.5,0,-Math.PI/2,-Math.PI/2+2*Math.PI*u); c.stroke(); }
  c.restore(); return {X,xB,xQ,yL}; }
