/* ============================================================
   Série Ti Margo, mesures CE1 — PAYSAGE 05 : « Le défi des masses » (micro ce1_masse_defi), 25/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce1-masse-defi-paysage.json, Julie −6), 13 clés.
   Lina, la jongleuse du cirque (justaucorps violet à losanges, collerette jaune), range ses quilles et ses balles dans sa valise.
   Animal : un perroquet sur son perchoir.
   Q1 : Léa 1 kg, Kevin 1 000 g → A (les deux). Q2 : 1 kg de plumes ou de cailloux → C (pareil). Défi : 2 + 1 + 1 = 4 kg.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture jaune.
   Outils communs recopiés du film 01 (suffixe Mx05) : filmMx05, ligneMx05, bandeauMx05, pauseDefiMx05, balancePosteMx05.
   ============================================================ */

const FONCE_MX05='#212529', ROSE_MX05='#c2255c', BLEU_MX05='#1c7ed6', VERT_MX05='#2b8a3e', ORANGE_MX05='#e67700';
const borneMx05=u=>Math.max(0,Math.min(1,u)), lisseMx05=u=>{ u=borneMx05(u); return u*u*(3-2*u); };

/* La balance de la poste : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balancePosteMx05(c,x,yBas,s=1,{txt='',lueur=0,taille=1}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  if(lueur>0) haloMx05(c,x,yBas-h/2,w*.62,h*.95,.5*lueur,yBas+10);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s*taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx05(c,parts,x,y,taille,T,coul=FONCE_MX05){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx05(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx05(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx05((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx05(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx05(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx05(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx05(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* Le film : garde → situation → méthode → Q1 → méthode → Q2 → défi (pause visible, aucun résultat) → correction → appris → fin */
function filmMx05(outils,cfg){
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

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx05():null;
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
        if(on){ const g2=toile.getContext('2d'); gardeFondMx05(g2); cfg.garde.dessiner(g2,T,S); } }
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

/* Sous le chapiteau : des bandes rouges et crème, des guirlandes de fanions, la piste en bas */
function chapiteauMx05(c,T,{deco=true}={}){ c.fillStyle='#fff4e6'; c.fillRect(-170,-40,1396,800);
  for(let x=-170;x<1230;x+=110){ c.fillStyle='rgba(224,49,49,.22)'; c.fillRect(x,-40,55,640); }
  if(deco){ const F=['#e03131','#fcc419','#1c7ed6','#2f9e44'];
    c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.moveTo(-170,30); c.quadraticCurveTo(528,70,1226,30); c.stroke();
    for(let k=0;k<16;k++){ const x=-130+k*88, u=(x+170)/1396, y=30+20*4*u*(1-u); c.fillStyle=F[k%4];
      c.beginPath(); c.moveTo(x-18,y); c.lineTo(x+18,y); c.lineTo(x,y+32); c.closePath(); c.fill(); } }
  c.fillStyle='#c92a2a'; c.fillRect(-170,600,1396,22); c.fillStyle='#fcc419'; c.fillRect(-170,612,1396,6);
  c.fillStyle='#e9c46a'; c.fillRect(-170,622,1396,140); }

/* Une quille de jongleur blanche à bandes rouges ; (x, yBas) = le milieu du bas ; h = la hauteur */
function quilleMx05(c,x,yBas,h,{lueur=0,coul='#e03131'}={}){ const w=h*.36;
  if(lueur>0) haloMx05(c,x,yBas-h*.5,w*1.2,h*.62,.55*lueur,yBas+10);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath();
  c.moveTo(x-w*.22,yBas); c.quadraticCurveTo(x-w*.62,yBas-h*.3,x-w*.5,yBas-h*.5); c.quadraticCurveTo(x-w*.18,yBas-h*.7,x-w*.16,yBas-h*.86);
  c.quadraticCurveTo(x-w*.24,yBas-h,x,yBas-h); c.quadraticCurveTo(x+w*.24,yBas-h,x+w*.16,yBas-h*.86);
  c.quadraticCurveTo(x+w*.18,yBas-h*.7,x+w*.5,yBas-h*.5); c.quadraticCurveTo(x+w*.62,yBas-h*.3,x+w*.22,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=coul; c.fillRect(x-w*.42,yBas-h*.56,w*.84,h*.07); c.fillRect(x-w*.17,yBas-h*.8,w*.34,h*.05);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-w*.24,yBas-h*.04,w*.48,h*.04,3); c.fill(); }

/* Une balle de jongleur ; (x, y) = le centre */
function balleMx05(c,x,y,r,coul='#1c7ed6',{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(3,r*.16); c.beginPath(); c.arc(x,y,r*.98,-.6,.9); c.stroke(); c.beginPath(); c.arc(x,y,r*.98,2.5,4); c.stroke();
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.2,0,7); c.fill(); }

/* La valise de Lina, à étoiles, fermée ; (x, yBas) = le milieu du bas */
function valiseMx05(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx05(c,x,yBas-h*.5,w*.68,h*.78,.55*lueur,yBas+10);
  c.strokeStyle='#5c3d1e'; c.lineWidth=10; c.beginPath(); c.roundRect(x-w*.14,yBas-h-28,w*.28,36,12); c.stroke();
  c.fillStyle='#862e9c'; c.strokeStyle='#5f3dc4'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.fill(); c.stroke();
  c.fillStyle='#5c3d1e'; c.fillRect(x-w*.32,yBas-h,14,h); c.fillRect(x+w*.32-14,yBas-h,14,h);
  c.fillStyle='#ffd43b'; for(const [dx,dy] of [[-.12,.35],[.12,.62],[0,.2]]){ etoileMx05(c,x+dx*w,yBas-h+dy*h,h*.09); } }
function etoileMx05(c,x,y,r){ c.beginPath(); for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?r*.45:r; c.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a)); } c.closePath(); c.fill(); }

/* Un sac de plumes (gros, léger) ou de cailloux (petit, lourd) ; (x, yBas) = le milieu du bas */
function sacPlumesMx05(c,x,yBas,w,h){ c.fillStyle='#f8f0fc'; c.strokeStyle='#9c36b5'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.4,yBas-h*.86);
  c.quadraticCurveTo(x-w*.58,yBas-h*.4,x-w*.46,yBas); c.lineTo(x+w*.46,yBas); c.quadraticCurveTo(x+w*.58,yBas-h*.4,x+w*.4,yBas-h*.86); c.lineTo(x+w*.12,yBas-h*.9); c.lineTo(x-w*.12,yBas-h*.9); c.closePath(); c.fill(); c.stroke();
  for(const [dx,a,co] of [[-.14,-.5,'#ffffff'],[0,0,'#e599f7'],[.14,.5,'#ffffff']]){ c.save(); c.translate(x+dx*w,yBas-h*.9); c.rotate(a); const L=h*.3;
    c.fillStyle=co; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-L*.32,-L*.55,0,-L); c.quadraticCurveTo(L*.32,-L*.55,0,0); c.fill(); c.stroke(); c.restore(); } }
function sacCaillouxMx05(c,x,yBas,w,h){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.42,yBas-h*.8);
  c.quadraticCurveTo(x-w*.58,yBas-h*.4,x-w*.46,yBas); c.lineTo(x+w*.46,yBas); c.quadraticCurveTo(x+w*.58,yBas-h*.4,x+w*.42,yBas-h*.8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#868e96'; for(const [dx,r] of [[-.22,.14],[.04,.17],[.26,.12],[-.06,.11]]){ c.beginPath(); c.ellipse(x+dx*w,yBas-h*.84,w*r,w*r*.75,0,0,7); c.fill(); } }

/* Une petite ardoise d'élève, le nom en haut ; (x, y) = le centre */
function ardoiseMx05(c,x,y,w,h){ c.fillStyle='#c08552'; c.beginPath(); c.roundRect(x-w/2-8,y-h/2-8,w+16,h+16,10); c.fill();
  c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,6); c.fill(); }

/* Le perroquet sur son perchoir : (x, yBas) = le pied du perchoir, au sol ; yP = la hauteur de la barre */
function perroquetMx05(c,x,yBas,yP,T){ c.fillStyle='#8a5a2b'; c.fillRect(x-6,yP,12,yBas-yP); c.fillRect(x-60,yP-4,120,10); c.beginPath(); c.roundRect(x-40,yBas-12,80,12,6); c.fill();
  c.save(); c.translate(x+10,yP-4); const t=.08*Math.sin(T*1.6);
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-4,-14); c.lineTo(10,46); c.lineTo(-14,46); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.ellipse(0,-40,24,36,0,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(8,-36,12,26,.2,0,7); c.fill();
  c.save(); c.translate(-2,-80); c.rotate(t); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,0,19,0,7); c.fill();
  c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(-8,-2,9,7,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-9,-2,3,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-17,2); c.quadraticCurveTo(-34,6,-22,20); c.lineTo(-14,10); c.closePath(); c.fill(); c.restore();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-6,-6); c.lineTo(-8,4); c.moveTo(6,-6); c.lineTo(6,4); c.stroke(); c.restore(); }

/* Lina, la jongleuse : justaucorps violet à losanges, collerette jaune, chignon ; (x, yBas) = les pieds ; flip = tournée vers la gauche */
function jongleuseMx05(c,x,yBas,s=1,{T=0,flip=false,quille=false,jongle=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#f1c27d', JU='#7048e8';
  c.fillStyle='#212529'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=jongle?[122,-198+5*Math.sin(T*9.6)]:[104,-196+6*Math.sin(T*2)];
  c.strokeStyle=JU; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-52,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=JU; c.strokeStyle='#5f3dc4'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; for(const [dx,dy] of [[-20,-210],[20,-210],[0,-176],[-20,-142],[20,-142]]){ c.beginPath(); c.moveTo(dx,dy-14); c.lineTo(dx+10,dy); c.lineTo(dx,dy+14); c.lineTo(dx-10,dy); c.closePath(); c.fill(); }
  c.fillStyle='#ffe066'; c.strokeStyle='#f59f00'; c.lineWidth=2; for(let k=-3;k<=3;k++){ c.beginPath(); c.ellipse(k*12,-252,9,8,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-330,18,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,35,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-294,37,Math.PI*1.0,Math.PI*2.0); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.fillStyle='#ff8787'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*20,-276,5,0,7); c.fill(); }
  c.strokeStyle='#a61e4d'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-52,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  if(quille){ c.save(); c.translate(hd[0]+4,hd[1]+10); c.rotate(.25); quilleMx05(c,0,40,110); c.restore(); }
  /* 25/12, A2 : elle JONGLE (« fontaine » de 3 balles à sa droite, lancées et rattrapées par la main droite, à plus de 60 px du visage) */
  if(jongle){ const CJ=['#e03131','#fcc419','#be4bdb']; for(let i=0;i<3;i++){ const a=T*3.2+i*2*Math.PI/3; balleMx05(c,128+26*Math.cos(a),-282+78*Math.sin(a),13,CJ[i]); } }
  c.restore(); }

FILMS['masse-defi']=function(outils){
  const NB='\u00a0';
  const DUR={'00-garde':9.095,'01-situation':11.055,'02-quilles':10.055,'03-un-kilo':8.345,'04-question':17.32,'04b-reponse':4.74,'05-balles':9.17,
    '06-question':15.62,'06b-reponse':7.105,'07-defi':13.945,'07b-correction':13.465,'08-finale':9.755,'09-abonne':6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`, M=n=>String(n).replace(/(\d)(\d{3})$/,'$1'+NB+'$2'), G1000=gr(M(1000));
  const COULB=['#1c7ed6','#2f9e44','#f08c00'];

  return filmMx05(outils,{ DUR, titre:'Le défi des masses', ceinture:1,
    mini:'5 quilles<br>de 200&nbsp;g&nbsp;: plus<br>lourd que 1&nbsp;kg&nbsp;?', tMini:S=>S.A['02-quilles']+9,
    /* la garde : « 5 quilles de 200 grammes : est-ce plus lourd que 1 kilogramme ? » */
    garde:{ t0:S=>S.K('00-garde',8)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      for(let i=0;i<5;i++) if(T>=k(8)-.2+.1*i) quilleMx05(g,58+i*52,290,115);
      if(T>=k(11)) etiquetteME(g,'5 × '+gr(200),162,85,38,{z:zoom(T,k(11),.45),coul:ROSE_MX05});
      if(T>=k(15)) rondNombreE(g,'?',345,200,36,{z:zoom(T,k(15),.5),coul:ORANGE_MX05});
      if(T>=k(18)-.2) poidsMx05(g,460,290,1); } },
    questions:[
      { bonne:0, iMets:24, choix:[['les deux',15,16],['Kevin seulement',18,19],['Léa seulement',21,22]],
        phrase:S=>[S.ph('04-question',[1,2,3,4,5,6],`Le même sac\u00a0: Léa écrit${NB}1${NB}kg,`),S.ph('04-question',[8,9,10],`Kevin écrit ${G1000}.`),S.ph('04-question',[12,13,14],'Qui a raison\u00a0?')],
        reponse:S=>[S.ph('04b-reponse',[2,4,5],`1${NB}kg, c'est ${G1000}\u00a0:`),S.ph('04b-reponse',[7,8,9,10],'les deux ont raison.')] },
      { bonne:2, iMets:25, choix:[['les cailloux',16,17],['les plumes',19,20],["c'est pareil",22,23]],
        phrase:S=>[S.ph('06-question',[1,2,3,4,5,6],"Qu'est-ce qui est le plus lourd\u00a0:"),S.ph('06-question',[7,9,10],`1${NB}kg de plumes,`),S.ph('06-question',[11,12,14,15],`ou 1${NB}kg de cailloux\u00a0?`)],
        reponse:S=>[S.ph('06b-reponse',[2,4,5],`1${NB}kg, c'est 1${NB}kg\u00a0!`),S.ph('06b-reponse',[7,8,9,10,11,12,13],'Les plumes prennent juste plus de place.')] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : on additionne dans la même unité ; 1 000 g = 1 kg */
        const k=i=>K('08-finale',i); chapiteauMx05(c,T,{deco:false});
        ligneMx05(c,[['on additionne',k(6)],[' des masses',k(8)]],528,190,62,T);
        ligneMx05(c,[['dans la même unité',k(12),ROSE_MX05]],528,285,62,T);
        ligneMx05(c,[[G1000,k(18),VERT_MX05],[' = ',k(19)],[kg(1),k(20),BLEU_MX05]],528,420,90,T);
        if(T>=k(18)) for(let i=0;i<5;i++) quilleMx05(c,260+i*70,640,120);
        if(T>=k(20)){ ecrire(c,'=',680,580,80*zoom(T,k(20),.4),FONCE_MX05); poidsMx05(c,820,640,1.2); }
        return; }

      if(T>=S.co){ /* correction : quilles 1 kg ; balles 500 + 500 = 1 kg ; 2 + 1 + 1 = 4 kg */
        chapiteauMx05(c,T,{deco:false}); bandeauMx05(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('07b-correction',i);
        ligneMx05(c,[['5 quilles\u00a0: ',k(2)],[kg(1),k(4),BLEU_MX05]],450,165,54,T);
        ligneMx05(c,[['2 balles\u00a0: ',k(7)],[gr(500)+' + ',k(9)],[gr(500),k(12)],[' = '+G1000+' = '+kg(1),k(14),BLEU_MX05]],470,250,44,T);
        ligneMx05(c,[['2',k(16)-.1,ROSE_MX05],[' + ',k(16)],['1',k(18)-.1,BLEU_MX05],[' + ',k(18)],['1',k(20),BLEU_MX05],[' = ',k(23)],[kg(4),k(24),VERT_MX05]],450,350,72,T);
        valiseMx05(c,300,690,290,160,{lueur:T>=k(23)?1:0});
        if(T>=k(24)) etiquetteME(c,kg(4),660,560,66,{z:zoom(T,k(24),.45),coul:VERT_MX05,lueur:1});
        jongleuseMx05(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : la valise vide 2 kg, + 5 quilles, + 2 balles de 500 g ; combien pèse la valise ? */
        chapiteauMx05(c,T,{deco:false}); bandeauMx05(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('07-defi',i);
        if(T>=k(5)-.2) valiseMx05(c,170,690,250,150,{lueur:T>=k(5)&&T<k(8)?1:0});
        ligneMx05(c,[['vide\u00a0: ',k(6)],[kg(2),k(8),ROSE_MX05]],170,480,50,T);
        if(T>=k(14)) ecrire(c,'+',345,620,64*zoom(T,k(14),.4),FONCE_MX05);
        for(let i=0;i<5;i++) if(T>=k(14)+.12*i) quilleMx05(c,405+i*50,690,110,{lueur:T>=k(14)&&T<k(17)?1:0});
        if(T>=k(14)) ecrire(c,'5 quilles',505,530,44*zoom(T,k(14),.4),FONCE_MX05);
        if(T>=k(17)) ecrire(c,'+',668,625,64*zoom(T,k(17),.4),FONCE_MX05);
        for(let i=0;i<2;i++) if(T>=k(17)+.15*i) balleMx05(c,730+i*72,656,32,COULB[i],{lueur:T>=k(17)&&T<k(20)?1:0});
        if(T>=k(17)) ecrire(c,'2 balles',766,515,44*zoom(T,k(17),.4),FONCE_MX05);
        if(T>=k(20)) ecrire(c,'de '+gr(500),766,572,40*zoom(T,k(20),.4),VERT_MX05);
        if(T>=k(26)) etiquetteME(c,'?\u00a0kg',170,380,64,{z:zoom(T,k(26),.45),coul:ORANGE_MX05,lueur:1});
        pauseDefiMx05(c,T,S.pz,S.co-.2,170);
        jongleuseMx05(c,1040,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : 1 kg de plumes ou 1 kg de cailloux ? ; la réponse : c'est pareil */
        chapiteauMx05(c,T,{deco:false}); const enR=T>=S.r2, q=i=>K('06-question',i), r=i=>K('06b-reponse',i);
        jongleuseMx05(c,10,700,1.1,{T});
        if(T>=q(7)-.2){ sacPlumesMx05(c,228,690,160,230); etiquetteME(c,kg(1),228,368,46,{z:zoom(T,q(7),.45),coul:'#9c36b5'}); }
        if(T>=q(10)) ecrire(c,'plumes',228,302,42*zoom(T,q(10),.4),FONCE_MX05);
        if(T>=q(12)-.2){ sacCaillouxMx05(c,412,690,100,90); etiquetteME(c,kg(1),412,550,46,{z:zoom(T,q(12),.45),coul:'#495057'}); }
        if(T>=q(15)) ecrire(c,'cailloux',412,488,38*zoom(T,q(15),.4),FONCE_MX05);
        if(!enR){ if(T>=q(6)) rondNombreE(c,'?',320,200,50,{z:zoom(T,q(6),.5),coul:ORANGE_MX05}); }
        else { if(T>=r(5)) etiquetteME(c,'pareil\u00a0!',330,112,44,{z:zoom(T,r(5),.45),coul:VERT_MX05,lueur:1});
          if(T>=r(13)) etiquetteME(c,'plus de place',265,190,36,{z:zoom(T,r(13),.45),coul:'#9c36b5'}); }
        return; }

      if(T>=A['05-balles']){ /* 3 balles de 100 g : 1 000 + 300 = 1 300 g ; plus que 1 kg */
        chapiteauMx05(c,T); const k=i=>K('05-balles',i);
        ligneMx05(c,[[G1000,k(7)],[' + ',k(7)+.3],[gr(300),k(9),ORANGE_MX05],[' = ',k(11)],[gr(M(1300)),k(11),VERT_MX05]],560,140,64,T);
        if(T>=k(15)) etiquetteME(c,`plus que 1${NB}kg`,560,240,54,{z:zoom(T,k(15),.45),coul:ROSE_MX05});
        for(let i=0;i<5;i++) quilleMx05(c,235+i*66,690,150);
        etiquetteME(c,G1000,364,470,48,{coul:BLEU_MX05});
        if(T>=k(2)-.2) for(let i=0;i<3;i++) if(T>=k(2)-.2+.15*i) balleMx05(c,700+i*95,654,36,COULB[i]);
        if(T>=k(5)) etiquetteME(c,'3 balles de '+gr(100),795,560,44,{z:zoom(T,k(5),.45),coul:ORANGE_MX05});
        if(T>=k(2)) ecrire(c,'+',590,625,70*zoom(T,k(2),.4),FONCE_MX05);
        perroquetMx05(c,1090,688,330,T);
        jongleuseMx05(c,20,700,1.1,{T});
        return; }

      if(T>=S.r1){ /* réponse 1 : 1 kg = 1 000 g : les deux ont raison */
        chapiteauMx05(c,T,{deco:false}); const r=i=>K('04b-reponse',i);
        jongleuseMx05(c,10,700,1.1,{T}); questionArdoisesMx05(c,T,S,true);
        ligneMx05(c,[[kg(1),r(2),BLEU_MX05],[' = ',r(4)],[G1000,r(5),VERT_MX05]],300,420,44,T);
        if(T>=r(7)) etiquetteME(c,'les deux\u00a0!',300,505,42,{z:zoom(T,r(7),.45),coul:VERT_MX05});
        return; }

      if(T>=S.q1){ /* question 1 : le même sac ; Léa écrit 1 kg, Kevin écrit 1 000 g ; qui a raison ? */
        chapiteauMx05(c,T,{deco:false});
        jongleuseMx05(c,10,700,1.1,{T}); questionArdoisesMx05(c,T,S,false);
        return; }

      if(T>=A['03-un-kilo']){ /* 1 000 g = 1 kg : les 5 quilles contre 1 kg, la balance est droite ; ni plus, ni moins */
        chapiteauMx05(c,T,{deco:false}); const k=i=>K('03-un-kilo',i);
        ligneMx05(c,[[G1000,A['03-un-kilo']+.1,VERT_MX05],[' = ',k(2)],[kg(1),k(3),BLEU_MX05]],600,70,80,T);
        balanceCal(c,600,690,1,{penche:0,gauche:(c,x,y)=>{ for(let i=0;i<5;i++) quilleMx05(c,x-88+44*i,y,105,{lueur:T>=k(6)&&T<k(8)?1:0}); },
          droite:(c,x,y)=>poidsMx05(c,x,y,1.1)});
        if(T>=k(6)) etiquetteME(c,'5 quilles',310,615,46,{z:zoom(T,k(6),.45),coul:FONCE_MX05});
        if(T>=k(10)) etiquetteME(c,kg(1),890,615,46,{z:zoom(T,k(10),.45),coul:BLEU_MX05});
        ligneMx05(c,[['ni plus,',k(12),ORANGE_MX05],[' ni moins\u00a0!',k(14),ORANGE_MX05]],600,190,58,T);
        jongleuseMx05(c,20,700,1.1,{T});
        return; }

      if(T>=A['02-quilles']){ /* une quille 200 g ; Lina en a 5 : 200, 400, 600, 800, 1 000 → 1 000 g */
        chapiteauMx05(c,T,{deco:false}); const k=i=>K('02-quilles',i);
        ligneMx05(c,[['une quille\u00a0: ',k(1)],[gr(200),k(3),ROSE_MX05]],600,60,60,T);
        if(T>=k(9)) etiquetteME(c,'Lina en a 5',600,150,50,{z:zoom(T,k(9),.45),coul:FONCE_MX05});
        const ti=[k(10),k(12),k(14),k(16),k(18)], tot=['200','400','600','800',M(1000)];
        for(let i=0;i<5;i++){ const x=300+i*150; if(T>=(i?ti[i]-.2:k(1)-.2)) quilleMx05(c,x,690,180,{lueur:T>=ti[i]&&T<ti[i]+.7?1:0});
          if(T>=ti[i]) ecrire(c,tot[i],x,465,52*zoom(T,ti[i],.4),i===4?VERT_MX05:FONCE_MX05); }
        if(T>=k(19)) etiquetteME(c,G1000,600,340,62,{z:zoom(T,k(19),.45),coul:VERT_MX05,lueur:1});
        jongleuseMx05(c,20,700,1.1,{T});
        return; }

      /* le cirque : Lina, sa valise, ses 5 quilles et ses balles ; le perroquet sur son perchoir */
      const k=i=>K('01-situation',i);
      chapiteauMx05(c,T);
      ligneMx05(c,[['Lina',k(1),ROSE_MX05],['\u00a0: jongleuse',k(4),'#5f3dc4']],700,150,58,T);
      if(T>=k(7)) ecrire(c,'dans un cirque',700,215,46*zoom(T,k(7),.4),'#495057');
      valiseMx05(c,500,690,260,150,{lueur:T>=k(10)&&T<k(14)?1:0});
      for(let i=0;i<5;i++) quilleMx05(c,665+i*55,690,120,{lueur:T>=k(14)&&T<k(17)?1:0});
      for(let i=0;i<3;i++) balleMx05(c,935+i*47,668,22,COULB[i],{lueur:T>=k(17)&&T<k(18)+.6?1:0});
      if(T>=k(22)) etiquetteME(c,'légère',500,450,50,{z:zoom(T,k(22),.45),coul:ORANGE_MX05});
      perroquetMx05(c,1110,688,300,T);
      jongleuseMx05(c,130,700,1.6,{T,jongle:true});
    } });
};

/* Les deux ardoises de la question 1 : « Léa : 1 kg », « Kevin : 1 000 g » ; ok = la coche verte de la réponse */
function questionArdoisesMx05(c,T,S,ok){ const q=i=>S.K('04-question',i), NB='\u00a0';
  if(T>=q(3)-.2) sacCaillouxMx05(c,330,690,140,110);
  if(T>=q(4)-.2){ ardoiseMx05(c,300,140,300,100); ligneMx05(c,[['Léa\u00a0: ',q(4),'#ffd43b'],[`1${NB}kg`,q(6),'#f8f9fa']],300,142,42,T); }
  if(T>=q(8)-.2){ ardoiseMx05(c,300,280,320,100); ligneMx05(c,[['Kevin\u00a0: ',q(8),'#ffd43b'],[`1${NB}000${NB}g`,q(10),'#f8f9fa']],300,282,38,T); }
  if(ok){ const r=i=>S.K('04b-reponse',i); if(T>=r(8)) for(const y of [140,280]) rondNombreE(c,'✓',112,y,20,{z:zoom(T,r(8),.5),coul:'#8ce99a',fond:'#2b8a3e'}); } }

/* Une masse marquée en fonte (« 1 kg » gravé) : (x, yBas) = le milieu du bas */
function poidsMx05(c,x,yBas,s=1,txt='1\u00a0kg'){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-58,0); c.lineTo(-46,-82); c.lineTo(46,-82); c.lineTo(58,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-18,-110,36,30,8); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.font='900 30px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,0,-40); c.restore(); }
