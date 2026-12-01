/* ============================================================
   Outils communs des shorts MANGA (séries manga-*, à partir de la 5e), 29/11/2026.
   Pilote : manga-4e (probabilités). Frédéric : « Ti Margo reste la mascotte, habillé manga ».
   S'INSPIRER du style (cases penchées, trames, traits de vitesse, titres jaunes cernés de bleu,
   ados aux émotions exagérées), jamais copier des personnages ou des images existants.
   Trois calques : #mangaFond (z 1, derrière Ti Margo), le WebGL de Ti Margo (z 2), #mangaAvant (z 3).
   Une case « trouée » laisse voir Ti Margo : le calque avant y est effacé, le fond y dessine sa trame.
   Tout dépend de T : la même image pour le même instant (graines fixes).
   ============================================================ */
const ENCRE='#111418', PAPIER='#fffdf7', JAUNE_M='#ffd60a', BLEU_M='#1d3fbf', PEAU='#ffe2cc', PEAU_O='#f2b89a';

/* ---- La voix : instants des mots (films/manga-4e-cues.js) ; sans voix encore, des instants estimés ---- */
function cuesManga(TXT,DUR){ const vrai=(window.CUES||{})[VIDEO]; if(vrai) return vrai;
  const CL={}; for(const k in TXT){ const w=TXT[k].split(/\s+/).filter(Boolean), L=w.reduce((a,b)=>a+b.length+1,0), d=(DUR[k]||3)-.45; let av=0;
    CL[k]=w.map(x=>{ const r=[+(.1+d*av/L).toFixed(3),x.replace(/[«»"]/g,'')]; av+=x.length+1; return r; }); }
  return CL; }
function motsManga(A,CL){ const norme=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
  /* l'instant du n-ième mot m du clip */
  const mot=(clip,m,n=1)=>{ const c=norme(m); let k=0; for(const [t,w] of CL[clip]) if(norme(w)===c&&++k===n) return A[clip]+t; throw new Error(`${clip} : mot introuvable « ${m} »`); };
  /* une phrase écrite : la liste [mot, instant] de chaque mot, à partir du n-ième mot « depuis » */
  const phrase=(clip,txt,depuis=null,n=1)=>{ const l=CL[clip]; let i=0;
    if(depuis){ const c=norme(depuis); let k=0; while(i<l.length&&!(norme(l[i][1])===c&&++k===n)) i++; }
    const CH={'1':'un','2':'deux','3':'trois','4':'quatre','5':'cinq','6':'six','7':'sept'};
    return txt.split(' ').map(w=>{ const nw=CH[norme(w)]||norme(w); if(!nw) return [w,i>0?A[clip]+l[i-1][0]:A[clip]];
      while(i<l.length&&!(norme(l[i][1]).includes(nw)||nw.includes(norme(l[i][1])))) i++;
      if(i>=l.length) throw new Error(`${clip} : « ${w} » pas dit (phrase « ${txt} »)`); return [w,A[clip]+l[i++][0]]; }); };
  return {mot,phrase}; }

/* ---- Hasard fixe ---- */
function graineM(s){ return ()=> (s=(s*16807)%2147483647)/2147483647; }

/* ---- Les calques ---- */
function calquesManga(){
  const css=document.createElement('style'); css.textContent=`
  body.video{background:${PAPIER} !important;}
  #mangaFond,#mangaAvant{position:fixed;left:0;top:0;width:${LARGEUR}px;height:${HAUTEUR}px;}
  #mangaFond{z-index:1;} #mangaAvant{z-index:3;}
  #titre{display:none !important;}
  #echelle{top:auto !important;bottom:${HAUTEUR-1880}px;left:60px;right:60px;border:6px solid ${ENCRE};border-radius:12px;transform:rotate(-1.5deg);box-shadow:10px 10px 0 ${ENCRE};}
  #nomCeinture{font-family:"Segoe UI Black","Segoe UI";font-style:italic;}
  #carte{border:9px solid ${ENCRE} !important;border-radius:14px !important;box-shadow:14px 14px 0 ${ENCRE};transform:rotate(-1deg);}
  #carte .tete{background:${JAUNE_M} !important;color:${ENCRE};font-family:"Segoe UI Black","Segoe UI";font-style:italic;-webkit-text-stroke:2px ${BLEU_M};border:5px solid ${ENCRE};border-radius:10px !important;transform:skewX(-8deg);}
  .choix{border-color:${ENCRE} !important;border-radius:12px !important;}
  .choix b{background:${BLEU_M} !important;}
  #rebours{background:#e3e7ef !important;border:4px solid ${ENCRE};}
  #rebours i{background:${JAUNE_M} !important;}
  #fin{border:9px solid ${ENCRE} !important;border-radius:14px !important;box-shadow:14px 14px 0 ${ENCRE};}
  #fin .site{border-color:${JAUNE_M} !important;}
  #pause .ligne,#cq .ligne{display:block;}`;
  document.head.append(css);
  const mk=(id)=>{ const k=document.createElement('canvas'); k.id=id; k.width=LARGEUR; k.height=HAUTEUR; document.body.append(k); return k.getContext('2d'); };
  return { fond:mk('mangaFond'), avant:mk('mangaAvant') };
}

/* ---- Une case : un polygone (liste de points), bord noir épais ---- */
function cheminCase(c,pts){ c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); }
function dansCase(c,pts,dessin){ c.save(); cheminCase(c,pts); c.clip(); dessin(c); c.restore(); }
function bordCase(c,pts,lw=11){ c.save(); cheminCase(c,pts); c.lineJoin='miter'; c.strokeStyle=ENCRE; c.lineWidth=lw; c.stroke(); c.restore(); }
/* Une case trouée sur le calque avant : on y voit Ti Margo (le fond est dessiné sur le calque du dessous) */
function trouerCase(c,pts){ c.save(); cheminCase(c,pts); c.globalCompositeOperation='destination-out'; c.fillStyle='#000'; c.fill(); c.restore(); }
/* Une case qui entre : elle glisse un peu et s'ouvre (u de 0 à 1) */
function decalerPts(pts,dx,dy,k=1,cx=0,cy=0){ return pts.map(([x,y])=>[cx+(x-cx)*k+dx,cy+(y-cy)*k+dy]); }
function entreeCase(pts,T,t0,d=.28){ const u=lisse((T-t0)/d); if(u>=1) return pts; const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]);
  const cx=(Math.min(...xs)+Math.max(...xs))/2, cy=(Math.min(...ys)+Math.max(...ys))/2; return decalerPts(pts,0,0,.86+.14*u,cx,cy); }

/* ---- La trame de points (screentone) : points en quinconce, rayon qui grandit vers (fx, fy) ---- */
function trame(c,x0,y0,x1,y1,{pas=16,rMax=6.5,rMin=1.2,fx=null,fy=null,portee=900,coul='rgba(17,20,24,.22)'}={}){
  c.fillStyle=coul; fx=fx??x1; fy=fy??y1;
  for(let y=y0,j=0;y<y1+pas;y+=pas*.866,j++) for(let x=x0+(j%2?pas/2:0);x<x1+pas;x+=pas){
    const d=Math.hypot(x-fx,y-fy), r=rMin+(rMax-rMin)*Math.max(0,1-d/portee); if(r<.5) continue;
    c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); } }
/* ---- Les traits de vitesse rayonnants (focus lines) vers (cx, cy) ; le centre reste libre ---- */
function traitsFocus(c,cx,cy,rLibre,{n=120,graine=7,coul=ENCRE,long=1400,epais=7,vib=0}={}){
  const R=graineM(graine); c.fillStyle=coul;
  for(let i=0;i<n;i++){ const a=R()*6.283, r0=rLibre*(1+R()*.55)+vib*R(), w=epais*(.4+R()), e=w/(r0+long);
    c.beginPath(); c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);
    c.lineTo(cx+Math.cos(a-e*40)*(r0+long),cy+Math.sin(a-e*40)*(r0+long)); c.lineTo(cx+Math.cos(a+e*40)*(r0+long),cy+Math.sin(a+e*40)*(r0+long)); c.closePath(); c.fill(); } }
/* ---- Les traits de vitesse parallèles (mouvement), angle a ---- */
function traitsVitesse(c,x0,y0,x1,y1,a,{n=40,graine=3,coul='rgba(17,20,24,.75)'}={}){
  const R=graineM(graine), dx=Math.cos(a), dy=Math.sin(a); c.strokeStyle=coul; c.lineCap='round';
  for(let i=0;i<n;i++){ const x=x0+R()*(x1-x0), y=y0+R()*(y1-y0), l=120+R()*380; c.lineWidth=2+R()*5;
    c.beginPath(); c.moveTo(x,y); c.lineTo(x+dx*l,y+dy*l); c.stroke(); } c.lineCap='butt'; }
/* ---- Le soleil du déclic : rayons alternés depuis (cx, cy) ---- */
function soleilM(c,cx,cy,{n=28,r=2200,c1=JAUNE_M,c2='#fff3b0',rot=0}={}){
  c.fillStyle=c2; c.fillRect(cx-r,cy-r,2*r,2*r); c.fillStyle=c1;
  for(let i=0;i<n;i++){ const a=rot+i*6.283/n; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,r,a,a+6.283/n/2); c.closePath(); c.fill(); } }

/* ---- Le gros titre manga : jaune, cerné de bleu, puis de noir, penché ---- */
function titreManga(c,txt,x,y,taille,{rot=-.06,z=1,align='center',fill=JAUNE_M,bord=BLEU_M}={}){ if(z<=0) return;
  c.save(); c.translate(x,y); c.rotate(rot); c.scale(z,z); c.transform(1,0,-.12,1,0,0);
  c.font=`italic 900 ${taille}px "Segoe UI Black","Segoe UI"`; c.textAlign=align; c.textBaseline='middle'; c.lineJoin='round';
  c.strokeStyle=ENCRE; c.lineWidth=taille*.34; c.strokeText(txt,taille*.06,taille*.07);
  c.strokeStyle=ENCRE; c.lineWidth=taille*.30; c.strokeText(txt,0,0);
  c.strokeStyle=bord; c.lineWidth=taille*.19; c.strokeText(txt,0,0);
  c.fillStyle=fill; c.fillText(txt,0,0); c.restore(); }
/* Un titre qui « tombe » : il grossit puis se pose (zoom de 1,5 à 1) */
const tampon=(T,t0,d=.22)=>T<t0?0:1+.5*(1-lisse((T-t0)/d));

/* ---- Les bulles. lignes = [[[mot, instant], …], …] ; un mot paraît à son instant ---- */
function texteMots(c,lignes,x,y,taille,T,{coul=ENCRE,inter=1.18,align='center',poids=800}={}){
  c.font=`${poids} ${taille}px "Segoe UI"`; c.textBaseline='middle'; c.fillStyle=coul;
  const h=taille*inter, y0=y-(lignes.length-1)*h/2;
  lignes.forEach((l,j)=>{ const ws=l.map(([w])=>w+' '), W=c.measureText(ws.join('').trimEnd()).width; let xx=align==='center'?x-W/2:x;
    l.forEach(([w,t],k)=>{ c.textAlign='left'; if(T>=t){ c.fillStyle=typeof coul==='function'?coul(w):coul; c.fillText(w,xx,y0+j*h); } xx+=c.measureText(ws[k]).width; }); }); }
function largeurLignes(c,lignes,taille,poids=800){ c.font=`${poids} ${taille}px "Segoe UI"`; return Math.max(...lignes.map(l=>c.measureText(l.map(x=>x[0]).join(' ')).width)); }
/* Bulle ronde ; queue vers (qx, qy) */
function bulleM(c,x,y,w,h,qx,qy,{z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
  c.fillStyle='#fff'; c.strokeStyle=ENCRE; c.lineWidth=8; c.lineJoin='round';
  const ax=qx-x, ay=qy-y, n=Math.hypot(ax,ay)||1, px=-ay/n*w*.09, py=ax/n*w*.09, bx=ax/n*w*.3, by=ay/n*h*.3;
  c.beginPath(); c.moveTo(bx+px,by+py); c.lineTo(ax/z,ay/z); c.lineTo(bx-px,by-py); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,w/2,h/2,0,0,6.283); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(bx+px*.8,by+py*.8); c.lineTo(bx-px*.8,by-py*.8); c.lineWidth=10; c.strokeStyle='#fff'; c.stroke(); c.restore(); }
/* Bulle de cri (bord en pointes) */
function bulleCri(c,x,y,w,h,{z=1,n=22,graine=5,fond='#fff'}={}){ if(z<=0) return; const R=graineM(graine);
  c.save(); c.translate(x,y); c.scale(z,z); c.beginPath();
  for(let i=0;i<=2*n;i++){ const a=i*Math.PI/n, k=i%2?1:.78+R()*.06; const px=Math.cos(a)*w/2*k*(i%2?1.12:1), py=Math.sin(a)*h/2*k*(i%2?1.18:1); i?c.lineTo(px,py):c.moveTo(px,py); }
  c.closePath(); c.fillStyle=fond; c.fill(); c.strokeStyle=ENCRE; c.lineWidth=8; c.lineJoin='miter'; c.stroke(); c.restore(); }
/* Le récitatif : rectangle de texte (la voix off de la BD) */
function recitatif(c,x,y,w,h,{rot=-.02,fond='#fff',z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(rot); c.scale(z,z);
  c.fillStyle=ENCRE; c.fillRect(-w/2+10,-h/2+10,w,h); c.fillStyle=fond; c.fillRect(-w/2,-h/2,w,h); c.strokeStyle=ENCRE; c.lineWidth=7; c.strokeRect(-w/2,-h/2,w,h); c.restore(); }

/* ---- Le dé : cube vu de trois quarts ; face avant = v ; rot en radians ; s = côté ---- */
const POINTS_DE={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
function pointsFace(c,v,s,coul=ENCRE){ c.fillStyle=coul; for(const [i,j] of POINTS_DE[v]){ c.beginPath(); c.arc(i*s*.27,j*s*.27,s*.095,0,6.283); c.fill(); } }
function de(c,x,y,s,v,{rot=0,haut=3,cote=1,z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(rot); c.scale(z,z);
  const e=s*.32;
  if(lueur>0){ c.fillStyle=`rgba(255,214,10,${.55*lueur})`; c.beginPath(); c.arc(e*.4,-e*.4,s*1.05,0,6.283); c.fill(); }
  c.lineJoin='round'; c.strokeStyle=ENCRE; c.lineWidth=Math.max(4,s*.05);
  /* dessus */
  c.fillStyle='#e9ecef'; c.beginPath(); c.moveTo(-s/2,-s/2); c.lineTo(-s/2+e,-s/2-e); c.lineTo(s/2+e,-s/2-e); c.lineTo(s/2,-s/2); c.closePath(); c.fill(); c.stroke();
  c.save(); c.translate(e/2,-s/2-e/2); c.transform(1,0,-e/s,e/s,0,0); pointsFace(c,haut,s*.9,'#555'); c.restore();
  /* côté */
  c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(s/2,-s/2); c.lineTo(s/2+e,-s/2-e); c.lineTo(s/2+e,s/2-e); c.lineTo(s/2,s/2); c.closePath(); c.fill(); c.stroke();
  c.save(); c.translate(s/2+e/2,-e/2); c.transform(e/s,-e/s,0,1,0,0); pointsFace(c,cote,s*.9,'#555'); c.restore();
  /* face */
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-s/2,-s/2,s,s,s*.08); c.fill(); c.stroke();
  pointsFace(c,v,s); c.restore(); }
/* Une face de dé à plat (pour la liste des issues) */
function faceDe(c,x,y,s,v,{z=1,lueur=0,pale=false}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.globalAlpha=pale?.3:1;
  if(lueur>0){ c.fillStyle=`rgba(255,214,10,${.7*lueur})`; c.beginPath(); c.roundRect(-s*.68,-s*.68,s*1.36,s*1.36,s*.24); c.fill(); }
  c.fillStyle=ENCRE; c.beginPath(); c.roundRect(-s/2+8,-s/2+8,s,s,s*.14); c.fill();
  c.fillStyle='#fff'; c.strokeStyle=ENCRE; c.lineWidth=7; c.beginPath(); c.roundRect(-s/2,-s/2,s,s,s*.14); c.fill(); c.stroke(); pointsFace(c,v,s); c.restore(); }

/* ============================================================
   LES ADOS. ado(c, x, y, s, perso, emo, opts) : (x, y) = le centre du visage, s = demi-largeur de la tête.
   perso : 'nolan' (cheveux en pointes, sweat bleu), 'ines' (cheveux longs, frange, sweat vert).
   emo : 'neutre', 'frime', 'panique', 'declic', 'doute'.
   opts : regard (-1 gauche … 1 droite), penche (radians), corps (true), bras ('de' : main levée qui tient le dé, valeur de)
   ============================================================ */
const PERSOS={ nolan:{cheveux:'#1c2233',reflet:'#3d5a99',iris:'#5b3a1e',irisC:'#9a6a3a',sweat:'#2f6fdb',sweatO:'#1d4ea3',col:'#ffffff'},
               ines:{cheveux:'#3a1f1a',reflet:'#7a4436',iris:'#2f6b3a',irisC:'#62a86b',sweat:'#20a36b',sweatO:'#137049',col:'#ffd60a'} };
function ado(c,x,y,s,perso,emo='neutre',o={}){ const P=PERSOS[perso], lw=Math.max(3,s*.045);
  c.save(); c.translate(x,y); c.rotate(o.penche||0); c.lineJoin='round'; c.lineCap='round';
  if(o.corps!==false) corpsAdo(c,s,P,perso,o,lw);
  if(perso==='ines') cheveuxDos(c,s,P,lw);
  /* cou */
  c.fillStyle=PEAU_O; c.strokeStyle=ENCRE; c.lineWidth=lw; c.beginPath(); c.moveTo(-s*.28,s*.7); c.lineTo(-s*.3,s*1.25); c.lineTo(s*.3,s*1.25); c.lineTo(s*.28,s*.7); c.fill(); c.stroke();
  /* oreilles */
  for(const k of [-1,1]){ c.fillStyle=PEAU; c.beginPath(); c.ellipse(k*s*.9,s*.08,s*.14,s*.22,k*.2,0,6.283); c.fill(); c.stroke(); }
  /* visage : crâne rond, joues, menton en pointe douce */
  c.fillStyle=PEAU; c.beginPath(); c.moveTo(-s*.92,-s*.1);
  c.bezierCurveTo(-s*.95,-s*1.25,s*.95,-s*1.25,s*.92,-s*.1);
  c.bezierCurveTo(s*.92,s*.35,s*.62,s*.72,s*.14,s*.98); c.quadraticCurveTo(0,s*1.04,-s*.14,s*.98);
  c.bezierCurveTo(-s*.62,s*.72,-s*.92,s*.35,-s*.92,-s*.1); c.closePath(); c.fill(); c.stroke();
  visage(c,s,P,emo,o,lw);
  if(perso==='nolan') cheveuxNolan(c,s,P,lw,emo); else cheveuxInes(c,s,P,lw);
  effetsEmo(c,s,emo,o,lw);
  c.restore(); }
function corpsAdo(c,s,P,perso,o,lw){
  c.fillStyle=P.sweat; c.strokeStyle=ENCRE; c.lineWidth=lw;
  c.beginPath(); c.moveTo(-s*.4,s*1.12); c.quadraticCurveTo(-s*1.5,s*1.2,-s*1.75,s*1.9); c.lineTo(-s*1.95,s*3.6); c.lineTo(s*1.95,s*3.6); c.lineTo(s*1.75,s*1.9); c.quadraticCurveTo(s*1.5,s*1.2,s*.4,s*1.12); c.closePath(); c.fill(); c.stroke();
  /* plis et capuche */
  c.strokeStyle=P.sweatO; c.lineWidth=lw*.9; c.beginPath(); c.moveTo(-s*1.05,s*1.9); c.quadraticCurveTo(-s*1.1,s*2.5,-s*1.0,s*3.3); c.moveTo(s*1.05,s*1.9); c.quadraticCurveTo(s*1.1,s*2.5,s*1.0,s*3.3); c.stroke();
  c.fillStyle=P.sweatO; c.strokeStyle=ENCRE; c.lineWidth=lw; c.beginPath(); c.moveTo(-s*.62,s*1.1); c.quadraticCurveTo(0,s*1.65,s*.62,s*1.1); c.quadraticCurveTo(0,s*1.32,-s*.62,s*1.1); c.fill(); c.stroke();
  /* cordons */
  c.strokeStyle='#fff'; c.lineWidth=lw*1.1; c.beginPath(); c.moveTo(-s*.2,s*1.4); c.lineTo(-s*.24,s*2.05); c.moveTo(s*.2,s*1.4); c.lineTo(s*.24,s*2.05); c.stroke();
  if(o.bras==='de'){ /* le bras droit levé, la main tient le dé */
    c.fillStyle=P.sweat; c.strokeStyle=ENCRE; c.lineWidth=lw;
    c.beginPath(); c.moveTo(s*1.2,s*1.45); c.quadraticCurveTo(s*2.1,s*1.3,s*2.05,s*.2); c.lineTo(s*1.55,s*.15); c.quadraticCurveTo(s*1.55,s*.95,s*1.05,s*1.25); c.closePath(); c.fill(); c.stroke();
    if(o.valeurDe) de(c,s*1.82,-s*.62,s*.62,o.valeurDe,{rot:-.18,haut:5,cote:3});
    /* la main (poing) devant le dé */
    c.fillStyle=PEAU; c.beginPath(); c.roundRect(s*1.5,-s*.32,s*.62,s*.5,s*.16); c.fill(); c.stroke();
    c.lineWidth=lw*.7; c.beginPath(); for(const k of [.14,.28,.42]){ c.moveTo(s*(1.5+k),-s*.32); c.lineTo(s*(1.5+k),-s*.16); } c.stroke();
  }
  if(o.bras==='poing'){ /* victoire : poing levé */
    c.fillStyle=P.sweat; c.strokeStyle=ENCRE; c.lineWidth=lw;
    c.beginPath(); c.moveTo(-s*1.2,s*1.45); c.quadraticCurveTo(-s*2.2,s*1.1,-s*2.05,-s*.4); c.lineTo(-s*1.5,-s*.42); c.quadraticCurveTo(-s*1.6,s*.8,-s*1.05,s*1.25); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=PEAU; c.beginPath(); c.roundRect(-s*2.12,-s*1.02,s*.68,s*.62,s*.2); c.fill(); c.stroke();
    c.lineWidth=lw*.7; c.beginPath(); for(const k of [.17,.34,.51]){ c.moveTo(-s*(2.12-k),-s*1.02); c.lineTo(-s*(2.12-k),-s*.82); } c.stroke();
  }
  if(o.bras==='croises'){ /* bras croisés (le doute) */
    c.fillStyle=P.sweatO; c.strokeStyle=ENCRE; c.lineWidth=lw;
    c.beginPath(); c.roundRect(-s*1.55,s*2.2,s*3.1,s*.62,s*.3); c.fill(); c.stroke();
    c.fillStyle=PEAU; for(const k of [-1,1]){ c.beginPath(); c.ellipse(k*s*1.25,s*2.48,s*.24,s*.2,0,0,6.283); c.fill(); c.stroke(); }
  }
}
function oeil(c,cx,cy,s,P,k,emo,o,lw){ /* k = -1 gauche, 1 droite */
  const w=s*.25, h=s*.3, rg=(o.regard||0)*w*.35;
  if(emo==='panique'){ /* yeux blancs ronds, pupilles minuscules qui tremblent */
    c.fillStyle='#fff'; c.strokeStyle=ENCRE; c.lineWidth=lw*1.1; c.beginPath(); c.ellipse(cx,cy,w*1.05,h*1.1,0,0,6.283); c.fill(); c.stroke();
    c.fillStyle=ENCRE; c.beginPath(); c.arc(cx+(o.trem||0),cy,s*.045,0,6.283); c.fill(); return; }
  if(emo==='declic'){ /* yeux brillants : grand iris, étoile blanche */
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(cx,cy,w,h,0,0,6.283); c.fill();
    c.fillStyle=P.iris; c.beginPath(); c.ellipse(cx,cy+h*.08,w*.82,h*.86,0,0,6.283); c.fill();
    c.fillStyle=P.irisC; c.beginPath(); c.ellipse(cx,cy+h*.35,w*.6,h*.4,0,0,6.283); c.fill();
    etoile(c,cx,cy,w*.62,'#fff'); c.fillStyle='#fff'; c.beginPath(); c.arc(cx-w*.45,cy+h*.45,w*.12,0,6.283); c.fill();
    c.strokeStyle=ENCRE; c.lineWidth=lw*1.8; c.beginPath(); c.ellipse(cx,cy,w*1.02,h*1.02,0,Math.PI*1.05,Math.PI*1.95); c.stroke(); return; }
  /* œil manga : blanc, iris foncé dégradé, pupille, deux reflets, cils épais en haut */
  c.save(); c.beginPath(); c.ellipse(cx,cy,w,h,0,0,6.283); c.clip();
  c.fillStyle='#fff'; c.fillRect(cx-w,cy-h,2*w,2*h);
  c.fillStyle=P.iris; c.beginPath(); c.ellipse(cx+rg,cy+h*.12,w*.7,h*.8,0,0,6.283); c.fill();
  c.fillStyle=P.irisC; c.beginPath(); c.ellipse(cx+rg,cy+h*.45,w*.5,h*.38,0,0,6.283); c.fill();
  c.fillStyle=ENCRE; c.beginPath(); c.ellipse(cx+rg,cy+h*.08,w*.3,h*.38,0,0,6.283); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(cx+rg-w*.25,cy-h*.25,w*.22,h*.2,0,0,6.283); c.fill(); c.beginPath(); c.arc(cx+rg+w*.25,cy+h*.4,w*.09,0,6.283); c.fill();
  /* paupière : frime et doute = mi-close (plat en haut) */
  const lid=emo==='frime'?.42:emo==='doute'?(k<0?.25:.45):0;
  if(lid>0){ c.fillStyle=PEAU; c.fillRect(cx-w,cy-h,2*w,2*h*lid); }
  c.restore();
  c.strokeStyle=ENCRE; c.lineWidth=lw*2; c.beginPath();
  const yl=cy-h+2*h*lid; if(lid>0){ c.moveTo(cx-w*1.05,yl+h*.05); c.quadraticCurveTo(cx,yl-h*.12,cx+w*1.1,yl+(k>0?-h*.04:h*.04)); }
  else c.ellipse(cx,cy,w*1.02,h*1.02,0,Math.PI*1.05,Math.PI*1.95);
  c.stroke();
  /* le petit cil du coin extérieur */
  c.lineWidth=lw*1.3; c.beginPath(); c.moveTo(cx+k*w*.95,yl+(lid>0?h*.05:h*.25)); c.lineTo(cx+k*w*1.28,yl-(lid>0?0:h*.02)); c.stroke();
  c.lineWidth=lw*.8; c.beginPath(); c.ellipse(cx,cy,w*.95,h*1.0,0,Math.PI*.2,Math.PI*.8); c.stroke(); }
function etoile(c,x,y,r,coul){ c.fillStyle=coul; c.beginPath(); for(let i=0;i<8;i++){ const a=-Math.PI/2+i*Math.PI/4, rr=i%2?r*.38:r; i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); }
function visage(c,s,P,emo,o,lw){
  const ey=s*.12;
  for(const k of [-1,1]) oeil(c,k*s*.42,ey,s,P,k,emo,o,lw);
  /* sourcils */
  c.strokeStyle=ENCRE; c.lineWidth=lw*1.7; c.lineCap='round';
  const sourcil=(k,dy,pente)=>{ c.beginPath(); c.moveTo(k*s*.2,ey-s*.42+dy+pente*s*.1); c.quadraticCurveTo(k*s*.42,ey-s*.52+dy,k*s*.66,ey-s*.44+dy-pente*s*.1); c.stroke(); };
  if(emo==='frime'){ sourcil(-1,-s*.02,.4); sourcil(1,-s*.12,-.3); }
  else if(emo==='panique'){ sourcil(-1,-s*.12,-.9); sourcil(1,-s*.12,-.9); }
  else if(emo==='declic'){ sourcil(-1,-s*.14,-.2); sourcil(1,-s*.14,-.2); }
  else if(emo==='doute'){ sourcil(-1,s*.04,.7); sourcil(1,-s*.16,-.5); }
  else { sourcil(-1,0,0); sourcil(1,0,0); }
  /* nez */
  c.lineWidth=lw; c.beginPath(); c.moveTo(s*.02,s*.4); c.lineTo(-s*.05,s*.5); c.lineTo(s*.03,s*.52); c.stroke();
  /* bouche */
  c.lineWidth=lw*1.2; c.fillStyle='#5a1a1e';
  if(emo==='frime'){ c.beginPath(); c.moveTo(-s*.24,s*.7); c.quadraticCurveTo(s*.05,s*.78,s*.3,s*.6); c.stroke(); c.beginPath(); c.moveTo(s*.3,s*.6); c.lineTo(s*.36,s*.56); c.stroke(); }
  else if(emo==='panique'){ c.beginPath(); c.moveTo(-s*.2,s*.62); c.quadraticCurveTo(0,s*.52,s*.2,s*.62); c.quadraticCurveTo(s*.24,s*.95,0,s*.97); c.quadraticCurveTo(-s*.24,s*.95,-s*.2,s*.62); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(-s*.17,s*.63); c.quadraticCurveTo(0,s*.56,s*.17,s*.63); c.lineTo(s*.16,s*.68); c.quadraticCurveTo(0,s*.63,-s*.16,s*.68); c.fill(); }
  else if(emo==='declic'){ c.beginPath(); c.moveTo(-s*.34,s*.6); c.quadraticCurveTo(0,s*.66,s*.34,s*.6); c.quadraticCurveTo(s*.26,s*.98,0,s*.98); c.quadraticCurveTo(-s*.26,s*.98,-s*.34,s*.6); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(-s*.3,s*.62); c.quadraticCurveTo(0,s*.68,s*.3,s*.62); c.lineTo(s*.27,s*.7); c.quadraticCurveTo(0,s*.75,-s*.27,s*.7); c.fill();
    c.fillStyle='#e8737a'; c.beginPath(); c.ellipse(0,s*.9,s*.13,s*.06,0,0,6.283); c.fill(); }
  else if(emo==='doute'){ c.beginPath(); c.moveTo(-s*.18,s*.7); c.lineTo(s*.2,s*.66); c.stroke(); }
  else { c.beginPath(); c.moveTo(-s*.15,s*.68); c.quadraticCurveTo(0,s*.74,s*.15,s*.68); c.stroke(); }
  /* joues roses (déclic, frime) */
  if(emo==='declic'||emo==='frime'){ c.strokeStyle='rgba(230,90,110,.7)'; c.lineWidth=lw*.8; for(const k of [-1,1]) for(const d of [0,.09,.18]){ c.beginPath(); c.moveTo(k*s*(.55+d),s*.42); c.lineTo(k*s*(.5+d),s*.52); c.stroke(); } }
}
function cheveuxNolan(c,s,P,lw,emo){ /* pointes en pétard ; plus hérissées dans la panique */
  const h=emo==='panique'?1.25:1; c.fillStyle=P.cheveux; c.strokeStyle=ENCRE; c.lineWidth=lw;
  const pts=[[-s*.98,s*.05],[-s*1.2,-s*.35*h],[-s*.95,-s*.55],[-s*1.25,-s*.95*h],[-s*.75,-s*.95],[-s*.85,-s*1.45*h],[-s*.35,-s*1.15],[-s*.15,-s*1.7*h],[s*.15,-s*1.2],[s*.55,-s*1.62*h],[s*.62,-s*1.08],[s*1.15,-s*1.25*h],[s*.95,-s*.7],[s*1.3,-s*.5*h],[s*.98,-s*.25],[s*1.08,s*.1*h],[s*.9,s*.05],
    /* la frange, en mèches qui tombent sur le front */
    [s*.82,-s*.3],[s*.62,-s*.08],[s*.52,-s*.42],[s*.3,-s*.14],[s*.22,-s*.5],[-s*.02,-s*.16],[-s*.12,-s*.52],[-s*.36,-s*.12],[-s*.42,-s*.5],[-s*.68,-s*.15],[-s*.75,-s*.42],[-s*.9,-s*.05]];
  c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=P.reflet; c.lineWidth=lw*2.2; c.beginPath(); c.moveTo(-s*.55,-s*.95); c.quadraticCurveTo(-s*.1,-s*1.15,s*.35,-s*.98); c.stroke();
  c.lineWidth=lw*1.2; c.beginPath(); c.moveTo(-s*.4,-s*.84); c.lineTo(-s*.3,-s*.88); c.moveTo(s*.05,-s*.95); c.lineTo(s*.15,-s*.96); c.stroke(); }
function cheveuxDos(c,s,P,lw){ c.fillStyle=P.cheveux; c.strokeStyle=ENCRE; c.lineWidth=lw;
  c.beginPath(); c.moveTo(-s*.95,-s*.3); c.bezierCurveTo(-s*1.3,s*.6,-s*1.25,s*1.5,-s*1.1,s*2.1); c.lineTo(-s*.5,s*1.9); c.lineTo(s*.5,s*1.9); c.lineTo(s*1.1,s*2.1); c.bezierCurveTo(s*1.25,s*1.5,s*1.3,s*.6,s*.95,-s*.3); c.closePath(); c.fill(); c.stroke(); }
function cheveuxInes(c,s,P,lw){ c.fillStyle=P.cheveux; c.strokeStyle=ENCRE; c.lineWidth=lw;
  c.beginPath(); c.moveTo(-s*1.02,s*.6); c.bezierCurveTo(-s*1.2,-s*1.35,s*1.2,-s*1.35,s*1.02,s*.6); c.lineTo(s*.86,s*.1);
  /* la frange droite, en mèches */
  const fr=[[s*.8,-s*.22],[s*.6,-s*.1],[s*.5,-s*.3],[s*.3,-s*.14],[s*.18,-s*.32],[0,-s*.16],[-s*.14,-s*.33],[-s*.34,-s*.14],[-s*.46,-s*.3],[-s*.66,-s*.1],[-s*.82,-s*.22]];
  fr.forEach(([x,y])=>c.lineTo(x,y)); c.lineTo(-s*.86,s*.1); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=P.reflet; c.lineWidth=lw*2.2; c.beginPath(); c.moveTo(-s*.6,-s*.78); c.quadraticCurveTo(0,-s*.98,s*.6,-s*.78); c.stroke();
  /* la barrette jaune */
  c.fillStyle=JAUNE_M; c.strokeStyle=ENCRE; c.lineWidth=lw; c.beginPath(); c.roundRect(s*.42,-s*.62,s*.38,s*.14,s*.06); c.fill(); c.stroke(); }
function effetsEmo(c,s,emo,o,lw){
  if(emo==='panique'){ /* lignes bleues de la mauvaise surprise sur le front, goutte de sueur */
    c.strokeStyle='rgba(40,70,200,.75)'; c.lineWidth=lw*1.1; for(let i=0;i<7;i++){ const x=-s*.5+i*s*.16; c.beginPath(); c.moveTo(x,-s*.42); c.lineTo(x,-s*.08-(i%2)*s*.06); c.stroke(); }
    goutte(c,s*1.08,-s*.35,s*.22); goutte(c,-s*1.12,-s*.1,s*.15); }
  if(emo==='frime'){ etoile(c,s*1.05,-s*.55,s*.2,'#fff'); c.strokeStyle=ENCRE; c.lineWidth=lw*.8; c.beginPath(); for(let i=0;i<8;i++){ const a=-Math.PI/2+i*Math.PI/4, r=i%2?s*.08:s*.21; i?c.lineTo(s*1.05+Math.cos(a)*r,-s*.55+Math.sin(a)*r):c.moveTo(s*1.05+Math.cos(a)*r,-s*.55+Math.sin(a)*r); } c.closePath(); c.stroke(); }
  if(emo==='declic'){ for(const [x,y,r] of [[-s*1.2,-s*.9,.2],[s*1.25,-s*1.05,.26],[s*1.35,-s*.25,.14]]){ etoile(c,x,y,s*r,JAUNE_M); c.strokeStyle=ENCRE; c.lineWidth=lw*.7; c.beginPath(); for(let i=0;i<8;i++){ const a=-Math.PI/2+i*Math.PI/4, rr=i%2?s*r*.38:s*r; i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.stroke(); } }
  if(emo==='doute'){ /* trois points de suspension, dessinés (rien à lire) */
    c.fillStyle=ENCRE; for(let i=0;i<3;i++){ c.beginPath(); c.arc(s*1.0+i*s*.2,-s*1.05,s*.055,0,6.283); c.fill(); } }
}
function goutte(c,x,y,r){ c.fillStyle='#bfe3ff'; c.strokeStyle=ENCRE; c.lineWidth=Math.max(3,r*.2); c.beginPath(); c.moveTo(x,y-r*1.5); c.quadraticCurveTo(x+r,y,x,y+r*.7); c.quadraticCurveTo(x-r,y,x,y-r*1.5); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(x-r*.25,y,r*.15,r*.3,0,0,6.283); c.fill(); }

/* ---- Ti Margo : ses gestes (recopiés de films/5e-commun.js) ---- */
function gestesM(P,T){ return {
  ouvre(){ P.gesteD='ouverte'; P.md.set(.86,2.02+Math.sin(T*3)*.06,.5); P.cd.set(.72,1.58,.2); P.tetY=.08+Math.sin(T*1.7)*.07; },
  montre(){ P.gesteD='index'; P.md.set(1.02,2.72+Math.sin(T*3)*.04,.42); P.cd.set(.86,1.95,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; },
  reflechit(){ P.md.set(.44,2.3,.72); P.cd.set(.78,1.78,.34); P.gesteD='ouverte'; P.tetZ=.15; P.tetX=-.1; P.regX=-.28; P.regY=.35; P.qSway=Math.sin(T*3)*.3; },
  malin(){ P.gesteD='index'; P.md.set(.7,2.55+Math.sin(T*5)*.05,.62); P.cd.set(.8,1.9,.2); P.tetZ=-.12; P.paupiere=-.9; P.regX=-.15; },
  fier(){ P.gesteD='pouce'; P.md.set(.9,2.5+Math.sin(T*4)*.05,.45); P.cd.set(.74,1.8,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; }
}; }
/* L'écran de fin des shorts depuis le 26/11 : « Entraîne-toi sur eleveai.fr ou sur YouTube @eleveai974 » */
function finShortM(){ const css=document.createElement('style'); css.textContent='#f3,#f6{display:none!important;} #fin #f5{font-size:64px;}';
  document.head.append(css); document.getElementById('f4').innerHTML='<span>ou sur YouTube</span>'; }
