/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 38 : « Le fil de l'araignée » (tracer à la règle, micro gs_regle_tracer), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-regle-short.json.
   Tout le film en PLEIN ÉCRAN : un jardin plein de rosée, deux grandes fleurs, une petite araignée ; Ti Margo a une grande règle en bois.
   Accroche : elle saute d'une fleur à l'autre avec son fil, le fil se tend, elle marche dessus.
   Question : trois fils entre les deux mêmes fleurs. A bleu, il fait des vagues ; B rose, une seule grande courbe ; C doré, bien droit → C.
   Réponse : la règle vient contre le fil doré, il la touche tout le long ; puis l'araignée traverse, les pattes sur le fil.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['regle']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.78,'01-question':18.76,'01b-reponse':17.76,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tReg=m0('Regarde'), tAra=m0('araignée'), tFab=m0('fabrique'), tTend=m0('tend'), tHop=m0('hop'), tDes=m0('dessus');
  const mq=m('01-question'), noms=['bleu','rose','doré'].map(w=>mq(w));
  const mr=m('01b-reponse'), tPose=mr('pose'), tCon=mr('contre'), tDor=mr('doré'), tTou=mr('touche'), tLong=mr('long'), tDro=mr('droit'), tBle=mr('bleu'), tVag=mr('vagues'), tEt=mr('Et'), tRos=mr('rose'), tCou=mr('courbe'), tLar=mr("L'araignée"), tTra=mr('traverse'), tBra=mr('Bravo'), tAcr=mr("l'acrobate");
  const finTitre=tReg-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tCam=tPose-.35;

  /* ---------- une fausse toile qui écrit du SVG : la carte et la miniature ont exactement les mêmes dessins (suffixe FA) ---------- */
  function toileSvgFA(){ let M=[1,0,0,1,0,0], d=''; const P=[], S=[], n=v=>+v.toFixed(2);
    const pt=(x,y)=>`${n(x)} ${n(y)}`, mul=(a,b,e,g,h,i)=>{ const [A,B,C,D,E,F]=M; M=[A*a+C*b,B*a+D*b,A*e+C*g,B*e+D*g,A*h+C*i+E,B*h+D*i+F]; };
    const o={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',globalAlpha:1,
      save(){ S.push([M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha]); }, restore(){ [M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha]=S.pop(); },
      translate(x,y){ mul(1,0,0,1,x,y); }, scale(x,y){ mul(x,0,0,y,0,0); }, rotate(a){ const c=Math.cos(a), s=Math.sin(a); mul(c,s,-s,c,0,0); },
      beginPath(){ d=''; }, closePath(){ d+='Z'; }, moveTo(x,y){ d+='M'+pt(x,y); }, lineTo(x,y){ d+=(d?'L':'M')+pt(x,y); }, quadraticCurveTo(a,b,x,y){ d+=`Q${pt(a,b)} ${pt(x,y)}`; },
      ellipse(x,y,a,b,r,t0,t1){ const q=t=>[x+a*Math.cos(t)*Math.cos(r)-b*Math.sin(t)*Math.sin(r),y+a*Math.cos(t)*Math.sin(r)+b*Math.sin(t)*Math.cos(r)], D=Math.min(2*PI,t1-t0), k=Math.max(1,Math.ceil(D/2)); d+=(d?'L':'M')+pt(...q(t0)); for(let i=1;i<=k;i++) d+=`A${n(a)} ${n(b)} ${n(r*180/PI)} 0 1 ${pt(...q(t0+D*i/k))}`; if(D>=2*PI-.001) d+='Z'; },
      arc(x,y,rr,t0,t1){ o.ellipse(x,y,rr,rr,0,t0,t1); },
      att(){ return `transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"${o.globalAlpha<1?` opacity="${n(o.globalAlpha)}"`:''}`; },
      fill(){ P.push(`<path d="${d}" fill="${o.fillStyle}" ${o.att()}/>`); }, stroke(){ P.push(`<path d="${d}" fill="none" stroke="${o.strokeStyle}" stroke-width="${n(o.lineWidth)}" stroke-linecap="${o.lineCap}" stroke-linejoin="${o.lineJoin}" ${o.att()}/>`); }, svg:()=>P.join('') }; return o; }

  /* ---------- le jardin du matin ---------- */
  const HOR=1010;
  const JARDIN=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HOR+60); g.addColorStop(0,'#7fcdf7'); g.addColorStop(.6,'#cdeefb'); g.addColorStop(1,'#fff6d6'); c.fillStyle=g; c.fillRect(0,0,1080,HOR+80);
    g=c.createRadialGradient(560,960,20,560,960,620); g.addColorStop(0,'rgba(255,244,190,.95)'); g.addColorStop(1,'rgba(255,244,190,0)'); c.fillStyle=g; c.fillRect(0,300,1080,800);
    c.fillStyle='#fff'; for(const [x,y,s] of [[430,86,.8],[720,190,.6]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } }
    /* les buissons au loin, puis l'herbe */ c.fillStyle='#a9dca0'; c.beginPath(); c.moveTo(0,HOR+90); for(let k=0;k<=9;k++) c.arc(k*122,HOR-10-(k*37)%46,84,PI,0); c.lineTo(1080,HOR+90); c.closePath(); c.fill();
    g=c.createLinearGradient(0,HOR,0,1920); g.addColorStop(0,'#93d468'); g.addColorStop(1,'#4fa33a'); c.fillStyle=g; c.beginPath(); c.moveTo(0,HOR+26); c.quadraticCurveTo(540,HOR-14,1080,HOR+30); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    c.strokeStyle='rgba(40,110,35,.4)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<80;k++){ const x=(k*173+40)%1080, y=HOR+70+(k*97)%820, s=.6+(y-HOR)/900; for(const d of [-9,0,9]){ c.beginPath(); c.moveTo(x+d*.5*s,y); c.quadraticCurveTo(x+d*s,y-12*s,x+d*1.5*s,y-26*s); c.stroke(); } } },true);
  /* une goutte de rosée, qui brille */
  function goutte(c,x,y,rr,T,p){ const b=.5+.5*Math.sin(T*2.1+p); c.save(); c.fillStyle='rgba(190,232,255,.92)'; c.strokeStyle='rgba(40,120,170,.75)'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x-rr*.32,y-rr*.32,rr*.3,0,7); c.fill(); if(b>.75){ const l=(b-.75)*4*rr*1.5; c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.moveTo(x-rr*.32-l,y-rr*.32); c.lineTo(x-rr*.32+l,y-rr*.32); c.moveTo(x-rr*.32,y-rr*.32-l); c.lineTo(x-rr*.32,y-rr*.32+l); c.stroke(); } c.restore(); }
  function rosee(c,T){ for(let k=0;k<24;k++){ const h=v=>{ const z=Math.sin(v)*43758.5453; return z-Math.floor(z); }; goutte(c,40+1000*h(k*12.99+3),HOR+110+760*h(k*78.23+1),7+k%3*3,T,k*1.7); } }

  /* ---------- les deux grandes fleurs : la tête à (x, y), la tige descend jusqu'à l'herbe ---------- */
  const XG=122, XD=958, YF=262;
  function tige(c,x,y0,y1){ c.save(); c.lineCap='round'; for(const [k,w] of [['#1f6b2c',34],['#4cb050',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); } c.restore(); }
  function feuille(c,x,y,g){ c.save(); c.translate(x,y); c.scale(g,1); c.fillStyle='#5cc05f'; c.strokeStyle='#1f6b2c'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-60,-86,-104,-62); c.quadraticCurveTo(-84,14,0,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-8,-4); c.quadraticCurveTo(-46,-32,-80,-46); c.stroke(); c.restore(); }
  function tete(c,x,y,[p,b],s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle=b; c.lineWidth=5; c.fillStyle=p; for(let k=0;k<10;k++){ c.save(); c.rotate(k*PI/5+.16); c.beginPath(); c.ellipse(0,-68,27,44,0,0,2*PI); c.fill(); c.stroke(); c.restore(); } c.fillStyle='#ffd43b'; c.strokeStyle='#a86f00'; c.beginPath(); c.arc(0,0,42,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#f0a500'; for(let k=0;k<9;k++){ const a=k*.7, d=k?24:0; c.beginPath(); c.arc(d*Math.cos(a),d*Math.sin(a),4.5,0,2*PI); c.fill(); } c.restore(); }
  /* une touffe d'herbe au pied de la tige */
  function touffe(c,x,y){ c.save(); c.lineCap='round'; for(let k=-4;k<=4;k++){ c.strokeStyle=k%2?'#3f8f2f':'#6cbd45'; c.lineWidth=9; c.beginPath(); c.moveTo(x+k*8,y); c.quadraticCurveTo(x+k*11,y-34,x+k*17,y-62+Math.abs(k)*6); c.stroke(); } c.restore(); }
  const FL=[['#ff9ecb','#b02a6b'],['#ffffff','#8a93a8']];
  function fleurs(c,T,dy=0){ for(const [x,g,i] of [[XG,1,0],[XD,-1,1]]){ tige(c,x,YF+dy+40,1330+dy*.4); feuille(c,x,1180+dy*.4,-g); feuille(c,x,1270+dy*.4,-g); touffe(c,x,1352+dy*.4); tete(c,x,YF+dy,FL[i]); goutte(c,x-g*46,YF+dy-52,11,T,i*2); goutte(c,x+g*50,YF+dy+44,9,T,i*2+3); goutte(c,x+g*10,YF+dy-80,8,T,i+5); } }

  /* ---------- les fils : p(u), de la tige de gauche à la tige de droite ---------- */
  const COULF={bleu:['#3b8ef0','#0b4a8f'],rose:['#ff6fb3','#a3165a'],dore:['#ffc21a','#8f5f00'],soie:['#ffffff','#7a8699']}, EPF=15, YA=458, YB=602, YC=880;
  const FIL={bleu:u=>[mel(XG,XD,u),YA+36*Math.sin(u*2*PI*4)],rose:u=>[mel(XG,XD,u),YB+126*4*u*(1-u)],dore:u=>[mel(XG,XD,u),YC]};
  function filFA(c,p,k,{ep=EPF,lueur=0,u1=1}={}){ const [f0,b]=COULF[k], tr=()=>{ c.beginPath(); for(let i=0;i<=160;i++){ const v=p(u1*i/160); i?c.lineTo(...v):c.moveTo(...v); } c.stroke(); }; c.save(); c.lineCap='round'; c.lineJoin='round'; if(lueur>.02){ c.shadowColor='#ff9500'; c.shadowBlur=30; c.strokeStyle='#fff3a0'; c.lineWidth=ep+30*lueur; tr(); c.shadowBlur=0; } c.strokeStyle=b; c.lineWidth=ep+9; tr(); c.strokeStyle=f0; c.lineWidth=ep; tr(); c.restore(); }
  /* le nœud, autour de la tige */
  function noeud(c,x,y,k,s=1){ const [f0,b]=COULF[k]; c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=f0; c.strokeStyle=b; c.lineWidth=5; for(const d of [-9,9]){ c.beginPath(); c.ellipse(0,d,24,9,0,0,2*PI); c.fill(); c.stroke(); } c.restore(); }
  const fil=(c,k,o)=>{ filFA(c,FIL[k],k,o); for(const u of [0,1]) noeud(c,...FIL[k](u),k); };

  /* ---------- la petite araignée : ses pattes touchent la ligne y = 0 ; elle est violette, un nœud jaune sur la tête, un grand sourire ---------- */
  function araignee(c,x,y,s,T,{a=0,marche=0,sens=1,coucou=0,plie=0}={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s*sens,s); c.lineCap='round'; c.lineJoin='round'; const Y=-62+plie+(marche?3*Math.sin(T*22):1.5*Math.sin(T*2.4));
    /* huit pattes, avec des petites bottes jaunes */ [[-88,-30],[-62,-22],[-38,-13],[-16,-5],[16,5],[38,13],[62,22],[88,30]].forEach(([fx,hx],i)=>{ const ph=T*11+i*PI*.75, leve=marche?Math.max(0,Math.sin(ph))*11:0, av=marche?9*Math.cos(ph):0; let X=fx+av, Z=-leve-4, gx=(hx+fx)/2+Math.sign(fx)*16, gy=Y-34+Math.abs(fx)*.28;
      if(coucou>0&&i===7){ const w=Math.sin(T*10)*12; X=mel(X,96+w,coucou); Z=mel(Z,Y-66,coucou); gx=mel(gx,82,coucou); gy=mel(gy,Y-6,coucou); }
      for(const [k,w] of [['#35206b',12],['#8a68e0',6.5]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(hx,Y+8); c.quadraticCurveTo(gx,gy,X,Z); c.stroke(); } c.fillStyle='#ffd43b'; c.strokeStyle='#8a5a00'; c.lineWidth=3; c.beginPath(); c.ellipse(X+3,Z-2,9.5,6,0,0,2*PI); c.fill(); c.stroke(); });
    /* le corps rond, le ventre clair */ c.fillStyle='#8a68e0'; c.strokeStyle='#35206b'; c.lineWidth=5; c.beginPath(); c.ellipse(0,Y,46,43,0,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#b9a2f5'; c.beginPath(); c.ellipse(0,Y+20,27,17,0,0,2*PI); c.fill();
    /* les yeux, les joues, le sourire */ for(const g of [-1,1]){ c.fillStyle='#fff'; c.strokeStyle='#35206b'; c.lineWidth=3; c.beginPath(); c.arc(g*17,Y-12,15,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#20133f'; c.beginPath(); c.arc(g*17+3,Y-11,8,0,2*PI); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(g*17+6,Y-14,3,0,2*PI); c.fill(); c.fillStyle='rgba(255,130,170,.75)'; c.beginPath(); c.arc(g*32,Y+8,6.5,0,2*PI); c.fill(); }
    c.strokeStyle='#20133f'; c.lineWidth=4; c.beginPath(); c.arc(0,Y+5,12,.25,PI-.25); c.stroke();
    /* le nœud */ c.fillStyle='#ffd43b'; c.strokeStyle='#8a5a00'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.moveTo(0,Y-45); c.lineTo(g*24,Y-58); c.lineTo(g*24,Y-34); c.closePath(); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,Y-45,7,0,2*PI); c.fill(); c.stroke(); c.restore(); }

  /* ---------- la grande règle en bois : (0, 0) = le bout gauche du bord ---------- */
  const LR=796, HR=92;
  function regleFA(c,l=LR,h=HR){ c.save(); c.lineJoin='round'; c.fillStyle='#ecc38a'; c.strokeStyle='#6e4218'; c.lineWidth=6; const fo=()=>{ c.beginPath(); c.roundRect(3,3,l-6,h-6,[4,4,12,12]); }; fo(); c.fill(); c.fillStyle='rgba(255,255,255,.36)'; c.fillRect(5,5,l-10,22); c.strokeStyle='rgba(110,66,24,.28)'; c.lineWidth=3; for(const y of [h*.6,h*.78]){ c.beginPath(); c.moveTo(20,y); c.quadraticCurveTo(l/2,y+7,l-60,y-2); c.stroke(); } c.strokeStyle='#6e4218'; const n=Math.round((l-30)/15), pas=(l-30)/n; for(let i=0;i<=n;i++){ c.lineWidth=i%5?3:4.5; c.beginPath(); c.moveTo(15+i*pas,4); c.lineTo(15+i*pas,i%5?16:28); c.stroke(); } c.fillStyle='#fff6e0'; c.lineWidth=4; c.beginPath(); c.arc(l-24,h-26,9,0,7); c.fill(); c.stroke(); c.lineWidth=6; fo(); c.stroke(); c.restore(); }
  /* debout, posée sur l'herbe : (x, y) = le milieu du bas, k = l'échelle */
  function regleDebout(c,x,y,k){ c.save(); c.fillStyle='rgba(30,70,20,.3)'; c.beginPath(); c.ellipse(x+6,y,66*k,13*k,0,0,7); c.fill(); c.translate(x,y); c.scale(k,k); c.rotate(-PI/2); c.translate(0,-HR/2); regleFA(c); c.restore(); }

  /* ---------- Ti Margo ---------- */
  const DEB={x:470,sol:1690,ech:205,ry:.02}, PETIT={x:230,sol:1660,ech:150,ry:.14}, PORTE={x:540,sol:1650,ech:196,ry:0};
  const RD=[232,1700,1], RP=[52,1668,.72], MD=[232,1290], MP=[52,1400];     /* la règle debout, et la main qui la tient */
  /* une main au pixel (px, py) ; g = -1 : celle de gauche à l'écran */
  function mainFA(P,px,py,{sol,ech},g){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=g, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; }
    const y=(Y+(HAUTEUR/2-py)/ech*k)/tl; if(g<0){ P.mg.set(mx,y,mz); P.cg.set(-.45+mx*.45,1.62+Math.max(0,y-2.6)*.5,.2); } else { P.gesteD='poing'; P.md.set(mx,y,mz); P.cd.set(.45+mx*.45,1.62+Math.max(0,y-2.6)*.5,.2); } }

  /* ---------- l'accroche : elle saute avec son fil, le fil se tend, elle marche dessus ---------- */
  const DY=300, SOM=YF+DY-104, tS0=tFab-.1, tS1=tFab+1.15;    /* le sommet des fleurs */
  function accroche(c,T){ const XA=XG+16, XB=XD-16, u=passe(T,tS0,tS1), tendu=passe(T,tTend-.1,tTend+.4), vib=T>tTend+.4?Math.exp(-(T-tTend-.4)*5)*9*Math.sin((T-tTend-.4)*38):0, saut=[mel(XA,XB,u),SOM-250*Math.sin(PI*u)];
    fleurs(c,T,DY); const bout=u>=1?[XB,SOM]:saut, sag=mel(mel(40,150,u),0,tendu)+vib, p=v=>[mel(XA,bout[0],v),mel(SOM,bout[1],v)+sag*4*v*(1-v)]; if(u>0){ filFA(c,p,'soie',{lueur:lumGF(T,tTend+.1,tHop+.2)*.7}); noeud(c,XA,SOM,'soie',.8); if(u>=1) noeud(c,XB,SOM,'soie',.8); }
    if(u<1){ const pl=T<tS0?14*passe(T,tS0-.35,tS0-.05):0; araignee(c,...saut,1.12,T,{plie:pl,coucou:lumGF(T,tAra-.2,tFab-.6,.3,.3)}); }
    else { const w=entreE(T,tHop-.05,q+.1), x=mel(XB,XB-560,w), ma=T>tHop-.05; araignee(c,x,p((x-XA)/(XB-XA))[1]-(EPF/2+3)*(ma?1:.5),1.12,T,{marche:ma?1:0,sens:ma?-1:1}); }
    regleDebout(c,...RD); }

  /* ---------- la question et la réponse ---------- */
  const LISTE=['bleu','rose','dore'], PAST=[[50,YA],[50,YB],[50,YC]];
  const YR=YC+(EPF+9)/2, XR=(XG+XD-LR)/2;      /* la règle : son bord touche le fil doré tout le long */
  const monte=T=>passe(T,tCon-.5,tDor), arTi=T=>YR+170*(1-monte(T));
  function pastilles(c,T){ if(T>=f) return; const [,,L,tOk]=K.Qs[0], o=lumGF(T,tOk,1e9,.3); PAST.forEach(([x,y],i)=>pastilleGF(c,x,y,'ABC'[i],{r:37,z:T<L[i]?0:zoom(T,L[i],.3),bon:i===2?o:0,pale:i===2?0:o})); }
  /* une petite lumière qui suit le fil */
  function lumiere(c,p,u){ if(u<=0||u>=1) return; const [x,y]=p(u); c.save(); c.shadowColor='#ff8800'; c.shadowBlur=34; c.fillStyle='#fff3bf'; c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.arc(x,y,21,0,7); c.fill(); c.stroke(); c.restore(); }
  const SA=.95, tD0=tCou+.35, tD1=tLar-.15, tT0=tLar+.15, tT1=tBra-.1;
  /* où est l'araignée : sur la fleur, puis le long de la tige, puis sur le fil doré */
  function ouAraignee(c,T){ const S0=[XG+4,YF-104], pied=EPF/2+4; if(T<tD0){ araignee(c,...S0,SA,T); return; }
    if(T<tT0){ const y=mel(YF+80,YC-76,passe(T,tD0,tD1)); araignee(c,XG+17,y,SA,T,{a:PI/2,marche:T<tD1?1:0}); return; }
    const x=mel(XG+100,XD-105,passe(T,tT0,tT1)), h=T>=tBra&&T<f?Math.abs(Math.sin((T-tBra)*4.2))*46*lumGF(T,tBra,tAcr+.35,.05,.1):0; araignee(c,x,YC-pied-h,SA,T,{marche:T<tT1?1:0,coucou:lumGF(T,tAcr+.45,1e9,.3)}); }
  function scene2(c,T){ const enR=T>=r, li=i=>enR?0:lumGF(T,noms[i],noms[i]+1.2), lb=enR?lumGF(T,tBle,tEt-.1):li(0), lr=enR?lumGF(T,tRos,tLar-.2):li(1), ld=enR?Math.max(lumGF(T,tDro-.3,tBle-.4),T>=tBra?1:0):li(2);
    fleurs(c,T); fil(c,'bleu',{lueur:lb}); fil(c,'rose',{lueur:lr}); if(T>=tCam&&T<f){ c.save(); c.translate(XR,arTi(T)); regleFA(c); c.restore(); } fil(c,'dore',{lueur:ld});
    if(enR){ /* là où le fil touche la règle : une ligne de lumière avance d'un bout à l'autre */ const u=entreE(T,tTou-.1,tLong+.35), l=1-passe(T,tBle-.7,tBle-.4); if(u>0&&l>0){ c.save(); c.lineCap='round'; c.shadowColor='#ff8800'; c.shadowBlur=26; c.strokeStyle='#ff6b00'; c.lineWidth=9*l; c.beginPath(); c.moveTo(XR+6,YR); c.lineTo(mel(XR+6,XR+LR-6,u),YR); c.stroke(); c.restore(); lumiere(c,v=>[mel(XR+6,XR+LR-6,v),YR],u); }
      lumiere(c,FIL.bleu,entreE(T,tBle+.1,tEt-.2)); lumiere(c,FIL.rose,entreE(T,tRos+.05,tLar-.3)); }
    if(T<tCam) regleDebout(c,...RP); else if(T>=f) regleDebout(c,...RD); pastilles(c,T); ouAraignee(c,T); }
  /* des étoiles pour l'acrobate */
  function etoiles(c,T){ const t=T-tBra; if(t<0||t>1.6) return; c.save(); c.globalAlpha=Math.min(1,(1.6-t)*2); const x0=XD-105, y0=YC-80; for(let k=0;k<9;k++){ const a=-PI*(k+.5)/9, d=90+110*Math.min(1,t*1.6), x=x0+Math.cos(a)*d, y=y0+Math.sin(a)*d, R=13; c.fillStyle='#ffd43b'; c.strokeStyle='#c27c00'; c.lineWidth=3; c.beginPath(); for(let i=0;i<10;i++){ const b=-PI/2+i*PI/5+t, rr=i%2?R*.45:R; i?c.lineTo(x+rr*Math.cos(b),y+rr*Math.sin(b)):c.moveTo(x+rr*Math.cos(b),y+rr*Math.sin(b)); } c.closePath(); c.fill(); c.stroke(); } c.restore(); }
  function dessiner(T){ const c=K.fond; JARDIN(c); rosee(c,T); if(T<q) accroche(c,T); else { scene2(c,T); etoiles(c,T); } }

  /* ---------- la carte : le même fil, entre les deux mêmes tiges ---------- */
  const carteSvg=k=>{ const c=toileSvgFA(), y0={bleu:YA,rose:YB+63,dore:YC}[k]; for(const x of [XG,XD]) tige(c,x,y0-260,y0+260); filFA(c,FIL[k],k,{ep:28}); for(const u of [0,1]) noeud(c,...FIL[k](u),k,1.3); return `<svg width="400" height="178" viewBox="${XG-42} ${y0-209} 940 418" style="display:block;overflow:hidden">${c.svg()}</svg>`; };
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:tCam,choix:LISTE.map((k,i)=>[carteSvg(k),noms[i]])});
  /* la miniature : les trois fils, l'araignée sur la fleur */
  const cm=toileSvgFA(); cm.save(); cm.translate(500-540*1.02,0); cm.scale(1.02,1.02); for(const x of [XG,XD]){ tige(cm,x,220,600); } [['bleu',u=>[mel(XG,XD,u),326+27*Math.sin(u*8*PI)]],['rose',u=>[mel(XG,XD,u),388+72*4*u*(1-u)]],['dore',u=>[mel(XG,XD,u),512]]].forEach(([k,p])=>{ filFA(cm,p,k,{ep:19}); for(const u of [0,1]) noeud(cm,...p(u),k,1.1); }); tete(cm,XG,202,FL[0],.66); tete(cm,XD,202,FL[1],.66); araignee(cm,XG+14,131,.84,0); cm.restore();
  miniShortGS(outils,q-.3,`Quel fil est${NBSP}droit${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="cielFA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f8"/><stop offset="1" stop-color="#fff6d6"/></linearGradient><clipPath id="cadreFA"><rect width="1000" height="560" rx="40"/></clipPath></defs><g clip-path="url(#cadreFA)"><rect width="1000" height="560" fill="url(#cielFA)"/>${cm.svg()}</g></svg>`);
  const plein=T=>T>=f||T<q?DEB:T>=tCam?PORTE:PETIT;
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
      /* sa main ne lâche jamais la règle */
      geste:(P,T,g)=>{ if(T>=tCam){ const y=arTi(T)+HR-20; mainFA(P,XR+190,y,PORTE,-1); mainFA(P,XR+LR-190,y,PORTE,1); P.regY=.4; P.tetX=-.12; return true; }
        if(T>=q){ T<r?g.reflechit():g.fier(); mainFA(P,...MP,PETIT,-1); return true; }
        if(T<acc+1.4) g.salut(T-acc,1.4); else g.montre(); mainFA(P,...MD,DEB,-1); return true; }});
  return { clips,FIN,titre:"Le fil de l'araignée",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(T>=f&&!window.MINI) mainFA(P,...MD,DEB,-1); } };
};
