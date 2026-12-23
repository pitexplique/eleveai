/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 58 : « Les sons du batteur » (notion « Les motifs », micro gs_motif_sonore), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 58). Voix : manim/voix/margo-gs-motif-sonore-paysage.json.
   Tout le film en PLEIN ÉCRAN. Une scène de concert ; Moussa, batteur, assis sur son tabouret entre son gros tambour (à gauche) et sa cymbale (à droite).
   Une baguette dans chaque main : la gauche tape le tambour (rouge, peau claire), la droite la cymbale (dorée, sur son pied).
   Chaque « boum » dit : la baguette touche la peau, le tambour tremble et s'allume ; chaque « tching » : la baguette touche la cymbale, elle tremble et s'allume.
   Les dessins sont sur une grande bande de papier accrochée au fond de la scène : une case par son (tambour = bord rouge, cymbale = bord doré, mains = bord vert).
   02 : tambour, cymbale, cymbale, deux fois. Q1 : tambour, tambour, cymbale, tambour, tambour, [place vide] ; A tambour, B cymbale, C mains → B.
   Q2 : Ti Margo tape dans ses mains à chaque « clap » ; trois cartes : A rouge (mains, cymbale, tambour), B verte (mains, tambour, tambour), C bleue (mains, tambour, cymbale) → C.
   Les vrais bruits seront ajoutés au montage : rien côté son.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans les dessins.
   ============================================================ */
FILMS['motif-sonore']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.13,'01-sons':12.77,'02-motif':12.46,'03-question':20.515,'03b-reponse':17.4,'04-question':23.68,'04b-reponse':20.46,'05-appris':9.73,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-sons':1.4,'02-motif':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tMou0=m0('Moussa'), tBatt=m0('batteur'), tBatie=m0('batterie'), tBoum0=m0('Boum'), tTch0=m0('Tching'), tAuj=m0("Aujourd'hui"), tFerme=m0('ferme'), tOuvre=m0('ouvre'), tOr0=m0('oreilles');
  const m1=m('01-sons'), tTam1=m1('tambour'), tBoum1=m1('boum'), tDes1=m1('dessine'), tTam1b=m1('tambour',2), tCym1=m1('cymbale'), tTch1=m1('tching'), tDes1b=m1('dessine',2), tCym1b=m1('cymbale',2);
  const m2=m('02-motif'), S2=[m2('boum'),m2('tching'),m2('tching',2),m2('boum',2),m2('tching',3),m2('tching',4)], tPar2=m2('pareil'), tReg2=m2('règle');
  const mq=m('03-question'), W1=[mq('boum'),mq('boum',2),mq('tching'),mq('boum',3),mq('boum',4)], tQuel1=mq('Quel'), cq1=[mq('tambour'),mq('cymbale'),mq('mains')];
  const mr=m('03b-reponse'), R1=[mr('boum'),mr('boum',2),mr('tching')], tDeux=mr('deux'), tUneC=mr('cymbale'), tRec=mr('recommence'), tApres=mr('Après'), tBoumAp=mr('boum',3), tTchAp=mr('tching',2), tAvTam=mr('tambour'), tTrois=mr('boum',4), tMainsR=mr('mains');
  const mq2=m('04-question'), tMains2=mq2('mains'), Q2S=[mq2('Clap'),mq2('boum'),mq2('tching'),mq2('Clap',2),mq2('boum',2),mq2('tching',2)], tCarte2=mq2('carte'), cq2=[mq2('rouge'),mq2('verte'),mq2('bleue')];
  const ms=m('04b-reponse'), tClapR=ms('Clap'), tMainsR2=ms('mains'), tBoumR=ms('Boum'), tTamR=ms('tambour'), tTchR=ms('Tching'), tCymR=ms('cymbale'), tBleueR=ms('bleue'), tRougeR=ms('rouge'), tCymA=ms('cymbale',2), tTamA=ms('tambour',2), tVerteR=ms('verte'), tCymB=ms('cymbale',3), tBravo=ms('Bravo');
  const mA=m('05-appris'), tRegA=mA('règle'), tEnt=mA("s'entend"), tEcoute=mA("J'écoute"), tRevA=mA('revient'), tDesA=mA('dessiner');
  const finTitre=tMou0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tFinQ=tBravo-.3;
  /* « non » : le dessin se secoue un peu */
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  /* un dessin qui arrive : il grossit avec un petit rebond */
  const arrive=(T,t)=>{ if(T<t) return 0; const u=Math.min(1,(T-t)/.3); return u<1?douxE(u)*(1+.2*Math.sin(PI*u)):1; };

  /* ---------- les sons : chaque « boum » = le tambour, chaque « tching » = la cymbale, chaque « clap » = les mains de Ti Margo ---------- */
  const BOUMS=[tBoum0,tBoum1,S2[0],S2[3],W1[0],W1[1],W1[3],W1[4],R1[0],R1[1],tBoumAp,tTrois,Q2S[1],Q2S[4],tBoumR];
  const TCHS=[tTch0,tTch1,S2[1],S2[2],S2[4],S2[5],W1[2],R1[2],tTchAp,Q2S[2],Q2S[5],tTchR];
  const CLAPS=[Q2S[0],Q2S[3],tClapR];
  /* la baguette : 0 = levée, 1 = elle touche ; .35 = au repos entre deux coups */
  const frappe=(T,L)=>{ let b=null; for(const t of L){ const d=T-t; if(d>-.5&&d<.32&&(b===null||Math.abs(d)<Math.abs(b))) b=d; } if(b===null) return .35;
    if(b<-.26) return mel(.35,0,douxE((b+.5)/.24)); if(b<0){ const v=(b+.26)/.26; return v*v; } return mel(1,.35,douxE(b/.32)); };
  const vibre=(T,L,d=.6)=>{ let v=0; for(const t of L){ const e=T-t; if(e>=0&&e<d) v=Math.max(v,1-e/d); } return v; };
  const allume=(T,L)=>{ let v=0; for(const t of L) v=Math.max(v,lumGF(T,t,t+.45,.12,.25)); return v; };

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe SO) ---------- */
  function toileSvgSO(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
    const pt=(x,y)=>`${n(x)} ${n(y)}`, mul=(a,b,e,g,h,i)=>{ const [A,B,C,D,E,F]=M; M=[A*a+C*b,B*a+D*b,A*e+C*g,B*e+D*g,A*h+C*i+E,B*h+D*i+F]; };
    const o={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',globalAlpha:1,
      save(){ S.push([M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]); }, restore(){ [M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]=S.pop(); },
      translate(x,y){ mul(1,0,0,1,x,y); }, scale(x,y){ mul(x,0,0,y,0,0); }, rotate(a){ const c=Math.cos(a), s=Math.sin(a); mul(c,s,-s,c,0,0); }, setLineDash(v){ tiret=v.join(' '); },
      beginPath(){ d=''; }, closePath(){ d+='Z'; }, moveTo(x,y){ d+='M'+pt(x,y); }, lineTo(x,y){ d+=(d?'L':'M')+pt(x,y); }, quadraticCurveTo(a,b,x,y){ d+=`Q${pt(a,b)} ${pt(x,y)}`; }, bezierCurveTo(a,b,e,g,x,y){ d+=`C${pt(a,b)} ${pt(e,g)} ${pt(x,y)}`; },
      ellipse(x,y,a,b,r,t0,t1){ const q=t=>[x+a*Math.cos(t)*Math.cos(r)-b*Math.sin(t)*Math.sin(r),y+a*Math.cos(t)*Math.sin(r)+b*Math.sin(t)*Math.cos(r)], D=Math.min(2*PI,t1-t0), k=Math.max(1,Math.ceil(D/2)); d+=(d?'L':'M')+pt(...q(t0)); for(let i=1;i<=k;i++) d+=`A${n(a)} ${n(b)} ${n(r*180/PI)} 0 1 ${pt(...q(t0+D*i/k))}`; if(D>=2*PI-.001) d+='Z'; },
      arc(x,y,r,t0,t1){ o.ellipse(x,y,r,r,0,t0,t1); }, rect(x,y,w,h){ d+=`M${pt(x,y)}h${n(w)}v${n(h)}h${n(-w)}Z`; },
      roundRect(x,y,w,h,r){ const [a,b,e,g]=(Array.isArray(r)?r:[r,r,r,r]).map(v=>Math.min(v,w/2,h/2)), A=(q,x,y)=>`A${n(q)} ${n(q)} 0 0 1 ${pt(x,y)}`; d+=`M${pt(x+a,y)}L${pt(x+w-b,y)}${A(b,x+w,y+b)}L${pt(x+w,y+h-e)}${A(e,x+w-e,y+h)}L${pt(x+g,y+h)}${A(g,x,y+h-g)}L${pt(x,y+a)}${A(a,x+a,y)}Z`; },
      att(){ return `transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"${o.globalAlpha<1?` opacity="${n(o.globalAlpha)}"`:''}`; },
      fill(){ P.push(`<path d="${d}" fill="${o.fillStyle}" ${o.att()}/>`); }, stroke(){ P.push(`<path d="${d}" fill="none" stroke="${o.strokeStyle}" stroke-width="${n(o.lineWidth)}" stroke-linecap="${o.lineCap}" stroke-linejoin="${o.lineJoin}"${tiret?` stroke-dasharray="${tiret}"`:''} ${o.att()}/>`); },
      fillRect(x,y,w,h){ const g=d; d=''; o.rect(x,y,w,h); o.fill(); d=g; }, svg:()=>P.join('') }; return o; }

  /* ---------- lumières ---------- */
  /* une lumière dorée ronde derrière un objet */
  function lueurSO(c,x,y,rx,ry,l){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.3,0,0,1); g.addColorStop(0,'rgba(255,224,102,.95)'); g.addColorStop(.6,'rgba(255,190,40,.55)'); g.addColorStop(1,'rgba(255,170,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,2*PI); c.fill(); c.restore(); }
  /* « pas dans la règle » : une lumière bleue autour d'un cadre */
  function paleSO(c,x,y,w,h,l,r=26){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l)*.95; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.95)'; c.lineWidth=12; c.beginPath(); c.roundRect(x-w/2-8,y-h/2-8,w+16,h+16,r); c.stroke(); c.restore(); }
  /* un cadre doré autour d'un groupe de cases */
  function cadreOrSO(c,x0,x1,y,h,l){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=26; for(const [k,lw] of [['#e8590c',13],['#ffe34d',7]]){ c.strokeStyle=k; c.lineWidth=lw; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,26); c.stroke(); c.shadowBlur=0; } c.restore(); }

  /* ---------- LE TAMBOUR : rouge, peau claire en haut, cerclages dorés, cordes en zigzag, trois pieds ----------
     (x, yH) = le milieu de la peau ; w = sa largeur ; pied = la longueur des pieds ; vib = la peau qui vibre ; l = lumière */
  function tambourSO(c,x,yH,w,{pied=w*.29,vib=0,l=0}={}){ const h=w*.78, rx=w/2, ry=w*.13, lw=Math.max(3,w*.022), yB=yH+h;
    if(l>.02) lueurSO(c,x,yH+h*.45,w*.82,h*.95,l);
    c.save(); c.lineJoin='round'; c.lineCap='round';
    /* les trois pieds */ c.strokeStyle='#343a40'; c.lineWidth=Math.max(4,w*.035); c.beginPath(); c.moveTo(x-rx*.8,yB-h*.18); c.lineTo(x-rx*1.02,yB+pied); c.moveTo(x+rx*.8,yB-h*.18); c.lineTo(x+rx*1.02,yB+pied); c.moveTo(x,yB+ry*.9); c.lineTo(x,yB+pied*.92); c.stroke();
    c.fillStyle='#343a40'; for(const u of [-1.02,1.02]){ c.beginPath(); c.ellipse(x+rx*u,yB+pied,w*.05,w*.02,0,0,2*PI); c.fill(); }
    /* le fût */ c.fillStyle='#e03131'; c.strokeStyle='#7a1f1f'; c.lineWidth=lw; c.beginPath(); c.moveTo(x-rx,yH); c.lineTo(x-rx,yB); c.ellipse(x,yB,rx,ry,0,PI,0,true); c.lineTo(x+rx,yH); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.roundRect(x-rx*.78,yH+h*.12,w*.1,h*.72,w*.05); c.fill();
    /* les cordes en zigzag */ c.strokeStyle='#fff3bf'; c.lineWidth=Math.max(2,w*.02); c.beginPath(); for(let k=0;k<=8;k++){ const xx=x-rx*.86+rx*1.72*k/8, yy=(k%2?yB-h*.12:yH+h*.16)+ry*.55*Math.sin(PI*k/8); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
    /* les cerclages dorés (en bas, puis en haut) */ for(const [yy,e] of [[yB-h*.05,w*.075],[yH+w*.03,w*.085]]){ c.fillStyle='#ffd43b'; c.strokeStyle='#a86f00'; c.lineWidth=lw*.8; c.beginPath(); c.moveTo(x-rx-lw*.5,yy-e/2); c.lineTo(x-rx-lw*.5,yy+e/2); c.ellipse(x,yy+e/2,rx+lw*.5,ry,0,PI,0,true); c.lineTo(x+rx+lw*.5,yy-e/2); c.ellipse(x,yy-e/2,rx+lw*.5,ry,0,0,PI,false); c.closePath(); c.fill(); c.stroke(); }
    /* la peau, qui vibre */ const t=vib>0?1+.06*vib:1; c.fillStyle='#fff4dc'; c.strokeStyle='#8a6a42'; c.lineWidth=lw; c.beginPath(); c.ellipse(x,yH,rx,ry*t,0,0,2*PI); c.fill(); c.stroke();
    if(vib>.05){ c.strokeStyle=`rgba(232,89,12,${.8*vib})`; c.lineWidth=Math.max(2,w*.014); for(const k of [.35,.62]){ c.beginPath(); c.ellipse(x,yH,rx*k*(1+.25*(1-vib)),ry*k*(1+.25*(1-vib)),0,0,2*PI); c.stroke(); } }
    c.restore(); }
  /* ---------- LA CYMBALE : un grand disque doré, posé à plat sur son pied ----------
     (x, y) = le milieu du disque ; rx = son demi-diamètre ; pied = la hauteur du pied sous le disque ; a = son inclinaison (elle tremble) */
  function cymbaleSO(c,x,y,rx,{pied=rx*1.3,a=0,l=0}={}){ const ry=rx*.22, lw=Math.max(3,rx*.04), yS=y+pied;
    if(l>.02) lueurSO(c,x,y,rx*1.35,rx*.75,l);
    c.save(); c.lineJoin='round'; c.lineCap='round';
    /* le pied : une tige, trois pattes */ c.strokeStyle='#495057'; c.lineWidth=Math.max(5,rx*.075)+4; c.beginPath(); c.moveTo(x,y); c.lineTo(x,yS-pied*.12); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=Math.max(5,rx*.075); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=Math.max(4,rx*.05); c.beginPath(); c.moveTo(x,yS-pied*.14); c.lineTo(x-rx*.5,yS); c.moveTo(x,yS-pied*.14); c.lineTo(x+rx*.5,yS); c.moveTo(x,yS-pied*.14); c.lineTo(x,yS-pied*.02); c.stroke();
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-rx*.07,yS-pied*.2,rx*.14,pied*.08,rx*.03); c.fill();
    /* le disque */ c.save(); c.translate(x,y); c.rotate(a);
    c.fillStyle='#f5b400'; c.strokeStyle='#8f5b00'; c.lineWidth=lw; c.beginPath(); c.ellipse(0,0,rx,ry,0,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(0,-ry*.12,rx*.9,ry*.74,0,0,2*PI); c.fill();
    c.strokeStyle='rgba(168,111,0,.55)'; c.lineWidth=Math.max(1.5,rx*.018); for(const k of [.72,.52]){ c.beginPath(); c.ellipse(0,-ry*.1,rx*k,ry*k*.9,0,0,2*PI); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-rx*.45,-ry*.35,rx*.2,ry*.16,-.15,0,2*PI); c.fill();
    /* la cloche au milieu, l'écrou */ c.fillStyle='#e8a800'; c.strokeStyle='#8f5b00'; c.lineWidth=lw*.8; c.beginPath(); c.ellipse(0,-ry*.25,rx*.22,ry*.5,0,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.beginPath(); c.ellipse(0,-ry*.5,rx*.06,ry*.24,0,0,2*PI); c.fill(); c.restore();
    c.restore(); }
  /* ---------- LES MAINS de Ti Margo qui tapent : deux paumes vertes l'une contre l'autre ; (x, y) = le milieu ; ec = leur écart (0 = elles se touchent) ---------- */
  function mainsSO(c,x,y,sz,{ec=0,l=0}={}){ const s=sz/200; if(l>.02) lueurSO(c,x,y,sz*.62,sz*.62,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    /* les petits traits du bruit, au-dessus */ c.strokeStyle='#f59f00'; c.lineWidth=9; c.beginPath(); c.moveTo(0,-96); c.lineTo(0,-74); c.moveTo(-40,-86); c.lineTo(-28,-68); c.moveTo(40,-86); c.lineTo(28,-68); c.stroke();
    for(const g of [-1,1]){ c.save(); c.translate(g*(44+ec*40),18); c.rotate(-g*.3);
      /* le poignet, la paume, quatre doigts serrés, le pouce (vers le milieu) */ c.fillStyle='#8cc81e'; c.strokeStyle='#2c6b1f'; c.lineWidth=6;
      c.beginPath(); c.roundRect(-20,50,40,44,12); c.fill(); c.stroke();
      for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(-34+k*17,-70+Math.abs(k-1.5)*6,18,58,9); c.fill(); c.stroke(); }
      c.beginPath(); c.roundRect(-36,-26,72,84,24); c.fill(); c.stroke();
      c.save(); c.translate(-g*30,6); c.rotate(-g*.7); c.beginPath(); c.roundRect(-11,-38,22,46,11); c.fill(); c.stroke(); c.restore();
      c.fillStyle='#4aa02c'; for(const [u,v] of [[-12,8],[14,30],[-4,70]]){ c.beginPath(); c.ellipse(u,v,6,8,.4,0,2*PI); c.fill(); }
      c.restore(); }
    c.restore(); }
  /* un dessin d'un son : T = tambour, C = cymbale, M = mains ; (x, y) = le milieu ; sz = la place */
  function dessinSO(c,k,x,y,sz,{l=0,vib=0,a=0}={}){ if(k==='T') tambourSO(c,x,y-sz*.3,sz*.7,{pied:sz*.12,vib,l}); else if(k==='C') cymbaleSO(c,x,y-sz*.2,sz*.42,{pied:sz*.5,a,l}); else mainsSO(c,x,y+sz*.04,sz*.86,{l}); }
  /* une case de la bande : fond pâle et bord de la couleur de sa sorte ; vide = la place à trouver */
  const BORD={T:['#fff0f0','#c92a2a'],C:['#fff9db','#e0a100'],M:['#ebfbee','#2b8a3e']};
  function caseSO(c,k,x,y,sz,{l=0,z=1,pale=0,sec=0,vide=false,dl=0}={}){ if(z<=0) return; c.save(); c.translate(x+sec,y); c.scale(z,z);
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.beginPath(); c.roundRect(-sz/2-6,-sz/2-6,sz+12,sz+12,30); c.stroke(); c.restore(); }
    paleSO(c,0,0,sz,sz,pale,30);
    if(vide){ c.fillStyle='rgba(255,255,255,.7)'; c.strokeStyle='#868e96'; c.lineWidth=7; c.setLineDash([18,12]); c.beginPath(); c.roundRect(-sz/2,-sz/2,sz,sz,26); c.fill(); c.stroke(); c.setLineDash([]); c.restore(); return; }
    const [fo,bo]=BORD[k]; c.fillStyle=fo; c.strokeStyle=bo; c.lineWidth=9; c.beginPath(); c.roundRect(-sz/2,-sz/2,sz,sz,26); c.fill(); c.stroke();
    dessinSO(c,k,0,0,sz*.86,{l:dl}); c.restore(); }
  /* une carte de couleur : trois dessins en ligne ; L(n) = la lumière du dessin n ; Lp(n) = sa lumière bleue (« pas pareil ») */
  const CARTES=[['rouge',['M','C','T']],['verte',['M','T','T']],['bleue',['M','T','C']]];
  const COUL_C={rouge:['#ffe3e3','#e03131'],verte:['#e6fcf5','#2f9e44'],bleue:['#e7f5ff','#1c7ed6']};
  function carteSO(c,i,x,y,w,h,{l=0,pale=0,sec=0,L=()=>0,Lp=()=>0,z=1}={}){ if(z<=0) return; const [co,D]=CARTES[i], [fo,bo]=COUL_C[co]; c.save(); c.translate(x+sec,y); c.scale(z,z);
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=18; c.beginPath(); c.roundRect(-w/2-8,-h/2-8,w+16,h+16,34); c.stroke(); c.restore(); }
    paleSO(c,0,0,w,h,pale,32);
    c.fillStyle=fo; c.strokeStyle=bo; c.lineWidth=14; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,28); c.fill(); c.stroke();
    const p=w/3; D.forEach((k,n)=>{ const xx=(n-1)*p, lp=Lp(n); if(lp>.02){ c.save(); c.globalAlpha*=Math.min(1,lp)*.9; c.fillStyle='rgba(116,143,252,.45)'; c.strokeStyle='rgba(76,110,245,.95)'; c.lineWidth=7; c.beginPath(); c.roundRect(xx-p*.47,-h*.44,p*.94,h*.88,20); c.fill(); c.stroke(); c.restore(); }
      dessinSO(c,k,xx,0,Math.min(p*.95,h*.9),{l:L(n)}); });
    c.restore(); }

  /* ---------- LA SCÈNE : mur violet, projecteurs, plancher, rideaux ; la grande bande de papier accrochée au fond ---------- */
  const BAN=[40,30,1210,240], YB=BAN[1]+BAN[3]/2;
  const SCENE=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,880); g.addColorStop(0,'#24124a'); g.addColorStop(1,'#4d2c80'); c.fillStyle=g; c.fillRect(0,0,1920,880);
      c.fillStyle='rgba(255,255,255,.04)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,56,880);
      /* les projecteurs : de longs cônes de lumière */ for(const [x0,x1] of [[360,330],[980,700],[1620,1610]]){ const gr=c.createLinearGradient(0,0,0,1000); gr.addColorStop(0,'rgba(255,236,170,.32)'); gr.addColorStop(1,'rgba(255,236,170,.02)'); c.fillStyle=gr; c.beginPath(); c.moveTo(x0-26,0); c.lineTo(x0+26,0); c.lineTo(x1+250,1000); c.lineTo(x1-250,1000); c.closePath(); c.fill(); }
      /* de petites lampes colorées le long du bas du mur */ const LC=['#ff6b6b','#ffd43b','#69db7c','#4dabf7','#da77f2']; for(let k=0;k*64<1920;k++){ c.fillStyle=LC[k%5]; c.beginPath(); c.arc(32+k*64,846,9,0,7); c.fill(); }
      /* le plancher de la scène */ g=c.createLinearGradient(0,866,0,1080); g.addColorStop(0,'#8a5a33'); g.addColorStop(1,'#c08552'); c.fillStyle=g; c.fillRect(0,866,1920,214);
      c.strokeStyle='rgba(70,35,10,.35)'; c.lineWidth=4; for(let k=-12;k<=12;k++){ c.beginPath(); c.moveTo(960+k*120,866); c.lineTo(960+k*230,1080); c.stroke(); }
      c.fillStyle='rgba(255,255,255,.12)'; c.fillRect(0,866,1920,6);
      /* les rideaux rouges, sur les côtés */ for(const [x0,d] of [[0,1],[1920,-1]]){ c.fillStyle='#a51d2d'; c.beginPath(); c.moveTo(x0,0); c.lineTo(x0+d*78,0); c.quadraticCurveTo(x0+d*58,500,x0+d*92,1080); c.lineTo(x0,1080); c.closePath(); c.fill();
        c.strokeStyle='rgba(60,0,10,.4)'; c.lineWidth=5; for(const u of [24,50]){ c.beginPath(); c.moveTo(x0+d*u,0); c.quadraticCurveTo(x0+d*(u-10),500,x0+d*(u+12),1080); c.stroke(); } }
      /* la bande de papier : une barre de bois, deux cordes qui montent hors du cadre */ const [bx,by,bw,bh]=BAN;
      c.strokeStyle='#d8c8a8'; c.lineWidth=5; for(const x of [bx+90,bx+bw-90]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,by-2); c.stroke(); }
      c.save(); c.shadowColor='rgba(0,0,0,.45)'; c.shadowBlur=24; c.shadowOffsetY=8; c.fillStyle='#fffaf0'; c.fillRect(bx,by,bw,bh); c.restore();
      c.strokeStyle='#cbb994'; c.lineWidth=4; c.strokeRect(bx,by,bw,bh);
      c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=4; c.beginPath(); c.roundRect(bx-14,by-10,bw+28,20,8); c.fill(); c.stroke(); },true);

  /* ---------- MOUSSA, le batteur, son tabouret, son tambour, sa cymbale ----------
     Dessiné en coordonnées « naturelles » (le sol de la scène à y = 1000, Moussa au milieu x = 640), puis posé avec G = {x0, y0, s}. */
  const DRUM=[380,700,280], CYM=[930,560,150], LB=135;
  /* les poses de chaque main : [x, y, angle de la baguette] ; g = la main du tambour (à gauche), d = la main de la cymbale (à droite) */
  const POSE={g:{lev:[540,560,-133*PI/180],hit:[520,640,-207.6*PI/180],air:[500,380,-120*PI/180]},d:{lev:[752,540,-48*PI/180],hit:[760,618,-33*PI/180],air:[780,380,-60*PI/180]}};
  const melP=(a,b,u)=>[mel(a[0],b[0],u),mel(a[1],b[1],u),mel(a[2],b[2],u)];
  function tabouretSO(c){ c.save(); c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=12; c.beginPath(); c.moveTo(640,780); c.lineTo(640,950); c.moveTo(640,948); c.lineTo(574,1000); c.moveTo(640,948); c.lineTo(706,1000); c.stroke();
    c.fillStyle='#343a40'; c.strokeStyle='#101214'; c.lineWidth=5; c.beginPath(); c.ellipse(640,772,96,24,0,0,2*PI); c.fill(); c.stroke(); c.restore(); }
  /* le bras : l'épaule, le coude, la main ; la baguette tenue dans le poing */
  function brasSO(c,ex,ey,[hx,hy,a],g){ const kx=ex+g*48, ky=(ey+hy)/2+34, cx=Math.cos(a), sy=Math.sin(a);
    c.save(); c.lineCap='round'; c.lineJoin='round';
    for(const [k,w] of [['#3d2312',32],['#7a4a2a',25]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo(kx,ky,hx,hy); c.stroke(); }
    /* la manche courte */ c.fillStyle='#12b886'; c.strokeStyle='#087f5b'; c.lineWidth=4; c.beginPath(); c.ellipse(ex+g*6,ey+16,24,30,g*.35,0,2*PI); c.fill(); c.stroke();
    /* la baguette : du bout de bois derrière le poing jusqu'à la pointe */ const bx=hx-cx*24, by=hy-sy*24, tx=hx+cx*LB, ty=hy+sy*LB;
    c.strokeStyle='#8a5a1a'; c.lineWidth=12; c.beginPath(); c.moveTo(bx,by); c.lineTo(tx,ty); c.stroke(); c.strokeStyle='#f2d391'; c.lineWidth=7; c.stroke();
    c.fillStyle='#f2d391'; c.strokeStyle='#8a5a1a'; c.lineWidth=3; c.beginPath(); c.ellipse(tx,ty,7,6,a,0,2*PI); c.fill(); c.stroke();
    /* le poing serré autour de la baguette */ c.fillStyle='#7a4a2a'; c.strokeStyle='#3d2312'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy,18,0,2*PI); c.fill(); c.stroke();
    c.strokeStyle='rgba(61,35,18,.7)'; c.lineWidth=3; c.beginPath(); c.moveTo(hx-cx*2-sy*10,hy-sy*2+cx*10); c.lineTo(hx-cx*2+sy*10,hy-sy*2-cx*10); c.stroke(); c.restore(); }
  function moussaSO(c,T,{uG=.35,uD=.35,air=0,salut=0,rit=0,l=0}={}){
    if(l>.02) lueurSO(c,640,560,260,330,l*.8);
    tabouretSO(c);
    c.save(); c.lineCap='round'; c.lineJoin='round';
    /* les jambes (jean), assis : les genoux vers nous */ for(const g of [-1,1]){ for(const [k,w] of [['#1c3b8f',48],['#3b5bdb',40]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(640+g*36,750); c.lineTo(640+g*50,806); c.lineTo(640+g*58,980); c.stroke(); } }
    for(const g of [-1,1]){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(640+g*62,990,36,15,0,0,2*PI); c.fill(); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(640+g*62-22,986); c.lineTo(640+g*62+22,986); c.stroke(); }
    /* le tee-shirt vert d'eau */ c.fillStyle='#12b886'; c.strokeStyle='#087f5b'; c.lineWidth=5; c.beginPath(); c.moveTo(574,500); c.quadraticCurveTo(640,478,706,500); c.lineTo(712,760); c.quadraticCurveTo(640,774,568,760); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); for(let k=0;k<5;k++){ const an=-PI/2+k*2*PI/5, an2=an+PI/5; c.lineTo(640+28*Math.cos(an),612+28*Math.sin(an)); c.lineTo(640+12*Math.cos(an2),612+12*Math.sin(an2)); } c.closePath(); c.fill();
    /* le cou, la tête */ c.fillStyle='#7a4a2a'; c.fillRect(624,444,32,46); c.strokeStyle='#3d2312'; c.lineWidth=4; c.beginPath(); c.ellipse(640,492,30,9,0,0,PI); c.stroke();
    c.fillStyle='#7a4a2a'; c.strokeStyle='#3d2312'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.ellipse(640+g*62,404,13,18,0,0,2*PI); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(640,398,62,0,2*PI); c.fill(); c.stroke();
    /* les cheveux courts, le bandeau orange */ c.fillStyle='#1b1b1b'; c.beginPath(); c.arc(640,392,64,PI*1.06,PI*1.94); c.quadraticCurveTo(640,318,578,372); c.fill();
    c.strokeStyle='#ff922b'; c.lineWidth=13; c.beginPath(); c.arc(640,398,63,PI*1.13,PI*1.87); c.stroke(); c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(702,368); c.lineTo(728,352); c.lineTo(724,384); c.closePath(); c.fill();
    /* les yeux, le sourire */ const cl=((T*.37)%1)>.96?.15:1; c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(640+g*21,396,10,11*cl,0,0,2*PI); c.fill(); }
    if(cl>.5){ c.fillStyle='#1b1b1b'; for(const g of [-1,1]){ c.beginPath(); c.arc(640+g*21,398,6,0,2*PI); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(640+g*21+2,395,2,0,2*PI); c.fill(); } }
    if(rit>.3){ c.fillStyle='#5a1414'; c.beginPath(); c.moveTo(616,422); c.quadraticCurveTo(640,456,664,422); c.closePath(); c.fill(); c.fillStyle='#fff'; c.fillRect(622,422,36,6); }
    else { c.strokeStyle='#2a140a'; c.lineWidth=5; c.beginPath(); c.arc(640,414,18,.3,PI-.3); c.stroke(); }
    c.restore();
    /* les deux bras et les baguettes : levées → elles touchent ; air = les deux baguettes en l'air ; salut = la droite fait coucou */
    let pg=melP(melP(POSE.g.lev,POSE.g.hit,uG),POSE.g.air,air), pd=melP(melP(POSE.d.lev,POSE.d.hit,uD),POSE.d.air,air);
    if(salut>0){ pd=[pd[0]+Math.sin(T*9)*16*salut,pd[1],pd[2]+Math.sin(T*9)*.28*salut]; }
    return [pg,pd]; }
  function brasMoussa(c,[pg,pd]){ brasSO(c,590,512,pg,-1); brasSO(c,690,512,pd,1); }
  /* le groupe entier (tambour, Moussa, cymbale), à l'échelle s, posé à (x0, y0) */
  const GPLEIN={x0:600,y0:1000,s:1}, GQ1={x0:420,y0:1045,s:.8}, GQ2={x0:800,y0:1045,s:.76};
  function groupeSO(c,T,G,{air=0,salut=0,rit=0,lumM=0,lumD=0,lumC=0,trem=0}={}){ c.save(); c.translate(G.x0,G.y0); c.scale(G.s,G.s); c.translate(-640,-1000);
    /* les ombres au sol */ c.fillStyle='rgba(30,10,40,.35)'; for(const [x,w] of [[DRUM[0],170],[640,120],[CYM[0],100]]){ c.beginPath(); c.ellipse(x,1004,w,16,0,0,2*PI); c.fill(); }
    const uG=frappe(T,BOUMS), uD=frappe(T,TCHS), vD=vibre(T,BOUMS), vC=Math.max(vibre(T,TCHS,1.1),trem);
    const P=moussaSO(c,T,{uG:mel(uG,.35,air),uD:mel(uD,.35,air),air,salut,rit,l:lumM});
    tambourSO(c,DRUM[0],DRUM[1]-6*vD,DRUM[2],{pied:300-DRUM[2]*.78+6*vD,vib:vD,l:Math.max(allume(T,BOUMS),lumD)});
    cymbaleSO(c,CYM[0],CYM[1],CYM[2],{pied:440,a:vC*.09*Math.sin(T*46),l:Math.max(allume(T,TCHS),lumC)});
    brasMoussa(c,P); c.restore(); }

  /* ---------- 00, 01, 02 : la scène entière ---------- */
  const XR=i=>145+i*195, TR=170, X01=[450,830], T01=210;
  function scene0(c,T){ SCENE(c); const air=T<tMou0+.4?1-passe(T,tMou0-.3,tMou0+.4):0;
    groupeSO(c,T,GPLEIN,{air,lumM:lumGF(T,tMou0-.1,tBatt+.6),lumD:lumGF(T,tBatie-.1,tBatie+1.1),lumC:lumGF(T,tBatie-.1,tBatie+1.1)}); }
  function sons(c,T){ SCENE(c); groupeSO(c,T,GPLEIN,{lumD:lumGF(T,tTam1-.1,tTam1+1),lumC:lumGF(T,tCym1-.1,tCym1+1)});
    caseSO(c,'T',X01[0],YB,T01,{z:arrive(T,tTam1b-.15),l:lumGF(T,tTam1b-.1,tTam1b+1.2)}); caseSO(c,'C',X01[1],YB,T01,{z:arrive(T,tCym1b-.15),l:lumGF(T,tCym1b-.1,tCym1b+1.2)}); }
  const K02=['T','C','C','T','C','C'];
  function motif(c,T){ SCENE(c); groupeSO(c,T,GPLEIN);
    for(const j of [0,3]){ const l=lumGF(T,tPar2-.2,1e9,.4)*(T<tReg2-.1?.75:1); cadreOrSO(c,XR(j)-TR/2-16,XR(j+2)+TR/2+16,YB,TR+28,l); }
    K02.forEach((k,i)=>caseSO(c,k,XR(i),YB,TR,{z:arrive(T,S2[i]-.15),l:lumGF(T,S2[i]-.1,S2[i]+.8)})); }

  /* ---------- Q1 : la rangée sur la bande ; les trois choix sur un chevalet, à droite ---------- */
  const K1=['T','T','C','T','T'], CH1=['T','C','M'], XC1=1115, YC1=[400,630,860], TC1=190;
  const FORMES1=YC1.map(y=>({type:'carre',x:XC1,y,t:TC1})), DIRS1={dirs:[PI,PI,PI],ep:8};
  function chevaletSO(c){ c.save(); c.lineCap='round'; c.strokeStyle='#6b3f1a'; c.lineWidth=16; c.beginPath(); c.moveTo(1040,960); c.lineTo(1010,1062); c.moveTo(1190,960); c.lineTo(1220,1062); c.moveTo(1115,940); c.lineTo(1115,1040); c.stroke();
    c.strokeStyle='#b9793f'; c.lineWidth=10; c.stroke();
    c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; c.beginPath(); c.roundRect(996,284,238,686,12); c.fill(); c.stroke(); c.fillStyle='#fffaf0'; c.beginPath(); c.roundRect(1010,298,210,658,8); c.fill(); c.restore(); }
  function rangee1(c,T,{rep=false}={}){ const L=K.Qs[0][2];
    K1.forEach((k,i)=>{ let l=0; if(!rep) l=lumGF(T,W1[i]-.1,W1[i]+.8);
      else { if(i>=3) l=Math.max(lumGF(T,R1[i-3]-.1,R1[i-3]+.8),lumGF(T,tApres-.05,tBoumAp+.7)); if(k==='T') l=Math.max(l,lumGF(T,tDeux-.1,tUneC-.15)); if(k==='C') l=Math.max(l,lumGF(T,tUneC-.1,tRec-.15)); }
      caseSO(c,k,XR(i),YB,TR,{z:rep?1:arrive(T,W1[i]-.15),l}); });
    const zv=rep?1:arrive(T,tQuel1-.35);
    if(!rep||T<R1[2]-.15) { caseSO(c,'C',XR(5),YB,TR,{vide:true,z:zv}); if(!rep) demandeCT(c,XR(5),YB,46,zoom(T,tQuel1,.4)); else demandeCT(c,XR(5),YB,46,1); }
    if(rep&&T>=R1[2]-.15) caseSO(c,'C',XR(5),YB,TR,{z:arrive(T,R1[2]-.15),l:Math.max(lumGF(T,R1[2]-.1,R1[2]+1.2),lumGF(T,tUneC-.1,tRec-.15),lumGF(T,tTchAp-.1,tTchAp+1))});
    if(rep) for(const j of [0,3]) cadreOrSO(c,XR(j)-TR/2-16,XR(j+2)+TR/2+16,YB,TR+28,lumGF(T,tRec-.1,1e9,.4)*.85);
    return L; }
  function question1(c,T){ SCENE(c); groupeSO(c,T,GQ1); chevaletSO(c); const L=rangee1(c,T);
    CH1.forEach((k,i)=>caseSO(c,k,XC1,YC1[i],TC1,{z:arrive(T,L[i]-.25),l:lumGF(T,cq1[i]-.1,cq1[i]+1.1)})); K.pastilles(c,T,0,FORMES1,DIRS1); }
  function reponse1(c,T){ SCENE(c); const tB=K.Qs[0][3]; groupeSO(c,T,GQ1,{trem:lumGF(T,tB-.05,tB+1.2)*.8,lumC:lumGF(T,tB-.1,tB+1.3)}); chevaletSO(c); rangee1(c,T,{rep:true});
    CH1.forEach((k,i)=>{ const o=i===1?{l:Math.max(lumGF(T,tB,tB+1.3),lumGF(T,R1[2]-.1,R1[2]+1))}:i===0?{pale:lumGF(T,tAvTam-.1,tTrois+.9),sec:secoue(T,tAvTam)}:{pale:lumGF(T,tMainsR-.1,tMainsR+1.4),sec:secoue(T,tMainsR)};
      caseSO(c,k,XC1,YC1[i],TC1,o); }); K.pastilles(c,T,0,FORMES1,DIRS1); }

  /* ---------- Q2 : Ti Margo joue avec ses mains ; les trois cartes sont épinglées sur la bande ---------- */
  const XK=[225,635,1045], YK=YB, KW=370, KH=200;
  const FORMES2=XK.map(x=>({type:'rectangle',x,y:YK,t:KW,r:KW/KH,a:0})), DIRS2={dirs:[PI/2,PI/2,PI/2],ep:8};
  function question2(c,T){ SCENE(c); groupeSO(c,T,GQ2); const z=arrive(T,tCarte2-.3);
    XK.forEach((x,i)=>carteSO(c,i,x,YK,KW,KH,{z,l:lumGF(T,cq2[i]-.1,cq2[i]+1.1)})); K.pastilles(c,T,1,FORMES2,DIRS2); }
  function reponse2(c,T){ SCENE(c); groupeSO(c,T,GQ2); const tC=K.Qs[1][3];
    const LC=[Math.max(lumGF(T,tClapR-.1,tMainsR2+1)),lumGF(T,tBoumR-.1,tTamR+1),lumGF(T,tTchR-.1,tCymR+1)];
    carteSO(c,0,XK[0],YK,KW,KH,{pale:lumGF(T,tRougeR-.1,tTamA+1.2),Lp:n=>n===1?lumGF(T,tCymA-.1,tTamA+1.2):n===2?lumGF(T,tTamA-.1,tTamA+1.2):0});
    carteSO(c,1,XK[1],YK,KW,KH,{pale:lumGF(T,tVerteR-.1,tCymB+1.3),sec:secoue(T,tCymB)});
    carteSO(c,2,XK[2],YK,KW,KH,{l:Math.max(lumGF(T,tC,tC+1.3),lumGF(T,tBleueR-.1,tBleueR+1.4)),L:n=>LC[n]});
    K.pastilles(c,T,1,FORMES2,DIRS2); }
  /* « Bravo, les artistes ! » et la fin : la scène entière, la carte bleue au milieu de la bande */
  function bravo(c,T){ SCENE(c); const fin=T>=f, air=passe(T,tBravo-.2,tBravo+.3);
    groupeSO(c,T,GPLEIN,{air,salut:fin?passe(T,f+.1,f+.5):0,rit:fin?0:lumGF(T,tBravo-.1,tBravo+2)});
    carteSO(c,2,645,YB,KW,KH,{l:fin?0:lumGF(T,tFinQ+.1,tFinQ+1.6)}); }

  /* ---------- 05 : trois tableaux, un par idée ---------- */
  const P5=j=>[606,26+j*345,1284,338];
  const FOND5=decorGF(c=>{ const g=c.createLinearGradient(0,0,0,880); g.addColorStop(0,'#24124a'); g.addColorStop(1,'#4d2c80'); c.fillStyle=g; c.fillRect(0,0,1920,880);
    const h=c.createLinearGradient(0,866,0,1080); h.addColorStop(0,'#8a5a33'); h.addColorStop(1,'#c08552'); c.fillStyle=h; c.fillRect(0,866,1920,214);
    c.strokeStyle='rgba(70,35,10,.35)'; c.lineWidth=4; for(let k=-12;k<=12;k++){ c.beginPath(); c.moveTo(960+k*120,866); c.lineTo(960+k*230,1080); c.stroke(); }
    c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(586,8,1324,1064,18); c.fill(); c.stroke();
    for(let j=0;j<3;j++){ const [x,y,w,h2]=P5(j); c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=18; c.fillStyle='#fffaf0'; c.beginPath(); c.roundRect(x,y,w,h2,18); c.fill(); c.restore(); c.strokeStyle='#8a5a33'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h2,18); c.stroke(); } },true);
  /* une grande oreille, et le son qui arrive (trois arcs) */
  function oreilleSO(c,x,y,s,l=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#f08c00'; for(let k=0;k<3;k++){ c.globalAlpha=l>0?.35+.65*Math.min(1,l):.6; c.lineWidth=12; c.beginPath(); c.arc(-80,0,70+k*48,PI-.55,PI+.55); c.stroke(); } c.globalAlpha=1;
    c.fillStyle='#f1c27d'; c.strokeStyle='#a0612b'; c.lineWidth=7; c.beginPath(); c.moveTo(-6,-118); c.bezierCurveTo(62,-140,118,-70,86,8); c.bezierCurveTo(70,46,74,92,34,118); c.bezierCurveTo(4,138,-26,120,-24,92); c.bezierCurveTo(-22,66,-46,52,-50,18); c.bezierCurveTo(-60,-40,-50,-100,-6,-118); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#c98a4b'; c.lineWidth=8; c.beginPath(); c.moveTo(-14,-80); c.bezierCurveTo(36,-98,70,-40,46,4); c.bezierCurveTo(32,30,40,58,16,74); c.stroke();
    c.fillStyle='#8a4b20'; c.beginPath(); c.ellipse(6,6,16,22,.2,0,2*PI); c.fill(); c.restore(); }
  /* Ti Margo assis, dessiné, qui tape sur ses genoux ; k = 0 → 1 : les mains tapent */
  function margoGenouxSO(c,x,y,s,T,k=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const V='#86c540', VB='#2f7d1f';
    const tg=k*Math.max(0,Math.sin(T*9)), td=k*Math.max(0,Math.sin(T*9+PI));
    /* la queue, enroulée sur le côté */ c.strokeStyle=VB; c.lineWidth=34; c.beginPath(); c.moveTo(40,92); c.bezierCurveTo(150,110,196,40,160,4); c.bezierCurveTo(132,-22,104,10,126,28); c.stroke(); c.strokeStyle=V; c.lineWidth=26; c.stroke();
    /* le corps, le ventre */ c.fillStyle=V; c.strokeStyle=VB; c.lineWidth=6; c.beginPath(); c.ellipse(0,40,64,74,0,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#ffe66d'; c.beginPath(); c.ellipse(0,52,34,56,0,0,2*PI); c.fill();
    /* les jambes repliées, les genoux devant */ for(const g of [-1,1]){ c.fillStyle=V; c.strokeStyle=VB; c.lineWidth=6; c.beginPath(); c.ellipse(g*62,104,34,30,0,0,2*PI); c.fill(); c.stroke(); c.beginPath(); c.ellipse(g*76,138,30,12,0,0,2*PI); c.fill(); c.stroke(); }
    /* la tête, les yeux tout en haut, le grand sourire */ c.fillStyle=V; c.strokeStyle=VB; c.lineWidth=6; c.beginPath(); c.ellipse(0,-58,86,56,0,0,2*PI); c.fill(); c.stroke();
    for(const g of [-1,1]){ const ex=g*42, ey=-112; c.fillStyle=V; c.beginPath(); c.arc(ex,ey,34,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey+3,25,0,2*PI); c.fill(); c.fillStyle='#1f5fa0'; c.beginPath(); c.arc(ex-g*3,ey+6,13,0,2*PI); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(ex-g*3,ey+6,7,0,2*PI); c.fill(); }
    c.fillStyle='#5a1414'; c.beginPath(); c.ellipse(0,-42,48,20,0,0,PI); c.fill(); c.fillStyle='#4aa02c'; for(const [u,v] of [[-50,-70],[52,-64],[-30,18],[40,70]]){ c.beginPath(); c.arc(u,v,7,0,2*PI); c.fill(); }
    /* les bras : les mains tapent sur les genoux, l'une après l'autre */ for(const [g,t] of [[-1,tg],[1,td]]){ const hx=g*64, hy=80-34*t; c.strokeStyle=VB; c.lineWidth=24; c.beginPath(); c.moveTo(g*50,-4); c.quadraticCurveTo(g*96,40,hx,hy); c.stroke(); c.strokeStyle=V; c.lineWidth=17; c.stroke();
      c.fillStyle=V; c.strokeStyle=VB; c.lineWidth=5; c.beginPath(); c.ellipse(hx,hy,22,15,0,0,2*PI); c.fill(); c.stroke();
      if(k>.05&&t<.12){ c.strokeStyle='#f08c00'; c.lineWidth=6; for(const d of [-1,1]){ c.beginPath(); c.moveTo(hx+d*30,hy-6); c.lineTo(hx+d*46,hy-20); c.stroke(); } } }
    c.restore(); }
  function appris(c,T){ FOND5(c); const vifs=[lumGF(T,tEnt-.1,tRevA-.2),lumGF(T,tRegA-.1,tEnt-.2)+lumGF(T,tDesA-.1),lumGF(T,tRevA-.1,tDesA-.2)];
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j), yc=y+h/2; if(vifs[j]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=20; c.lineWidth=12*Math.min(1,vifs[j]); c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); c.restore(); } }
    { const [x,y,w,h]=P5(0); oreilleSO(c,x+w/2+60,y+h/2,1.05,vifs[0]); }
    { const [x,y,w,h]=P5(1), yc=y+h/2; ['T','C','C'].forEach((k,i)=>caseSO(c,k,x+w/2+(i-1)*290,yc,250,{l:Math.max(lumGF(T,tRegA-.1+i*.25,tRegA+.6+i*.25),lumGF(T,tDesA-.1+i*.3,tDesA+.5+i*.3))})); }
    { const [x,y,w,h]=P5(2); margoGenouxSO(c,x+w/2,y+h/2-4,1.0,T,lumGF(T,tRevA-.1,tDesA-.2,.2,.3)); } }

  /* ---------- Ti Margo ---------- */
  const TMD={x:1500,sol:1000,ech:182,ry:-.2}, CACHE={x:-1500,sol:1000,ech:182,ry:0}, TQ2={x:200,sol:1045,ech:150,ry:.3}, APP={x:246,sol:1005,ech:164,ry:.12};
  const WALK0=acc+.05, WALK1=acc+1.1;
  const plein=T=>T>=f||T>=tFinQ&&T<ap?TMD:T>=ap?APP:T>=q2?TQ2:T>=q1?CACHE:T<WALK1?{...TMD,x:mel(1400,TMD.x,passe(T,WALK0,WALK1)),ry:mel(.75,TMD.ry,passe(T,WALK1-.5,WALK1+.2))}:TMD;
  function dessiner(T){ const c=K.fond;
    if(T>=f||(T>=tFinQ&&T<ap)) bravo(c,T); else if(T>=ap) appris(c,T);
    else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) motif(c,T); else if(T>=s1) sons(c,T); else scene0(c,T); }
  /* les mains ouvertes : dans le cadre commun, la main gauche est un poing ; on l'ouvre le temps d'un geste */
  const POING=GESTES.poing, MAIN_PLATE={d:[.05,.03,.03,.05],pz:-1.0,px:0,ppos:[-.13,-.01,.03]};
  function claque(P,T){ let u=1; for(const t of CLAPS) u=Math.min(u,Math.abs(T-t)/.26); u=Math.min(1,u); const x=.13+.46*u;
    GESTES.poing=MAIN_PLATE; P.gesteD='ouverte'; P.md.set(x,1.98,.9); P.mg.set(-x,1.98,.9); P.cd.set(.74,1.6,.36); P.cg.set(-.74,1.6,.36); P.tetY=.18; P.regY=.2; P.jaw=.3; }
  const pres=(T,L)=>L.some(t=>T>t-.75&&T<t+.45);
  /* les mains sur les oreilles (ou ouvertes derrière les oreilles : « j'ouvre grand les oreilles ») */
  function oreillesTM(P,k){ GESTES.poing=MAIN_PLATE; P.gesteD='ouverte'; P.md.set(.92+.1*k,2.65,.15-.2*k); P.mg.set(-.92-.1*k,2.65,.15-.2*k); P.cd.set(1.02,2.35,.05); P.cg.set(-1.02,2.35,.05); }

  /* ---------- la carte : les mêmes dessins, écrits en SVG ---------- */
  const svgCase=k=>{ const c=toileSvgSO(); caseSO(c,k,0,0,200); return `<svg width="330" height="222" viewBox="-165 -111 330 222" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const svgCarte=i=>{ const c=toileSvgSO(); carteSO(c,i,0,0,396,196); return `<svg width="410" height="222" viewBox="-205 -111 410 222" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:q2,choix:CH1.map((k,i)=>[svgCase(k),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:tFinQ,choix:[0,1,2].map(i=>[svgCarte(i),cq2[i]])})];
  /* la miniature : la bande de papier, tambour, cymbale, cymbale, deux fois (la règle de 02 ; rien ne donne une réponse) */
  const cm=toileSvgSO(); cm.fillStyle='#fffaf0'; cm.fillRect(30,150,940,260); K02.forEach((k,i)=>caseSO(cm,k,105+i*158,280,142));
  miniPaysageGS(outils,s2+9,`Écoute bien${NBSP}!<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><clipPath id="cadreSO"><rect width="1000" height="560" rx="36"/></clipPath><g clip-path="url(#cadreSO)"><rect width="1000" height="560" fill="#3a1f66"/>${cm.svg()}</g></svg></div>`);
  const J=jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFinQ]],f,plein,
    geste:(P,T,g)=>{ GESTES.poing=POING; if(window.MINI) return false; if(T>=f) return false;
      if(T>=ap){ g.pouce(); return true; }
      if(T>=tFinQ){ g.fier(); P.jaw=.6; return true; }
      if(T>=q2){ if(pres(T,CLAPS)){ claque(P,T); return true; } if(T>=tMains2-.6&&T<tMains2+1.1){ GESTES.poing=MAIN_PLATE; P.gesteD='ouverte'; P.md.set(.98,2.62,.5); P.mg.set(-.98,2.62,.5); P.cd.set(.82,1.8,.2); P.cg.set(-.82,1.8,.2); P.jaw=.55; return true; } return false; }
      if(T>=q1) return false;
      if(T<s1){ if(T<WALK1){ if(T>=WALK0) marcher((T-WALK0)*1.15,P); g.salut(Math.max(0,T-acc),WALK1-acc+.3); return true; }
        if(T>=tBoum0-.35&&T<tTch0+1.0){ oreillesTM(P,0); P.jaw=.1; P.paupiere=-1.3; P.tetZ=.08*Math.sin(T*7); return true; }
        if(T>=tFerme-.15&&T<tOuvre-.15){ g.ouvre(); P.paupiere=1.55; P.jaw=.2; return true; }
        if(T>=tOuvre-.15&&T<tOr0+1.3){ oreillesTM(P,1); P.jaw=.6; P.paupiere=-1.25; return true; }
        if(T>=tMou0-.2&&T<tBatt+.8){ g.montre(); return true; } return false; }
      if(T<s2){ if((T>=tDes1-.2&&T<tTam1b+1.2)||(T>=tDes1b-.2&&T<tCym1b+1.2)){ g.montre(); return true; } return false; }
      return false; }});
  return { clips,FIN,titre:'Les sons du batteur',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tFinQ,ap,f],question:questions[0],questions,
    jouer:(P,T,cam)=>{ GESTES.poing=POING; J(P,T,cam); } };
};
