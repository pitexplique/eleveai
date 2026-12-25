/* ============================================================
   Série Ti Margo, mesures CE1 — PAYSAGE 03 : « Estimer une masse » (micro ce1_masse_estimer), 25/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce1-masse-estimer-paysage.json, Julie −6), 13 clés.
   Chloé, la bibliothécaire (gilet violet, chignon, lunettes). Repères : le trombone (environ 1 g), la brique de lait (environ 1 kg).
   Animal : un poisson rouge dans son bocal, sur la table de lecture.
   Q1 : la brique de lait → B (1 kg). Q2 : une trousse de 3 kg ? → A (non, trop lourd). Défi : le cartable, environ 3 kg.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture blanche.
   Outils communs recopiés du film 01 (suffixe Mx03) : filmMx03, ligneMx03, bandeauMx03, pauseDefiMx03, balancePosteMx03.
   ============================================================ */

const FONCE_MX03='#212529', ROSE_MX03='#c2255c', BLEU_MX03='#1c7ed6', VERT_MX03='#2b8a3e', ORANGE_MX03='#e67700';
const borneMx03=u=>Math.max(0,Math.min(1,u)), lisseMx03=u=>{ u=borneMx03(u); return u*u*(3-2*u); };

/* La balance de la poste : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balancePosteMx03(c,x,yBas,s=1,{txt='',lueur=0,taille=1}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  if(lueur>0) haloMx03(c,x,yBas-h/2,w*.62,h*.95,.5*lueur,yBas+10);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s*taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx03(c,parts,x,y,taille,T,coul=FONCE_MX03){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx03(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx03(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx03((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx03(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx03(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx03(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx03(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* Le film : garde → situation → méthode → Q1 → méthode → Q2 → défi (pause visible, aucun résultat) → correction → appris → fin */
function filmMx03(outils,cfg){
  const {DUR}=cfg, cles=Object.keys(DUR);
  const kQ=cles.filter(k=>/-question$/.test(k)), kR=cles.filter(k=>/b-reponse$/.test(k));
  const kG=cles[0], kD=cles.find(k=>/-defi$/.test(k)), kC=cles.find(k=>/b-correction$/.test(k)), kA=cles.find(k=>/-finale$/.test(k)), kF=cles[cles.length-1];
  const PAUSE=5, apres={};
  cles.forEach(k=>apres[k]=1); apres[kG]=.6; kQ.forEach(k=>apres[k]=8.4); kR.forEach(k=>apres[k]=1.4); apres[kD]=PAUSE+.4; apres[kC]=1.4; apres[kA]=1.4;
  const clips=enchainer(.4,cles,DUR,apres), A=Object.fromEntries(clips), fin=x=>A[x]+DUR[x];
  const CL=(window.CUES||{})[VIDEO]||{};
  const K=(clip,i)=>{ const l=CL[clip]; if(!l||!l[i]) throw new Error(`${clip} : pas de mot n° ${i}`); return A[clip]+l[i][0]; };
  /* une phrase de la carte : chaque mot paraît à l'instant du jeton donné (un seul indice = toute la phrase d'un coup) */
  const ph=(clip,idx,txt)=>{ const w=txt.split(' '), ii=Array.isArray(idx)?idx:[idx], tm=w.map((_,k)=>K(clip,ii[Math.min(k,ii.length-1)])); return [tm[0],tm[tm.length-1],txt,tm]; };
  const S={A,K,fin,ph,cles,garde:A[kG],q1:A[kQ[0]],r1:A[kR[0]],q2:A[kQ[1]],r2:A[kR[1]],de:A[kD],pz:fin(kD)+.2,co:A[kC],ap:A[kA],f:A[kF]};
  const FIN=+(S.f+DUR[kF]+1.5).toFixed(2), finTitre=fin(kG)+.3; S.finTitre=finTitre;

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx03():null;
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #carte .q{font-size:46px!important;line-height:1.12;} #carte .choix{font-size:54px!important;min-height:84px;} '+
    '#carte .choix.bon{transform:scale(var(--zbonMx,1))!important;}';
  document.head.append(css);

  const L=['A','B','C'];
  const questions=cfg.questions.map((Q,i)=>{ const qc=kQ[i], rc=kR[i], q0=A[qc], r0=A[rc], iM=Q.iMets;
    const choix=Q.choix.map(([s,iL,iT])=>[s,K(qc,iL)-q0,K(qc,iT)-q0]);
    const tB=K(rc,1);
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:Q.bonne,tBon:tB-r0,phrase:Q.phrase(S),
      pause:[ph(qc,[iM,iM+1,iM+2,iM+3],'Mets pause, et choisis\u00a0!')],choix,
      tete:[[r0+.1,'Réponse '],[tB,L[Q.bonne]+'\u00a0!']],reponse:Q.reponse(S),suite:[] }; });
  const groupes=[groupe(S.ap+.05,S.f,6,52,phraseE('Ce que tu as appris',[S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05]))];

  miniPaysageE(outils,cfg.tMini(S),cfg.mini);
  const cuts=[finTitre,...cles.slice(1).map(k=>A[k])];
  return { clips,FIN,titre:cfg.titre,ceinture:cfg.ceinture,finTitre,groupes,finClip:kF,cuts,question:questions[0],questions,
    jouer(P,T,cam){
      const g=gestes(P,T); tab.effacer(); cfg.dessiner(tab.c,T,S); tab.maj();
      { const Qb=questions.find(x=>T>=A[x.rc]&&T<x.finR); let zb=1; if(Qb){ const tr=T-A[Qb.rc]; if(tr>=Qb.tBon) zb=1+.05*Math.sin(Math.min(1,(tr-Qb.tBon)/.8)*Math.PI); }
        document.documentElement.style.setProperty('--zbonMx',zb); }
      const dansF=T>=S.f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      /* 25/12, A2 : le pot reste caché derrière le tableau ; la queue de Ti Margo à distance du cadre ; à la fin, sa main n'est plus coupée par le bord */
      if(CLS&&CLS.pot) CLS.pot.visible=!tab.g.visible;
      if(!gros&&!dansF) scene.x-=.3; if(dansF) scene.x+=.28;
      if(toile){ const on=gros&&!window.MINI&&T>=cfg.garde.t0(S); toile.style.display=on?'block':'none';
        if(on){ const g2=toile.getContext('2d'); gardeFondMx03(g2); cfg.garde.dessiner(g2,T,S); } }
      const dansQ=(T>=S.q1&&T<S.r1)||(T>=S.q2&&T<S.r2), dansR=(T>=S.r1&&T<S.r1+2.5)||(T>=S.r2&&T<S.r2+2.5);
      if(T<S.garde+1.4) g.salut(T-S.garde,1.4);
      else if(gros) g.ouvre();
      else if(dansQ) g.reflechit();
      else if(dansR) g.pouce();
      else if(T<S.de) g.montre();
      else if(T<S.pz) g.montre();
      else if(T<S.co) g.reflechit();
      else if(T<S.ap) g.fier();
      else if(T<S.f) g.montre();
      else { T-S.f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
}

/* La bibliothèque : un mur beige, deux étagères pleines de livres (en haut), la table de lecture */
function bibliothequeMx03(c,T,{deco=true,table=true,lueurLivres=0}={}){ c.fillStyle='#fff4e6'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ffe8cc'; for(let x=-170;x<1230;x+=120) c.fillRect(x,-40,60,800);
  if(table){ c.fillStyle='#8a5a2b'; c.fillRect(-170,600,1396,12); } c.fillStyle='#c9a26b'; c.fillRect(-170,690,1396,70);
  if(deco){ const C=['#e03131','#1971c2','#2f9e44','#f08c00','#7048e8','#0c8599','#c2255c','#5c940d'];
    if(lueurLivres>0){ c.fillStyle=`rgba(255,212,59,${.4*lueurLivres})`; c.beginPath(); c.roundRect(385,140,790,230,20); c.fill(); }
    c.fillStyle='#8a5a2b'; c.fillRect(400,150,760,8);
    for(const yP of [245,345]){ let x=410, k=yP;
      while(x<1140){ const w=22+(k*7)%18, h=62+(k*13)%26; c.fillStyle=C[k%C.length]; c.fillRect(x,yP-h,w,h);
        c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(x+4,yP-h+10,w-8,4); x+=w+3; k+=5; }
      c.fillStyle='#8a5a2b'; c.fillRect(400,yP,760,12); }
    c.fillStyle='#6b4a2b'; c.fillRect(400,150,10,207); c.fillRect(1150,150,10,207); }
  if(table){ c.fillStyle='#a0703c'; c.fillRect(330,555,830,145); c.fillStyle='#8a5a2b'; c.fillRect(330,555,830,12);
    c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(318,538,854,20,6); c.fill(); c.stroke(); } }

/* Un bocal rond et son poisson rouge qui nage doucement ; (x, yBas) = le milieu du bas */
function poissonMx03(c,x,yBas,r,T){ const y=yBas-r*.95;
  c.fillStyle='rgba(165,216,255,.45)'; c.strokeStyle='#74c0fc'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(116,192,252,.35)'; c.beginPath(); c.arc(x,y,r-4,.15*Math.PI,.85*Math.PI); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x-r*.4,y+r*.62,8,22,-.2,0,7); c.fill(); c.beginPath(); c.ellipse(x-r*.25,y+r*.66,6,16,.3,0,7); c.fill();
  const px=x+r*.32*Math.sin(T*.6), dir=Math.cos(T*.6)>=0?1:-1, py=y-r*.05+4*Math.sin(T*1.3);
  c.save(); c.translate(px,py); c.scale(dir,1);
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-r*.22,0); c.lineTo(-r*.38,-r*.14); c.lineTo(-r*.38,r*.14); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(0,0,r*.24,r*.14,0,0,7); c.fill();
  c.fillStyle='#ffffff'; c.beginPath(); c.arc(r*.12,-r*.03,4,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(r*.13,-r*.03,2,0,7); c.fill(); c.restore();
  c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x+r*.45,y-r*.45,8,14,.6,0,7); c.fill(); }

/* Chloé, la bibliothécaire : gilet violet, chignon, lunettes rondes ; (x, yBas) = les pieds ; flip = tournée vers la gauche */
function bibliothecaireMx03(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#e0ac69', GILET='#7048e8';
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-40,-135); c.lineTo(40,-135); c.lineTo(46,-36); c.lineTo(-46,-36); c.closePath(); c.fill();
  c.fillStyle=PEAU; c.fillRect(-24,-36,14,20); c.fillRect(10,-36,14,20);
  c.fillStyle='#862e9c'; c.beginPath(); c.roundRect(-34,-18,30,18,6); c.roundRect(4,-18,30,18,6); c.fill();
  const hd=[104,-196+6*Math.sin(T*2)];
  c.strokeStyle=GILET; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-52,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(-40,-252,80,128,14); c.fill();
  c.fillStyle=GILET; c.strokeStyle='#5f3dc4'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,34,140,12); c.roundRect(10,-252,34,140,12); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; for(const dy of [-226,-196,-166]){ c.beginPath(); c.arc(-14,dy,4,0,7); c.fill(); }
  /* la tête : cheveux châtains, chignon en haut, lunettes rondes */
  c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(0,-332,20,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(0,-292,37,Math.PI*1.0,Math.PI*2.0); c.fill(); c.beginPath(); c.ellipse(-31,-280,8,18,0,0,7); c.ellipse(31,-280,8,18,0,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=3; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-284,10,0,7); c.stroke(); }
  c.beginPath(); c.moveTo(-3,-285); c.lineTo(3,-285); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*13,-284,3.5,4.5,0,0,7); c.fill(); }
  c.strokeStyle='#a61e4d'; c.lineWidth=3; c.beginPath(); c.arc(0,-268,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-52,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* Un trombone gris : (x, y) = le centre ; s = l'échelle (1 = 96 px de long) ; couche = posé à plat (25/12, A2 : plus jamais debout), le centre à 19·s au-dessus de son appui */
function tromboneMx03(c,x,y,s=1,{lueur=0,couche=false}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ if(couche) haloMx03(c,0,0,64,40,.55*lueur,30); else haloMx03(c,0,0,40,62,.55*lueur,58); }
  if(couche) c.rotate(-Math.PI/2);
  c.strokeStyle='#868e96'; c.lineWidth=5; c.lineCap='round'; c.beginPath();
  c.moveTo(8,30); c.lineTo(8,-26); c.arc(0,-26,8,0,Math.PI,true); c.lineTo(-8,34); c.arc(4,34,12,Math.PI,0,true); c.lineTo(16,-34); c.arc(0,-34,16,0,Math.PI,true); c.lineTo(-16,20); c.stroke(); c.lineCap='butt'; c.restore(); }

/* Une brique de lait : le toit, la bande bleue « LAIT » ; (x, yBas) = le milieu du bas ; s = l'échelle (1 ≈ 210 px de haut) */
function briqueMx03(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const w=110, h=170, t=42;
  if(lueur>0) haloMx03(c,0,-(h+t)/2,w*.85,(h+t)*.62,.55*lueur,10);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(0,-h-t); c.lineTo(w/2,-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#dee2e6'; c.fillRect(-8,-h-t-10,16,12);
  c.fillStyle='#1c7ed6'; c.fillRect(-w/2+2,-h*.62,w-4,h*.3);
  c.fillStyle='#ffffff'; c.font='900 30px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('LAIT',0,-h*.47);
  c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(0,-h*.2,20,12,0,0,7); c.fill(); c.restore(); }

/* Un livre debout (dos vers nous) : (x, yBas) = le milieu du bas ; w × h ; coul */
function livreMx03(c,x,yBas,w,h,coul,{lueur=0}={}){
  if(lueur>0) haloMx03(c,x,yBas-h/2,w*.85,h*.66,.55*lueur,yBas+10);
  c.fillStyle='#f8f9fa'; c.fillRect(x-w/2+6,yBas-h+4,w-6,h-6);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w*.92,h,6); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.fillRect(x-w/2+8,yBas-h*.78,w*.92-16,6); c.fillRect(x-w/2+8,yBas-h*.24,w*.92-16,6); }

/* Une trousse à fermeture éclair, des crayons qui dépassent ; (x, yBas) = le milieu du bas */
function trousseMx03(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx03(c,x,yBas-h*.55,w*.66,h*.9,.55*lueur,yBas+10);
  [['#e03131',-.28],['#2f9e44',-.1],['#1971c2',.12]].forEach(([co,dx],k)=>{ const xx=x+dx*w; c.fillStyle=co; c.fillRect(xx-8,yBas-h-36-k*6,16,50);
    c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(xx-8,yBas-h-36-k*6); c.lineTo(xx,yBas-h-52-k*6); c.lineTo(xx+8,yBas-h-36-k*6); c.closePath(); c.fill(); });
  c.fillStyle='#f06595'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,h*.45); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=4; c.setLineDash([6,5]); c.beginPath(); c.moveTo(x-w*.42,yBas-h+10); c.lineTo(x+w*.42,yBas-h+10); c.stroke(); c.setLineDash([]);
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x+w*.3,yBas-h+4,14,24,4); c.fill(); }

/* Un cartable d'écolier bleu, à rabat ; (x, yBas) = le milieu du bas ; s = l'échelle (1 ≈ 230 × 180 px) */
function cartableMx03(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const w=230, h=180;
  if(lueur>0) haloMx03(c,0,-h*.55,w*.72,h*.8,.55*lueur,10);
  c.strokeStyle='#5c3d1e'; c.lineWidth=10; c.beginPath(); c.arc(0,-h,42,Math.PI,0); c.stroke();
  c.fillStyle='#1971c2'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,18); c.fill(); c.stroke();
  c.fillStyle='#339af0'; c.beginPath(); c.roundRect(-w/2,-h,w,h*.55,[18,18,30,30]); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-14,-h*.5,28,26,6); c.fill(); c.restore(); }

/* Un piano droit noir ; (x, yBas) = le milieu du bas ; s = l'échelle (1 ≈ 260 × 230 px) */
function pianoMx03(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-130,-230,260,150,8); c.fill(); c.fillRect(-118,-80,22,80); c.fillRect(96,-80,22,80);
  c.fillStyle='#343a40'; c.fillRect(-140,-96,280,22);
  c.fillStyle='#f8f9fa'; c.fillRect(-126,-116,252,22); c.fillStyle='#212529'; for(let k=0;k<17;k++){ if(k%7===2||k%7===6) continue; c.fillRect(-120+k*15,-116,8,13); }
  c.strokeStyle='#868e96'; c.lineWidth=1.5; for(let k=1;k<18;k++){ c.beginPath(); c.moveTo(-126+k*14,-116); c.lineTo(-126+k*14,-94); c.stroke(); }
  c.fillStyle='#fab005'; c.fillRect(-40,-200,80,8); c.restore(); }

FILMS['masse-estimer']=function(outils){
  const NB='\u00a0';
  const DUR={'00-garde':7.775,'01-situation':10.54,'02-reperes':8.4,'03-livres':8.24,'04-question':13.825,'04b-reponse':5.705,'05-piege':9.48,
    '06-question':17.48,'06b-reponse':7.19,'07-defi':10.755,'07b-correction':13.18,'08-finale':10.895,'09-abonne':6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`;
  const env=s=>'environ '+s;

  return filmMx03(outils,{ DUR, titre:'Estimer une masse', ceinture:0,
    mini:'Une trousse<br>de 3&nbsp;kg&nbsp;?', tMini:S=>S.A['02-reperes']+7,
    /* la garde : « Une trousse peut-elle peser 3 kilogrammes ? » */
    garde:{ t0:S=>S.K('00-garde',8)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      trousseMx03(g,175,290,240,95);
      if(T>=k(11)) etiquetteME(g,kg(3)+'\u00a0?',415,150,58,{z:zoom(T,k(11),.45),coul:BLEU_MX03}); } },
    questions:[
      { bonne:1, iMets:18, choix:[[gr(1),9,10],[kg(1),12,13],[kg(10),15,16]],
        phrase:S=>[S.ph('04-question',[1,2,3,4,5,6,7,8],'Environ combien pèse une brique de lait pleine\u00a0?')],
        reponse:S=>[S.ph('04b-reponse',[2,3,4,5,6,7],'Une brique de lait de 1\u00a0L'),S.ph('04b-reponse',[9,10,11],`pèse environ 1${NB}kg.`)] },
      { bonne:0, iMets:25, choix:[["non, c'est trop lourd",11,12],["oui, c'est normal",16,17],["non, c'est trop léger",20,21]],
        phrase:S=>[S.ph('06-question',[1,2,3,4,5,6,7],`Un élève écrit\u00a0: «\u00a0ma trousse pèse 3${NB}kg\u00a0».`),S.ph('06-question',[9,10],'Est-ce possible\u00a0?')],
        reponse:S=>[S.ph('06b-reponse',[2,4,5,6,7,8],`3${NB}kg, c'est trois briques de lait.`),S.ph('06b-reponse',[9,10,11,12,13],`Une trousse pèse environ ${gr(300)}.`)] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : on compare à un repère ; 1 g, un trombone ; 1 kg, une brique de lait */
        const k=i=>K('08-finale',i); bibliothequeMx03(c,T,{deco:false,table:false});
        ligneMx03(c,[['pour estimer,',k(6),ROSE_MX03],[' on compare',k(8)],[' à un repère',k(11),ORANGE_MX03]],528,200,58,T);
        if(T>=k(15)){ etagereMx03(c,30,210,400); tromboneMx03(c,120,400-19*1.2,1.2,{couche:true}); }
        ligneMx03(c,[[gr(1),k(12),VERT_MX03],['\u00a0: un trombone',k(15)]],600,370,64,T);
        if(T>=k(19)) briqueMx03(c,120,690,.85);
        ligneMx03(c,[[kg(1),k(16),BLEU_MX03],['\u00a0: une brique de lait',k(19)]],600,540,64,T);
        return; }

      if(T>=S.co){ /* correction : 3 g = trois trombones, trop léger ; 300 kg = un piano, trop lourd ; le cartable, environ 3 kg */
        bibliothequeMx03(c,T,{deco:false,table:false}); bandeauMx03(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('07b-correction',i);
        if(T>=k(1)) etiquetteME(c,gr(3),170,200,58,{z:zoom(T,k(1),.45),coul:VERT_MX03});
        [60,170,280].forEach((x,i)=>{ if(T>=k(4)+.15*i) tromboneMx03(c,x,690-19,1,{lueur:T<k(6)?1:0,couche:true}); });
        if(T>=k(6)) etiquetteME(c,'trop léger',170,300,46,{z:zoom(T,k(6),.45),coul:'#e03131'});
        if(T>=k(8)) etiquetteME(c,kg(300),500,200,58,{z:zoom(T,k(8),.45),coul:BLEU_MX03});
        if(T>=k(13)-.2) pianoMx03(c,500,690,1);
        if(T>=k(14)) etiquetteME(c,'trop lourd',500,300,46,{z:zoom(T,k(14),.45),coul:'#e03131'});
        if(T>=k(17)-.2) cartableMx03(c,880,690,1.05,{lueur:T>=k(17)&&T<k(20)?1:0});
        if(T>=k(20)){ etiquetteME(c,env(kg(3)),880,200,52,{z:zoom(T,k(20),.45),coul:VERT_MX03,lueur:1}); etiquetteME(c,'✓',880,300,52,{z:zoom(T,k(20)+.3,.45),coul:VERT_MX03}); }
        return; }

      if(T>=S.de){ /* le défi : le cartable de Chloé pèse-t-il 3 g, 3 kg ou 300 kg ? */
        bibliothequeMx03(c,T,{deco:false,table:false}); bandeauMx03(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('07-defi',i);
        if(T>=k(5)-.2) cartableMx03(c,300,690,1.4,{lueur:T>=k(5)&&T<k(9)?1:0});
        if(T>=k(9)) etiquetteME(c,gr(3)+'\u00a0?',660,320,60,{z:zoom(T,k(9),.45),coul:VERT_MX03});
        if(T>=k(11)) etiquetteME(c,kg(3)+'\u00a0?',660,430,60,{z:zoom(T,k(11),.45),coul:BLEU_MX03});
        if(T>=k(14)) etiquetteME(c,kg(300)+'\u00a0?',660,540,60,{z:zoom(T,k(14),.45),coul:ROSE_MX03});
        pauseDefiMx03(c,T,S.pz,S.co-.2,170);
        bibliothecaireMx03(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : « ma trousse pèse 3 kg » ; la réponse : trois briques, une trousse pèse environ 300 g */
        bibliothequeMx03(c,T,{deco:false,table:false}); const enR=T>=S.r2, q=i=>K('06-question',i), r=i=>K('06b-reponse',i);
        bibliothecaireMx03(c,10,700,1.1,{T});
        if(T>=q(3)-.2) cahierMx03(c,305,165,300,170);
        ligneMx03(c,[['ma trousse',q(5)]],305,130,40,T,'#1864ab');
        ligneMx03(c,[['pèse ',q(6)],[kg(3),q(7)]],305,195,40,T,'#1864ab');
        if(!enR&&T>=q(5)-.2) trousseMx03(c,310,695,230,70,{lueur:T>=q(5)&&T<q(7)?1:0});
        if(!enR){ if(T>=q(9)) rondNombreE(c,'?',305,380,54,{z:zoom(T,q(9),.5),coul:ORANGE_MX03}); }
        else { petiteTableMx03(c,305,480); trousseMx03(c,305,480,200,62);
          [245,305,365].forEach((x,i)=>{ if(T>=r(5)+.15*i) briqueMx03(c,x,690,.5); });
          if(T>=r(13)) etiquetteME(c,env(gr(300)),305,325,40,{z:zoom(T,r(13),.45),coul:VERT_MX03}); }
        return; }

      if(T>=A['05-piege']){ /* le piège : 3 kg, c'est trois briques de lait ; une trousse, environ 300 g */
        bibliothequeMx03(c,T,{deco:false,table:false}); bandeauMx03(c,T,A['05-piege'],'Attention aux nombres impossibles\u00a0!',{fond:'#5c1a1a',coul:'#ffa94d'});
        const k=i=>K('05-piege',i);
        if(T>=k(4)) etiquetteME(c,kg(3),290,220,64,{z:zoom(T,k(4),.45),coul:BLEU_MX03});
        [150,290,430].forEach((x,i)=>{ if(T>=k(7)+.2*i) briqueMx03(c,x,690,.8,{lueur:T<k(11)?1:0}); });
        if(T>=k(8)) ecrire(c,'trois briques de lait',290,460,44*zoom(T,k(8),.4),FONCE_MX03);
        if(T>=k(12)-.2) trousseMx03(c,850,690,270,115,{lueur:T>=k(12)&&T<k(15)?1:0});
        if(T>=k(15)) etiquetteME(c,env(gr(300)),850,440,54,{z:zoom(T,k(15),.45),coul:VERT_MX03});
        return; }

      if(T>=S.r1){ /* réponse 1 : une brique de lait de 1 L pèse environ 1 kg */
        bibliothequeMx03(c,T,{deco:false,table:false}); const r=i=>K('04b-reponse',i);
        bibliothecaireMx03(c,10,700,1.1,{T});
        briqueMx03(c,320,690,1.1,{lueur:T>=r(3)&&T<r(7)?1:0});
        if(T>=r(7)) etiquetteME(c,'1\u00a0L',320,385,50,{z:zoom(T,r(7),.45),coul:'#1864ab'});
        if(T>=r(10)) ecrire(c,'environ',300,180,50*zoom(T,r(10),.4),FONCE_MX03);
        if(T>=r(11)) ecrire(c,kg(1),300,265,84*zoom(T,r(11),.4),BLEU_MX03);
        return; }

      if(T>=S.q1){ /* question 1 : environ combien pèse une brique de lait pleine ? */
        bibliothequeMx03(c,T,{deco:false,table:false}); const q=i=>K('04-question',i);
        bibliothecaireMx03(c,10,700,1.1,{T});
        if(T>=q(5)-.2) briqueMx03(c,320,690,1.1,{lueur:T>=q(5)&&T<q(9)?1:0});
        if(T>=q(2)) rondNombreE(c,'?',300,250,58,{z:zoom(T,q(2),.5),coul:ORANGE_MX03});
        return; }

      if(T>=A['03-livres']){ /* le gros dictionnaire pèse environ 1 kg, comme la brique ; un petit livre, environ 200 g */
        bibliothequeMx03(c,T,{deco:false,table:false}); const k=i=>K('03-livres',i);
        bibliothecaireMx03(c,10,700,1.1,{T});
        if(T>=k(2)-.2) livreMx03(c,320,690,140,230,'#c92a2a',{lueur:T>=k(2)&&T<k(5)?1:0});
        if(T>=k(5)) etiquetteME(c,env(kg(1)),400,390,46,{z:zoom(T,k(5),.45),coul:BLEU_MX03});
        if(T>=k(7)) ecrire(c,'comme',430,300,44*zoom(T,k(7),.4),'#495057');
        if(T>=k(9)-.2) briqueMx03(c,520,690,.95,{lueur:T>=k(9)&&T<k(10)+.5?1:0});
        if(T>=k(12)-.2) livreMx03(c,880,690,85,130,'#1971c2',{lueur:T>=k(12)&&T<k(15)?1:0});
        if(T>=k(15)) etiquetteME(c,env(gr(200)),880,500,46,{z:zoom(T,k(15),.45),coul:VERT_MX03});
        return; }

      if(T>=A['02-reperes']){ /* deux repères : un trombone, environ 1 g ; une brique de lait pleine, environ 1 kg */
        bibliothequeMx03(c,T,{deco:false,table:false}); const k=i=>K('02-reperes',i);
        bibliothecaireMx03(c,10,700,1.1,{T});
        if(T>=k(1)) ecrire(c,'deux repères',600,60,62*zoom(T,k(1),.4),ROSE_MX03);
        if(T>=k(3)-.2) tromboneMx03(c,360,690-19*1.7,1.7,{lueur:T>=k(3)&&T<k(6)?1:0,couche:true});
        if(T>=k(6)) etiquetteME(c,env(gr(1)),360,440,52,{z:zoom(T,k(6),.45),coul:VERT_MX03});
        if(T>=k(9)-.2) briqueMx03(c,820,690,1.15,{lueur:T>=k(9)&&T<k(15)?1:0});
        if(T>=k(15)) etiquetteME(c,env(kg(1)),820,375,52,{z:zoom(T,k(15),.45),coul:BLEU_MX03});
        return; }

      /* la bibliothèque de Chloé : les étagères, la table, un gros et un petit livre, le poisson rouge */
      const k=i=>K('01-situation',i);
      bibliothequeMx03(c,T,{lueurLivres:T>=k(8)&&T<k(10)?1:0});
      ligneMx03(c,[['Chloé',k(1),ROSE_MX03],['\u00a0: bibliothécaire',k(4),'#5f3dc4']],700,70,58,T);
      livreMx03(c,520,538,120,160,'#c92a2a',{lueur:T>=k(10)&&T<k(13)?1:0});
      livreMx03(c,690,538,70,100,'#1971c2',{lueur:T>=k(13)&&T<k(14)+.8?1:0});
      poissonMx03(c,980,538,72,T);
      bibliothecaireMx03(c,130,700,1.6,{T});
    } });
};

/* Le cahier de l'élève : une page lignée, (x, y) = le centre */
function cahierMx03(c,x,y,w,h){ c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke();
  c.strokeStyle='rgba(116,192,252,.6)'; c.lineWidth=2; for(let yy=y-h/2+34;yy<y+h/2;yy+=34){ c.beginPath(); c.moveTo(x-w/2+8,yy); c.lineTo(x+w/2-8,yy); c.stroke(); }
  c.strokeStyle='rgba(250,82,82,.6)'; c.beginPath(); c.moveTo(x-w/2+30,y-h/2+4); c.lineTo(x-w/2+30,y+h/2-4); c.stroke(); }

/* Une petite table (le dessus en y, de x−145 à x+145), ses deux pieds jusqu'au sol */
function petiteTableMx03(c,x,y){ c.fillStyle='#8a5a2b'; c.fillRect(x-130,y+10,12,690-y-10); c.fillRect(x+118,y+10,12,690-y-10);
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x-145,y,290,14,5); c.fill(); c.stroke(); }
