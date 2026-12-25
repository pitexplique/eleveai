/* ============================================================
   Série Ti Margo, mesures CE1 — PAYSAGE 04 : « Problèmes de masses » (micro ce1_masse_probleme), 25/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce1-masse-probleme-paysage.json, Julie −6), 13 clés.
   Malo, pêcheur au port de Saint-Pierre, à La Réunion (tee-shirt turquoise, salopette orange, bob). Le seul lieu nommé de la série, comme dans la voix.
   Animaux : une tortue de mer qui nage, un crabe sur le quai.
   Q1 : 1 kg de farine − 400 g → B (600 g). Q2 : 750 g + ? = 1 kg → A (250 g). Défi : 2 kg de crevettes − 500 g = 1 500 g.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture blanche.
   Outils communs recopiés du film 01 (suffixe Mx04) : filmMx04, ligneMx04, bandeauMx04, pauseDefiMx04, balancePosteMx04.
   ============================================================ */

const FONCE_MX04='#212529', ROSE_MX04='#c2255c', BLEU_MX04='#1c7ed6', VERT_MX04='#2b8a3e', ORANGE_MX04='#e67700';
const borneMx04=u=>Math.max(0,Math.min(1,u)), lisseMx04=u=>{ u=borneMx04(u); return u*u*(3-2*u); };

/* La balance de la poste : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balancePosteMx04(c,x,yBas,s=1,{txt='',lueur=0,taille=1}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  if(lueur>0) haloMx04(c,x,yBas-h/2,w*.62,h*.95,.5*lueur,yBas+10);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s*taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx04(c,parts,x,y,taille,T,coul=FONCE_MX04){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx04(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx04(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx04((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx04(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx04(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx04(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx04(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* Le film : garde → situation → méthode → Q1 → méthode → Q2 → défi (pause visible, aucun résultat) → correction → appris → fin */
function filmMx04(outils,cfg){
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

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx04():null;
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
        if(on){ const g2=toile.getContext('2d'); gardeFondMx04(g2); cfg.garde.dessiner(g2,T,S); } }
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

/* Le port : le ciel, (deco) les montagnes vertes et la barque colorée, la mer, le quai gris ; etal = la table du marché sur le quai */
function portMx04(c,T,{deco=true,etal=false,etalX1=1070}={}){ const g=c.createLinearGradient(0,-40,0,330); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff');
  c.fillStyle=g; c.fillRect(-170,-40,1396,380);
  if(deco){ c.fillStyle='#5c940d'; c.beginPath(); c.moveTo(-170,330); c.lineTo(80,190); c.lineTo(260,270); c.lineTo(520,170); c.lineTo(760,280); c.lineTo(980,200); c.lineTo(1226,300); c.lineTo(1226,330); c.closePath(); c.fill();
    c.fillStyle='#74b816'; c.beginPath(); c.moveTo(-170,330); c.lineTo(160,260); c.lineTo(420,320); c.lineTo(700,250); c.lineTo(1000,315); c.lineTo(1226,280); c.lineTo(1226,330); c.closePath(); c.fill(); }
  c.fillStyle='#1c7ed6'; c.fillRect(-170,330,1396,200);
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; for(let k=0;k<14;k++){ const x=-120+((k*173+T*22)%1300), y=360+(k*37)%150;
    c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-8,x+36,y); c.stroke(); }
  if(deco){ barqueMx04(c,830,470,T); tortueMx04(c,1095,445,T); }
  c.fillStyle='#adb5bd'; c.fillRect(-170,520,1396,240); c.fillStyle='#868e96'; c.fillRect(-170,520,1396,14);
  c.strokeStyle='rgba(73,80,87,.35)'; c.lineWidth=2; for(let x=-170;x<1230;x+=140){ c.beginPath(); c.moveTo(x,534); c.lineTo(x,760); c.stroke(); }
  if(etal){ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(130,520,etalX1-130,18,6); c.fill(); c.stroke();
    c.fillStyle='#e9ecef'; c.fillRect(150,538,etalX1-170,162); c.fillStyle='#ced4da'; for(let x=150;x<etalX1-20;x+=60) c.fillRect(x,538,Math.min(30,etalX1-20-x),162); } }

/* La barque de pêche, rouge, jaune et bleue, qui se balance doucement ; (x, y) = le milieu, à la ligne de l'eau */
function barqueMx04(c,x,y,T){ c.save(); c.translate(x,y+3*Math.sin(T*1.2)); c.rotate(.02*Math.sin(T*1.1));
  c.fillStyle='#fcc419'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-180,-50); c.lineTo(180,-50); c.quadraticCurveTo(160,20,110,26); c.lineTo(-120,26); c.quadraticCurveTo(-170,10,-180,-50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-170,-50,345,16); c.fillStyle='#1971c2'; c.fillRect(-150,-14,290,10);
  c.strokeStyle='#5c3d1e'; c.lineWidth=6; c.beginPath(); c.moveTo(20,-50); c.lineTo(20,-170); c.stroke();
  c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.moveTo(26,-164); c.lineTo(110,-62); c.lineTo(26,-62); c.closePath(); c.fill(); c.stroke(); c.restore(); }

/* Une tortue de mer qui nage, la tête et le dos hors de l'eau ; (x, y) = le dos */
function tortueMx04(c,x,y,T){ const dx=6*Math.sin(T*.5); c.save(); c.translate(x+dx,y+2*Math.sin(T*1.4));
  c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(0,0,50,20,0,Math.PI,2*Math.PI); c.fill();
  c.strokeStyle='#94d82d'; c.lineWidth=2; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-4,10,Math.PI,2*Math.PI); c.stroke(); }
  c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(-60,-8,15,11,-.2,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-66,-11,2.5,0,7); c.fill();
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; c.beginPath(); c.moveTo(-84,2); c.quadraticCurveTo(0,10,62,2); c.stroke(); c.restore(); }

/* Un crabe rouge posé sur le quai, les pinces qui bougent un peu ; (x, yBas) = le milieu du dessous */
function crabeMx04(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const p=.12*Math.sin(T*2);
  c.strokeStyle='#c92a2a'; c.lineWidth=5; for(const sg of [-1,1]) for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(sg*20,-18); c.lineTo(sg*(40+k*8),-22+k*6); c.lineTo(sg*(48+k*8),0); c.stroke(); }
  for(const sg of [-1,1]){ c.save(); c.translate(sg*30,-34); c.rotate(sg*(-.5+p)); c.fillStyle='#e03131';
    c.beginPath(); c.moveTo(0,0); c.lineTo(sg*22,-18); c.stroke(); c.beginPath(); c.arc(sg*28,-24,11,0,7); c.fill();
    c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(sg*28,-24); c.lineTo(sg*40,-34); c.lineTo(sg*36,-20); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-24,34,20,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*9,-40); c.lineTo(sg*11,-52); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(sg*11,-54,4,0,7); c.fill(); }
  c.restore(); }

/* Malo, le pêcheur : tee-shirt turquoise, salopette orange, bottes jaunes, bob blanc ; (x, yBas) = les pieds ; flip = tourné vers la gauche */
function pecheurMx04(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#8d5524', TEE='#15aabf', SAL='#f76707';
  c.fillStyle=SAL; c.fillRect(-28,-135,24,95); c.fillRect(4,-135,24,95);
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,-50,32,50,6); c.roundRect(2,-50,32,50,6); c.fill(); c.stroke();
  const hd=[104,-196+6*Math.sin(T*2)];
  c.strokeStyle=PEAU; c.lineWidth=15; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-40,-224); c.lineTo(-74,-180); c.lineTo(-52,-136); c.stroke();
  c.beginPath(); c.moveTo(40,-224); c.lineTo(hd[0],hd[1]); c.stroke();
  c.strokeStyle=TEE; c.lineWidth=19; c.beginPath(); c.moveTo(-38,-236); c.lineTo(-52,-214); c.moveTo(38,-236); c.lineTo(54,-216); c.stroke(); c.lineCap='butt';
  c.fillStyle=TEE; c.strokeStyle='#1098ad'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,130,16); c.fill(); c.stroke();
  c.fillStyle=SAL; c.strokeStyle='#d9480f'; c.beginPath(); c.roundRect(-40,-176,80,60,8); c.fill(); c.stroke(); c.fillRect(-40,-140,80,10);
  c.strokeStyle=SAL; c.lineWidth=8; c.beginPath(); c.moveTo(-30,-176); c.lineTo(-26,-250); c.moveTo(30,-176); c.lineTo(26,-250); c.stroke();
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(-26,-176,5,0,7); c.arc(26,-176,5,0,7); c.fill();
  /* la tête : barbe courte, bob blanc */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(-30,-276); c.quadraticCurveTo(-26,-250,0,-250); c.quadraticCurveTo(26,-250,30,-276); c.quadraticCurveTo(18,-262,0,-262); c.quadraticCurveTo(-18,-262,-30,-276); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-306,52,11,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-32,-338,64,34,[16,16,2,2]); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,6,6,0,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,3.5,4.5,0,0,7); c.fill(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.arc(0,-270,8,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-52,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* Un poisson couché : (x, y) = le centre ; L = la longueur ; coul, ventre ; dir 1 = tête à droite */
function poissonMx04(c,x,y,L,coul='#74c0fc',ventre='#e7f5ff',dir=1){ c.save(); c.translate(x,y); c.scale(dir,1); const h=L*.34;
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-L*.38,0); c.lineTo(-L*.5,-h*.5); c.lineTo(-L*.5,h*.5); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,L*.4,h*.5,0,0,7); c.fill(); c.stroke();
  c.fillStyle=ventre; c.beginPath(); c.ellipse(L*.02,h*.16,L*.3,h*.22,0,0,7); c.fill();
  c.fillStyle='#ffffff'; c.beginPath(); c.arc(L*.26,-h*.12,Math.max(4,L*.04),0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(L*.27,-h*.12,Math.max(2,L*.02),0,7); c.fill();
  c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=2; c.beginPath(); c.arc(L*.16,0,h*.32,-1.1,1.1); c.stroke(); c.restore(); }

/* Un panier en osier, (plein) des poissons dedans ; (x, yBas) = le milieu du bas */
function panierMx04(c,x,yBas,w,h,{plein=true,lueur=0}={}){
  if(lueur>0) haloMx04(c,x,yBas-h*.55,w*.72,h*.95,.55*lueur,yBas+10);
  if(plein){ poissonMx04(c,x-w*.18,yBas-h*.98,w*.46,'#74c0fc','#e7f5ff',-1); poissonMx04(c,x+w*.18,yBas-h*1.02,w*.44,'#faa2c1','#fff0f6',1); poissonMx04(c,x,yBas-h*.9,w*.42,'#adb5bd','#f1f3f5',1); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.4,yBas); c.lineTo(x-w*.4,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#a0703c'; c.lineWidth=3; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x-w/2+k*w*.025,yBas-h+k*h/4); c.lineTo(x+w/2-k*w*.025,yBas-h+k*h/4); c.stroke(); }
  for(let k=1;k<6;k++){ const u=k/6; c.beginPath(); c.moveTo(x-w/2+u*w,yBas-h); c.lineTo(x-w*.4+u*w*.8,yBas); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w/2-6,yBas-h-8,w+12,14,6); c.fill(); }

/* Un bac bleu rempli de crevettes roses ; (x, yBas) = le milieu du bas */
function bacCrevettesMx04(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx04(c,x,yBas-h*.55,w*.68,h*.9,.55*lueur,yBas+10);
  for(let k=0;k<11;k++){ const cx=x-w*.4+((k*67)%Math.round(w*.8)), cy=yBas-h-6+((k*29)%18); crevetteMx04(c,cx,cy,30,k*.7); }
  c.fillStyle='#1971c2'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.44,yBas); c.lineTo(x-w*.44,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#339af0'; c.fillRect(x-w*.38,yBas-h*.6,w*.76,h*.18); }
function crevetteMx04(c,x,y,r,a){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle='#f783ac'; c.lineWidth=r*.42; c.lineCap='round';
  c.beginPath(); c.arc(0,0,r*.6,Math.PI*.1,Math.PI*1.3); c.stroke(); c.lineCap='butt'; c.fillStyle='#212529'; c.beginPath(); c.arc(r*.55,r*.2,2.2,0,7); c.fill(); c.restore(); }

/* Un sac de farine en toile ; (x, yBas) = le milieu du bas */
function sacFarineMx04(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx04(c,x,yBas-h*.5,w*.72,h*.66,.55*lueur,yBas+10);
  c.fillStyle='#f1e3c6'; c.strokeStyle='#9c7a3c'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.42,yBas-h*.86); c.quadraticCurveTo(x-w*.58,yBas-h*.4,x-w*.5,yBas-12);
  c.quadraticCurveTo(x-w*.5,yBas,x-w*.38,yBas); c.lineTo(x+w*.38,yBas); c.quadraticCurveTo(x+w*.5,yBas,x+w*.5,yBas-12); c.quadraticCurveTo(x+w*.58,yBas-h*.4,x+w*.42,yBas-h*.86);
  c.lineTo(x+w*.2,yBas-h); c.lineTo(x-w*.2,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w*.22,yBas-h*.9,w*.44,h*.05,4); c.fill();
  c.fillStyle='#9c7a3c'; c.font=`900 ${Math.round(w*.17)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('FARINE',x,yBas-h*.5); }

/* Une petite frise de a à b (de x0 à x1, à la hauteur y) avec le saut et son étiquette */
function friseMx04(c,T,x0,x1,y,a,b,tA,tB,tS,txt,taille=46){ if(T<tA-.2) return;
  c.strokeStyle=FONCE_MX04; c.lineWidth=5; c.beginPath(); c.moveTo(x0-24,y); c.lineTo(x1+24,y); c.stroke();
  for(const x of [x0,x1]){ c.beginPath(); c.moveTo(x,y-14); c.lineTo(x,y+14); c.stroke(); }
  etiquetteME(c,a,x0,y+52,taille,{coul:ROSE_MX04}); if(T>=tB) etiquetteME(c,b,x1,y+52,taille,{z:zoom(T,tB,.4),coul:VERT_MX04});
  if(T>=tS){ const u=lisseMx04((T-tS)/.8); c.strokeStyle=ORANGE_MX04; c.lineWidth=6; c.beginPath();
    for(let i=0;i<=40*u;i++){ const v=i/40, xx=x0+(x1-x0)*v, yy=y-18-60*Math.sin(Math.PI*v); i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } }

FILMS['masse-probleme']=function(outils){
  const NB='\u00a0';
  const DUR={'00-garde':12.105,'01-situation':8.52,'02-plein-vide':7.89,'03-soustraire':9.1,'04-question':18.9,'04b-reponse':7.465,'05-ajouter':7.65,
    '06-question':20.2,'06b-reponse':8.36,'07-defi':12.315,'07b-correction':10.855,'08-finale':8.47,'09-abonne':6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`, M=n=>String(n).replace(/(\d)(\d{3})$/,'$1'+NB+'$2');

  return filmMx04(outils,{ DUR, titre:'Problèmes de masses', ceinture:0,
    mini:'Panier plein&nbsp;: 1&nbsp;kg<br>Vide&nbsp;: 300&nbsp;g<br>Les poissons&nbsp;?', tMini:S=>S.A['02-plein-vide']+6,
    /* la garde : « Panier plein : 1 kilogramme. Vide : 300 grammes. Combien pèsent les poissons ? » */
    garde:{ t0:S=>S.K('00-garde',7)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      panierMx04(g,115,290,150,85,{plein:true}); poissonMx04(g,98,186,84,'#74c0fc','#e7f5ff',-1); poissonMx04(g,134,178,78,'#faa2c1','#fff0f6',1);
      if(T>=k(9)) etiquetteME(g,'plein\u00a0: '+kg(1),115,110,30,{z:zoom(T,k(9),.45),coul:BLEU_MX04});
      if(T>=k(11)-.2) panierMx04(g,310,290,150,85,{plein:false});
      if(T>=k(12)) etiquetteME(g,'vide\u00a0: '+gr(300),310,110,30,{z:zoom(T,k(12),.45),coul:ORANGE_MX04});
      if(T>=k(18)-.2){ poissonMx04(g,470,262,110,'#74c0fc','#e7f5ff',1); poissonMx04(g,476,224,100,'#faa2c1','#fff0f6',-1); }
      if(T>=k(18)) rondNombreE(g,'?',472,110,38,{z:zoom(T,k(18),.5),coul:ORANGE_MX04}); } },
    questions:[
      { bonne:1, iMets:29, choix:[[gr(400),16,17],[gr(600),20,21],[gr(M(1400)),24,25]],
        phrase:S=>[S.ph('04-question',[1,2,3,4,6,7],`Un sac de 1${NB}kg de farine.`),S.ph('04-question',[8,9,10,11],`On en prend ${gr(400)}.`),S.ph('04-question',[14,15],'Combien reste-t-il\u00a0?')],
        reponse:S=>[S.ph('04b-reponse',[2,4,5],`1${NB}kg, c'est ${gr(M(1000))}.`),S.ph('04b-reponse',[7,7,9,11,12,13],`${M(1000)} − 400\u00a0: il reste ${gr(600)}.`)] },
      { bonne:0, iMets:32, choix:[[gr(250),16,17],[gr(350),21,22],[gr(M(1750)),26,27]],
        phrase:S=>[S.ph('06-question',[1,2,3,4,8,9],`Sur le plateau, ${gr(750)} de poisson.`),S.ph('06-question',[10,11,12,13,14],`Combien ajouter pour faire 1${NB}kg\u00a0?`)],
        reponse:S=>[S.ph('06b-reponse',[2,4,5],`1${NB}kg, c'est ${gr(M(1000))}.`),S.ph('06b-reponse',[7,8,10,12,13,14,15],`De 750 à ${M(1000)}, il manque ${gr(250)}.`)] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : la même unité ; dedans = plein − vide */
        const k=i=>K('08-finale',i); portMx04(c,T,{deco:false});
        ligneMx04(c,[['on calcule avec',k(6)],[' la même unité',k(10),ROSE_MX04]],528,180,62,T);
        ligneMx04(c,[['dedans',k(15),VERT_MX04],[' = ',k(16)],['plein',k(18),BLEU_MX04],[' − ',k(19)],['vide',k(21),ORANGE_MX04]],528,280,72,T);
        if(T>=k(15)){ poissonMx04(c,870,622,170,'#74c0fc','#e7f5ff',1); poissonMx04(c,880,585,150,'#faa2c1','#fff0f6',-1); }
        if(T>=k(18)) panierMx04(c,230,650,190,110,{plein:true});
        if(T>=k(19)) ecrire(c,'−',400,590,90*zoom(T,k(19),.4),FONCE_MX04);
        if(T>=k(21)) panierMx04(c,570,650,190,110,{plein:false});
        if(T>=k(21)) ecrire(c,'=',725,590,90*zoom(T,k(21),.4),FONCE_MX04);
        return; }

      if(T>=S.co){ /* correction : 2 kg = 2 000 g ; 2 000 − 500 = 1 500 ; il reste 1 500 g */
        portMx04(c,T,{deco:false}); bandeauMx04(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('07b-correction',i);
        ligneMx04(c,[[kg(2),k(1),BLEU_MX04],[' = ',k(3)],[gr(M(2000)),k(4),VERT_MX04]],500,180,70,T);
        ligneMx04(c,[[M(2000),k(7)],[' − ',k(7)+.3],['500',k(10),ORANGE_MX04],[' = ',k(12)],[M(1500),k(12),VERT_MX04]],500,290,70,T);
        bacCrevettesMx04(c,300,690,280,120);
        if(T>=k(16)) etiquetteME(c,'il reste '+gr(M(1500)),680,600,54,{z:zoom(T,k(17),.45),coul:VERT_MX04,lueur:T>=k(17)?1:0});
        pecheurMx04(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : 2 kg de crevettes ; il en vend 500 g ; combien de grammes reste-t-il ? */
        portMx04(c,T,{deco:false}); bandeauMx04(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('07-defi',i);
        if(T>=k(9)-.3) bacCrevettesMx04(c,300,690,280,120,{lueur:T>=k(9)&&T<k(10)?1:0});
        if(T>=k(6)) etiquetteME(c,kg(2)+' de crevettes',300,470,44,{z:zoom(T,k(6),.45),coul:BLEU_MX04});
        if(T>=k(13)) etiquetteME(c,'−\u00a0'+gr(500),710,360,62,{z:zoom(T,k(13),.45),coul:ORANGE_MX04});
        if(T>=k(18)) etiquetteME(c,'reste\u00a0: ?\u00a0g',710,490,58,{z:zoom(T,k(18),.45),coul:VERT_MX04});
        pauseDefiMx04(c,T,S.pz,S.co-.2,170);
        pecheurMx04(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : 750 g de poisson sur le plateau ; combien pour 1 kg ? ; la réponse : de 750 à 1 000, il manque 250 g */
        portMx04(c,T,{deco:false}); const enR=T>=S.r2, q=i=>K('06-question',i), r=i=>K('06b-reponse',i);
        pecheurMx04(c,10,700,1.1,{T});
        const yP=balancePosteMx04(c,310,690,1,{txt:T>=q(4)?gr(750):'',lueur:!enR&&T>=q(3)&&T<q(4)?1:0});
        poissonMx04(c,310,yP-30,190,'#faa2c1','#fff0f6',1);
        if(T>=q(4)) etiquetteME(c,gr(750),310,480,48,{z:zoom(T,q(4),.45),coul:ROSE_MX04});
        if(!enR){ if(T>=q(14)) etiquetteME(c,`pour 1${NB}kg\u00a0?`,300,300,54,{z:zoom(T,q(14),.45),coul:BLEU_MX04}); }
        else {
          ligneMx04(c,[[kg(1),r(2),BLEU_MX04],[' = ',r(4)],[gr(M(1000)),r(5),VERT_MX04]],300,110,48,T);
          friseMx04(c,T,170,430,320,'750',M(1000),r(8),r(12),r(14),'',36);
          if(T>=r(15)) etiquetteME(c,'il manque '+gr(250),300,215,40,{z:zoom(T,r(15),.45),coul:ORANGE_MX04}); }
        return; }

      if(T>=A['05-ajouter']){ /* Malo à son étal (25/12, A2 : il est là, à droite) : 3 kg de thon et 2 kg de dorade : 3 + 2 = 5 kg en tout */
        portMx04(c,T,{deco:false,etal:true,etalX1:900}); const k=i=>K('05-ajouter',i);
        ligneMx04(c,[[kg(3),k(11),BLEU_MX04],[' + ',k(11)+.3],[kg(2),k(13),ROSE_MX04],[' = ',k(14)],[kg(5),k(14),VERT_MX04]],528,90,74,T);
        if(T>=k(17)) etiquetteME(c,'en tout',528,195,52,{z:zoom(T,k(17),.45),coul:VERT_MX04});
        if(T>=k(2)-.2) poissonMx04(c,330,465,330,'#495057','#ced4da',1);
        if(T>=k(5)) ecrire(c,'thon',330,360,52*zoom(T,k(5),.4),FONCE_MX04);
        if(T>=k(2)) etiquetteME(c,kg(3),330,620,60,{z:zoom(T,k(2),.45),coul:BLEU_MX04});
        if(T>=k(7)-.2) poissonMx04(c,700,480,230,'#f783ac','#fff0f6',-1);
        if(T>=k(10)) ecrire(c,'dorade',700,360,52*zoom(T,k(10),.4),FONCE_MX04);
        if(T>=k(7)) etiquetteME(c,kg(2),700,620,60,{z:zoom(T,k(7),.45),coul:ROSE_MX04});
        pecheurMx04(c,1055,700,1.1,{T,flip:true});
        return; }

      if(T>=S.r1){ /* réponse 1 : 1 kg = 1 000 g ; 1 000 − 400 ; il reste 600 g */
        portMx04(c,T,{deco:false}); const r=i=>K('04b-reponse',i);
        pecheurMx04(c,10,700,1.1,{T});
        sacFarineMx04(c,310,690,150,190);
        ligneMx04(c,[[kg(1),r(2),BLEU_MX04],[' = ',r(4)],[gr(M(1000)),r(5),VERT_MX04]],300,120,50,T);
        ligneMx04(c,[[M(1000),r(7)],[' − ',r(7)+.3],['400',r(9),ORANGE_MX04]],300,215,54,T);
        ligneMx04(c,[['il reste ',r(12)],[gr(600),r(13),VERT_MX04]],300,310,50,T);
        return; }

      if(T>=S.q1){ /* question 1 : un sac de 1 kg de farine ; on en prend 400 g ; combien reste-t-il ? */
        portMx04(c,T,{deco:false}); const q=i=>K('04-question',i);
        pecheurMx04(c,10,700,1.1,{T});
        if(T>=q(2)-.2) sacFarineMx04(c,310,690,150,190,{lueur:T>=q(2)&&T<q(8)?1:0});
        if(T>=q(4)) etiquetteME(c,kg(1),310,445,50,{z:zoom(T,q(4),.45),coul:BLEU_MX04});
        if(T>=q(11)) etiquetteME(c,'−\u00a0'+gr(400),300,325,54,{z:zoom(T,q(11),.45),coul:ORANGE_MX04});
        if(T>=q(14)) rondNombreE(c,'?',300,200,54,{z:zoom(T,q(14),.5),coul:ORANGE_MX04});
        return; }

      if(T>=A['03-soustraire']){ /* les poissons = le plein − le panier : 1 000 − 300 = 700 ; 700 g */
        portMx04(c,T,{deco:false}); const k=i=>K('03-soustraire',i);
        ligneMx04(c,[['poissons',k(1),VERT_MX04],[' = ',k(2)],['plein',k(4),BLEU_MX04],[' − ',k(5)],['panier',k(7),ORANGE_MX04]],600,70,60,T);
        ligneMx04(c,[[M(1000),k(8)],[' − ',k(8)+.3],['300',k(10)],[' = ',k(12)],['700',k(12),VERT_MX04]],600,175,80,T);
        panierMx04(c,300,560,200,115,{plein:true,lueur:T>=k(4)&&T<k(5)?1:0});
        if(T>=k(5)) ecrire(c,'−',470,500,90*zoom(T,k(5),.4),FONCE_MX04);
        if(T>=k(7)) panierMx04(c,620,560,200,115,{plein:false,lueur:T<k(8)?1:0});
        if(T>=k(12)){ ecrire(c,'=',780,500,90*zoom(T,k(12),.4),FONCE_MX04); poissonMx04(c,950,532,160,'#74c0fc','#e7f5ff',-1); poissonMx04(c,960,497,145,'#faa2c1','#fff0f6',1); poissonMx04(c,945,464,130,'#adb5bd','#f1f3f5',-1); }
        if(T>=k(17)) etiquetteME(c,gr(700),950,630,62,{z:zoom(T,k(17),.45),coul:VERT_MX04,lueur:1});
        etiquetteME(c,gr(M(1000)),300,630,50,{coul:BLEU_MX04});
        if(T>=k(7)) etiquetteME(c,gr(300),620,630,50,{coul:ORANGE_MX04});
        pecheurMx04(c,10,700,1.05,{T});
        return; }

      if(T>=A['02-plein-vide']){ /* le panier plein : 1 kg = 1 000 g ; le panier vide : 300 g */
        portMx04(c,T,{deco:false}); const k=i=>K('02-plein-vide',i);
        pecheurMx04(c,10,700,1.1,{T});
        const y1=balancePosteMx04(c,380,690,1.2,{txt:T>=k(6)?kg(1):''});
        panierMx04(c,380,y1,220,120,{plein:true,lueur:T>=k(1)&&T<k(6)?1:0});
        if(T>=k(2)) ecrire(c,'plein',380,150,60*zoom(T,k(2),.4),BLEU_MX04);
        ligneMx04(c,[[kg(1),k(6),BLEU_MX04],[' = ',k(8)],[gr(M(1000)),k(9),VERT_MX04]],380,245,56,T);
        if(T>=k(11)-.2){ const y2=balancePosteMx04(c,840,690,1.2,{txt:T>=k(15)?gr(300):''}); panierMx04(c,840,y2,220,120,{plein:false,lueur:T>=k(11)&&T<k(15)?1:0}); }
        if(T>=k(13)) ecrire(c,'vide',840,150,60*zoom(T,k(13),.4),ORANGE_MX04);
        if(T>=k(15)) etiquetteME(c,gr(300),840,250,56,{z:zoom(T,k(15),.45),coul:ORANGE_MX04});
        return; }

      /* le port de Saint-Pierre : les montagnes, la barque, la tortue ; Malo, son panier de poissons, la balance ; le crabe sur le quai */
      const k=i=>K('01-situation',i);
      portMx04(c,T);
      ligneMx04(c,[['Malo',k(1),ROSE_MX04],['\u00a0: pêcheur',k(4),'#0b7285']],640,55,58,T);
      ligneMx04(c,[['au port de Saint-Pierre,',k(6)],[' à La Réunion',k(11)]],640,122,44,T,'#1864ab');
      const yP=balancePosteMx04(c,480,640,1,{lueur:T>=k(13)&&T<k(15)+.8?1:0});
      panierMx04(c,480,yP,190,100,{plein:true,lueur:T>=k(15)&&T<k(16)+.6?1:0});
      crabeMx04(c,960,650,.9,T);
      pecheurMx04(c,130,700,1.6,{T});
    } });
};
