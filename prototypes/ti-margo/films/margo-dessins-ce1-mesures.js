/* Dessins communs aux films Ti Margo « margo-lm-ce1 » (longueurs + masses du CE1, lot 3 de la fin du CE1, 02/12/2026). Relu en dernier, après margo-dessins-ce1-fractions.js.
   ⛔ Une seule session écrit ici : la mère de la série. Un dessin qui manque à un film : fonction LOCALE dans le film.
   Règles (SCRIPTS-ti-margo-ce1-longueurs-masses.md) : unités m, cm, km, g, kg seulement (jamais dm ni mm), pas de virgule (« 1 m 40 cm ») ;
   la règle a son 0 un peu APRÈS le bord ; graduations des centimètres et des demi-centimètres seulement (pas de petits traits des millimètres).
   La BALANCE à deux plateaux existe déjà : balanceCal(c,x,yBas,s,{penche:-1..1,gauche(c,x,y),droite(c,x,y),lueur}) (margo-dessins-cp-calcul.js).
   z = zoom d'apparition (0 → rien) ; lueur 0 → 1. */

/* LA RÈGLE GRADUÉE : x0 = le trait du 0, yH = le bord du haut (celui qui mesure), pas = 1 cm en pixels, n = nombre de cm.
   Une marge avant le 0 (le 0 n'est pas le bord) ; bord > 0 fait briller ce bord en rouge (« le 0 n'est pas au bord »).
   lueurs = {k: 0→1} fait briller le nombre k ; nombres(k) → zoom du nombre k (pour les faire paraître un à un) ;
   cases = [[a, b, u]] : les centimètres de a à b s'éclairent en jaune (u 0→1, de gauche à droite) ; fond : couleur du bois. */
function regleME(c,x0,yH,pas,{n=10,z=1,lueurs={},nombres=null,bord=0,cases=[],fond='#ffe8a3'}={}){ if(z<=0) return;
  const h=pas*1.45, m=pas*.6, k=Math.min(1.1,z), cx=x0+n*pas/2, cy=yH+h/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*pas+2*m,h,12); c.fill();
  c.fillStyle=fond; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*pas+2*m,h,12); c.fill(); c.stroke();
  for(const [a,b,u] of cases){ const w=(b-a)*pas*Math.max(0,Math.min(1,u??1)); if(w<=0) continue;
    c.fillStyle='rgba(255,212,59,.55)'; c.fillRect(x0+a*pas,yH+3,w,h-6); }
  if(bord>0){ c.strokeStyle=`rgba(224,49,49,${Math.min(1,bord)})`; c.lineWidth=9; c.beginPath(); c.moveTo(x0-m,yH-6); c.lineTo(x0-m,yH+h+6); c.stroke(); }
  c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let i=0;i<=n*2;i++){ const x=x0+i*pas/2, L=i%2===0?pas*.5:pas*.28;
    c.lineWidth=i%2===0?4:2.5; c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+L); c.stroke(); }
  for(let i=0;i<=n;i++){ const vis=nombres?nombres(i):1; if(vis<=0) continue; const x=x0+i*pas, y=yH+pas*.98, l=Math.min(1,lueurs[i]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,pas*.42,0,7); c.fill(); }
    c.save(); c.translate(x,y); const s=Math.min(1.2,vis)*(1+.22*l); c.scale(s,s);
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(pas*.5)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),0,2); c.restore(); }
  c.restore(); }

/* Un trait pointillé vertical (du bout d'un objet jusqu'au trait de la règle) : de y0 vers y1, u 0→1. */
function repereME(c,x,y0,y1,u=1,coul='#ffd43b'){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
  c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }

/* Une ÉTIQUETTE (« 1 kg », « 90 cm ») : un carton arrondi, centré en (x, y), texte de hauteur taille.
   fond / coul / bord ; lueur 0→1 l'entoure de jaune ; renvoie la demi-largeur. Espaces insécables entre le nombre et l'unité : à mettre dans le texte. */
function etiquetteME(c,texte,x,y,taille=60,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return 0;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=c.measureText(texte).width+t*.8, h=t*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(texte,x,y+t*.04); c.restore(); return w/2; }
