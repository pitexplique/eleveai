/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 64 : « Les bottes de radis du maraîcher » (micro gs_quantite_jusqu_a_20), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 64. Voix : manim/voix/margo-gs-jusqu-a-20-paysage.json.
   Tout le film en PLEIN ÉCRAN, au marché, à l'étal d'Ali, maraîcher (debout derrière son comptoir, visage entier, bras qui partent des épaules).
   Les radis sont POSÉS sur un plateau de bois incliné vers nous (rien ne flotte). Une botte = EXACTEMENT dix radis :
   étalée = deux rangées de cinq ; attachée = deux rangées de cinq racines bien séparées, les tiges réunies par un élastique violet.
   Chaque radis compté s'allume (halo) au mot de son nombre et garde un anneau d'or ; un chiffre ne s'écrit que quand la voix le dit.
   Questions : trois ardoises A, B, C pendues à l'auvent, le chiffre à son mot ; pastille juste sous son ardoise.
   Q1 : une botte et quatre radis → C 14 (les quatre s'allument de onze à quatorze).  Q2 : deux bottes → A 20 (la deuxième s'étale, onze → vingt).
   Ceinture jaune (« pour aller plus loin »). Compte à rebours 10 s. Fin : « C'est fini. À bientôt ! », l'écran s'assombrit.
   ============================================================ */
FILMS['jusqu-a-20']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.65,'01-botte':12.345,'02-continuer':12.165,'03-question':19.245,'03b-reponse':14.835,'04-question':16.195,'04b-reponse':19.845,'05-appris':11.045,'06-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YC=930;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-botte':1.4,'02-continuer':1.4,'03-question':10.4,'03b-reponse':1.8,'04-question':10.4,'04b-reponse':2.0,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const NOMS=['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'], NOMS2=['onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt'];
  const m0=m('00-accroche'), tAli0=m0('Ali'), tAli0b=m0('Ali',2), tLeg0=m0('légumes'), tRad0=m0('radis'), tAtt0=m0('attache'), tDix0=m0('dix'), tBot0=m0('botte'), tDix0b=m0('dix',2);
  const m1=m('01-botte'), t1=NOMS.map(w=>m1(w)), tDixR1=m1('dix',2), tUne1=m1('botte',2), tTouj1=m1('dix',3);
  const m2=m('02-continuer'), tBot2=m2('botte'), tDeux2=m2('deux'), tRec2=m2('botte',2), tDix2=m2('dix'), t2=[m2('onze'),m2('douze')], tIlya2=m2('douze',2);
  const mq=m('03-question'), tBotQ=mq('botte'), tQuaQ=mq('quatre'), tToutQ=mq('tout'), tDixQ=mq('dix'), cq1=[mq('quatre',2),mq('treize'),mq('quatorze')];
  const mr=m('03b-reponse'), tBotR=mr('botte'), tDixR=mr('dix'), tR1=NOMS2.slice(0,4).map(w=>mr(w)), tQuatoR=mr('quatorze',2), tQuaR=mr('quatre'), tDixRb=mr('dix',2);
  const mq2=m('04-question'), tDeuxQ2=mq2('deux'), tBotsQ2=mq2('bottes'), tChaq=mq2('botte'), tDixQ2=mq2('dix'), cq2=[mq2('vingt'),mq2('deux',2),mq2('dix-neuf')];
  const ms=m('04b-reponse'), tPrem=ms('première'), tDixS=ms('dix'), tCont=ms('continue'), tDeuxi=ms('deuxième'), tS=NOMS2.map(w=>ms(w)), tVingtS=ms('vingt',2), tDeuxS=ms('deux'), tBotsS=ms('bottes');
  const mA=m('05-appris'), tDixA=mA('dix'), tDixA2=mA('dix',2), tA=[mA('onze'),mA('douze'),mA('treize')];
  const finTitre=tAli0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, cl01=v=>Math.min(1,Math.max(0,v));

  /* ---------- les outils de dessin (suffixe JA) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  /* une lueur d'or, ronde, derrière un dessin (dessinée AVANT tous les radis : elle ne teinte jamais un voisin) */
  function lueurJA(c,x,y,r,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.6*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }

  /* ---------- un radis : la racine rouge (centre x, y), la petite queue blanche, la tige et trois feuilles au bout (tip) ---------- */
  const RAC=['#e8202a','#8f1111','#ff9b9b'];
  function tigeJA(c,x,y,tx,ty,s,a=0,LF=40){ c.save(); c.lineCap='round'; c.strokeStyle='#1b6e2d'; c.lineWidth=8*s; c.beginPath(); c.moveTo(x,y-20*s); c.lineTo(tx,ty); c.stroke(); c.strokeStyle='#40c057'; c.lineWidth=4.5*s; c.beginPath(); c.moveTo(x,y-20*s); c.lineTo(tx,ty); c.stroke(); c.restore();
    for(const da of [-.5,0,.5]){ const b=a+da-PI/2, L=LF*s; c.save(); c.translate(tx+Math.cos(b)*L*.55,ty+Math.sin(b)*L*.55); c.rotate(b); forme(c,'#51cf66','#1b6e2d',3*s,ell(0,0,L*.62,12*s)); c.strokeStyle='#2b8a3e'; c.lineWidth=2*s; c.beginPath(); c.moveTo(-L*.5,0); c.lineTo(L*.5,0); c.stroke(); c.restore(); } }
  function racineJA(c,x,y,s,cpt=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round';
    c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.moveTo(0,20); c.quadraticCurveTo(4,28,0,36); c.stroke(); c.strokeStyle='#fff8f0'; c.lineWidth=3.5; c.stroke();
    if(cpt>.01){ c.save(); c.globalAlpha=Math.min(1,cpt); forme(c,null,'#e8590c',13,ell(0,0,31,30)); forme(c,null,'#ffd43b',7,ell(0,0,31,30)); c.restore(); }
    forme(c,RAC[0],RAC[1],5,ell(0,0,26,25)); forme(c,RAC[2],null,0,ell(-9,-9,8,5,-.5)); c.restore(); }
  /* un radis seul, couché sur le plateau, les feuilles vers le haut */
  const PT_SEUL=s=>60*s;
  function radisSeulJA(c,x,y,s,{cpt=0}={}){ tigeJA(c,x,y,x,y-PT_SEUL(s),s); racineJA(c,x,y,s,cpt); }

  /* ---------- une botte de dix radis : B = {x, y, s}, (x, y) = le milieu de la rangée du bas ; e = 0 attachée → 1 étalée ----------
     rangée du haut = radis 0 → 4 (de gauche à droite), rangée du bas = radis 5 → 9 : l'ordre où on compte. */
  function posJA(B,i,e){ const j=i%5, haut=i<5, tx=(j-2)*64+(haut?16:-16), ty=haut?-60:0, ex=(j-2)*100, ey=haut?-150:0; return [B.x+mel(tx,ex,e)*B.s,B.y+mel(ty,ey,e)*B.s]; }
  function boutJA(B,i,e){ const j=i%5, haut=i<5, [x,y]=posJA(B,i,e), tx=B.x+((j-2)*12+(haut?5:-5))*B.s, ty=B.y-132*B.s; return [mel(tx,x,e),mel(ty,y-PT_SEUL(B.s),e),mel((j-2)*.3+(haut?.1:-.1),0,e)]; }
  /* l = halos [10], cpt = anneaux [10], elast = l'élastique (1 attaché, 0 parti) */
  function botteJA(c,B,{e=0,l=[],cpt=[],elast=1}={}){ const s=B.s;
    for(let i=0;i<10;i++){ const [x,y]=posJA(B,i,e); lueurJA(c,x,y,52*s,l[i]||0); }
    for(let i=0;i<10;i++){ const [x,y]=posJA(B,i,e), [tx,ty,a]=boutJA(B,i,e); tigeJA(c,x,y,tx,ty,s,a,mel(50,40,e)); }
    if(elast>.01){ const k=1+(1-elast)*.6; c.save(); c.globalAlpha=Math.min(1,elast); c.translate(B.x,B.y-110*s); c.scale(k*s,k*s); forme(c,'#9775fa','#3b1f8f',4,boite(-40,-11,80,22,11)); forme(c,'rgba(255,255,255,.4)',null,0,boite(-30,-6,36,5,3)); c.restore(); }
    for(const i of [0,1,2,3,4,5,6,7,8,9]){ const [x,y]=posJA(B,i,e); racineJA(c,x,y,s,cpt[i]||0); } }
  /* le haut d'une botte (les feuilles), pour poser un chiffre au-dessus */
  const hautJA=(B,e)=>B.y-mel(194,252,e)*B.s;

  /* ---------- une ardoise de prix, pendue à l'auvent par deux cordes ; n = le chiffre (affiché à son mot), z = elle arrive ---------- */
  const ARD={w:250,h:170};
  function ardoiseJA(c,x,y,n,{z=1,l=0,pale=0,haut=50}={}){ if(z<=0) return; const {w,h}=ARD;
    c.save(); c.strokeStyle='#5c3317'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*w*.32,haut); c.lineTo(x+g*w*.32,y-h/2+8); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=28; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-w/2-4,-h/2-4,w+8,h+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-w/2,-h/2,w,h,14)); forme(c,'#2f3e46','#1d262b',3,boite(-w/2+16,-h/2+16,w-32,h-32,8));
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*w*.32,-h/2+8,5));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 118px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,6); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-w/2-3,-h/2-3,w+6,h+6,15); c.fill(); }
    c.restore(); }
  const ardoiseSvgJA=n=>`<svg width="330" height="222" viewBox="0 0 330 222" style="display:block"><rect x="40" y="16" width="250" height="190" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="56" y="32" width="218" height="158" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="117" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="122" fill="#fff">${n}</text></svg>`;

  /* ---------- Ali, maraîcher : pieds en (x, y) (cachés par le comptoir) ; mg, md = ses mains (unités locales) ---------- */
  const PEAU='#b9773f', PEAUB='#5a3214';
  function aliJA(c,x,y,s,T,{mg=[-60,-112],md=[60,-112],coucou=0,corps=true,bras=true,coude=null}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    if(corps){ /* la chemise bleu ciel, le tablier vert (une poche) */
      forme(c,'#74c0fc','#1864ab',5,d=>{ d.moveTo(-50,-292); d.lineTo(50,-292); d.lineTo(68,-100); d.lineTo(-68,-100); d.closePath(); });
      forme(c,'#2f9e44','#1b4d23',4,d=>{ d.moveTo(-34,-250); d.lineTo(34,-250); d.lineTo(58,-100); d.lineTo(-58,-100); d.closePath(); });
      c.strokeStyle='#1b4d23'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*30,-250); c.lineTo(g*22,-292); c.stroke(); }
      forme(c,'#2b8a3e','#1b4d23',3,boite(-30,-196,60,42,6));
      forme(c,'#1c7ed6',null,0,d=>{ d.moveTo(-22,-292); d.lineTo(0,-268); d.lineTo(22,-292); d.closePath(); }); }
    /* les bras : épaule → coude → main ; manches bleu ciel cernées */
    const brasJA=(g,[hx,hy])=>{ const sx=g*44, sy=-276, L1=82, L2=78, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      const Es=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]);
      const E=typeof coude==='function'?coude(Es,g,[sx,sy],[hx,hy]):Es.sort((p,q)=>g*q[0]-g*p[0])[0];
      c.lineCap='round'; for(const [k,w] of [['#1864ab',32],['#74c0fc',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      c.lineCap='butt'; forme(c,PEAU,PEAUB,3.5,ell(hx,hy,15,14)); forme(c,'rgba(255,255,255,.25)',null,0,ell(hx-4,hy-3,7,5)); };
    if(bras&&bras!=='d') brasJA(-1,mg); if(bras&&bras!=='g'){ const v=coucou>0?14*Math.sin(T*9)*coucou:0, W=[105,-335], k1=Math.min(1,coucou*2), k2=Math.max(0,coucou*2-1);   /* la main monte par l'extérieur, loin de la joue, puis salue au-dessus de l'épaule */
      brasJA(1,coucou>0?(coucou<.5?[mel(md[0],W[0],k1),mel(md[1],W[1],k1)]:[mel(W[0],100+v,k2),mel(W[1],-440,k2)]):md); }
    if(corps){ /* la tête : cheveux noirs courts, moustache, grand sourire */
      c.save(); c.translate(0,h); forme(c,PEAU,PEAUB,3,boite(-12,-306,24,22,4)); for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*45,-334,8,11));
      forme(c,PEAU,PEAUB,3,ell(0,-336,42,44));
      forme(c,'#212529',null,0,d=>{ d.moveTo(-43,-332); d.quadraticCurveTo(-46,-384,0,-386); d.quadraticCurveTo(46,-384,43,-332); d.quadraticCurveTo(38,-356,14,-362); d.quadraticCurveTo(-20,-366,-38,-350); d.closePath(); });
      for(const g of [-1,1]){ forme(c,'#fff','#3d2414',2,ell(g*15,-338,8.5,9.5)); forme(c,'#2b1a10',null,0,ell(g*15+1,-337,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-339.5,1.8)); }
      c.strokeStyle='#212529'; c.lineWidth=4.5; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*6,-362); c.quadraticCurveTo(g*15,-368,g*25,-361); c.stroke(); }
      forme(c,'#8a5230',null,0,ell(0,-322,6,5));
      forme(c,'#212529',null,0,d=>{ d.moveTo(-16,-313); d.quadraticCurveTo(0,-320,16,-313); d.quadraticCurveTo(0,-315.5,-16,-313); d.closePath(); });
      forme(c,'#fff','#7a2e1e',3,d=>{ d.moveTo(-21,-307); d.quadraticCurveTo(0,-280,21,-307); d.quadraticCurveTo(0,-302,-21,-307); d.closePath(); }); forme(c,'rgba(255,120,120,.35)',null,0,ell(-27,-318,7,4)); forme(c,'rgba(255,120,120,.35)',null,0,ell(27,-318,7,4));
      c.restore(); }
    c.restore(); }
  /* le coude : un bras devant le visage coûte 1000, un bras croisé 300, un bras sur une zone (rectangles en pixels) 50 ; sinon le coude le plus bas */
  const coudeJA=(X,Y,s,zones=[])=>(Es,g,S,H)=>{ const P=([u,v])=>[X+u*s,Y+v*s], V=P([0,-336]), rV=46*s+40;
    const note=E=>{ let n=g*E[0]<30?300:0; for(const [A,B] of [[S,E],[E,H]]) for(let k=0;k<=10;k++){ const [x,y]=P([mel(A[0],B[0],k/10),mel(A[1],B[1],k/10)]); if(Math.hypot(x-V[0],y-V[1])<rV) n+=1000;
      for(const [x0,y0,x1,y1] of zones) if(x>x0-26&&x<x1+26&&y>y0-26&&y<y1+26){ n+=50; break; } } return n-E[1]*.01; };
    return Es.slice().sort((p,q)=>note(p)-note(q))[0]; };

  /* ---------- le décor : le ciel, les étals voisins au loin, l'auvent rayé vert et blanc ; le comptoir ---------- */
  const fondJA=haut=>decorGF(c=>{ let g=c.createLinearGradient(0,0,0,640); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,700);
    c.fillStyle='rgba(255,255,255,.9)'; for(const [x,y,k] of [[300,230,.8],[1500,200,.9]]){ for(const [dx,dy,r] of [[-60,8,36],[-16,-12,50],[38,0,42],[80,12,28]]){ c.beginPath(); c.arc(x+dx*k,y+dy*k,r*k,0,7); c.fill(); } }
    /* les étals au loin (pâles) */ for(const [x,w,k] of [[120,300,'#ffc9c9'],[520,340,'#ffec99'],[980,320,'#d0ebff'],[1380,360,'#ffd8a8'],[1800,300,'#e5dbff']]){ forme(c,'#f1e3c6','#c9b48a',3,boite(x-w/2,520,w,150,4)); forme(c,k,'#c9b48a',3,d=>{ d.moveTo(x-w/2-14,520); d.lineTo(x+w/2+14,520); d.lineTo(x+w/2-10,470); d.lineTo(x-w/2+10,470); d.closePath(); }); }
    g=c.createLinearGradient(0,660,0,YC); g.addColorStop(0,'#d8c9ab'); g.addColorStop(1,'#c4b08c'); c.fillStyle=g; c.fillRect(0,660,1920,YC-640);
    c.strokeStyle='rgba(120,100,70,.25)'; c.lineWidth=3; for(let y=690;y<YC;y+=46){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    /* les poteaux et l'auvent de l'étal d'Ali */ for(const x of [14,1906]) forme(c,'#8b5a2b','#5c3317',4,boite(x-14,haut-10,28,YC-haut+20,4));
    for(let i=0;i<16;i++){ c.fillStyle=i%2?'#ffffff':'#40c057'; c.fillRect(i*120,0,120,haut); }
    c.strokeStyle='#1b6e2d'; c.lineWidth=4; c.beginPath(); c.moveTo(0,haut); c.lineTo(1920,haut); c.stroke();
    for(let i=0;i<32;i++){ forme(c,i%4<2?'#40c057':'#ffffff','#1b6e2d',3,d=>{ d.moveTo(i*60,haut); d.quadraticCurveTo(i*60+30,haut+34,i*60+60,haut); d.closePath(); }); } },true);
  const FOND=fondJA(110), FONDQ=fondJA(46);
  const COMPTOIR=decorGF(c=>{ forme(c,'#c8924f','#6b4420',5,boite(-10,YC,1940,30,6)); const g=c.createLinearGradient(0,YC+30,0,1080); g.addColorStop(0,'#a0673a'); g.addColorStop(1,'#7a4a24'); c.fillStyle=g; c.fillRect(0,YC+30,1920,1080-YC-30);
    c.fillStyle='#5c3317'; c.fillRect(0,YC+30,1920,8); c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=4; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,YC+38); c.lineTo(x,1080); c.stroke(); } },true);
  /* le plateau incliné, posé sur le comptoir : x0 → x1, haut = son bord du haut */
  function plateauJA(c,x0,x1,haut){ forme(c,'rgba(60,30,10,.22)',null,0,ell((x0+x1)/2,YC+4,(x1-x0)*.52,12)); forme(c,'#b98250','#6b4420',5,boite(x0,haut,x1-x0,YC-haut+6,14)); forme(c,'#f3e2bb','#8b5a2b',3,boite(x0+18,haut+18,x1-x0-36,YC-haut-30,8));
    c.strokeStyle='rgba(139,90,43,.18)'; c.lineWidth=3; for(let y=haut+50;y<YC-20;y+=44){ c.beginPath(); c.moveTo(x0+24,y); c.lineTo(x1-24,y); c.stroke(); } }
  /* une cagette de légumes posée sur le comptoir (carottes ou salades) ; l = elle brille */
  function cagetteJA(c,x,sorte,l=0){ const w=230, h=110, y=YC-h;
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(x-w/2-6,y-70,w+12,h+76,14); c.stroke(); c.restore(); }
    if(sorte==='carottes') for(let i=0;i<6;i++){ const u=x-90+i*36, a=-.25+i*.1; c.save(); c.translate(u,y+16); c.rotate(a); for(const da of [-.35,0,.35]){ c.save(); c.rotate(da); forme(c,'#51cf66','#1b6e2d',2.5,ell(0,-36,9,24)); c.restore(); } forme(c,'#ff922b','#a84300',3,d=>{ d.moveTo(-14,-8); d.lineTo(14,-8); d.lineTo(2,60); d.closePath(); }); c.restore(); }
    else for(let i=0;i<3;i++){ const u=x-70+i*70; forme(c,'#8ce99a','#2b8a3e',3,ell(u,y+4,40,34)); forme(c,'#b2f2bb','#2b8a3e',2.5,ell(u,y-6,26,22)); forme(c,'#d3f9d8',null,0,ell(u-4,y-12,10,8)); }
    forme(c,'#e0b277','#8b5a2b',4,boite(x-w/2,y,w,h,6)); c.strokeStyle='#8b5a2b'; c.lineWidth=3; for(const v of [y+36,y+72]){ c.beginPath(); c.moveTo(x-w/2+6,v); c.lineTo(x+w/2-6,v); c.stroke(); } }

  /* ---------- 00 et la fin : Ti Margo à gauche ; Ali derrière son comptoir, il attache une botte ---------- */
  const AA={x:1470,y:1100,s:1.85}, PA=[640,1335,570], BFINIE={x:835,y:880,s:.9}, BATT={x:1160,y:880,s:.9};
  const locA=([px,py])=>[(px-AA.x)/AA.s,(py-AA.y)/AA.s], ELA=[BATT.x,BATT.y-110*BATT.s];
  function accroche(c,T,fin=false){ FOND(c);
    const lr=fin?0:lumGF(T,tRad0-.1,tRad0+1.2), lb=fin?0:lumGF(T,tBot0-.1,tBot0+1.3), lc=fin?0:lumGF(T,tLeg0-.1,tLeg0+1.1);
    /* la main gauche d'Ali tient l'élastique pendant qu'il attache la botte */
    const w=fin?0:(T<tDix0+.9?passe(T,tAtt0-.9,tAtt0-.2):1-passe(T,tDix0+.9,tDix0+1.6)), el=fin?1:passe(T,tAtt0-.05,tAtt0+.6);
    const co=coudeJA(AA.x,AA.y,AA.s), coucou=fin?lumGF(T,f+.25,1e9,.5):lumGF(T,tAli0-.15,tAli0b+.6,.4,.4);
    aliJA(c,AA.x,AA.y,AA.s,T,{bras:w>0?'d':true,coucou,coude:co}); COMPTOIR(c);
    cagetteJA(c,1775,'carottes',lc); plateauJA(c,...PA);
    botteJA(c,BFINIE,{l:Array(10).fill(Math.max(lr,lb))});
    botteJA(c,BATT,{elast:el,l:Array(10).fill(Math.max(lr,lb,fin?0:lumGF(T,tDix0-.1,tDix0+.9)))});
    if(w>0){ /* la main passe AU-DESSUS des radis (par W), jamais sur eux */ const R=[AA.x-60*AA.s,AA.y-112*AA.s], W=[1300,690], M=w<.5?[mel(R[0],W[0],douxE(w*2)),mel(R[1],W[1],douxE(w*2))]:[mel(W[0],ELA[0],douxE(w*2-1)),mel(W[1],ELA[1],douxE(w*2-1))]; aliJA(c,AA.x,AA.y,AA.s,T,{corps:false,bras:'g',coude:co,mg:locA(M)}); }
    /* « par dix » : le 10 au-dessus de la botte ; « plus loin que dix » : encore */
    if(!fin){ const yb=hautJA(BATT,0)-52, z1=T<tDix0+2.2?zoom(T,tDix0,.3):0, z2=zoom(T,tDix0b,.3), z=T>=tDix0b?z2:z1; if(z>0) bulleNbGS(c,BATT.x-70,yb,10,{r:44,z}); } }

  /* ---------- 01 : la grosse botte étalée ; 02 : la botte attachée et deux radis seuls ---------- */
  const A1={x:1600,y:1100,s:1.85}, P1=[250,1300,470], B01={x:770,y:880,s:1.3}, B02={x:560,y:880,s:1.25}, L02=[930,1110];
  function scene1(c,T){ FOND(c); aliJA(c,A1.x,A1.y,A1.s,T); COMPTOIR(c); plateauJA(c,...P1);
    const tous=Math.max(lumGF(T,tDixR1-.1,tDixR1+1.1),lumGF(T,tUne1-.1,tUne1+1.2),lumGF(T,tTouj1-.1,tTouj1+1.2));
    botteJA(c,B01,{e:1,elast:0,l:t1.map(t=>Math.max(tous,lumGF(T,t-.08,t+.75))),cpt:t1.map(t=>passe(T,t-.08,t+.12))});
    let n=0; t1.forEach((t,k)=>{ if(T>=t) n=k+1; }); if(n) bulleNbGS(c,B01.x,400,n,{r:52,z:zoom(T,t1[n-1],.3),lueur:n===10?Math.max(lumGF(T,tDixR1-.1,tDixR1+1.1),lumGF(T,tTouj1-.1,tTouj1+1.2)):0}); }
  function scene2(c,T){ FOND(c); aliJA(c,A1.x,A1.y,A1.s,T); COMPTOIR(c); plateauJA(c,...P1);
    const lb=Math.max(lumGF(T,tBot2-.1,tBot2+1.1),lumGF(T,tRec2-.1,tRec2+1),lumGF(T,tDix2-.1,tDix2+1)), tous=lumGF(T,tIlya2-.1,tIlya2+1.3);
    botteJA(c,B02,{l:Array(10).fill(Math.max(lb,tous))});
    L02.forEach((x,i)=>{ lueurJA(c,x,880,62,Math.max(tous,lumGF(T,tDeux2-.1,tDeux2+1.1),lumGF(T,t2[i]-.08,t2[i]+.75))); });
    L02.forEach((x,i)=>radisSeulJA(c,x,880,1.25,{cpt:passe(T,t2[i]-.08,t2[i]+.12)}));
    if(T>=tDix2) bulleNbGS(c,B02.x,hautJA(B02,0)-58,10,{r:46,z:zoom(T,tDix2,.3),lueur:tous});
    L02.forEach((x,i)=>{ if(T>=t2[i]) bulleNbGS(c,x,880-(25+60+34)*1.25-48,11+i,{r:42,z:zoom(T,t2[i],.3),lueur:i===1?tous:0}); }); }

  /* ---------- les questions : trois ardoises pendues à l'auvent (en haut à gauche), le plateau en bas, Ali à droite (la carte est à x > 1280) ---------- */
  const AQ={x:1135,y:1100,s:1.7}, PQ=[40,1000,500], XS=[200,520,840], YS=175;
  const ANCRES=XS.map(x=>({type:'rectangle',x,y:YS,t:ARD.w,r:ARD.w/ARD.h})), O={dirs:[PI/2,PI/2,PI/2]};
  const B1={x:250,y:870,s:1}, L1=[530,650,770,890], YL=870, SL=1, YN=YL-(25+60+34)*SL-46;
  const B2a={x:240,y:870,s:1}, B2b={x:690,y:870,s:1};
  /* les ardoises : chacune arrive avec sa lettre, son chiffre à son mot ; à la réponse, la bonne brille, les autres pâlissent */
  function ardoises(c,T,qi,nb,cq,enR){ const [,,L,tOk,bonne]=K.Qs[qi];
    XS.forEach((x,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseJA(c,x,YS,T>=cq[k]?nb[k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale,haut:46}); });
    K.pastilles(c,T,qi,ANCRES,O); }
  function decorQ(c,T){ FONDQ(c); aliJA(c,AQ.x,AQ.y,AQ.s,T); COMPTOIR(c); plateauJA(c,...PQ); }
  function question1(c,T,enR){ decorQ(c,T);
    const lb=enR?Math.max(lumGF(T,tBotR-.1,tBotR+1),lumGF(T,tQuatoR-.1,tQuatoR+1.3),lumGF(T,tDixRb-.1,tDixRb+1.3)):Math.max(lumGF(T,tBotQ-.1,tBotQ+1),lumGF(T,tToutQ-.1,tToutQ+1.2),lumGF(T,tDixQ-.1,tDixQ+1));
    const lq=enR?Math.max(lumGF(T,tQuatoR-.1,tQuatoR+1.3),lumGF(T,tQuaR-.1,tQuaR+1.2)):Math.max(lumGF(T,tQuaQ-.1,tQuaQ+1.1),lumGF(T,tToutQ-.1,tToutQ+1.2));
    botteJA(c,B1,{l:Array(10).fill(lb)});
    L1.forEach((x,i)=>lueurJA(c,x,YL,50,Math.max(lq,enR?lumGF(T,tR1[i]-.08,tR1[i]+.75):0)));
    L1.forEach((x,i)=>radisSeulJA(c,x,YL,SL,{cpt:enR?passe(T,tR1[i]-.08,tR1[i]+.12):0}));
    if(enR){ if(T>=tDixR) bulleNbGS(c,B1.x,hautJA(B1,0)-54,10,{r:42,z:zoom(T,tDixR,.3),lueur:lumGF(T,tDixRb-.1,tDixRb+1.3)});
      L1.forEach((x,i)=>{ if(T>=tR1[i]) bulleNbGS(c,x,YN,11+i,{r:36,z:zoom(T,tR1[i],.3),lueur:i===3?lumGF(T,tQuatoR-.1,tQuatoR+1.3):0}); }); }
    ardoises(c,T,0,[4,13,14],cq1,enR); }
  function question2(c,T,enR){ decorQ(c,T);
    const l1=enR?Math.max(lumGF(T,tPrem-.1,tPrem+1),lumGF(T,tVingtS-.1,tVingtS+1.2),lumGF(T,tDeuxS-.1,tDeuxS+1),lumGF(T,tBotsS-.1,tBotsS+1.1)):Math.max(lumGF(T,tDeuxQ2-.1,tDeuxQ2+.9),lumGF(T,tChaq-.1,tChaq+.9),lumGF(T,tDixQ2-.1,tDixQ2+1));
    const l2=enR?Math.max(lumGF(T,tVingtS-.1,tVingtS+1.2),lumGF(T,tDeuxS+.25,tDeuxS+1.2),lumGF(T,tBotsS-.1,tBotsS+1.1)):Math.max(lumGF(T,tBotsQ2-.1,tBotsQ2+.9),lumGF(T,tChaq+.25,tChaq+1.1),lumGF(T,tDixQ2-.1,tDixQ2+1));
    /* la deuxième botte : l'élastique saute, les dix radis s'étalent en deux rangées de cinq (avant « onze ») */
    const e=enR?passe(T,tCont,tDeuxi+.45):0, el=enR?1-passe(T,tCont-.25,tCont+.1):1;
    botteJA(c,B2a,{l:Array(10).fill(l1)});
    botteJA(c,B2b,{e,elast:el,l:enR?tS.map(t=>Math.max(l2,lumGF(T,t-.08,t+.75))):Array(10).fill(l2),cpt:enR?tS.map(t=>passe(T,t-.08,t+.12)):[]});
    if(enR){ if(T>=tDixS) bulleNbGS(c,B2a.x,hautJA(B2a,0)-54,10,{r:42,z:zoom(T,tDixS,.3),lueur:l1});
      let n=0; tS.forEach((t,k)=>{ if(T>=t) n=k+11; }); if(n) bulleNbGS(c,B2b.x,hautJA(B2b,1)-52,n,{r:30,z:Math.min(1,zoom(T,tS[n-11],.3)),lueur:n===20?lumGF(T,tVingtS-.1,tVingtS+1.2):0}); }
    ardoises(c,T,1,[20,2,19],cq2,enR); }

  /* ---------- 05 : une botte « 10 » et trois radis « 11, 12, 13 » ; Ti Margo, pouce levé, à droite ---------- */
  const P5=[70,1240,450], B5={x:380,y:880,s:1.3}, L5=[780,960,1140];
  const TM5={x:1610,sol:1040,ech:165,ry:-.08}, MAINS5=[[1610-175,720],[1610+235,565]];
  function appris(c,T){ FOND(c); COMPTOIR(c); plateauJA(c,...P5);
    const lb=Math.max(lumGF(T,tDixA-.1,tDixA+1),lumGF(T,tDixA2-.1,tDixA2+1));
    botteJA(c,B5,{l:Array(10).fill(lb)});
    L5.forEach((x,i)=>lueurJA(c,x,880,64,lumGF(T,tA[i]-.08,tA[i]+.75))); L5.forEach((x,i)=>radisSeulJA(c,x,880,1.3,{cpt:passe(T,tA[i]-.08,tA[i]+.12)}));
    if(T>=tDixA) bulleNbGS(c,B5.x,hautJA(B5,0)-56,10,{r:50,z:zoom(T,tDixA,.3),lueur:lb});
    L5.forEach((x,i)=>{ if(T>=tA[i]) bulleNbGS(c,x,880-(25+60+34)*1.3-52,11+i,{r:44,z:zoom(T,tA[i],.3)}); }); }

  /* ---------- Ti Margo : gestes LOCAUX, la main toujours à plus de 40 px de la tête ---------- */
  const TM={salle:{x:260,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) accroche(c,T,true); else if(T>=ap) appris(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  function mainsVers(P,G,D,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry);
    const res=([px,py])=>{ let mx=px>LARGEUR/2?1:-1, k=1; for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } return [mx,(Y+(HAUTEUR/2-py)/ech*k)/tl]; };
    const [a,b]=res(D), [e,g]=res(G); P.md.set(a,b,mz); P.cd.set(.45+a*.45,(b+1.62)/2,.2); P.mg.set(e,g,mz); P.cg.set(-.45+e*.45,(g+1.62)/2,.2); }
  const gestesJA=(P,T)=>({
    montre(){ P.gesteD='index'; P.md.set(1.32,2.62+Math.sin(T*3)*.04,.42); P.cd.set(1.0,1.9,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; },
    fier(){ P.gesteD='pouce'; P.md.set(1.3,2.35+Math.sin(T*4)*.05,.45); P.cd.set(.95,1.75,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; },
    salut(t,d=1.4){ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.3,2.15+.6*e,.3); P.cd.set(1.0,1.85,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; },
    reflechit(){ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; } });
  function geste(P,T){ if(T>=ap&&T<f){ mainsVers(P,...MAINS5,TM5); P.gesteD='pouce'; P.tetZ=-.06; return true; } return false; }
  /* le cadre de jouerGF, avec les gestes locaux */
  const qs=[[q1,r1,K.fin('03b-reponse')+.8],[q2,r2,K.fin('04b-reponse')+.8]];
  function jouer(P,T,cam){ const g=Object.assign(gestes(P,T),gestesJA(P,T)), pl=plein(T), i=qs.findIndex(([a,,b])=>T>=a&&T<b), Q=qs[i]; K.plein(!!pl); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    if(pl) camPleinGF(cam,pl); else { camPaysageE(cam,{gros:false,fin:false}); }
    dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(geste(P,T)){ } else if(T<acc+1.4) g.salut(T-acc,1.4);
    else if(Q) T<Q[1]?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=0; scene.taille=.9; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; } }

  /* ---------- la carte : les mêmes ardoises ---------- */
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:qs[0][2],choix:[4,13,14].map((n,i)=>[ardoiseSvgJA(n),cq1[i]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:qs[1][2],choix:[20,2,19].map((n,i)=>[ardoiseSvgJA(n),cq2[i]])})];
  /* la miniature : une botte et quatre radis sur le plateau, et un « ? » (aucune réponse) */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-10,-470); c.scale(1.05,1.05); FONDQ(c); COMPTOIR(c); plateauJA(c,...PQ);
    botteJA(c,B1); L1.forEach(x=>radisSeulJA(c,x,YL,SL)); c.restore(); demandeCT(c,820,110,62,1); }
  miniPaysageGS(outils,s1+.5,`Combien de radis${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Les bottes de radis du maraîcher',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,ap,f],question:questions[0],questions,jouer };
};
