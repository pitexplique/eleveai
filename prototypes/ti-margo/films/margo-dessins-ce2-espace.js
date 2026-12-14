/* Dessins communs du LOT 6 de la fin du CE2 (repérage, symétrie, algorithmique ; séries margo-rsa-ce2[-paysage], n° 74-86), 14/12/2026.
   ⛔ Écrit par la mère du lot 6 seulement. Une fille qui a besoin d'autre chose l'écrit DANS son film, avec un suffixe propre à l'épisode.
   S'appuie sur films/margo-dessins-ce1-espace.js (quadrillageRD, pointRD, flecheRD, carteFlecheRD, halo_RD), chargé avant ce fichier.
   Toutes les fonctions prennent le contexte c en premier ; z (0 → 1) = apparition en zoom, u (0 → 1) = tracé progressif, lueur (0 → 1) = halo jaune.
   Suffixe : RSA. */

const NBSP_RSA=' ';
function texteRSA(c,s,x,y,taille=44,coul='#212529',align='center',poids=900){ c.font=`${poids} ${Math.round(taille)}px "Segoe UI"`; c.fillStyle=coul;
  c.textAlign=align; c.textBaseline='middle'; c.fillText(s,x,y); }
function haloRSA(c,x,y,r,l){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }

/* ============ 1. REPÉRAGE SUR LES CROISEMENTS (74, 75, 77) ============
   G = {x, y, s, cols, rows} : (x, y) = coin HAUT GAUCHE, s = côté d'une case. Les CROISEMENTS sont numérotés 0 … cols sous le quadrillage,
   0 … rows à gauche (0 en bas). Le coin de départ (0 ; 0) est marqué « départ » (depart:false pour le cacher).
   Options : fond, trait, lw, taille (des nombres, défaut 0,42 s), lueurX:{i:u}, lueurY:{j:u} (nombre éclairé), depart (u de 0 à 1),
   texteDepart ('départ'), z. Renvoie {xy(i,j) → [x, y] du croisement i (vers la droite), j (vers le haut)}. */
function quadrillageRSA(c,G,{fond='#fffdf5',trait='#868e96',lw=3,taille=null,lueurX={},lueurY={},depart=1,texteDepart='départ',nombres=true,z=1}={}){
  const {x,y,s,cols,rows}=G, W=cols*s, H=rows*s, xy=(i,j)=>[x+i*s,y+(rows-j)*s], R={xy};
  if(z<=0) return R; const k=Math.min(1.08,z), cx=x+W/2, cy=y+H/2, t=taille||Math.round(s*.42);
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x-s*.3+8,y-s*.3+8,W+s*.6,H+s*.6);
  c.fillStyle=fond; c.fillRect(x-s*.3,y-s*.3,W+s*.6,H+s*.6);
  c.strokeStyle=trait; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+H); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+W,y+j*s); c.stroke(); }
  if(nombres){
    for(let i=0;i<=cols;i++){ const l=Math.min(1,lueurX[i]||0), px=x+i*s, py=y+H+s*.3+t*.75; haloRSA(c,px,py,t*.8,l);
      texteRSA(c,String(i),px,py,t*(1+.25*l),l>.5?'#c92a2a':'#1864ab'); }
    for(let j=0;j<=rows;j++){ const l=Math.min(1,lueurY[j]||0), px=x-s*.3-t*.75, py=y+(rows-j)*s; haloRSA(c,px,py,t*.8,l);
      texteRSA(c,String(j),px,py,t*(1+.25*l),l>.5?'#c92a2a':'#2b8a3e'); } }
  if(depart>0){ const [a,b]=xy(0,0), u=Math.min(1,depart); haloRSA(c,a,b,s*.38,u);
    c.globalAlpha=u; c.fillStyle='#2f9e44'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(a,b,s*.14,0,7); c.fill(); c.stroke();
    if(texteDepart) texteRSA(c,texteDepart,a+s*.2,b+s*.3+t*1.9,t*.8,'#2b8a3e','left',800); c.globalAlpha=1; }
  c.restore(); return R; }

/* LE CHEMIN DU COIN vers (i ; j) : d'abord → i (orange), puis ↑ j (bleu) ; u de 0 à 2 (0 → 1 = la flèche →, 1 → 2 = la flèche ↑) ;
   etiquettes:true écrit « → i » sous la flèche horizontale et « ↑ j » à droite de la verticale (≥ 15 px du trait). */
function cheminRSA(c,R,i,j,{u=2,lw=10,etiquettes=true,taille=40,depuis=[0,0]}={}){ if(u<=0) return;
  const [a,b]=R.xy(depuis[0],depuis[1]), [m,n]=R.xy(depuis[0]+i,depuis[1]), [p,q]=R.xy(depuis[0]+i,depuis[1]+j);
  if(i) flecheRD(c,a,b,m,n,{u:Math.min(1,u),coul:'#e8590c',lw});
  if(i&&etiquettes&&u>=1) texteRSA(c,`→${NBSP_RSA}${i}`,(a+m)/2,b+lw+taille*.75,taille,'#e8590c');
  if(j&&u>1) flecheRD(c,m,n,p,q,{u:Math.min(1,u-1),coul:'#1c7ed6',lw});
  if(j&&etiquettes&&u>=2) texteRSA(c,`↑${NBSP_RSA}${j}`,m+lw+16,(n+q)/2,taille,'#1c7ed6','left'); }

/* LE COUPLE « (3 ; 2) », toujours avec point-virgule. (x, y) = centre ; cadre:true = carte blanche ; lueur. */
function coupleRSA(c,i,j,x,y,{taille=56,coul='#212529',cadre=true,lueur=0,z=1}={}){ if(z<=0) return; const s=`(${i}${NBSP_RSA};${NBSP_RSA}${j})`;
  c.save(); const k=Math.min(1.1,z); c.translate(x,y); c.scale(k,k); c.font=`900 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-10,-h/2-10,w+20,h+20,h*.35); c.fill(); }
  if(cadre){ c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.3); c.fill(); c.stroke(); }
  texteRSA(c,s,0,2,taille,coul); c.restore(); }

/* UNE LETTRE DE CHOIX (A, B, C) posée sur un croisement ou une case : pastille + lettre ; cote = [dx, dy] en px depuis (x, y). */
function choixSurDessinRSA(c,lettre,x,y,{cote=[34,-34],r=26,coul='#7048e8',lueur=0,z=1}={}){ if(z<=0) return; const X=x+cote[0], Y=y+cote[1], k=Math.min(1.15,z);
  haloRSA(c,X,Y,r*1.7,lueur); c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(X,Y,r*k,0,7); c.fill(); c.stroke();
  texteRSA(c,lettre,X,Y+2,r*1.25*k,'#fff'); }

/* ============ 2. SYMÉTRIE (78-81) ============
   L'AXE en trait vif pointillé, du point (x1, y1) au point (x2, y2), tracé au fil de u. */
function axeRSA(c,x1,y1,x2,y2,{u=1,coul='#e03131',lw=7,lueur=0}={}){ if(u<=0) return; u=Math.min(1,u);
  const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u;
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=lw*4; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=lw; c.setLineDash([lw*3,lw*2]); c.lineCap='butt'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); c.setLineDash([]); }

/* LES CARREAUX COMPTÉS qui s'allument un à un, d'un point vers l'axe (puis au-delà) : G = quadrillage {x, y, s, cols, rows} vu en CASES,
   cases = [[i, j], …] (i depuis la gauche, j depuis le BAS, 0 = la case du bas), n = nombre allumé (réel : 2,4 = 2 pleines + une à 40 %),
   coul ; nums:true écrit 1, 2, 3 dans les cases allumées. */
function carreauxRSA(c,G,cases,n,{coul='#ffd43b',nums=true,taille=null}={}){ const {x,y,s,rows}=G, t=taille||Math.round(s*.45);
  cases.forEach(([i,j],k)=>{ const u=Math.max(0,Math.min(1,n-k)); if(u<=0) return; const X=x+i*s, Y=y+(rows-1-j)*s;
    c.globalAlpha=u; c.fillStyle=coul; c.fillRect(X+3,Y+3,s-6,s-6); if(nums) texteRSA(c,String(k+1),X+s/2,Y+s/2+2,t,'#5c3c00'); c.globalAlpha=1; }); }

/* LE PLIAGE : une figure dessinée par dessin(c) d'un côté de l'axe vertical x = ax se replie sur l'autre ; p de 0 (à plat) à 1 (repliée).
   La moitié qui bouge est vue en raccourci (échelle horizontale cos(πp)), puis passe de l'autre côté, un peu transparente pour montrer
   la superposition (ou les coins qui DÉPASSENT, 78). cote = 'droite' (la moitié droite se replie à gauche) ou 'gauche'. */
function pliageRSA(c,ax,dessin,{p=0,cote='droite',alpha=.75}={}){ p=Math.max(0,Math.min(1,p)); const sx=Math.cos(Math.PI*p);
  c.save(); c.beginPath(); if(cote==='droite') c.rect(-1e4,-1e4,ax+1e4,2e4); else c.rect(ax,-1e4,1e4,2e4); c.clip(); dessin(c); c.restore();
  c.save(); c.globalAlpha=p>.5?alpha:1; c.translate(ax,0); c.scale(sx||1e-3,1); c.translate(-ax,0);
  c.beginPath(); if(cote==='droite') c.rect(ax,-1e4,1e4,2e4); else c.rect(-1e4,-1e4,ax+1e4,2e4); c.clip(); dessin(c); c.restore(); }

/* ============ 3. PROGRAMMES (82-86), blocs façon Scratch ============
   UN BLOC d'instruction : (x, y) = coin haut gauche, w × h ; txt = « avance de 3 » ; dir = 'd' | 'g' | 'h' | 'b' | null (petite flèche à gauche) ;
   coul = couleur du bloc ; enCours (0 → 1) = le bloc éclairé pendant qu'il s'exécute ; barre (0 → 1) = bloc barré en rouge (instruction fausse, 85). */
const COUL_BLOC_RSA={mouvement:'#4c6ef5',repeter:'#e8590c',depart:'#2f9e44'};
function blocRSA(c,x,y,w,h,txt,{dir=null,coul=COUL_BLOC_RSA.mouvement,enCours=0,barre=0,z=1,taille=null,encoche=true}={}){ if(z<=0) return;
  const k=Math.min(1.06,z), t=taille||Math.round(h*.46); c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
  if(enCours>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,enCours)})`; c.beginPath(); c.roundRect(-12,-12,w+24,h+24,18); c.fill(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(4,6,w,h,12); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(0,0,w,h,12); c.fill();
  if(encoche){ c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.roundRect(24,-2,36,10,4); c.fill(); }
  let tx=22; if(dir){ const a={d:0,g:Math.PI,h:-Math.PI/2,b:Math.PI/2}[dir]??0, cx=22+h*.32, L=h*.24;
    flecheRD(c,cx-Math.cos(a)*L,h/2-Math.sin(a)*L,cx+Math.cos(a)*L,h/2+Math.sin(a)*L,{coul:'#fff',lw:Math.max(5,h*.09)}); tx=cx+h*.45; }
  texteRSA(c,txt,tx,h/2+2,t,'#fff','left',800);
  if(barre>0){ const u=Math.min(1,barre); c.strokeStyle='#e03131'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(8,h-8); c.lineTo(8+(w-16)*u,8+(h-16)*(1-u)); c.stroke(); }
  c.restore(); }

/* LE BLOC « répéter n fois » qui CONTIENT d'autres blocs : (x, y) = coin haut gauche, w = largeur, hTete = hauteur de l'en-tête,
   dedans = [{txt, dir, enCours, barre}] empilés (hauteur hb chacun, écart 12) ; enCours (0 → 1) = tout le bloc éclairé ; tour = « tour 2 » écrit
   à droite de l'en-tête (≥ 15 px) quand il vaut un nombre > 0. Renvoie la hauteur totale du bloc. */
function blocRepeterRSA(c,x,y,w,n,dedans,{hTete=72,hb=64,enCours=0,tour=0,z=1,taille=null}={}){
  const H=hTete+dedans.length*(hb+12)+12+30; if(z<=0) return H; const k=Math.min(1.06,z), t=taille||Math.round(hTete*.48);
  c.save(); c.translate(x+w/2,y+H/2); c.scale(k,k); c.translate(-w/2,-H/2);
  if(enCours>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,enCours)})`; c.beginPath(); c.roundRect(-14,-14,w+28,H+28,22); c.fill(); }
  const o=COUL_BLOC_RSA.repeter; c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(4,6,w,H,14); c.fill();
  c.fillStyle=o; c.beginPath(); c.roundRect(0,0,w,hTete,[14,14,0,0]); c.fill(); c.fillRect(0,hTete-2,30,H-hTete-26); c.beginPath(); c.roundRect(0,H-30,w*.6,30,[0,0,14,14]); c.fill();
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.arc(40,hTete/2,16,.3,5.6); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(56,hTete/2-12); c.lineTo(63,hTete/2+5); c.lineTo(47,hTete/2+3); c.closePath(); c.fill();
  texteRSA(c,`répéter ${n} fois`,74,hTete/2+2,t,'#fff','left',800);
  if(tour>0) texteRSA(c,`tour ${tour}`,w+20,hTete/2+2,t*.9,'#e8590c','left',900);
  dedans.forEach((b,i)=>blocRSA(c,36,hTete+12+i*(hb+12),w-52,hb,b.txt,{dir:b.dir??null,enCours:b.enCours||0,barre:b.barre||0,taille:b.taille}));
  c.restore(); return H; }

/* LE ROBOT (ou le pion) qui exécute : un petit disque avec un nez dans la direction regardée (dir = 'd' | 'g' | 'h' | 'b' ou un angle). */
function pionRSA(c,x,y,{r=24,dir='d',coul='#f59f00',z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  const a=typeof dir==='number'?dir:({d:0,g:Math.PI,h:-Math.PI/2,b:Math.PI/2}[dir]??0);
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.arc(x+3,y+4,r,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.45,y+Math.sin(a)*r*1.45); c.lineTo(x+Math.cos(a+.55)*r*.8,y+Math.sin(a+.55)*r*.8);
  c.lineTo(x+Math.cos(a-.55)*r*.8,y+Math.sin(a-.55)*r*.8); c.closePath(); c.fill(); }
