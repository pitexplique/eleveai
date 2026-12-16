/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 08 : « Les vélos de la réparatrice » (notion « Comparer des quantités »,
   micro gs_quantite_comparer : comparer en comptant), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-comparer-paysage.json.
   Amina répare les vélos. Six vélos rouges serrés, cinq bleus écartés : presque la même longueur, alors on compte.
   Une bande 1 → 6 : on dit cinq, puis six ; six vient après cinq : il y a plus de vélos rouges.
   Q1 : sept pneus noirs serrés, sept gris écartés → C (deux mains qui tapent).
   Q2 : le club de foot apporte sept vélos (ballon), l'école neuf (cartable) → B ; la bande 1 → 9, neuf vient après sept.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Pendant une question, la carte est à droite : on dessine à GAUCHE (x < 470).
   ============================================================ */

FILMS['comparer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.605,'01-yeux':11.9,'02-compter':29.24,'03-comparer':13.725,'04-question':19.315,'04b-reponse':40.74,
    '05-question':25.72,'05b-reponse':15.525,'06-appris':11.025,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-yeux':1.2,'02-compter':1.2,'03-comparer':1.4,
    '04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,yeu,cpt,cmp,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const compte=(mf,mots,rangs,e0)=>{ const d=mots.map((w,k)=>mf(w,rangs[k])); return [d,d.map((t,k)=>k===0?t-.55:mf('encore',e0+k-1))]; };
  const N7=['un','deux','trois','quatre','cinq','six','sept'];
  const m0=(w,k=1)=>mot('00-accroche',w,k), tAtelier0=m0('latelier'), tAmina0=m0('Amina'), tVelos0=m0('vélos'), tPlus0=m0('plus');
  const m1=(w,k=1)=>mot('01-yeux',w,k), tRouges1=m1('rouges'), tBleus1=m1('bleus'), tPresque1=m1('presque'), tCompte1=m1('compte');
  const m2=(w,k=1)=>mot('02-compter',w,k), tBleus2=m2('bleus');
  const [ditsR,touchR]=compte(m2,N7.slice(0,6),[1,1,1,1,1,1],1), [ditsB,touchB]=compte(m2,N7.slice(0,5),[7,2,2,2,2],6);
  const m3=(w,k=1)=>mot('03-comparer',w,k), tSix3=m3('Six'), tCinq3=m3('cinq'), tCompte3=m3('compte'), tCinqB3=m3('cinq',2), tSixB3=m3('six',2), tApres3=m3('après'), tPlusR3=m3('plus',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tYQ1=mq1('Y'), tNombreQ1=mq1('nombre'), tCompteQ1=mq1('Compte-les');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tSeptF1=mr1('sept',3), tMeme1=mr1('même');
  const [ditsN,touchN]=compte(mr1,N7,[1,1,1,1,1,1,1],1), [ditsG,touchG]=compte(mr1,N7,[8,2,2,2,2,2,2],7);
  const mq2=(w,k=1)=>mot('05-question',w,k), tSeptQ2=mq2('sept'), tNeufQ2=mq2('neuf'), tQuiQ2=mq2('Qui'), tPlusQ2=mq2('plus'), tMontreQ2=mq2('Montre');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tApres2=mr2('après'), tNeufF2=mr2('neuf',3), tPlusF2=mr2('plus',2);
  const ditsBande=['un','deux','trois','quatre','cinq','six','sept','huit','neuf'].map(w=>mr2(w));
  const mA=(w,k=1)=>mot('06-appris',w,k), tPareilA=mA('pareil'), tChaqueA=mA('chaque'), tApresA=mA('après');
  const finTitre=tAtelier0-.1;

  /* ---------- dessins locaux (suffixe CO) ---------- */
  const halo=(c,x,y,rx,ry,l)=>{ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); };
  function atelierCO(c,{sol=620,outils=true}={}){ c.fillStyle='#e9ecef'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#dee2e6'; for(let x=0;x<1100;x+=140) c.fillRect(x,0,6,sol);
    if(outils){ c.fillStyle='#ffe8cc'; c.strokeStyle='#a0663a'; c.lineWidth=6; c.beginPath(); c.roundRect(560,50,440,200,8); c.fill(); c.stroke();
      c.strokeStyle='#495057'; c.lineWidth=10; c.lineCap='round';
      for(const [x,a] of [[620,.2],[700,-.15],[780,.1]]){ c.save(); c.translate(x,150); c.rotate(a); c.beginPath(); c.moveTo(0,-70); c.lineTo(0,60); c.stroke(); c.lineWidth=6; c.beginPath(); c.arc(0,-78,16,.6,2.6+3.1); c.stroke(); c.restore(); c.lineWidth=10; }
      c.lineCap='butt'; c.strokeStyle='#212529'; c.lineWidth=12; c.beginPath(); c.arc(900,150,62,0,7); c.stroke(); c.lineWidth=2; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(900,150); c.lineTo(900+Math.cos(a)*58,150+Math.sin(a)*58); c.stroke(); } }
    c.fillStyle='#868e96'; c.fillRect(-200,sol,1456,600); c.fillStyle='#adb5bd'; c.fillRect(-200,sol,1456,12); }
  function roueCO(c,x,y,r){ c.strokeStyle='#212529'; c.lineWidth=r*.2; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=1.5; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9); c.stroke(); }
    c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*.14,0,7); c.fill(); }
  /* un vélo de profil : (x, yBas) = le milieu, au sol ; environ 120 de large à s = 1 */
  function veloCO(c,x,yBas,s,coul,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-40,72,50,lueur);
    const r=26; roueCO(c,-38,-r,r); roueCO(c,38,-r,r);
    c.strokeStyle=coul; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(-38,-r); c.lineTo(-8,-r); c.lineTo(22,-58); c.lineTo(-18,-58); c.lineTo(-38,-r); c.moveTo(-8,-r); c.lineTo(-20,-66); c.moveTo(22,-58); c.lineTo(38,-r); c.moveTo(22,-58); c.lineTo(26,-74); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-30,-72,22,7,3); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(18,-76); c.lineTo(34,-76); c.stroke(); c.restore(); }
  function pneuCO(c,x,y,r,coul,{lueur=0}={}){ halo(c,x,y,r*1.4,r*1.4,lueur); c.strokeStyle=coul; c.lineWidth=r*.42; c.beginPath(); c.arc(x,y,r*.78,0,7); c.stroke();
    c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r*.78,3.5,4.6); c.stroke(); }
  /* la bande des nombres : n cases à partir de x0 ; montre(k) dit si le chiffre k est écrit ; lueur(k) */
  function bandeCO(c,x0,y,n,w,{montre=()=>true,lueur=()=>0}={}){ for(let k=1;k<=n;k++){ const x=x0+(k-1)*w;
      const l=lueur(k); if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.beginPath(); c.roundRect(x-8,y-w*.5-8,w-4+16,w+16,14); c.fill(); }
      c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y-w*.5,w-6,w,10); c.fill(); c.stroke();
      if(montre(k)){ c.fillStyle=l>0?'#c2255c':'#1c7ed6'; c.font=`900 ${Math.round(w*.62)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(k),x+(w-6)/2,y+2); } } }
  const flecheCO=(c,x0,x1,y,u)=>{ if(u<=0) return; const xe=x0+(x1-x0)*Math.min(1,u); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo((x0+xe)/2,y-40,xe,y); c.stroke();
    if(u>=1){ c.beginPath(); c.moveTo(x1,y); c.lineTo(x1-18,y-14); c.lineTo(x1-6,y-22); c.closePath(); c.fill(); } };
  const flecheLongCO=(c,x0,x1,y)=>{ c.strokeStyle='#495057'; c.fillStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(x0+16,y); c.lineTo(x1-16,y); c.stroke();
    for(const [x,d] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+d*22,y-12); c.lineTo(x+d*22,y+12); c.closePath(); c.fill(); } };
  function ballonCO(c,x,y,r){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); for(let k=0;k<5;k++){ const a=-Math.PI/2+k*2*Math.PI/5; c.lineTo(x+Math.cos(a)*r*.38,y+Math.sin(a)*r*.38); } c.closePath(); c.fill(); }
  function cartableCO(c,x,yBas,w,{lueur=0}={}){ const h=w*.8; halo(c,x,yBas-h/2,w*.8,h*.75,lueur);
    c.fillStyle='#e03131'; c.strokeStyle='#862e09'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h*.45,[12,12,6,6]); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.fillRect(x-8,yBas-h*.6,16,14); c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.arc(x,yBas-h,w*.2,Math.PI,0); c.stroke(); }
  function tapeCO(c,x,y,s,T){ const e=Math.abs(Math.sin(T*6))*40*s;
    mainLeveeE(c,x-40*s-e,y,1.6*s,5,'#4dabf7',{a:.35}); mainLeveeE(c,x+40*s+e,y,1.6*s,5,'#4dabf7',{droite:false,a:-.35}); }

  /* ---------- les scènes ---------- */
  const VR=[0,1,2,3,4,5].map(k=>[120+k*150,300]), VB=[0,1,2,3,4].map(k=>[120+k*187,580]);
  function deuxRangees(c,T,{lR=()=>0,lB=()=>0}={}){ VR.forEach(([x,y],i)=>veloCO(c,x,y,1.05,'#e03131',{lueur:lR(i)})); VB.forEach(([x,y],i)=>veloCO(c,x,y,1.05,'#1c7ed6',{lueur:lB(i)})); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : deux rangées et leurs bulles ; la bande (le plus loin s'allume) ; deux mains qui tapent */
      atelierCO(c,{outils:false});
      if(T>=tPareilA) tapeCO(c,940,470,1,T);
      if(T>=tChaqueA){ [0,1,2,3,4,5].forEach(k=>veloCO(c,70+k*58,300,.5,'#e03131')); [0,1,2,3,4].forEach(k=>veloCO(c,70+k*70,520,.5,'#1c7ed6')); bulleNbGS(c,220,190,6,{r:46,lueur:1}); bulleNbGS(c,210,420,5,{r:44}); }
      if(T>=tApresA) bandeCO(c,470,620,6,52,{montre:()=>false,lueur:k=>k===6?1:0});
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=cmp){ /* 03 : six et cinq ; la bande : cinq, puis six ; six vient après cinq */
      atelierCO(c,{outils:false});
      deuxRangees(c,T,{lR:()=>T>=tPlusR3?1:0});
      bulleNbGS(c,495,120,6,{r:56,lueur:T>=tSix3&&T<tCinq3?1:0}); bulleNbGS(c,495,430,5,{r:52,lueur:T>=tCinq3&&T<tCompte3?1:0});
      if(T>=tCompte3){ const x0=330;
        bandeCO(c,x0,668,6,66,{montre:k=>(k===5&&T>=tCinqB3)||(k===6&&T>=tSixB3),lueur:k=>(k===5&&T>=tCinqB3)||(k===6&&T>=tSixB3)?1:0});
        if(T>=tApres3) flecheCO(c,x0+4*66+30,x0+5*66+30,628,entreE(T,tApres3,tApres3+.6)); }
      tab.maj(); return; }
    if(T>=yeu){ /* 01-02 : les deux rangées, presque pareilles ; je compte les rouges, puis les bleus */
      atelierCO(c,{outils:false});
      const enC=T>=cpt;
      VR.forEach(([x,y],i)=>{ if(T>=tRouges1-.2) veloCO(c,x,y,1.05,'#e03131',{lueur:enC&&T>=ditsR[i]?.35:0});
        if(enC&&T>=touchR[i]-.05&&T<touchR[i]+.55) mainToucheGS(c,x+6,y-80,.85); });
      VB.forEach(([x,y],i)=>{ if(T>=tBleus1-.2) veloCO(c,x,y,1.05,'#1c7ed6',{lueur:enC&&T>=ditsB[i]?.35:0});
        if(enC&&T>=touchB[i]-.05&&T<touchB[i]+.55) mainToucheGS(c,x+6,y-80,.85); });
      if(!enC&&T>=tPresque1){ flecheLongCO(c,VR[0][0]-70,VR[5][0]+70,330); flecheLongCO(c,VB[0][0]-70,VB[4][0]+70,610); }
      if(enC){ const nR=nbDitGS(T,ditsR), nB=nbDitGS(T,ditsB);
        if(nR) bulleNbGS(c,495,120,nR,{r:56,z:zoom(T,ditsR[nR-1],.45)});
        if(nB) bulleNbGS(c,495,430,nB,{r:52,z:zoom(T,ditsB[nB-1],.45)}); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, Amina, une roue sur l'établi, des vélos */
    atelierCO(c);
    c.fillStyle='#a0663a'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(560,450,440,30,6); c.fill(); c.stroke(); c.fillStyle='#5c3317'; c.fillRect(580,480,20,140); c.fillRect(960,480,20,140);
    roueCO(c,720,390,58);
    if(T>=tVelos0){ veloCO(c,150,640,1.3*zoom(T,tVelos0,.4),'#e03131'); veloCO(c,320,640,1.3*zoom(T,tVelos0+.2,.4),'#1c7ed6'); }
    if(T>=tAmina0){ const x=880, s=1; personneGS(c,x,660,s,{haut:'#495057',tablier:true,cheveux:'#212529',peau:'#8d5524',bras:T>=tAmina0+.6&&T<tAmina0+2.2?.6:0});
      c.fillStyle='#8a5a2b'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-34,660-250,68,140,10); c.fill(); c.stroke();
      c.save(); c.translate(x-82,660-200); c.rotate(-.5); c.strokeStyle='#adb5bd'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-70); c.stroke(); c.lineWidth=7; c.beginPath(); c.arc(0,-80,13,.7,5.6); c.stroke(); c.restore(); }
    tab.maj();
  }
  /* Q1 (x < 470) : sept pneus noirs serrés, sept pneus gris écartés */
  const PN=[0,1,2,3,4,5,6].map(k=>[60+k*40,290]), PG=[0,1,2,3,4,5,6].map(k=>[40+k*66,580]);
  function question1(c,T){ const enR=T>=r1; atelierCO(c,{sol:680,outils:false});
    PN.forEach(([x,y],i)=>{ pneuCO(c,x,y,32,'#212529',{lueur:enR&&T>=tMeme1?.8:(enR&&T>=ditsN[i]?.35:0)});
      if(enR&&T>=touchN[i]-.05&&T<touchN[i]+.55) mainToucheGS(c,x+4,y-30,.8); });
    PG.forEach(([x,y],i)=>{ pneuCO(c,x,y,32,'#868e96',{lueur:enR&&T>=tMeme1?.8:(enR&&T>=ditsG[i]?.35:0)});
      if(enR&&T>=touchG[i]-.05&&T<touchG[i]+.55) mainToucheGS(c,x+4,y-30,.8); });
    if(!enR) return;
    const nN=nbDitGS(T,ditsN), nG=nbDitGS(T,ditsG);
    if(nN) bulleNbGS(c,180,150,nN,{r:54,z:zoom(T,ditsN[nN-1],.45),lueur:T>=tSeptF1?1:0});
    if(nG) bulleNbGS(c,240,440,nG,{r:54,z:zoom(T,ditsG[nG-1],.45),lueur:T>=tSeptF1?1:0}); }
  /* Q2 (x < 470) : l'entraîneur du club de foot (ballon) montre sept ; la maîtresse (cartable) montre neuf ; puis la bande 1 → 9 */
  function question2(c,T){ const enR=T>=r2; atelierCO(c,{sol:690,outils:false});
    if(!enR){
      if(T>=tSeptQ2){ bulleNbGS(c,120,80,7,{r:52,z:zoom(T,tSeptQ2,.45)}); mainsGS(c,120,330,7,.7,{manche:'#2f9e44'}); }
      personneGS(c,120,690,.62,{haut:'#2f9e44',tablier:false,cheveux:'#5c3b1e',peau:'#e0a370'}); ballonCO(c,200,664,26);
      if(T>=tNeufQ2){ bulleNbGS(c,350,80,9,{r:52,z:zoom(T,tNeufQ2,.45)}); mainsGS(c,350,330,9,.7,{manche:'#e64980'}); }
      personneGS(c,350,690,.62,{haut:'#e64980',tablier:false,cheveux:'#212529',peau:'#8d5524'}); cartableCO(c,430,690,60);
      return; }
    /* la réponse : la bulle 7 et son ballon, la bulle 9 et son cartable ; la bande 1 → 9 qui s'allume au rythme de la voix */
    bulleNbGS(c,120,110,7,{r:56,lueur:T>=tApres2&&T<tNeufF2?.6:0}); ballonCO(c,120,240,40);
    bulleNbGS(c,350,110,9,{r:56,lueur:T>=tApres2?1:0}); cartableCO(c,350,290,90,{lueur:T>=tPlusF2?1:0});
    const w=50, x0=10, n=nbDitGS(T,ditsBande);
    bandeCO(c,x0,470,9,w,{montre:k=>k<=n,lueur:k=>(k===7&&T>=ditsBande[6])||(k===9&&T>=ditsBande[8])?1:(k===n&&T<ditsBande[k-1]+.5?.6:0)});
    if(T>=tApres2) flecheCO(c,x0+6*w+22,x0+8*w+22,430,entreE(T,tApres2,tApres2+.7));
    personneGS(c,350,700,.42,{haut:'#e64980',tablier:false,cheveux:'#212529',peau:'#8d5524',bras:T>=tPlusF2?.8:0}); }

  /* les choix en dessins */
  const svgPneu=k=>`<svg width="90" height="90" viewBox="0 0 90 90" style="vertical-align:middle"><circle cx="45" cy="45" r="32" fill="none" stroke="${k}" stroke-width="20"/></svg>`;
  const svgBallon=`<svg width="86" height="86" viewBox="0 0 86 86" style="vertical-align:middle"><circle cx="43" cy="43" r="38" fill="#fff" stroke="#212529" stroke-width="4"/><path d="M43 29 L56 38 L51 53 H35 L30 38 Z" fill="#212529"/></svg>`;
  const svgCartable=`<svg width="90" height="90" viewBox="0 0 90 90" style="vertical-align:middle"><path d="M30 24 A15 15 0 0 1 60 24" stroke="#495057" stroke-width="6" fill="none"/><rect x="10" y="22" width="70" height="62" rx="10" fill="#e03131" stroke="#862e09" stroke-width="4"/><rect x="10" y="22" width="70" height="28" rx="10" fill="#c92a2a" stroke="#862e09" stroke-width="4"/><rect x="38" y="44" width="14" height="12" fill="#ffd43b"/></svg>`;
  const svgTape=`<svg width="120" height="88" viewBox="0 0 120 88" style="vertical-align:middle"><g stroke="#ffd43b" stroke-width="5" stroke-linecap="round"><path d="M60 4 V16"/><path d="M34 10 L42 20"/><path d="M86 10 L78 20"/></g>`+
    `<g transform="translate(56 50) rotate(-18)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g>`+
    `<g transform="translate(64 50) rotate(18) scale(-1 1)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g></svg>`;
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:2,tBon:tC1-r1,
      phrase:[phraseP('⚫ ⚪ ?',[tYQ1,tNombreQ1])],pause:[phraseP('☝️',[tCompteQ1])],
      choix:[[svgPneu('#212529'),tqa('A'),tqa('noir')],[svgPneu('#868e96'),tqa('B'),tqa('gris',2)],[svgTape,tqa('C'),tqa('tapent')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseP('7 👏 7',[tSeptF1,tSeptF1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:10,bonne:1,tBon:tB2-r2,
      phrase:[phraseP('🚲 ?',[tQuiQ2,tPlusQ2])],pause:[phraseP('✋',[tMontreQ2])],
      choix:[[svgBallon,tqb('A',2),tqb('ballon')],[svgCartable,tqb('B'),tqb('cartable')],[svgTape,tqb('C'),tqb('tapent')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseP('9 🎒',[tNeufF2,tNeufF2])],suite:[] }
  ];

  miniPaysageE(outils,cpt+16,`Où y en a-t-il<br>le plus${NBSP}?<div style="font-size:150px;margin-top:10px">🚲🚲</div>`);
  return { clips,FIN,titre:'Les vélos de la réparatrice',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',
    cuts:[finTitre,yeu,cpt,cmp,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
