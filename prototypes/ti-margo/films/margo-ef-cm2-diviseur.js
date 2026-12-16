/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 02 : « Les rangs de manchots » (micro entier_diviseur), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-diviseur-short.json.
   Sur la banquise, 54 manchots vont plonger en rangs tous complets. Q : des rangs de combien ? A 8, B 9, C 5 → B (9 × 6 = 54 : 6 rangs de 9) ;
   ✗ A 54 ÷ 8 = 6, reste 6 ; ✗ C 54 ÷ 5 = 10, reste 4 (le reste en rouge). À toi : 4 est-il un diviseur de 54 ?
   Dessins propres à l'épisode (suffixe EF02). Ceinture blanche.
   ============================================================ */

/* Une étiquette à plusieurs lignes centrées */
function etiquetteLignesEF02(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Une formule dans un carton, qui se construit morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] */
function formuleEF02(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=1000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* La banquise : ciel, mer, glace */
function banquiseEF02(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,900); c.fillStyle='#1971c2'; c.fillRect(-200,150,1456,80);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-200,200); c.lineTo(300,180); c.lineTo(700,196); c.lineTo(1256,176); c.lineTo(1256,900); c.lineTo(-200,900); c.closePath(); c.fill();
  c.strokeStyle='#a5d8ff'; c.lineWidth=3; for(const [x,y] of [[80,640],[620,660],[930,620]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+90,y+8); c.stroke(); } }
/* Un MANCHOT de face : (x, y) = le bas des pattes ; s = 1 → 64 px de haut */
function manchotEF02(c,x,y,s=1,T=0){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(.05*Math.sin(T*3+x*.07));
  c.fillStyle='#f08c00'; c.beginPath(); c.ellipse(-8,-2,8,4,0,0,7); c.ellipse(8,-2,8,4,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-30,20,28,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-26,13,21,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-56,13,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(0,-46,8,4,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-58,3,0,7); c.arc(5,-58,3,0,7); c.fill();
  c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(-3,-52); c.lineTo(3,-52); c.lineTo(0,-46); c.closePath(); c.fill(); c.restore(); }

FILMS['diviseur']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.0,'01-question':13.7,'01b-reponse':14.06,'02-commentaire':7.78,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tBanq0=m0('banquise'), t540=m0('Cinquante-quatre'), tRangs0=m0('rangs');
  const mq=(w,k=1)=>mot('01-question',w,k), tRangsQ=mq('rangs'), tCombienQ=mq('combien'), tSeulQ=mq('seul');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tNeuf=mr('Neuf'), tFois=mr('fois'), tSix=mr('six'), t54=mr('cinquante-quatre'), tSix2=mr('six',2), tRangsR=mr('rangs'),
    tDeR=mr('de'), tNeuf2=mr('neuf',2), tAucun=mr('aucun'), tParH=mr('Par'), tHuit=mr('huit'), tSix3=mr('six',3), tParC=mr('Par',2), tCinq=mr('cinq'), tQuatre=mr('quatre');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tQuatreC=mc('quatre'), t54C=mc('cinquante-quatre'), tOuiC=mc('Oui'), tRepondsC=mc('Réponds');
  const finTitre=tJe0-.08;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  /* la foule : 54 places en désordre (grille 9 × 6 secouée), et les rangs : 6 rangs de 9 */
  const foule=[], rangs=[]; for(let j=0;j<6;j++) for(let i=0;i<9;i++){ const k=j*9+i, a=Math.sin(k*12.9898)*43758.5453, b=Math.sin(k*78.233)*12345.678;
    foule.push([150+i*92+((a-Math.floor(a))-.5)*56,250+j*58+((b-Math.floor(b))-.5)*30]); rangs.push([150+i*70,250+j*64]); }
  const XG=1056/2;

  function dessiner(T){ const c=tab.c; tab.effacer(); banquiseEF02(c);
    const enR=T>=r&&T<com, u=enR?entreE(T,tNeuf,tRangsR):0, e=u*u*(3-2*u);
    foule.forEach((p,k)=>{ const g=rangs[k]; const x=p[0]+(g[0]-p[0])*e, y=p[1]+(g[1]-p[1])*e; manchotEF02(c,x,y+30,1,T); });
    if(enR&&T>=tSix2){ const j=Math.min(6,Math.floor((T-tSix2)/.15)+1); c.save(); c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=5;
      for(let k=0;k<j;k++){ c.beginPath(); c.roundRect(118,250+k*64-35,624,60,18); c.stroke(); } c.restore(); }
    if(T<q){ /* l'accroche */
      if(T>=tBanq0) etiquetteME(c,'la banquise',250,80,54,{z:zoom(T,tBanq0,.45),coul:BLEU});
      if(T>=t540) etiquetteME(c,'54 manchots',760,80,58,{z:zoom(T,t540,.45),coul:VERT,lueur:1});
      if(T>=tRangs0) etiquetteME(c,'en rangs tous complets',XG,650,50,{z:zoom(T,tRangs0,.45),coul:ORANGE});
      tab.maj(); return; }
    if(T>=com){ /* à toi */
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,190,80,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=t54C) etiquetteME(c,'54',XG,80,62,{z:zoom(T,t54C,.45),coul:BLEU});
      if(T>=tOuiC) etiquetteME(c,`oui ou non${NBSP}?`,860,80,50,{z:zoom(T,tOuiC,.45),coul:VERT});
      if(T>=tQuatreC) etiquetteME(c,`4 est-il un diviseur de 54${NBSP}?`,XG,650,48,{z:zoom(T,tQuatreC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    if(!enR){ etiquetteME(c,'54 manchots',XG,80,58,{coul:VERT});
      if(T>=tCombienQ) etiquetteME(c,`rangs de combien${NBSP}?`,XG,650,54,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* la réponse : 9 × 6 = 54, 6 rangs de 9 ; puis les restes de 8 et de 5 */
    formuleEF02(c,T,[[tNeuf,'9'],[tFois,' × '],[tSix,'6'],[t54,' = '],[t54,'54']],XG,80,64,{lueur:T>=t54&&T<tParH?1:0});
    if(T>=tSix2) etiquetteLignesEF02(c,['6 rangs','de 9'],905,410,50,{z:zoom(T,tSix2,.45),coul:VERT,lueur:T<tParH?1:0});
    if(T>=tParH) formuleEF02(c,T,[[tParH,'✗ 54 ÷ 8 = 6, '],[tSix3,'reste 6',ROUGE]],270,652,40,{maxW:500});
    if(T>=tParC) formuleEF02(c,T,[[tParC,'✗ 54 ÷ 5 = 10, '],[tQuatre,'reste 4',ROUGE]],790,652,40,{maxW:500});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Des rangs de combien'),qd('de manchots, pour'),qd(`qu'aucun ne reste seul${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('9 × 6 = 54',[tNeuf,tFois,tSix,t54,t54]),phraseE('6 rangs de 9',[tSix2,tRangsR,tDeR,tNeuf2])];

  poserMiniature(outils,q-.3,`Des rangs<br>de combien${NBSP}?`,ardoiseMini([['54 manchots','#ffd43b'],['8, 9 ou 5 ?']]));
  return { clips,FIN,titre:'Les rangs de manchots',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['8',tq('A'),tq('huit')],['9',tq('B'),tq('neuf')],['5',tq('C'),tq('cinq')]],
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
      else if(T<com){ (T>=tSix2&&T<tParH)?g.fier():g.montre(); }
      else if(T<f){ T<tRepondsC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
