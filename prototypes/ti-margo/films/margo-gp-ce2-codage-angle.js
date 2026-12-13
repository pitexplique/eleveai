/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 63 : « Le plan du terrain de basket » (micro ce2_angle_droit_codage), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-codage-angle-short.json.
   Le plan de mon terrain : quatre coins, deux petits carrés (en haut à gauche, en bas à droite).
   Combien d'angles droits codés ? A 4, B 2, C 3 → B (1, 2 ; 4 = tous les coins). À toi : combien de petits carrés pour un rectangle ?
   Dessins propres à l'épisode (suffixe Gp63). Ceinture blanche.
   ============================================================ */

/* Le parquet du gymnase, un panier au fond */
function parquetGp63E(c){ c.fillStyle='#e8b04a'; c.fillRect(0,0,1056,720); c.strokeStyle='#d4963a'; c.lineWidth=2; for(let y=0;y<720;y+=36){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.arc(528,760,260,Math.PI,2*Math.PI); c.stroke(); }
/* Le plan du terrain (papier) : R = [x, y, w, h] le rectangle du terrain ; codes = liste des coins codés (0 haut gauche, 1 haut droit, 2 bas droit, 3 bas gauche) */
function planGp63E(c,R,{codes=[0,2],lueurCoins=0,lueurCodes={},z=1,papier=true,traits=true}={}){ if(z<=0) return; const [x,y,w,h]=R, k=Math.min(1.06,z);
  c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-x-w/2,-y-h/2);
  if(papier){ c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x-50+10,y-50+12,w+100,h+100); c.fillStyle='#fffdf5'; c.fillRect(x-50,y-50,w+100,h+100); }
  const S=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  if(lueurCoins>0) S.forEach(([a,b])=>halo_FA(c,a,b,46,lueurCoins));
  if(traits){ c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); c.beginPath(); c.arc(x+w/2,y+h/2,h*.17,0,7); c.stroke();
    for(const s of [0,1]){ const rx=s?x+w-w*.2:x; c.strokeRect(rx,y+h*.33,w*.2,h*.34); } }
  c.strokeStyle='#1864ab'; c.lineWidth=10; c.lineJoin='miter'; c.strokeRect(x,y,w,h);
  codes.forEach(i=>{ const S0=S[i], P=S[(i+1)%4], Q=S[(i+3)%4]; codeFA(c,S0,P,Q,{t:66,lw:8,lueur:lueurCodes[i]||0}); });
  c.restore(); }

FILMS['codage-angle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.855,'01-question':12.47,'01b-reponse':7.885,'02-commentaire':8.915,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:60px!important;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tVoici0=m0('Voici'), tPlan0=m0('plan'), tBasket0=m0('basket'), tCoins0=m0('coins');
  const mq=(w,k=1)=>mot('01-question',w,k), tCodesQ=mq('codés');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tDeuxR=mr('Deux'), tCarresR=mr('carrés'), tCodesR=mr('codés'), tQuatreR=mr('Quatre'), tCoinsR=mr('coins');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tRectC=mc('rectangle'), tCarresC=mc('carrés'), tReponds=mc('Réponds');
  const finTitre=tVoici0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#c92a2a', BLEU='#1864ab';
  const R=[150,140,756,440], S=[[R[0],R[1]],[R[0]+R[2],R[1]],[R[0]+R[2],R[1]+R[3]],[R[0],R[1]+R[3]]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un rectangle vide */
      parquetGp63E(c); c.fillStyle='#fffdf5'; c.fillRect(140,120,776,520);
      figureFA(c,rectPtsFA(260,240,536,300),{coul:null,trait:BLEU,lw:10,u:entreE(T,tToiC,tRectC+.4)});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,56,{z:zoom(T,tToiC,.45),coul:ROSE});
      if(T>=tCarresC) etiquetteME(c,'? petits carrés',528,390,60,{z:zoom(T,tCarresC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    parquetGp63E(c);
    if(T<q){ /* l'accroche : le plan du terrain */
      if(T>=tPlan0-.2) planGp63E(c,R,{z:zoom(T,tPlan0-.2,.5),lueurCoins:T>=tCoins0?.6+.4*Math.sin(T*6):0});
      if(T>=tBasket0) etiquetteME(c,'basket',528,60,54,{z:zoom(T,tBasket0,.45),coul:ORANGE});
      tab.maj(); return; }
    const enR=T>=r;
    planGp63E(c,R,{lueurCodes:enR&&T>=tDeuxR&&T<tQuatreR?{0:1,2:1}:{},lueurCoins:enR&&T>=tCoinsR?1:0});
    if(enR){ [[0,tDeuxR,'1'],[2,tCarresR,'2']].forEach(([i,t,s])=>{ if(T>=t) rondNombreE(c,s,S[i][0]+(i?-110:110),S[i][1]+(i?-110:110),44,{z:zoom(T,t,.5),coul:'#ffd43b'}); });
      if(T>=tCodesR&&T<tQuatreR) etiquetteME(c,'2 angles droits codés',528,680,50,{z:zoom(T,tCodesR,.45),coul:VERT,lueur:1});
      if(T>=tQuatreR) etiquetteME(c,`✗ 4${NBSP}: tous les coins`,528,680,50,{z:zoom(T,tQuatreR,.45),coul:ROUGE}); }
    else if(T>=tCodesQ) rondNombreE(c,'?',528,60,44,{z:zoom(T,tCodesQ,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("Combien d'angles"),qd('droits sont codés'),qd(`sur mon plan${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('2 petits carrés',[tDeuxR,mr('petits'),tCarresR])];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#e8b04a"/><rect x="30" y="25" width="270" height="200" fill="#fffdf5"/>`+
    `<rect x="60" y="55" width="210" height="140" fill="none" stroke="#1864ab" stroke-width="7"/><path d="M60 85H90V55M270 165H240V195" fill="rgba(255,201,201,.8)" stroke="#e03131" stroke-width="5"/></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de codés&nbsp;?',miniC);
  return { clips,FIN,titre:'Le plan du terrain de basket',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['2',tq('B'),tq('deux')],['3',tq('C'),tq('trois')]],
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
      else if(T<com){ T>=tCodesR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
