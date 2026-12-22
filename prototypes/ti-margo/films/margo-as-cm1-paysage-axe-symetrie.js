/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 88 : « Les masques du créateur de masques » (micro symetrie_axe), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-axe-symetrie-paysage.json.
   Malik, créateur de masques ; un lynx en peluche sert de modèle. Le patron du masque de taureau plié en deux : les moitiés se superposent ; le pli = l'axe.
   Plié entre les yeux et la bouche : les cornes tombent sur le menton, pas un axe.
   Q1 : masque de dragon ; A horizontale, B verticale, C en biais → B. Q2 : lettres F, N, T, axe vertical ; A F, B N, C T → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe As88P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs88P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisAs88P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Malik, créateur de masques : pull violet, tablier clair TACHÉ de peinture, pinceau à la main droite (bout bleu) */
function malikAs88P(c,x,yBas,s,{brasD=[[104,-300],[150,-360]],pinceau=true}={}){ persoAs88P(c,x,yBas,s,{haut:'#7048e8',bas:'#343a40',tablier:'#f1f3f5',peau:'#8d5524',cheveux:'#1a1008',coupe:'court',brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s);
  for(const [a,b,r,k] of [[-20,-300,9,'#e03131'],[18,-262,11,'#1c7ed6'],[-8,-210,8,'#f59f00'],[24,-170,9,'#2f9e44'],[-26,-150,7,'#e03131']]){ c.fillStyle=k; c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  if(pinceau){ const [mx,my]=brasD[1]; c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(mx-6,my+26); c.lineTo(mx+34,my-44); c.stroke();
    c.fillStyle='#adb5bd'; c.save(); c.translate(mx+36,my-48); c.rotate(.52); c.fillRect(-6,-14,12,16); c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-6,-14); c.quadraticCurveTo(0,-40,6,-14); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }

/* LE PLI : la figure dessin(c, bouge) est pliée sur l'axe ; sens 'v' : axe vertical x = pos, cote = 'droite' | 'gauche' (la moitié qui se replie) ;
   sens 'h' : axe horizontal y = pos, cote = 'haut' | 'bas'. p de 0 (à plat) à 1 (repliée) ; la moitié repliée est un peu transparente, pour voir dessous. */
function pliAs88P(c,sens,pos,dessin,{p=0,cote='droite',alpha=.72}={}){ p=Math.max(0,Math.min(1,p)); const k=Math.cos(Math.PI*p)||1e-3, V=sens==='v';
  const fixe=V?(cote==='droite'?[-1e4,-1e4,pos+1e4,2e4]:[pos,-1e4,1e4,2e4]):(cote==='haut'?[-1e4,pos,2e4,1e4]:[-1e4,-1e4,2e4,pos+1e4]);
  const mob=V?(cote==='droite'?[pos,-1e4,1e4,2e4]:[-1e4,-1e4,pos+1e4,2e4]):(cote==='haut'?[-1e4,-1e4,2e4,pos+1e4]:[-1e4,pos,2e4,1e4]);
  if(p<=0){ dessin(c,false); return; }
  c.save(); c.beginPath(); c.rect(...fixe); c.clip(); dessin(c,false); c.restore();
  c.save(); c.globalAlpha=p>.5?alpha:1; if(V){ c.translate(pos,0); c.scale(k,1); c.translate(-pos,0); } else { c.translate(0,pos); c.scale(1,k); c.translate(0,-pos); }
  c.beginPath(); c.rect(...mob); c.clip(); dessin(c,p>.5); c.restore(); }
/* LE PLI FANTÔME : la figure reste entière ; sa moitié (cote) se replie par-dessus, en orange transparent, de l'autre côté de l'axe x = ax */
function fantomeAs88P(c,ax,dessin,{p=0,cote='droite',alpha=.8}={}){ dessin(c,false); p=Math.max(0,Math.min(1,p)); if(p<=0) return; const k=Math.cos(Math.PI*p)||1e-3;
  c.save(); c.globalAlpha=alpha; c.translate(ax,0); c.scale(k,1); c.translate(-ax,0); c.beginPath(); if(cote==='droite') c.rect(ax,-1e4,1e4,2e4); else c.rect(-1e4,-1e4,ax+1e4,2e4); c.clip(); dessin(c,true); c.restore(); }
const rampeAs88P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs88P=u=>u*u*(3-2*u);

/* LE MASQUE DE TAUREAU, de face : (x, y) le centre, s ; cornes en haut (pointes y = −200 s), menton y = +190 s, yeux y = −60 s, museau y = +110 s.
   o.papier : dessiné sur une feuille (le patron) ; o.bouge : la moitié repliée, teintée */
function taureauAs88P(c,x,y,s,{papier=false,bouge=false}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(papier){ c.fillStyle=bouge?'#fff4e6':'#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.fillRect(-250,-232,500,452); c.strokeRect(-250,-232,500,452); }
  for(const sg of [-1,1]){ c.fillStyle='#f1e3c6'; c.strokeStyle='#6b4f2a'; c.lineWidth=5; c.beginPath(); c.moveTo(sg*96,-112); c.bezierCurveTo(sg*190,-120,sg*170,-190,sg*76,-208); c.bezierCurveTo(sg*150,-172,sg*160,-130,sg*124,-90); c.closePath(); c.fill(); c.stroke(); /* corne */
    c.fillStyle='#8b4513'; c.beginPath(); c.ellipse(sg*168,-62,40,20,sg*.35,0,7); c.fill(); c.stroke(); c.fillStyle='#f4a3a3'; c.beginPath(); c.ellipse(sg*166,-62,24,10,sg*.35,0,7); c.fill(); } /* oreille */
  c.fillStyle=bouge?'#d9480f':'#a0522d'; c.strokeStyle='#5c2d12'; c.lineWidth=6; c.beginPath(); c.moveTo(-120,-118); c.quadraticCurveTo(0,-140,120,-118); c.quadraticCurveTo(140,-20,92,60); c.quadraticCurveTo(80,190,0,192); c.quadraticCurveTo(-80,190,-92,60); c.quadraticCurveTo(-140,-20,-120,-118); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(0,-118); c.lineTo(28,-80); c.lineTo(0,-30); c.lineTo(-28,-80); c.closePath(); c.fill(); /* l'étoile blanche du front */
  c.strokeStyle='#ffd43b'; c.lineWidth=7; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*34,-8); c.quadraticCurveTo(sg*80,0,sg*96,40); c.stroke(); } /* la peinture des joues */
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*56,-60,26,18,0,0,7); c.fill(); } /* les trous des yeux */
  c.fillStyle='#e8b4a0'; c.strokeStyle='#5c2d12'; c.lineWidth=5; c.beginPath(); c.ellipse(0,118,78,64,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#5c2d12'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*30,104,13,18,sg*.3,0,7); c.fill(); } c.strokeStyle='#5c2d12'; c.lineWidth=5; c.beginPath(); c.moveTo(-30,152); c.quadraticCurveTo(0,166,30,152); c.stroke();
  c.restore(); }

/* LE MASQUE DE DRAGON, de face : (x, y), s ; crête rouge, cornes en arrière, écailles, yeux jaunes à fente, narines, deux crocs ; haut y ≈ −215 s, menton y ≈ +190 s */
function dragonAs88P(c,x,y,s,{bouge=false}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; for(const [a,h] of [[0,-215],[-44,-190],[44,-190],[-84,-160],[84,-160]]){ c.beginPath(); c.moveTo(a-24,-120); c.lineTo(a,h); c.lineTo(a+24,-120); c.closePath(); c.fill(); c.stroke(); }
  for(const sg of [-1,1]){ c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.moveTo(sg*92,-104); c.quadraticCurveTo(sg*170,-130,sg*196,-196); c.quadraticCurveTo(sg*172,-110,sg*118,-70); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(sg*130,-30); c.lineTo(sg*196,-10); c.lineTo(sg*136,14); c.lineTo(sg*190,40); c.lineTo(sg*124,58); c.closePath(); c.fill(); c.stroke(); } /* cornes, collerette */
  c.fillStyle=bouge?'#f08c00':'#2f9e44'; c.strokeStyle='#1b4d2b'; c.lineWidth=6; c.beginPath(); c.moveTo(-118,-122); c.quadraticCurveTo(0,-150,118,-122); c.quadraticCurveTo(146,-30,104,60); c.quadraticCurveTo(84,186,0,190); c.quadraticCurveTo(-84,186,-104,60); c.quadraticCurveTo(-146,-30,-118,-122); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(27,77,43,.55)'; c.lineWidth=4; for(const [a,b] of [[-60,-104],[-20,-112],[20,-112],[60,-104],[-40,-20],[0,-30],[40,-20]]){ c.beginPath(); c.arc(a,b,16,0,Math.PI); c.stroke(); } /* écailles */
  for(const sg of [-1,1]){ c.fillStyle='#ffd43b'; c.strokeStyle='#1b4d2b'; c.lineWidth=5; c.beginPath(); c.ellipse(sg*56,-56,30,22,sg*-.2,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(sg*56,-56,6,18,0,0,7); c.fill(); }
  c.fillStyle='#8ce99a'; c.strokeStyle='#1b4d2b'; c.lineWidth=5; c.beginPath(); c.ellipse(0,110,74,62,0,0,7); c.fill(); c.stroke(); c.fillStyle='#1b4d2b'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*28,92,11,16,sg*.3,0,7); c.fill(); }
  c.strokeStyle='#1b4d2b'; c.lineWidth=5; c.beginPath(); c.moveTo(-48,146); c.quadraticCurveTo(0,164,48,146); c.stroke(); c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*30,150); c.lineTo(sg*22,180); c.lineTo(sg*16,154); c.closePath(); c.fill(); }
  c.restore(); }

/* LE MASQUE DE LYNX (petit, au mur, ou peint sur le chevalet) : oreilles pointues à pinceau noir, favoris blancs, taches */
function masqueLynxAs88P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
  for(const sg of [-1,1]){ c.fillStyle='#d9a066'; c.strokeStyle='#7a4e22'; c.lineWidth=5; c.beginPath(); c.moveTo(sg*40,-100); c.lineTo(sg*96,-200); c.lineTo(sg*112,-80); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(sg*96,-200); c.lineTo(sg*104,-240); c.stroke(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#7a4e22'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-10,130,120,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*100,0); c.lineTo(sg*160,70); c.lineTo(sg*120,70); c.lineTo(sg*140,110); c.lineTo(sg*60,90); c.closePath(); c.fill(); }
  c.fillStyle='#7a4e22'; for(const [a,b] of [[-60,-70],[60,-70],[-30,-96],[30,-96],[-86,10],[86,10]]){ c.beginPath(); c.arc(a,b,8,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*46,-24,22,14,sg*.25,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,50,54,40,0,0,7); c.fill(); c.fillStyle='#e64980'; c.beginPath(); c.moveTo(-14,26); c.lineTo(14,26); c.lineTo(0,42); c.closePath(); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(0,42); c.lineTo(0,56); c.moveTo(-20,62); c.quadraticCurveTo(0,72,20,62); c.stroke();
  c.restore(); }

/* LE LYNX EN PELUCHE, assis, de face : (x, yBas) le bas, s (hauteur ≈ 330 s) ; oreilles pointues à pinceau noir, favoris blancs, taches, queue courte au bout noir */
function pelucheAs88P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#c98d4e'; c.strokeStyle='#7a4e22'; c.lineWidth=5; c.beginPath(); c.moveTo(70,-20); c.quadraticCurveTo(130,-30,128,-74); c.lineTo(110,-80); c.quadraticCurveTo(108,-46,64,-44); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(122,-80,12,10,0,0,7); c.fill(); /* queue courte, bout noir */
  c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(0,-90,92,96,0,0,7); c.fill(); c.stroke(); c.fillStyle='#f1e3c6'; c.beginPath(); c.ellipse(0,-80,52,66,0,0,7); c.fill();
  for(const sg of [-1,1]){ c.fillStyle='#d9a066'; c.strokeStyle='#7a4e22'; c.beginPath(); c.ellipse(sg*46,-12,30,18,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#7a4e22'; for(const [a,b] of [[-62,-120],[60,-112],[-70,-70],[70,-64],[-40,-150],[44,-148]]){ c.beginPath(); c.arc(a,b,7,0,7); c.fill(); }
  const ty=-218; for(const sg of [-1,1]){ c.fillStyle='#d9a066'; c.strokeStyle='#7a4e22'; c.lineWidth=5; c.beginPath(); c.moveTo(sg*30,ty-50); c.lineTo(sg*66,ty-122); c.lineTo(sg*80,ty-34); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(sg*66,ty-122); c.lineTo(sg*70,ty-150); c.stroke(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#7a4e22'; c.lineWidth=5; c.beginPath(); c.ellipse(0,ty,86,74,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*66,ty+10); c.lineTo(sg*112,ty+58); c.lineTo(sg*82,ty+56); c.lineTo(sg*96,ty+84); c.lineTo(sg*40,ty+62); c.closePath(); c.fill(); }
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*30,ty-10,11,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*30+3,ty-13,3.5,0,7); c.fill(); c.fillStyle='#212529'; }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,ty+30,36,26,0,0,7); c.fill(); c.fillStyle='#e64980'; c.beginPath(); c.moveTo(-10,ty+16); c.lineTo(10,ty+16); c.lineTo(0,ty+28); c.closePath(); c.fill();
  c.restore(); }

/* L'ATELIER : mur crème, étagère, table ; papier mâché, plumes, pots de peinture */
function atelierAs88P(c,T){ c.fillStyle='#f3e6d0'; c.fillRect(-140,-60,1340,860); c.fillStyle='#e9d8b8'; for(let x=-140;x<1200;x+=120) c.fillRect(x,-60,6,640);
  c.fillStyle='#8a5a2b'; c.fillRect(600,214,560,16); c.fillStyle='#5c3a1e'; for(const x of [640,1100]) c.fillRect(x,230,12,30);
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(-160,560,1360,40,8); c.fill(); c.stroke(); c.fillStyle='#a8743f'; c.fillRect(-160,600,1360,220); }
function tableAs88P(c,T){ /* le bol de papier mâché, les plumes, les pots */
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(690,500); c.quadraticCurveTo(700,562,770,562); c.quadraticCurveTo(840,562,850,500); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=10; for(const [a,b,d] of [[716,496,40],[750,488,-30],[790,494,36],[820,490,-20]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+d,b-14); c.stroke(); }
  for(const [x,coul] of [[930,'#e03131'],[1000,'#1c7ed6'],[1070,'#f59f00']]){ c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-26,500,52,60,6); c.fill(); c.stroke(); c.fillStyle=coul; c.fillRect(x-24,502,48,16); }
  for(const [x,coul,a] of [[-40,'#e64980',-.5],[0,'#4dabf7',-.25],[40,'#ffd43b',-.7]]){ c.save(); c.translate(x,556); c.rotate(a); c.fillStyle=coul; c.beginPath(); c.ellipse(0,-50,14,50,0,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-96); c.stroke(); c.restore(); } }
/* LE CHEVALET et le masque de lynx en train d'être peint */
function chevaletAs88P(c,x,T){ c.strokeStyle='#5c3a1e'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x-70,560); c.lineTo(x,250); c.lineTo(x+70,560); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(x-100,470,200,16); masqueLynxAs88P(c,x,360,.82); }

/* LES LETTRES F, N, T en gros traits (dessin centré en (x, y), hauteur 210 s) ; bouge = la moitié repliée, en orange */
function lettreAs88P(c,L,x,y,s,bouge=false){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=bouge?'#ff922b':'#212529';
  if(L==='T'){ c.fillRect(-72,-105,144,38); c.fillRect(-19,-105,38,210); }
  if(L==='F'){ c.fillRect(-62,-105,38,210); c.fillRect(-62,-105,130,38); c.fillRect(-62,-19,104,36); }
  if(L==='N'){ c.fillRect(-66,-105,36,210); c.fillRect(30,-105,36,210); c.beginPath(); c.moveTo(-66,-105); c.lineTo(-24,-105); c.lineTo(66,105); c.lineTo(24,105); c.closePath(); c.fill(); }
  c.restore(); }
/* LA BOÎTE en carton de Malik (le titre s'y écrit) */
function boiteAs88P(c){ c.fillStyle='#c8955c'; c.strokeStyle='#7a4e22'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,150,560,300,10); c.fill(); c.stroke(); c.fillStyle='#b07d45'; c.beginPath(); c.moveTo(-70,150); c.lineTo(-40,116); c.lineTo(460,116); c.lineTo(490,150); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,78,34,.5)'; c.lineWidth=4; c.beginPath(); c.moveTo(210,116); c.lineTo(210,150); c.stroke(); }

FILMS['axe-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.76, '01-plier':9.215, '02-axe':11.505, '03-faux':11.215, '04-question':17.835, '04b-reponse':14.39, '05-question':15.515, '05b-reponse':15.165, '06-appris':10.46, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['axe-symetrie'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Malik')-.08, tCr=m0('crée'), tLy=m0('Lynx'), tTa=m0('taureau'), tDr=m0('dragon'), tDe=m0('deux'), tCo=m0('côtés');
  const tPa=m1('papier'), tPl=m1('plie'), tSu=m1('superposent'), tSy=m1('symétrique');
  const tPli=m2('pli'), tLi=m2('ligne'), tAx=m2("l'axe"), tUn=m2("D'un"), tAu=m2("l'autre"), tMi=m2('miroir');
  const tAt=m3('Attention'), tEn=m3('entre'), tCor=m3('cornes'), tMe=m3('menton'), tSp=m3('superpose'), tAx3=m3('axe');
  const tMa1=mq1('masque'), tCm1=mq1('Comment');
  const tVe=mr1('verticale'), tYe=mr1('yeux'), tOe=mr1('œil'), tAu1=mr1("l'autre",2), tAv=mr1('Avec'), tCo1=mr1('cornes'), tMe1=mr1('menton'), tBi=mr1('biais'), tSu1=mr1('superpose');
  const tBo=mq2('boîte'), tQu2=mq2('Quelle'), tF=mq2('F'), tN=mq2('N'), tT=mq2('T');
  const tPl2=mr2('plie'), tT2=mr2('T'), tSu2=mr2('superposent'), tF2=mr2('F'), tBa=mr2('barres'), tCo2=mr2('côté'), tN2=mr2('N'), tPe=mr2('penchée'), tSe=mr2('sens');
  const tA1=mA('plie'), tA2=mA('Si'), tA3=mA('Et'), rep1=tVe-.12, rep2=tPl2-.12;
  const XM=200, YM=286, SM=.88; /* le dragon des questions */
  const XL=[40,205,370], YL=300; /* les lettres F, N, T */
  const YT=380, ST=1.1; /* le masque de taureau des leçons */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'axe de symétrie',520,62,62,ORANGE); apprisAs88P(c,T,1,-30,205,['je plie dans ma tête'],tA1,{taille:66,coul:'#74c0fc'});
      apprisAs88P(c,T,2,-30,345,['les deux moitiés','se superposent exactement'],tA2,{taille:66});
      apprisAs88P(c,T,3,-30,580,[`le pli${NBSP}: l’axe de symétrie`],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* le T se plie pile ; le F et le N dépassent */
      boiteAs88P(c); const pT=T<tF2?douxAs88P(rampeAs88P(T,tPl2,1)):1-douxAs88P(rampeAs88P(T,tF2-.6,.5)), pF=T<tN2?douxAs88P(rampeAs88P(T,tF2,1)):1-douxAs88P(rampeAs88P(T,tN2-.6,.5)), pN=douxAs88P(rampeAs88P(T,tN2,1));
      fantomeAs88P(c,XL[2],(g,b)=>lettreAs88P(g,'T',XL[2],YL,1,b),{p:pT}); fantomeAs88P(c,XL[0],(g,b)=>lettreAs88P(g,'F',XL[0],YL,1,b),{p:pF}); fantomeAs88P(c,XL[1],(g,b)=>lettreAs88P(g,'N',XL[1],YL,1,b),{p:pN});
      for(const [x,t] of [[XL[0],tF2],[XL[1],tN2]]) if(T>=t) axeRSA(c,x,172,x,440,{u:rampeAs88P(T,t,.4),coul:'#2b8a3e',lw:6});
      if(T>=tT2) axeRSA(c,XL[2],172,XL[2],440,{u:rampeAs88P(T,tT2,.5),coul:'#2b8a3e',lw:6});
      if(T>=tSu2) marqueFA(c,XL[2],72,true,{s:56,u:rampeAs88P(T,tSu2,.4)}); if(T>=tCo2) marqueFA(c,XL[0],72,false,{s:56,u:rampeAs88P(T,tCo2,.4)}); if(T>=tSe) marqueFA(c,XL[1],72,false,{s:56,u:rampeAs88P(T,tSe,.4)});
      piegeTA(c,T,'A',-54,518,[`F${NBSP}: ses barres`,'d’un seul côté'],tF2,tBa,tCo2,{taille:48}); piegeTA(c,T,'B',-54,650,[`N${NBSP}: sa barre`,'part à l’envers'],tN2,tPe,tSe,{taille:48}); }
    else if(T>=q2){ /* la boîte : F, N, T */
      boiteAs88P(c); et(c,T,tQu2,`un axe vertical${NBSP}?`,205,62,44,ORANGE);
      for(const [L,t,x] of [['F',tF,XL[0]],['N',tN,XL[1]],['T',tT,XL[2]]]) if(T>=t) lettreAs88P(c,L,x,YL,Math.min(1.06,zoom(T,t,.3))); }
    else if(T>=rep1){ /* la ligne verticale : le pli tombe pile */
      const p=T<tAv?douxAs88P(rampeAs88P(T,tOe,1)):1-douxAs88P(rampeAs88P(T,tAv,.6)); pliAs88P(c,'v',XM,(g,b)=>dragonAs88P(g,XM,YM,SM,{bouge:b}),{p});
      axeRSA(c,XM,68,XM,480,{u:rampeAs88P(T,tVe,.5),coul:'#2b8a3e',lw:7,lueur:T>=tYe&&T<tOe?1:0}); if(T>=tAu1) marqueFA(c,440,120,true,{s:60,u:rampeAs88P(T,tAu1,.4)});
      piegeTA(c,T,'A',-54,518,['les cornes','sur le menton'],lettreT('04b-reponse','A'),tCo1,tMe1,{taille:48}); piegeTA(c,T,'C',-54,650,['en biais, rien','ne se superpose'],tBi,tBi+.2,tSu1,{taille:48}); }
    else if(T>=q1){ /* le masque de dragon, aucune ligne */
      if(T>=tMa1) dragonAs88P(c,XM,YM,SM*Math.min(1.06,zoom(T,tMa1,.4))); et(c,T,tCm1,`l’axe de symétrie${NBSP}: ?`,205,62,46,ORANGE); }
    else if(T>=l3){ /* plié entre les yeux et la bouche : les cornes sur le menton */
      const ay=YT-5*ST, p=douxAs88P(rampeAs88P(T,tCor,1.1)); pliAs88P(c,'h',ay,(g,b)=>taureauAs88P(g,520,YT,ST,{papier:true,bouge:b}),{p,cote:'haut'});
      if(T>=tEn) axeRSA(c,230,ay,810,ay,{u:rampeAs88P(T,tEn,.5),coul:'#e03131',lw:7});
      if(T>=tMe){ const l=Math.min(1,(T-tMe)/.4)*(T<tSp+.5?1:.5); for(const sg of [-1,1]) halo_FA(c,520+sg*76*ST,ay+(ay-(YT-208*ST)),38,l); }
      et(c,T,tAt,`Attention${NBSP}!`,520,62,62,ORANGE); if(T>=tSp){ marqueFA(c,970,300,false,{s:90,u:rampeAs88P(T,tSp,.4)}); et(c,T,tSp,'ça ne se superpose pas',520,670,50,RG); }
      if(T>=tAx3) et(c,T,tAx3,'pas un axe',970,440,50,RG); }
    else if(T>=l2){ /* le pli s'allume : l'axe de symétrie */
      const p=1-douxAs88P(rampeAs88P(T,l2,1)); pliAs88P(c,'v',520,(g,b)=>taureauAs88P(g,520,YT,ST,{papier:true,bouge:b}),{p});
      if(T>=tUn&&T<tMi){ c.save(); c.fillStyle=`rgba(255,212,59,${.32*Math.min(1,(T-tUn)/.3)})`; c.fillRect(245,125,275,497); if(T>=tAu){ c.fillStyle=`rgba(255,212,59,${.32*Math.min(1,(T-tAu)/.3)})`; c.fillRect(520,125,275,497); } c.restore(); }
      if(T>=tPli) axeRSA(c,520,112,520,636,{u:rampeAs88P(T,tPli,.6),coul:'#2b8a3e',lw:9,lueur:T>=tLi&&T<tAx+.6?1:0});
      if(T>=tAx) et(c,T,tAx,'axe de symétrie',520,62,58,VERT); if(T>=tMi) et(c,T,tMi,'comme dans un miroir',520,670,52,BLEU); }
    else if(T>=l1){ /* le patron de papier plié en deux */
      const p=douxAs88P(rampeAs88P(T,tPl,1.2)); pliAs88P(c,'v',520,(g,b)=>taureauAs88P(g,520,YT,ST,{papier:true,bouge:b}),{p});
      if(T<tSy) et(c,T,tPa-.2,'le patron en papier',520,62,54,BLEU); else et(c,T,tSy,'symétrique',520,62,62,OK,1);
      if(T>=tSu){ marqueFA(c,970,330,true,{s:90,u:rampeAs88P(T,tSu,.4)}); et(c,T,tSu,'les deux moitiés se superposent',520,670,50,VERT); } }
    else { /* l'accroche : l'atelier */
      atelierAs88P(c,T); const g=Math.sin(T*2.4)*8; malikAs88P(c,250,800,1,{brasD:[[96,-300],[150-g*.4,-352+g]]}); chevaletAs88P(c,470,T); tableAs88P(c,T); pelucheAs88P(c,880,560,.9,T);
      for(const [t,x,f] of [[tLy,690,(cx,x,y)=>masqueLynxAs88P(cx,x,y,.34)],[tTa,850,(cx,x,y)=>taureauAs88P(cx,x,y,.36)],[tDr,1030,(cx,x,y)=>dragonAs88P(cx,x,y,.34)]]) if(T>=t){ c.save(); c.translate(x,128); const k=Math.min(1.06,zoom(T,t,.35)); c.scale(k,k); f(c,0,0); c.restore(); }
      et(c,T,finTitre+.08,'Malik',30,62,58,BLEU); if(T<tDe) et(c,T,tCr,'créateur de masques',220,160,48,VERT); else et(c,T,tDe,`les deux côtés${NBSP}: pareils`,230,160,44,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Comment est',tCm1,mq1('est')),ph(`son axe${NBSP}?`,mq1('son'),mq1('axe'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Une ligne horizontale','horizontale'],['Une ligne verticale','verticale'],['Une ligne en biais','biais']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('Une ligne verticale',mr1('La'),mr1('ligne'),tVe)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Quelle lettre a',tQu2,mq2('lettre'),mq2('a')),ph(`un axe vertical${NBSP}?`,mq2('un'),mq2('axe'),mq2('vertical'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['F','F'],['N','N'],['T','T']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('La lettre T',mr2('la'),mr2('lettre'),tT2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+6,'L’axe de<br>symétrie');
  return { clips,FIN,titre:"Les masques du créateur de masques",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
