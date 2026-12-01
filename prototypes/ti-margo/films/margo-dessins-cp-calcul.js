/* Dessins communs aux films Ti Margo « margo-cal-cp » (calcul du CP, 28/11/2026). Relu après margo-dessins.js et margo-dessins-cp.js.
   ⛔ Une seule session écrit ici : la session mère du calcul CP. Les filles mettent leurs dessins propres DANS leur film (fonctions locales).
   Déjà disponibles ailleurs (lecture seule) : barreDixE, cubeUniteE, costumeE (b barres + u cubes), cadreDixE (cp-entier3-dessins.js) ;
   formuleE (idriss-dessins.js) ; rondNombreE, rangeeE, barreE, finShortE (margo-dessins.js) ; bandeauE, lueurCP (margo-dessins-cp.js) ;
   pommeE, ballonAir, gateauCraie, bougieCraie, billeE, crayonE, paquetCrayonsE, perleE, filDixE, coquillageE, seauE, grenouilleE, etangE,
   ecureuilE, noisetteE, tulipeE, chatE, enfantE, cubeE, potConfitureE, chaiseE, packE, mainLeveeE… (voir `grep -h "^function" films/*.js`). */

/* Les points d'une face (1 à 6, et 7 à 9 en 3 × 3) : positions dans un carré de côté 1 centré */
const POINTS_CAL={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],
  6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]],7:[[-1,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[1,1]],8:[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],
  9:[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]};
function pointsCal(c,n,x,y,s,coul='#212529'){ c.fillStyle=coul; (POINTS_CAL[n]||[]).forEach(([a,b])=>{ c.beginPath(); c.arc(x+a*s*.28,y+b*s*.28,s*.11,0,7); c.fill(); }); }

/* Un domino couché : (x, y) = le centre ; w = la longueur ; a et b = les points des deux moitiés ;
   cache = 'a' ou 'b' : une main de Ti Margo (vert) couvre cette moitié, de 0 à 1 (u) ; lueurA / lueurB : une moitié s'éclaire */
function dominoCal(c,x,y,w,a,b,{z=1,rot=0,cache=null,u=1,lueurA=0,lueurB=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), h=w/2;
  c.save(); c.translate(x,y); c.rotate(rot); c.scale(k,k);
  if(lueur>0) lueurCP(c,0,0,w*.72,lueur);
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(-w/2+6,-h/2+8,w,h,h*.16); c.fill();
  c.fillStyle='#fffdf7'; c.strokeStyle='#495057'; c.lineWidth=Math.max(3,w*.012); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.16); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(0,-h*.42); c.lineTo(0,h*.42); c.stroke();
  [[lueurA,-w/4],[lueurB,w/4]].forEach(([l,cx])=>{ if(l>0){ c.fillStyle=`rgba(255,212,59,${.45*l})`; c.beginPath(); c.roundRect(cx-h*.46,-h*.46,h*.92,h*.92,h*.12); c.fill(); } });
  pointsCal(c,a,-w/4,0,h*.9); pointsCal(c,b,w/4,0,h*.9);
  if(cache&&u>0){ const cx=cache==='a'?-w/4:w/4; c.globalAlpha=Math.min(1,u); c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
    c.beginPath(); c.ellipse(cx,0,h*.58,h*.52,0,0,7); c.fill(); c.stroke();
    for(let i=0;i<4;i++){ c.beginPath(); c.ellipse(cx-h*.42+i*h*.28,-h*.5,h*.12,h*.2,0,0,7); c.fill(); c.stroke(); } c.globalAlpha=1; }
  c.restore(); }

/* Un dé (face n, 1 à 6) : (x, y) = le centre ; s = le côté ; a = l'angle */
function deCal(c,x,y,s,n,{z=1,a=0,lueur=0,coul='#fffdf7',points='#c92a2a'}={}){ if(z<=0) return; const k=Math.min(1.15,z);
  c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k); if(lueur>0) lueurCP(c,0,0,s*.95,lueur);
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(-s/2+6,-s/2+8,s,s,s*.18); c.fill();
  c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=Math.max(3,s*.03); c.beginPath(); c.roundRect(-s/2,-s/2,s,s,s*.18); c.fill(); c.stroke();
  pointsCal(c,n,0,0,s*1.05,points); c.restore(); }

/* Une case à trou (égalité à trou) : (x, y) = le centre ; vide = pointillés qui « respirent » doucement ; txt = le nombre trouvé */
function trouCal(c,x,y,w,h,{T=0,txt='',z=1,coul=CRAIE.jaune,taille=null}={}){ if(z<=0) return; const k=Math.min(1.15,z);
  c.save(); c.translate(x,y); c.scale(k,k);
  if(!txt){ const a=.55+.35*Math.sin(T*3); c.strokeStyle=`rgba(255,212,59,${a})`; c.lineWidth=6; c.setLineDash([16,12]);
    c.beginPath(); c.roundRect(-w/2,-h/2,w,h,14); c.stroke(); c.setLineDash([]); }
  else { c.fillStyle='rgba(140,233,154,.18)'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,14); c.fill(); ecrire(c,txt,0,0,taille||h*.8,coul); }
  c.restore(); }

/* L'addition POSÉE, en colonnes « d » et « u » : (x, y) = le milieu de la colonne des unités, sur la ligne du nombre du haut.
   haut, bas : nombres (≤ 99) ; res = [chiffre des unités, chiffre des dizaines] montrés à partir de tRes = [tu, td] ;
   lueurU / lueurD : la colonne s'éclaire ; entetes : écrire « d » et « u » ; signe : '+' (ou '' pour ne rien mettre) ;
   bas peut se décaler : decalBas = 1 met le nombre du bas une colonne trop à gauche (pour montrer une mauvaise pose). */
function poseeCal(c,T,x,y,haut,bas,{taille=110,res=null,tRes=[0,0],lueurU=0,lueurD=0,entetes=true,signe='+',decalBas=0,z=1,coulRes=CRAIE.ok}={}){ if(z<=0) return;
  const col=taille*.78, xu=x, xd=x-col, pasY=taille*1.12;
  [[lueurU,xu],[lueurD,xd]].forEach(([l,cx])=>{ if(l>0){ c.fillStyle=`rgba(255,212,59,${.28*l})`; c.beginPath(); c.roundRect(cx-col*.48,y-taille*1.3,col*.96,pasY*3+taille*.4,16); c.fill(); } });
  if(entetes){ ecrire(c,'d',xd,y-taille*.95,taille*.5,CRAIE.r1); ecrire(c,'u',xu,y-taille*.95,taille*.5,CRAIE.r0); }
  const chiffres=(n,dx,yy,coul)=>{ const s=String(n); if(s.length===2){ ecrire(c,s[0],xd-dx*col,yy,taille,coul); ecrire(c,s[1],xu-dx*col,yy,taille,coul); } else ecrire(c,s,xu-dx*col,yy,taille,coul); };
  chiffres(haut,0,y,CRAIE.blanc); chiffres(bas,decalBas,y+pasY,CRAIE.blanc);
  if(signe) ecrire(c,signe,xd-col*1.05-decalBas*col,y+pasY,taille*.9,CRAIE.jaune);
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,taille*.06); c.beginPath(); c.moveTo(xd-col*1.5,y+pasY*1.55); c.lineTo(xu+col*.5,y+pasY*1.55); c.stroke();
  if(res){ const yr=y+pasY*2.15; if(T>=tRes[0]) ecrire(c,String(res[0]),xu,yr,taille*zoom(T,tRes[0],.4),coulRes); if(res[1]!=null&&T>=tRes[1]) ecrire(c,String(res[1]),xd,yr,taille*zoom(T,tRes[1],.4),coulRes); } }

/* Une balance à DEUX PLATEAUX (CP 03 signe =) : (x, yBas) = le pied ; s = l'échelle (≈ 600 px de large à s = 1) ;
   penche : −1 (gauche en bas) → 1 (droite en bas), 0 = droite ; gauche(c, x, y) / droite(c, x, y) dessinent ce qui est posé sur chaque plateau (y = le dessus du plateau). */
function balanceCal(c,x,yBas,s=1,{penche=0,gauche=null,droite=null,lueur=0,lueurPied=0}={}){
  const H=330*s, L=290*s, ang=penche*.16, yAxe=yBas-H;
  if(lueur>0) lueurCP(c,x,yAxe+40*s,360*s,lueur);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-110*s,yBas-26*s,220*s,26*s,10*s); c.fill();
  c.fillStyle='#a0522d'; c.fillRect(x-12*s,yAxe,24*s,H-20*s);
  if(lueurPied>0){ c.strokeStyle=`rgba(140,233,154,${lueurPied})`; c.lineWidth=8; c.beginPath(); c.moveTo(x,yAxe-40*s); c.lineTo(x,yBas); c.stroke(); }
  const bx=Math.cos(ang)*L, by=Math.sin(ang)*L;
  c.strokeStyle='#5c3d1e'; c.lineWidth=14*s; c.lineCap='round'; c.beginPath(); c.moveTo(x-bx,yAxe+by); c.lineTo(x+bx,yAxe-by); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,yAxe,18*s,0,7); c.fill();
  [[-1,gauche],[1,droite]].forEach(([sg,f])=>{ const px=x+sg*bx, py=yAxe-sg*by, yP=py+120*s;
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(px,py); c.lineTo(px-110*s,yP); c.moveTo(px,py); c.lineTo(px+110*s,yP); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(px,yP+6*s,135*s,22*s,0,0,7); c.fill(); c.stroke();
    if(f) f(c,px,yP); }); }
