/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 17 : « Les points de la coccinelle » (notion « Composer les nombres »,
   micro gs_compo_doubles), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-doubles-short.json.
   Trois points sur une aile, trois points sur l'autre : combien ? A 3, B 8, C 6 → C. Parents : deux et deux, cinq et cinq.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['doubles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.71,'01-question':17.17,'01b-reponse':20.135,'02-commentaire':8.78,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tPoints=m0('points'), tMeme=m0('même');
  const mq=m('01-question'), tG=mq('Trois'), tD=mq('trois',2), tComb=mq('Combien');
  const mr=m('01b-reponse'), D=[mr('Trois'),mr('quatre'),mr('cinq'),mr('six')], tTT=mr('Trois',2), tT2=mr('trois',3), tS=mr('six',2), tSeule=mr('Trois',4), tHuit=mr('huit'), tQQ=mr('quatre',2), tVol=r+DUR['01b-reponse']+.1;
  const mc=m('02-commentaire'), tComC=mc('combien'), tDe=mc('deux'), tDe2=mc('deux',2), tCi=mc('cinq'), tCi2=mc('cinq',2), tEcrivez=mc('Écrivez');
  const finTitre=m0('Elle')-.3, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe CC) ---------- */
  function feuilleCC(c){ c.fillStyle='#b2f2bb'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(528,370,760,470,-.12,0,7); c.fill(); c.strokeStyle='#40c057'; c.lineWidth=14; c.beginPath(); c.moveTo(-200,470); c.quadraticCurveTo(528,400,1256,250); c.stroke(); c.lineWidth=7; for(let k=0;k<7;k++){ const x=-40+k*190, y=455-k*26; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+60,y-130,x+190,y-300); c.moveTo(x,y); c.quadraticCurveTo(x+90,y+110,x+240,y+260); c.stroke(); } }
  function roseeCC(c,x,y,r){ c.fillStyle='rgba(231,245,255,.75)'; c.strokeStyle='rgba(28,126,214,.55)'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,r,r*.86,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(x-r*.35,y-r*.3,r*.24,r*.16,-.5,0,7); c.fill(); }
  const PTS=[[-78,-62],[-112,48],[-52,118]];
  /* la coccinelle vue de dessus, la tête en haut ; lg, ld = la lueur de l'aile ; lp(cote, i) = la lueur d'un point ; a = les ailes qui s'ouvrent */
  function coccinelleCC(c,x,y,s,{lg=0,ld=0,lp=()=>0,a=0,T=0,rot=0}={}){ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s);
    c.strokeStyle='#212529'; c.lineCap='round'; c.lineWidth=13; const p=Math.sin(T*9)*7; for(const g of [-1,1]) for(const [k,yy] of [[0,-80],[1,20],[2,110]]){ const d=(k%2?p:-p)*g; c.beginPath(); c.moveTo(g*150,yy); c.lineTo(g*214,yy-14+d); c.lineTo(g*232,yy+26+d); c.stroke(); }
    c.lineWidth=8; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*34,-228); c.quadraticCurveTo(g*56,-272,g*86,-276); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(g*88,-276,9,0,7); c.fill(); } c.lineCap='butt';
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-172,92,70,0,0,7); c.fill(); c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*42,-200,20,0,7); c.fill(); } c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*42,-204,10,0,7); c.fill(); }
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,20,130,178,0,0,7); c.fill();
    if(a>0) for(const g of [-1,1]){ c.save(); c.translate(0,-110); c.rotate(-g*(a*.75+Math.sin(T*40)*.12*a)); c.fillStyle='rgba(255,255,255,.72)'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(g*60,150,62,170,-g*.15,0,7); c.fill(); c.stroke(); c.restore(); }
    for(const g of [-1,1]){ const l=g<0?lg:ld; c.save(); c.translate(0,-140); c.rotate(-g*a*1.25); c.translate(0,140); const aile=()=>{ c.beginPath(); c.moveTo(0,-150); c.bezierCurveTo(g*120,-170,g*196,-70,g*190,34); c.bezierCurveTo(g*184,140,g*90,206,0,204); c.closePath(); };
      if(l>0){ aile(); c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=34; c.stroke(); } aile(); c.fillStyle='#e03131'; c.strokeStyle='#7d1414'; c.lineWidth=6; c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(g*122,-58,18,44,-g*.5,0,7); c.fill();
      PTS.forEach(([px,py],i)=>{ const lu=lp(g,i); if(lu>0){ c.fillStyle=`rgba(255,212,59,${lu})`; c.beginPath(); c.arc(-g*px,py,42,0,7); c.fill(); } c.fillStyle='#212529'; c.beginPath(); c.arc(-g*px,py,28,0,7); c.fill(); }); c.restore(); }
    c.restore(); }
  /* une paire de chaussures d'enfant vue de dessus, la pointe en bas ; (x, y) = le milieu */
  function paireCC(c,x,y,s,coul,l=0){ c.save(); c.translate(x,y); c.scale(s,s); haloCT(c,0,0,150,150,l); for(const g of [-1,1]){ c.save(); c.translate(g*54,0); c.scale(g,1); c.fillStyle='#f8f9fa'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-38,-78); c.bezierCurveTo(-46,-110,40,-110,36,-76); c.bezierCurveTo(34,-30,48,10,46,60); c.bezierCurveTo(44,118,-46,118,-46,56); c.bezierCurveTo(-46,10,-32,-30,-38,-78); c.closePath(); c.fill(); c.stroke();
      c.save(); c.scale(.86,.9); c.fillStyle=coul; c.beginPath(); c.moveTo(-38,-78); c.bezierCurveTo(-46,-110,40,-110,36,-76); c.bezierCurveTo(34,-30,48,10,46,60); c.bezierCurveTo(44,118,-46,118,-46,56); c.bezierCurveTo(-46,10,-32,-30,-38,-78); c.closePath(); c.fill(); c.restore();
      c.fillStyle='#495057'; c.beginPath(); c.ellipse(-1,-52,24,32,0,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=7; for(const yy of [-6,14,34]){ c.beginPath(); c.moveTo(-20,yy); c.lineTo(22,yy); c.stroke(); } c.restore(); } c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ c.fillStyle='#e9c79b'; c.fillRect(-200,-200,1456,1120); c.strokeStyle='#cfa56f'; c.lineWidth=4; for(let y=-140;y<900;y+=84){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); } for(let k=0;k<26;k++){ const x=-180+k*57, y=-140+((k*5)%13)*84; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+84); c.stroke(); }
      c.fillStyle='#74a892'; c.strokeStyle='#3b6b58'; c.lineWidth=6; c.beginPath(); c.roundRect(24,318,568,372,18); c.fill(); c.stroke(); c.strokeStyle='#d3f0e3'; c.lineWidth=5; c.setLineDash([16,12]); c.beginPath(); c.roundRect(40,334,536,340,12); c.stroke(); c.setLineDash([]);
      paireCC(c,170,504,1.3,'#e03131',T>=tDe&&T<tCi-.3?.6:0); paireCC(c,446,504,1.3,'#1c7ed6',T>=tDe2&&T<tCi-.3?.6:0); if(T>=tDe) bulleNbGS(c,170,190,2,{r:88,z:zoom(T,tDe,.4)}); if(T>=tDe2) bulleNbGS(c,446,190,2,{r:88,z:zoom(T,tDe2,.4)});
      if(T>=tCi-.3){ const z=Math.min(1,zoom(T,tCi-.3,.4)); mainLeveeE(c,740,640,1.75*z,5,'#fcc419',{lueur:T<tEcrivez?.8:0}); } if(T>=tCi2-.3){ const z=Math.min(1,zoom(T,tCi2-.3,.4)); mainLeveeE(c,926,640,1.75*z,5,'#fcc419',{droite:false,lueur:T<tEcrivez?.8:0}); } if(T>=tCi) bulleNbGS(c,740,284,5,{r:58,z:zoom(T,tCi,.4)}); if(T>=tCi2) bulleNbGS(c,926,284,5,{r:58,z:zoom(T,tCi2,.4)});
      if(T>=tComC) demandeCT(c,833,108,88,zoom(T,tComC,.4)); tab.maj(); return; }
    feuilleCC(c); roseeCC(c,92,610,40); roseeCC(c,150,540,20); roseeCC(c,985,96,34); roseeCC(c,930,150,16); roseeCC(c,60,300,18);
    const enR=T>=r, n=enR?nbDitGS(T,D):0;
    if(T<q){ /* elle grimpe, puis s'arrête sous la loupe */ const u=douxE(entreE(T,acc,tPoints-.3)), v=entreE(T,tPoints-.4,tPoints+.3); coccinelleCC(c,500,880-510*u,1.22,{T:u<1?T:0,lp:g=>T>=tPoints-.1&&T<tMeme-.2?.95:T>=tMeme-.2?.95*(Math.floor((T-tMeme+.2)/.65)%2===(g<0?0:1)):0}); if(v>0&&T<tMeme-.3){ loupeE(c,500,392,290,{z:v}); } tab.maj(); return; }
    const fly=T>=tVol?entreE(T,tVol,tVol+2):0, w=fly*fly;
    if(!enR) coccinelleCC(c,500,370,1.22,{lg:T>=tG-.1&&T<tComb?.95:0,ld:T>=tD-.1&&T<tComb?.95:0});
    else { const av=T>=tSeule-.1, lg=T>=tHuit-.3?0:av?.95:T>=tTT-.1?.95:n===1?.95:0, ld=av?0:T>=tT2-.1?.95:0;
      coccinelleCC(c,500+260*w,370-1100*w,1.22*(1-.35*w),{lg,ld,T:fly>0?T:0,a:Math.min(1,fly*5),rot:.25*w,lp:(g,i)=>av||T>=tTT-.1?0:g<0?(n===1?0:n>1?.45:0):n===i+2?1:n>i+2?.5:0}); }
    if(!enR&&T>=tComb) demandeCT(c,122,116,92,zoom(T,tComb,.4));
    if(n&&T<tVol+.6){ const av=T>=tSeule-.1, h=T>=tHuit-.1, g=av?GRIS:'#1c7ed6', k=h?(T>=tQQ-.3?4:3):3; if(!av) bulleNbGS(c,122,116,2+n,{r:92,z:zoom(T,T>=tS?tS:D[n-1],.4),lueur:n===4?1:0}); else if(h) bulleNbGS(c,122,116,8,{r:92,z:zoom(T,tHuit,.4),coul:GRIS}); else if(T>=tSeule) bulleNbGS(c,122,116,3,{r:92,z:zoom(T,tSeule,.4),coul:GRIS});
      mainLeveeE(c,880,668,.97,k,g,{lueur:!av&&(n===1||T>=tTT-.1)?.8:0}); mainLeveeE(c,990,668,.97,h?k:av?0:n-1,g,{droite:false,lueur:!av&&n>1&&(T<tTT-.1||T>=tT2-.1)?.8:0}); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`🐞 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[mq('Lève')]),
    choix:[[mainsSvgGS(3),mq('trois',4)],[mainsSvgGS(8),mq('huit')],[mainsSvgGS(6),mq('six')]],reponse:phraseCT(`🐞${NBSP}${NBSP}6`,[D[3]])});
  const pts=g=>[[78,-62],[112,48],[52,118]].map(([x,y])=>`<circle cx="${g*x}" cy="${y}" r="28" fill="#212529"/>`).join('');
  const miniD=`<svg width="1000" height="560" viewBox="0 0 1000 560"><rect width="1000" height="560" rx="40" fill="#69db7c"/><path d="M0 400 Q500 330 1000 170 M180 372 Q240 250 340 130 M760 262 Q820 150 900 60 M200 372 Q260 450 330 520 M720 280 Q800 380 900 470" stroke="#40c057" stroke-width="14" fill="none"/><g transform="translate(500 306) scale(1.04)"><g stroke="#212529" stroke-width="13" fill="none" stroke-linecap="round"><path d="M-150 -80 L-214 -94 L-232 -54 M-150 20 L-214 6 L-232 46 M-150 110 L-214 96 L-232 136 M150 -80 L214 -94 L232 -54 M150 20 L214 6 L232 46 M150 110 L214 96 L232 136"/><path d="M-34 -228 Q-56 -272 -86 -276 M34 -228 Q56 -272 86 -276" stroke-width="8"/></g><ellipse cy="-172" rx="92" ry="70" fill="#212529"/><circle cx="-42" cy="-200" r="20" fill="#fff"/><circle cx="42" cy="-200" r="20" fill="#fff"/><circle cx="-42" cy="-204" r="10" fill="#212529"/><circle cx="42" cy="-204" r="10" fill="#212529"/>${[-1,1].map(g=>`<path d="M0 -150 C${g*120} -170 ${g*196} -70 ${g*190} 34 C${g*184} 140 ${g*90} 206 0 204 Z" fill="#e03131" stroke="#7d1414" stroke-width="6"/>${pts(g)}`).join('')}</g></svg>`;
  miniShortGS(outils,q-.3,`Combien de points${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les points de la coccinelle',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:D[3],tEcrivez}) };
};
