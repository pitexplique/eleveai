/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 63 : « L'eau de pluie du merle » (micro gs_contenance_ranger), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 63. Voix : manim/voix/margo-gs-contenance-ranger-short.json.
   Tout le film en PLEIN ÉCRAN, au jardin, sous une petite pluie. Trois pots PAREILS (même forme, même taille, posés sur le même muret),
   en verre, vus de côté : on voit l'eau (bleu clair) monter dedans ; chaque pot a sa couleur franche (bord, col et pied) : jaune, rouge, bleu.
   Le verre est peint opaque (pâle) : le halo d'or reste AUTOUR du pot, il ne teinte jamais l'eau.
   00 : les gouttes tombent DANS les pots (« Toc, toc » : deux grosses gouttes, deux ronds dans l'eau) ; l'eau monte, puis la pluie s'arrête.
   Question : le merle (noir, bec jaune-orangé, de profil, debout) arrive par la droite et se pose sur la branche, au-dessus du pot du milieu.
   A le pot jaune (presque plein), B le pot rouge (à moitié), C le pot bleu (un peu) → A.
   Réponse : le merle descend de la branche (au-dessus des pots, jamais devant eux), se pose sur le bord du pot jaune et boit (glou, glou).
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['contenance-ranger']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.7,'01-question':14.76,'01b-reponse':12.81,'02-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YM=800, XP=[240,540,840], WP=190, HP=250, BAS=22, COL=34, NIVP=[178,97,39], COULP=['jaune','rouge','bleu'];
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tPots0=m0('pots'), tPluie=m0('pluie'), tToc1=m0('Toc'), tToc2=m0('toc'), tPots2=m0('pots',2), tPar0=m0('pareils');
  const mq=m('01-question'), tMerleQ=mq('merle'), tRemp=mq('rempli'), noms=['jaune','rouge','bleu'].map(w=>mq(w));
  const mr=m('01b-reponse'), tAR=mr('A'), tJauR=mr('jaune'), tHautR=mr('haut'), tRemR=mr('rempli'), tRouR=mr('rouge'), tBleR=mr('bleu'), tMerleR=mr('merle'), tBoit=mr('boit'), tGlou=[mr('glou'),mr('glou',2)];
  const finTitre=tPots0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- outils de dessin (suffixe PM) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);

  /* ---------- un pot en verre, vu de côté : pied en (x, yb) ; niv = la hauteur de l'eau au-dessus du pied coloré ----------
     l = halo (autour du pot seulement) ; haut = le haut de l'eau brille ; ride = un rond dans l'eau (0 → 1) */
  const cheminP=d=>{ d.moveTo(-WP/2,-HP); d.lineTo(-WP/2,-24); d.quadraticCurveTo(-WP/2,0,-WP/2+24,0); d.lineTo(WP/2-24,0); d.quadraticCurveTo(WP/2,0,WP/2,-24); d.lineTo(WP/2,-HP); d.closePath(); };
  const surfaceP=(yb,niv)=>yb-BAS-niv;
  function potPM(c,x,yb,coul,niv,{l=0,haut=0,ride=0,devant=null}={}){ const [k,b]=COUL_GF[coul]; c.save(); c.translate(x,yb); c.lineJoin='round';
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); cheminP(c); c.stroke(); c.restore(); }
    forme(c,'rgba(60,40,20,.22)',null,0,ell(8,2,WP/2+10,9));
    forme(c,'#e3eef4',null,0,cheminP);
    if(niv>0){ const ys=-BAS-niv; c.save(); c.beginPath(); cheminP(c); c.clip(); c.fillStyle='#74c0fc'; c.fillRect(-WP,ys,2*WP,niv+BAS); c.fillStyle='rgba(28,126,214,.16)'; c.fillRect(WP/2-46,ys,46,niv+BAS); c.restore();
      forme(c,'#a5d8ff','#1c7ed6',3,ell(0,ys,WP/2-6,12));
      if(ride>0&&ride<1){ c.save(); c.globalAlpha=1-ride; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.ellipse(-10,ys,14+50*ride,4+8*ride,0,0,7); c.stroke(); c.restore(); }
      if(haut>.01){ c.save(); c.globalAlpha=Math.min(1,haut); c.shadowColor='#ff9d00'; c.shadowBlur=18; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-WP/2+14,ys); c.lineTo(WP/2-14,ys); c.stroke(); c.restore(); } }
    if(devant) devant(c);
    /* le pied et le col, de la couleur du pot ; le contour ; les reflets */
    c.save(); c.beginPath(); cheminP(c); c.clip(); c.fillStyle=k; c.fillRect(-WP,-BAS,2*WP,BAS+2); c.fillRect(-WP,-HP,2*WP,COL); c.restore();
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineCap='round'; c.lineWidth=11; c.beginPath(); c.moveTo(-WP/2+22,-HP+COL+18); c.lineTo(-WP/2+22,-BAS-18); c.stroke();
    c.strokeStyle=b; c.lineWidth=4; c.beginPath(); c.moveTo(-WP/2,-HP+COL); c.lineTo(WP/2,-HP+COL); c.moveTo(-WP/2,-BAS); c.lineTo(WP/2,-BAS); c.stroke();
    forme(c,null,b,8,cheminP); forme(c,'rgba(255,255,255,.35)',b,5,ell(0,-HP,WP/2,10));
    c.restore(); }

  /* ---------- le merle (noir, bec jaune-orangé, cercle jaune autour de l'œil), de profil ----------
     (x, y) = ses pattes ; dir = -1 tourné vers la gauche ; vol 0 → 1 : ailes ouvertes qui battent ; boit 0 → 1 : il penche tout le corps en avant
     (au plus 43°, queue relevée, jamais tête en bas), le cou reste COURT ; la tête reste au ras de l'ouverture, seul le bec plonge ; renvoie le bout du bec */
  function merlePM(c,x,y,s,{dir=-1,vol=0,T=0,boit=0}={}){ const be=.75*boit, co=Math.cos(be), si=Math.sin(be), R=([u,v])=>[u*co-v*si,u*si+v*co];
    const dip=[2*boit,5*boit*boit], H=(([u,v])=>[u+dip[0],v+dip[1]])(R([32,-66])), hr=be*1.6;   /* hr : la tête tourne, le bec pique vers le bas */
    c.save(); c.translate(x,y); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
    if(vol<.5){ c.strokeStyle='#f59f00'; c.lineWidth=4; for(const u of [-6,6]){ c.beginPath(); c.moveTo(u,-14); c.lineTo(u,0); c.moveTo(u,0); c.lineTo(u+8,0); c.stroke(); } }
    c.save(); c.rotate(be);
    forme(c,'#212529','#000',2,d=>{ d.moveTo(-30,-36); d.lineTo(-80,-58); d.lineTo(-72,-28); d.closePath(); });
    forme(c,'#212529','#000',2,ell(0,-40,38,26,-.15));
    if(vol>.02){ const b=Math.sin(T*16)*28*vol; forme(c,'#343a40','#000',2,d=>{ d.moveTo(-26,-46); d.quadraticCurveTo(-66,-84-b,-52,-116-b); d.quadraticCurveTo(-6,-96-b*.6,14,-48); d.closePath(); });   /* une aile large, plumes vers l'arrière */ }
    else forme(c,'#343a40','#000',2,ell(-8,-42,28,14,-.25));
    c.restore();
    /* le cou (court) et la tête */
    const N=R([22,-54]); c.strokeStyle='#212529'; c.lineWidth=26; c.beginPath(); c.moveTo(...N); c.lineTo(...H); c.stroke();
    c.save(); c.translate(...H); c.rotate(hr);
    forme(c,'#212529','#000',2,ell(0,0,20));
    forme(c,'#ffa94d','#d9480f',2,d=>{ d.moveTo(15,-6); d.lineTo(40,2); d.lineTo(15,8); d.closePath(); });
    c.strokeStyle='#fcc419'; c.lineWidth=3; c.beginPath(); c.arc(4,-4,6,0,7); c.stroke(); forme(c,'#fff',null,0,ell(5,-4,2.6)); c.restore();
    c.restore();
    const bt=(([u,v])=>[H[0]+u,H[1]+v])((([u,v])=>[u*Math.cos(hr)-v*Math.sin(hr),u*Math.sin(hr)+v*Math.cos(hr)])([40,2]));
    return [x+bt[0]*s*dir,y+bt[1]*s]; }

  /* ---------- le jardin ---------- */
  const BR0=[1040,346], BR1=[500,306], yBr=x=>mel(BR0[1],BR1[1],(x-BR0[0])/(BR1[0]-BR0[0]))-13;   /* le dessus de la branche */
  const CIEL=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,800); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,820); },true);
  const GRIS=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,800); g.addColorStop(0,'#868e96'); g.addColorStop(1,'#ced4da'); c.fillStyle=g; c.fillRect(0,0,1080,820); },true);
  const JARDIN=decorGF(c=>{ /* les collines au loin */ forme(c,'#8ce99a',null,0,d=>{ d.moveTo(0,700); d.quadraticCurveTo(300,600,620,680); d.quadraticCurveTo(860,610,1080,660); d.lineTo(1080,820); d.lineTo(0,820); d.closePath(); });
    forme(c,'#69db7c',null,0,d=>{ d.moveTo(0,760); d.quadraticCurveTo(400,700,1080,750); d.lineTo(1080,820); d.lineTo(0,820); d.closePath(); });
    /* le tronc, à DROITE, et la branche qui avance vers la gauche */ forme(c,'#8b5a2b','#5c3317',5,d=>{ d.moveTo(1100,0); d.lineTo(1002,0); d.quadraticCurveTo(1016,400,996,800); d.lineTo(1100,800); d.closePath(); });
    c.strokeStyle='#5c3317'; c.lineWidth=3; for(const y of [120,300,520,680]){ c.beginPath(); c.moveTo(1066,y); c.quadraticCurveTo(1046,y+20,1058,y+50); c.stroke(); }
    c.lineCap='round'; c.strokeStyle='#5c3317'; c.lineWidth=32; c.beginPath(); c.moveTo(...BR0); c.lineTo(...BR1); c.stroke(); c.strokeStyle='#8b5a2b'; c.lineWidth=24; c.stroke();
    /* les feuilles : au-dessus de la branche, à droite (loin de la place du merle et de ses chemins) */
    for(const [u,v,rx,ry,a] of [[970,250,70,40,.3],[880,230,64,36,-.2],[790,262,60,32,.1],[930,300,46,26,-.4],[715,280,40,22,.3],[1020,210,60,40,-.1]]){ forme(c,'#2f9e44','#1b6e2d',4,ell(u,v,rx,ry,a)); forme(c,'rgba(255,255,255,.18)',null,0,ell(u-rx*.3,v-ry*.3,rx*.35,ry*.25,a)); }
    /* le muret : lisse, un chaperon de pierre ; l'herbe du jardin devant */
    forme(c,'#e9c98f','#a87a3a',5,boite(-10,YM,1100,200,0)); forme(c,'#d6b06a','#a87a3a',5,boite(-10,YM-2,1100,22,4));
    for(const [u,v,w,h] of [[20,870,90,50],[980,880,90,46],[30,940,70,40]]) forme(c,'rgba(168,122,58,.25)',null,0,boite(u,v,w,h,10));
    let g=c.createLinearGradient(0,1000,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,1000,1080,920); c.fillStyle='#40c057'; c.fillRect(0,996,1080,8);
    c.strokeStyle='rgba(43,138,62,.5)'; c.lineWidth=4; for(let i=0;i<90;i++){ const u=(i*397)%1080, v=1030+(i*263)%880; c.beginPath(); c.moveTo(u,v); c.lineTo(u-6,v-18); c.moveTo(u,v); c.lineTo(u+7,v-16); c.stroke(); }
    /* des fleurs dans l'herbe, à droite (loin de Ti Margo) */ for(const [u,v,k] of [[900,1820,'#ff8fc0'],[1000,1720,'#ffd43b'],[820,1880,'#fff']]){ for(let p=0;p<5;p++){ const a=p*1.2566; forme(c,k,'rgba(0,0,0,.25)',2,ell(u+Math.cos(a)*14,v+Math.sin(a)*14,12)); } forme(c,'#fab005',null,0,ell(u,v,8)); } },true);
  /* les nuages : gris pendant la pluie, blancs après */
  function nuagesPM(c,pl){ for(const [x,y,s] of [[250,92,.9],[800,86,.85],[520,150,.6]]){ c.fillStyle=`rgb(${Math.round(mel(255,173,pl))},${Math.round(mel(255,181,pl))},${Math.round(mel(255,189,pl))})`;
    for(const [dx,dy,rr] of [[-80,10,46],[-24,-18,64],[48,-4,54],[100,16,36]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-126*s,y+6*s,256*s,48*s,24*s); c.fill(); } }

  /* ---------- la pluie : des gouttes qui tombent ; au-dessus d'un pot elles finissent DANS l'eau (ou sur le col) ---------- */
  const niveauP=(i,T)=>NIVP[i]*(T>=q?1:passe(T,acc+1.3,tPar0-.2));
  const pluie=T=>1-passe(T,q-.7,q+.5);
  function fond(x,T){ for(let i=0;i<3;i++){ const d=Math.abs(x-XP[i]); if(d<WP/2-12) return surfaceP(YM,niveauP(i,T)); if(d<WP/2+6) return YM-HP-4; } return 1990; }
  function gouttesPM(c,T){ const pl=pluie(T); if(pl<=.01) return; c.save(); c.globalAlpha=pl*.85; c.strokeStyle='#a5d8ff'; c.lineWidth=4; c.lineCap='round';
    for(let i=0;i<70;i++){ const x=(i*157+37)%1080, v=900+(i*53)%400, L=2100, y=((T*v+i*311)%L)-100, y0=fond(x,T); if(y>y0||y<-40) continue; c.beginPath(); c.moveTo(x,Math.max(-40,y-34)); c.lineTo(x,y); c.stroke(); }
    c.restore(); }
  /* « Toc, toc » : deux grosses gouttes, dans le pot jaune puis dans le pot bleu, un rond dans l'eau au mot */
  const TOC=[[tToc1,0],[tToc2,2]];
  function grosseGoutte(c,T){ for(const [t,i] of TOC){ const u=entreE(T,t-.45,t); if(u<=0||u>=1) continue; const ys=surfaceP(YM,niveauP(i,t)), y=mel(140,ys-14,u*u);
    const X=XP[i]-10; forme(c,'#d0ebff','#1c7ed6',4,d=>{ d.moveTo(X,y-26); d.quadraticCurveTo(X+17,y+2,X,y+14); d.quadraticCurveTo(X-17,y+2,X,y-26); d.closePath(); }); } }
  const ride=(i,T)=>{ for(const [t,k] of TOC) if(k===i&&T>=t&&T<t+.9) return (T-t)/.9; return 0; };

  /* ---------- le merle : il arrive sur la branche (question), puis descend sur le bord du pot jaune et boit (réponse) ---------- */
  const SM=1.2, SUR_BR=[560,yBr(560)+1], SUR_POT=[300,YM-HP];
  const VOL1=[q+.7,q+2.3], VOL2=[tMerleR-1.25,tMerleR+.05];
  const bez=(a,b,cc,u)=>[mel(mel(a[0],cc[0],u),mel(cc[0],b[0],u),u),mel(mel(a[1],cc[1],u),mel(cc[1],b[1],u),u)];
  function etatMerle(T){ if(T<VOL1[0]) return null;
    if(T<VOL1[1]){ const u=entreE(T,VOL1[0],VOL1[1]), e=douxE(u); return {p:bez([-120,190],SUR_BR,[320,200],e),dir:1,vol:1-passe(T,VOL1[1]-.2,VOL1[1]),boit:0}; }
    if(T<VOL2[0]) return {p:SUR_BR,vol:0,boit:0,hoche:1,dir:1};   /* posé comme il est arrivé, tourné vers l'arbre ; il se retourne en s'envolant */
    if(T<VOL2[1]){ const u=douxE(entreE(T,VOL2[0],VOL2[1])); return {p:bez(SUR_BR,SUR_POT,[360,160],u),vol:Math.min(1,u*6,(1-u)*6),boit:0}; }   /* il MONTE d'abord au-dessus de la branche (corps et queue à 24 px au moins du bois), puis descend vers le pot jaune */
    /* il boit : il se penche au mot « boit », puis à chaque « glou » */
    const dips=[tBoit,...tGlou].map(t=>Math.sin(PI*entreE(T,t-.2,t+.35))), base=passe(T,tBoit-.3,tBoit)*.55;
    return {p:SUR_POT,vol:0,boit:Math.min(1,base+.45*Math.max(...dips))}; }

  /* ---------- le film ---------- */
  const ANCRES=XP.map(x=>({type:'rectangle',x,y:690,t:WP,r:WP/280}));   /* le pot et le haut du muret : la pastille va juste sous le chaperon, loin de tout trait */
  function dessiner(T){ const c=K.fond, pl=pluie(T); CIEL(c); if(pl>.01){ c.save(); c.globalAlpha=pl; GRIS(c); c.restore(); } nuagesPM(c,pl); JARDIN(c);
    const enQ=T>=q, enR=T>=r, lt=T<q?lumGF(T,tPar0-.15,tPar0+1.4):0, lpots=T<q?lumGF(T,tPots0-.1,tPots0+1.1):0;
    const lq=enQ&&!enR?noms.map(t=>lumGF(T,t-.1,t+1.05)):[0,0,0];
    const lr=enR?[lumGF(T,tAR-.08,tRouR-.4),lumGF(T,tRouR-.1,tRouR+1.3),lumGF(T,tBleR-.1,tBleR+1.3)]:[0,0,0];
    const lh=enR?[lumGF(T,tJauR-.1,tRemR+.8),lumGF(T,tRouR-.1,tRouR+1.1),lumGF(T,tBleR-.1,tBleR+1.1)]:[0,0,0];
    const M=etatMerle(T), surPot=M&&M.p===SUR_POT;
    XP.forEach((x,i)=>potPM(c,x,YM,COULP[i],niveauP(i,T),{l:Math.max(lt,lpots*.6,lq[i],lr[i]),haut:lh[i],ride:ride(i,T)}));
    gouttesPM(c,T); grosseGoutte(c,T);
    if(M){ const hoche=M.hoche?Math.sin(T*3)*2:0;
      /* il boit : la tête reste au-dessus de l'ouverture ; le bout du bec qui entre dans le pot est caché par la paroi de devant (sous la lèvre avant) */
      c.save(); if(surPot){ const X0=XP[0]-WP/2+6, X1=XP[0]+WP/2-6, Y0=YM-HP; c.beginPath(); c.rect(0,0,1080,1920); c.moveTo(X0,Y0); for(let x=X0;x<=X1;x+=4) c.lineTo(x,Y0+10*Math.sqrt(Math.max(0,1-((x-XP[0])/(WP/2))**2))); c.lineTo(X1,Y0); c.lineTo(X1,YM); c.lineTo(X0,YM); c.closePath(); c.clip('evenodd'); }
      merlePM(c,M.p[0],M.p[1]+hoche,SM,{dir:M.dir||-1,vol:M.vol,T,boit:M.boit}); c.restore(); }
    if(enQ&&T<f) K.pastilles(c,T,0,ANCRES,{dirs:[PI/2,PI/2,PI/2]}); }

  /* ---------- la carte : les mêmes pots ---------- */
  const css=document.createElement('style'), [CW,CH]=[330,186];
  const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=CW*2; u.height=CH*2; const d=u.getContext('2d'); d.scale(2,2); dessin(d); css.textContent+=`.${id}{display:block;width:${CW}px;height:${CH}px;background:url(${u.toDataURL('image/png')}) center/${CW}px ${CH}px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE=XP.map((_,i)=>puce(d=>{ d.translate(CW/2,CH/2+HP*.7/2); d.scale(.7,.7); potPM(d,0,0,COULP[i],NIVP[i]); },'pmQ'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:f,choix:CARTE.map((s,i)=>[s,noms[i]])});
  /* la miniature : les trois pots sous la pluie, le merle sur la branche, un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.9; c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(500-540*s,-250*s); c.scale(s,s);
    CIEL(c); nuagesPM(c,0); JARDIN(c); XP.forEach((x,i)=>potPM(c,x,YM,COULP[i],NIVP[i])); merlePM(c,650,480,SM,{dir:-1,vol:1,T:.3}); c.restore();   /* le merle en vol, tout entier dans l'image, loin du dessous de la branche */ demandeCT(c,880,120,66,1); }
  miniShortGS(outils,q-.3,`Le plus rempli${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const GRAND={x:360,sol:1760,ech:205,ry:.05}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  /* gestes LOCAUX : aucune main près du visage */
  function geste(P,T,g){ g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; };
    g.fier=()=>{ P.gesteD='pouce'; P.md.set(1.3,2.2+Math.sin(T*4)*.04,.45); P.cd.set(.95,1.68,.14); P.tetZ=-.08; };   /* fier LOCAL validé (pouce à 72 px au moins de la tête) */ g.montre=()=>{ P.gesteD='index'; P.md.set(1.15,2.5+Math.sin(T*3)*.04,.4); P.cd.set(.92,1.86,.1); };
    return false; }
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,geste});
  const salutL=(P,T,t,d=1.4)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; };
  return { clips,FIN,titre:"L'eau de pluie du merle",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    /* salut LOCAL de Ti Margo (le salut commun monte la paume à hauteur de l'œil, contre la tête) : bras écarté, main moins haute, paume à plus de 40 px de la tête */
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) return; if(T>=f) salutL(P,T,T-f,K.FIN-f+1); else if(T<acc+1.4) salutL(P,T,T-acc,1.4); } };
};
