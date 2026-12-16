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
    c.fillStyle='#adb5bd'; c.strokeStyle='#868e96'; c.lineWidth=4; for(const [x,y,w] of [[590,694,46],[1010,704,46]]){ c.beginPath(); c.moveTo(x-w,y); c.quadraticCurveTo(x-w*.8,y-w*.9,x,y-w*.8); c.quadraticCurveTo(x+w,y-w*.7,x+w,y); c.closePath(); c.fill(); c.stroke(); } }
  /* le terrier : une butte et un grand trou noir ; XT, YT = le milieu du trou */
  const XT=830, YT=560;
  function butteMM(c){ c.fillStyle='#a9713a'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.moveTo(XT-215,YT+64); c.quadraticCurveTo(XT-180,YT-110,XT,YT-112); c.quadraticCurveTo(XT+180,YT-110,XT+215,YT+64); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1b1208'; c.beginPath(); c.ellipse(XT,YT,168,62,0,0,7); c.fill(); }
  /* ce qui entre dans le trou ou en sort : coupé par le bord du trou */
  function dansTrouMM(c,dessin){ c.save(); c.beginPath(); c.rect(-200,-200,1456,200+YT); c.ellipse(XT,YT,168,62,0,0,Math.PI); c.clip(); dessin(); c.restore(); c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.ellipse(XT,YT,168,62,0,0,Math.PI); c.stroke(); }
  /* une marmotte debout : (x, yBas) = les pattes, ≈ 150 s de haut */
  function marmotteMM(c,x,yBas,s,{l=0,T=0,k=0}={}){ haloCT(c,x,yBas-76*s,66*s,92*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#5c3a1e'; c.lineWidth=4;
    c.fillStyle='#8a5a34'; c.beginPath(); c.ellipse(-44,-18,26,11,-.5,0,7); c.fill(); c.stroke(); c.fillStyle='#a9713a'; c.beginPath(); c.ellipse(0,-50,40,52,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e9c79b'; c.beginPath(); c.ellipse(4,-42,24,36,0,0,7); c.fill();
    c.fillStyle='#5c3a1e'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*18,-4,16,8,0,0,7); c.fill(); c.beginPath(); c.arc(g*27,-133,9,0,7); c.fill(); }
    c.fillStyle='#a9713a'; c.beginPath(); c.ellipse(0,-112,36,32,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e9c79b'; c.beginPath(); c.ellipse(0,-100,21,15,0,0,7); c.fill(); c.fillStyle='#212529'; const cl=Math.sin(T*.9+k*2)>.985?.15:1; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*14,-119,5,6*cl,0,0,7); c.fill(); } c.beginPath(); c.ellipse(0,-108,7,5,0,0,7); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.roundRect(-6,-97,6,10,2); c.roundRect(0,-97,6,10,2); c.fill(); c.stroke(); c.strokeStyle='#8a5a34'; c.lineWidth=10; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*32,-70); c.quadraticCurveTo(g*30,-50,g*12,-54); c.stroke(); } c.lineCap='butt'; c.restore(); }
  function aigleMM(c,x,y,s,T){ c.save(); c.translate(x,y); c.scale(s,s); const b=Math.sin(T*3)*8; c.fillStyle='#5c3a1e'; c.beginPath(); c.moveTo(0,-6); c.quadraticCurveTo(-50,-34-b,-104,-6-b); c.quadraticCurveTo(-50,-8,0,12); c.quadraticCurveTo(50,-8,104,-6-b); c.quadraticCurveTo(50,-34-b,0,-6); c.fill(); c.beginPath(); c.ellipse(0,4,14,26,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,-20,10,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.moveTo(-4,-27); c.lineTo(4,-27); c.lineTo(0,-38); c.closePath(); c.fill(); c.restore(); }
  const P6=[[105,510],[275,510],[445,510],[95,700],[265,700],[435,700]], P3=[[650,440],[830,440],[1000,440]];
  function pateMM(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#ffe066'; c.strokeStyle='#c98a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-32); c.lineTo(0,-10); c.lineTo(50,-32); c.lineTo(42,0); c.lineTo(50,32); c.lineTo(0,10); c.lineTo(-50,32); c.lineTo(-42,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-9,-8); c.lineTo(-9,8); c.moveTo(9,-8); c.lineTo(9,8); c.stroke(); c.restore(); }
  /* la main d'un adulte, à plat, qui cache ; (x, y) = le milieu des doigts */
  function mainPlateMM(c,x,y){ c.save(); c.translate(x,y); c.fillStyle='#4dabf7'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(170,-84,420,168,20); c.fill(); c.stroke(); c.fillStyle='#e0a370'; c.strokeStyle='#a0612b'; c.lineWidth=5; c.save(); c.translate(70,-84); c.rotate(.5); c.beginPath(); c.roundRect(-170,-26,200,54,27); c.fill(); c.stroke(); c.restore(); for(const [dy,L] of [[-74,190],[-24,214],[26,206],[74,170]]){ c.beginPath(); c.roundRect(-L-10,dy-27,L+60,54,27); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(-20,-104,220,208,56); c.fill(); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,330); for(let i=0;i<7;i++) if(T>=tSept-.4+i*.1) pateMM(c,78+i*134,530,1.1*zoom(T,tSept-.4+i*.1,.4)); if(T>=tSept) bulleNbGS(c,210,170,7,{r:88,z:zoom(T,tSept,.4),coul:'#2f9e44'});
      if(T>=tCachez-.5){ const u=douxE(entreE(T,tCachez-.5,tCachez+.5)); mainPlateMM(c,770+520*(1-u),530); } if(T>=tComC) demandeCT(c,770,170,88,zoom(T,tComC,.4)); tab.maj(); return; }
    montagneMM(c); butteMM(c);
    if(T<q){ const u=douxE(entreE(T,tCache-.5,tCache+.5)), l9=T>=tNeuf0&&T<tNeuf0+1.2?.5:0; if(T>=tSiff){ const a=entreE(T,tSiff,tSiff+4); aigleMM(c,-120+1300*a,130+30*Math.sin(a*3),1,T); }
      /* elles filent dans le trou, toutes ensemble */
      if(u<1) dansTrouMM(c,()=>P3.forEach(([x,y],i)=>marmotteMM(c,x+(XT+(i-1)*98-x)*Math.min(1,u*1.6),y+(YT+215-y)*u-90*Math.sin(Math.PI*u),1.02,{T,k:i+6,l:l9}))); P6.forEach(([x,y],i)=>marmotteMM(c,x,y,1.08,{T,k:i,l:l9})); tab.maj(); return; }
    const enR=T>=r, n=enR?nbDitGS(T,D):0;
    if(T>=t9q) bulleNbGS(c,130,122,9,{r:78,z:enR?(T>=tN?zoom(T,tN,.4):1):zoom(T,t9q,.4),lueur:n===4&&T<tVois?1:0,coul:'#2f9e44'});
    /* les têtes sortent du terrier, une par une */
    if(enR) dansTrouMM(c,()=>[XT-98,XT,XT+98].forEach((x,i)=>{ const u=douxE(entreE(T,D[i+1]-.45,D[i+1]+.05)); if(u>0) marmotteMM(c,x,YT+215-135*u,1.02,{T,k:i+6,l:T>=tVois||T>=tN&&T<tN3?0:T>=tTrois||n===i+2?.8:.2}); }));
    P6.forEach(([x,y],i)=>marmotteMM(c,x,y,1.08,{T,k:i,l:enR?(T>=tVois||T>=tN6&&T<tN3||T>=D[0]&&T<D[1]-.8?.8:0):T>=t6q&&T<tComb?.7:0}));
    if(!enR&&T>=tComb) demandeCT(c,XT,YT-190,72,zoom(T,tComb,.4));
    if(n){ bulleNbGS(c,440,140,5+n,{r:94,z:zoom(T,D[n-1],.4),lueur:n===4&&T<tVois?1:0}); mainLeveeE(c,720,250,1.5,n-1,'#1c7ed6',{lueur:n>1?.8:0}); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`🕳️ …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[mq('Montre-le')]),
    choix:[[mainsSvgGS(4),mq('quatre')],[mainsSvgGS(6),mq('six',2)],[mainsSvgGS(3),mq('trois')]],reponse:phraseCT(`🕳️${NBSP}${NBSP}3`,[tTrois])});
  const mm=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#5c3a1e" stroke-width="3"><ellipse cx="0" cy="0" rx="22" ry="30" fill="#a9713a"/><ellipse cx="2" cy="5" rx="13" ry="20" fill="#e9c79b" stroke="none"/><circle cx="-15" cy="-46" r="5" fill="#5c3a1e"/><circle cx="15" cy="-46" r="5" fill="#5c3a1e"/><ellipse cx="0" cy="-34" rx="20" ry="18" fill="#a9713a"/><circle cx="-7" cy="-38" r="3" fill="#212529" stroke="none"/><circle cx="7" cy="-38" r="3" fill="#212529" stroke="none"/><ellipse cx="0" cy="-30" rx="4" ry="3" fill="#212529" stroke="none"/></g>`;
  const miniD=`<svg width="330" height="330" viewBox="0 0 330 330"><rect width="330" height="330" rx="24" fill="#d0ebff"/><path d="M20 160 L110 40 L190 160 M150 160 L240 60 L320 160" fill="#91a7c4"/><path d="M0 150 Q165 120 330 150 V306 Q330 330 306 330 H24 Q0 330 0 306 Z" fill="#8ce99a"/>${mm(60,200)}${mm(130,240)}<path d="M170 300 Q190 190 245 190 Q300 190 320 300 Z" fill="#a9713a" stroke="#7c4a1e" stroke-width="4"/><ellipse cx="245" cy="262" rx="52" ry="30" fill="#1b1208"/><text x="245" y="280" font-family="Segoe UI" font-weight="900" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Combien sont cachées${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les marmottes de la montagne',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:D[3],tEcrivez}) };
};
