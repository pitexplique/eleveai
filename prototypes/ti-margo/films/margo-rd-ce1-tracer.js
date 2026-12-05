/* ============================================================
   Série Ti Margo, repérage + droites CE1 — SHORT 11 : « La carte de fête » (micro ce1_droite_segment_tracer), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-tracer-short.json.
   Je décore une carte de fête : un trait de 7 cm. Trois règles posées sur le point : A le 0 sur le point, B le 1, C le bout de la règle.
   Bonne réponse A. Commentaire : une règle, le 0 sur un point, « 5 cm ? ». Ceinture blanche.
   ============================================================ */

/* Le bureau : un plateau en bois clair */
function bureauRd11E(c){ c.fillStyle='#e9c08a'; c.fillRect(0,0,1056,720); c.strokeStyle='#d4a46a'; c.lineWidth=3;
  for(let y=30;y<720;y+=70){ c.beginPath(); c.moveTo(0,y); c.bezierCurveTo(300,y+12,700,y-12,1056,y+6); c.stroke(); } }
/* La carte de fête : un carton rose plié, des confettis, un ballon (x, y = le coin haut gauche) */
function carteFeteRd11E(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+10,y+12,w,h); c.fillStyle='#fff0f6'; c.strokeStyle='#e64980'; c.lineWidth=5; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h);
  const cols=['#fab005','#4dabf7','#51cf66','#e64980','#7950f2']; for(let k=0;k<22;k++){ c.fillStyle=cols[k%5]; c.beginPath(); c.arc(x+20+(k*97)%(w-40),y+20+(k*53)%(h*.4),6,0,7); c.fill(); }
  c.fillStyle='#e64980'; c.beginPath(); c.ellipse(x+w-90,y+h*.42,40,50,0,0,7); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.moveTo(x+w-90,y+h*.42+50); c.quadraticCurveTo(x+w-70,y+h*.7,x+w-95,y+h*.85); c.stroke(); }
/* Un crayon couché, pointe en (x, y), incliné de a (recopié de crayonFgE du CP) */
function crayonRd11E(c,x,y,s=1,a=-.6){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(0,0); c.lineTo(26,-11); c.lineTo(26,11); c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(0,0); c.lineTo(9,-4); c.lineTo(9,4); c.closePath(); c.fill();
  c.fillStyle='#fab005'; c.strokeStyle='#a86b00'; c.lineWidth=2.5; c.beginPath(); c.rect(26,-11,130,22); c.fill(); c.stroke();
  c.fillStyle='#ff8787'; c.beginPath(); c.roundRect(156,-11,22,22,[0,6,6,0]); c.fill(); c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreRd11E(c,L,x,y,{ok=0,r=34,gris=0}={}){ halo_RD(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
/* Un petit cadre rouge qui clignote (pour montrer l'erreur) */
function rougeRd11E(c,x,y,w,h,T){ const a=.5+.5*Math.sin(T*9); c.strokeStyle=`rgba(224,49,49,${.45+.55*a})`; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,10); c.stroke(); }

FILMS['tracer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.685,'01-question':15.69,'01b-reponse':10.25,'02-commentaire':9.46,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;font-size:44px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tCarte0=m0('carte'), tTracer0=m0('tracer'), tSept0=m0('sept');
  const mq=(w,n=1)=>mot('01-question',w,n), tPointQ=mq('point'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tPars=mr('pars'), tZeroR=mr('zéro'), tUn=mr('un'), tCourt=mr('court'), tBout=mr('bout'), tZero2R=mr('zéro',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCinq=mc('cinq'), tGrad=mc('graduation'), tDis=mc('Dis-le');
  const finTitre=tJe0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', ROUGE='#e03131';
  const PAS=92, PX=250, LIG=[70,300,530], M=PAS*.6;
  const X0=[PX,PX-PAS,PX+M];

  function dessiner(T){ const c=tab.c; tab.effacer(); bureauRd11E(c);
    if(T>=com){ /* à toi : la règle, le 0 sur le point, 5 cm ? */
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,80,64*zoom(T,tToiC,.4),ROSE);
      regleRD(c,250,330,PAS,{n:7,lueurs:{0:1}});
      pointRD(c,250,330,{r:20,nom:'A',cote:[-3,-2.2]}); /* 05/12 (HD 3e passe) : A plus haut et plus à gauche, ne touche plus la croix */
      if(T>=tCinq) etiquetteME(c,`5${NBSP}cm${NBSP}?`,560,580,72,{z:zoom(T,tCinq,.45),coul:ROSE});
      if(T>=tGrad) rondNombreE(c,'?',880,200,56,{z:zoom(T,tGrad,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* trois règles posées sur le point */
      const enR=T>=r;
      LIG.forEach((yH,k)=>{ const ok=enR&&k===0&&T>=tA, foncé=enR&&k>0&&T<tUn;
        c.save(); if(foncé) c.globalAlpha=.45;
        const X=regleRD(c,X0[k],yH,PAS,{n:7,lueurs:k===0&&enR&&T>=tZeroR?{0:1}:(k===1&&T>=tUn&&T<tBout?{1:1}:{}),
          cases:k===0&&enR?[[0,7,entreE(T,tPars,tZeroR+1.2)]]:[]});
        pointRD(c,PX,yH,{r:18,coul:'#c92a2a'});
        if(k===0&&enR&&T>=tPars){ const u=entreE(T,tPars,tZeroR+1.2); segmentRD(c,PX,yH,X(7*u),yH,{coul:'#c92a2a',lw:6,bouts:u>=1});
          if(u<1) crayonRd11E(c,X(7*u),yH-2,.9,-.7); }
        lettreRd11E(c,'ABC'[k],50,yH+40,{ok:ok?1:0});
        c.restore();
        if(enR&&k===1&&T>=tUn&&T<tBout) rougeRd11E(c,PX-PAS-30,yH-30,PAS+60,PAS*1.45+40,T);
        if(enR&&k===2&&T>=tBout) rougeRd11E(c,PX-24,yH-30,M+48,PAS*1.45+40,T); });
      if(enR&&T>=tZeroR+1.2&&T<tUn) etiquetteME(c,`7${NBSP}cm`,560,248,44,{z:zoom(T,tZeroR+1.2,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tCourt&&T<tBout) etiquetteME(c,'trop court',700,482,54,{z:zoom(T,tCourt,.45),coul:ROUGE});
      if(!enR&&T>=tPointQ) rondNombreE(c,'?',1004,66,32,{z:zoom(T,tPointQ,.5),coul:ORANGE}); /* 05/12 (HD 4e passe) : ≈ 20 px de la règle A (13 de son ombre), ≈ 20 px du cadre */
      tab.maj(); return; }

    /* la carte de fête, le point de départ, la règle */
    carteFeteRd11E(c,240,60,700,560);
    if(T>=tTracer0) pointRD(c,330,480,{r:18,coul:'#c92a2a',z:zoom(T,tTracer0,.5)});
    regleRD(c,330,560,PAS,{n:7,z:T>=tTracer0?1:0});
    crayonRd11E(c,880,420,1.1,-2.4);
    if(T>=tSept0) etiquetteME(c,`7${NBSP}cm`,580,300,80,{z:zoom(T,tSept0,.45),coul:ROSE,lueur:1}); /* 05/12 : 40 px à gauche (cachait le haut du crayon) */
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Comment je pose'),qd('ma règle sur'),qd(`le point de départ${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep=[rd('Je pars du zéro.'),rd('Avec le un, mon trait'),rd('serait trop court.'),rd('Et le bout de la règle'),rd(`n'est pas toujours`),rd(`le zéro${NBSP}!`)];

  const miniC=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="10" y="70" width="310" height="80" rx="10" fill="#ffe8a3" stroke="#b08900" stroke-width="4"/>`+
    [0,1,2,3,4,5,6,7].map(i=>`<line x1="${40+i*38}" y1="70" x2="${40+i*38}" y2="92" stroke="#343a40" stroke-width="3"/><text x="${40+i*38}" y="125" font-family="Segoe UI" font-weight="800" font-size="24" text-anchor="middle" fill="${i?'#212529':'#c92a2a'}">${i}</text>`).join('')+
    `<path d="M28 46L52 70M52 46L28 70" stroke="#c92a2a" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="108" r="22" fill="#ffd43b" opacity=".5"/></svg>`;
  poserMiniature(outils,q-.3,'Où poser<br>ma règle&nbsp;?',miniC);
  return { clips,FIN,titre:'La carte de fête',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le 0 sur le point',tq('A'),tq('point',2)],['le 1 sur le point',tq('B'),tq('point',3)],['le bout de la règle',tq('C'),tq('point',4)]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tZeroR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
