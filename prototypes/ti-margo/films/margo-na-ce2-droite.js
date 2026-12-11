/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 06 : « Le 5 000 mètres »
   (micro ce2_entier_droite), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-droite-short.json.
   Ma course : une droite de 0 à 5 000 en 10 pas. Je suis au 6e trait : A 600, B 3 000, C 2 500 → B.
   Réponse : 10 pas de 500 font 5 000 ; je compte 500, 1 000, 1 500, 2 000, 2 500, 3 000. Commentaire : le 8e trait ?
   Seules les graduations dites sont écrites. Ceinture blanche. Dessins propres à l'épisode (suffixe Na06).
   ============================================================ */

/* TI MARGO qui court (dessin 2D, de profil vers la droite) : (x, yBas), s (≈ 210 px de haut à s = 1) ; court = jambes et bras qui bougent */
function tiMargoCourtNa06(c,x,yBas,s,T,court=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066';
  c.lineCap='round'; c.lineJoin='round';
  /* la queue, enroulée derrière */
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  /* les jambes */
  for(const [sg,coul] of [[-1,VF],[1,V]]){ const b=sg*a; c.strokeStyle=coul; c.lineWidth=17;
    c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.sin(b)*34,-32); c.lineTo(Math.sin(b)*34+10,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(Math.sin(b)*34+18,-4,16,7,0,0,7); c.fill(); }
  /* le bras de derrière */
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(8,-118); c.lineTo(8-28*Math.cos(a),-92); c.stroke();
  /* le sac à dos bleu */
  c.fillStyle='#1c5fb8'; c.strokeStyle='#0b3d7a'; c.lineWidth=4; c.beginPath(); c.roundRect(-46,-140,30,64,10); c.fill(); c.stroke();
  /* le corps et le ventre jaune */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  c.strokeStyle='#0b3d7a'; c.lineWidth=7; c.beginPath(); c.moveTo(-18,-138); c.lineTo(8,-82); c.stroke();
  c.fillStyle=VF; for(const [px,py] of [[-14,-108],[-4,-70],[-20,-80]]){ c.beginPath(); c.arc(px,py,4,0,7); c.fill(); }
  /* le bras de devant */
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-118); c.lineTo(10+30*Math.cos(a),-94); c.stroke();
  /* la tête, les gros yeux, le sourire */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.restore(); }
/* La piste d'athlétisme */
function pisteNa06(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,300,1056,420);
  c.fillStyle='#e8590c'; c.fillRect(0,470,1056,250); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4; for(const y of [530,590,650]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); } }

FILMS['droite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.395,'01-question':14.185,'01b-reponse':11.65,'02-commentaire':5.865,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  /* le pot de plante de la classe, coupé au bord droit derrière la carte : retiré */
  try{ scene3d.children.forEach(o=>{ if(Math.abs(o.position.x-3.1)<.05&&Math.abs(o.position.z+2.2)<.05) o.visible=false; }); }catch(e){}
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:90px;} #carte .q{margin-bottom:36px!important;}'; document.head.append(css);
  const N=s=>s.replace(' ',NBSP);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tCinq0=m0('cinq'), tDroite0=m0('droite'), tZero0=m0('zéro'), tCinq0b=m0('cinq',2), tDix0=m0('dix');
  const mq=(w,n=1)=>mot('01-question',w,n), tSixiemeQ=mq('sixième'), tOuQ=mq('Où');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCents=mr('cents'), tMille=mr('mille'), tL=[mr('cinq',3),mr('mille',2),mr('mille',3),mr('deux'),mr('deux',2),mr('trois')];
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tHuitC=mc('huitième');
  const finTitre=tJe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';
  const LAB=['500','1 000','1 500','2 000','2 500','3 000'].map(N);

  function dessiner(T){ const c=tab.c; tab.effacer();
    pisteNa06(c); c.fillStyle='rgba(31,59,44,.93)'; c.beginPath(); c.roundRect(20,150,1016,430,26); c.fill();
    const ec={0:'0',10:N('5 000')}; if(T<com&&T<q){ if(T<tZero0) delete ec[0]; if(T<tCinq0b) delete ec[10]; }
    const enQ=T>=q&&T<com, enR=T>=r&&T<com, k=enR?tL.filter(t=>T>=t).length:0;
    const xs=droiteNA(c,T,85,950,400,10,{ecrits:T>=tDroite0?ec:{},taille:48,z:T>=tDroite0?1:0,lueurs:enQ?{6:1}:(T>=com?{8:1}:{}),
      pasLueur:enR?(i=>i<k?.8:(T>=tCents&&T<tL[0]?.5:0)):(T<q?(i=>T>=tDix0+i*.1?.5:0):null)});
    if(T<q){ if(T>=tCinq0) etiquetteME(c,'le '+N('5 000')+' mètres',528,80,56,{z:zoom(T,tCinq0,.45),coul:'#1c7ed6'});
      if(T>=tDix0) etiquetteME(c,'10 pas',528,640,56,{z:zoom(T,tDix0,.45),coul:ORANGE});
      tiMargoCourtNa06(c,90,388,1.1,T,1);
      tab.maj(); return; }
    if(T>=com){ /* à toi : le 8e trait */
      c.fillStyle=CRAIE.jaune; c.beginPath(); c.moveTo(xs(8),330); c.lineTo(xs(8)-20,280); c.lineTo(xs(8)+20,280); c.closePath(); c.fill();
      if(T>=tHuitC) ecrire(c,'?',xs(8),230,90*zoom(T,tHuitC,.4),CRAIE.jaune);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,80,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tHuitC) etiquetteME(c,'le 8e trait',700,80,54,{z:zoom(T,tHuitC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* la question : je suis au 6e trait ; la réponse : 1 pas = 500, je compte 6 pas */
    tiMargoCourtNa06(c,xs(6)-10,388,enR?.8:.95,T,0);
    if(!enR){ for(let i=1;i<=6;i++) if(T>=tSixiemeQ+i*.08) ecrire(c,String(i),xs(i),480,54,'#dee2e6');
      if(T>=tOuQ) etiquetteME(c,`où suis-je${NBSP}?`,528,80,56,{z:zoom(T,tOuQ,.45),coul:ROSE,lueur:1}); }
    else { if(T>=tMille) etiquetteME(c,'10 pas de 500 = '+N('5 000'),528,80,62,{z:zoom(T,tMille,.45),coul:'#1c7ed6'});
      LAB.forEach((s,i)=>{ if(T>=tL[i]) ecrire(c,s,xs(i+1),i%2?535:470,50*zoom(T,tL[i],.4),i===5?CRAIE.ok:CRAIE.jaune); });
      if(T>=tL[5]) etiquetteME(c,N('3 000 m'),528,640,58,{z:zoom(T,tL[5],.45),coul:'#2b8a3e',lueur:1}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Je suis au'),qd('sixième trait.'),qd(`Où suis-je${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Dix pas de cinq cents'),rd('font cinq mille.'),rd(`Je compte${NBSP}:`),phraseE(LAB.join(', ')+NBSP+'!',tL)];

  poserMiniature(outils,q-.3,'Où suis-je&nbsp;?',ardoiseMini([['0 … 5 000','#ffd43b'],['6e trait ?']]));
  return { clips,FIN,titre:'Le 5 000 mètres',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['600',tq('A'),tq('cents')],[N('3 000'),tq('B'),tq('mille')],[N('2 500'),tq('C'),tq('cents',2)]],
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
      else if(T<com){ T>=tL[5]?g.fier():g.montre(); }
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
