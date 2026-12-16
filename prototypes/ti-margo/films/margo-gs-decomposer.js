/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 15 : « Les marmottes de la montagne » (notion « Composer les nombres »,
   micro gs_compo_decomposer), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-decomposer-short.json.
   Neuf marmottes, j'en vois encore six : combien dans le terrier ? A 4, B 6, C 3 → C. Parents : sept pâtes, trois sous la main.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['decomposer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.63,'01-question':18.285,'01b-reponse':18.72,'02-commentaire':12.165,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tMont=m0('montagne'), tNeuf0=m0('neuf'), tSiff=m0('Soudain'), tCache=m0('cachent');
  const mq=m('01-question'), t9q=mq('neuf'), t6q=mq('six'), tComb=mq('Combien');
  const mr=m('01b-reponse'), D=[mr('Six'),mr('sept'),mr('huit'),mr('neuf')], tTrois=mr('Trois'), tN=mr('Neuf',2), tN6=mr('six',2), tN3=mr('trois',2), tVois=mr('Six',3);
  const mc=m('02-commentaire'), tSept=mc('sept'), tCachez=mc('cachez-en'), tComC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tMont-.3;

  /* ---------- dessins locaux (suffixe MM) ---------- */
  function montagneMM(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(985,80,44,0,7); c.fill();
    for(const [x,h,w,k] of [[170,250,260,'#91a7c4'],[560,300,330,'#7d93b2'],[930,220,260,'#91a7c4']]){ c.fillStyle=k; c.beginPath(); c.moveTo(x-w,410); c.lineTo(x,410-h); c.lineTo(x+w,410); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*.26,410-h*.74); c.lineTo(x,410-h); c.lineTo(x+w*.26,410-h*.74); c.lineTo(x+w*.1,410-h*.68); c.lineTo(x,410-h*.77); c.lineTo(x-w*.12,410-h*.67); c.closePath(); c.fill(); }
    c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(-200,370); c.quadraticCurveTo(500,290,1256,370); c.lineTo(1256,1000); c.lineTo(-200,1000); c.closePath(); c.fill(); c.strokeStyle='#2f9e44'; c.lineWidth=4; for(let k=0;k<34;k++){ const x=(k*173)%1060,y=400+(k*71)%310; c.beginPath(); c.moveTo(x-7,y-12); c.lineTo(x,y); c.lineTo(x+7,y-12); c.stroke(); }
    }
  /* le terrier : une butte et un grand trou noir ; XT, YT = le milieu du trou */
  const XT=806, YT=590;
  function butteMM(c){ c.fillStyle='#a9713a'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.moveTo(XT-236,YT+74); c.quadraticCurveTo(XT-200,YT-118,XT,YT-120); c.quadraticCurveTo(XT+200,YT-118,XT+236,YT+74); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1b1208'; c.beginPath(); c.ellipse(XT,YT,202,66,0,0,7); c.fill(); }
  /* ce qui entre dans le trou ou en sort : coupé par le bord du trou */
  function dansTrouMM(c,dessin){ c.save(); c.beginPath(); c.rect(-200,-200,1456,200+YT); c.ellipse(XT,YT,202,66,0,0,Math.PI); c.clip(); dessin(); c.restore(); c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.ellipse(XT,YT,202,66,0,0,Math.PI); c.stroke(); }
  /* une marmotte debout : (x, yBas) = les pattes, ≈ 150 s de haut */
  function marmotteMM(c,x,yBas,s,{l=0,T=0,k=0}={}){ haloCT(c,x,yBas-76*s,66*s,92*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#5c3a1e'; c.lineWidth=4;
    c.fillStyle='#8a5a34'; c.beginPath(); c.ellipse(-44,-18,26,11,-.5,0,7); c.fill(); c.stroke(); c.fillStyle='#a9713a'; c.beginPath(); c.ellipse(0,-50,40,52,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e9c79b'; c.beginPath(); c.ellipse(4,-42,24,36,0,0,7); c.fill();
    c.fillStyle='#5c3a1e'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*18,-4,16,8,0,0,7); c.fill(); c.beginPath(); c.arc(g*27,-133,9,0,7); c.fill(); }
    c.fillStyle='#a9713a'; c.beginPath(); c.ellipse(0,-112,36,32,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e9c79b'; c.beginPath(); c.ellipse(0,-100,21,15,0,0,7); c.fill(); c.fillStyle='#212529'; const cl=Math.sin(T*.9+k*2)>.985?.15:1; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*14,-119,5,6*cl,0,0,7); c.fill(); } c.beginPath(); c.ellipse(0,-108,7,5,0,0,7); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.roundRect(-6,-97,6,10,2); c.roundRect(0,-97,6,10,2); c.fill(); c.stroke(); c.strokeStyle='#8a5a34'; c.lineWidth=10; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*32,-70); c.quadraticCurveTo(g*30,-50,g*12,-54); c.stroke(); } c.lineCap='butt'; c.restore(); }
  function aigleMM(c,x,y,s,T){ c.save(); c.translate(x,y); c.scale(s,s); const b=Math.sin(T*3)*8; c.fillStyle='#5c3a1e'; c.beginPath(); c.moveTo(0,-6); c.quadraticCurveTo(-50,-34-b,-104,-6-b); c.quadraticCurveTo(-50,-8,0,12); c.quadraticCurveTo(50,-8,104,-6-b); c.quadraticCurveTo(50,-34-b,0,-6); c.fill(); c.beginPath(); c.ellipse(0,4,14,26,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,-20,10,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.moveTo(-4,-27); c.lineTo(4,-27); c.lineTo(0,-38); c.closePath(); c.fill(); c.restore(); }
  /* au début, neuf marmottes mélangées en un seul groupe : rien ne dit lesquelles vont se cacher */
  const P9=[[122,474],[324,474],[526,474],[728,474],[122,700],[324,700],[530,700],[736,700],[942,700]], P6=[[122,474],[288,474],[454,474],[122,704],[288,704],[454,704]], SM=1.4;
  /* le nuage de poussière : u de 0 à 1 il monte et couvre tout, v de 0 à 1 il se dissipe */
  function poussiereMM(c,u,v){ if(u<=0||v>=1) return; c.save(); c.globalAlpha=1-v; for(let j=0;j<5;j++) for(let i=0;i<7;i++){ const k=i+7*j, x=-30+i*190+(j%2)*60, y=760-j*190, w=Math.max(0,Math.min(1,u*1.8-(j*.16))); c.fillStyle=['#e6cfae','#dcc19a','#efdcc0'][k%3]; c.beginPath(); c.arc(x+v*(i-3)*70,y-v*60,185*w*(1+.25*v),0,7); c.fill(); } c.restore(); }
  function pateMM(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#ffe066'; c.strokeStyle='#c98a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-32); c.lineTo(0,-10); c.lineTo(50,-32); c.lineTo(42,0); c.lineTo(50,32); c.lineTo(0,10); c.lineTo(-50,32); c.lineTo(-42,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-9,-8); c.lineTo(-9,8); c.moveTo(9,-8); c.lineTo(9,8); c.stroke(); c.restore(); }
  /* la main d'un adulte, à plat, qui cache ; (x, y) = le milieu des doigts */
  function mainPlateMM(c,x,y){ c.save(); c.translate(x,y); c.fillStyle='#4dabf7'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(170,-84,420,168,20); c.fill(); c.stroke(); c.fillStyle='#e0a370'; c.strokeStyle='#a0612b'; c.lineWidth=5; c.save(); c.translate(70,-84); c.rotate(.5); c.beginPath(); c.roundRect(-170,-26,200,54,27); c.fill(); c.stroke(); c.restore(); for(const [dy,L] of [[-74,190],[-24,214],[26,206],[74,170]]){ c.beginPath(); c.roundRect(-L-10,dy-27,L+60,54,27); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(-20,-104,220,208,56); c.fill(); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,320); [[112,425],[324,425],[112,620],[324,620],[622,425],[622,620],[840,522]].forEach(([x,y],i)=>{ if(T>=tSept-.4+i*.1) pateMM(c,x,y,1.85*Math.min(1,zoom(T,tSept-.4+i*.1,.4))); }); if(T>=tSept) bulleNbGS(c,218,160,7,{r:100,z:zoom(T,tSept,.4),coul:'#2f9e44'});
      if(T>=tCachez-.5){ const u=douxE(entreE(T,tCachez-.5,tCachez+.5)); c.save(); c.translate(825+900*(1-u),522); c.scale(1.72,1.72); mainPlateMM(c,0,0); c.restore(); } if(T>=tComC) demandeCT(c,540,160,100,zoom(T,tComC,.4)); tab.maj(); return; }
    montagneMM(c);
    if(T<q){ const tN0=tCache-.4, avant=T<tN0+.5, l9=T>=tNeuf0&&T<tNeuf0+1.6?.7:0;
      if(avant){ c.save(); c.translate(936,384); c.scale(.46,.46); c.translate(-XT,-YT); butteMM(c); c.restore(); P9.forEach(([x,y],i)=>marmotteMM(c,x,y+(T>=tSiff+.6?3*Math.sin(T*30+i):0),SM,{T,k:i,l:l9})); if(T>=tSiff){ const a=entreE(T,tSiff,tSiff+3.2); aigleMM(c,-260+1560*a,150+30*Math.sin(a*3),2.1,T); } }
      else { butteMM(c); P6.forEach(([x,y],i)=>marmotteMM(c,x,y,SM,{T,k:i})); }
      /* la poussière couvre tout d'un coup : on ne voit pas combien de marmottes rentrent */
      poussiereMM(c,entreE(T,tN0,tN0+.45),entreE(T,tN0+.65,tN0+1.7)); tab.maj(); return; }
    butteMM(c);
    const enR=T>=r, n=enR?nbDitGS(T,D):0;
    if(T>=t9q) bulleNbGS(c,120,116,9,{r:88,z:enR?(T>=tN?zoom(T,tN,.4):1):zoom(T,t9q,.4),lueur:n===4&&T<tVois?1:0,coul:'#2f9e44'});
    /* les têtes sortent du terrier, une par une */
    if(enR) dansTrouMM(c,()=>[XT-128,XT,XT+128].forEach((x,i)=>{ const u=douxE(entreE(T,D[i+1]-.45,D[i+1]+.05)); if(u>0) marmotteMM(c,x,YT+285-195*u,1.34,{T,k:i+6,l:T>=tVois||T>=tN&&T<tN3?0:T>=tTrois||n===i+2?.8:.2}); }));
    P6.forEach(([x,y],i)=>marmotteMM(c,x,y,SM,{T,k:i,l:enR?(T>=tVois||T>=tN6&&T<tN3||T>=D[0]&&T<D[1]-.8?.8:0):T>=t6q&&T<tComb?.7:0}));
    if(!enR&&T>=tComb) demandeCT(c,XT,YT-235,100,zoom(T,tComb,.4));
    if(n){ bulleNbGS(c,420,124,5+n,{r:100,z:zoom(T,D[n-1],.4),lueur:n===4&&T<tVois?1:0}); mainLeveeE(c,806,262,1.75,n-1,'#1c7ed6',{lueur:n>1?.8:0}); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`🕳️ …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[mq('Montre-le')]),
    choix:[[mainsSvgGS(4),mq('quatre')],[mainsSvgGS(6),mq('six',2)],[mainsSvgGS(3),mq('trois')]],reponse:phraseCT(`🕳️${NBSP}${NBSP}3`,[tTrois])});
  const mm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#5c3a1e" stroke-width="4"><ellipse cx="-38" cy="-18" rx="20" ry="11" transform="rotate(-28 -38 -18)" fill="#8a5a34"/><ellipse cx="0" cy="-50" rx="40" ry="52" fill="#a9713a"/><ellipse cx="4" cy="-42" rx="24" ry="36" fill="#e9c79b" stroke="none"/><ellipse cx="-18" cy="-4" rx="16" ry="8" fill="#5c3a1e" stroke="none"/><circle cx="-27" cy="-133" r="9" fill="#5c3a1e" stroke="none"/><ellipse cx="18" cy="-4" rx="16" ry="8" fill="#5c3a1e" stroke="none"/><circle cx="27" cy="-133" r="9" fill="#5c3a1e" stroke="none"/><ellipse cx="0" cy="-112" rx="36" ry="32" fill="#a9713a"/><ellipse cx="0" cy="-100" rx="21" ry="15" fill="#e9c79b" stroke="none"/><ellipse cx="-14" cy="-119" rx="5.5" ry="6.5" fill="#212529" stroke="none"/><circle cx="-12" cy="-121.5" r="1.9" fill="#fff" stroke="none"/><ellipse cx="14" cy="-119" rx="5.5" ry="6.5" fill="#212529" stroke="none"/><circle cx="16" cy="-121.5" r="1.9" fill="#fff" stroke="none"/><ellipse cx="0" cy="-108" rx="7" ry="5" fill="#212529" stroke="none"/><rect x="-6" y="-97" width="6" height="10" rx="2" fill="#fff" stroke="#868e96" stroke-width="1.6"/><rect x="0" y="-97" width="6" height="10" rx="2" fill="#fff" stroke="#868e96" stroke-width="1.6"/><path d="M-32 -70 Q-30 -50 -12 -54" stroke="#8a5a34" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M32 -70 Q30 -50 12 -54" stroke="#8a5a34" stroke-width="10" stroke-linecap="round" fill="none"/></g>`;
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><defs><clipPath id="cdm"><rect width="1000" height="536" rx="40"/></clipPath></defs><g clip-path="url(#cdm)"><rect width="1000" height="536" fill="#d0ebff"/><path d="M40 260 L250 20 L450 260 M480 260 L720 10 L960 260" fill="#91a7c4"/><path d="M250 20 L201 78 L226 70 L250 92 L276 70 L299 78 Z M720 10 L668 64 L695 56 L720 80 L746 56 L772 64 Z" fill="#fff"/><path d="M0 235 Q500 170 1000 235 V536 H0 Z" fill="#8ce99a"/>${[494,312,130].map(x=>mm(x,496,1.95)).join('')}<path d="M592 512 Q610 250 785 246 Q960 250 980 512 Z" fill="#a9713a" stroke="#7c4a1e" stroke-width="8"/><ellipse cx="786" cy="412" rx="160" ry="92" fill="#1b1208"/><text x="786" y="466" font-family="Segoe UI" font-weight="900" font-size="160" fill="#ffd43b" text-anchor="middle">?</text></g></svg>`;
  miniShortGS(outils,q-.3,`Combien sont cachées${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les marmottes de la montagne',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:D[3],tEcrivez}) };
};
