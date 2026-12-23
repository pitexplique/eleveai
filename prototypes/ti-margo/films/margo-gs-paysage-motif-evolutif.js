/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 56 : « Le feu d'artifice » (notion « Les motifs », micro gs_motif_evolutif), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md. Voix : manim/voix/margo-gs-motif-evolutif-paysage.json.
   Tout le film en PLEIN ÉCRAN, un soir de fête : un grand ciel de nuit. Bastien est artificier : casque de chantier, gilet orange,
   derrière sa table et son pupitre de boutons, une lampe l'éclaire ; la foule est loin, à droite, derrière une corde. Ti Margo a un casque antibruit.
   01-02 : dans le ciel, une rangée par fois : étoiles DORÉES à gauche, boules ROSES à droite, un trait d'étincelles entre les deux paquets.
   Q1 (étoiles VERTES, boules BLEUES) : 1 et 1, 2 et 2, 3 étoiles, la place vide ? A trois boules, B deux boules, C quatre étoiles → A.
   Q2 : un escalier de grosses lumières bleues, une rangée par fois (1, 2, 3), un trait d'étincelles entre les rangées ; une fusée monte pour chaque lumière.
        Combien ? A trois, B quatre, C cinq (mains + chiffre) → B ; réponse : quatre fusées, une à une, puis « la belle bleue » éclate dans tout le ciel.
   Chaque lumière s'allume au mot qui la compte ; la bulle ne montre un nombre que quand la voix le dit (1, 1, 2, 2, 3, 3).
   Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['motif-evolutif']=function(outils){
  const NBSP=' ', PI=Math.PI;
  /* ---------- couleurs et décor (lus par les décors : déclarés avant le kit) ---------- */
  const CL={or:['#fffbe6','#ffd43b','#f08c00','#8a5a00'],vert:['#ebfbee','#69db7c','#2f9e44','#1b5e20'],rose:['#fff0f6','#f783ac','#d6336c','#7a1240'],bleu:['#e7f5ff','#4dabf7','#1c7ed6','#0b3d78']};
  const HZ=860, ETOILES=Array.from({length:44},(_,i)=>[(i*397+113)%1880+20,(i*211+37)%400+24,1.3+(i%3)*.6]);
  const DUR={'00-accroche':20.57,'01-grandit':12.575,'02-suite':12.92,'03-question':20.455,'03b-reponse':13.405,'04-question':20.655,'04b-reponse':15.815,'05-appris':10.395,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-grandit':1.4,'02-suite':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tBas=m0('Bastien'), tArt=m0('artificier'), tPrep=m0('prépare'), tFeux=m0("d'artifice"), tFus=m0('fusées'), tReg0=m0('Regarde'), tCiel=m0('ciel');
  const m1=m('01-grandit'), tE1=m1('une'), tB1=m1('une',2), tE2=m1('deux'), tB2=m1('deux',2), tGrand1=m1('grandit'), tPlus1=m1('une',3);
  const m2=m('02-suite'), tTrois2=m2('trois'), tU1=m2('une'), tU2=m2('une',2), tDeux2=m2('deux'), tU3=m2('une',3), tTroisF=m2('trois',2), tTroisB=m2('trois',3), tBoum=m2('boum');
  const mq=m('03-question'), Q1E=[mq('une'),mq('une',2),mq('deux'),mq('deux',2),mq('trois')], tQu1=mq("qu'est-ce"), cq1=[mq('trois',2),mq('deux',3),mq('quatre')];
  const mr=m('03b-reponse'), tA=mr('A'), tTroisE=mr('trois'), tTroisR=mr('trois',2), tDeuxR=mr('deux'), tGrandR=mr('grandit'), tQuatreR=mr('quatre');
  const mq2=m('04-question'), tF1=mq2('une'), tF2=mq2('deux'), tF3=mq2('trois'), tComb=mq2('combien'), cq2=[mq2('trois',2),mq2('quatre'),mq2('cinq')];
  const ms=m('04b-reponse'), tB=ms('B'), tPlusR=ms('une'), tTroisS=ms('trois'), tUneS=ms('une',2), tQuatreS=ms('quatre'), tTroisAv=ms('trois',2), tCinqS=ms('cinq'), tOh=ms('oh');
  const mA=m('05-appris'), tUnA=mA('un'), tCpt=mA('compte'), tCh2=mA('chaque',2), tPaq=mA('paquet'), tAj=mA('ajoute');
  const finTitre=tBas-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tFinQ=tOh-.3;
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  /* une lumière qui s'allume : elle grossit vite, dépasse un peu, revient */
  const zl=(T,t)=>{ if(T<t) return 0; const u=(T-t)/.32; return u>=1?1:douxE(u)*(1+.3*Math.sin(PI*u)); };
  const zB=(T,t)=>Math.min(1.08,zoom(T,t,.4));

  /* ---------- les lumières : étoile, boule, bouquet (les grosses lumières bleues de la Q2) ---------- */
  function formeFA(c,forme,R){ c.beginPath(); if(forme==='etoile'){ for(let k=0;k<10;k++){ const a=-PI/2+k*PI/5, r=k%2?R*.48:R, px=Math.cos(a)*r, py=Math.sin(a)*r+R*.08; k?c.lineTo(px,py):c.moveTo(px,py); } c.closePath(); } else c.arc(0,0,forme==='bouquet'?R*.46:R,0,2*PI); }
  function lumFA(c,coul,forme,x,y,R,{z=1,l=0,pale=0,vide=false}={}){ if(z<=0) return; const C=CL[coul], fh=forme==='bouquet'?'boule':forme; c.save(); c.translate(x,y); c.lineJoin='round';
    if(vide){ c.globalAlpha*=Math.min(1,z); c.setLineDash([13,10]); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; formeFA(c,fh,R); c.stroke(); c.restore(); return; }
    const k=z*(1+.14*l); c.scale(k,k);
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#fff3bf'; c.shadowBlur=42; c.strokeStyle='#fffbe6'; c.lineWidth=13; formeFA(c,fh,R*1.17); c.stroke(); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha*=Math.min(1,pale)*.9; c.shadowColor='#748ffc'; c.shadowBlur=26; c.strokeStyle='rgba(145,167,255,.9)'; c.lineWidth=12; formeFA(c,fh,R*1.17); c.stroke(); c.restore(); }
    if(forme==='bouquet'){ c.save(); c.shadowColor=C[1]; c.shadowBlur=22; c.lineCap='round'; for(let i=0;i<12;i++){ const a=i*PI/6+PI/12, co=Math.cos(a), si=Math.sin(a); c.strokeStyle=C[1]; c.lineWidth=R*.13; c.beginPath(); c.moveTo(co*R*.58,si*R*.58); c.lineTo(co*R*.8,si*R*.8); c.stroke(); c.fillStyle=C[0]; c.beginPath(); c.arc(co*R*.91,si*R*.91,R*.09,0,2*PI); c.fill(); } c.restore(); }
    c.save(); c.shadowColor=C[1]; c.shadowBlur=34; c.fillStyle=C[1]; formeFA(c,forme,R); c.fill(); c.restore();
    const r=forme==='bouquet'?R*.46:R, g=c.createRadialGradient(-r*.25,-r*.28,r*.05,0,0,r*1.05); g.addColorStop(0,C[0]); g.addColorStop(.5,C[1]); g.addColorStop(1,C[2]);
    c.fillStyle=g; formeFA(c,forme,R); c.fill(); c.strokeStyle=C[3]; c.lineWidth=forme==='bouquet'?4:5; c.stroke();
    c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-r*.3,-r*.34,r*.17,r*.09,-.6,0,2*PI); c.fill(); c.restore(); }
  /* les étincelles qui partent quand une lumière s'allume */
  function eclatFA(c,coul,x,y,R,T,t){ if(T<t||T>t+.7) return; const u=(T-t)/.7, C=CL[coul]; c.save(); c.globalAlpha*=1-u; c.shadowColor=C[1]; c.shadowBlur=12; c.fillStyle=C[0];
    for(let k=0;k<10;k++){ const a=k*PI/5+.3, r=R*(1.05+.6*u); c.beginPath(); c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,5.5*(1-u*.5),0,2*PI); c.fill(); } c.restore(); }
  /* une fusée qui monte (sa traînée derrière elle) */
  function fuseeFA(c,x,y,a,coul){ const C=CL[coul]; c.save(); c.translate(x,y); c.rotate(a); const g=c.createLinearGradient(-120,0,0,0); g.addColorStop(0,'rgba(255,240,200,0)'); g.addColorStop(1,'rgba(255,240,200,.95)');
    c.strokeStyle=g; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-120,0); c.lineTo(0,0); c.stroke(); c.shadowColor=C[1]; c.shadowBlur=22; c.fillStyle='#fffbe6'; c.beginPath(); c.arc(0,0,9,0,2*PI); c.fill(); c.restore(); }
  /* une lumière tirée d'en bas : la fusée monte de y0 (t - d → t), puis la lumière s'allume à t */
  function tirFA(c,coul,x,y,y0,T,t,d=.55){ if(T>=t-d&&T<t){ const u=1-Math.pow(1-entreE(T,t-d,t),2); fuseeFA(c,x,mel(y0,y,u),-PI/2,coul); } }
  /* un grand feu d'artifice (accroche, fin) : la fusée part de (x0, y0), éclate à t en (x, y) */
  function gerbeFA(c,x,y,R,coul,T,t,{x0=x,y0=HZ-40,fin=t+3.4}={}){ if(T<t-.75) return; const C=CL[coul];
    if(T<t){ const u=passe(T,t-.75,t); fuseeFA(c,mel(x0,x,u),mel(y0,y,u),Math.atan2(y-y0,x-x0),coul); return; }
    const u=T-t, e=1-Math.pow(1-Math.min(1,u/.6),3), a=1-entreE(T,fin-1.1,fin); if(a<=.01) return; const n=20, chute=34*u*u/(1+u);
    c.save(); c.globalAlpha*=a; c.lineCap='round';
    if(u<.4){ c.save(); c.globalAlpha*=1-u/.4; const g=c.createRadialGradient(x,y,0,x,y,R*.8); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fillRect(x-R,y-R,2*R,2*R); c.restore(); }
    c.shadowColor=C[1]; c.shadowBlur=18;
    for(let k=0;k<n;k++){ const an=k*2*PI/n+.13, r1=R*e, r0=R*e*.34, ex=x+Math.cos(an)*r1, ey=y+Math.sin(an)*r1+chute;
      c.strokeStyle=C[1]; c.lineWidth=7; c.beginPath(); c.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0+chute*.4); c.lineTo(ex,ey); c.stroke();
      c.fillStyle=C[0]; c.beginPath(); c.arc(ex,ey,7.5,0,2*PI); c.fill();
      const r2=R*e*.62, b=an+PI/n; c.fillStyle=C[1]; c.beginPath(); c.arc(x+Math.cos(b)*r2,y+Math.sin(b)*r2+chute*.7,5.5,0,2*PI); c.fill(); }
    c.restore(); }
  /* un trait d'étincelles entre deux paquets */
  function sepFA(c,x0,y0,x1,y1,a,T){ if(a<=.02) return; const L=Math.hypot(x1-x0,y1-y0), n=Math.floor(L/40); c.save(); c.globalAlpha*=Math.min(1,a); c.shadowColor='#ffd43b'; c.shadowBlur=14; c.fillStyle='#fff3bf';
    for(let i=0;i<=n;i++){ const u=i/n, x=mel(x0,x1,u), y=mel(y0,y1,u), r=6+3.5*(.5+.5*Math.sin(T*5+i*1.9)); c.beginPath(); for(let k=0;k<8;k++){ const an=k*PI/4, q=k%2?r*.32:r; k?c.lineTo(x+Math.cos(an)*q,y+Math.sin(an)*q):c.moveTo(x+q,y); } c.closePath(); c.fill(); } c.restore(); }
  /* une lumière dorée autour d'un paquet */
  function cadreFA(c,x0,y0,x1,y1,l){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=30; for(const [k,w] of [['#e8590c',14],['#ffe34d',8]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,40); c.stroke(); c.shadowBlur=0; } c.restore(); }
  /* la place vide : un rond en pointillés, le « ? » au mot */
  function placeFA(c,x,y,R,T,tQ,alpha=1){ if(alpha<=.02) return; c.save(); c.globalAlpha*=alpha; c.fillStyle='rgba(255,255,255,.12)'; c.beginPath(); c.arc(x,y,R,0,2*PI); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; c.setLineDash([15,11]); c.beginPath(); c.arc(x,y,R,0,2*PI); c.stroke(); c.restore(); if(alpha>.5) demandeCT(c,x,y,R*.62,zoom(T,tQ,.4)); }
  /* une main qui lève des doigts : haut = [pouce, index, majeur, annulaire, auriculaire], de 0 (plié) à 1 (levé) ; lueur = le doigt n° j qui brille */
  function mainFA(c,x,yBas,s,haut,{lueur=0,j=3}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#4dabf7'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-6,52,46,8); c.fill(); c.stroke();
    const D=[[-21,58],[-7,66],[7,62],[20,50]];
    if(lueur>.02){ const [dx,h]=D[j-1], hh=16+(h-16)*haut[j]; c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=26; c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(dx-12,-58-hh-6,24,hh+20,12); c.fill(); c.restore(); }
    c.fillStyle='#f1c27d'; c.strokeStyle='#a0612b'; c.lineWidth=3;
    D.forEach(([dx,h],i)=>{ const hh=16+(h-16)*haut[i+1]; c.beginPath(); c.roundRect(dx-6.5,-58-hh,13,hh+14,6.5); c.fill(); c.stroke(); });
    c.beginPath(); c.roundRect(-28,-62,56,62,[14,14,18,18]); c.fill(); c.stroke();
    c.save(); c.translate(-28,-26); c.rotate(mel(-.1,-.7,haut[0])); c.beginPath(); c.roundRect(-7,-40,14,44,7); c.fill(); c.stroke(); c.restore(); c.restore(); }
  const ecrireFA=(c,n,x,y,taille,coul='#17452a')=>{ c.save(); c.fillStyle=coul; c.font=`900 ${Math.round(taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,y+taille*.04); c.restore(); };

  /* ---------- le décor de la fête ---------- */
  function cielFA(c,h=HZ,etoiles=true){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#050821'); g.addColorStop(.55,'#121a48'); g.addColorStop(1,'#2d2b62'); c.fillStyle=g; c.fillRect(0,0,1920,h+2);
    if(etoiles){ c.fillStyle='rgba(255,255,255,.55)'; for(const [x,y,r] of ETOILES){ c.beginPath(); c.arc(x,y,r,0,2*PI); c.fill(); } } }
  function solFA(c,h=HZ){ c.fillStyle='#171d45'; c.beginPath(); c.moveTo(0,h+4); for(let x=0;x<=1920;x+=40) c.lineTo(x,h-24-16*Math.sin(x/170)-9*Math.sin(x/53)); c.lineTo(1920,h+4); c.closePath(); c.fill();
    const g=c.createLinearGradient(0,h,0,1080); g.addColorStop(0,'#21402f'); g.addColorStop(1,'#10251a'); c.fillStyle=g; c.fillRect(0,h,1920,1080-h);
    c.strokeStyle='rgba(140,200,140,.2)'; c.lineWidth=3; c.lineCap='round'; for(let k=0;k<70;k++){ const x=(k*157)%1920, y=h+24+(k*71)%Math.max(40,1060-h-24); c.beginPath(); c.moveTo(x,y); c.lineTo(x-4,y-12); c.moveTo(x+6,y); c.lineTo(x+9,y-10); c.stroke(); } }
  /* la foule, loin, à droite : derrière une corde, sous une guirlande */
  function fouleFA(c){ c.save(); c.lineCap='round';
    c.strokeStyle='#4a4a6a'; c.lineWidth=8; for(const x of [1452,1894]){ c.beginPath(); c.moveTo(x,HZ+64); c.lineTo(x,HZ-118); c.stroke(); }
    const p=u=>[mel(1452,1894,u),HZ-112+46*4*u*(1-u)]; c.strokeStyle='#2b2b40'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=30;i++) i?c.lineTo(...p(i/30)):c.moveTo(...p(0)); c.stroke();
    for(let i=1;i<14;i++){ const [x,y]=p(i/14), k=['#ffd43b','#ff6b6b','#69db7c','#74c0fc','#f783ac'][i%5]; c.save(); c.shadowColor=k; c.shadowBlur=14; c.fillStyle=k; c.beginPath(); c.ellipse(x,y+9,6,9,0,0,2*PI); c.fill(); c.restore(); }
    [[1490,'#e64980','#e8b48a'],[1545,'#4c6ef5','#8d5524'],[1598,'#fab005','#e8b48a'],[1652,'#12b886','#c68642'],[1708,'#7950f2','#e8b48a'],[1762,'#fd7e14','#8d5524'],[1815,'#228be6','#e8b48a'],[1862,'#e64980','#c68642']].forEach(([x,k,p2],i)=>{ const hy=HZ-22-(i%3)*7;
      c.fillStyle=k; c.globalAlpha=.85; c.beginPath(); c.roundRect(x-19,hy+14,38,62,14); c.fill(); c.globalAlpha=1; c.fillStyle=p2; c.beginPath(); c.arc(x,hy,15,0,2*PI); c.fill(); if(i%3===1){ c.strokeStyle=k; c.lineWidth=9; c.beginPath(); c.moveTo(x+14,hy+22); c.lineTo(x+30,hy-12); c.stroke(); } });
    c.strokeStyle='#868e96'; c.lineWidth=6; for(let x=1470;x<=1890;x+=105){ c.beginPath(); c.moveTo(x,HZ+70); c.lineTo(x,HZ+34); c.stroke(); }
    c.strokeStyle='#e03131'; c.lineWidth=5; c.setLineDash([18,14]); c.beginPath(); c.moveTo(1470,HZ+38); for(let x=1470;x<=1890;x+=105) c.quadraticCurveTo(x+52,HZ+52,x+105,HZ+38); c.stroke(); c.restore(); }
  /* la caisse des fusées : des tubes debout */
  function caisseFA(c,x0,x1,y,{tubes=5,h=46,xs=null}={}){ c.save(); c.fillStyle='#8a5a33'; c.strokeStyle='#3b2412'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,h,5); c.fill(); c.stroke(); c.strokeStyle='rgba(59,36,18,.5)'; c.beginPath(); c.moveTo(x0,y+h/2); c.lineTo(x1,y+h/2); c.stroke();
    for(let i=0;i<(xs?xs.length:tubes);i++){ const x=xs?xs[i]:mel(x0+16,x1-16,tubes>1?i/(tubes-1):.5); c.fillStyle='#5c6670'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(x-9,y-30,18,32,3); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(x,y-30,9,3.5,0,0,2*PI); c.fill(); } c.restore(); }
  /* la lampe de chantier sur son pied, qui éclaire Bastien */
  function lampeFA(c,x,yPied,yLampe,cx,cy,r){ c.save(); const g=c.createRadialGradient(cx,cy,20,cx,cy,r); g.addColorStop(0,'rgba(255,220,150,.42)'); g.addColorStop(1,'rgba(255,220,150,0)'); c.fillStyle=g; c.fillRect(cx-r,cy-r,2*r,2*r);
    c.strokeStyle='#343a40'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,yPied); c.lineTo(x,yLampe); c.moveTo(x,yPied); c.lineTo(x-34,yPied+28); c.moveTo(x,yPied); c.lineTo(x+34,yPied+28); c.stroke();
    c.fillStyle='#ffd43b'; c.strokeStyle='#5c4400'; c.lineWidth=4; c.beginPath(); c.roundRect(x-6,yLampe-34,58,44,8); c.fill(); c.stroke(); c.save(); c.shadowColor='#fff3bf'; c.shadowBlur=30; c.fillStyle='#fffbe6'; c.beginPath(); c.roundRect(x+40,yLampe-28,14,32,4); c.fill(); c.restore(); c.restore(); }
  /* une flaque de lumière douce sur l'herbe */
  function flaqueFA(c,x,y,rx,ry,a=.3){ c.save(); c.translate(x,y); c.scale(1,ry/rx); const g=c.createRadialGradient(0,0,10,0,0,rx); g.addColorStop(0,`rgba(255,230,170,${a})`); g.addColorStop(1,'rgba(255,230,170,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,rx,0,2*PI); c.fill(); c.restore(); }
  const BA={X:330,Y:1010,s:1.62,cote:1,hw:290};
  const FETE=foule=>decorGF(c=>{ cielFA(c); solFA(c); if(foule) fouleFA(c); caisseFA(c,700,830,HZ+18);
    /* le câble du pupitre à la caisse, posé sur l'herbe */ c.save(); c.strokeStyle='#111'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(600,1052); c.bezierCurveTo(660,1000,640,930,720,HZ+60); c.stroke(); c.restore();
    lampeFA(c,96,1066,300,BA.X,520,470); flaqueFA(c,1180,1010,300,60,.32); },true);
  const DECORS=[FETE(true),FETE(false)];

  /* ---------- Bastien, l'artificier : casque de chantier blanc, gilet orange à bandes, gants orange ; derrière sa table pliante ----------
     (X, Y) = ses pieds (cachés par la table), s = l'échelle ; cote = le côté du pupitre (1 = à sa gauche, à droite de l'écran) ; lb = les lampes du pupitre ; appui = il appuie ; salut = il fait coucou */
  function pupitreFA(c,cx,TY,k,lb,appui){ c.save(); c.lineJoin='round'; const w=200*k, h=92*k;
    c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(cx-w/2,TY-h,w,h,8*k); c.fill(); c.stroke(); c.fillStyle='#6c757d'; c.beginPath(); c.roundRect(cx-w/2+6,TY-h+6,w-12,14*k,5); c.fill();
    /* l'antenne */ c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(cx+w/2-22*k,TY-h); c.lineTo(cx+w/2-10*k,TY-h-60*k); c.stroke(); c.fillStyle='#ff6b6b'; c.beginPath(); c.arc(cx+w/2-10*k,TY-h-62*k,8*k,0,2*PI); c.fill();
    /* les lampes de couleur */ ['#ff6b6b','#ffd43b','#69db7c','#4dabf7'].forEach((q,i)=>{ const x=cx-w/2+34*k+i*42*k, y=TY-40*k; c.save(); if(lb>.02){ c.shadowColor=q; c.shadowBlur=26*lb; } c.fillStyle=lb>.02?q:'#2b2f33'; c.strokeStyle='#111'; c.lineWidth=3; c.beginPath(); c.arc(x,y,13*k,0,2*PI); c.fill(); c.stroke(); if(lb>.02){ c.globalAlpha=lb; c.fillStyle=q; c.beginPath(); c.arc(x,y,13*k,0,2*PI); c.fill(); } c.restore(); });
    /* le gros bouton rouge, dessus */ const bx=cx-w/2+48*k, by=TY-h-4*k+appui*5*k; c.fillStyle='#212529'; c.beginPath(); c.roundRect(bx-26*k,TY-h-8*k,52*k,10*k,3); c.fill(); c.fillStyle='#e03131'; c.strokeStyle='#7a0f0f'; c.lineWidth=4; c.beginPath(); c.ellipse(bx,by-8*k,24*k,12*k,0,PI,2*PI); c.closePath(); c.fill(); c.stroke(); c.restore(); return [bx,by-14*k]; }
  function bastienFA(c,T,{X,Y,s,cote=1,hw=290,l=0,lb=0,appui=0,salut=0}){ const U=u=>X+u*s, V=v=>Y+v*s, k=s/1.62, TY=V(-191), hoche=2*Math.sin(T*1.5), H=v=>V(v)+hoche; c.save(); c.lineJoin='round'; c.lineCap='round';
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.85; const g=c.createRadialGradient(U(0),V(-280),40*k,U(0),V(-280),300*k); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(U(0)-320*k,V(-280)-320*k,640*k,640*k); c.restore(); }
    c.fillStyle='#e8b07a'; c.beginPath(); c.rect(U(-13),V(-304),26*s,26*s); c.fill();
    /* la chemise bleu marine */ c.fillStyle='#24386f'; c.strokeStyle='#0f1a3d'; c.lineWidth=5; c.beginPath(); c.moveTo(U(-20),V(-291)); c.quadraticCurveTo(U(-46),V(-288),U(-52),V(-268)); c.lineTo(U(-54),V(-110)); c.lineTo(U(54),V(-110)); c.lineTo(U(52),V(-268)); c.quadraticCurveTo(U(46),V(-288),U(20),V(-291)); c.closePath(); c.fill(); c.stroke();
    /* le gilet orange, ouvert en V, deux bandes qui brillent */ c.fillStyle='#ff7b1c'; c.strokeStyle='#a84300'; c.lineWidth=4; c.beginPath(); c.moveTo(U(-21),V(-290)); c.lineTo(U(-42),V(-283)); c.quadraticCurveTo(U(-51),V(-272),U(-52),V(-250)); c.lineTo(U(-54),V(-110)); c.lineTo(U(54),V(-110)); c.lineTo(U(52),V(-250)); c.quadraticCurveTo(U(51),V(-272),U(42),V(-283)); c.lineTo(U(21),V(-290)); c.lineTo(U(0),V(-232)); c.closePath(); c.fill(); c.stroke();
    for(const v of [-206,-166]){ c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.rect(U(-53),V(v),106*s,12*s); c.fill(); c.stroke(); }
    /* la tête */ c.fillStyle='#f1c27d'; c.strokeStyle='#a0612b'; c.lineWidth=3.5; for(const g of [-1,1]){ c.beginPath(); c.ellipse(U(g*44),H(-330),8*s,11*s,0,0,2*PI); c.fill(); c.stroke(); } c.beginPath(); c.arc(U(0),H(-334),43*s,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#6b4423'; for(const g of [-1,1]){ c.beginPath(); c.roundRect(U(g*40-5),H(-358),10*s,26*s,4); c.fill(); }
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(U(g*16),H(-335),6.4*s,0,2*PI); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(U(g*16+2.5),H(-337.5),2.3*s,0,2*PI); c.fill(); }
    c.strokeStyle='#6b4423'; c.lineWidth=4.5; for(const g of [-1,1]){ c.beginPath(); c.arc(U(g*16),H(-342),12*s,PI*1.27,PI*1.73); c.stroke(); }
    c.fillStyle='rgba(255,100,90,.35)'; for(const g of [-1,1]){ c.beginPath(); c.arc(U(g*27),H(-316),8*s,0,2*PI); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=4.5; c.beginPath(); c.arc(U(0),H(-321),14*s,.3,PI-.3); c.stroke();
    /* le casque de chantier blanc, sa jugulaire */ c.strokeStyle='#343a40'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.moveTo(U(g*41),H(-352)); c.quadraticCurveTo(U(g*40),H(-306),U(g*12),H(-293)); c.stroke(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(U(0),H(-356),47*s,PI,2*PI); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ff922b'; c.beginPath(); c.rect(U(-46),H(-372),92*s,9*s); c.fill();
    c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(U(-7),H(-402),14*s,46*s,5); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(U(0),H(-355),63*s,9*s,0,0,2*PI); c.fill(); c.stroke();
    c.restore();
    /* la table pliante, sa bande jaune et noire */ c.save(); c.lineJoin='round'; const xg=X-hw*k, xd=X+hw*k; c.fillStyle='#343a40'; for(const x of [xg+30*k,xd-56*k]){ c.beginPath(); c.rect(x,TY+150*k,26*k,Y-TY-150*k+50*k); c.fill(); }
    c.fillStyle='#5c6670'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.rect(xg+14*k,TY+26*k,xd-xg-28*k,140*k); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.rect(xg+14*k,TY+92*k,xd-xg-28*k,34*k); c.clip(); c.fillStyle='#fcc419'; c.fillRect(xg,TY+92*k,xd-xg,34*k); c.fillStyle='#212529'; for(let x=xg-40*k;x<xd;x+=56*k){ c.beginPath(); c.moveTo(x,TY+126*k); c.lineTo(x+28*k,TY+92*k); c.lineTo(x+46*k,TY+92*k); c.lineTo(x+18*k,TY+126*k); c.closePath(); c.fill(); } c.restore();
    c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(xg,TY,xd-xg,30*k,6); c.fill(); c.stroke(); c.restore();
    const [bx,by]=pupitreFA(c,X+cote*150*k,TY,k,lb,appui);
    /* les bras : le côté du pupitre appuie sur le gros bouton, l'autre main est posée (ou fait coucou) */
    const bras=(g,[hx,hy],coude)=>{ const ex=U(g*45), ey=V(-262); c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [q,w] of [['#0f1a3d',46*k],['#24386f',37*k]]){ c.strokeStyle=q; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo(...coude,hx,hy); c.stroke(); }
      c.fillStyle='#f59f00'; c.strokeStyle='#8f4d00'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy,23*k,0,2*PI); c.fill(); c.stroke(); c.beginPath(); c.ellipse(hx-g*16*k,hy-10*k,8*k,12*k,g*.5,0,2*PI); c.fill(); c.stroke(); c.restore(); };
    bras(cote,[bx,by-16*k+appui*5*k],[X+cote*130*k,TY-70*k]);
    const sw=salut*Math.sin(T*9)*24*k, g=-cote; bras(g,salut>0?[mel(X+g*110*k,U(g*98)+sw,salut),mel(TY-8,V(-330),salut)]:[X+g*110*k,TY-8],salut>0?[mel(X+g*150*k,U(g*112),salut),mel(TY-90*k,V(-250),salut)]:[X+g*150*k,TY-90*k]); }

  /* ---------- l'accroche : trois feux d'artifice au-dessus de la fête ---------- */
  function accroche(c,T){ DECORS[0](c);
    gerbeFA(c,950,230,140,'or',T,tFeux,{x0:740}); gerbeFA(c,570,190,120,'rose',T,tFus,{x0:730}); gerbeFA(c,1260,150,120,'vert',T,tCiel,{x0:790});
    bastienFA(c,T,{...BA,l:lumGF(T,tBas-.1,tArt+.6),lb:lumGF(T,tArt-.05,tPrep+1.4)}); }

  /* ---------- 01-02 : une rangée par fois ; étoiles dorées à gauche, boules roses à droite ---------- */
  const RG={ys:[200,450,700],xe:1010,xb:1600,sp:164,Re:62,Rb:54,sep:1305};
  const posP=(xc,n,sp)=>Array.from({length:n},(_,i)=>xc+(i-(n-1)/2)*sp);
  /* les instants où chaque lumière s'allume : [étoiles, boules] par rangée */
  const L01=[[[tE1],[tB1]],[[tE2-.05,tE2+.12],[tB2-.05,tB2+.12]],[[tU1,tU2,tU3],[tTroisB-.05,tTroisB+.1,tTroisB+.25]]];
  const BU01=[[[1,tE1]],[[1,tB1]],[[2,tE2+.15]],[[2,tB2+.15]],[[1,tU1],[2,tDeux2],[3,tTroisF]],[[3,tTroisB+.3]]];
  const nbBulle=(L,T)=>{ let n=0,t0=1e9; for(const [v,t] of L) if(T>=t){ n=v; t0=t; } return [n,t0]; };
  const tousTirs01=L01.flat(2);
  function grandit(c,T){ DECORS[1](c); const boum=T>=tBoum?1-entreE(T,tBoum,tBoum+.9):0, lBoum=lumGF(T,tBoum-.05,tBoum+1.2);
    sepFA(c,RG.sep,110,RG.sep,790,passe(T,s1-.2,s1+.4),T);
    const lp=lumGF(T,tPlus1-.05,s2-.6,.3);
    for(let r=0;r<3;r++){ const y=RG.ys[r], n=r+1;
      cadreFA(c,RG.xe-(n-1)*RG.sp/2-RG.Re-26,y-RG.Re-26,RG.xe+(n-1)*RG.sp/2+RG.Re+26,y+RG.Re+26,r<2?lumGF(T,tGrand1-.15+r*.4,tPlus1+1.2,.3)*.9:0);
      cadreFA(c,RG.xb-(n-1)*RG.sp/2-RG.Rb-26,y-RG.Rb-26,RG.xb+(n-1)*RG.sp/2+RG.Rb+26,y+RG.Rb+26,r<2?lumGF(T,tGrand1+.05+r*.4,tPlus1+1.2,.3)*.9:0);
      posP(RG.xe,n,RG.sp).forEach((x,i)=>{ const t=L01[r][0][i]; if(r===2&&T>=tTrois2&&T<t) lumFA(c,'or','etoile',x,y,RG.Re,{vide:true,z:zl(T,tTrois2)}); lumFA(c,'or','etoile',x,y,RG.Re,{z:zl(T,t),l:Math.max(r===1&&i===1?lp:0,lBoum)}); eclatFA(c,'or',x,y,RG.Re,T,t); if(lBoum>0) eclatFA(c,'or',x,y,RG.Re,T,tBoum); });
      posP(RG.xb,n,RG.sp).forEach((x,i)=>{ const t=L01[r][1][i]; lumFA(c,'rose','boule',x,y,RG.Rb,{z:zl(T,t),l:Math.max(r===1&&i===1?lp:0,lBoum)}); eclatFA(c,'rose',x,y,RG.Rb,T,t); if(lBoum>0) eclatFA(c,'rose',x,y,RG.Rb,T,tBoum); });
      for(const j of [0,1]){ const [nb,t0]=nbBulle(BU01[r*2+j],T); if(nb) bulleNbGS(c,j?RG.xb:RG.xe,y-124,nb,{r:42,z:zB(T,t0)}); } }
    if(boum>0){ c.save(); c.globalAlpha=.3*boum; c.fillStyle='#fff8e1'; c.fillRect(0,0,1920,1080); c.restore(); }
    const lb=Math.max(...tousTirs01.map(t=>lumGF(T,t-.12,t+.4)),lBoum); bastienFA(c,T,{...BA,lb,appui:lb}); }

  /* ---------- Q1 et sa réponse : étoiles vertes, boules bleues ; les trois cartes debout sur le banc ---------- */
  const QG={ys:[185,395,605],xe:330,xb:900,sp:128,Re:54,Rb:47,sep:615};
  const LQ1=[[[Q1E[0]],[Q1E[1]]],[[Q1E[2]-.05,Q1E[2]+.12],[Q1E[3]-.05,Q1E[3]+.12]],[[Q1E[4]-.05,Q1E[4]+.12,Q1E[4]+.29],[tTroisR-.3,tTroisR-.12,tTroisR+.06]]];
  const BUQ1=[[[1,Q1E[0]]],[[1,Q1E[1]]],[[2,Q1E[2]+.15]],[[2,Q1E[3]+.15]],[[3,Q1E[4]+.35]],[[3,tTroisR+.25]]];
  const XC=[215,640,1065], YC0=760, WC=360, HC=290;
  const CIEL1=decorGF(c=>{ cielFA(c,980,false); solFA(c,980); c.fillStyle='#8a5a33'; c.strokeStyle='#3b2412'; c.lineWidth=5; c.beginPath(); c.roundRect(16,1046,1250,22,6); c.fill(); c.stroke(); },true);
  /* une carte debout sur le banc ; fond nuit (les lumières) ou crème (les mains) */
  function carteFA(c,i,{nuit=true,z=1,l=0,pale=0,dx=0,contenu=null}={}){ if(z<=0) return; const x=XC[i]-WC/2+dx, y=YC0, cx=x+WC/2, cy=y+HC/2; c.save(); c.translate(cx,y+HC); c.scale(Math.min(1.08,z),Math.min(1.08,z)); c.translate(-cx,-y-HC);
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x-14,y-14,WC+28,HC+28,32); c.fill(); c.restore(); }
    c.fillStyle='rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(x+8,y+10,WC,HC,24); c.fill();
    c.fillStyle=nuit?'#18214f':'#fff6e4'; c.strokeStyle=nuit?'#e8b923':'#8a5530'; c.lineWidth=7; c.beginPath(); c.roundRect(x,y,WC,HC,24); c.fill(); c.stroke();
    if(contenu) contenu(c,cx,cy,1);
    if(pale>.02){ c.fillStyle=`rgba(90,100,140,${.5*Math.min(1,pale)})`; c.beginPath(); c.roundRect(x,y,WC,HC,24); c.fill(); }
    c.restore(); }
  /* le contenu d'un choix de la Q1 : A trois boules bleues, B deux boules bleues, C quatre étoiles vertes (sc = l'échelle) */
  const choix1=i=>(c,cx,cy,sc)=>{ if(i<2) posP(cx,3-i,100*sc).forEach(x=>lumFA(c,'bleu','boule',x,cy,42*sc)); else posP(cx,4,80*sc).forEach(x=>lumFA(c,'vert','etoile',x,cy,38*sc)); };
  /* le contenu d'un choix de la Q2 : la main et le chiffre */
  const N2=[3,4,5], choix2=i=>(c,cx,cy,sc)=>{ mainLeveeE(c,cx-70*sc,cy+55*sc,1.3*sc,N2[i],'#4dabf7'); ecrireFA(c,N2[i],cx+92*sc,cy,150*sc); };
  const disques=XC.map(x=>({type:'disque',x,y:YC0+10,t:0})), DIRS={dirs:[-PI/2,-PI/2,-PI/2]};
  function rangeesQ1(c,T,{rep=false,lum=()=>0,pale=()=>0}={}){ sepFA(c,QG.sep,95,QG.sep,670,rep?1:passe(T,q1+.2,q1+.8),T);
    for(let r=0;r<3;r++){ const y=QG.ys[r], n=r+1;
      posP(QG.xe,n,QG.sp).forEach((x,i)=>{ const t=rep?-1:LQ1[r][0][i]; lumFA(c,'vert','etoile',x,y,QG.Re,{z:zl(T,t),l:lum(r,0,i)}); if(!rep) eclatFA(c,'vert',x,y,QG.Re,T,t); });
      if(r<2||rep) posP(QG.xb,n,QG.sp).forEach((x,i)=>{ const t=rep&&r<2?-1:LQ1[r][1][i]; lumFA(c,'bleu','boule',x,y,QG.Rb,{z:zl(T,t),l:lum(r,1,i),pale:pale(r,1)}); eclatFA(c,'bleu',x,y,QG.Rb,T,t); });
      for(const j of [0,1]){ if(r===2&&j===1&&!rep) continue; const [nb,t0]=nbBulle(BUQ1[r*2+j],T); if(nb) bulleNbGS(c,j?QG.xb:QG.xe,y-106,nb,{r:40,z:rep&&!(r===2&&j===1)?1:zB(T,t0),lueur:lum(r,j,-1)}); } } }
  function ques1(c,T){ CIEL1(c); rangeesQ1(c,T); const tl=K.Qs[0][2];
    placeFA(c,QG.xb,QG.ys[2],64,T,tQu1,passe(T,Q1E[4]+.5,Q1E[4]+.9));
    XC.forEach((_,i)=>carteFA(c,i,{z:zl(T,tl[i]),l:lumGF(T,cq1[i],cq1[i]+1.1)*.7,contenu:T>=cq1[i]?(c2,cx,cy)=>{ const z=zl(T,cq1[i]); c2.save(); c2.translate(cx,cy); c2.scale(z,z); c2.translate(-cx,-cy); choix1(i)(c2,cx,cy,1); c2.restore(); }:null}));
    K.pastilles(c,T,0,disques,DIRS); }
  function rep1(c,T){ CIEL1(c); const lt=lumGF(T,tTroisE-.1,tTroisE+1.5), lr=r=>lumGF(T,tGrandR-.15+r*.3,tGrandR+1.6,.3);
    for(let r=0;r<3;r++){ const y=QG.ys[r], n=r+1; for(const [xc,R] of [[QG.xe,QG.Re],[QG.xb,QG.Rb]]) cadreFA(c,xc-(n-1)*QG.sp/2-R-24,y-R-24,xc+(n-1)*QG.sp/2+R+24,y+R+24,lr(r)*.9); }
    rangeesQ1(c,T,{rep:true,lum:(r,j,i)=>r===2&&j===0?lt:r===2&&j===1?lumGF(T,tTroisR+.2,tTroisR+1.6):0,pale:(r,j)=>r===1&&j===1?lumGF(T,tDeuxR-.1,tDeuxR+1.3):0});
    placeFA(c,QG.xb,QG.ys[2],64,T,-1,1-passe(T,tTroisR-.6,tTroisR-.3));
    carteFA(c,0,{l:lumGF(T,tA,1e9,.3),contenu:choix1(0)}); carteFA(c,1,{dx:secoue(T,tDeuxR),pale:lumGF(T,tDeuxR-.1,tDeuxR+1.2),contenu:choix1(1)}); carteFA(c,2,{dx:secoue(T,tQuatreR),pale:lumGF(T,tQuatreR-.1,tQuatreR+1.2),contenu:choix1(2)});
    K.pastilles(c,T,0,disques,DIRS); }

  /* ---------- Q2 et sa réponse : l'escalier des grosses lumières bleues ; Bastien à son pupitre, à droite ---------- */
  const SG={ys:[115,265,415,565],x0:170,sp:128,R:54,sol:650};
  const xs2=n=>Array.from({length:n},(_,i)=>SG.x0+i*SG.sp), bx2=n=>SG.x0+(n-1)*SG.sp+SG.R+66;
  const B2={X:1050,Y:808,s:1.3,cote:-1,hw:220};
  const CIEL2=decorGF(c=>{ cielFA(c,SG.sol,false); solFA(c,SG.sol); caisseFA(c,118,606,SG.sol-6,{xs:[170,298,426,554],h:40});
    c.save(); c.strokeStyle='#111'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(600,SG.sol+20); c.bezierCurveTo(700,SG.sol+60,780,SG.sol+20,880,B2.Y-60); c.stroke(); c.restore();
    flaqueFA(c,B2.X,B2.Y-120,300,90,.28); c.fillStyle='#8a5a33'; c.strokeStyle='#3b2412'; c.lineWidth=5; c.beginPath(); c.roundRect(16,1046,1250,22,6); c.fill(); c.stroke(); },true);
  const T2=[[tF1],[tF2,tF2],[tF3,tF3,tF3]], T4=[tTroisS-1.0,tTroisS-.55,tTroisS-.05,tUneS];
  function escalier(c,T,{rep=false,lum=()=>0}={}){
    for(let r=0;r<3;r++){ const t=T2[r][0]; sepFA(c,SG.x0-70,(SG.ys[r]+SG.ys[r+1])/2,SG.x0+3*SG.sp+70,(SG.ys[r]+SG.ys[r+1])/2,rep?1:passe(T,t+.3,t+.8),T);
      xs2(r+1).forEach((x,i)=>{ const ti=rep?-1:T2[r][i]; if(!rep) tirFA(c,'bleu',x,SG.ys[r],SG.sol-40,T,ti); lumFA(c,'bleu','bouquet',x,SG.ys[r],SG.R,{z:zl(T,ti),l:lum(r,i)}); if(!rep) eclatFA(c,'bleu',x,SG.ys[r],SG.R,T,ti); });
      bulleNbGS(c,bx2(r+1),SG.ys[r],r+1,{r:42,z:rep?1:zB(T,t+.1),lueur:lum(r,-1)}); } }
  function bastien2(c,T,tirs){ const lb=Math.max(0,...tirs.map(t=>lumGF(T,t-.6,t-.1))); bastienFA(c,T,{...B2,lb,appui:lb}); }
  function ques2(c,T){ CIEL2(c); escalier(c,T); const tl=K.Qs[1][2];
    placeFA(c,SG.x0,SG.ys[3],58,T,tComb,passe(T,tComb-.4,tComb));
    bastien2(c,T,[tF1,tF2,tF3]);
    XC.forEach((_,i)=>carteFA(c,i,{nuit:false,z:zl(T,tl[i]),l:lumGF(T,cq2[i],cq2[i]+1.1)*.7,contenu:T>=cq2[i]?(c2,cx,cy)=>{ const z=zl(T,cq2[i]); c2.save(); c2.translate(cx,cy); c2.scale(z,z); c2.translate(-cx,-cy); choix2(i)(c2,cx,cy,1); c2.restore(); }:null}));
    K.pastilles(c,T,1,disques,DIRS); }
  function rep2(c,T){ CIEL2(c); const lp=lumGF(T,tPlusR-.05,tTroisS-.6,.3), lt=lumGF(T,tTroisAv-.1,tTroisAv+1.3);
    escalier(c,T,{rep:true,lum:(r,i)=>r===1&&i===1||r===2&&i===2?lp:r===2?lt:0});
    placeFA(c,SG.x0,SG.ys[3],58,T,-1,1-passe(T,T4[0]-.85,T4[0]-.6));
    sepFA(c,SG.x0-70,(SG.ys[2]+SG.ys[3])/2,SG.x0+3*SG.sp+70,(SG.ys[2]+SG.ys[3])/2,1,T);
    xs2(4).forEach((x,i)=>{ tirFA(c,'bleu',x,SG.ys[3],SG.sol-40,T,T4[i]); lumFA(c,'bleu','bouquet',x,SG.ys[3],SG.R,{z:zl(T,T4[i]),l:lumGF(T,T4[i],T4[i]+1)}); eclatFA(c,'bleu',x,SG.ys[3],SG.R,T,T4[i]); });
    const n4=T>=tQuatreS?4:T>=tTroisS?3:0; if(n4) bulleNbGS(c,bx2(4),SG.ys[3],n4,{r:42,z:zB(T,n4===4?tQuatreS:tTroisS),lueur:lumGF(T,tQuatreS,tQuatreS+1.4)});
    bastien2(c,T,T4);
    carteFA(c,0,{nuit:false,dx:secoue(T,tTroisAv),pale:lumGF(T,tTroisAv-.1,tTroisAv+1.2),contenu:choix2(0)}); carteFA(c,1,{nuit:false,l:lumGF(T,tB,1e9,.3),contenu:choix2(1)}); carteFA(c,2,{nuit:false,dx:secoue(T,tCinqS),pale:lumGF(T,tCinqS-.1,tCinqS+1.2),contenu:choix2(2)});
    K.pastilles(c,T,1,disques,DIRS); }

  /* ---------- « Oh, la belle bleue ! » et la fin : la fête, tout le ciel bleu ---------- */
  function finale(c,T){ DECORS[0](c); const tb=T>=f?f+.15:tOh;
    if(T>=tb){ const a=.3*(1-entreE(T,tb+2.2,tb+4)); if(a>0){ c.save(); c.globalAlpha=a; const g=c.createRadialGradient(760,290,40,760,290,900); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'rgba(116,192,252,0)'); c.fillStyle=g; c.fillRect(0,0,1920,HZ); c.restore(); } }
    gerbeFA(c,750,290,260,'bleu',T,tb,{x0:760,fin:tb+9}); gerbeFA(c,1520,220,150,'bleu',T,tb+.35,{x0:790,fin:tb+9});
    bastienFA(c,T,{...BA,salut:T>=f?passe(T,f+.1,f+.5):passe(T,tOh+.3,tOh+.8)*(1-passe(T,ap-1.2,ap-.6))}); }

  /* ---------- 05 : ce que tu as appris : les trois paquets, la main qui lève un doigt de plus ---------- */
  const PA={x:606,y:26,w:1284,h:500}, PB={x:606,y:546,w:1284,h:508}, AX=[[716],[1068,1188],[1540,1660,1780]], AY=276, AR=50;
  const FOND5=decorGF(c=>{ cielFA(c); solFA(c); flaqueFA(c,250,1005,210,50,.3); c.fillStyle='#7a4a28'; c.strokeStyle='#3b2412'; c.lineWidth=6; c.beginPath(); c.roundRect(586,8,1324,1064,18); c.fill(); c.stroke();
    for(const p of [PA,PB]){ c.fillStyle='#151c44'; c.beginPath(); c.roundRect(p.x,p.y,p.w,p.h,18); c.fill(); c.strokeStyle='#b08a3c'; c.lineWidth=4; c.stroke(); } },true);
  function appris(c,T){ FOND5(c); const vif=[lumGF(T,tUnA-.1,tCpt-.3),lumGF(T,tAj-.1)];
    [PA,PB].forEach((p,j)=>{ if(vif[j]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=20; c.lineWidth=11*vif[j]; c.beginPath(); c.roundRect(p.x,p.y,p.w,p.h,18); c.stroke(); c.restore(); } });
    sepFA(c,892,120,892,432,1,T); sepFA(c,1364,120,1364,432,1,T);
    const tc=[tCpt,tCh2,tPaq];
    AX.forEach((xs,j)=>{ cadreFA(c,xs[0]-AR-24,AY-AR-24,xs[xs.length-1]+AR+24,AY+AR+24,lumGF(T,tc[j]-.08,tAj-.15,.2));
      xs.forEach((x,i)=>lumFA(c,'bleu','bouquet',x,AY,AR,{l:j>0&&i===xs.length-1?lumGF(T,tUnA,tCpt-.4,.3):0})); });
    const u=passe(T,tAj-.05,tAj+.35); c.save(); c.beginPath(); c.roundRect(PB.x,PB.y,PB.w,PB.h,18); c.clip(); mainFA(c,1248,985,2.7,[1,1,1,u,0],{lueur:lumGF(T,tAj,f-.3)*u,j:3}); c.restore(); }

  /* ---------- le casque antibruit de Ti Margo (3D, sur sa tête, tout le film) ---------- */
  { const b=new THREE.Group(); b.position.set(0,.06,-.2); tete.add(b); const rouge=toon(0xe03131), noir=toon(0x343a40), gris=toon(0x495057);
    piece(b,new THREE.TorusGeometry(.64,.045,10,40,PI).scale(1,.75,1),gris,[0,0,0],CONTOUR_FIN);
    for(const g of [-1,1]){ piece(b,new THREE.CylinderGeometry(.2,.2,.14,28).rotateZ(PI/2),rouge,[g*.64,0,0],CONTOUR_FIN); piece(b,new THREE.CylinderGeometry(.17,.17,.05,24).rotateZ(PI/2),noir,[g*.56,0,0],null); } }

  /* ---------- Ti Margo ---------- */
  const TM={fete:{x:1180,sol:1012,ech:182,ry:-.12},cache:{x:-1500,sol:1012,ech:182,ry:0},appris:{x:250,sol:1005,ech:168,ry:.12}};
  const plein=T=>T>=f||T>=tFinQ&&T<ap?TM.fete:T>=ap?TM.appris:T>=s1?TM.cache:TM.fete;
  function dessiner(T){ const c=K.fond;
    if(T>=f||(T>=tFinQ&&T<ap)) finale(c,T); else if(T>=ap) appris(c,T); else if(T>=r2) rep2(c,T); else if(T>=q2) ques2(c,T); else if(T>=r1) rep1(c,T); else if(T>=q1) ques1(c,T); else if(T>=s1) grandit(c,T); else accroche(c,T); }

  /* ---------- la carte : les mêmes dessins, peints une fois ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin,nuit)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R);
    d.fillStyle=nuit?'#18214f':'#fff6e4'; d.strokeStyle=nuit?'#e8b923':'#8a5530'; d.lineWidth=5; d.beginPath(); d.roundRect(12,8,306,206,20); d.fill(); d.stroke(); dessin(d,165,111,.82);
    css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=[0,1,2].map(i=>puce('faA'+i,choix1(i),true)), C2=[0,1,2].map(i=>puce('faB'+i,choix2(i),false));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,finR:q2,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:tFinQ,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : l'escalier 1, 2, 3 de lumières bleues, la rangée suivante est un « ? » ; rien ne donne la réponse */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip();
    const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#050821'); g.addColorStop(1,'#2d2b62'); c.fillStyle=g; c.fillRect(0,0,1000,560);
    gerbeFA(c,850,130,100,'rose',10,9); gerbeFA(c,880,400,80,'or',10,9.2);
    const ys=[85,205,325,450], x0=200, sp=118, R=50;
    for(let r=0;r<3;r++){ sepFA(c,x0-60,(ys[r]+ys[r+1])/2,x0+3*sp+60,(ys[r]+ys[r+1])/2,1,0); for(let i=0;i<=r;i++) lumFA(c,'bleu','bouquet',x0+i*sp,ys[r],R); }
    placeFA(c,x0,ys[3],56,1,0); }
  miniPaysageGS(outils,s1+.5,`Et après${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:"Le feu d'artifice",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tFinQ,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFinQ]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=f) return false; if(T>=ap){ g.pouce(); return true; } if(T>=tFinQ){ g.fier(); return true; } if(T>=tReg0-.1&&T<s1){ g.montre(); return true; } return false; }}) };
};
