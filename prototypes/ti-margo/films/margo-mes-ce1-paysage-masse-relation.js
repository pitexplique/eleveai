/* ============================================================
   Série Ti Margo, mesures CE1 — PAYSAGE 02 : « 1 kilogramme = 1 000 grammes » (micro ce1_masse_relation_kg_g), 25/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce1-masse-relation-paysage.json, Julie −6), 13 clés.
   Liam vend du riz, des lentilles et des graines en vrac (chemise blanche, tablier vert). Balance à deux plateaux (balanceCal) : 1 kg contre 1 000 g.
   Animaux : un moineau sur l'étagère des bocaux, un chien couché devant le comptoir.
   Q1 : « 1 kg = 100 g » ? → A (non, 1 000 g). Q2 : paquets de 500 g pour 1 kg → C (2). Défi : 600 g de riz, il manque 400 g.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture blanche.
   Outils communs recopiés du film 01 (suffixe Mx02) : filmMx02, ligneMx02, bandeauMx02, pauseDefiMx02, balancePosteMx02.
   ============================================================ */

const FONCE_MX02='#212529', ROSE_MX02='#c2255c', BLEU_MX02='#1c7ed6', VERT_MX02='#2b8a3e', ORANGE_MX02='#e67700';
const borneMx02=u=>Math.max(0,Math.min(1,u)), lisseMx02=u=>{ u=borneMx02(u); return u*u*(3-2*u); };

/* La balance de la poste : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balancePosteMx02(c,x,yBas,s=1,{txt='',lueur=0,taille=1}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  if(lueur>0) haloMx02(c,x,yBas-h/2,w*.62,h*.95,.5*lueur,yBas+10);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s*taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx02(c,parts,x,y,taille,T,coul=FONCE_MX02){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx02(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx02(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx02((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx02(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx02(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx02(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx02(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* Le film : garde → situation → méthode → Q1 → méthode → Q2 → défi (pause visible, aucun résultat) → correction → appris → fin */
function filmMx02(outils,cfg){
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

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx02():null;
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
        if(on){ const g2=toile.getContext('2d'); gardeFondMx02(g2); cfg.garde.dessiner(g2,T,S); } }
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

/* L'épicerie en vrac : un mur vert d'eau, l'étagère des bocaux (riz, lentilles, graines), le comptoir en bois */
function epicerieMx02(c,T,{deco=true,comptoir=true,lueurs=[0,0,0]}={}){ c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(12,166,120,.12)'; c.lineWidth=2; for(let y=20;y<700;y+=60){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  if(comptoir){ c.fillStyle='#8a5a2b'; c.fillRect(-170,600,1396,12); } c.fillStyle='#c9a26b'; c.fillRect(-170,690,1396,70);
  if(deco){ /* l'étagère et ses trois bocaux ; les étiquettes sont sur la planche, sous chaque bocal */
    c.fillStyle='#a0703c'; c.fillRect(350,300,810,18); c.fillStyle='#8a5a2b'; c.fillRect(350,316,810,6);
    [[540,'#f8f9fa','#dee2e6','RIZ'],[770,'#e8590c','#c2410c','LENTILLES'],[1000,'#a9e34b','#e9c46a','GRAINES']].forEach(([x,c1,c2,mot],k)=>{
      bocalMx02(c,x,300,150,150,c1,c2,{lueur:lueurs[k]});
      c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.font='800 26px "Segoe UI"'; const w=c.measureText(mot).width+24;
      c.beginPath(); c.roundRect(x-w/2,324,w,36,6); c.fill(); c.stroke(); ecrire(c,mot,x,343,26,'#495057'); });
    moineauMx02(c,395,300,.9,T); }
  if(comptoir){ c.fillStyle='#b08150'; c.fillRect(300,520,900,180); c.strokeStyle='#8a5a2b'; c.lineWidth=4;
    for(let x=300;x<1200;x+=90){ c.beginPath(); c.moveTo(x,525); c.lineTo(x,700); c.stroke(); }
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(290,505,920,20,6); c.fill(); c.stroke(); } }

/* Un bocal en verre plein (couleur c1, grains c2), couvercle en bois ; (x, yBas) = le milieu du bas */
function bocalMx02(c,x,yBas,w,h,c1,c2,{lueur=0}={}){
  if(lueur>0) haloMx02(c,x,yBas-h*.5,w*.68,h*.62,.55*lueur,yBas+10);
  c.fillStyle=c1; c.beginPath(); c.roundRect(x-w/2+6,yBas-h*.78,w-12,h*.78-4,14); c.fill();
  c.fillStyle=c2; for(let k=0;k<26;k++){ const gx=x-w/2+16+((k*37)%(w-32)), gy=yBas-12-((k*23)%Math.round(h*.66)); c.beginPath(); c.ellipse(gx,gy,6,4,k,0,7); c.fill(); }
  c.strokeStyle='rgba(73,80,87,.8)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h*.86,w,h*.86,16); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(x-w/2+12,yBas-h*.74,10,h*.5);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w*.42,yBas-h,w*.84,h*.16,6); c.fill(); }

/* Un moineau brun posé (pattes sur yBas), tourné vers la droite ; la tête bouge un peu */
function moineauMx02(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const dt=2.5*Math.sin(T*2.1);
  c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.moveTo(-4,-10); c.lineTo(-6,0); c.moveTo(6,-10); c.lineTo(6,0); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(-22,-24); c.lineTo(-48,-30); c.lineTo(-24,-14); c.closePath(); c.fill();
  c.fillStyle='#c08552'; c.beginPath(); c.ellipse(0,-24,24,16,0,0,7); c.fill();
  c.fillStyle='#e9d8a6'; c.beginPath(); c.ellipse(6,-18,14,9,0,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(-6,-27,14,9,-.2,0,7); c.fill();
  c.fillStyle='#a0703c'; c.beginPath(); c.arc(20+dt,-40,12,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(24+dt,-43,2.4,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(30+dt,-42); c.lineTo(40+dt,-39); c.lineTo(30+dt,-36); c.closePath(); c.fill(); c.restore(); }

/* Un chien brun couché, la tête sur les pattes, la queue qui remue un peu ; (x, yBas) = le milieu du dessous */
function chienMx02(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const q=.25*Math.sin(T*2.4), r=1+.025*Math.sin(T*1.5);
  c.fillStyle='rgba(0,0,0,.13)'; c.beginPath(); c.ellipse(0,-3,105,10,0,0,7); c.fill();
  c.strokeStyle='#a0703c'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(80,-30); c.quadraticCurveTo(110,-36+20*q,118,-60+30*q); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.ellipse(20,-36*r,72,34*r,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-58,-12,34,11,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-62,-40,32,28,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(-44,-46,12,24,.5,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(-86,-32,15,12,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-98,-36,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.arc(-70,-46,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }

/* Liam, le vendeur en vrac : chemise blanche, tablier vert, barbe rousse courte ; (x, yBas) = les pieds ; flip = tourné vers la gauche */
function vendeurMx02(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#f1c27d', CHEM='#f8f9fa';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[104,-196+6*Math.sin(T*2)];
  c.strokeStyle=CHEM; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-52,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-52,-136); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke();
  c.fillStyle=CHEM; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.roundRect(-38,-214,76,174,10); c.fill(); c.stroke();
  c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-214); c.lineTo(-18,-250); c.moveTo(30,-214); c.lineTo(18,-250); c.stroke();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-22,-150,44,30,6); c.fill();
  /* la tête : cheveux roux courts, barbe courte */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#c2410c'; c.beginPath(); c.arc(0,-292,37,Math.PI*1.0,Math.PI*2.0); c.fill();
  c.beginPath(); c.moveTo(-34,-280); c.quadraticCurveTo(-30,-246,0,-246); c.quadraticCurveTo(30,-246,34,-280); c.quadraticCurveTo(22,-262,0,-262); c.quadraticCurveTo(-22,-262,-34,-280); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-52,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* Une masse marquée en fonte (« 1 kg » gravé) : (x, yBas) = le milieu du bas ; s = l'échelle (1 ≈ 110 px de haut) */
function poidsMx02(c,x,yBas,s=1,txt='1\u00a0kg'){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-58,0); c.lineTo(-46,-82); c.lineTo(46,-82); c.lineTo(58,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-18,-110,36,30,8); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.font='900 30px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,0,-40); c.restore(); }

/* Un sac en papier kraft plié en haut, rempli ; (x, yBas) = le milieu du bas ; grain = la couleur qui dépasse */
function sacVracMx02(c,x,yBas,w,h,{lueur=0,grain='#e8590c'}={}){
  if(lueur>0) haloMx02(c,x,yBas-h*.5,w*.75,h*.66,.55*lueur,yBas+10);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3.5; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w*.44,yBas-h*.86); c.lineTo(x+w*.44,yBas-h*.86); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c08552'; c.beginPath(); c.moveTo(x-w*.44,yBas-h*.86); for(let k=0;k<=6;k++) c.lineTo(x-w*.44+k*w*.88/6,yBas-h*(k%2?1:.92)); c.lineTo(x+w*.44,yBas-h*.86); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=grain; for(let k=0;k<5;k++){ c.beginPath(); c.arc(x-w*.25+k*w*.125,yBas-h*.88,Math.max(3,w*.035),0,7); c.fill(); } }

/* Le cahier de l'élève : une page lignée, (x, y) = le centre */
function cahierMx02(c,x,y,w,h){ c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke();
  c.strokeStyle='rgba(116,192,252,.6)'; c.lineWidth=2; for(let yy=y-h/2+34;yy<y+h/2;yy+=34){ c.beginPath(); c.moveTo(x-w/2+8,yy); c.lineTo(x+w/2-8,yy); c.stroke(); }
  c.strokeStyle='rgba(250,82,82,.6)'; c.beginPath(); c.moveTo(x-w/2+38,y-h/2+4); c.lineTo(x-w/2+38,y+h/2-4); c.stroke(); }

FILMS['masse-relation']=function(outils){
  const NB='\u00a0';
  const DUR={'00-garde':9.85,'01-situation':9.39,'02-equilibre':10.515,'03-deux-sacs':11.24,'04-question':16.31,'04b-reponse':5.05,'05-quatre-sacs':11.23,
    '06-question':11.51,'06b-reponse':6.955,'07-defi':11.7,'07b-correction':10.71,'08-finale':8.95,'09-abonne':6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`, G1000=`1${NB}000${NB}g`;
  const sautP=(T,t,d=.6)=>lisseMx02((T-t)/d);

  return filmMx02(outils,{ DUR, titre:'1 kilogramme = 1\u00a0000 grammes', ceinture:0,
    mini:'1&nbsp;kg, c\'est<br>combien de<br>grammes&nbsp;?', tMini:S=>S.A['02-equilibre']+8,
    /* la garde : « 1 kilogramme, c'est combien de grammes ? Deux sacs de 500 grammes, est-ce 1 kilogramme ? » */
    garde:{ t0:S=>S.K('00-garde',4)-.1, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      ligneMx02(g,[[kg(1),k(4),BLEU_MX02],[' = ',k(6)],['?\u00a0g',k(9),ORANGE_MX02]],280,60,56,T);
      if(T>=k(10)-.2){ sacVracMx02(g,105,290,115,115); sacVracMx02(g,240,290,115,115); }
      if(T>=k(13)) for(const x of [105,240]) etiquetteME(g,gr(500),x,135,32,{z:zoom(T,k(13),.45),coul:VERT_MX02});
      if(T>=k(17)) etiquetteME(g,'= '+kg(1)+'\u00a0?',420,220,40,{z:zoom(T,k(17),.45),coul:BLEU_MX02}); } },
    questions:[
      { bonne:0, iMets:23, choix:[[`non, c'est ${G1000}`,11,12],['oui',16,17],[`non, c'est ${gr(10)}`,18,19]],
        phrase:S=>[S.ph('04-question',[1,2,3,4,6,7],`Un élève écrit\u00a0: 1${NB}kg${NB}=${NB}${gr(100)}.`),S.ph('04-question',[9,10],'A-t-il raison\u00a0?')],
        reponse:S=>[S.ph('04b-reponse',[2,4,5],`1${NB}kg, c'est ${G1000}.`),S.ph('04b-reponse',[7,8],'Pas 100\u00a0!')] },
      { bonne:2, iMets:18, choix:[['10',12,13],['5',14,15],['2',16,17]],
        phrase:S=>[S.ph('06-question',[1,2,3,4,5,8,9,10],`Combien de paquets de ${gr(500)} pour faire 1${NB}kg\u00a0?`)],
        reponse:S=>[S.ph('06b-reponse',[2,2,5,7,9],`500 + 500\u00a0: ${G1000}, 1${NB}kg.`),S.ph('06b-reponse',[11,12,13,14],'Il en faut 2.')] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : 1 kg = 1 000 g ; 2 × 500 g = 1 kg */
        const k=i=>K('08-finale',i); epicerieMx02(c,T,{deco:false,comptoir:false});
        ligneMx02(c,[[kg(1),k(5),BLEU_MX02],[' = ',k(7)],[G1000,k(8),VERT_MX02]],528,215,84,T);
        ligneMx02(c,[['2 × ',k(10)],[gr(500),k(12),VERT_MX02],[' = ',k(15)],[kg(1),k(16),BLEU_MX02]],528,335,72,T);
        if(T>=k(12)){ sacVracMx02(c,300,690,150,170); sacVracMx02(c,500,690,150,170);
          etiquetteME(c,gr(500),300,470,44,{coul:VERT_MX02}); etiquetteME(c,gr(500),500,470,44,{coul:VERT_MX02}); }
        if(T>=k(16)){ ecrire(c,'=',650,610,80*zoom(T,k(16),.4),FONCE_MX02); poidsMx02(c,800,690,1.3); }
        return; }

      if(T>=S.co){ /* correction : 1 kg = 1 000 g ; de 600 à 1 000 il manque 400 ; Liam ajoute 400 g */
        epicerieMx02(c,T,{deco:false,comptoir:false}); bandeauMx02(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('07b-correction',i);
        ligneMx02(c,[[kg(1),k(1),BLEU_MX02],[' = ',k(3)],[G1000,k(4),VERT_MX02]],528,160,70,T);
        /* la frise de 600 à 1 000 : un trait par 100 */
        const X=v=>150+(v-600)*1.5, YF=400;
        if(T>=k(7)-.2){ c.strokeStyle=FONCE_MX02; c.lineWidth=6; c.beginPath(); c.moveTo(X(600)-30,YF); c.lineTo(X(1000)+30,YF); c.stroke();
          for(let v=600;v<=1000;v+=100){ c.lineWidth=v%200?3:5; c.beginPath(); c.moveTo(X(v),YF-14); c.lineTo(X(v),YF+14); c.stroke(); }
          ecrire(c,'600',X(600),YF+48,46,ROSE_MX02); }
        if(T>=k(10)) ecrire(c,'1\u00a0000',X(1000),YF+48,46*zoom(T,k(10),.4),VERT_MX02);
        if(T>=k(12)){ const u=lisseMx02((T-k(12))/.8); c.strokeStyle=ORANGE_MX02; c.lineWidth=6; c.beginPath();
          for(let i=0;i<=40*u;i++){ const v=i/40, xx=X(600)+(X(1000)-X(600))*v, yy=YF-20-80*Math.sin(Math.PI*v); i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); }
        if(T>=k(13)) etiquetteME(c,'+\u00a0400',(X(600)+X(1000))/2,YF-150,52,{z:zoom(T,k(13),.45),coul:ORANGE_MX02});
        const yP=balancePosteMx02(c,400,690,1.1,{txt:T>=k(17)?G1000:gr(600)});
        sacVracMx02(c,345,yP,120,135,{grain:'#f8f9fa'});
        if(T>=k(17)-.2){ const v=sautP(T,k(17)-.2,.5); sacVracMx02(c,460,yP-60*(1-v),80,100,{grain:'#f8f9fa',lueur:T>=k(17)?1:0}); }
        if(T>=k(17)) etiquetteME(c,'+\u00a0'+gr(400),720,590,56,{z:zoom(T,k(17),.45),coul:ORANGE_MX02});
        vendeurMx02(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : 600 g de riz sur la balance ; combien ajouter pour 1 kg ? */
        epicerieMx02(c,T,{deco:false,comptoir:false}); bandeauMx02(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('07-defi',i);
        const yP=balancePosteMx02(c,380,690,1.3,{txt:T>=k(6)?gr(600):'',lueur:T>=k(13)&&T<k(14)?1:0});
        if(T>=k(10)-.3) sacVracMx02(c,380,yP,170,180,{grain:'#f8f9fa'});
        if(T>=k(10)) etiquetteME(c,'riz',380,yP-240,44,{z:zoom(T,k(10),.45)});
        if(T>=k(17)) etiquetteME(c,'+\u00a0?\u00a0g',740,360,64,{z:zoom(T,k(17),.45),coul:ORANGE_MX02});
        if(T>=k(20)) etiquetteME(c,'pour '+kg(1),740,490,58,{z:zoom(T,k(20),.45),coul:BLEU_MX02});
        pauseDefiMx02(c,T,S.pz,S.co-.2,170);
        vendeurMx02(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : un paquet de 500 g ; combien pour 1 kg ? ; la réponse : 500 + 500 */
        epicerieMx02(c,T,{deco:false,comptoir:false}); const enR=T>=S.r2, q=i=>K('06-question',i), r=i=>K('06b-reponse',i);
        vendeurMx02(c,10,700,1.1,{T});
        if(!enR){
          if(T>=q(3)-.2) sacVracMx02(c,300,690,150,170);
          if(T>=q(5)) etiquetteME(c,gr(500),300,465,48,{z:zoom(T,q(5),.45),coul:VERT_MX02});
          if(T>=q(10)) etiquetteME(c,`pour 1${NB}kg\u00a0?`,290,230,54,{z:zoom(T,q(10),.45),coul:BLEU_MX02}); }
        else {
          sacVracMx02(c,245,690,115,150); etiquetteME(c,gr(500),245,490,38,{coul:VERT_MX02});
          if(T>=r(2)){ sacVracMx02(c,405,690,115,150,{lueur:T<r(5)?1:0}); etiquetteME(c,gr(500),405,490,38,{coul:VERT_MX02}); }
          ligneMx02(c,[['500',S.r2+.1],[' + ',r(2)],['500',r(5)]],300,150,58,T);
          ligneMx02(c,[['= '+G1000,r(7),VERT_MX02]],300,235,58,T);
          ligneMx02(c,[['= '+kg(1),r(9),BLEU_MX02]],300,320,58,T);
          if(T>=r(14)) etiquetteME(c,'2 paquets',325,410,44,{z:zoom(T,r(14),.45),coul:ROSE_MX02}); }
        return; }

      if(T>=A['05-quatre-sacs']){ /* 4 sacs de 250 g : 250, 500, 750, 1 000 ; la balance s'équilibre */
        epicerieMx02(c,T,{deco:false,comptoir:false}); const k=i=>K('05-quatre-sacs',i);
        const ti=[k(8),k(11),k(13),k(16)], n=ti.filter(t=>T>=t).length, tot=['',gr(250),gr(500),gr(750),G1000][n];
        let p=1; ti.forEach(t=>{ p-=.25*lisseMx02((T-t)/.6); });
        if(T>=k(4)) etiquetteME(c,'des sacs de '+gr(250),640,60,50,{z:zoom(T,k(4),.45),coul:VERT_MX02});
        balanceCal(c,600,690,1,{penche:p,gauche:(c,x,y)=>poidsMx02(c,x,y,1.1),
          droite:(c,x,y)=>{ ti.forEach((t,i)=>{ if(T>=t-.25){ const v=lisseMx02((T-t+.25)/.35); sacVracMx02(c,x-96+64*i,y-50*(1-v),56,78); } }); }});
        etiquetteME(c,kg(1),310,615,46,{coul:BLEU_MX02});
        if(n) etiquetteME(c,tot,890,615,50,{z:Math.max(...ti.filter(t=>T>=t).map(t=>zoom(T,t,.45))),coul:VERT_MX02});
        if(T>=k(20)) etiquetteME(c,'il en faut 4',600,165,54,{z:zoom(T,k(20),.45),coul:ROSE_MX02});
        vendeurMx02(c,20,700,1.1,{T});
        return; }

      if(T>=S.r1){ /* réponse 1 : 1 kg = 1 000 g ; pas 100 ! */
        epicerieMx02(c,T,{deco:false,comptoir:false}); const r=i=>K('04b-reponse',i);
        vendeurMx02(c,10,700,1.1,{T});
        cahierMx02(c,290,200,330,190); ligneMx02(c,[[`1${NB}kg = `,0],['100',0],['\u00a0g',0]],310,205,48,T,'#1864ab');
        if(T>=r(7)){ const u=lisseMx02((T-r(7))/.4); c.strokeStyle='#e03131'; c.lineWidth=7; c.font='800 48px "Segoe UI"'; const wa=c.measureText(`1${NB}kg = `).width, wb=c.measureText('100').width, wt=wa+wb+c.measureText('\u00a0g').width, x0=310-wt/2+wa-6, x1=x0+wb+12;
          c.beginPath(); c.moveTo(x0,222); c.lineTo(x0+(x1-x0)*u,188); c.stroke(); }
        ligneMx02(c,[[kg(1),r(2),BLEU_MX02],[' = ',r(4)],[G1000,r(5),VERT_MX02]],290,390,56,T);
        if(T>=r(8)) etiquetteME(c,'pas 100\u00a0!',300,520,50,{z:zoom(T,r(8),.45),coul:'#e03131'});
        return; }

      if(T>=S.q1){ /* question 1 : le cahier de l'élève : « 1 kg = 100 g » ; a-t-il raison ? */
        epicerieMx02(c,T,{deco:false,comptoir:false}); const q=i=>K('04-question',i);
        vendeurMx02(c,10,700,1.1,{T});
        if(T>=q(3)-.2) cahierMx02(c,290,200,330,190);
        ligneMx02(c,[[`1${NB}kg = `,q(4)],['100',q(7)],['\u00a0g',q(7)]],300,205,42,T,'#1864ab');
        if(T>=q(10)) rondNombreE(c,'?',290,390,54,{z:zoom(T,q(10),.5),coul:ORANGE_MX02});
        return; }

      if(T>=A['03-deux-sacs']){ /* le client veut 1 kg de lentilles : deux sacs de 500 g ; 500 + 500 = 1 000 g = 1 kg */
        epicerieMx02(c,T,{deco:false,comptoir:false}); const k=i=>K('03-deux-sacs',i);
        ligneMx02(c,[['un client veut ',k(1)],[kg(1),k(3),BLEU_MX02],[' de lentilles',k(6)]],600,55,48,T,'#495057');
        ligneMx02(c,[[gr(500),k(15),VERT_MX02],[' + ',k(15)+.3],[gr(500),k(18),VERT_MX02],[' = ',k(20)],[G1000,k(20),VERT_MX02],[' = ',k(22)],[kg(1),k(22),BLEU_MX02]],600,140,56,T);
        let p=1; for(const i of [9,10]) p-=.5*lisseMx02((T-k(i))/.6);
        balanceCal(c,600,690,1,{penche:p,gauche:(c,x,y)=>poidsMx02(c,x,y,1.1),
          droite:(c,x,y)=>{ [9,10].forEach((i,j)=>{ if(T>=k(i)-.25){ const v=lisseMx02((T-k(i)+.25)/.35); sacVracMx02(c,x-58+116*j,y-50*(1-v),100,120,{grain:'#c2410c'}); } }); }});
        etiquetteME(c,kg(1),310,615,46,{coul:BLEU_MX02});
        if(T>=k(12)) etiquetteME(c,'2 sacs de '+gr(500),890,615,46,{z:zoom(T,k(12),.45),coul:VERT_MX02});
        vendeurMx02(c,20,700,1.1,{T});
        return; }

      if(T>=A['02-equilibre']){ /* d'un côté 1 kg, de l'autre 1 000 g : équilibre ! 1 kg = 1 000 g */
        epicerieMx02(c,T,{deco:false,comptoir:false}); const k=i=>K('02-equilibre',i);
        const p=T<k(9)?(T>=k(5)?1:0):1-lisseMx02((T-k(9))/1.2);
        balanceCal(c,600,690,1,{penche:p,gauche:(c,x,y)=>{ if(T>=k(5)-.25){ const v=lisseMx02((T-k(5)+.25)/.35); poidsMx02(c,x,y-50*(1-v),1.1); } },
          droite:(c,x,y)=>{ if(T>=k(9)-.25){ const v=lisseMx02((T-k(9)+.25)/.35); sacVracMx02(c,x,y-50*(1-v),150,140,{grain:'#f8f9fa'}); } }});
        if(T>=k(5)) etiquetteME(c,kg(1),310,615,50,{z:zoom(T,k(5),.45),coul:BLEU_MX02});
        if(T>=k(9)) etiquetteME(c,G1000,890,615,50,{z:zoom(T,k(9),.45),coul:VERT_MX02});
        if(T>=k(11)) etiquetteME(c,'équilibre\u00a0!',600,215,54,{z:zoom(T,k(11),.45),coul:ORANGE_MX02,lueur:1});
        ligneMx02(c,[[kg(1),k(12),BLEU_MX02],[' = ',k(14)],[G1000,k(15),VERT_MX02]],600,75,80,T);
        vendeurMx02(c,20,700,1.1,{T});
        return; }

      /* l'épicerie de Liam : les bocaux de riz, de lentilles, de graines ; le moineau sur l'étagère ; la balance et un sac sur le comptoir ; le chien couché */
      const k=i=>K('01-situation',i);
      epicerieMx02(c,T,{lueurs:[T>=k(5)&&T<k(7)?1:0,T>=k(7)&&T<k(10)?1:0,T>=k(10)&&T<k(13)?1:0]});
      ligneMx02(c,[['Liam',k(1),ROSE_MX02],['\u00a0: vente en vrac',k(12),VERT_MX02]],700,70,58,T);
      balancePosteMx02(c,560,505,1,{lueur:T>=k(20)&&T<k(23)+.6?1:0});
      if(T>=k(17)-.25){ const v=lisseMx02((T-k(17)+.25)/.35); sacVracMx02(c,840,505-40*(1-v),110,120,{lueur:T>=k(17)&&T<k(20)?1:0}); }
      chienMx02(c,1050,700,.85,T);
      vendeurMx02(c,130,700,1.6,{T});
    } });
};
