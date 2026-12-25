/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 66 : « Les œufs d'Albane » (micro gs_quantite_voir, « coup d'œil »), 25/12/2026.
   Script validé par Frédéric le 25/12 : manim/SCRIPTS-ti-margo-16-sans-video.md § 01. Voix : manim/voix/margo-gs-voir-paysage.json.
   Tout le film en PLEIN ÉCRAN, à la ferme d'Albane, éleveuse de poules (salopette, chemise à carreaux, bottes vertes, un panier ou un seau).
   01-03 : sur l'établi, une boîte à couvercle ; Albane l'ouvre de la main (le couvercle tourne sur sa charnière du fond) : deux œufs (01, la boîte se
   referme tout de suite, puis se rouvre à « j'ai vu : deux »), trois en triangle (02), quatre en carré (03 : « deux en haut, deux en bas »).
   Q1 : le nid par terre, sous la paille ; Albane soulève la paille environ 2 s (« juste un instant. Regarde bien ! »), puis la repose :
   les œufs restent CACHÉS pendant le compte à rebours ; à la réponse, elle la soulève de nouveau → C 3 (en triangle).
   Q2 : cinq poussins sortent du poulailler, se rangent sur un paillasson carré comme les points d'un dé, puis rentrent vite (à « vite ») :
   le paillasson reste VIDE pendant le compte à rebours ; à la réponse, ils ressortent → A 5 (quatre aux coins, un au milieu).
   Ardoises A, B, C pendues à une poutre, le chiffre à son mot. Ceinture blanche (comme « cinq », « compter »). Compte à rebours 10 s.
   Fin : « C'est fini. À bientôt ! », l'écran s'assombrit. Suffixe des dessins locaux : VO.
   ============================================================ */
FILMS['voir']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':13.98,'01-deux':11.965,'02-trois':6.64,'03-quatre':8.12,'04-question':18.355,'04b-reponse':10.455,'05-question':20.595,'05b-reponse':12.755,'06-appris':11.63,'07-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YC=930, SOL=640;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-deux':1.4,'02-trois':1.2,'03-quatre':1.4,'04-question':10.4,'04b-reponse':1.8,'05-question':10.4,'05b-reponse':2.0,'06-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tAlb0=m0('Albane'), tPoules0=m0('poules'), tRam0=m0('ramasse'), tOeufs0=m0('œufs');
  const m1=m('01-deux'), tOuv1=m1('ouvre'), tRef1=m1('referme'), tVu1=m1('vu'), tDeux1=m1('deux'), tDeux1b=m1('deux',2);
  const m2=m('02-trois'), tOuv2=m2('ouvre'), tTrois2=m2('trois'), tTri2=m2('triangle'), tCoup2=m2('coup'), tTrois2b=m2('trois',2);
  const m3=m('03-quatre'), tQuat3=m3('quatre'), tCar3=m3('carré'), tDeuxH=m3('deux'), tDeuxB=m3('deux',2), tD3a=m3('deux',3), tD3b=m3('deux',4), tQuat3b=m3('quatre',2);
  const mq=m('04-question'), tSoul=mq('soulève'), tJuste=mq('juste'), tBienQ=mq('bien'), cq1=[mq('deux'),mq('quatre'),mq('trois')];
  const mr=m('04b-reponse'), tTroisR=mr('trois'), tTriR=mr('triangle'), tCoupR=mr('coup'), tDeuxR=mr('deux'), tQuatR=mr('quatre');
  const mq2=m('05-question'), tSort=mq2('sortent'), tRang=mq2('rangent'), tDeQ=mq2('dé'), tVite=mq2('vite'), cq2=[mq2('cinq'),mq2('six'),mq2('quatre')];
  const ms=m('05b-reponse'), tDeS=ms('dé'), tQuatS=ms('quatre'), tCoinsS=ms('coins'), tUnS=ms('un'), tMilS=ms('milieu'), tCinqS=ms('cinq'), tQuatS2=ms('quatre',2), tMilS2=ms('milieu',2), tSixS=ms('six');
  const mA=m('06-appris'), tDeuxA=mA('deux'), tTroisA=mA('trois'), tQuatA=mA('quatre'), tCoupA=mA('coup'), tEtA=mA('et'), tCinqA=mA('cinq'), tQuatA2=mA('quatre',2), tCoinsA=mA('coins'), tUnA=mA('un'), tMilA=mA('milieu');
  const finTitre=tAlb0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  /* une lueur d'or, ronde, derrière un dessin (dessinée AVANT les objets : elle ne teinte jamais un voisin) */
  function lueurVO(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.6*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* ---------- un œuf : (x, y) = son centre, h = sa hauteur ; cpt = anneau d'or (il a été vu) ---------- */
  function oeufVO(c,x,y,h,{cpt=0}={}){ const w=h*.76; c.save(); c.translate(x,y);
    const chemin=d=>{ d.moveTo(0,-h/2); d.bezierCurveTo(w*.62,-h/2,w*.56,h/2,0,h/2); d.bezierCurveTo(-w*.56,h/2,-w*.62,-h/2,0,-h/2); d.closePath(); };
    if(cpt>.01){ c.save(); c.globalAlpha*=Math.min(1,cpt); c.scale(1.1,1.08); forme(c,null,'#e8590c',12,chemin); forme(c,null,'#ffd43b',6,chemin); c.restore(); }
    forme(c,'#fbe9d0','#a8794c',4.5,chemin); forme(c,'rgba(255,255,255,.75)',null,0,ell(-w*.17,-h*.2,w*.12,h*.15,-.35)); forme(c,'rgba(168,121,76,.16)',null,0,ell(w*.12,h*.2,w*.22,h*.18,.3)); c.restore(); }

  /* ---------- la boîte à couvercle, posée sur l'établi : B = {x, w, top} (le bas = YC) ; u = 0 fermée → 1 ouverte ----------
     Le couvercle tourne sur sa charnière du fond (le haut de la boîte) : fermé, il couvre tout ; ouvert, il se dresse derrière (hauteur HL). */
  const HL=170;
  const bordLibreVO=(B,u)=>{ const v=douxE(u); return v<.5?mel(YC,B.top,v*2):mel(B.top,B.top-HL,v*2-1); };
  const poigneeVO=(B,u)=>[B.x+B.w/2-4,(B.top+bordLibreVO(B,u))/2];
  function couvercleVO(c,B,u){ const ye=bordLibreVO(B,u), x0=B.x-B.w/2-8, x1=B.x+B.w/2+8, haut=ye<B.top, y0=Math.min(ye,B.top), y1=Math.max(ye,B.top), hh=y1-y0; if(hh<3){ forme(c,'#8b5a2b','#5c3317',4,boite(x0,B.top-4,x1-x0,8,3)); return; }
    forme(c,haut?'#d9a467':'#b77b43','#5c3317',5,boite(x0,y0,x1-x0,hh,10));
    c.strokeStyle='rgba(92,51,23,.35)'; c.lineWidth=3; for(let k=1;k<4;k++){ const y=y0+hh*k/4; c.beginPath(); c.moveTo(x0+10,y); c.lineTo(x1-10,y); c.stroke(); }
    if(!haut&&hh>60) forme(c,'#e9ecef','#5c3317',3,boite(x1-30,(y0+y1)/2-26,18,52,8));   /* la poignée, sur le côté droit */
    for(const g of [-1,1]) forme(c,'#adb5bd','#495057',2.5,boite(B.x+g*B.w*.3-16,B.top-7,32,14,4)); }
  /* oeufs = [[dx, dy], …] autour du milieu du fond ; l = halos ; cpt = anneaux ; tri = le triangle d'or derrière les œufs (0 → 1) */
  function boiteVO(c,B,u,oeufs,{h=150,l=[],cpt=[],tri=0}={}){ const x0=B.x-B.w/2, cy=(B.top+YC-26)/2, v=douxE(u);
    if(bordLibreVO(B,u)<B.top) couvercleVO(c,B,u);
    forme(c,'rgba(60,30,10,.22)',null,0,ell(B.x,YC+4,B.w*.54,12));
    forme(c,'#b98250','#6b4420',5,boite(x0-8,B.top,B.w+16,YC-B.top+6,12)); forme(c,'#f5df9a','#b08a3e',3,boite(x0+12,B.top+14,B.w-24,YC-B.top-40,8));
    c.strokeStyle='rgba(176,138,62,.55)'; c.lineWidth=3; for(let k=0;k<26;k++){ const px=x0+30+(k*97)%(B.w-60), py=B.top+34+(k*53)%(YC-B.top-90), a=(k%5-2)*.5; c.beginPath(); c.moveTo(px-18*Math.cos(a),py-18*Math.sin(a)); c.lineTo(px+18*Math.cos(a),py+18*Math.sin(a)); c.stroke(); }
    if(v>.02){ c.save(); c.globalAlpha*=Math.min(1,v*1.6);
      oeufs.forEach(([dx,dy],i)=>lueurVO(c,B.x+dx,cy+dy,h*.62,h*.66,l[i]||0));
      if(tri>.01&&oeufs.length===3){ c.save(); c.globalAlpha*=Math.min(1,tri); c.lineJoin='round'; c.beginPath(); oeufs.forEach(([dx,dy],i)=>i?c.lineTo(B.x+dx,cy+dy):c.moveTo(B.x+dx,cy+dy)); c.closePath(); c.strokeStyle='#e8590c'; c.lineWidth=16; c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.stroke(); c.restore(); }
      oeufs.forEach(([dx,dy],i)=>oeufVO(c,B.x+dx,cy+dy,h,{cpt:cpt[i]||0})); c.restore(); }
    forme(c,'#a0673a','#6b4420',4,boite(x0-8,YC-26,B.w+16,32,6));
    if(bordLibreVO(B,u)>=B.top) couvercleVO(c,B,u); }
  const centreOeufsVO=B=>(B.top+YC-26)/2;

  /* ---------- une poule rousse, de profil (tournée vers la gauche si dir = 1) : (x, y) = le bas des pattes ; pique = elle picore (0 → 1) ---------- */
  function pouleVO(c,x,y,s,{dir=1,pique=0}={}){ c.save(); c.translate(x,y); c.scale(-dir*s,s); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#e8590c'; c.lineWidth=7; for(const dx of [-12,14]){ c.beginPath(); c.moveTo(dx,-58); c.lineTo(dx,-6); c.stroke(); c.lineWidth=5; c.beginPath(); c.moveTo(dx-14,0); c.lineTo(dx,-6); c.lineTo(dx+12,0); c.stroke(); c.lineWidth=7; }
    forme(c,'#c2551c','#6b2a0a',4,d=>{ d.moveTo(-58,-120); d.quadraticCurveTo(-96,-170,-74,-188); d.quadraticCurveTo(-58,-150,-40,-132); d.closePath(); });   /* la queue */
    forme(c,'#d9682a','#6b2a0a',5,ell(0,-100,70,50));
    forme(c,'#b4501c','#6b2a0a',3.5,ell(-6,-98,38,24,.15));   /* l'aile */
    const a=-pique*.9; c.save(); c.translate(46,-130); c.rotate(-a);
    forme(c,'#d9682a','#6b2a0a',5,d=>{ d.moveTo(-12,24); d.quadraticCurveTo(-6,-12,8,-30); d.lineTo(34,-14); d.quadraticCurveTo(30,14,14,30); d.closePath(); });
    forme(c,'#d9682a','#6b2a0a',4,ell(20,-30,24,22));
    forme(c,'#e03131','#8f1111',3,d=>{ d.moveTo(4,-48); d.quadraticCurveTo(10,-66,18,-52); d.quadraticCurveTo(24,-68,30,-52); d.quadraticCurveTo(40,-60,38,-44); d.closePath(); });   /* la crête */
    forme(c,'#e03131','#8f1111',2.5,ell(40,-12,6,9));
    forme(c,'#fcc419','#c98a00',3,d=>{ d.moveTo(42,-34); d.lineTo(62,-26); d.lineTo(42,-20); d.closePath(); });
    forme(c,'#212529',null,0,ell(28,-34,4.5)); forme(c,'#fff',null,0,ell(29.5,-35.5,1.5)); c.restore(); c.restore(); }

  /* ---------- un poussin jaune, de profil (tourné vers la gauche si dir = 1) : (x, y) = le bas des pattes ; pas = 0 → 1 (il court), -1 debout ---------- */
  function poussinVO(c,x,y,s,{dir=1,pas=-1,alpha=1,cpt=0}={}){ if(alpha<=0) return; c.save(); c.globalAlpha*=alpha; c.translate(x,y); c.scale(-dir*s,s); c.lineJoin='round'; c.lineCap='round';
    for(const [dx,ph] of [[-8,0],[10,PI]]){ const a=pas<0?0:.5*Math.sin(pas*2*PI+ph), lx=dx+Math.sin(a)*24, ly=-2-(1-Math.cos(a))*6; c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(dx,-26); c.lineTo(lx,ly); c.stroke(); c.lineWidth=4.5; c.beginPath(); c.moveTo(lx-10,ly+2); c.lineTo(lx+12,ly+2); c.stroke(); }
    if(cpt>.01){ c.save(); c.globalAlpha*=Math.min(1,cpt); forme(c,null,'#e8590c',12,ell(0,-60,56,48)); forme(c,null,'#ffd43b',6,ell(0,-60,56,48)); c.restore(); }
    forme(c,'#ffd43b','#c98a00',4,ell(-4,-54,40,32));
    forme(c,'#fcc419','#c98a00',3,ell(-10,-52,20,13,.2));
    forme(c,'#ffd43b','#c98a00',4,ell(26,-84,24,23));
    forme(c,'#ffe066',null,0,ell(20,-92,8,5,.4));
    forme(c,'#ff922b','#d9480f',3,d=>{ d.moveTo(46,-90); d.lineTo(64,-83); d.lineTo(46,-76); d.closePath(); });
    forme(c,'#212529',null,0,ell(32,-88,4.4)); forme(c,'#fff',null,0,ell(33.4,-89.4,1.5)); c.restore(); }

  /* ---------- Albane, éleveuse de poules : pieds en (x, y) ; mg, md = ses mains (unités locales, épaules à y -276) ---------- */
  const PEAU='#f0c39a', PEAUB='#9a5b30';
  function albaneVO(c,x,y,s,T,{mg=[-70,-118],md=[70,-118],coucou=0,corps=true,bras=true,coude=null,jambes=true,tient=null}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    if(corps){
      if(jambes){ /* les jambes de la salopette, les bottes vertes */
        for(const g of [-1,1]){ forme(c,'#3b6fb6','#1d3f73',4,boite(g*30-20,-110,40,92,6)); forme(c,'#2f9e44','#1b4d23',4,d=>{ d.moveTo(g*30-22,-48); d.lineTo(g*30+20,-48); d.lineTo(g*30+22,-4); d.lineTo(g*30+g*30,-4); d.quadraticCurveTo(g*30+g*34,4,g*30+g*20,6); d.lineTo(g*30-22,6); d.closePath(); }); } }
      /* la chemise à carreaux rouges, la salopette bleue (bretelles, une poche, deux boutons) */
      forme(c,'#e03131','#8f1111',5,d=>{ d.moveTo(-50,-292); d.lineTo(50,-292); d.lineTo(66,-104); d.lineTo(-66,-104); d.closePath(); });
      c.save(); c.beginPath(); c.moveTo(-50,-292); c.lineTo(50,-292); c.lineTo(66,-104); c.lineTo(-66,-104); c.closePath(); c.clip(); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=6; for(let k=-80;k<=80;k+=28){ c.beginPath(); c.moveTo(k,-300); c.lineTo(k,-100); c.stroke(); } for(let k=-290;k<-100;k+=28){ c.beginPath(); c.moveTo(-80,k); c.lineTo(80,k); c.stroke(); } c.restore();
      forme(c,'#3b6fb6','#1d3f73',4,d=>{ d.moveTo(-40,-236); d.lineTo(40,-236); d.lineTo(64,-104); d.lineTo(-64,-104); d.closePath(); });
      c.strokeStyle='#1d3f73'; c.lineWidth=10; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*34,-236); c.lineTo(g*30,-292); c.stroke(); } c.strokeStyle='#3b6fb6'; c.lineWidth=6; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*34,-238); c.lineTo(g*30,-290); c.stroke(); }
      for(const g of [-1,1]) forme(c,'#ffd43b','#a86f00',2,ell(g*32,-230,6));
      forme(c,'#4c7fc4','#1d3f73',3,boite(-26,-206,52,40,6)); }
    /* les bras : épaule → coude → main ; manches à carreaux rouges cernées */
    const brasVO=(g,[hx,hy])=>{ const sx=g*44, sy=-276, L1=82, L2=78, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      const Es=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]);
      const E=typeof coude==='function'?coude(Es,g,[sx,sy],[hx,hy]):Es.sort((p,q)=>q[1]-p[1])[0];
      c.lineCap='round'; for(const [k,w] of [['#8f1111',32],['#e03131',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      c.lineCap='butt'; if(tient&&tient[g]) tient[g](c,hx,hy); forme(c,PEAU,PEAUB,3.5,ell(hx,hy,15,14)); forme(c,'rgba(255,255,255,.25)',null,0,ell(hx-4,hy-3,7,5)); };
    if(bras&&bras!=='d') brasVO(-1,mg); if(bras&&bras!=='g'){ const v=coucou>0?14*Math.sin(T*9)*coucou:0, W=[110,-330], k1=Math.min(1,coucou*2), k2=Math.max(0,coucou*2-1);   /* la main monte par l'extérieur, loin de la joue, puis salue au-dessus de l'épaule */
      brasVO(1,coucou>0?(coucou<.5?[mel(md[0],W[0],k1),mel(md[1],W[1],k1)]:[mel(W[0],108+v,k2),mel(W[1],-430,k2)]):md); }
    if(corps){ /* la tête : cheveux châtain roux, frange, une queue de cheval ; grand sourire */
      c.save(); c.translate(0,h);
      forme(c,'#a0522d','#5c2d12',3,d=>{ d.moveTo(30,-360); d.quadraticCurveTo(84,-350,78,-290); d.quadraticCurveTo(70,-266,58,-262); d.quadraticCurveTo(66,-300,26,-330); d.closePath(); });   /* la queue de cheval, derrière */
      forme(c,PEAU,PEAUB,3,boite(-12,-306,24,22,4)); for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*44,-334,8,11));
      forme(c,PEAU,PEAUB,3,ell(0,-336,42,44));
      forme(c,'#a0522d',null,0,d=>{ d.moveTo(-44,-326); d.quadraticCurveTo(-50,-388,0,-388); d.quadraticCurveTo(50,-388,44,-326); d.quadraticCurveTo(40,-350,26,-356); d.quadraticCurveTo(0,-344,-22,-358); d.quadraticCurveTo(-38,-352,-44,-326); d.closePath(); });
      forme(c,'#fcc419','#c98a00',2.5,boite(-8,-388,16,14,5));   /* une barrette jaune */
      for(const g of [-1,1]){ forme(c,'#fff','#3d2414',2,ell(g*15,-334,8.5,9.5)); forme(c,'#3b2414',null,0,ell(g*15+1,-333,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-335.5,1.8)); c.strokeStyle='#3d2414'; c.lineWidth=2.5; c.beginPath(); c.moveTo(g*8,-344); c.lineTo(g*24,-346); c.stroke(); }
      c.strokeStyle='#7a3a18'; c.lineWidth=4; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*6,-352); c.quadraticCurveTo(g*15,-358,g*25,-352); c.stroke(); }
      forme(c,'#d9925f',null,0,ell(0,-320,5,4));
      forme(c,'#fff','#7a2e1e',3,d=>{ d.moveTo(-19,-306); d.quadraticCurveTo(0,-282,19,-306); d.quadraticCurveTo(0,-301,-19,-306); d.closePath(); });
      for(const g of [-1,1]) forme(c,'rgba(255,120,120,.4)',null,0,ell(g*27,-316,7,4)); c.fillStyle='rgba(160,82,45,.5)'; for(const [u,v] of [[-24,-322],[-30,-326],[24,-322],[30,-326]]){ c.beginPath(); c.arc(u,v,1.6,0,7); c.fill(); }
      c.restore(); }
    c.restore(); }
  /* le coude : un bras devant le visage coûte 1000 ; sinon le coude le plus bas */
  const coudeVO=(X,Y,s)=>(Es,g,S,H)=>{ const P=([u,v])=>[X+u*s,Y+v*s], V=P([0,-336]), rV=46*s+40;
    const note=E=>{ let n=g*E[0]<20?300:0; for(const [A,B] of [[S,E],[E,H]]) for(let k=0;k<=10;k++){ const [x,y]=P([mel(A[0],B[0],k/10),mel(A[1],B[1],k/10)]); if(Math.hypot(x-V[0],y-V[1])<rV) n+=1000; } return n-E[1]*.01; };
    return Es.slice().sort((p,q)=>note(p)-note(q))[0]; };
  /* un panier d'osier tenu par l'anse (la main au milieu de l'anse) ; plein = des œufs dedans */
  const panierVO=(l=0)=>(c,hx,hy)=>{ c.save(); c.translate(hx,hy); c.lineCap='round';
    c.strokeStyle='#8b5a2b'; c.lineWidth=7; c.beginPath(); c.moveTo(-46,62); c.quadraticCurveTo(-44,-4,0,-4); c.quadraticCurveTo(44,-4,46,62); c.stroke();
    if(l>.01) lueurVO(c,0,74,86,60,l);
    for(const [u,v] of [[-26,58],[0,52],[26,58],[-13,48],[13,48]]) oeufVO(c,u,v,30);
    forme(c,'#c68642','#7a4a24',3.5,d=>{ d.moveTo(-56,60); d.lineTo(56,60); d.lineTo(44,110); d.lineTo(-44,110); d.closePath(); });
    c.strokeStyle='rgba(122,74,36,.6)'; c.lineWidth=3; for(const v of [76,92]){ c.beginPath(); c.moveTo(-52,v); c.lineTo(52,v); c.stroke(); } c.restore(); };
  /* un seau de grain tenu par l'anse */
  const seauVO=(c,hx,hy)=>{ c.save(); c.translate(hx,hy); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,40); c.quadraticCurveTo(-30,-2,0,-2); c.quadraticCurveTo(30,-2,34,40); c.stroke();
    forme(c,'#fcc419','#a86f00',2,ell(0,40,32,8)); forme(c,'#74c0fc','#1864ab',3.5,d=>{ d.moveTo(-36,40); d.lineTo(36,40); d.lineTo(28,100); d.lineTo(-28,100); d.closePath(); }); c.restore(); };

  /* ---------- les décors ---------- */
  function ciel(c,hSol){ let g=c.createLinearGradient(0,0,0,hSol); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,hSol+10);
    c.fillStyle='rgba(255,255,255,.92)'; for(const [x,y,k] of [[360,190,.8],[1560,160,.9],[980,110,.55]]){ for(const [dx,dy,r] of [[-60,8,36],[-16,-12,50],[38,0,42],[80,12,28]]){ c.beginPath(); c.arc(x+dx*k,y+dy*k,r*k,0,7); c.fill(); } }
    for(const [x,r,k] of [[200,420,'#8ce99a'],[900,520,'#69db7c'],[1700,460,'#8ce99a']]) forme(c,k,'#2b8a3e',3,ell(x,hSol+30,r,150)); }
  function herbe(c,y0){ const g=c.createLinearGradient(0,y0,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,y0,1920,1080-y0);
    c.strokeStyle='rgba(43,138,62,.45)'; c.lineWidth=4; for(let i=0;i<90;i++){ const x=(i*233)%1920, y=y0+30+(i*397)%(1060-y0); c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-16); c.moveTo(x+6,y); c.lineTo(x+10,y-14); c.stroke(); } }
  /* le poulailler rouge : (x, yBas) = le milieu du bas, s = taille ; la porte en bas à gauche, une petite rampe */
  function poulaillerVO(c,x,yb,s){ c.save(); c.translate(x,yb); c.scale(s,s); c.lineJoin='round';
    for(const g of [-1,1]) forme(c,'#8b5a2b','#5c3317',4,boite(g*120-10,-60,20,60,3));
    forme(c,'#e03131','#8f1111',5,boite(-150,-300,300,244,6));
    c.strokeStyle='rgba(143,17,17,.4)'; c.lineWidth=3; for(let y=-270;y<-60;y+=30){ c.beginPath(); c.moveTo(-146,y); c.lineTo(146,y); c.stroke(); }
    forme(c,'#6b4420','#3d2410',5,d=>{ d.moveTo(-180,-296); d.lineTo(0,-410); d.lineTo(180,-296); d.closePath(); });
    forme(c,'#fff4e6','#8f1111',4,boite(30,-250,80,70,6)); c.strokeStyle='#8f1111'; c.lineWidth=4; c.beginPath(); c.moveTo(70,-250); c.lineTo(70,-180); c.moveTo(30,-215); c.lineTo(110,-215); c.stroke();
    forme(c,'#3d2410','#2a170a',4,boite(-120,-190,110,134,[40,40,0,0]));   /* la porte, ouverte (sombre) */
    forme(c,'#c68642','#7a4a24',4,d=>{ d.moveTo(-118,-56); d.lineTo(-12,-56); d.lineTo(10,0); d.lineTo(-140,0); d.closePath(); });
    c.strokeStyle='rgba(122,74,36,.7)'; c.lineWidth=3; for(let k=1;k<4;k++){ const u=k/4; c.beginPath(); c.moveTo(mel(-118,-140,u),-56*(1-u)); c.lineTo(mel(-12,10,u),-56*(1-u)); c.stroke(); } c.restore(); }
  const PO={x:1100,y:1000,s:.95}, PORTE={x:1036,y:994};   /* le poulailler de la question 2 ; PORTE = où entrent et sortent les poussins */
  const FOND_T=decorGF(c=>{ ciel(c,SOL); herbe(c,SOL); poulaillerVO(c,1720,780,.95);
    for(let x=1290;x<1920;x+=120){ forme(c,'#d9a467','#7a4a24',3,boite(x-8,660,16,120,3)); } forme(c,'#d9a467','#7a4a24',3,boite(1280,690,640,14,3)); forme(c,'#d9a467','#7a4a24',3,boite(1280,738,640,14,3)); },true);
  const ETABLI=decorGF(c=>{ forme(c,'#c8924f','#6b4420',5,boite(-10,YC,1940,30,6)); const g=c.createLinearGradient(0,YC+30,0,1080); g.addColorStop(0,'#a0673a'); g.addColorStop(1,'#7a4a24'); c.fillStyle=g; c.fillRect(0,YC+30,1920,1080-YC-30);
    c.fillStyle='#5c3317'; c.fillRect(0,YC+30,1920,8); c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=4; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,YC+38); c.lineTo(x,1080); c.stroke(); } },true);
  const FOND_A=decorGF(c=>{ ciel(c,SOL); herbe(c,SOL); poulaillerVO(c,1060,700,.8); },true);
  /* les questions : la poutre des ardoises en haut ; Q1 le nid à gauche ; Q2 le poulailler à droite (avant la carte, x < 1280) */
  function poutre(c){ forme(c,'#8b5a2b','#5c3317',5,boite(-20,22,1340,30,8)); forme(c,'#8b5a2b','#5c3317',5,boite(-6,0,34,1080,6)); }
  const FOND_Q1=decorGF(c=>{ ciel(c,SOL); herbe(c,SOL); poulaillerVO(c,1150,690,.62); poutre(c); },true);
  const FOND_Q2=decorGF(c=>{ ciel(c,SOL); herbe(c,SOL); poulaillerVO(c,PO.x,PO.y,PO.s); poutre(c); },true);

  /* ---------- les ardoises, pendues à la poutre ; n = le chiffre (affiché à son mot), z = elle arrive ---------- */
  const ARD={w:250,h:170};
  function ardoiseVO(c,x,y,n,{z=1,l=0,pale=0,haut=46}={}){ if(z<=0) return; const {w,h}=ARD;
    c.save(); c.strokeStyle='#5c3317'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*w*.32,haut); c.lineTo(x+g*w*.32,y-h/2+8); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=28; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-w/2-4,-h/2-4,w+8,h+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-w/2,-h/2,w,h,14)); forme(c,'#2f3e46','#1d262b',3,boite(-w/2+16,-h/2+16,w-32,h-32,8));
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*w*.32,-h/2+8,5));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 118px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,6); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-w/2-3,-h/2-3,w+6,h+6,15); c.fill(); }
    c.restore(); }
  const ardoiseSvgVO=n=>`<svg width="330" height="222" viewBox="0 0 330 222" style="display:block"><rect x="40" y="16" width="250" height="190" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="56" y="32" width="218" height="158" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="117" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="122" fill="#fff">${n}</text></svg>`;
  const XS=[200,520,840], YS=175, ANCRES=XS.map(x=>({type:'rectangle',x,y:YS,t:ARD.w,r:ARD.w/ARD.h})), O={dirs:[PI/2,PI/2,PI/2]};
  function ardoises(c,T,qi,nb,cq,enR){ const [,,L,tOk,bonne]=K.Qs[qi];
    XS.forEach((x,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseVO(c,x,YS,T>=cq[k]?nb[k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale}); });
    K.pastilles(c,T,qi,ANCRES,O); }

  /* ---------- 00 et la fin : Ti Margo à gauche ; Albane debout dans l'herbe, son panier d'œufs ; deux poules picorent ---------- */
  const AA={x:1500,y:1040,s:1.75};
  function accroche(c,T,fin=false){ FOND_A(c);
    const lp=fin?0:Math.max(lumGF(T,tRam0-.1,tOeufs0+1.1)), coucou=fin?0:lumGF(T,tAlb0-.15,tAlb0+1.5,.4,.4);
    for(const [x,y,s,dir,ph] of [[760,1010,1.05,1,0],[1080,1050,1.15,-1,1.7]]){ const p=(T*.45+ph)%1, pique=p<.22?Math.sin(p/.22*PI):0; pouleVO(c,x,y,s,{dir,pique}); }
    albaneVO(c,AA.x,AA.y,AA.s,T,{mg:[-78,-150],md:[78,-150],coucou,coude:coudeVO(AA.x,AA.y,AA.s),tient:{'-1':panierVO(lp)}}); }

  /* ---------- 01 → 03 : la boîte sur l'établi ; Albane l'ouvre par la poignée du couvercle ---------- */
  const AB={x:1330,y:1100,s:1.9}, BX={x:790,w:640,top:560}, H1=165;
  const O2=[[-140,0],[140,0]], O3=[[0,-72],[-132,84],[132,84]], O4=[[-126,-70],[126,-70],[-126,84],[126,84]];   /* œufs du haut à ≥ 8 px sous le rebord, anneau compris */
  const locB=([px,py])=>[(px-AB.x)/AB.s,(py-AB.y)/AB.s];
  function ouvertureBoite(T,sc){ if(sc===1){ if(T<tRef1+1) return passe(T,tOuv1-.05,tOuv1+.4)*(1-passe(T,tRef1-.05,tRef1+.4)); return passe(T,tVu1-.35,tVu1+.1); }
    if(sc===2) return passe(T,tOuv2-.1,tOuv2+.35); return passe(T,s3-.2,s3+.25); }
  function scene123(c,T,sc){ FOND_T(c); ETABLI(c);
    const u=ouvertureBoite(T,sc), co=coudeVO(AB.x,AB.y,AB.s), [px,py]=poigneeVO(BX,u), REPOS=[-74,-130];
    /* la main gauche tient la poignée tant que le couvercle bouge, puis revient en douceur se poser au bord de l'établi */
    const lache=sc===1?tVu1+.5:sc===2?tOuv2+.8:s3+.7, w=sc===1&&T>tRef1+.5&&T<tVu1-.35?1:1-passe(T,lache,lache+.45);
    albaneVO(c,AB.x,AB.y,AB.s,T,{bras:'d',coude:co,md:[74,-130]}); ETABLI(c);   /* Albane DERRIÈRE l'établi : ses jambes descendent sous le plateau, qui les cache (elle ne flotte plus) */
    let oe=O2, l=[], cpt=[], tri=0, cy=centreOeufsVO(BX);
    if(sc===1){ const lu=Math.max(lumGF(T,tDeux1-.1,tDeux1+1.1),lumGF(T,tDeux1b-.1,tDeux1b+1.3)); l=[lu,lu]; cpt=[passe(T,tDeux1-.08,tDeux1+.12),passe(T,tDeux1-.08,tDeux1+.12)]; }
    if(sc===2){ oe=O3; const lu=Math.max(lumGF(T,tTrois2-.1,tTrois2+1.1),lumGF(T,tCoup2-.1,tTrois2b+1.2)); l=[lu,lu,lu]; cpt=Array(3).fill(passe(T,tTrois2-.08,tTrois2+.12)); tri=passe(T,tTri2-.1,tTri2+.3); }
    if(sc===3){ oe=O4; const lh=Math.max(lumGF(T,tDeuxH-.1,tDeuxH+1.1),lumGF(T,tD3a-.1,tD3a+.9)), lb=Math.max(lumGF(T,tDeuxB-.1,tDeuxB+1.1),lumGF(T,tD3b-.1,tD3b+.9)), lt=Math.max(lumGF(T,tQuat3-.1,tCar3+1),lumGF(T,tQuat3b-.1,tQuat3b+1.3));
      l=[0,1,2,3].map(i=>Math.max(lt,i<2?lh:lb)); cpt=Array(4).fill(passe(T,tQuat3-.08,tQuat3+.12)); }
    boiteVO(c,BX,u,oe,{h:sc===3?130:sc===2?132:H1,l,cpt,tri});
    const M=locB([px,py]); albaneVO(c,AB.x,AB.y,AB.s,T,{corps:false,bras:'g',coude:co,mg:[mel(REPOS[0],M[0],w),mel(REPOS[1],M[1],w)]});
    /* les chiffres : au-dessus du couvercle ouvert ; en 03, « deux » à gauche de chaque rangée */
    const yb=BX.top-HL-86;
    if(sc===1&&T>=tDeux1) bulleNbGS(c,BX.x,yb,2,{r:56,z:zoom(T,tDeux1,.3),lueur:lumGF(T,tDeux1b-.1,tDeux1b+1.3)});
    if(sc===2&&T>=tTrois2) bulleNbGS(c,BX.x,yb,3,{r:56,z:zoom(T,tTrois2,.3),lueur:lumGF(T,tTrois2b-.1,tTrois2b+1.2)});
    if(sc===3){ if(T>=tQuat3) bulleNbGS(c,BX.x,yb,4,{r:56,z:zoom(T,tQuat3,.3),lueur:lumGF(T,tQuat3b-.1,tQuat3b+1.3)});
      if(T>=tDeuxH) bulleNbGS(c,BX.x-BX.w/2-78,cy-70,2,{r:44,z:zoom(T,tDeuxH,.3),lueur:lumGF(T,tD3a-.1,tD3a+.9)});
      if(T>=tDeuxB) bulleNbGS(c,BX.x-BX.w/2-78,cy+84,2,{r:44,z:zoom(T,tDeuxB,.3),lueur:lumGF(T,tD3b-.1,tD3b+.9)}); } }

  /* ---------- Q1 : le nid par terre, sous la paille ; Albane (à droite du nid) soulève la paille ---------- */
  const AN={x:1030,y:1062,s:1.7}, NID={x:600,y:880}, ON=[[0,-84],[-118,40],[118,40]], HN=132, LEVE=.78;   /* 25/12 relecture 66 n°7 : la paille BASCULE comme un couvercle, son bord gauche reste posé au sol ; Albane soulève le bord droit (LEVE = angle en radians) */
  const PIV=[-300,40], tourneN=([x,y],a)=>{ const X=x-PIV[0], Y=y-PIV[1]; return [NID.x+PIV[0]+X*Math.cos(a)+Y*Math.sin(a), NID.y+PIV[1]-X*Math.sin(a)+Y*Math.cos(a)]; };
  const locN=([px,py])=>[(px-AN.x)/AN.s,(py-AN.y)/AN.s];
  /* la paille se lève à « juste un instant », reste levée environ 2,5 s, retombe à « Regarde bien » ; la main l'attrape dès « soulève » */
  function leveePaille(T,enR){ if(enR) return passe(T,tTroisR-.55,tTroisR-.05); return passe(T,tJuste-.45,tJuste-.05)*(1-passe(T,tBienQ-.05,tBienQ+.3)); }
  function mainPaille(T,enR){ if(enR) return passe(T,tTroisR-1.1,tTroisR-.6); return passe(T,tSoul,tSoul+.6)*(1-passe(T,tBienQ+.4,tBienQ+.9)); }
  /* la botte de paille qui couvre le nid ; dy = de combien elle est levée */
  function pailleVO(c,a){ c.save(); c.translate(NID.x+PIV[0],NID.y+PIV[1]); c.rotate(-a); c.translate(-PIV[0],-PIV[1]);
    const ch=d=>{ d.moveTo(-300,40); d.quadraticCurveTo(-310,-150,-150,-190); d.quadraticCurveTo(0,-230,150,-190); d.quadraticCurveTo(310,-150,300,40); d.quadraticCurveTo(0,70,-300,40); d.closePath(); };
    forme(c,'#f2cc5c','#a8801e',5,ch); c.save(); c.beginPath(); ch(c); c.clip(); c.lineCap='round';
    for(let k=0;k<60;k++){ const x=-290+(k*61)%580, y=-200+(k*37)%250, a=-.6+(k%7)*.2; c.strokeStyle=k%3?'rgba(168,128,30,.7)':'rgba(255,240,170,.9)'; c.lineWidth=k%3?3:4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+46*Math.cos(a),y+46*Math.sin(a)); c.stroke(); } c.restore();
    c.strokeStyle='#a8801e'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<14;k++){ const x=-280+k*43; c.beginPath(); c.moveTo(x,48); c.lineTo(x+(k%2?10:-8),66); c.stroke(); } c.restore(); }
  /* le nid : une couronne de paille posée dans l'herbe */
  function nidVO(c){ forme(c,'rgba(40,90,30,.25)',null,0,ell(NID.x,NID.y+70,330,40)); forme(c,'#c99a3c','#8a6414',5,ell(NID.x,NID.y,320,140)); forme(c,'#e7c46a','#a8801e',3,ell(NID.x,NID.y-6,270,108));
    c.strokeStyle='rgba(138,100,20,.6)'; c.lineWidth=3; for(let k=0;k<40;k++){ const a=k*2*PI/40, x=NID.x+Math.cos(a)*292, y=NID.y+Math.sin(a)*124; c.beginPath(); c.moveTo(x,y); c.lineTo(x+18*Math.cos(a+1.2),y+12*Math.sin(a+1.2)); c.stroke(); } }
  function question1(c,T,enR){ FOND_Q1(c);
    const v=leveePaille(T,enR), ang=v*LEVE, co=coudeVO(AN.x,AN.y,AN.s);
    albaneVO(c,AN.x,AN.y,AN.s,T,{bras:'d',coude:co,md:[62,-150]});
    nidVO(c);
    if(v>.01||enR){ const lu=enR?Math.max(lumGF(T,tTroisR-.1,tTriR+1.2),lumGF(T,tCoupR-.1,tCoupR+1.2)):0, tri=enR?passe(T,tTriR-.1,tTriR+.3):0;
      ON.forEach(([dx,dy2])=>lueurVO(c,NID.x+dx,NID.y+dy2,HN*.62,HN*.66,lu));
      if(tri>.01){ c.save(); c.globalAlpha*=tri; c.lineJoin='round'; c.beginPath(); ON.forEach(([dx,dy2],i)=>i?c.lineTo(NID.x+dx,NID.y+dy2):c.moveTo(NID.x+dx,NID.y+dy2)); c.closePath(); c.strokeStyle='#e8590c'; c.lineWidth=16; c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.stroke(); c.restore(); }
      ON.forEach(([dx,dy2])=>oeufVO(c,NID.x+dx,NID.y+dy2,HN,{cpt:enR?passe(T,tTroisR-.08,tTroisR+.12):0})); }
    pailleVO(c,ang);
    /* sa main gauche tient la paille (côté droit de la botte, à mi-hauteur), le bras vient de l'épaule, loin du visage */
    const w=mainPaille(T,enR), M=locN(tourneN([mel(290,295,v),mel(-60,20,v)],ang));   /* la main tient le bord droit de la paille, qui bascule */ albaneVO(c,AN.x,AN.y,AN.s,T,{corps:false,bras:'g',coude:co,mg:[mel(-62,M[0],w),mel(-150,M[1],w)]});
    if(enR&&T>=tTroisR) bulleNbGS(c,130,560,3,{r:52,z:zoom(T,tTroisR,.3),lueur:lumGF(T,tCoupR-.1,tCoupR+1.2)});
    ardoises(c,T,0,[2,4,3],cq1,enR); }

  /* ---------- Q2 : le paillasson carré ; les poussins sortent du poulailler, se rangent comme sur un dé, puis rentrent ---------- */
  const AQ={x:192,y:1062,s:1.62}, MAT={x:640,y:790,c:520}, PLACES=[[-138,-140],[138,-140],[0,2],[-138,146],[138,146]]   /* 25/12 relecture 66 n°7 : rentrés de 17 px, anneaux et becs dans le panneau */, SP=1.45;
  const ORDRE=[3,0,2,1,4];   /* 25/12 relecture 66 n°8 : en haut à droite AVANT en bas à droite, sinon il lui passe dessus */   /* qui sort en premier : le plus LOIN de la porte d abord (personne ne passe sur un poussin déjà assis) */
  function matVO(c,l=0){ const {x,y,c:w}=MAT; forme(c,'rgba(40,90,30,.25)',null,0,ell(x,y+w/2+10,w*.56,22)); forme(c,'#e9c46a','#a8801e',6,boite(x-w/2,y-w/2,w,w,40)); forme(c,'#f4d98a','#c9a23e',3,boite(x-w/2+22,y-w/2+22,w-44,w-44,26));
    c.strokeStyle='rgba(168,128,30,.35)'; c.lineWidth=3; for(let k=-w/2+40;k<w/2-30;k+=26){ c.beginPath(); c.moveTo(x-w/2+30,y+k); c.lineTo(x+w/2-30,y+k); c.stroke(); } void l; }
  /* la place d'un poussin à l'instant T : sortie (t0 → t1), retour (t2 → t3) ; null = dans le poulailler */
  /* 25/12 relecture 66 n°7 : le poussin longe d'abord le sol, au pied du poulailler (jamais devant son mur), puis monte vers sa place ; u = 0 à la porte, 1 à la place */
  /* 25/12 relecture 66 n°8 : il sort PETIT (0,68) par la porte, sur le seuil ; descend la rampe vers l'avant ; longe le sol plus bas que le mur ; grandit en allant vers sa place.
     Renvoie [x, y, k] (k = échelle) */
  const SEUILQ2=[1038,950], AVANTQ2=[1038,1062], PIEDQ2=[870,1062], KP=.68;
  function trajetQ2(u,X,Y){ if(u<.22){ const w=douxE(u/.22); return [SEUILQ2[0],mel(SEUILQ2[1],AVANTQ2[1],w),KP]; }
    if(u<.5){ const w=douxE((u-.22)/.28); return [mel(AVANTQ2[0],PIEDQ2[0],w),AVANTQ2[1],KP]; }
    const w=douxE((u-.5)/.5); return [mel(PIEDQ2[0],X,w),mel(PIEDQ2[1],Y,w),mel(KP,1,w)]; }
  /* ce que cache le poulailler : son mur (hors de l'ouverture de la porte) */
  function clipPouleQ2(c){ c.beginPath(); c.rect(0,0,957,1080); c.rect(1243,0,677,1080); c.rect(0,947,1920,133); c.rect(986,800,104,160); c.clip(); }
  function poussinQ2(T,i,enR){ const r=ORDRE.indexOf(i), [dx,dy]=PLACES[i], X=MAT.x+dx+4, Y=MAT.y+dy+78;   /* 25/12 relecture 66 n°9 : colonnes resserrées et décalées à droite : becs de gauche et anneaux de droite DANS le panneau */
    const t0=enR?tDeS-2.3+r*.45:tSort-.15+r*.55, t1=t0+.9, t2=enR?1e9:tVite-.25+(4-r)*.45, t3=t2+.8;
    if(T<t0||T>t3) return null;
    if(T<t1){ const u=entreE(T,t0,t1), [x,y,k]=trajetQ2(u,X,Y); return {x,y:y-Math.abs(Math.sin(u*PI*4))*10*k,k,dir:1,pas:(T-t0)*3,alpha:Math.min(1,entreE(T,t0,t0+.3))}; }
    if(T<t2) return {x:X,y:Y,dir:1,pas:-1,alpha:1};
    const u=entreE(T,t2,t3), [x,y,k]=trajetQ2(1-u,X,Y); return {x,y:y-Math.abs(Math.sin(u*PI*4))*10*k,k,dir:-1,pas:(T-t2)*3,alpha:1-entreE(T,t3-.35,t3)}; }
  function question2(c,T,enR){ FOND_Q2(c); matVO(c);
    albaneVO(c,AQ.x,AQ.y,AQ.s,T,{mg:[-60,-124],md:[66,-132],coude:coudeVO(AQ.x,AQ.y,AQ.s),tient:{'1':seauVO}});
    const lc=enR?Math.max(lumGF(T,tQuatS-.1,tCoinsS+1),lumGF(T,tCinqS-.1,tCinqS+1.2),lumGF(T,tQuatS2-.1,tMilS2+.8)):0, lm=enR?Math.max(lumGF(T,tUnS-.1,tMilS+1),lumGF(T,tCinqS-.1,tCinqS+1.2)):0;
    const P=[0,1,2,3,4].map(i=>poussinQ2(T,i,enR));
    /* pendant « quatre, c'est sans celui du milieu », celui du milieu pâlit */
    const sans=enR?passe(T,tQuatS2-.1,tQuatS2+.3)*(1-passe(T,tSixS-.3,tSixS)):0;
    c.save(); clipPouleQ2(c);
    P.forEach((p,i)=>{ if(p) lueurVO(c,p.x,p.y-58*SP*(p.k||1),96*(p.k||1),88*(p.k||1),i===2?lm:lc); });
    P.map((p,i)=>[p,i]).filter(([p])=>p).sort((a,b)=>a[0].y-b[0].y).forEach(([p,i])=>poussinVO(c,p.x,p.y,SP*(p.k||1),{dir:p.dir,pas:p.pas,alpha:p.alpha*(i===2?1-.65*sans:1),cpt:enR?passe(T,(i===2?tUnS:tQuatS)-.08,(i===2?tUnS:tQuatS)+.12):0}));
    c.restore();
    if(enR&&T>=tQuatS){ const n=T>=tCinqS?5:4; bulleNbGS(c,MAT.x,MAT.y-MAT.c/2-80,n,{r:54,z:zoom(T,n===5?tCinqS:tQuatS,.3),lueur:lumGF(T,tCinqS-.1,tCinqS+1.2)}); }
    ardoises(c,T,1,[5,6,4],cq2,enR); }

  /* ---------- 06 : trois boîtes ouvertes (2, 3, 4) sur l'établi, puis un grand dé (5) ; Ti Margo, pouce levé, à droite ---------- */
  const BA=[{x:250,w:330,top:640},{x:650,w:330,top:640},{x:1050,w:330,top:640}], HA=104, OA=[[[-70,0],[70,0]],[[0,-56],[-74,52],[74,52]],[[-70,-62],[70,-62],[-70,60],[70,60]]];
  const DE={x:650,y:YC,c:380}, PTS=[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]];
  function deVO(c,l,lm,cpt){ const {x,y,c:w}=DE, X0=x-w/2, Y0=y-w; c.save(); c.lineJoin='round'; forme(c,'rgba(60,30,10,.22)',null,0,ell(x+20,y+4,w*.62,12));
    forme(c,'#e9ecef','#495057',5,d=>{ d.moveTo(X0+8,Y0); d.lineTo(X0+48,Y0-40); d.lineTo(X0+w+40,Y0-40); d.lineTo(X0+w,Y0); d.closePath(); });   /* les faces du dessus et du côté se rejoignent à l'angle : plus de trou ni de pointe */
    forme(c,'#ced4da','#495057',5,d=>{ d.moveTo(X0+w,Y0); d.lineTo(X0+w+40,Y0-40); d.lineTo(X0+w+40,y-44); d.lineTo(X0+w,y-4); d.closePath(); });
    forme(c,'#ced4da',null,0,boite(X0+w-38,Y0-2,40,40,0)); forme(c,'#ced4da',null,0,boite(X0+w-38,y-40,40,36,0));   /* les coins arrondis de la face avant, côté droit, laissent voir la face de côté, pas l'herbe */
    forme(c,'#ffffff','#495057',5,boite(X0,Y0,w,w,34));
    PTS.forEach(([u,v],i)=>{ const px=x+u*w*.3, py=Y0+w/2+v*w*.3; lueurVO(c,px,py,62,62,i===2?lm:l); });
    PTS.forEach(([u,v],i)=>{ const px=x+u*w*.3, py=Y0+w/2+v*w*.3; if(cpt>.01){ c.save(); c.globalAlpha*=cpt; forme(c,null,'#e8590c',10,ell(px,py,44)); forme(c,null,'#ffd43b',5,ell(px,py,44)); c.restore(); } forme(c,'#212529',null,0,ell(px,py,34)); forme(c,'rgba(255,255,255,.35)',null,0,ell(px-10,py-10,9,6,-.5)); }); c.restore(); }
  const TM5={x:1610,sol:1040,ech:165,ry:-.08};
  function appris(c,T){ FOND_T(c); ETABLI(c);
    const out=passe(T,tEtA-.2,tEtA+.3), inn=passe(T,tEtA,tEtA+.45), tA=[tDeuxA,tTroisA,tQuatA];
    if(out<1){ c.save(); c.globalAlpha=1-out; BA.forEach((B,k)=>{ const lu=Math.max(lumGF(T,tA[k]-.1,tA[k]+1),lumGF(T,tCoupA-.1,tCoupA+1.1)); boiteVO(c,B,1,OA[k],{h:k===2?96:HA,l:Array(4).fill(lu)});
      if(T>=tA[k]) bulleNbGS(c,B.x,B.top-HL-92,k+2,{r:50,z:zoom(T,tA[k],.3)}); }); c.restore(); }
    if(inn>0){ c.save(); c.globalAlpha=inn; const l=lumGF(T,tQuatA2-.1,tCoinsA+1), lm=lumGF(T,tUnA-.1,tMilA+1.1); deVO(c,Math.max(l,lumGF(T,tCinqA-.1,tCinqA+1)),Math.max(lm,lumGF(T,tCinqA-.1,tCinqA+1)),0); c.restore();
      if(T>=tCinqA) bulleNbGS(c,DE.x-DE.c/2-110,DE.y-DE.c/2-20,5,{r:56,z:zoom(T,tCinqA,.3)}); } }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:260,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) accroche(c,T,true); else if(T>=ap) appris(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false);
    else if(T>=s3) scene123(c,T,3); else if(T>=s2) scene123(c,T,2); else if(T>=s1) scene123(c,T,1); else accroche(c,T); }
  const qs=[[q1,r1,K.fin('04b-reponse')+.8],[q2,r2,K.fin('05b-reponse')+.8]];
  function jouer(P,T,cam){ const g=gestes(P,T), pl=plein(T), i=qs.findIndex(([a,,b])=>T>=a&&T<b), Q=qs[i]; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T>=ap) g.fier(); else if(T<acc+1.4) g.salut(T-acc,1.4);
    else if(Q) T<Q[1]?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=0; scene.taille=.9; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; } }

  /* ---------- la carte : les mêmes ardoises ---------- */
  const questions=[question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:qs[0][2],choix:[2,4,3].map((n,i)=>[ardoiseSvgVO(n),cq1[i]])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:0,finR:qs[1][2],choix:[5,6,4].map((n,i)=>[ardoiseSvgVO(n),cq2[i]])})];
  /* la miniature : une poule, la boîte fermée sur l'établi, et un « ? » (aucune réponse) */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-204,-440); c.scale(1.02,1.02); FOND_T(c); ETABLI(c);
    boiteVO(c,BX,0,O3); pouleVO(c,300,YC,1.1,{dir:-1}); c.restore(); demandeCT(c,150,80,56,1); }
  miniPaysageGS(outils,s1+.5,`D'un coup d'œil${NBSP}!<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:"Les œufs d'Albane",ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,s3,q1,r1,q2,r2,ap,f],question:questions[0],questions,jouer };
};
