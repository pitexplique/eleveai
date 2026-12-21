/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 28 : « Les deux cactus du désert » (notion « Ajouter et enlever »,
   micro gs_pb_ecart), 20/12/2026. Voix (« Go voix 66-74 et GS 24-31 » du 16/12) : manim/voix/margo-gs-ecart-short.json.
   Le grand cactus a six fleurs ; le petit, sous un drap à l'ombre, en a deux de moins : combien ? A 2, B 8, C 4 → C.
   Les fleurs du petit cactus restent cachées sous le drap jusqu'à la réponse. Parents : cinq pâtes devant vous, trois devant l'enfant.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['ecart']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.125,'01-question':20.38,'01b-reponse':17.725,'02-commentaire':12.155,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tCette=m0('Cette'), tPlu=m0('plu'), tFl0=m0('fleurs');
  const mq=m('01-question'), tGrand=mq('grand'), t6=mq('six'), tPetit=mq('petit'), t2=mq('deux'), tComb=mq('Combien'), tLeve=mq('Lève'), t6d=mq('six',2);
  const mr=m('01b-reponse'), tSix=mr('Six'), tMoins1=mr('moins'), t5=mr('cinq'), tMoins2=mr('moins',2), t4=mr('quatre'), t4b=mr('quatre',2), tHuit=mr('Huit'), tDeuxF=mr('deux');
  const mc=m('02-commentaire'), tCinqC=mc('cinq'), tTroisC=mc('trois'), tComC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tCette-.4, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe CA) ---------- */
  const SOL=640;
  function desertCA(c){ const g=c.createLinearGradient(0,-200,0,SOL); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#fff3bf'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(988,68,48,0,7); c.fill();
    for(const [x,r,k] of [[120,420,'#ffe066'],[700,520,'#fcc419'],[1180,380,'#ffe066']]){ c.fillStyle=k; c.beginPath(); c.ellipse(x,SOL+10,r,r*.3,0,Math.PI,0); c.fill(); }
    c.fillStyle='#f5c26b'; c.fillRect(-200,SOL,1456,600); c.strokeStyle='#e0a84a'; c.lineWidth=4; for(let k=0;k<9;k++){ const x=-150+k*160; c.beginPath(); c.moveTo(x,SOL+30+(k%3)*24); c.quadraticCurveTo(x+40,SOL+20+(k%3)*24,x+80,SOL+30+(k%3)*24); c.stroke(); } }
  function fleurCA(c,x,y,r,{l=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.2,z); haloCT(c,x,y,r+11,r+11,l*1.4); c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle='#f06595'; c.strokeStyle='#a61e4d'; c.lineWidth=2.5; for(let p=0;p<5;p++){ const a=p*1.2566-1.57; c.beginPath(); c.ellipse(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.5,r*.32,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,r*.32,0,7); c.fill(); c.restore(); }
  const vert=(c)=>{ c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; };
  const piquants=(c,pts)=>{ c.strokeStyle='#f8f9fa'; c.lineWidth=2; for(const [x,y] of pts){ c.beginPath(); c.moveTo(x-6,y-4); c.lineTo(x+6,y+4); c.moveTo(x-6,y+4); c.lineTo(x+6,y-4); c.stroke(); } };
  /* le grand cactus (deux bras) : (x, yBas) = le pied ; ses six fleurs, bien séparées */
  const FG=[[0,-456],[-112,-374],[112,-324],[-34,-272],[24,-358],[36,-180]];
  function grandCA(c,x,yBas,{z=[],l=0}={}){ c.save(); c.translate(x,yBas); vert(c);
    c.beginPath(); c.roundRect(-112-26,-374,52,150,26); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-112-26,-250,100,52,26); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(112-26,-324,52,150,26); c.fill(); c.stroke(); c.beginPath(); c.roundRect(12,-200,126,52,26); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-38,-452,76,452,38); c.fill(); c.stroke(); c.fillStyle='#51cf66'; c.fillRect(-36,-246,4,44); c.fillRect(32,-196,4,44);
    c.strokeStyle='rgba(43,138,62,.5)'; c.lineWidth=3; for(const d of [-14,14]){ c.beginPath(); c.moveTo(d,-430); c.lineTo(d,-8); c.stroke(); }
    piquants(c,[[-26,-380],[26,-330],[-26,-250],[26,-120],[-26,-60],[-124,-330],[124,-280],[-90,-224],[90,-174]]); c.restore();
    FG.forEach(([dx,dy],i)=>fleurCA(c,x+dx,yBas+dy,32,{z:z[i]??1,l})); }
  /* le petit cactus rond : ses quatre fleurs sur le dessus */
  const FP=[[-84,-92],[-42,-176],[42,-176],[84,-92]];
  function petitCA(c,x,yBas,{fl=0,l=0}={}){ c.save(); c.translate(x,yBas); vert(c); c.beginPath(); c.ellipse(0,-96,88,100,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(43,138,62,.5)'; c.lineWidth=3; for(const d of [-50,-18,18,50]){ c.beginPath(); c.ellipse(d*.4,-96,Math.abs(d)*.9+8,96,0,-1.4,1.4); c.stroke(); }
    piquants(c,[[-40,-120],[40,-120],[0,-60],[-60,-60],[60,-60]]); c.restore(); if(fl>0) FP.forEach(([dx,dy])=>fleurCA(c,x+dx,yBas+dy,27,{z:fl,l})); }
  function rocherCA(c,x,yBas){ c.fillStyle='#b08968'; c.strokeStyle='#7f5539'; c.lineWidth=5; c.beginPath(); c.moveTo(x-120,yBas); c.bezierCurveTo(x-130,yBas-150,x-70,yBas-270,x+10,yBas-262); c.bezierCurveTo(x+96,yBas-250,x+130,yBas-120,x+120,yBas); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(x+40,yBas-190,40,24,-.4,0,7); c.fill(); c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(x-70,yBas-60,46,40,0,0,7); c.fill(); }
  /* le drap posé sur le petit cactus (a = 1 → 0 quand il tombe) */
  function ombreCA(c,a){ if(a<=0) return; const k=1-a; c.save(); c.globalAlpha=Math.min(1,a*1.6); c.translate(XP+10,SOL+8); c.scale(1+.25*k,Math.max(.04,1-k));
    /* un drap d'ombre (bleu à rayures) posé sur le petit cactus, qui tombe à plat et s'efface à la réponse */
    c.fillStyle='rgba(0,0,0,.14)'; c.beginPath(); c.ellipse(0,4,136,16,0,0,7); c.fill();
    const forme=()=>{ c.beginPath(); c.moveTo(-132,0); c.bezierCurveTo(-140,-150,-90,-250,0,-252); c.bezierCurveTo(90,-250,140,-150,132,0);
      for(let i=0;i<6;i++){ const x0=132-i*44; c.quadraticCurveTo(x0-22,-18,x0-44,0); } c.closePath(); };
    forme(); c.fillStyle='#74c0fc'; c.fill(); c.save(); forme(); c.clip(); c.fillStyle='rgba(255,255,255,.55)'; for(let x=-150;x<160;x+=60) c.fillRect(x,-260,26,270); c.restore();
    forme(); c.strokeStyle='#1971c2'; c.lineWidth=5; c.stroke();
    c.strokeStyle='rgba(25,113,194,.45)'; c.lineWidth=4; for(const [x1,x2] of [[-50,-70],[10,0],[60,80]]){ c.beginPath(); c.moveTo(x1,-200); c.quadraticCurveTo(x1-6,-100,x2,-14); c.stroke(); }
    c.restore(); }
  function pateCA(c,x,y,s,l=0){ c.save(); c.translate(x,y); c.rotate(-.5); haloCT(c,0,0,46*s,31*s,l*1.4); c.scale(s,s); c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,-14); c.lineTo(26,-18); c.lineTo(34,14); c.lineTo(-26,18); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(201,138,0,.55)'; c.lineWidth=3; for(const d of [-14,0,14]){ c.beginPath(); c.moveTo(d-4,-16); c.lineTo(d+4,16); c.stroke(); } c.fillStyle='#f59f00'; c.beginPath(); c.ellipse(30,-2,6,15,.1,0,7); c.fill(); c.restore(); }
  /* une tête dans un médaillon : adulte (cheveux longs) ou enfant */
  function teteCA(c,x,y,R,adulte){ c.fillStyle=adulte?'#fff9db':'#e7f5ff'; c.strokeStyle=adulte?'#f08c00':'#1c7ed6'; c.lineWidth=7; c.beginPath(); c.arc(x,y,R*1.55,0,7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.arc(x,y,R*1.55-3,0,7); c.clip(); if(adulte){ c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(x,y+R*.3,R*1.15,R*1.3,0,0,7); c.fill(); }
    c.fillStyle=adulte?'#e64980':'#2f9e44'; c.beginPath(); c.ellipse(x,y+R*1.9,R*1.3,R*.9,0,0,7); c.fill();
    c.fillStyle=adulte?'#e0a370':'#c68642'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.fillStyle=adulte?'#5c3a1e':'#212529'; c.beginPath(); c.arc(x,y-R*.15,R*1.03,Math.PI*1.05,Math.PI*1.95); c.fill();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(x+g*R*.34,y,R*.11,0,7); c.fill(); } c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(x,y+R*.24,R*.34,.25,Math.PI-.25); c.stroke(); c.restore(); }
  const XG=190, XP=470, XR=752, HM=[855,320,1.2], CPT=[470,262,60], GRISP=[610,150,58];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,215); c.fillStyle='#d4a373'; c.fillRect(-40,560,1136,200); /* la table descend jusqu'en bas du tableau */ const XC=i=>322+i*150;
      teteCA(c,110,332,50,true); teteCA(c,110,596,42,false);
      for(let i=0;i<5;i++) pateCA(c,XC(i),332,1.6*Math.min(1.1,zoom(T,tCinqC-.6+i*.12,.35)),T>=tCinqC&&T<tTroisC-.4?.7:0);
      for(let i=0;i<3;i++) pateCA(c,XC(i),596,1.6*Math.min(1.1,zoom(T,tTroisC-.5+i*.12,.35)),T>=tTroisC&&T<tComC-.4?.7:0);
      if(T>=tCinqC) bulleNbGS(c,110,186,5,{r:44,z:Math.min(1.06,zoom(T,tCinqC,.4)),coul:'#e8590c'}); if(T>=tTroisC) bulleNbGS(c,110,466,3,{r:38,z:Math.min(1.06,zoom(T,tTroisC,.4))});
      if(T>=tComC) demandeCT(c,900,128,84,zoom(T,tComC,.4)); tab.maj(); return; }
    desertCA(c); rocherCA(c,XR,SOL); const enR=T>=r;
    const zf=i=>T<q?(T>=tFl0-.5?zoom(T,tFl0-.5+i*.16,.35):0):1;
    grandCA(c,XG,SOL,{z:[0,1,2,3,4,5].map(zf),l:!enR&&T>=t6-.1&&T<tPetit-.3?.8:enR&&T>=tSix-.1&&T<tMoins1?.7:0});
    const ombre=enR?1-douxE(entreE(T,t4+.3,t4+1.4)):1, fl=enR&&T>=t4+.5?Math.min(1.1,zoom(T,t4+.5,.4)):0;
    /* « le petit cactus » : une lueur derrière le drap */ if(!enR&&T>=tPetit-.1&&T<tComb-.3) haloCT(c,XP+10,SOL-124,150,150,1.4);
    /* rien ne dépasse sous le drap tant qu'il n'a pas bougé */ if(ombre<1) petitCA(c,XP,SOL,{fl,l:T>=t4b-.1&&T<tHuit-.3?.9:0}); ombreCA(c,ombre);
    if(T<q){ /* il a plu un peu cette nuit */ const u=entreE(T,tPlu-.8,tPlu+1.6); if(u>0&&u<1){ c.save(); c.globalAlpha=Math.sin(Math.PI*u); c.fillStyle='#e9ecef'; for(const [a,b,d] of [[-60,10,48],[0,-14,62],[64,8,50]]){ c.beginPath(); c.arc(520+a,110+b,d,0,7); c.fill(); }
        c.strokeStyle='#4dabf7'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<9;k++){ const y=170+((T*420+k*61)%300); c.beginPath(); c.moveTo(430+k*22,y); c.lineTo(424+k*22,y+22); c.stroke(); } c.lineCap='butt'; c.restore(); }
      tab.maj(); return; }
    if(T>=t6) bulleNbGS(c,76,82,6,{r:52,z:Math.min(1.06,zoom(T,t6,.4)),lueur:enR&&T>=tSix-.1&&T<tMoins1?1:0});
    if(!enR&&T>=t2){ bulleNbGS(c,610,150,2,{r:52,z:zoom(T,t2,.4),coul:'#e8590c',lueur:T<tComb-.3?.8:0}); }
    if(!enR&&T>=tComb) demandeCT(c,CPT[0],CPT[1],CPT[2],zoom(T,tComb,.4));
    /* les doigts : six levés, puis on en baisse un, puis encore un */
    const nd=enR?(T>=tMoins2?4:T>=tMoins1?5:6):6; if(enR&&T>=tSix-.1&&T<tHuit-.3) haloCT(c,HM[0],HM[1]-76*HM[2],(nd>5?128:66)*HM[2],98*HM[2],.8); if(T>=t6d) mainsGS(c,HM[0],HM[1],nd,HM[2]*(enR?1:Math.min(1.08,zoom(T,t6d,.4))),{manche:'#1c7ed6'});
    if(enR){ const nb=T>=t4?4:T>=t5?5:0; if(nb) bulleNbGS(c,CPT[0],CPT[1],nb,{r:CPT[2],z:zoom(T,nb===4?(T>=t4b?t4b:t4):t5,.4),lueur:nb===4&&T>=t4b-.1&&T<tHuit-.3?1:0});
      if(T>=tDeuxF) bulleNbGS(c,GRISP[0],GRISP[1],2,{r:GRISP[2],z:zoom(T,tDeuxF,.4),coul:GRIS}); else if(T>=tHuit) bulleNbGS(c,GRISP[0],GRISP[1],8,{r:GRISP[2],z:zoom(T,tHuit,.4),coul:GRIS}); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`🌸 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[tLeve]),
    choix:[[mainsSvgGS(2),mq('deux',2)],[mainsSvgGS(8),mq('huit')],[mainsSvgGS(4),mq('quatre')]],reponse:phraseCT(`🌸${NBSP}${NBSP}4`,[t4])});
  const fl=(x,y)=>`<g transform="translate(${x} ${y})">${[0,1,2,3,4].map(p=>{ const a=p*1.2566-1.57; return `<ellipse cx="${Math.cos(a)*15}" cy="${Math.sin(a)*15}" rx="14" ry="9" transform="rotate(${a*57.3} ${Math.cos(a)*15} ${Math.sin(a)*15})" fill="#f06595" stroke="#a61e4d" stroke-width="2"/>`; }).join('')}<circle r="9" fill="#ffd43b"/></g>`;
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><defs><linearGradient id="gca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#fff3bf"/></linearGradient></defs><rect width="1000" height="536" rx="40" fill="url(#gca)"/><path d="M0 470 H1000 V496 A40 40 0 0 1 960 536 H40 A40 40 0 0 1 0 496 Z" fill="#f5c26b"/>
<g fill="#51cf66" stroke="#2b8a3e" stroke-width="6"><rect x="94" y="150" width="46" height="130" rx="23"/><rect x="94" y="258" width="90" height="46" rx="23"/><rect x="306" y="190" width="46" height="130" rx="23"/><rect x="216" y="298" width="136" height="46" rx="23"/><rect x="190" y="70" width="70" height="400" rx="35"/></g>${[[225,66],[117,146],[329,186],[190,170],[260,140],[260,330]].map(([x,y])=>fl(x,y)).join('')}
<path transform="translate(32 0)" d="M690 470 C680 340 740 220 820 226 C910 232 950 360 940 470 Z" fill="#b08968" stroke="#7f5539" stroke-width="6"/><pattern id="rca" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="#74c0fc"/><rect width="26" height="10" fill="#c5e4fd"/></pattern><ellipse cx="560" cy="474" rx="136" ry="16" fill="rgba(0,0,0,.14)"/><path d="M428 470 C420 320 470 218 560 216 C650 218 700 320 692 470 Q670 452 648 470 Q626 452 604 470 Q582 452 560 470 Q538 452 516 470 Q494 452 472 470 Q450 452 428 470 Z" fill="url(#rca)" stroke="#1971c2" stroke-width="6"/><g stroke="rgba(25,113,194,.45)" stroke-width="5" fill="none"><path d="M510 270 Q504 370 490 456"/><path d="M570 270 Q564 370 560 456"/><path d="M620 270 Q614 370 640 456"/></g><circle cx="560" cy="112" r="74" fill="#fff" stroke="#c2255c" stroke-width="10"/><text x="560" y="158" font-family="Segoe UI" font-weight="900" font-size="128" text-anchor="middle" fill="#c2255c">?</text></svg>`;
  miniShortGS(outils,q-.3,`Combien de fleurs${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les deux cactus du désert',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:t4b,tEcrivez}) };
};
