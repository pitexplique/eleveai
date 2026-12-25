/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 68 : « Les doigts de Bakary » (micro gs_quantite_doigts), 25/12/2026.
   Script validé par Frédéric le 25/12 : manim/SCRIPTS-ti-margo-16-sans-video.md § 03. Voix : manim/voix/margo-gs-doigts-paysage.json.
   Tout le film en PLEIN ÉCRAN, à la piscine : Bakary, maître-nageur (casquette rouge, tee-shirt rouge, sifflet sur la poitrine, short bleu), debout sur la plage
   de la piscine. Il parle avec ses doigts : ses mains, levées de chaque côté de la tête (loin du visage), sont dessinées GRANDES, doigts bien séparés.
   01 : trois doigts, de deux façons. 02 : une main entière et un doigt, six. 03 : trois et trois, six.
   Q1 : une main entière et trois doigts → B 8 (chaque doigt de la seconde main s'allume à son « un »). Q2 : deux mains entières → C 10.
   Les ardoises A, B, C sont fixées l'une sous l'autre à un poteau, à gauche (la carte est à droite) ; le chiffre à son mot. Ceinture blanche.
   06 : un tableau blanc avec des mains dessinées. Fin : « C'est fini. À bientôt ! », l'écran s'assombrit. Suffixe des dessins locaux : BK.
   ============================================================ */
FILMS['doigts']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':12.23,'01-trois':9.985,'02-six':8.475,'03-autrement':7.055,'04-question':17.635,'04b-reponse':19.23,'05-question':17.945,'05b-reponse':13.015,'06-appris':14.655,'07-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-trois':1.2,'02-six':1.2,'03-autrement':1.4,'04-question':10.4,'04b-reponse':1.8,'05-question':10.4,'05b-reponse':2.0,'06-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tBak0=m0('Bakary'), tBak0b=m0('Bakary',2), tDoigts0=m0('doigts');
  const m1=m('01-trois'), tLeve1=m1('lève'), tTrois1=m1('trois'), tLa1=m1('doigts-là'), tCeux1=m1('ceux-là'), tTrois1c=m1('trois',4);
  const m2=m('02-six'), tLeve2=m2('lève'), tCinq2=m2('cinq'), tDoigt2=m2('doigt'), tSix2=m2('six',2);
  const m3=m('03-autrement'), tTrois3=m3('trois'), tTrois3b=m3('trois',2), tSix3=m3('six',2);
  const mq=m('04-question'), tLeveQ=mq('lève'), tTroisQ=mq('trois'), cq1=[mq('trois',2),mq('huit'),mq('sept')];
  const mr=m('04b-reponse'), tCinqR=mr('cinq'), tUnR=[mr('un'),mr('un',2),mr('un',3)], tTotR=[mr('six'),mr('sept'),mr('huit')], tHuitR=mr('huit',2), tTroisR=mr('trois'), tSeptR=mr('sept',2);
  const mq2=m('05-question'), tMainsQ=mq2('mains'), cq2=[mq2('neuf'),mq2('cinq'),mq2('dix')];
  const ms=m('05b-reponse'), tCinqS=ms('cinq'), tCinqS2=ms('cinq',2), tCinqS3=ms('cinq',3), tDixS=ms('dix'), tCinqS4=ms('cinq',4), tNeufS=ms('neuf');
  const mA=m('06-appris'), tMontrerA=mA('montrer'), tFaconsA=mA('façons'), tCinqA=mA('cinq'), tMainsA=mA('mains'), tContA=mA('continue'), tDeuxA=mA('deux',2), tDixA=mA('dix');
  const finTitre=tBak0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function lueurBK(c,x,y,r,l,coul=null){ if(l<=.01) return; c.save(); const [a,b]=coul||['255,236,120','255,200,40']; const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(${a},${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(${b},${.6*Math.min(1,l)})`); g.addColorStop(1,`rgba(${b},0)`); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }
  const ROUGE=['255,150,150','240,62,62'];

  /* ---------- la GRANDE main, paume vers nous : (wx, wy) = le poignet ; inner = +1 si le pouce est du côté des x croissants ;
     F = [pouce, index, majeur, annulaire, auriculaire], 0 = plié, 1 = levé ; k = la taille ; l, lr = halos d'or ou rouges au bout des doigts ; cpt = anneaux ---------- */
  const PW=104, PH=100, OFF=[36,12,-12,-36], ANG=[.24,.08,-.08,-.24], LEN=[92,102,94,74];
  function baseBK(wx,wy,inner,i,k){ if(i===0) return [wx+inner*PW*.4*k, wy-PH*.36*k]; return [wx+inner*OFF[i-1]*k, wy-PH*k+18*k]; }
  function boutBK(wx,wy,inner,i,f,k){ const [bx,by]=baseBK(wx,wy,inner,i,k); if(i===0){ const a=inner*.85, L=66*k; const rx=bx+Math.sin(a)*L, ry=by-Math.cos(a)*L, px=wx-inner*PW*.1*k, py=wy-PH*.3*k;   /* pouce plié = couché DEVANT la paume, jamais un moignon sur le côté */
      return [px+(rx-px)*f, py+(ry-py)*f]; }
    const a=inner*ANG[i-1], L=LEN[i-1]*k*(.26+.74*f); return [bx+Math.sin(a)*L,by-Math.cos(a)*L]; }
  /* la main : la paume d'abord (son contour), puis chaque doigt avec son propre contour (de l'auriculaire au pouce), puis le dedans de la paume par-dessus les bases :
     les doigts restent bien séparés */
  function mainBK(c,wx,wy,inner,F,{k=1,l=[],lr=[],cpt=[],manque=[],glow=0,peau='#7a4a2a',bord='#24120a',clair='#9a6440'}={}){ c.save(); c.lineCap='round'; c.lineJoin='round';
    const W=26*k, segs=[0,1,2,3,4].map(i=>[...baseBK(wx,wy,inner,i,k),...boutBK(wx,wy,inner,i,F[i],k),i?W:W*1.12]);
    const paume=d=>d.roundRect(wx-PW*k/2,wy-PH*k,PW*k,PH*k,30*k);
    if(glow>.01) lueurBK(c,wx,wy-PH*k*.9,PH*k*1.9,glow);
    segs.forEach(([,,x,y],i)=>{ lueurBK(c,x,y,40*k,l[i]||0); lueurBK(c,x,y,44*k,lr[i]||0,ROUGE); });
    forme(c,null,bord,8*k,paume);
    for(const i of [4,3,2,1,0]){ if(i===0&&F[0]<.5) continue; const [x0,y0,x1,y1,w]=segs[i]; c.strokeStyle=bord; c.lineWidth=w+8*k; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle=peau; c.lineWidth=w; c.stroke();
      if(i&&F[i]>.5) forme(c,clair,null,0,ell(x1,y1+4*k,W*.26,W*.3)); }
    forme(c,peau,null,0,paume); forme(c,clair,null,0,ell(wx-inner*6*k,wy-PH*k*.42,PW*k*.3,PH*k*.27));
    if(F[0]<.5){ const [x0,y0,x1,y1,w]=segs[0]; c.strokeStyle=bord; c.lineWidth=w+8*k; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle=peau; c.lineWidth=w; c.stroke(); }
    segs.forEach(([,,x,y],i)=>{ if(i&&F[i]<.35){ c.strokeStyle=bord; c.lineWidth=3*k; c.beginPath(); c.moveTo(x-9*k,y+2*k); c.lineTo(x+9*k,y+2*k); c.stroke(); } });
    /* le doigt qui MANQUE (« il manque un doigt ») : il se plie, et un cercle rouge en pointillés, net, marque sa place vide */
    manque.forEach((u,i)=>{ if(!(u>.01)) return; const [x0,y0]=boutBK(wx,wy,inner,i,1,k), x=x0-inner*18*k, y=y0-8*k; c.save(); c.globalAlpha*=Math.min(1,u); c.beginPath(); c.arc(x,y,23*k,0,7);   /* un peu écarté vers l'extérieur de la main : loin du doigt levé voisin */ c.fillStyle='#fff'; c.fill(); c.setLineDash([8*k,6*k]); c.lineWidth=5*k; c.strokeStyle='#e03131'; c.stroke(); c.restore(); });
    segs.forEach(([,,x,y],i)=>{ const u=cpt[i]||0; if(u>.01){ c.save(); c.globalAlpha*=Math.min(1,u); c.lineWidth=8*k; c.strokeStyle='#e8590c'; c.beginPath(); c.arc(x,y,26*k,0,7); c.stroke(); c.lineWidth=4*k; c.strokeStyle='#ffd43b'; c.stroke(); c.restore(); } });
    c.restore(); }
  const N0=[0,0,0,0,0], N5=[1,1,1,1,1], T3a=[0,1,1,1,0], T3b=[1,1,1,0,0], U1=[0,1,0,0,0];
  const melF=(A,B,u)=>A.map((a,i)=>mel(a,B[i],u));
  const hautMain=k=>(PH+LEN[1])*k;

  /* ---------- Bakary, maître-nageur : pieds en (x, y) ; uG, uD = ses mains levées (0 = au repos, 1 = levée de côté, loin du visage) ---------- */
  const PEAU='#6b3f22', PEAUB='#2e1709';
  const HAUT_G=[-165,-372], HAUT_D=[165,-372], REPOS_G=[-70,-118], REPOS_D=[70,-118];
  /* renvoie la place des poignets à l'écran (pour les grandes mains) */
  function bakaryBK(c,x,y,s,T,{uG=0,uD=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.4*Math.sin(T*2.1);
    /* les jambes, le short bleu, les sandales */
    for(const g of [-1,1]){ forme(c,PEAU,PEAUB,4,boite(g*30-14,-96,28,92,12)); forme(c,'#1c7ed6','#0b4a8f',3,boite(g*30-24,-8,48,14,7)); }
    forme(c,'#1864ab','#0b3a6b',4,d=>{ d.moveTo(-58,-150); d.lineTo(58,-150); d.lineTo(62,-70); d.lineTo(6,-70); d.lineTo(0,-96); d.lineTo(-6,-70); d.lineTo(-62,-70); d.closePath(); });
    /* le tee-shirt rouge, une bande jaune, le sifflet au bout de son cordon (sur la poitrine) */
    forme(c,'#e03131','#8f1111',5,d=>{ d.moveTo(-52,-292); d.lineTo(52,-292); d.lineTo(60,-146); d.lineTo(-60,-146); d.closePath(); });
    forme(c,'#ffd43b',null,0,boite(-58,-200,116,16,3));
    c.strokeStyle='#ffd43b'; c.lineWidth=3; c.beginPath(); c.moveTo(-14,-292); c.lineTo(-4,-232); c.moveTo(14,-292); c.lineTo(4,-232); c.stroke();
    forme(c,'#ced4da','#495057',3,boite(-12,-236,24,14,5)); forme(c,'#495057',null,0,ell(8,-229,3));
    const P=(u,R,H)=>[mel(R[0],H[0],douxE(u)),mel(R[1],H[1],douxE(u))];
    const poignets={};
    const brasBK=(g,u)=>{ const [hx0,hy0]=P(u,g<0?REPOS_G:REPOS_D,g<0?HAUT_G:HAUT_D); const sx=g*46, sy=-280, L1=84, L2=80; let dx=hx0-sx, dy=hy0-sy; const D0=Math.hypot(dx,dy), D=Math.min(L1+L2-1,D0); const hx=sx+dx*D/D0, hy=sy+dy*D/D0;
      const a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      const E=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]).sort((p,q)=>(q[1]-p[1])+g*(q[0]-p[0])*.5)[0];
      c.lineCap='round'; for(const [k,w] of [[PEAUB,30],[PEAU,23]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      /* la manche courte, le long du haut du bras */ c.lineCap='round'; for(const [k,w] of [['#8f1111',40],['#e03131',32]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(mel(sx,E[0],.32),mel(sy,E[1],.32)); c.stroke(); }
      if(u<.6){ forme(c,PEAU,PEAUB,3.5,ell(hx,hy,15,14)); } poignets[g]=[x+hx*s,y+hy*s,u]; };
    brasBK(-1,uG); brasBK(1,uD);
    /* la tête : cheveux noirs ras, casquette rouge, grand sourire */
    c.save(); c.translate(0,h);
    forme(c,PEAU,PEAUB,3,boite(-13,-308,26,22,4)); for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*44,-334,8,11));
    forme(c,PEAU,PEAUB,3,ell(0,-336,42,44));
    forme(c,'#212529',null,0,d=>{ d.moveTo(-43,-338); d.quadraticCurveTo(-46,-372,0,-376); d.quadraticCurveTo(46,-372,43,-338); d.quadraticCurveTo(30,-356,0,-358); d.quadraticCurveTo(-30,-356,-43,-338); d.closePath(); });
    forme(c,'#e03131','#8f1111',4,d=>{ d.moveTo(-42,-358); d.quadraticCurveTo(-40,-402,0,-404); d.quadraticCurveTo(40,-402,42,-358); d.closePath(); });
    forme(c,'#c92a2a','#8f1111',4,ell(0,-358,50,10)); forme(c,'#fff',null,0,ell(0,-386,9,7));
    for(const g of [-1,1]){ forme(c,'#fff','#1a0d05',2,ell(g*15,-332,8.5,9.5)); forme(c,'#1a0d05',null,0,ell(g*15+1,-331,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-333.5,1.8)); c.strokeStyle='#1a0d05'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(g*7,-346); c.quadraticCurveTo(g*15,-351,g*24,-346); c.stroke(); }
    forme(c,'#4a2814',null,0,ell(0,-318,6,4.5));
    forme(c,'#fff','#4a1a0e',3,d=>{ d.moveTo(-20,-305); d.quadraticCurveTo(0,-280,20,-305); d.quadraticCurveTo(0,-300,-20,-305); d.closePath(); });
    c.restore(); c.restore(); return poignets; }
  /* les grandes mains au bout des bras levés : FG, FD = les doigts ; o = {lG, lD, cG, cD, rG, rD, gG, gD} (halos, anneaux, halos rouges, lueur de la main) */
  function mainsBK(c,pg,FG,FD,o={}){ for(const [g,F,l,cp,lr,gl,mq] of [[-1,FG,o.lG,o.cG,o.rG,o.gG,o.mG],[1,FD,o.lD,o.cD,o.rD,o.gD,o.mD]]){ const [wx,wy,u]=pg[g]; if(u<.6||!F) continue; const k=Math.min(1,(u-.6)/.4)*(o.k||1);
    mainBK(c,wx,wy,-g,F,{k,l:l||[],cpt:cp||[],lr:lr||[],manque:mq||[],glow:gl||0}); } }
  const hautDe=(pg,g,k=1)=>[pg[g][0],pg[g][1]-hautMain(k)];

  /* ---------- la piscine : le mur carrelé, trois grandes fenêtres, une bouée ; l'eau et ses lignes d'eau ; la plage carrelée ---------- */
  const EAU=520, BORD=880;
  const PISCINE=decorGF(c=>{ c.fillStyle='#e3fafc'; c.fillRect(0,0,1920,EAU); c.strokeStyle='rgba(21,170,191,.25)'; c.lineWidth=3; for(let x=0;x<1920;x+=60){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,EAU); c.stroke(); } for(let y=0;y<EAU;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    for(const [x,w] of [[140,420],[760,350],[1380,420]]){ forme(c,'#a5d8ff','#868e96',8,boite(x,60,w,260,10)); const g=c.createLinearGradient(0,60,0,320); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(x+4,64,w-8,252); c.fillStyle='#fff'; for(const [dx,dy,r] of [[120,140,30],[160,128,40],[205,142,30]]){ c.beginPath(); c.arc(x+dx,dy,r,0,7); c.fill(); } c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(x+w/2,60); c.lineTo(x+w/2,320); c.stroke(); }   /* la fenêtre du milieu, plus étroite : le cercle du doigt qui manque (« sept ») reste à plus de 40 px de son cadre */
    /* la bouée rouge et blanche, accrochée au mur à droite */
    c.save(); c.translate(1840,420); for(let i=0;i<8;i++){ c.beginPath(); c.arc(0,0,48,i*PI/4,(i+1)*PI/4); c.arc(0,0,24,(i+1)*PI/4,i*PI/4,true); c.closePath(); c.fillStyle=i%2?'#fff':'#e03131'; c.fill(); } forme(c,null,'#8f1111',3,ell(0,0,48)); forme(c,null,'#8f1111',3,ell(0,0,24)); c.restore();
    forme(c,'#0c8599','#0b7285',0,boite(0,EAU-14,1920,14,0));
    let g=c.createLinearGradient(0,EAU,0,BORD); g.addColorStop(0,'#3bc9db'); g.addColorStop(1,'#1098ad'); c.fillStyle=g; c.fillRect(0,EAU,1920,BORD-EAU);
    c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=4; for(let i=0;i<16;i++){ const x=(i*317)%1900+10, y=EAU+30+(i*97)%(BORD-EAU-60); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-10,x+60,y); c.stroke(); }
    /* deux lignes d'eau : un cordon rayé continu */
    for(const y of [590,800]){ c.lineCap='butt'; c.lineWidth=18; c.setLineDash([46,46]); c.strokeStyle='#e03131'; c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); c.lineDashOffset=46; c.strokeStyle='#fff'; c.stroke(); c.setLineDash([]); c.lineDashOffset=0; }
    forme(c,'#f8f9fa','#adb5bd',4,boite(-10,BORD,1940,26,4)); g=c.createLinearGradient(0,BORD+26,0,1080); g.addColorStop(0,'#f3e3c3'); g.addColorStop(1,'#e2c792'); c.fillStyle=g; c.fillRect(0,BORD+26,1920,1080-BORD-26);
    c.strokeStyle='rgba(160,120,60,.3)'; c.lineWidth=3; for(let x=0;x<1920;x+=120){ c.beginPath(); c.moveTo(x,BORD+26); c.lineTo(x,1080); c.stroke(); } for(const y of [970,1030]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } },true);

  /* ---------- les ardoises : l'une sous l'autre, fixées à un poteau, à gauche ---------- */
  const ARD={w:250,h:170}, XA=262, YA=[220,470,720];
  function ardoiseBK(c,x,y,n,{z=1,l=0,pale=0}={}){ if(z<=0) return; const {w,h}=ARD; c.save(); c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=28; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-w/2-4,-h/2-4,w+8,h+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-w/2,-h/2,w,h,14)); forme(c,'#2f3e46','#1d262b',3,boite(-w/2+16,-h/2+16,w-32,h-32,8));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 118px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,6); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-w/2-3,-h/2-3,w+6,h+6,15); c.fill(); }
    c.restore(); }
  function poteauBK(c){ forme(c,'rgba(0,0,0,.18)',null,0,ell(96,1000,60,12)); forme(c,'#8b5a2b','#5c3317',5,boite(78,90,36,912,8)); for(const y of YA) forme(c,'#adb5bd','#495057',3,boite(104,y-12,40,24,5)); }
  const ardoiseSvgBK=n=>`<svg width="330" height="222" viewBox="0 0 330 222" style="display:block"><rect x="40" y="16" width="250" height="190" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="56" y="32" width="218" height="158" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="117" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="122" fill="#fff">${n}</text></svg>`;
  const ANCRES=YA.map(y=>({type:'rectangle',x:XA,y,t:ARD.w,r:ARD.w/ARD.h})), O={dirs:[0,-.295,-.15]};   /* B remonte entre la fenêtre et le bord du bassin, C au milieu du couloir entre les deux lignes d'eau */
  function ardoises(c,T,qi,nb,cq,enR){ const [,,L,tOk,bonne]=K.Qs[qi]; poteauBK(c);
    YA.forEach((y,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseBK(c,XA,y,T>=cq[k]?nb[k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale}); });
    K.pastilles(c,T,qi,ANCRES,O); }

  /* ---------- les scènes ---------- */
  const BA={x:1350,y:1060,s:1.6}, BS={x:960,y:1060,s:1.75}, BQ={x:900,y:1060,s:1.55};
  const monte=(T,t,d=.45)=>T<t-d?0:passe(T,t-d,t);
  const bulleMain=(c,pg,g,n,t,T,o={})=>{ if(T<t) return; const [x,y]=hautDe(pg,g); bulleNbGS(c,x,y-98,n,{r:48,z:zoom(T,t,.3),...o}); };
  function accroche(c,T,fin=false){ PISCINE(c);
    /* « Bakary » (la deuxième fois) : il lève ses deux mains ouvertes pour saluer ; à « doigts », il les lève de nouveau */
    const u=fin?0:Math.max(lumGF(T,tBak0b-.2,tBak0b+1.6,.4,.4),monte(T,tDoigts0,.5));
    const pg=bakaryBK(c,BA.x,BA.y,BA.s,T,{uG:u,uD:u});
    mainsBK(c,pg,N5,N5,{}); }
  function scene1(c,T){ PISCINE(c); const ch=passe(T,tCeux1-.2,tCeux1+.25), FG=melF(T3a,T3b,ch);
    const pg=bakaryBK(c,BS.x,BS.y,BS.s,T,{uG:monte(T,tLeve1+.1)});
    const lf=Math.max(lumGF(T,tLa1-.1,tLa1+.9),lumGF(T,tCeux1+.2,tCeux1+1.2),lumGF(T,tTrois1c-.1,tTrois1c+1.2));
    mainsBK(c,pg,FG,null,{lG:FG.map(v=>v>.5?lf:0)});
    bulleMain(c,pg,-1,3,tTrois1,T,{lueur:lumGF(T,tTrois1c-.1,tTrois1c+1.2)}); }
  function scene2(c,T){ PISCINE(c); const pg=bakaryBK(c,BS.x,BS.y,BS.s,T,{uG:monte(T,tLeve2+.2),uD:monte(T,tDoigt2)});
    const tous=lumGF(T,tSix2-.1,tSix2+1.3);
    mainsBK(c,pg,N5,U1,{gG:Math.max(lumGF(T,tCinq2-.1,tCinq2+1),tous),lD:[0,Math.max(lumGF(T,tDoigt2,tDoigt2+1),tous)]});
    bulleMain(c,pg,-1,5,tCinq2,T); if(T>=tSix2) bulleNbGS(c,BS.x,130,6,{r:62,z:zoom(T,tSix2,.3),lueur:tous}); }
  function scene3(c,T){ PISCINE(c); const pg=bakaryBK(c,BS.x,BS.y,BS.s,T,{uG:monte(T,tTrois3),uD:monte(T,tTrois3b)});
    const tous=lumGF(T,tSix3-.1,tSix3+1.3), lG=T3a.map(v=>v?Math.max(lumGF(T,tTrois3,tTrois3+1),tous):0), lD=T3a.map(v=>v?Math.max(lumGF(T,tTrois3b,tTrois3b+1),tous):0);
    mainsBK(c,pg,T3a,T3a,{lG,lD});
    bulleMain(c,pg,-1,3,tTrois3,T); bulleMain(c,pg,1,3,tTrois3b,T); if(T>=tSix3) bulleNbGS(c,BS.x,130,6,{r:62,z:zoom(T,tSix3,.3),lueur:tous}); }
  function question1(c,T,enR){ PISCINE(c);
    const pg=bakaryBK(c,BQ.x,BQ.y,BQ.s,T,{uG:enR?1:monte(T,tLeveQ+.3),uD:enR?1:monte(T,tTroisQ+.1)});
    const o={};
    if(enR){ const tous=lumGF(T,tHuitR-.1,tHuitR+1.3);
      o.gG=Math.max(lumGF(T,tCinqR-.1,tCinqR+1),tous);
      o.lD=[0,...tUnR.map(t=>Math.max(lumGF(T,t-.08,t+.9),tous)),0]; o.cD=[0,...tUnR.map(t=>passe(T,t-.08,t+.12)*(1-passe(T,tTroisR-.2,tTroisR+.1))),0];   /* les anneaux du compte s'effacent avant « trois » et « sept » */
      o.gD=lumGF(T,tTroisR-.1,tTroisR+1.2); }
    const pli1=enR?passe(T,tSeptR-.15,tSeptR+.3):0; if(enR) o.mD=[0,0,0,pli1,0];
    mainsBK(c,pg,N5,melF(T3a,[0,1,1,0,0],pli1),o);
    if(enR){ bulleMain(c,pg,-1,5,tCinqR,T); let n=0; tTotR.forEach((t,k)=>{ if(T>=t) n=k+6; }); if(n) bulleNbGS(c,BQ.x,128,n,{r:58,z:zoom(T,tTotR[n-6],.3),lueur:lumGF(T,tHuitR-.1,tHuitR+1.3)}); }
    ardoises(c,T,0,[3,8,7],cq1,enR); }
  function question2(c,T,enR){ PISCINE(c);
    const u=enR?1:monte(T,tMainsQ+.1), pg=bakaryBK(c,BQ.x,BQ.y,BQ.s,T,{uG:u,uD:u});
    const o={};
    if(enR){ const tous=lumGF(T,tDixS-.1,tDixS+1.3); o.gG=Math.max(lumGF(T,tCinqS-.1,tCinqS+1),lumGF(T,tCinqS2-.1,tCinqS2+.9),lumGF(T,tCinqS4-.1,tCinqS4+1.2),tous); o.gD=Math.max(lumGF(T,tCinqS3-.1,tCinqS3+1),tous); }
    const pli2=enR?passe(T,tNeufS-.15,tNeufS+.3):0; if(enR) o.mD=[0,0,0,0,pli2];
    mainsBK(c,pg,N5,melF(N5,[1,1,1,1,0],pli2),o);
    if(enR){ bulleMain(c,pg,-1,5,tCinqS,T); bulleMain(c,pg,1,5,tCinqS3,T); if(T>=tDixS) bulleNbGS(c,BQ.x,128,10,{r:62,z:zoom(T,tDixS,.3),lueur:lumGF(T,tDixS-.1,tDixS+1.3)}); }
    ardoises(c,T,1,[9,5,10],cq2,enR); }

  /* ---------- 06 : un tableau blanc sur la plage, avec des mains dessinées ; Ti Margo, pouce levé, à droite ---------- */
  const TM5={x:1610,sol:1040,ech:165,ry:-.08}, KT=1.3, GR=[{x:700,y:420,d:180,F:[T3a,T3b]},{x:360,y:860,d:145,F:[N5,U1]},{x:1045,y:860,d:165,F:[N5,N5]}];   /* en haut : 3 de deux façons ; en bas : 5+1 et 5+5 */
  function manchetteBK(c,x,y,k){ forme(c,'#e03131','#8f1111',3,boite(x-PW*k*.42,y-4,PW*k*.84,34*k,8)); }
  function appris(c,T){ PISCINE(c);
    /* le tableau, sur deux pieds */ for(const x of [160,1240]) forme(c,'#868e96','#495057',4,boite(x-12,900,24,124,6));
    forme(c,'#fff','#495057',8,boite(60,100,1280,820,18));
    const ap0=[tMontrerA,tCinqA,tDeuxA], ap1=[tMontrerA+.35,tMainsA,tDeuxA+.35];
    GR.forEach((G,j)=>{ [0,1].forEach(h=>{ const t=ap1[j]&&h?ap1[j]:ap0[j]; if(T<t) return; const k=KT*Math.min(1,zoom(T,t,.3)), x=G.x+(h?G.d:-G.d);
      const gl=j===0?lumGF(T,tFaconsA-.1,tFaconsA+1.2):j===1?(h?lumGF(T,tContA-.1,tContA+1.1):lumGF(T,tCinqA-.1,tCinqA+1.1)):lumGF(T,tDixA-.1,tDixA+1.3);
      manchetteBK(c,x,G.y,k); mainBK(c,x,G.y,h?-1:1,G.F[h],{k,glow:gl}); }); });
    if(T>=tCinqA) bulleNbGS(c,GR[1].x-GR[1].d,GR[1].y-hautMain(KT)-84,5,{r:40,z:zoom(T,tCinqA,.3)});
    if(T>=tDixA) bulleNbGS(c,GR[2].x,GR[2].y-hautMain(KT)-92,10,{r:50,z:zoom(T,tDixA,.3),lueur:lumGF(T,tDixA-.1,tDixA+1.3)}); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:330,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) accroche(c,T,true); else if(T>=ap) appris(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false);
    else if(T>=s3) scene3(c,T); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  const qs=[[q1,r1,K.fin('04b-reponse')+.8],[q2,r2,K.fin('05b-reponse')+.8]];
  function jouer(P,T,cam){ const g=gestes(P,T), pl=plein(T), i=qs.findIndex(([a,,b])=>T>=a&&T<b), Q=qs[i]; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T>=ap) g.fier(); else if(T<acc+1.4) g.salut(T-acc,1.4);
    else if(Q) T<Q[1]?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=0; scene.taille=.9; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; } }

  /* ---------- la carte : les mêmes ardoises ---------- */
  const questions=[question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:qs[0][2],choix:[3,8,7].map((n,i)=>[ardoiseSvgBK(n),cq1[i]])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:2,finR:qs[1][2],choix:[9,5,10].map((n,i)=>[ardoiseSvgBK(n),cq2[i]])})];
  /* la miniature : deux grandes mains (cinq doigts, et un doigt) devant la piscine, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-460,-400); PISCINE(c); c.restore();
    manchetteBK(c,300,520,1.25); mainBK(c,300,520,1,N5,{k:1.25}); manchetteBK(c,620,520,1.25); mainBK(c,620,520,-1,U1,{k:1.25}); demandeCT(c,870,130,62,1); }
  miniPaysageGS(outils,s1+.5,`Avec mes doigts${NBSP}!<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Les doigts de Bakary',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,s3,q1,r1,q2,r2,ap,f],question:questions[0],questions,jouer };
};
