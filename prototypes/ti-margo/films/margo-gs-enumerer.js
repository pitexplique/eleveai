/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 67 : « Les étoiles de mer collées » (micro gs_quantite_enumerer), 25/12/2026.
   Script validé par Frédéric le 25/12 : manim/SCRIPTS-ti-margo-16-sans-video.md § 02 (short). Voix : manim/voix/margo-gs-enumerer-short.json.
   Tout le film en PLEIN ÉCRAN, au bord de la mer : un grand rocher gris, sept étoiles de mer COLLÉES dessus (elles ne bougent jamais), bien séparées.
   Question : « je pose un petit caillou à côté de chaque étoile que je compte » : un caillou blanc se pose à côté de chacune, l'une après l'autre
   (sans numéro) ; trois ardoises pendues à une poutre de bois, A 7, B 6, C 8 (le chiffre à son mot) → A.
   Réponse : les cailloux s'allument ; « un, deux… sept » : chaque étoile s'allume à son mot, la bulle (dans le ciel, au-dessus du rocher) monte 1 → 7 ;
   puis un petit crabe arrive sur le haut du rocher, à droite, et lève sa pince pour dire bonjour.
   Ceinture blanche. Compte à rebours 10 s. Fin : « C'est fini. À bientôt ! », l'écran s'assombrit. Suffixe des dessins locaux : ET.
   ============================================================ */
FILMS['enumerer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.625,'01-question':17.745,'01b-reponse':14.19,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tRocher0=m0('rocher'), tEtoiles0=m0('étoiles'), tCollees0=m0('collées'), tBouger0=m0('bouger');
  const mq=m('01-question'), tPose=mq('pose'), tCaillou=mq('caillou'), tCompteQ=mq('compte'), noms=[mq('sept'),mq('six'),mq('huit')];
  const mr=m('01b-reponse'), tCaillouR=mr('caillou'), tEtoileR=mr('étoile'), tN=[mr('un',2),mr('deux'),mr('trois'),mr('quatre'),mr('cinq'),mr('six'),mr('sept')], tSept2=mr('sept',2), tCrabe=mr('crabe'), tBonjour=mr('bonjour');
  const finTitre=tRocher0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function lueurET(c,x,y,r,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.6*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }

  /* ---------- une étoile de mer, cinq bras arrondis : (x, y) = le centre, r = la longueur d'un bras ---------- */
  const COUL={orange:['#ff922b','#a84300','#ffc078'],rouge:['#f03e3e','#8f1111','#ffa8a8'],violet:['#9775fa','#4a2aa8','#d0bfff']};
  function etoileET(c,x,y,r,coul,a=0,cpt=0){ const [k,b,p]=COUL[coul]; c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round';
    const ch=d=>{ for(let i=0;i<10;i++){ const an=-PI/2+i*PI/5, rr=i%2?r*.42:r; const px=Math.cos(an)*rr, py=Math.sin(an)*rr; i?d.lineTo(px,py):d.moveTo(px,py); } d.closePath(); };
    if(cpt>.01){ c.save(); c.globalAlpha*=Math.min(1,cpt); c.lineWidth=12; c.strokeStyle='#e8590c'; c.beginPath(); c.arc(0,0,r*1.1,0,7); c.stroke(); c.lineWidth=6; c.strokeStyle='#ffd43b'; c.stroke(); c.restore(); }
    c.save(); c.lineJoin='round'; c.lineWidth=r*.3; c.strokeStyle=b; c.beginPath(); ch(c); c.stroke(); c.lineWidth=r*.22; c.strokeStyle=k; c.stroke(); c.fillStyle=k; c.fill(); c.restore();
    c.fillStyle=p; for(let i=0;i<5;i++){ const an=-PI/2+i*2*PI/5; for(const u of [.3,.55,.78]){ c.beginPath(); c.arc(Math.cos(an)*r*u,Math.sin(an)*r*u,r*.06,0,7); c.fill(); } } forme(c,p,null,0,ell(0,0,r*.12)); c.restore(); }
  /* un petit caillou blanc ; z = il arrive */
  function caillouET(c,x,y,z=1){ if(z<=0) return; const k=z; c.save(); c.translate(x,y); c.scale(k,k); forme(c,'rgba(0,0,0,.2)',null,0,ell(3,10,24,9)); forme(c,'#f1f3f5','#868e96',3.5,ell(0,0,24,17,-.2)); forme(c,'#fff',null,0,ell(-7,-6,8,4,-.3)); c.restore(); }
  /* le petit crabe rouge, vu de face : (x, y) = le bas des pattes ; pas = il marche de côté ; pince = il lève la pince droite (0 → 1) */
  function crabeET(c,x,y,s,{pas=-1,pince=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
    for(const g of [-1,1]) for(let k=0;k<3;k++){ const ph=pas<0?0:Math.sin(pas*2*PI+k+g)*8; c.strokeStyle='#c92a2a'; c.lineWidth=7; c.beginPath(); c.moveTo(g*30,-34+k*8); c.lineTo(g*(58+k*6),-50+k*10+ph); c.lineTo(g*(66+k*8),-2+ph*.5); c.stroke(); }
    forme(c,'#f03e3e','#8f1111',4,ell(0,-44,52,32));
    for(const g of [-1,1]){ const lv=g>0?pince:0; c.save(); c.translate(g*52,-60); c.rotate(g*(.6+lv*.5));   /* 25/12 relecture 67 n°4 : pinces tournées vers l'EXTÉRIEUR, à ≥ 45 px des yeux ; le salut lève la pince droite sur le côté, jamais devant la tête */ c.strokeStyle='#c92a2a'; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(g*16,-30); c.stroke(); c.translate(g*16,-36); forme(c,'#f03e3e','#8f1111',3.5,d=>{ d.moveTo(0,8); d.quadraticCurveTo(g*-22,-10,-g*4,-28); d.lineTo(g*4,-12); d.lineTo(g*14,-26); d.quadraticCurveTo(g*20,-2,0,8); d.closePath(); }); c.restore(); }
    for(const g of [-1,1]){ c.strokeStyle='#8f1111'; c.lineWidth=5; c.beginPath(); c.moveTo(g*14,-70); c.lineTo(g*18,-92); c.stroke(); forme(c,'#fff','#212529',2.5,ell(g*18,-98,10)); forme(c,'#212529',null,0,ell(g*19,-97,5)); }
    c.strokeStyle='#8f1111'; c.lineWidth=3.5; c.beginPath(); c.arc(0,-46,14,.3,PI-.3); c.stroke(); c.restore(); }

  /* ---------- le bord de mer : le ciel, la mer, le grand rocher, le sable ; une poutre de bois sur deux poteaux, en haut ---------- */
  const HORIZON=380, ROCHER=[[60,950],[40,700],[120,520],[330,470],[620,462],[880,480],[1010,560],[1030,780],[990,950]];
  const MER=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HORIZON); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,HORIZON+4);
    c.fillStyle='#fff'; for(const [x,y,s] of [[367,335,.4],[715,335,.4]])   /* les nuages entre les pastilles, loin d'elles */{ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } }
    g=c.createLinearGradient(0,HORIZON,0,1100); g.addColorStop(0,'#339af0'); g.addColorStop(1,'#1c7ed6'); c.fillStyle=g; c.fillRect(0,HORIZON,1080,1100-HORIZON);
    c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=4; for(const [x,y,w] of [[160,420,140],[900,410,120],[540,440,180]]){ c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x,y-10,x+w/2,y); c.stroke(); }
    /* le sable */ forme(c,'#ffe8a3','#e0b84f',4,d=>{ d.moveTo(-10,1040); d.quadraticCurveTo(540,960,1090,1020); d.lineTo(1090,1930); d.lineTo(-10,1930); d.closePath(); });
    c.fillStyle='rgba(224,184,79,.5)'; for(let i=0;i<80;i++){ c.beginPath(); c.arc((i*233)%1080,1080+(i*397)%840,3,0,7); c.fill(); }
    for(const [x,y] of [[985,1760],[975,1880]]){ forme(c,'#fff4e6','#c9a27a',3,d=>{ d.moveTo(x-26,y); d.quadraticCurveTo(x,y-40,x+26,y); d.closePath(); }); }
    /* le grand rocher gris */ forme(c,'rgba(0,0,0,.18)',null,0,ell(540,975,520,40));
    forme(c,'#adb5bd','#495057',6,d=>{ d.moveTo(...ROCHER[0]); for(let i=1;i<ROCHER.length;i++){ const [x0,y0]=ROCHER[i-1], [x1,y1]=ROCHER[i]; d.quadraticCurveTo(x0,y0,(x0+x1)/2,(y0+y1)/2); } d.lineTo(...ROCHER[ROCHER.length-1]); d.closePath(); });
    c.fillStyle='rgba(73,80,87,.18)'; for(const [x,y,rx,ry] of [[250,690,60,26],[720,700,80,30],[480,900,70,24],[900,760,40,60]]){ c.beginPath(); c.ellipse(x,y,rx,ry,.2,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(420,520,180,26,-.05,0,7); c.fill();
    /* l'écume au pied du rocher */ c.strokeStyle='#fff'; c.lineWidth=6; for(const x of [100,300,520,740,950]){ c.beginPath(); c.arc(x,968,30,PI*1.05,PI*1.95); c.stroke(); }
    /* la poutre et ses deux poteaux */ for(const x of [-6,1052]) forme(c,'#8b5a2b','#5c3317',5,boite(x,-10,34,HORIZON+60,6)); forme(c,'#8b5a2b','#5c3317',5,boite(-20,26,1120,30,8)); },true);

  /* ---------- les sept étoiles, collées au rocher (l'ordre où on compte : en haut de gauche à droite, puis en bas) ; et leurs cailloux ---------- */
  /* 25/12 relecture 67 n°3 : la voix dit « un petit caillou À CÔTÉ de chaque étoile » : chaque caillou est posé juste SOUS son étoile, hors de son anneau ;
     deux rangées décalées (4 en haut, 3 en bas, entre les cailloux du haut) ; étoiles de 144 px (≈ 13 % de la largeur) */
  const ET=[[208,593,'orange',.1],[434,593,'rouge',-.2],[660,593,'violet',.3],[882,593,'orange',-.1],[318,782,'violet',.2],[545,782,'orange',-.3],[772,782,'rouge',0]], RE=72;
  const CA=ET.map(([x,y])=>[x,y+RE*1.1+30]);   /* le caillou À CÔTÉ de son étoile, juste en dessous : à qui il appartient se voit */
  const BUL=[250,1092], CRABE={x:690,y:1875,s:1.2} /* le crabe arrive SUR LE SABLE, par la droite, et salue les étoiles */, DEPC=1250;

  /* ---------- les ardoises (pendues à la poutre) ---------- */
  const AW=240, AH=140, XS=[190,540,890], YS=150;
  function ardoiseET(c,x,y,n,{z=1,l=0,pale=0}={}){ if(z<=0) return; c.save(); c.strokeStyle='#5c3317'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*AW*.32,50); c.lineTo(x+g*AW*.32,y-AH/2+8); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-AW/2-4,-AH/2-4,AW+8,AH+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-AW/2,-AH/2,AW,AH,14)); forme(c,'#2f3e46','#1d262b',3,boite(-AW/2+15,-AH/2+15,AW-30,AH-30,8));
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*AW*.32,-AH/2+8,5));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 100px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,5); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-AW/2-3,-AH/2-3,AW+6,AH+6,15); c.fill(); }
    c.restore(); }
  const ardoiseSvgET=n=>`<svg width="330" height="186" viewBox="0 0 330 186" style="display:block"><rect x="50" y="8" width="230" height="170" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="65" y="23" width="200" height="140" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="99" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="112" fill="#fff">${n}</text></svg>`;
  const ANCRES=XS.map(x=>({type:'rectangle',x,y:YS,t:AW,r:AW/AH})), O={dirs:[PI/2,PI/2,PI/2]};

  function dessiner(T){ const c=K.fond; MER(c);
    const enQ=T>=q, enR=T>=r, fini=T>=f;
    const l0=!enQ?Math.max(lumGF(T,tEtoiles0-.1,tCollees0+1.2)):0, tous=enR&&!fini?lumGF(T,tSept2-.1,tSept2+1.3):0;
    ET.forEach(([x,y],i)=>lueurET(c,x,y,RE*1.5,Math.max(l0,tous,enR&&!fini?lumGF(T,tN[i]-.08,tN[i]+.8):0)));
    /* les cailloux : posés pendant « je pose un petit caillou… que je compte », un toutes les 0,4 s ; ils s'allument à « un caillou pour chaque étoile » */
    const lc=enR&&!fini?lumGF(T,tCaillouR-.1,tEtoileR+1):0;
    ET.forEach(([x,y,co,a],i)=>etoileET(c,x,y,RE,co,a,enR&&!fini?passe(T,tN[i]-.08,tN[i]+.12):0));
    if(enQ&&!fini) CA.forEach(([x,y],i)=>{ const t=tPose+.25+i*.42; lueurET(c,x,y,40,lc); caillouET(c,x,y,1.05*(enR?1:T<t?0:zoom(T,t,.3))); });
    if(enR&&!fini){ let n=0; tN.forEach((t,k)=>{ if(T>=t) n=k+1; }); if(n) bulleNbGS(c,...BUL,n,{r:44,z:zoom(T,tN[n-1],.3),lueur:tous});
      /* le petit crabe : il arrive à « crabe » sur le sable, lève la pince à « bonjour » */
      if(T>=tCrabe-1.1){ const u=passe(T,tCrabe-1.1,tCrabe+.2); crabeET(c,mel(DEPC,CRABE.x,u),CRABE.y,CRABE.s,{pas:u<1?T*2.4:-1,pince:lumGF(T,tBonjour-.2,1e9,.3)}); } }
    if(enQ&&!fini){ const [,,L,tOk,bonne]=K.Qs[0];
      XS.forEach((x,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseET(c,x,YS,T>=noms[k]?[7,6,8][k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale}); });
      K.pastilles(c,T,0,ANCRES,O); } }

  /* ---------- Ti Margo : les gestes du socle (corrigés le 23/12), debout sur le sable ---------- */
  const GRAND={x:330,sol:1790,ech:200,ry:.05}, PETIT={x:160,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  function jouer(P,T,cam){ const g=gestes(P,T), pl=plein(T), enQ=T>=q&&T<f; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T<acc+1.4) g.salut(T-acc,1.4); else if(enQ) T<r?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=-1.2; scene.taille=.6; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.76; cam.d=9.2; cam.e=.04; } }

  /* ---------- la carte : les mêmes ardoises ---------- */
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:f,choix:[7,6,8].map((n,i)=>[ardoiseSvgET(n),noms[i]])});
  /* la miniature : UNE grande étoile de mer sur le rocher, son caillou à côté, et un « ? » (le nombre d'étoiles ne se voit pas) */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(-40,-420); MER(c); c.restore();
    etoileET(c,430,300,170,'orange',.1); c.save(); c.translate(690,390); c.scale(2,2); caillouET(c,0,0,1); c.restore(); demandeCT(c,820,150,66,1); }
  miniShortGS(outils,q-.3,`Combien d'étoiles${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  return { clips,FIN,titre:'Les étoiles de mer collées',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,jouer };
};
