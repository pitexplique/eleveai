/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 16 : « Les hirondelles sur les fils » (notion « Composer les nombres »,
   micro gs_compo_cinq), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-cinq-short.json.
   Cinq hirondelles en haut, trois en bas : combien ? A 6, B 8, C 7 → B. Parents : montrer neuf avec ses doigts.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['cinq']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.21,'01-question':20.71,'01b-reponse':19.08,'02-commentaire':10.22,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tFin=m0('fin'), tPosent=m0('posent');
  const mq=m('01-question'), tHaut=mq('haut'), t5q=mq('cinq'), tBas=mq('bas'), t3q=mq('trois'), tComb=mq('Combien');
  const mr=m('01b-reponse'), D=[mr('Cinq'),mr('six'),mr('sept'),mr('huit')], tH8=mr('Huit',2), tH5=mr('cinq',2), tH3=mr('trois'), tBon=mr('Bon');
  const mc=m('02-commentaire'), tNeuf=mc('neuf'), tDoigts=mc('doigts'), tComC=mc('Commence-t-il'), tEcrivez=mc('Écrivez-le');
  const finTitre=tFin-.5;

  /* ---------- dessins locaux (suffixe HI) ---------- */
  const X0=34, X1=1022, YH=318, YB=508;
  function cielHI(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120); c.fillStyle='rgba(255,255,255,.85)'; for(const [x,y,s] of [[140,90,1],[760,70,.8]]){ for(const [a,b,d] of [[-46,8,28],[-10,-8,38],[34,4,30]]){ c.beginPath(); c.arc(x+a*s+Math.sin(T*.2)*8,y+b*s,d*s,0,7); c.fill(); } }
    c.fillStyle='#ffd43b'; c.fillRect(-200,640,1456,400); c.fillStyle='#fab005'; for(let k=0;k<26;k++) c.fillRect(-40+k*44,652+(k%3)*18,26,6); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(260,648,420,34,0,Math.PI,0); c.fill(); }
  const yFil=(y,x)=>{ const u=(x-X0)/(X1-X0); return y+60*u*(1-u); };
  function filsHI(c,lH=0){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; for(const x of [X0,X1]){ c.beginPath(); c.roundRect(x-13,YH-60,26,560,4); c.fill(); c.stroke(); }
    for(const [y,l] of [[YH,lH],[YB,0]]){ if(l>0){ c.strokeStyle=`rgba(255,212,59,${.9*l})`; c.lineWidth=20; c.beginPath(); c.moveTo(X0,y); c.quadraticCurveTo((X0+X1)/2,y+30,X1,y); c.stroke(); } c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(X0,y); c.quadraticCurveTo((X0+X1)/2,y+30,X1,y); c.stroke(); } }
  /* une hirondelle : posée (x, y = les pattes) ou en vol ; longue queue fourchue, gorge rousse, ventre blanc */
  function hirondelleHI(c,x,y,s,{vol=0,l=0,T=0,k=0}={}){ c.save(); c.translate(x,y); if(l>0) haloCT(c,0,-40*s,70*s,62*s,l); c.scale(s,s); c.lineWidth=3; c.strokeStyle='#0b1f4b';
    if(vol){ c.translate(0,-38); c.rotate(-.18); const b=Math.sin(T*13+k)*34; c.fillStyle='#1c3f94'; c.beginPath(); c.moveTo(-4,-4); c.quadraticCurveTo(-20,-40-b,-66,-52-b); c.quadraticCurveTo(-34,-14-b*.3,10,6); c.closePath(); c.fill(); c.stroke(); }
    else { c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-5,-14); c.lineTo(-5,2); c.moveTo(7,-14); c.lineTo(7,2); c.stroke(); c.strokeStyle='#0b1f4b'; c.lineWidth=3; c.translate(0,-38); c.rotate(-.75); }
    c.fillStyle='#1c3f94'; c.beginPath(); c.moveTo(-28,-6); c.lineTo(-84,-16); c.lineTo(-56,0); c.lineTo(-84,16); c.lineTo(-28,8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#1c3f94'; c.beginPath(); c.ellipse(0,0,36,21,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(4,9,27,11,0,0,7); c.fill();
    c.save(); c.translate(36,-8); if(!vol) c.rotate(.7); c.fillStyle='#1c3f94'; c.beginPath(); c.arc(0,0,18,0,7); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(7,9,10,7,-.4,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(6,-4,5.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(7.5,-4,3,0,7); c.fill(); c.beginPath(); c.moveTo(16,-3); c.lineTo(28,2); c.lineTo(15,5); c.closePath(); c.fill(); c.restore();
    c.fillStyle='#16337a'; if(vol){ const b=Math.sin(T*13+k)*34; c.beginPath(); c.moveTo(-10,0); c.quadraticCurveTo(-4,-46-b,-38,-70-b); c.quadraticCurveTo(0,-34-b*.4,18,0); c.closePath(); c.fill(); c.stroke(); } else { c.beginPath(); c.moveTo(16,-12); c.quadraticCurveTo(-20,-18,-62,-2); c.quadraticCurveTo(-20,12,14,4); c.closePath(); c.fill(); c.stroke(); }
    c.restore(); }
  const PX=i=>170+(i%5)*175, PL=i=>[PX(i),yFil(i<5?YH:YB,PX(i))];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,560); enfantE(c,270,900,2.9,{k:3,bras:0}); tableCT2(c); const z=zoom(T,tDoigts-1,.4); if(T>=tDoigts-1){ mainLeveeE(c,640,590,1.7*z,0,'#fcc419'); mainLeveeE(c,830,590,1.7*z,0,'#fcc419',{droite:false}); }
      if(T>=tNeuf) bulleNbGS(c,640,170,9,{r:96,z:zoom(T,tNeuf,.4),coul:'#2f9e44'}); if(T>=tComC) demandeCT(c,880,170,86,zoom(T,tComC,.4)); tab.maj(); return; }
    cielHI(c,T); const enR=T>=r, n=enR?nbDitGS(T,D):0;
    filsHI(c,enR?(T>=tBon?0:T<D[1]-.8&&T>=D[0]-.2||T>=tH5&&T<tH3?1:n>1&&T<tH8?.4:0):0);
    for(let i=0;i<8;i++){ const [x,y]=PL(i), h=i<5;
      if(T<q){ /* elles arrivent en volant, l'une après l'autre */ const t=tPosent-1.7+(i<5?4-i:12-i)*.4, v=entreE(T,t,t+1.5), u=1-(1-v)*(1-v); if(u<1){ if(u>0) hirondelleHI(c,x-1150*(1-u),y-230*(1-u)*(i<5?1:.6),1.32,{vol:1,T,k:i}); } else hirondelleHI(c,x,y,1.32,{T,k:i}); continue; }
      if(enR&&T>=tBon){ const t=tBon+(i<5?4-i:7-i)*.15, u=entreE(T,t,t+2.2), w=u*u; if(u>0){ hirondelleHI(c,x+900*w,y-620*w-20*Math.min(1,u*8),1.32,{vol:1,T,k:i}); continue; } }
      const l=enR?(h?(T<D[1]-.8&&T>=D[0]-.2||T>=tH5&&T<tH3?.9:0):T>=tH3?.9:T>=tH8?0:n===i-3?.95:n>i-3?.25:0):h?(T>=t5q&&T<tBas-.6?.7:0):(T>=t3q&&T<tComb?.7:0); hirondelleHI(c,x,y,1.32,{l,T,k:i}); }
    if(!enR&&T>=tComb) demandeCT(c,528,90,72,zoom(T,tComb,.4));
    if(n&&T<tBon){ bulleNbGS(c,528,90,4+n,{r:74,z:zoom(T,T>=tH8?tH8:D[n-1],.4),lueur:n===4?1:0}); mainLeveeE(c,770,674,1.02,5,'#1c7ed6',{lueur:n===1||T>=tH5&&T<tH3?.8:0}); mainLeveeE(c,920,674,1.02,n-1,'#1c7ed6',{droite:false,lueur:n>1&&!(T>=tH5&&T<tH3)?.8:0}); }
    tab.maj(); }
  /* le bord de la table, devant l'enfant */
  function tableCT2(c){ c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-40,620,1136,400,12); c.fill(); c.stroke(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:com,phrase:phraseCT(`🐦‍⬛ …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[mq('Lève')]),
    choix:[[mainsSvgGS(6),mq('six')],[mainsSvgGS(8),mq('huit')],[mainsSvgGS(7),mq('sept')]],reponse:phraseCT(`🐦‍⬛${NBSP}${NBSP}8`,[D[3]])});
  const hi=(x,y)=>`<path d="M${x-3} ${y+8} V${y+23} M${x+5} ${y+6} V${y+23}" stroke="#5c3a1e" stroke-width="2.4"/><g transform="translate(${x} ${y}) rotate(-40)"><path d="M-14 -3 L-46 -9 L-30 0 L-46 9 L-14 5 Z" fill="#1c3f94"/><ellipse rx="20" ry="12" fill="#1c3f94"/><ellipse cx="3" cy="5" rx="15" ry="6" fill="#fff"/><g transform="translate(20 -4) rotate(40)"><circle r="10" fill="#1c3f94"/><ellipse cx="4" cy="5" rx="5" ry="4" fill="#e8590c"/><circle cx="3" cy="-2" r="3.2" fill="#fff"/><circle cx="3.8" cy="-2" r="1.7" fill="#212529"/><path d="M9 -2 L16 1 L8 3 Z" fill="#212529"/></g></g>`;
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><defs><linearGradient id="gci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d8ff"/><stop offset="1" stop-color="#ffe8cc"/></linearGradient></defs><rect width="1000" height="536" rx="40" fill="url(#gci)"/><path d="M34 60 V500 M966 60 V500" stroke="#8a5a2b" stroke-width="24" stroke-linecap="round"/><path d="M26 208 Q500 232 974 208 M26 458 Q500 482 974 458" stroke="#343a40" stroke-width="8" fill="none"/>${[[0,155],[1,159],[2,161],[3,159],[4,155],[0,405],[1,409],[2,411]].map(([k,y])=>`<g transform="translate(${148+k*178} ${y}) scale(2.5)">${hi(0,0)}</g>`).join('')}</svg>`;
  miniShortGS(outils,q-.3,`Combien d’hirondelles${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les hirondelles sur les fils',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:D[3],tEcrivez}) };
};
