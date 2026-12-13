/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 52 : « Les combats de judo » (micro ce2_duree_defi), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-duree-defi-short.json.
   3 combats de 4 min et 2 pauses de 3 min : A 14 min, B 18 min, C 7 min → B (3 × 4 = 12, 2 × 3 = 6, 12 + 6 = 18 min).
   La journée en une bande : combat, pause, combat, pause, combat (1 min = même longueur partout). Commentaire : 1 tour de piste = 2 min ; combien de tours en 1 h ?
   Dessins propres (suffixe Dd52). Ceinture blanche.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd52E(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
  horlogeDO(c,x,y,r,{...o,vis:{...(o.vis||{}),m:0}}); const z=o.z??1; if(z<=0||v<=0) return;
  let nm=o.nm??null; if(o.h!=null) nm=((o.m||0)%60)/5; if(nm==null) return;
  const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); c.lineCap='round';
  const a=(nm%12)/12*2*Math.PI, L=r*.84*Math.min(1,v), lw=r*.045, lu=Math.min(1,(o.lueur&&o.lueur.m)||0);
  if(lu>0){ c.save(); c.globalAlpha=.55*lu; c.strokeStyle='#ffd43b'; c.lineWidth=lw*3; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
  c.strokeStyle='#f76707'; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*r*.12,Math.cos(a)*r*.12); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill();
  const nb=o.nb||{}, nbr=o.nombres||'tous', n0=(Math.round(nm)%12)||12;
  /* le chiffre montré par la grande aiguille repasse DEVANT elle (sinon elle le cache) */
  if(nbr!=='aucun'&&Math.abs(nm-Math.round(nm))<.45&&!(nb[n0]>.05)&&(nbr==='tous'||n0%3===0)){ const t=(n0%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, tl=r*(nbr==='quarts'?.26:.2);
    c.fillStyle=o.fond||'#fffdf5'; c.beginPath(); c.arc(px,py,tl*.62,0,7); c.fill();
    c.fillStyle='#212529'; c.font=`800 ${Math.round(tl)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n0),px,py+r*.01); } for(const n in nb){ const l=Math.min(1,nb[n]||0); if(l<=.05) continue; const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72;
    c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill();
    c.fillStyle='#c92a2a'; c.font=`800 ${Math.round(r*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),px,py+r*.01); }
  c.restore(); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd52E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un panneau sombre OPAQUE (ardoise) */
function panneauDd52E(c,x,y,w,h){ c.fillStyle='#1f3b2c'; c.strokeStyle='#8d5524'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); c.stroke(); }

/* Le tatami : murs clairs, tapis verts et jaunes */
function tatamiDd52E(c,ySol=430){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120);
  for(let i=0;i<8;i++) for(let j=0;j<5;j++){ c.fillStyle=(i+j)%2?'#94d82d':'#ffe066'; c.fillRect(-200+i*200,ySol+j*100,200,100); }
  c.strokeStyle='rgba(0,0,0,.12)'; c.lineWidth=3; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(-200+i*200,ySol); c.lineTo(-200+i*200,ySol+500); c.stroke(); } }
/* Ti Margo judoka (margouillat vert) : kimono blanc, ceinture jaune */
function margoJudoDd52E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(0,0,70,13,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-96,30,96,8); c.roundRect(4,-96,30,96,8); c.fill();
  c.beginPath(); c.roundRect(-46,-190,92,110,24); c.fill(); c.strokeStyle='#dee2e6'; c.lineWidth=3; c.beginPath(); c.moveTo(-24,-190); c.lineTo(6,-120); c.moveTo(24,-190); c.lineTo(-6,-130); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-48,-112,96,16); c.fillRect(-10,-100,10,34); c.fillRect(4,-100,10,30);
  c.strokeStyle='#f8f9fa'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-170); c.lineTo(-74,-120); c.moveTo(40,-170); c.lineTo(74,-210); c.stroke();
  c.fillStyle='#69db7c'; c.beginPath(); c.arc(-76,-114,12,0,7); c.arc(76,-216,12,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-226,44,36,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-16,-244,12,0,7); c.arc(16,-244,12,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-16,-243,6,0,7); c.arc(16,-243,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-218,14,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Le chronomètre géant (s = secondes de la trotteuse) */
function chronoDd52E(c,x,y,r,s=0){ c.fillStyle='#343a40'; c.fillRect(x-22,y-r-40,44,34); c.beginPath(); c.arc(x,y,r*1.1,0,7); c.fill();
  c.fillStyle='#fffdf5'; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  for(let j=0;j<60;j+=5){ const a=j/60*2*Math.PI; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(x+Math.sin(a)*r*.8,y-Math.cos(a)*r*.8); c.lineTo(x+Math.sin(a)*r*.95,y-Math.cos(a)*r*.95); c.stroke(); }
  const a=s/60*2*Math.PI; c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(a)*r*.85,y-Math.cos(a)*r*.85); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); }
/* La bande de la journée : combats (rouges) et pauses (grises), une minute = pas pixels ; vis(i) → 0..1 */
function bandeDd52E(c,x0,y,h,pas,vis,lueur=()=>0){ const seg=[[4,'combat'],[3,'pause'],[4,'combat'],[3,'pause'],[4,'combat']]; let x=x0;
  seg.forEach(([mn,k],i)=>{ const w=mn*pas, v=Math.min(1,vis(i)||0); if(v>0){ const l=Math.min(1,lueur(i)||0);
      c.fillStyle=k==='combat'?'#e03131':'#adb5bd'; c.beginPath(); c.roundRect(x+3,y,(w-6)*v,h,14); c.fill();
      if(l>0){ c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=10; c.beginPath(); c.roundRect(x-2,y-5,w+4,h+10,16); c.stroke(); }
      if(v>=1){ ecrire(c,`${mn}\u00a0min`,x+w/2,y+h/2,40,k==='combat'?'#fff':'#212529'); ecrire(c,k,x+w/2,y+h+36,36,'#495057'); /* police réduite : marge dans chaque case, mots séparés (correction HD) */ } }
    x+=w; }); }

FILMS['duree-defi']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':6.135,'01-question':17.855,'01b-reponse':11.595,'02-commentaire':8.53,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCest0=m0("C'est"), tJudo0=m0('judo'), tTrois0=m0('trois'), tCombats0=m0('combats');
  const mq=(w,k=1)=>mot('01-question',w,k), tTroisQ=mq('Trois'), t4Q=mq('quatre'), tDeuxQ=mq('deux'), tPausesQ=mq('pauses'), t3Q=mq('trois',2), tEntreQ=mq('entre'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTroisR=mr('Trois'), tFoisR=mr('fois'), t4R=mr('quatre'), t12R=mr('douze'), tDeuxR=mr('Deux'), tFoisR2=mr('fois',2), t3R=mr('trois',2),
    t6R=mr('six'), t12Rb=mr('Douze',2), tPlusR=mr('plus'), t6Rb=mr('six',2), t18R=mr('dix-huit');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tTourC=mc('tour'), tDeuxC=mc('deux'), tCombienC=mc('Combien'), tHeureC=mc('heure'), tReponds=mc('Réponds');
  const finTitre=tCest0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OR='#ffa94d', BLEU='#74c0fc', RG='#ff8787', VE='#8ce99a';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  const sombre=(c,x,y,w,h)=>{ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x,y,w,h,32); c.fill(); };
  const PAS=53, XB=34; /* bande élargie : 45 → 999 px dans le panneau 30 → 1030 */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un tour de piste en 2 min ; combien de tours en 1 h ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zz(T,tToiC),coul:'#e67700'});
      if(T>=tTourC){ c.strokeStyle='#e8590c'; c.lineWidth=60; c.beginPath(); c.roundRect(200,170,660,240,120); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.roundRect(200,170,660,240,120); c.stroke();
        c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(235,205,590,170,85); c.fill(); }
      if(T>=tDeuxC){ sombre(c,150,460,760,110); ligneDd52E(c,T,530,516,[['1 tour',tTourC,BL],['=',tDeuxC,BL],[MIN(2),tDeuxC,JA]],72,700); }
      if(T>=tCombienC){ sombre(c,150,590,760,110); ligneDd52E(c,T,530,646,[['?',tCombienC,RG],['tours',tCombienC+.5,BL],['en',tHeureC,BL],[H(1),tHeureC,JA]],72,700); }
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : le tatami, Ti Margo judoka, le chronomètre */
      tatamiDd52E(c,430);
      margoJudoDd52E(c,300,680,1.9);
      chronoDd52E(c,780,250,150,(T*8)%60);
      if(T>=tJudo0) etiquetteME(c,'judo',300,90,62,{z:zz(T,tJudo0),coul:'#212529'});
      if(T>=tTrois0) etiquetteME(c,'3 combats',780,520,62,{z:zz(T,tTrois0),coul:'#c92a2a',lueur:1});
      tab.maj(); return; }
    /* question et réponse : la bande de la journée en bas, sur un panneau clair */
    tatamiDd52E(c,520);
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(30,470,1000,230,30); c.fill(); c.stroke();
    const vis=i=>enR?1:i%2===0?U(T,t4Q-.3+i*.25,t4Q+.4+i*.25):U(T,t3Q-.3+i*.2,t3Q+.4+i*.2);
    const lu=i=>enR?(i%2===0?(T>=tTroisR&&T<tDeuxR?1:0):(T>=tDeuxR&&T<t12Rb?1:0)):0;
    bandeDd52E(c,XB+12,520,90,PAS,vis,lu);
    if(!enR){ if(T>=tTroisQ){ sombre(c,90,60,880,110); ligneDd52E(c,T,530,116,[['3 combats',tTroisQ,BL],['de',t4Q,BL],[MIN(4),t4Q,OR]],70,840); }
      if(T>=tDeuxQ){ sombre(c,90,200,880,110); ligneDd52E(c,T,530,256,[['2 pauses',tDeuxQ,BL],['de',t3Q,BL],[MIN(3),t3Q,BLEU]],70,840); }
      if(T>=tCombienQ) etiquetteME(c,'? en tout',530,400,56,{z:zz(T,tCombienQ),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    sombre(c,90,40,880,400);
    ligneDd52E(c,T,530,110,[['3',tTroisR,JA],['×',tFoisR,BL],['4',t4R,OR],['=',t12R,BL],[MIN(12),t12R,'#ff8787']],76,820);
    if(T>=tDeuxR) ligneDd52E(c,T,530,220,[['2',tDeuxR,JA],['×',tFoisR2,BL],['3',t3R,BLEU],['=',t6R,BL],[MIN(6),t6R,'#ced4da']],76,820);
    if(T>=t12Rb){ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(170,290,720,120,30); c.fill();
      ligneDd52E(c,T,530,352,[['12',t12Rb,'#fff'],['+',tPlusR,'#fff'],['6',t6Rb,'#fff'],['=',t18R,'#fff'],[MIN(18),t18R,'#fff']],80,680); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Trois combats de quatre'),qd('minutes, et deux pauses'),qd('de trois minutes entre'),qd('eux. Combien de temps'),qd(`en tout${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE(MIN(18),[t18R])];

  poserMiniature(outils,tCombienQ+.5,`Combien de temps<br>en tout${NBSP}?`,ardoiseMini([[`3 combats de ${MIN(4)}`,'#ff8787'],[`2 pauses de ${MIN(3)}`],['? min']]));
  return { clips,FIN,titre:'Les combats de judo',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[MIN(14),tq('A'),tq('minutes',3)],[MIN(18),tq('B'),tq('minutes',4)],[MIN(7),tq('C'),tq('minutes',5)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=t18R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
