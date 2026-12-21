/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 32 : « Les cerfs-volants de la dune » (notion « Les formes », micro gs_forme_pareille), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-pareille-short.json.
   Tout le film en PLEIN ÉCRAN : la grande dune, le vent, le ciel. Ti Margo tient le fil de son cerf-volant rouge (un triangle).
   Question : la même forme que le mien ? A carré bleu, B disque jaune, C triangle vert, plus grand, la tête en bas → C.
   Réponse : le vert se redresse (rotation pure) et vient à côté du rouge ; trois côtés s'allument sur chacun.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire ; 3 et 4 seulement quand la voix les dit.
   ============================================================ */
FILMS['forme-pareille']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.535,'01-question':14.56,'01b-reponse':15.885,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tMon=m0('Mon'), tMonte=m0('monte'), tTourne=m0('tourne'), tDanse=m0('danse');
  const mq=m('01-question'), tMien=mq('mien'), noms=['bleu','jaune','vert'].map(w=>mq(w));
  const mr=m('01b-reponse'), tVert=mr('vert'), t3=mr('trois'), tComme=mr('mien'), tGrand=mr('grand'), tTete=mr('tête'), tMais=mr('Mais'), tMeme=mr('même'), tTri=mr('triangle'), tBleu=mr('bleu'), t4=mr('quatre'), tJaune=mr('jaune'), tSom=mr('sommet');
  const finTitre=tMon-.25;

  /* ---------- la dune (suffixe CV) ---------- */
  const DUNE=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1300); g.addColorStop(0,'#3fa9f5'); g.addColorStop(.6,'#a5dcff'); g.addColorStop(1,'#fff1cf'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    c.fillStyle='#fff'; for(const [x,y,s] of [[930,330,.8],[90,585,.62],[985,640,.5]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    /* la mer, au loin */ c.fillStyle='#2f9fd8'; c.fillRect(0,1190,1080,120); c.fillStyle='rgba(255,255,255,.6)'; for(let k=0;k<14;k++) c.fillRect((k*173)%1080,1204+(k*37)%60,70,4);
    /* les dunes : une au fond, la grande devant, sa crête et son ombre */
    c.fillStyle='#f6d79a'; c.beginPath(); c.moveTo(0,1260); c.quadraticCurveTo(300,1170,620,1262); c.quadraticCurveTo(860,1320,1080,1250); c.lineTo(1080,1500); c.lineTo(0,1500); c.closePath(); c.fill();
    g=c.createLinearGradient(0,1230,0,1920); g.addColorStop(0,'#ffe0a0'); g.addColorStop(1,'#eab566'); c.fillStyle=g; c.beginPath(); c.moveTo(0,1470); c.bezierCurveTo(260,1440,520,1330,790,1236); c.bezierCurveTo(880,1290,980,1350,1080,1384); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    g=c.createLinearGradient(760,1240,1080,1500); g.addColorStop(0,'rgba(196,130,60,.75)'); g.addColorStop(1,'rgba(196,130,60,.12)'); c.fillStyle=g; c.beginPath(); c.moveTo(790,1236); c.bezierCurveTo(880,1290,980,1350,1080,1384); c.lineTo(1080,1760); c.bezierCurveTo(960,1640,700,1500,790,1236); c.closePath(); c.fill();
    c.strokeStyle='rgba(190,125,55,.42)'; c.lineWidth=5; for(let k=0;k<9;k++){ const y=1500+k*48; c.beginPath(); c.moveTo(-20,y+30); c.bezierCurveTo(200,y-14,380,y+40,600,y-4); c.bezierCurveTo(760,y-34,900,y+26,1100,y+4); c.stroke(); } },true);
  /* le vent : des traînées de sable qui filent, des souffles dans le ciel, les herbes penchées */
  function ventCV(c,T){ c.save(); c.lineCap='round';
    for(let k=0;k<26;k++){ const v=330+(k*61)%260, x=((k*211+T*v)%1500)-200, y=1290+(k*83)%520+Math.sin(T*2+k)*8; c.strokeStyle=`rgba(255,246,214,${.35+.3*(k%3)/2})`; c.lineWidth=3+k%3; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+60,y-10,x+120+k%4*20,y+2); c.stroke(); }
    c.strokeStyle='rgba(255,255,255,.62)'; c.lineWidth=7; for(let k=0;k<3;k++){ const u=((T*.17+k*.37)%1), x=-420+u*1700, y=[250,560,905][k]; c.globalAlpha=Math.sin(u*PI); c.beginPath(); c.moveTo(x,y); c.bezierCurveTo(x+110,y-34,x+190,y+30,x+300,y); c.bezierCurveTo(x+372,y-26,x+352,y-84,x+308,y-62); c.stroke(); }
    c.globalAlpha=1; for(const [x,y,n,s] of [[1010,1470,8,1],[930,1810,8,1.25],[40,1840,7,1.2]]){ for(let k=0;k<n;k++){ const b=.5+.16*Math.sin(T*3.1+k*.7+x), h=(80+(k*29)%50)*s, x0=x+(k-n/2)*9*s; c.strokeStyle=k%2?'#6a9a3a':'#8cb84f'; c.lineWidth=6*s; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0+4,y-h*.7,x0+h*b,y-h); c.stroke(); } } c.restore(); }
  /* un cerf-volant : la forme pleine et nette, sa queue de rubans qui pend derrière, son fil ; le fil et la queue partent du centre, cachés par la toile */
  const NOEUD=['#ffffff','#ffe066','#ffa8a8','#a5d8ff'];
  function queueCV(c,T,F,ph,{L=F.t*.95+110,noeuds=[16,20,24]}={}){ const n=26, P=[]; for(let i=0;i<=n;i++){ const u=i/n; P.push([F.x+u*70+Math.sin(T*3.4-u*6+ph)*34*u,F.y+u*L]); } c.save(); c.strokeStyle='#fff'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke();
    for(const i of noeuds){ const [x,y]=P[i], a=Math.sin(T*3.4-i/n*6+ph)*.5; c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=NOEUD[(noeuds.indexOf(i)+Math.round(ph))%4]; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.moveTo(0,0); c.lineTo(g*27,-15); c.lineTo(g*27,15); c.closePath(); c.fill(); c.stroke(); } c.restore(); } c.restore(); }
  function filCV(c,x0,y0,x1,y1,bx,by){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(bx,by,x1,y1); c.stroke(); c.restore(); }
  /* un piquet planté dans le sable, le fil noué à (x, y) */
  function piquetCV(c,x,y){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.roundRect(x-9,y-14,18,52,5); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(x-10,y); c.lineTo(x+10,y); c.stroke(); }
  const toile=(c,F,coul,o={})=>formeGF(c,F,{coul,ep:15,...o}), sway=(T,p,k=.045)=>k*Math.sin(T*1.7+p), flotte=(T,p,k=12)=>k*Math.sin(T*1.25+p);

  /* ---------- les places ---------- */
  const PETIT={x:176,sol:1650,ech:150,ry:.14}, GRAND={x:350,sol:1580,ech:215,ry:.02}, MP=[352,1240], MG=[585,1010], MGF=[172,1158];   /* Ti Margo ; là où sa main tient le fil */
  const PIQ=[800,1300];   /* à la fin, le piquet du cerf-volant jaune, loin de la queue de Ti Margo */
  const YM=360, YC=752, C=[['bleu',{type:'carre',x:178,y:YC,t:214,a:.2}],['jaune',{type:'disque',x:512,y:YC,t:238}],['vert',{type:'triangle',x:858,y:YC-30,t:322,a:PI}]];
  const rougeQ={type:'triangle',x:540,y:YM+18,t:262,a:0}, rougeR={...rougeQ,x:250,y:YM+30}, vertDroit={type:'triangle',x:772,y:YM+12,t:322,a:0};

  function dessiner(T){ const c=K.fond; DUNE(c); ventCV(c,T);
    if(T>=f){ /* ils volent ensemble */ const L=[['bleu',{type:'carre',t:214},835,812,.2],['jaune',{type:'disque',t:226},505,330,0],['vert',{type:'triangle',t:322},838,432,0],['rouge',{type:'triangle',t:262},205,480,0]];
      piquetCV(c,...PIQ); L.forEach(([k,F0,x,y,a],i)=>{ const F={...F0,x:x+flotte(T,i*1.7,20),y:y+flotte(T,i*2.3+1,24),a:a+sway(T,i*1.3,.13)}; if(k==='rouge') filCV(c,F.x,F.y,...MGF,150,760); else filCV(c,F.x,F.y,[1110,PIQ[0],1110][i],[1250,PIQ[1],1000][i],[1000,700,1040][i],[1100,900,760][i]); queueCV(c,T,F,i*1.9,k==='vert'?{L:245,noeuds:[19,25]}:{}); });
      L.forEach(([k,F0,x,y,a],i)=>toile(c,{...F0,x:x+flotte(T,i*1.7,20),y:y+flotte(T,i*2.3+1,24),a:a+sway(T,i*1.3,.13)},k)); return; }
    if(T<q){ /* l'accroche : il monte, il tourne (un tour entier), il danse */ const up=douxE(entreE(T,tMonte-.1,tMonte+.75)), tr=2*PI*douxE(entreE(T,tTourne-.1,tTourne+1)), da=lumGF(T,tDanse,1e9,.5);
      const F={type:'triangle',x:742+flotte(T,0,14)+da*56*Math.sin((T-tDanse)*3.6),y:800-190*up+flotte(T,1,14)+da*26*Math.sin((T-tDanse)*7.2),t:410,a:tr+sway(T,0,.06)+da*.24*Math.sin((T-tDanse)*3.6)};
      filCV(c,F.x,F.y,...MG,650,960); queueCV(c,T,F,0); toile(c,F,'rouge',{ep:20,lueur:lumGF(T,tMon,tMonte-.4)*.8}); return; }
    const enR=T>=r, u=enR?douxE(entreE(T,tMais+.1,tMeme+.2)):0, d=enR?douxE(entreE(T,tMeme+.35,tTri-.05)):0, e=enR?douxE(entreE(T,tMais-.3,tMais+.5)):0;
    /* le vert se redresse sur place (rotation pure), puis vole à côté du rouge */
    const R=melangeGF(rougeQ,rougeR,e), V0=C[2][1], V=melangeGF({...V0,a:PI*(1-u)},{...vertDroit,a:0},d), bouge=(F,p)=>({...F,y:F.y+flotte(T,p,7),a:(F.a||0)+sway(T,p)});
    const FR=bouge(R,0), FC=[bouge(C[0][1],1.6),bouge(C[1][1],3.1),bouge(V,4.4)];
    filCV(c,FR.x,FR.y,...MP,368,820); FC.forEach((F,i)=>filCV(c,F.x,F.y,[-20,560,1010][i],[1150,1322,1322][i],[60,540,985][i],1000)); for(const x of [560,1010]) piquetCV(c,x,1324); /* les piquets, plantés dans le sable */ queueCV(c,T,FR,0,{L:150,noeuds:[18,24]}); FC.forEach((F,i)=>queueCV(c,T,F,1.5+i*1.9));
    const cv=enR?Math.max(lumGF(T,t3,tGrand-.6),lumGF(T,tTri,tBleu-.4)):0, cr=enR?Math.max(lumGF(T,tComme,tGrand-.6),lumGF(T,tTri,tBleu-.4)):0, cb=enR?lumGF(T,t4,tJaune-.4):0;
    const lu=i=>enR?0:lumGF(T,noms[i],noms[i]+1);
    toile(c,FR,'rouge',{cotes:cotesGF(3,[0,1,2],cr),lueur:enR?0:lumGF(T,tMien,tMien+1.2)});
    toile(c,FC[0],'bleu',{cotes:cotesGF(4,[0,1,2,3],cb),lueur:lu(0)}); toile(c,FC[1],'jaune',{lueur:enR?lumGF(T,tJaune,1e9)*.8:lu(1)});
    toile(c,FC[2],'vert',{cotes:cotesGF(3,[0,1,2],cv),lueur:enR?Math.max(lumGF(T,tVert,t3-.1),lumGF(T,tGrand,tMais-.3),lumGF(T,tMeme-.1,tTri-.2)):lu(2)});
    if(enR){ lumiereTourGF(c,FC[1],entreE(T,tJaune+.25,tSom+1.5)); const nb=(n,t,x,y)=>bulleNbGS(c,x,y,n,{r:54,z:zoom(T,t,.3)});
      if(T>=t3&&T<tGrand-.4) nb(3,t3,FC[2].x,FC[2].y); if(T>=t4&&T<tJaune-.3) nb(4,t4,FC[0].x,FC[0].y); }
    K.pastilles(c,T,0,FC,{dirs:[-1.9,-2.4,-2.2],ep:15}); }

  const svg=([k,F])=>choixSvgGF(F,{coul:k,ep:15},{w:330,h:186,k:.6});
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:f,choix:C.map((v,i)=>[svg(v),noms[i]])});
  const mc=(F,k)=>`<path d="M${F.x} ${F.y} q26 ${F.t*.45} 8 ${F.t*.72} t16 ${F.t*.34}" fill="none" stroke="#fff" stroke-width="7"/>`+formeSvgGF(F,{coul:k,ep:15});
  miniShortGS(outils,q-.3,`Lequel est${NBSP}pareil${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="cielCV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fa9f5"/><stop offset="1" stop-color="#c9ebff"/></linearGradient><clipPath id="cadreCV"><rect width="1000" height="560" rx="40"/></clipPath></defs><g clip-path="url(#cadreCV)"><rect width="1000" height="560" fill="url(#cielCV)"/><path d="M0 520 Q260 500 560 440 T1000 470 V560 H0 Z" fill="#ffd98f"/>${mc({type:'triangle',x:190,y:205,t:236,a:0},'rouge')}${mc({type:'carre',x:480,y:140,t:158,a:.2},'bleu')}${mc({type:'disque',x:640,y:352,t:170},'jaune')}${mc({type:'triangle',x:822,y:130,t:280,a:PI},'vert')}</g></svg>`);
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  return { clips,FIN,titre:'Les cerfs-volants de la dune',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,
      /* la main droite tient le fil ; en plein écran, elle ne lâche jamais le cerf-volant (à la fin, elle fait au revoir : le fil passe dans l'autre main) */
      geste:(P,T)=>{ mainVersGF(P,...(T<q?MG:MP),T<q?GRAND:PETIT); P.regX=-.25; P.regY=T<q?.3:.35; P.tetX=-.08; return true; }}) };
};
