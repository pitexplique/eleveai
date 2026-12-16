/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 11 : « Les grenouilles du tronc » (notion « La comptine des nombres »,
   micro gs_comptine_rebours), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-rebours-short.json.
   Six grenouilles sur un tronc, une plonge. Combien en reste-t-il ? A 7, B 5, C 4 → B. Puis quatre, trois, deux, un :
   à la fin il reste UNE grenouille (la voix dit « plus une seule grenouille sur le tronc »).
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['rebours']=function(outils){
  const NBSP='\u00A0';
  const DUR={'00-accroche':8.965,'01-question':18.725,'01b-reponse':16.055,'02-commentaire':10.295,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tBord=m0('bord'), tPlouf0=m0('plouf');
  const mq=m('01-question'), t6q=mq('six'), tPloufQ=mq('plouf'), tComb=mq('Combien');
  const mr=m('01b-reponse'), t6=mr('six'), tPlonge=mr('plonge'), t5=mr('cinq'), tAvant=mr("d'avant"), t4=mr('quatre'), t3=mr('trois'), t2=mr('deux'), t1=mr('un',2), tSeule=mr('seule');
  const mc=m('02-commentaire'), tRebC=mc('rebours'), tBaisse=mc('baissant'), tEcrivez=mc('Écrivez');
  const finTitre=tBord-.1;

  /* ---------- dessins locaux (suffixe RS) ---------- */
  const X=k=>98+k*172, yT=436, SG=1.52 /* grands dessins */;
  function mareRS(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,70,44,0,7); c.fill();
    c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(528,330,760,120,0,0,7); c.fill(); c.fillStyle='#4dabf7'; c.fillRect(-200,370,1456,700);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(let k=0;k<12;k++){ const x=(k*211+T*18)%1100, y=530+(k*47)%180; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+22,y-8,x+44,y); c.stroke(); }
    c.strokeStyle='#2b8a3e'; c.lineWidth=7; for(const x of []){ c.beginPath(); c.moveTo(x,420); c.lineTo(x+6,250); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x+6,236,9,28,0,0,7); c.fill(); } }
  function troncRS(c){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(2,yT-6,1046,80,40); c.fill(); c.stroke(); c.fillStyle='#e3b778'; c.beginPath(); c.ellipse(1020,yT+34,28,40,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,51,23,.6)'; c.lineWidth=3; for(const x of [130,330,560,760]){ c.beginPath(); c.moveTo(x,yT+20); c.lineTo(x+90,yT+24); c.stroke(); } }
  /* la grenouille k : à t0 elle saute, à t0+.7 elle entre dans l'eau */
  function grenRS(c,T,k,t0,lueur=0){ const u=t0===null?0:(T-t0)/.7, x=X(k);
    if(u<=0){ haloCT(c,x,yT-54,92,76,lueur); grenouilleE(c,x,yT+8+3*Math.sin(T*3+k),SG); return; }
    if(u<1){ const v=u; grenouilleE(c,x-20*v,yT-190*Math.sin(Math.PI*Math.min(1,v*1.05))*(1-v*.3)+210*v*v,SG); return; }
    const e=(T-t0-.7)/.8; if(e<1){ c.strokeStyle=`rgba(255,255,255,${1-e})`; c.lineWidth=7; c.beginPath(); c.ellipse(x-20,yT+215,40+80*e,10+20*e,0,0,7); c.stroke(); c.fillStyle=`rgba(208,235,255,${1-e})`; for(let i=0;i<6;i++){ const a=-Math.PI*(i+.5)/6; c.beginPath(); c.arc(x-20+Math.cos(a)*100*e,yT+205+Math.sin(a)*120*e+60*e*e,12,0,7); c.fill(); } } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,600); const n=T<tBaisse?10:Math.max(1,9-Math.floor((T-tBaisse)/.5)); if(T>=tRebC-.6) mainsCT(c,430,540,n,2.3,'#e8590c'); if(T>=tEcrivez) demandeCT(c,900,190,90,zoom(T,tEcrivez,.4)); tab.maj(); return; }
    mareRS(c,T); troncRS(c);
    if(T<q){ for(let k=0;k<6;k++) grenRS(c,T,k,k===5?tPlouf0-.7:null); tab.maj(); return; }
    if(T<r){ for(let k=0;k<6;k++) grenRS(c,T,k,k===5?tPloufQ-.7:null); if(T>=t6q) bulleNbGS(c,528,90,6,{r:74,z:Math.min(1.1,zoom(T,t6q,.4))}); if(T>=tComb) demandeCT(c,720,90,70,Math.min(1.1,zoom(T,tComb,.4))); tab.maj(); return; }
    const S=[null,t1-.6,t2-.6,t3-.6,t4-.8,tPlonge-.1]; for(let k=0;k<6;k++) grenRS(c,T,k,S[k],k===0&&T>=tSeule?1:0);
    const n=T>=t1?1:T>=t2?2:T>=t3?3:T>=t4?4:T>=t5?5:T>=t6?6:0, tn=[0,t1,t2,t3,t4,t5,t6][n]; if(n) bulleNbGS(c,528,90,n,{r:74,z:Math.min(1.1,zoom(T,tn,.4)),lueur:n===5&&T<tAvant+1?1:0}); tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:com,phrase:phraseCT(`🐸 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[mq('Montre-le')]),
    choix:[[mainsSvgGS(7),mq('sept')],[mainsSvgGS(5),mq('cinq')],[mainsSvgGS(4),mq('quatre')]],reponse:phraseCT('6 → 5',[t6,t5,t5])});
  const fr=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="34" ry="26" fill="#40c057" stroke="#2b8a3e" stroke-width="4"/><circle cx="-16" cy="-26" r="12" fill="#40c057" stroke="#2b8a3e" stroke-width="4"/><circle cx="16" cy="-26" r="12" fill="#40c057" stroke="#2b8a3e" stroke-width="4"/><circle cx="-16" cy="-27" r="5" fill="#212529"/><circle cx="16" cy="-27" r="5" fill="#212529"/></g>`;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#4dabf7"/><rect width="330" height="120" rx="24" fill="#d0ebff"/><rect x="14" y="170" width="236" height="44" rx="22" fill="#8a5a2b" stroke="#5c3317" stroke-width="4"/>${fr(60,150)}${fr(134,150)}${fr(208,150)}${fr(280,90)}<path d="M262 250 q18 -50 0 -60 M286 250 q0 -50 12 -60" stroke="#fff" stroke-width="6" fill="none"/><ellipse cx="274" cy="256" rx="42" ry="12" fill="none" stroke="#fff" stroke-width="6"/></svg>`;
  poserMiniature(outils,q-.3,`Plouf${NBSP}! Combien en reste-t-il${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les grenouilles du tronc',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tSeule,tEcrivez}) };
};
