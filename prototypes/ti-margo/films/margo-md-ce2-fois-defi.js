/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 20 : « Les points du championnat » (micro ce2_multiplication_defi), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-defi-short.json.
   Une victoire rapporte 3 points, un match nul 1 point. Sept victoires et deux matchs nuls : combien de points ? A 21, B 9, C 23 → C.
   Réponse : 7 × 3 = 21 ; 2 × 1 = 2 ; 21 + 2 = 23 points ; 21, c'était sans les matchs nuls (barré d'un trait). Commentaire : 5 victoires, 4 matchs nuls : ?
   Dessins propres à l'épisode (suffixe Md20). Ceinture blanche.
   ============================================================ */

/* Un ballon de foot : (x, y), r ; bord la couleur de l'anneau (vert = victoire, gris = nul) */
function ballonMd20E(c,x,y,r,{z=1,bord=null,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,0,r*1.4,0,7); c.fill(); }
  if(bord){ c.strokeStyle=bord; c.lineWidth=r*.22; c.beginPath(); c.arc(0,0,r*1.16,0,7); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,r*.07); c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  const pent=(cx,cy,rr,a0)=>{ c.beginPath(); for(let i=0;i<5;i++){ const a=a0+i*2*Math.PI/5; c[i?'lineTo':'moveTo'](cx+Math.cos(a)*rr,cy+Math.sin(a)*rr); } c.closePath(); c.fill(); };
  c.fillStyle='#343a40'; pent(0,0,r*.34,-Math.PI/2);
  for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5+Math.PI/5; c.save(); c.beginPath(); c.arc(0,0,r*.97,0,7); c.clip(); pent(Math.cos(a)*r*.86,Math.sin(a)*r*.86,r*.3,a); c.restore(); }
  c.restore(); }
/* Le vestiaire : mur, casiers, banc */
function vestiaireMd20E(c){ c.fillStyle='#dbe4ff'; c.fillRect(-200,-200,1456,1120);
  for(let k=0;k<8;k++){ const x=-40+k*145; c.fillStyle=k%2?'#4c6ef5':'#5c7cfa'; c.fillRect(x,40,130,520); c.strokeStyle='#364fc7'; c.lineWidth=4; c.strokeRect(x,40,130,520);
    c.fillStyle='#364fc7'; for(const yy of [90,110,130]) c.fillRect(x+30,yy,70,8); c.fillStyle='#ced4da'; c.fillRect(x+100,300,12,40); }
  c.fillStyle='#8a5a2b'; c.fillRect(-200,600,1456,30); c.fillStyle='#5c3a1a'; for(const x of [60,500,940]) c.fillRect(x,630,24,80);
  c.fillStyle='#adb5bd'; c.fillRect(-200,700,1456,300); }
/* Le tableau des points : (x, y) le centre, w, h */
function panneauPointsMd20E(c,x,y,w,h,{z=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,18); c.fill(); c.stroke(); c.restore(); }
/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd20E(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }

/* Un trait rouge qui barre un calcul sans le cacher */
function barreMd20E(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['fois-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.385,'01-question':15.15,'01b-reponse':11.575,'02-commentaire':7.165,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tDans0=m0('Dans'), tVict0=m0('victoire'), tTrois0=m0('trois'), tPoints0=m0('points'), tMatch0=m0('match'), tUn0=m0('un',2), tPoint0=m0('point');
  const mq=(w,k=1)=>mot('01-question',w,k), tSeptQ=mq('sept'), tVictQ=mq('victoires'), tDeuxQ=mq('deux'), tMatchsQ=mq('matchs'), tNulsQ=mq('nuls'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tSeptR=mr('Sept'), tF1=mr('fois'), tT1=mr('trois'), t21=mr('vingt'), tUn1=mr('un'),
    tDeuxR=mr('Deux'), tF2=mr('fois',2), tUn2=mr('un',2), tDeuxR2=mr('deux',2), t23=mr('Vingt-trois'), tPointsR=mr('points'), t21b=mr('Vingt',2), tSans=mr('sans'), tNulsR=mr('nuls');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tCinqC=mc('cinq'), tQuatreC=mc('quatre'), tNulsC=mc('nuls'), tCombienC=mc('combien'), tReponds=mc('Réponds');
  const finTitre=tDans0-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 5 victoires, 4 matchs nuls */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      for(let k=0;k<5;k++){ const t=tCinqC+k*.08; if(T>=t) ballonMd20E(c,95+k*115,260,48,{z:zoom(T,t,.4),bord:'#40c057'}); }
      if(T>=tCinqC) ecrire(c,'5 victoires',665,260,54*Math.min(1.04,zoom(T,tCinqC,.4)),'#8ce99a','left');
      for(let k=0;k<4;k++){ const t=tQuatreC+k*.08; if(T>=t) ballonMd20E(c,95+k*115,430,48,{z:zoom(T,t,.4),bord:'#adb5bd'}); }
      if(T>=tQuatreC) ecrire(c,'4 nuls',665,430,54*Math.min(1.04,zoom(T,tQuatreC,.4)),'#dee2e6','left');
      if(T>=tCombienC) ecrire(c,`combien de points${NBSP}?`,528,600,70*Math.min(1.04,zoom(T,tCombienC,.4)),CRAIE.jaune);
      tab.maj(); return; }

    if(T>=r){ /* la réponse, sur un tableau OPAQUE */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      formuleMd20E(c,T,528,110,['7','×','3','=','21'],[tSeptR,tF1,tT1,t21,t21],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#8ce99a']);
      formuleMd20E(c,T,528,250,['2','×','1','=','2'],[tDeuxR,tF2,tUn2,tDeuxR2,tDeuxR2],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#dee2e6']);
      formuleMd20E(c,T,528,400,['21','+','2','=','23'],[t23,t23,t23,t23,t23],104,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tPointsR&&T<t21b) etiquetteME(c,'23 points',528,560,64,{z:zoom(T,tPointsR,.45),coul:'#2b8a3e',lueur:1});
      if(T>=t21b){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(108,508,840,104,24); c.fill();
        const X=formuleMd20E(c,T,528,560,['21',':','sans les nuls'],[t21b,tSans,tNulsR],84,[CRAIE.faux,CRAIE.blanc,CRAIE.blanc]);
        barreMd20E(c,X[0],560,111,entreE(T,tNulsR+.2,tNulsR+.7)); }
      tab.maj(); return; }

    vestiaireMd20E(c);
    if(T<q){ /* l'accroche : le tableau des points dans le vestiaire */
      panneauPointsMd20E(c,528,330,880,380,{z:entreE(T,tVict0-.4,tVict0)});
      if(T>=tVict0){ ballonMd20E(c,180,250,52,{z:zoom(T,tVict0,.4),bord:'#40c057'}); ecrire(c,'victoire',270,250,64*Math.min(1.04,zoom(T,tVict0,.4)),'#2b8a3e','left'); }
      if(T>=tTrois0) ecrire(c,'3 points',940,250,70*Math.min(1.08,zoom(T,tTrois0,.4)),'#212529','right');
      if(T>=tMatch0){ ballonMd20E(c,180,420,52,{z:zoom(T,tMatch0,.4),bord:'#adb5bd'}); ecrire(c,'match nul',270,420,64*Math.min(1.04,zoom(T,tMatch0,.4)),'#495057','left'); }
      if(T>=tUn0) ecrire(c,'1 point',940,420,70*Math.min(1.08,zoom(T,tUn0,.4)),'#212529','right');
      tab.maj(); return; }

    /* la question : 7 victoires, 2 matchs nuls */
    panneauPointsMd20E(c,528,330,940,560);
    for(let k=0;k<7;k++){ const t=tSeptQ+k*.1; if(T<t) continue; ballonMd20E(c,140+(k%4)*150,k<4?140:270,54,{z:zoom(T,t,.4),bord:'#40c057'}); }
    if(T>=tVictQ) ecrire(c,'7 victoires',560,270,58*Math.min(1.04,zoom(T,tVictQ,.4)),'#2b8a3e','left');
    for(let k=0;k<2;k++){ const t=tDeuxQ+k*.1; if(T<t) continue; ballonMd20E(c,140+k*150,430,54,{z:zoom(T,t,.4),bord:'#adb5bd'}); }
    if(T>=tMatchsQ) ecrire(c,'2 matchs nuls',440,430,58*Math.min(1.04,zoom(T,tMatchsQ,.4)),'#495057','left');
    if(T>=tCombienQ) etiquetteME(c,`combien de points${NBSP}?`,528,660,56,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[(qd.saute(3),phraseE('Mon équipe a',[mq('Mon'),mq('équipe'),mq('a')])),phraseE('7 victoires',[tSeptQ,tVictQ]),phraseE('et 2 matchs nuls.',[mq('et'),tDeuxQ,tMatchsQ,tNulsQ]),(qd.saute(6),qd(`Combien de points${NBSP}?`))];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`21 + 2 = 23${NBSP}points`,[t23,t23,t23,t23,tPointsR])];

  poserMiniature(outils,q-.3,'Combien<br>de points&nbsp;?',ardoiseMini([['7 victoires','#8ce99a'],['2 nuls'],['= ?']]));
  return { clips,FIN,titre:'Les points du championnat',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['21',tq('A'),tq('un')],['9',tq('B'),tq('neuf')],['23',tq('C'),tq('vingt-trois')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=t23&&T<t21b?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
