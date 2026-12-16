/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 23 : « Les sauts de la sauterelle » (notion « Le rang », micro gs_rang_avancer), 16/12/2026.
   Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-avancer-short.json. Dix fleurs numérotées (exception voulue) ; elle part de trois et fait quatre sauts.
   Quelle fleur ? A 7, B 4, C 6 → A. Parents : une piste à la craie de 1 à 10, de cinq on avance de deux.
   Ceinture jaune. Compte à rebours 10 s. La fleur de départ n'est jamais comptée.
   ============================================================ */
FILMS['avancer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.76,'01-question':17.925,'01b-reponse':19.485,'02-commentaire':13.485,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tPra=m0('prairie'), tSaute=m0('saute'), tHop=m0('Hop');
  const mq=m('01-question'), t3q=mq('trois'), t4q=mq('quatre'), tSur=mq('Sur',2);
  const mr=m('01b-reponse'), t3r=mr('trois'), J=['quatre','cinq','six','sept'].map(w=>mr(w)), tNb=mr('Quatre',3), tSix=mr('six',2), tComp=mr('compté'), tDep=mr('départ');
  const mc=m('02-commentaire'), tPiste=mc('piste'), tEnf=mc('enfant'), t5c=mc('cinq'), t2c=mc('deux'), tOu=mc('Où'), tEcrivez=mc('Écrivez');
  const finTitre=tPra-.3;

  /* ---------- dessins locaux (suffixe AV) ---------- */
  const X=n=>58+(n-1)*104, YF=490, PET=['#f783ac','#fff','#b197fc','#ffa94d','#74c0fc'], VERT='#2b8a3e';
  function prairieAV(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(970,80,48,0,7); c.fill(); c.fillStyle='#c0eb75'; c.beginPath(); c.moveTo(-200,420); c.quadraticCurveTo(200,310,560,400); c.quadraticCurveTo(860,470,1256,360); c.lineTo(1256,900); c.lineTo(-200,900); c.closePath(); c.fill(); c.fillStyle='#94d82d'; c.fillRect(-200,600,1456,400); c.strokeStyle='#66a80f'; c.lineWidth=5; for(let x=-20;x<1090;x+=34){ const b=Math.sin(T*1.6+x)*4; c.beginPath(); c.moveTo(x,720); c.quadraticCurveTo(x+4,670,x+12+b,640+(x*7)%40); c.stroke(); } }
  function fleurAV(c,n,l=0){ const x=X(n); c.strokeStyle='#2f9e44'; c.lineWidth=10; c.beginPath(); c.moveTo(x,YF+30); c.lineTo(x,690); c.stroke(); c.fillStyle='#40c057'; c.beginPath(); c.ellipse(x+20,624,24,10,-.5,0,7); c.fill(); haloCT(c,x,YF,66,66,l*1.5); c.fillStyle=PET[n%5]; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; for(let p=0;p<8;p++){ const a=p*Math.PI/4; c.beginPath(); c.arc(x+Math.cos(a)*32,YF+Math.sin(a)*32,16,0,7); c.fill(); c.stroke(); } c.fillStyle=l>.6?'#ffd43b':'#fff3bf'; c.beginPath(); c.arc(x,YF,31,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.font=`900 ${n>9?36:46}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,YF+3); }
  /* la sauterelle, tournée vers l'avant ; (x, y) = sous ses pattes ; vol = 1 pendant un saut */
  function sauterelleAV(c,x,y,s,vol=0){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.12-vol*.22); c.strokeStyle='#2b5a0a'; c.lineCap='round'; c.lineWidth=7; c.beginPath(); if(vol>.1){ c.moveTo(-6,-34); c.lineTo(-44,-22); c.lineTo(-78,-2); } else { c.moveTo(-6,-32); c.lineTo(-34,-72); c.lineTo(-52,0); } c.stroke(); c.lineWidth=5; for(const d of [10,28]){ c.beginPath(); c.moveTo(d,-24); c.lineTo(d+(vol>.1?16:6),-4); c.stroke(); }
    c.fillStyle='#51cf66'; c.strokeStyle='#2b5a0a'; c.lineWidth=4; c.beginPath(); c.ellipse(-6,-34,50,17,-.08,0,7); c.fill(); c.stroke(); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(-16,-43,42,11,-.06,0,7); c.fill(); c.stroke(); c.fillStyle='#51cf66'; c.beginPath(); c.arc(44,-46,20,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(50,-52,9,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(52,-52,4.5,0,7); c.fill(); c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(50,-40,8,.2,1.9); c.stroke(); c.strokeStyle='#2b5a0a'; for(const d of [0,10]){ c.beginPath(); c.moveTo(48+d*.6,-64); c.quadraticCurveTo(58+d,-92,80+d*1.6,-94+d); c.stroke(); } c.restore(); }
  const sautAV=(T,JJ,dep)=>{ const n=nbDitGS(T,JJ); if(n>=JJ.length) return [X(dep+n),YF-40,0]; const u=douxE(entreE(T,JJ[n]-.8,JJ[n])); return [X(dep+n)+104*u,YF-40-Math.sin(Math.PI*u)*90,u>0&&u<1?1:0]; };
  /* quatre petits arcs vides : le nombre de sauts à faire ; faits = déjà sautés */
  function quatreArcsAV(c,t,T,faits,l=0){ for(let k=0;k<4;k++){ const x=290+k*130; if(T<t+k*.22) continue; if(l>0) haloCT(c,x+55,170,66,50,l); flecheCT(c,x,x+110,190,k<faits?1:entreE(T,t+k*.22,t+.3+k*.22),{h:38,coul:k<faits?'#2f9e44':'#adb5bd'}); } }
  const fleurSvg=n=>nbSvgCT([0,1,2,3,4,5,6,7].map(p=>`<circle cx="${(48+Math.cos(p*Math.PI/4)*31).toFixed(1)}" cy="${(46+Math.sin(p*Math.PI/4)*31).toFixed(1)}" r="14" fill="${PET[n%5]}" stroke="#343a40" stroke-width="3"/>`).join('')+'<circle cx="48" cy="46" r="30" fill="#fff3bf" stroke="#343a40" stroke-width="3"/>',n,48,62,96,92,'#212529',46);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* la piste à la craie dans l'allée */ c.fillStyle='#b2f2bb'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#868e96'; c.fillRect(-200,330,1456,330); c.strokeStyle='#dee2e6'; c.lineWidth=8; for(const y of [330,660]){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
      for(const [x,y,k] of [[90,90,'#f783ac'],[300,200,'#ffd43b'],[820,120,'#fff'],[980,230,'#f783ac']]){ c.fillStyle=k; for(let p=0;p<5;p++){ const a=p*1.2566; c.beginPath(); c.arc(x+Math.cos(a)*13,y+Math.sin(a)*13,10,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); }
      for(let n=1;n<=10;n++){ const t=tPiste+(n-1)*.12; if(T<t) continue; const x=X(n); c.strokeStyle=n===5&&T>=t5c?'#ffd43b':'#fff'; c.lineWidth=n===5&&T>=t5c?9:6; c.strokeRect(x-47,520,94,100); c.fillStyle='#fff'; c.font=`900 ${n>9?54:64}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,573); }
      if(T>=tEnf-.4) enfantE(c,X(5),526,1.2,{k:1,bras:.15,T}); if(T>=t2c-.1) mainLeveeE(c,X(7)+60,330,1.3,2,'#1c7ed6'); if(T>=tOu) demandeCT(c,180,200,74,zoom(T,tOu,.4)); tab.maj(); return; }
    prairieAV(c,T); const enR=T>=r, n=enR?nbDitGS(T,J):0;
    const lum=k=>!enR?(T>=q&&k===3&&T>=t3q-.1&&T<t4q-.3?1:0):T>=tSix-.1?(k===6&&T<tComp+.3?1:k===7?.5:0):n===4&&k===7?1:!n&&k===3&&T>=t3r-.1&&T<J[0]-.8?1:0;
    for(let k=1;k<=10;k++) fleurAV(c,k,lum(k));
    if(!enR){ if(T<q){ const [x,y,v]=sautAV(T,[tSaute+.2,tHop],1); sauterelleAV(c,x,y,.95,v); } else { sauterelleAV(c,X(3),YF-40,.95); if(T>=t4q-.1) quatreArcsAV(c,t4q-.1,T,0,T<t4q+2?.7:0); if(T>=tSur) demandeCT(c,900,190,62,zoom(T,tSur,.4)); } tab.maj(); return; }
    quatreArcsAV(c,-9,T,n,T>=tNb&&T<tSix-1?.9:0); J.forEach((t,k)=>flecheCT(c,X(3+k),X(4+k),YF-72,entreE(T,t-.8,t),{h:44,coul:VERT})); const [x,y,v]=sautAV(T,J,3); sauterelleAV(c,x,y,.95,v); if(T>=tComp) croixE(c,X(3),YF,84,entreE(T,tComp+.3,tDep));
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🦗 3 …${NBSP}?`,[mq('sauterelle'),t3q,tSur]),pause:phraseCT('👉',[mq('doigt')]),
    choix:[[fleurSvg(7),mq('sept')],[fleurSvg(4),mq('quatre',2)],[fleurSvg(6),mq('six')]],reponse:phraseCT('3 → 7',[t3r,J[3],J[3]])});
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#c0eb75"/>${[[60,1],[165,2],[270,3]].map(([x,n])=>`<path d="M${x} 210 V292" stroke="#2f9e44" stroke-width="9"/>${[0,1,2,3,4,5,6,7].map(p=>`<circle cx="${(x+Math.cos(p*Math.PI/4)*30).toFixed(1)}" cy="${(200+Math.sin(p*Math.PI/4)*30).toFixed(1)}" r="14" fill="#f783ac" stroke="#343a40" stroke-width="2.5"/>`).join('')}<circle cx="${x}" cy="200" r="29" fill="#fff3bf" stroke="#343a40" stroke-width="3"/><text x="${x}" y="216" font-family="Segoe UI" font-weight="900" font-size="44" fill="#212529" text-anchor="middle">${n}</text>`).join('')}<path d="M62 140 Q112 40 160 138" fill="none" stroke="#2b8a3e" stroke-width="8" stroke-dasharray="14 10"/><ellipse cx="172" cy="128" rx="44" ry="15" fill="#51cf66" stroke="#2b5a0a" stroke-width="4"/><circle cx="218" cy="114" r="18" fill="#51cf66" stroke="#2b5a0a" stroke-width="4"/><circle cx="224" cy="108" r="6" fill="#212529"/><path d="M160 122 L138 84 L124 152" fill="none" stroke="#2b5a0a" stroke-width="7"/></svg>`;
  poserMiniature(outils,q-.3,`Saute${NBSP}!`,miniD);
  return { clips,FIN,titre:'Les sauts de la sauterelle',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:J[3],tEcrivez}) };
};
