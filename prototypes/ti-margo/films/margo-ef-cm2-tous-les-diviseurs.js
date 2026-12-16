/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 03 : « Les gymnastes » (micro entier_diviseurs_tous), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-tous-les-diviseurs-short.json.
   16 gymnastes en rangs tous égaux. Q : combien de façons (un seul rang de 16 compte aussi) ? A 4, B 3, C 5 → C.
   Réponse : les paires 1 – 16, 2 – 8, 4 – 4 (chacune avec ses rangs en petit) ; 1, 2, 4, 8, 16 : 5 façons ; ✗ B 1 et 16 oubliés ; ✗ A un diviseur oublié.
   À toi : et avec 18 gymnastes ? Dessins propres à l'épisode (suffixe EF03). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] */
function formuleEF03(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=1000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Le gymnase : mur, espaliers, praticable bleu */
function gymnaseEF03(c){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,900); c.fillStyle='#e8c39e'; c.fillRect(-200,560,1456,300);
  c.strokeStyle='#a9744f'; c.lineWidth=6; for(const x0 of [40,880]){ c.beginPath(); c.moveTo(x0,40); c.lineTo(x0,540); c.moveTo(x0+120,40); c.lineTo(x0+120,540); c.stroke();
    c.lineWidth=4; for(let y=70;y<540;y+=44){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+120,y); c.stroke(); } c.lineWidth=6; }
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-40,500,1136,120,10); c.fill(); }
/* Une GYMNASTE en justaucorps, bras levés : (x, y) = les pieds ; s = 1 → 80 px de haut */
function gymEF03(c,x,y,s=1,coul='#e64980',T=0){ c.save(); c.translate(x,y); c.scale(s,s); const PEAU=['#f1c27d','#c68642','#e0ac69','#8d5524'][Math.abs(Math.round(x*7+y))%4];
  c.strokeStyle=PEAU; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-5,-30); c.lineTo(-8,0); c.moveTo(5,-30); c.lineTo(8,0);
  const b=.1*Math.sin(T*4+x*.1); c.moveTo(-8,-58); c.lineTo(-20,-84-b*20); c.moveTo(8,-58); c.lineTo(20,-84+b*20); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-11,-62,22,36,8); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-72,10,0,7); c.fill(); c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-75,10,Math.PI,2*Math.PI); c.fill(); c.restore(); }
/* Des rangs en petit : r rangs de n (têtes rondes), coin haut gauche (x, y), pas p */
function rangsEF03(c,x,y,r,n,p,coul,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); for(let j=0;j<r;j++) for(let i=0;i<n;i++){ c.fillStyle=coul; c.beginPath(); c.arc(x+i*p,y+j*p,p*.36,0,7); c.fill(); } c.restore(); }

FILMS['tous-les-diviseurs']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.07,'01-question':15.93,'01b-reponse':13.08,'02-commentaire':6.58,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tPour0=m0('Pour'), tSeize0=m0('seize'), tRangs0=m0('rangs');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tUnQ=mq('Un'), tSeizeQ=mq('seize');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tUn=mr('Un'), tSeize=mr('seize'), tDeux=mr('deux'), tHuit=mr('huit'), tQuatre=mr('quatre'), tQuatreb=mr('quatre',2),
    tL1=mr('Un',2), tL2=mr('deux',2), tL4=mr('quatre',3), tL8=mr('huit',2), tL16=mr('seize',2), tCinq=mr('cinq'), tFacons=mr('façons'), tB=mr('B'), tA=mr('A');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t18C=mc('dix-huit'), tCombienC=mc('combien'), tRepondsC=mc('Réponds');
  const finTitre=tPour0-.08;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  const XG=528, COUL=['#e64980','#7048e8','#1c7ed6','#f08c00'];
  /* 16 (ou 18) places en désordre sur le praticable */
  const places=n=>{ const l=[]; for(let k=0;k<n;k++){ const i=k%6, j=Math.floor(k/6), a=Math.sin(k*12.9898)*43758.5453;
    l.push([150+i*150+((a-Math.floor(a))-.5)*60+(j%2)*60,300+j*105]); } return l; };
  const p16=places(16), p18=places(18);

  function dessiner(T){ const c=tab.c; tab.effacer(); gymnaseEF03(c);
    if(T<q){ /* l'accroche */
      p16.forEach((p,k)=>gymEF03(c,p[0],p[1],1,COUL[k%4],T));
      if(T>=tSeize0) etiquetteME(c,'16 gymnastes',XG,80,60,{z:zoom(T,tSeize0,.45),coul:VERT,lueur:1});
      if(T>=tRangs0) etiquetteME(c,'en rangs tous égaux',XG,660,50,{z:zoom(T,tRangs0,.45),coul:ORANGE});
      tab.maj(); return; }
    if(T>=com){ /* à toi : 18 gymnastes */
      p18.forEach((p,k)=>gymEF03(c,p[0],p[1]-20,1,COUL[k%4],T));
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,80,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=t18C) etiquetteME(c,'18 gymnastes',700,80,56,{z:zoom(T,t18C,.45),coul:BLEU});
      if(T>=tCombienC) etiquetteME(c,`combien de façons${NBSP}?`,XG,660,52,{z:zoom(T,tCombienC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    c.fillStyle='rgba(255,255,255,.78)'; c.beginPath(); c.roundRect(20,140,1016,T<r?440:560,24); c.fill();
    if(T<r){ /* la question : un seul rang de 16, une seule file */
      etiquetteME(c,'16 gymnastes',XG,80,60,{coul:VERT});
      if(T<tUnQ) p16.forEach((p,k)=>gymEF03(c,p[0],p[1]-78,.85,COUL[k%4],T));
      if(T>=tUnQ){ for(let i=0;i<16;i++) gymEF03(c,80+i*48,300,.62,COUL[i%4],T); ecrire(c,'un seul rang',420,360,44,'#495057'); }
      if(T>=tUnQ+.6){ for(let j=0;j<16;j++){ c.fillStyle=COUL[j%4]; c.beginPath(); c.arc(930,165+j*25,10,0,7); c.fill(); } }
      if(T>=tCombienQ) etiquetteME(c,`combien de façons${NBSP}?`,420,500,52,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* la réponse : les paires, chacune avec ses rangs */
    const lignes=[[tUn,tSeize,'1 – 16',1,16,180],[tDeux,tHuit,'2 – 8',2,8,275],[tQuatre,tQuatreb,'4 – 4',4,4,375]];
    lignes.forEach(([t0,t1,txt,rr,nn,y],k)=>{ if(T<t0) return; formuleEF03(c,T,[[t0,txt.split(' – ')[0]],[t1,' – '+txt.split(' – ')[1]]],150,y,54,{coul:COUL[k+1]});
      if(T>=t1) rangsEF03(c,300,y-(rr-1)*14,rr,nn,rr===1?42:28,COUL[k+1],zoom(T,t1,.3)); });
    formuleEF03(c,T,[[tL1,'1, '],[tL2,'2, '],[tL4,'4, '],[tL8,'8, '],[tL16,'16'],[tCinq,` : 5 façons`]],XG,482,52,{lueur:T>=tFacons&&T<tB?1:0});
    if(T>=tB) etiquetteME(c,'✗ B : 1 et 16 oubliés',XG,575,38,{z:zoom(T,tB,.45),coul:ROUGE});
    if(T>=tA) etiquetteME(c,'✗ A : un diviseur oublié',XG,650,38,{z:zoom(T,tA,.45),coul:ROUGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de façons'),qd(`de les ranger${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('1, 2, 4, 8, 16',[tL1,tL2,tL4,tL8,tL16]),phraseE(`5 façons${NBSP}!`,[tCinq,tFacons])];

  poserMiniature(outils,q-.3,`Combien<br>de façons${NBSP}?`,ardoiseMini([['16 gymnastes','#ffd43b'],['en rangs égaux']]));
  return { clips,FIN,titre:'Les gymnastes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['3',tq('B'),tq('trois')],['5',tq('C'),tq('cinq')]],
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
      else if(T<com){ (T>=tFacons&&T<tB)?g.fier():g.montre(); }
      else if(T<f){ T<tRepondsC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
