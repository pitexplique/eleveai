/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 61 : « Les canetons en file » (micro ce2_droite_alignement), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-alignement-short.json.
   Trois canetons marchent en file derrière leur maman ; je les dessine en trois points sur mon carnet.
   Que faire pour savoir s'ils sont alignés ? A je regarde de loin, B je compte, C je pose la règle sur deux et je regarde le troisième → C.
   La règle posée sur deux points touche aussi le troisième : alignés. À toi : extrémités d'un segment ? d'une droite ?
   Dessins propres à l'épisode (suffixe Gp61) : mare, cane, caneton, carnet, règle penchée. Ceinture blanche.
   ============================================================ */

/* Le bord de la mare : ciel, herbe, l'eau en bas à droite, des roseaux */
function mareGp61E(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,170,1056,550);
  c.fillStyle='#69db7c'; for(let i=0;i<26;i++){ const x=(i*97)%1056, y=200+(i*53)%480; c.beginPath(); c.ellipse(x,y,26,8,0,0,7); c.fill(); }
  c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(900,690,420,150,-.08,0,7); c.fill();
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let k=0;k<4;k++){ const x=760+k*80+12*Math.sin(T*1.4+k); c.beginPath(); c.arc(x,660+(k%2)*30,22,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineCap='round'; for(const x of [40,70,100]){ c.beginPath(); c.moveTo(x,300); c.quadraticCurveTo(x+10,220,x-4,140); c.stroke(); }
  c.fillStyle='#7c4a1e'; for(const x of [36,96]){ c.beginPath(); c.roundRect(x-9,140,18,56,9); c.fill(); } }
/* Un caneton (cx, cy = le milieu du corps ; s ≈ 1 → 110 px de long ; dir 1 = vers la droite) ; cane:true = la maman, brune et plus grande */
function canardGp61E(c,cx,cy,s=1,{cane=false,lueur=0,pas=0}={}){ c.save(); c.translate(cx,cy); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,-10,78,0,7); c.fill(); }
  const corps=cane?'#a47148':'#ffd43b', aile=cane?'#7f5539':'#fab005', tete=cane?'#2b8a3e':'#ffd43b';
  c.strokeStyle='#e8590c'; c.lineWidth=6; c.lineCap='round'; const b=6*Math.sin(pas);
  c.beginPath(); c.moveTo(-10,24); c.lineTo(-14+b,44); c.moveTo(10,24); c.lineTo(14-b,44); c.stroke();
  c.fillStyle=corps; c.beginPath(); c.ellipse(0,0,50,32,0,0,7); c.fill(); c.beginPath(); c.moveTo(-44,-6); c.lineTo(-66,-22); c.lineTo(-50,8); c.closePath(); c.fill();
  c.fillStyle=aile; c.beginPath(); c.ellipse(-6,0,28,16,-.2,0,7); c.fill();
  c.fillStyle=tete; c.beginPath(); c.arc(38,-38,24,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(56,-40); c.lineTo(80,-34); c.lineTo(56,-28); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(44,-44,4.5,0,7); c.fill(); c.restore(); }
/* Une page de carnet à petits carreaux */
function carnetGp61E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(0,0,0,.22)'; c.fillRect(70,40,940,660); c.fillStyle='#fffdf5'; c.fillRect(58,28,940,660);
  c.strokeStyle='#d0ebff'; c.lineWidth=2; for(let y=60;y<688;y+=36){ c.beginPath(); c.moveTo(58,y); c.lineTo(998,y); c.stroke(); } for(let x=94;x<998;x+=36){ c.beginPath(); c.moveTo(x,28); c.lineTo(x,688); c.stroke(); }
  c.fillStyle='#495057'; for(let y=60;y<688;y+=48){ c.beginPath(); c.arc(40,y,9,0,7); c.fill(); } }
/* La règle posée le long de la droite (x1, y1) → (x2, y2) : son bord qui trace passe sur cette ligne ; v = elle glisse en place (0 → 1) */
function reglePencheeGp61E(c,x1,y1,x2,y2,v=1,{bord=0}={}){ if(v<=0) return; const a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x2-x1,y2-y1);
  c.save(); c.translate(x1,y1); c.rotate(a); c.translate(0,(1-Math.min(1,v))*160); c.globalAlpha=Math.min(1,v*1.5);
  regleRD(c,0,0,L/14,{n:14,avant:40,nombres:()=>0,bord}); c.restore(); }

FILMS['alignement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.31,'01-question':16.84,'01b-reponse':9.96,'02-commentaire':7.65,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTrois0=m0('Trois'), tCanetons0=m0('canetons'), tMaman0=m0('maman'), tAl0=m0('alignés');
  const mq=(w,k=1)=>mot('01-question',w,k), tSavoirQ=mq('savoir');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tRegleR=mr('règle'), tDeuxR=mr('deux'), tToucheR=mr('touche'), tTroisiemeR=mr('troisième'), tAlR=mr('alignés'), tOeilR=mr("L'œil");
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tExtC=mc("d'extrémités"), tSegC=mc('segment'), tDroiteC=mc('droite'), tReponds=mc('Réponds');
  const finTitre=tTrois0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#c92a2a', BLEU='#1864ab';
  /* la file, VRAIMENT alignée : de (250, 590) vers (850, 470) */
  const ligne=t=>[200+640*t,600-128*t], CAN=[0,.3,.6].map(ligne), CANE=ligne(1);
  /* sur le carnet : trois points alignés */
  const P=[[230,560],[520,430],[810,300]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un segment, une droite */
      carnetGp61E(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,60,{z:zoom(T,tToiC,.45),coul:ROSE});
      if(T>=tExtC-.3){ const u=entreE(T,tExtC-.3,tExtC+.2); segmentRD(c,220,270,700,270,{u,lw:12,coul:BLEU});
        if(u>=1){ halo_RD(c,220,270,34,1); halo_RD(c,700,270,34,1); segmentRD(c,220,270,700,270,{lw:12,coul:BLEU}); }
        if(T>=tSegC) etiquetteME(c,'segment',460,200,50,{z:zoom(T,tSegC,.45),coul:BLEU}); }
      if(T>=tDroiteC-.3){ const u=entreE(T,tDroiteC-.3,tDroiteC+.3); c.save(); c.beginPath(); c.rect(58,28,940,660); c.clip();
        segmentRD(c,-40,500,1100,500,{u,lw:12,coul:ORANGE,bouts:false}); c.restore();
        if(T>=tDroiteC) etiquetteME(c,'droite',528,410,50,{z:zoom(T,tDroiteC,.45),coul:ORANGE}); }
      if(T>=tDroiteC+.6) rondNombreE(c,'?',528,620,50,{z:zoom(T,tDroiteC+.6,.5),coul:ROSE,fond:'#fff'});
      tab.maj(); return; }

    if(T>=q){ /* le carnet : trois points ; la règle sur deux, elle touche le troisième */
      const enR=T>=r; carnetGp61E(c);
      if(enR){ const k=.3; reglePencheeGp61E(c,P[0][0]-(P[2][0]-P[0][0])*k*.4,P[0][1]-(P[2][1]-P[0][1])*k*.4,P[2][0]+(P[2][0]-P[0][0])*k*.4,P[2][1]+(P[2][1]-P[0][1])*k*.4,
        douxE(entreE(T,tRegleR,tDeuxR+.2)),{bord:T>=tToucheR&&T<tAlR+.5?1:0}); }
      P.forEach(([x,y],i)=>{ const l=enR?((i!==1&&T>=tDeuxR&&T<tToucheR)||(i===1&&T>=tToucheR&&T<tAlR+1)?1:0):(T<tSavoirQ?0:.5+.5*Math.sin(T*4+i));
        pointRD(c,x,y,{r:26,lueur:l}); });
      if(enR&&T>=tTroisiemeR&&T<tOeilR) marqueFA(c,P[1][0]+70,P[1][1]+80,true,{s:56,u:entreE(T,tTroisiemeR,tTroisiemeR+.4)});
      if(enR&&T>=tAlR) etiquetteME(c,`alignés${NBSP}!`,300,105,66,{z:zoom(T,tAlR,.45),coul:VERT,lueur:1});
      if(enR&&T>=tOeilR) etiquetteME(c,"l'œil peut se tromper",720,620,48,{z:zoom(T,tOeilR,.45),coul:ROUGE});
      if(!enR&&T>=tSavoirQ) rondNombreE(c,'?',860,560,54,{z:zoom(T,tSavoirQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : la maman et ses trois canetons en file ; puis trois points */
    mareGp61E(c,T); const pas=T*7;
    canardGp61E(c,...CANE,1.7,{cane:true,pas,lueur:T>=tMaman0&&T<tAl0?1:0});
    CAN.forEach(([x,y],i)=>{ if(T>=tTrois0-.2+i*.15) canardGp61E(c,x,y,1.2*Math.min(1,zoom(T,tTrois0-.2+i*.15,.45)),{pas:pas+i,lueur:T>=tCanetons0&&T<tMaman0?1:0}); });
    if(T>=tAl0){ CAN.forEach(([x,y],i)=>pointRD(c,x,y+60,{r:28,coul:ROUGE,z:zoom(T,tAl0+i*.12,.4)})); rondNombreE(c,'?',528,130,56,{z:zoom(T,tAl0,.5),coul:ORANGE}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Pour le savoir,'),qd(`que dois-je faire${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  rd.jusque('ils'); const rep=[rd(`ils sont alignés${NBSP}!`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#8ce99a"/>`+
    `<g transform="rotate(-16 165 125)"><rect x="10" y="128" width="310" height="44" rx="8" fill="#ffe8a3" stroke="#b08900" stroke-width="4"/></g>`+
    [[60,166],[165,136],[270,106]].map(([x,y])=>`<path d="M${x-16} ${y-16}L${x+16} ${y+16}M${x+16} ${y-16}L${x-16} ${y+16}" stroke="#c92a2a" stroke-width="8" stroke-linecap="round"/>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,'Bien<br>alignés&nbsp;?',miniC);
  return { clips,FIN,titre:'Les canetons en file',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['je regarde<br>de loin',tq('A'),tq('loin')],['je compte<br>les canetons',tq('B'),tq('canetons')],['la règle sur deux,<br>puis le troisième',tq('C'),tq('troisième')]],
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
      else if(T<com){ T>=tAlR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
