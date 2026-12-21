/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 30 : « Les bananes des singes » (notion « Partager et grouper », micro gs_pb_partage), 20/12/2026.
   Voix (validées le 16/12) : manim/voix/margo-gs-partage-short.json. Trois petits singes se disputent des bananes ; on les donne une par une.
   Neuf bananes pour trois singes : combien chacun ? A 4, B 9, C 3 → C. Parents : six fraises à partager à deux.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['partage']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.68,'01-question':20.38,'01b-reponse':22.94,'02-commentaire':10.21,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tJungle=m0('jungle'), tTrois0=m0('trois'), tBan0=m0('bananes'), tDisp=m0('disputent'), tAider=m0('aider');
  const mq=m('01-question'), tNeufQ=mq('neuf'), tTroisQ=mq('trois'), tSinges=mq('singes'), tComb=mq('Combien');
  const mr=m('01b-reponse'), TOI=[...Array(9)].map((_,k)=>mr('toi',k+1)), tTroisR=mr('Trois'), tNeufR=mr('Neuf'), tQuatreR=mr('quatre'), tAssez=mr('assez');
  const mc=m('02-commentaire'), tSix=mc('six'), tDeux=mc('deux'), tComC=mc('Combien'), tEcrivez=mc('Écrivez');
  const finTitre=tJungle-.3;

  /* ---------- dessins locaux (suffixe BS) ---------- */
  function jungleBS(c,T){ c.fillStyle='#d3f9d8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#b2f2bb'; for(const [x,y,r] of [[60,90,150],[330,40,140],[640,70,160],[960,40,150]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.strokeStyle='#2f9e44'; c.lineWidth=8; for(const [x,h] of [[-6,230],[1024,260]]){ c.beginPath(); c.moveTo(x,-20); c.quadraticCurveTo(x+30+Math.sin(T*.8+x)*8,h*.5,x,h); c.stroke(); c.fillStyle='#40c057'; for(let y=40;y<h;y+=46){ c.beginPath(); c.ellipse(x+20,y,22,9,.5,0,7); c.fill(); } }
    c.fillStyle='#8ce99a'; c.fillRect(-200,560,1456,600); c.fillStyle='#69db7c'; for(let x=-40;x<1120;x+=110){ c.beginPath(); c.ellipse(x,566,70,22,0,Math.PI,0); c.fill(); } }
  /* la grande feuille où sont posées les bananes */
  function feuilleBS(c,x,y,w,h=300){ c.fillStyle='#2f9e44'; c.strokeStyle='#1e6b2f'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x,y-h,x+w/2,y); c.quadraticCurveTo(x,y+h,x-w/2,y); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(30,107,47,.6)'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2+20,y); c.lineTo(x+w/2-20,y); c.stroke(); }
  /* une banane couchée (la courbe vers le bas) ; (x, y) = le milieu */
  function bananeBS(c,x,y,L=76,{z=1,lueur=0,fantome=0,rot=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); haloCT(c,x+(rot?2:0),y,rot?L*.295:L*.72,rot?L*.63:L*.5,lueur*1.3); c.save(); c.translate(x,y); c.rotate(rot); c.scale(k*L/76,k*L/76); c.lineJoin='round';
    if(fantome){ c.setLineDash([9,8]); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-36,-6); c.quadraticCurveTo(0,30,36,-6); c.quadraticCurveTo(0,8,-36,-6); c.closePath(); c.stroke(); c.setLineDash([]); c.restore(); return; }
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.moveTo(-38,-10); c.quadraticCurveTo(0,46,38,-10); c.quadraticCurveTo(0,0,-38,-10); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(230,119,0,.5)'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,0); c.quadraticCurveTo(0,26,26,0); c.stroke();
    c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(-38,-8,4.5,0,7); c.fill(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(34,-15,10,9,2); c.fill(); c.restore(); }
  /* un petit singe assis, de face ; (x, yBas) = sous lui ; danse = il bouge les bras ; tire = un bras levé vers le tas (sens -1 / 1), sourcils froncés */
  const FOUR=['#8a5a2b','#a0522d','#6b4423'];
  function singeBS(c,x,yBas,s,k,{T=0,danse=0,tire=0,lueur=0,regard=0}={}){ const P=FOUR[k%3], V='#f1c79a', bob=danse?Math.abs(Math.sin(T*7+k))*5:0;
    haloCT(c,x,yBas-110*s,105*s,130*s,lueur); c.save(); c.translate(x,yBas-bob*s); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#3b2412'; c.lineWidth=17; c.beginPath(); c.moveTo(40,-20); c.quadraticCurveTo(110,-10,96,-80); c.quadraticCurveTo(88,-112,64,-100); c.stroke(); c.strokeStyle=P; c.lineWidth=10; c.stroke();
    /* les bras */
    const bras=(g,haut)=>{ c.strokeStyle='#3b2412'; c.lineWidth=22; c.beginPath(); c.moveTo(g*34,-112); if(haut) c.quadraticCurveTo(g*80,-150,g*70+Math.sin(T*8+g)*6,-210); else c.quadraticCurveTo(g*64,-80,g*40,-28); c.stroke(); c.strokeStyle=P; c.lineWidth=15; c.stroke(); c.fillStyle=V; c.beginPath(); if(haut) c.arc(g*70+Math.sin(T*8+g)*6,-214,12,0,7); else c.arc(g*38,-24,12,0,7); c.fill(); };
    const haut=g=>danse?Math.sin(T*7+k+(g>0?0:Math.PI))>0:tire===g;
    c.fillStyle=P; c.strokeStyle='#3b2412'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-74,50,64,0,0,7); c.fill(); c.stroke(); c.fillStyle=V; c.beginPath(); c.ellipse(0,-64,30,44,0,0,7); c.fill();
    c.fillStyle=P; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*30,-12,28,15,0,0,7); c.fill(); c.stroke(); }
    bras(-1,haut(-1)); bras(1,haut(1));
    c.save(); c.translate(0,-170); c.fillStyle=P; c.strokeStyle='#3b2412'; c.lineWidth=4;
    for(const g of [-1,1]){ c.beginPath(); c.arc(g*50,-4,18,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(g*50,-4,9,0,7); c.fill(); c.fillStyle=P; }
    c.beginPath(); c.arc(0,-6,48,0,7); c.fill(); c.stroke();
    c.fillStyle=V; c.beginPath(); c.moveTo(0,-14); c.bezierCurveTo(-20,-44,-46,-20,-34,4); c.quadraticCurveTo(-30,32,0,34); c.quadraticCurveTo(30,32,34,4); c.bezierCurveTo(46,-20,20,-44,0,-14); c.fill();
    const dx=regard*4; for(const g of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(g*15,-12,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(g*15+dx,-11,5,0,7); c.fill(); }
    if(tire){ c.strokeStyle='#3b2412'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*6,-26); c.lineTo(g*24,-32); c.stroke(); } }
    c.fillStyle='#3b2412'; c.beginPath(); c.arc(-4,6,2.5,0,7); c.arc(4,6,2.5,0,7); c.fill();
    c.strokeStyle='#3b2412'; c.lineWidth=4; c.beginPath(); if(tire) c.arc(0,28,9,Math.PI*1.15,Math.PI*1.85); else c.arc(0,14,11,.3,Math.PI-.3); c.stroke();
    c.restore(); c.lineCap='butt'; c.restore(); }
  /* le bol et les fraises des parents */
  function fraiseBS(c,x,y,r=26){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(x-r,y-r*.4); c.quadraticCurveTo(x-r,y+r*.9,x,y+r*1.1); c.quadraticCurveTo(x+r,y+r*.9,x+r,y-r*.4); c.quadraticCurveTo(x,y-r*.9,x-r,y-r*.4); c.fill(); c.stroke();
    c.fillStyle='#ffe066'; for(const [a,b] of [[-.4,0],[.4,0],[0,.35],[-.3,.65],[.3,.65],[0,-.25]]){ c.beginPath(); c.arc(x+a*r,y+b*r,2.6,0,7); c.fill(); } c.fillStyle='#2f9e44'; c.beginPath(); for(let p=0;p<5;p++){ const a=Math.PI+p*Math.PI/4; c.ellipse(x+Math.cos(a)*r*.45,y-r*.55+Math.sin(a)*r*.2,r*.32,r*.12,a,0,7); } c.fill(); }
  function assietteBS(c,x,y,w){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,w/2,w*.22,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,y,w*.32,w*.13,0,0,7); c.stroke(); }

  const XS=[176,528,880], YS=546, SS=1.1, YR=640, YT=176, LB=112, LS=112, EC=76, DX=-46, ROT=-Math.PI/2;
  /* la banane prise est toujours celle qui a la voie libre : elle ne passe sur aucune autre */
  const ORD=[2,7,8,3,6,5,1,4,0], stock=i=>[528+(ORD[i]-4)*72,YT], place=(r,j)=>[XS[r]+DX+((r===2?2-j:j)-1)*EC,YR];
  /* le long d'une ligne brisée, à vitesse douce */
  const surLigne=(P,u)=>{ const d=[]; let L=0; for(let k=1;k<P.length;k++){ d.push(Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1])); L+=d[k-1]; } let r=douxE(u)*L; for(let k=0;k<d.length;k++){ if(r<=d[k]||k===d.length-1){ const v=d[k]?Math.min(1,r/d[k]):1; return [P[k][0]+(P[k+1][0]-P[k][0])*v,P[k][1]+(P[k+1][1]-P[k][1])*v]; } r-=d[k]; } };
  /* donner : elle descend entre deux singes, puis glisse par terre jusqu'à son tas */
  const posDon=i=>T=>{ const [x,y]=stock(i), r=i%3, [x1,y1]=place(r,Math.floor(i/3)), h=r?744:384, b=r?730:345; return surLigne([[x,y],[h,y],[h,325],[b,480],[b,y1],[x1,y1]],entreE(T,TOI[i]-.85,TOI[i]-.05)); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,470); c.fillStyle='#74c0fc'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; /* un grand bol large : les six fraises côte à côte, posées dedans, le bord du bol devant elles */
      const bx=528, by=400, bw=346, bh=26; c.fillStyle='#339af0'; c.beginPath(); c.ellipse(bx,by,bw,bh,0,0,7); c.fill(); c.stroke();
      for(let i=0;i<6;i++){ const x=bx+(i-2.5)*106; fraiseBS(c,x,by+bh*Math.sqrt(1-((x-bx)/bw)**2)-38,40); }
      c.fillStyle='#74c0fc'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.ellipse(bx,by,bw,bh,0,Math.PI,0,true); c.bezierCurveTo(bx+bw-20,by+130,bx+190,by+166,bx,by+166); c.bezierCurveTo(bx-190,by+166,bx-bw+20,by+130,bx-bw,by); c.closePath(); c.fill(); c.stroke();
      if(T>=tDeux-.4){ assietteBS(c,140,640,230); assietteBS(c,916,640,230); }
      if(T>=tSix) bulleNbGS(c,528,150,6,{r:66,z:zoom(T,tSix,.4)}); if(T>=tComC) demandeCT(c,830,150,66,zoom(T,tComC,.4)); tab.maj(); return; }
    jungleBS(c,T); feuilleBS(c,528,YT,900,200); const enR=T>=r;
    for(let k=0;k<3;k++){ const dispute=T<q&&T>=tBan0-.2&&T<tAider+.6;
      singeBS(c,XS[k],YS,SS,k,{T,danse:enR&&T>=tTroisR&&T<tNeufR,tire:dispute?(k===0?1:k===2?-1:(Math.sin(T*3)>0?1:-1)):0,lueur:!enR?(T>=tTroisQ+k*.25&&T<tSinges+1.2?.7:0):0,regard:dispute?(k===0?1:k===2?-1:0):0}); }
    const sec=T<q&&T>=tDisp&&T<tAider?Math.sin(T*22)*5:0;
    for(let i=0;i<9;i++){ const t0=T<q?tBan0-.4+ORD[i]*.06:-1; if(T<t0) continue; const [x,y]=enR?posDon(i)(T):stock(i), j=Math.floor(i/3);
      const l=enR?(T>=tNeufR&&T<tQuatreR-.2?.7:0):0; bananeBS(c,x+(enR?0:sec*(ORD[i]%2?1:-1)),y,enR?LB+(LS-LB)*entreE(T,TOI[i]-.75,TOI[i]-.05):LB,{z:T<q?zoom(T,t0,.4):1,lueur:l,rot:ROT}); }
    if(!enR&&T>=tNeufQ) bulleNbGS(c,112,82,9,{r:50,z:Math.min(1.06,zoom(T,tNeufQ,.4))}); if(!enR&&T>=tComb) demandeCT(c,944,76,50,zoom(T,tComb,.4));
    if(enR&&T>=tTroisR&&T<tNeufR) for(let k=0;k<3;k++) bulleNbGS(c,XS[k]+DX+162,YR,3,{r:37,z:Math.min(1.1,zoom(T,tTroisR,.4))});
    if(enR&&T>=tNeufR&&T<tQuatreR-.2) bulleNbGS(c,112,82,9,{r:50,z:Math.min(1.06,zoom(T,tNeufR,.4)),lueur:1});
    if(enR&&T>=tQuatreR-.1){ bulleNbGS(c,112,82,4,{r:50,z:zoom(T,tQuatreR-.1,.4)}); /* la croix à côté du 4, qui reste lisible */ if(T>=tAssez-.3) croixE(c,222,66,64,entreE(T,tAssez-.3,tAssez+.3)); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`🍌 🐒🐒🐒 …${NBSP}?`,[tNeufQ,tSinges,tComb]),pause:phraseCT('👉',[mq('doigt')]),
    choix:[[mainsSvgGS(4),mq('quatre')],[mainsSvgGS(9),mq('neuf',2)],[mainsSvgGS(3),mq('trois',2)]],reponse:phraseCT(`🐒${NBSP}3`,[tTroisR])});
  const singeSvg=(x,y,s,P)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#3b2412" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M40 -20 Q110 -10 96 -80 Q88 -112 64 -100" fill="none" stroke="#3b2412" stroke-width="17"/><path d="M40 -20 Q110 -10 96 -80 Q88 -112 64 -100" fill="none" stroke="${P}" stroke-width="10"/><ellipse cx="0" cy="-74" rx="50" ry="64" fill="${P}"/><ellipse cx="0" cy="-64" rx="30" ry="44" fill="#f1c79a" stroke="none"/><ellipse cx="-30" cy="-12" rx="28" ry="15" fill="${P}"/><ellipse cx="30" cy="-12" rx="28" ry="15" fill="${P}"/><path d="M-34 -112 Q-80 -150 -70 -210 M34 -112 Q80 -150 70 -210" fill="none" stroke="#3b2412" stroke-width="22"/><path d="M-34 -112 Q-80 -150 -70 -210 M34 -112 Q80 -150 70 -210" fill="none" stroke="${P}" stroke-width="15"/><circle cx="-70" cy="-214" r="12" fill="#f1c79a" stroke="none"/><circle cx="70" cy="-214" r="12" fill="#f1c79a" stroke="none"/><circle cx="-50" cy="-174" r="18" fill="${P}"/><circle cx="50" cy="-174" r="18" fill="${P}"/><circle cx="-50" cy="-174" r="9" fill="#ffc9c9" stroke="none"/><circle cx="50" cy="-174" r="9" fill="#ffc9c9" stroke="none"/><circle cx="0" cy="-176" r="48" fill="${P}"/><path d="M0 -184 C-20 -214 -46 -190 -34 -166 Q-30 -138 0 -136 Q30 -138 34 -166 C46 -190 20 -214 0 -184 Z" fill="#f1c79a" stroke="none"/><circle cx="-15" cy="-182" r="9" fill="#fff" stroke="none"/><circle cx="15" cy="-182" r="9" fill="#fff" stroke="none"/><circle cx="-15" cy="-181" r="5" fill="#212529" stroke="none"/><circle cx="15" cy="-181" r="5" fill="#212529" stroke="none"/><path d="M-11 -159 Q0 -150 11 -159" fill="none"/></g>`;
  const banSvg=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-38 -10 Q0 46 38 -10 Q0 0 -38 -10 Z" fill="#ffd43b" stroke="#e67700" stroke-width="4" stroke-linejoin="round"/><circle cx="-38" cy="-8" r="4.5" fill="#5c3a1e"/><rect x="34" y="-15" width="10" height="9" rx="2" fill="#8a5a2b"/></g>`;
  const banV=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-90) scale(1.6)"><path d="M-38 -10 Q0 46 38 -10 Q0 0 -38 -10 Z" fill="#ffd43b" stroke="#e67700" stroke-width="4" stroke-linejoin="round"/><circle cx="-38" cy="-8" r="4.5" fill="#5c3a1e"/><rect x="34" y="-15" width="10" height="9" rx="2" fill="#8a5a2b"/></g>`;
  const miniD=`<svg width="1000" height="530" viewBox="0 0 1000 530"><rect width="1000" height="530" rx="40" fill="#d3f9d8"/><path d="M0 430 H1000 V490 Q1000 530 960 530 H40 Q0 530 0 490 Z" fill="#8ce99a"/><path d="M40 160 Q500 -110 960 160 Q500 430 40 160 Z" fill="#2f9e44" stroke="#1e6b2f" stroke-width="6"/>${[0,1,2,3,4,5,6,7,8].map(k=>banV(212+k*72,160)).join('')}${singeSvg(170,520,.92,'#8a5a2b')}${singeSvg(500,520,.92,'#a0522d')}${singeSvg(830,520,.92,'#6b4423')}</svg>`;
  miniShortGS(outils,q-.3,`Une${NBSP}pour${NBSP}toi${NBSP}!`,miniD);
  return { clips,FIN,titre:'Les bananes des singes',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tTroisR,tEcrivez}) };
};
