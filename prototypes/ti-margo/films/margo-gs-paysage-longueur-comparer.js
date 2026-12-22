/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 42 : « Les tuyaux de la plombière » (notion « Grandeurs », micro gs_longueur_comparer), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 42). Voix : manim/voix/margo-gs-longueur-comparer-paysage.json.
   Tout le film en PLEIN ÉCRAN. La salle de bains (00, fin de 04b, 06) : Sabrina, plombière, clé à la main ; une fuite sous le lavabo, une flaque.
   Le sol de près (01 → 04b) : un MUR à gauche (sa face en x = WX) ; les tuyaux sont COUCHÉS sur le carrelage, chacun sur sa rangée ;
   « même départ » = le bout gauche collé exactement contre le mur (x0 = WX). Le doigt vert de Ti Margo pousse le bout droit.
   Longueurs : court 360 (vert, violet), moyen 620 (jaune, orange), long 900 (bleu, rouge de Q1) ; le rouge de 01 = 560.
   Q1 : trois tuyaux contre le mur ; A jaune (moyen), B violet (court), C rouge (long) → C.
   Q2 : en désordre ; A bleu (long, contre le mur), B vert (court, avancé : son bout va le plus loin), C orange (moyen, décalé) → A.
   Pendant Q2 rien ne glisse ; à la réponse, le doigt pousse le vert, puis l'orange, contre le mur.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['longueur-comparer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.36,'01-depart':16.11,'02-piege':14.55,'03-question':16.79,'03b-reponse':15.055,'04-question':18.335,'04b-reponse':17.695,'05-appris':8.78,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const WX=150, LC=360, LM=620, LL=900, LR1=560, EP=72;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-depart':1.4,'02-piege':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tSab0=m0('Sabrina'), tRep0=m0('répare'), tSplat=m0('Splatch'), tPart=m0('partout');
  const m1=m('01-depart'), tPose=m1('pose'), tPous1=m1('pousse'), tMeme1=m1('même'), tBout1=m1('bout'), tBleu1=m1('bleu'), tDep1=m1('dépasse'), tLong1=m1('long',2);
  const m2=m('02-piege'), tVert2=m2('vert'), tLong2=m2('long'), tReg2=m2('Regarde'), tParti2=m2('parti'), tPous2=m2('pousse'), tVert2b=m2('vert',2), tCourt2=m2('court'), tOr2=m2("l'orange");
  const mq=m('03-question'), cq1=['jaune','violet','rouge'].map(w=>mq(w));
  const mr=m('03b-reponse'), tDepR=mr('départ'), tBoutR=mr('bout'), tDepaR=mr('dépasse'), tLongR=mr('long'), tVioR=mr('violet'), tCourtR=mr('court'), tJauR=mr('jaune'), tDeuxR=mr('deux');
  const mq2=m('04-question'), tMurA=mq2('mur'), tMurB=mq2('mur',2), cq2=['bleu','vert',"l'orange"].map(w=>mq2(w));
  const ms=m('04b-reponse'), tPous4=ms('pousse'), tMur4=ms('mur'), tDep4=ms('dépasse'), tLong4=ms('long'), tVert4=ms('vert'), tLoin4=ms('loin'), tParti4=ms('parti'), tPiege4=ms('piège'), tSab4=ms('Sabrina'), tInst=ms('installe'), tCoule=ms('coule');
  const mA=m('05-appris'), tPourA=mA('Pour'), tMetsA=mA('mets'), tMemeA=mA('même'), tRegA=mA('regarde'), tDepA=mA('dépasse');
  const finTitre=tSab0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR2=tSab4-.25;

  /* ---------- outils (suffixe TP) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  /* les instants clés : [[t, v1, v2, …], …] → les valeurs à l'instant T (adoucies entre deux clés) */
  const kf=(T,L)=>{ if(T<=L[0][0]) return L[0].slice(1); for(let i=1;i<L.length;i++) if(T<L[i][0]){ const u=douxE(entreE(T,L[i-1][0],L[i][0])); return L[i].slice(1).map((v,j)=>L[i-1][j+1]+(v-L[i-1][j+1])*u); } return L[L.length-1].slice(1); };
  const loin=(x,y,a)=>[x+Math.cos(a)*1500,y+Math.sin(a)*1500,a];

  /* un tuyau couché : (cx, cy) son milieu, L sa longueur (manchons compris), a son angle ; une ombre dessous, sur le sol */
  function tuyauTP(c,cx,cy,L,coul,{w=EP,a=0,lueur=0,alpha=1,ombre=true}={}){ const [f,b]=COUL_GF[coul]; c.save(); c.globalAlpha*=alpha; c.translate(cx,cy); c.rotate(a); c.lineJoin='round';
    if(ombre){ c.fillStyle='rgba(70,50,30,.22)'; c.beginPath(); c.roundRect(-L/2+4,w/2-6,L-8,w*.3,w*.15); c.fill(); }
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=w*.3; c.beginPath(); c.roundRect(-L/2-w*.12,-w/2-w*.22,L+w*.24,w*1.44,w*.2); c.stroke(); c.stroke(); c.restore(); }
    const g=c.createLinearGradient(0,-w/2,0,w/2); g.addColorStop(0,mix(f,b,.3)); g.addColorStop(.28,mix(f,'#ffffff',.45)); g.addColorStop(.55,f); g.addColorStop(1,mix(f,b,.55));
    const m=w*.36, h=w*.1; forme(c,g,b,Math.max(2.5,w*.07),d=>d.rect(-L/2+m*.5,-w/2,L-m,w));
    const gm=c.createLinearGradient(0,-w/2-h,0,w/2+h); gm.addColorStop(0,mix(f,b,.5)); gm.addColorStop(.3,mix(f,'#ffffff',.25)); gm.addColorStop(1,mix(f,b,.7));
    for(const x of [-L/2,L/2-m]) forme(c,gm,b,Math.max(2.5,w*.07),boite(x,-w/2-h,m,w+2*h,w*.07));
    c.restore(); }
  /* un tuyau droit, par son bout gauche x0 */
  const tuyau0=(c,x0,y,L,coul,o)=>tuyauTP(c,x0+L/2,y,L,coul,o);
  /* le bout qui dépasse : du bout du plus court (xa) au bout du plus long (xb), il brille */
  function depasseTP(c,xa,xb,y,l,w=EP){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.fillStyle='rgba(255,230,90,.5)'; c.fillRect(xa,y-w/2-w*.1,xb-xa,w*1.2);
    c.shadowColor='#ff9d00'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=w*.12; c.beginPath(); c.roundRect(xa,y-w/2-w*.22,xb-xa+w*.12,w*1.44,w*.12); c.stroke(); c.restore(); }
  /* un bout de tuyau qui s'allume : un anneau d'or autour du manchon (cote = 1 : bout droit, -1 : bout gauche) */
  function bouTP(c,x,y,cote,l,w=EP){ if(l<=.01) return; const m=w*.36, xa=cote>0?x-m:x; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=w*.13; c.beginPath(); c.roundRect(xa-w*.14,y-w/2-w*.26,m+w*.28,w*1.52,w*.12); c.stroke(); c.restore(); }
  /* le trait de repère, au bout du plus court, à travers les rangées */
  function repereTP(c,x,ya,yb,l,ep=6){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.strokeStyle='#343a40'; c.lineWidth=ep; c.setLineDash([ep*2.6,ep*2]); c.beginPath(); c.moveTo(x,ya); c.lineTo(x,yb); c.stroke(); c.restore(); }
  /* la face du mur s'allume : le même départ */
  function murTP(c,ya,yb,l,x=WX,ep=14){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=30; c.fillStyle='#ffe34d'; c.fillRect(x-ep/2,ya,ep,yb-ya); c.restore(); }
  /* le trou entre le mur et le tuyau : un trait rouge, des tirets, deux butées */
  function ecartTP(c,xa,xb,y,l,ep=8){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.strokeStyle='#e03131'; c.lineWidth=ep; c.lineCap='round'; c.beginPath(); c.moveTo(xa+ep*1.5,y-ep*4); c.lineTo(xa+ep*1.5,y+ep*4); c.moveTo(xb-ep*1.5,y-ep*4); c.lineTo(xb-ep*1.5,y+ep*4); c.stroke();
    c.setLineDash([ep*2.4,ep*1.8]); c.beginPath(); c.moveTo(xa+ep*3,y); c.lineTo(xb-ep*3,y); c.stroke(); c.restore(); }
  /* le doigt vert de Ti Margo : L = [[t, x, y, a], …] ; invisible avant la première clé et après la dernière */
  function doigtTP(c,T,L){ if(T<L[0][0]||T>L[L.length-1][0]) return; const [x,y,a]=kf(T,L); doigtGF(c,x,y,1,a,{qui:'margo'}); }

  /* ---------- le sol de près : le carrelage, le mur à gauche (sa face en WX), le bas du mur du fond ---------- */
  function solTP(c){ c.fillStyle='#e6f4f8'; c.fillRect(0,0,1920,214); c.strokeStyle='#c3dde6'; c.lineWidth=3; for(let x=0;x<1920;x+=80){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,196); c.stroke(); } for(let y=36;y<196;y+=80){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#9fbcc6'; c.fillRect(0,194,1920,20);
    let g=c.createLinearGradient(0,214,0,1080); g.addColorStop(0,'#e7dfcf'); g.addColorStop(1,'#f4eee2'); c.fillStyle=g; c.fillRect(0,214,1920,866);
    c.strokeStyle='rgba(150,128,100,.32)'; c.lineWidth=4; for(const y of [292,388,506,650,824,1030]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let k=-12;k<=12;k++){ c.beginPath(); c.moveTo(960+k*120,214); c.lineTo(960+k*300,1080); c.stroke(); }
    /* le mur de gauche : du carrelage bleu, sa face éclairée, une ombre au pied */
    g=c.createLinearGradient(WX,0,WX+46,0); g.addColorStop(0,'rgba(40,60,70,.28)'); g.addColorStop(1,'rgba(40,60,70,0)'); c.fillStyle=g; c.fillRect(WX,214,46,866);
    c.fillStyle='#7cc3dc'; c.fillRect(0,0,WX,1080); c.strokeStyle='#e7f7fc'; c.lineWidth=4; for(let y=40;y<1080;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(WX,y); c.stroke(); } for(const x of [50,110]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,1080); c.stroke(); }
    c.fillStyle='#57a6c2'; c.fillRect(WX-18,0,18,1080); c.strokeStyle='#245f75'; c.lineWidth=5; c.beginPath(); c.moveTo(WX,0); c.lineTo(WX,1080); c.stroke(); }
  const SOL=decorGF(solTP,true);

  /* ---------- 01 : le rouge et le bleu, en désordre, puis posés l'un à côté de l'autre, puis poussés contre le mur ---------- */
  const Y1=[500,760], a1=tPose-.25, b1=a1+.8, a2=b1+.25, b2=a2+.8, a3=tPous1-.2, b3=a3+.75, a4=b3+.3, b4=a4+.7;
  const RO1=[[a1,980,640,-.32],[b1,WX+260+LR1/2,Y1[0],0],[a3,WX+260+LR1/2,Y1[0],0],[b3,WX+LR1/2,Y1[0],0]];
  const BL1=[[a2,720,880,.18],[b2,WX+120+LL/2,Y1[1],0],[a4,WX+120+LL/2,Y1[1],0],[b4,WX+LL/2,Y1[1],0]];
  const DG1=[[a1-.5,...loin(980,640,-.45)],[a1,980,640,-.45],[b1,WX+260+LR1/2,Y1[0],-.45],[a2,720,880,-.45],[b2,WX+120+LL/2,Y1[1],-.45],
    [a3,WX+260+LR1+3,Y1[0],.1],[b3,WX+LR1+3,Y1[0],.1],[a4,WX+120+LL+3,Y1[1],.1],[b4,WX+LL+3,Y1[1],.1],[b4+.5,...loin(WX+LL+3,Y1[1],.1)]];
  function scene1(c,T){ SOL(c); const [rx,ry,ra]=kf(T,RO1), [bx,by,ba]=kf(T,BL1), dm=lumGF(T,tMeme1-.1,tBout1-.6), db=lumGF(T,tBout1-.1,tBleu1-.3), dp=lumGF(T,tDep1-.05,1e9,.35);
    tuyauTP(c,rx,ry,LR1,'rouge',{a:ra}); tuyauTP(c,bx,by,LL,'bleu',{a:ba,lueur:lumGF(T,tLong1-.15)});
    murTP(c,Y1[0]-90,Y1[1]+90,dm); for(const y of Y1) bouTP(c,WX,y,-1,dm); bouTP(c,WX+LR1,Y1[0],1,db); bouTP(c,WX+LL,Y1[1],1,db);
    repereTP(c,WX+LR1,Y1[0]-70,Y1[1]+80,dp); depasseTP(c,WX+LR1,WX+LL,Y1[1],dp); doigtTP(c,T,DG1); }

  /* ---------- 02 : le piège ; le vert, court, avancé loin du mur ; l'orange contre le mur ---------- */
  const Y2=[500,760], X2V=WX+560, a5=tPous2-.3, b5=tPous2+.6;
  const VE2=[[a5,X2V+LC/2,Y2[1],0],[b5,WX+LC/2,Y2[1],0]], DG2=[[a5-.5,...loin(X2V+LC+3,Y2[1],.1)],[a5,X2V+LC+3,Y2[1],.1],[b5,WX+LC+3,Y2[1],.1],[b5+.5,...loin(WX+LC+3,Y2[1],.1)]];
  function scene2(c,T){ SOL(c); const [vx]=kf(T,VE2), lv=lumGF(T,tVert2-.05,tReg2-.4), le=lumGF(T,tParti2-.25,a5-.1), lc=lumGF(T,tVert2b-.1,1e9,.35);
    tuyau0(c,WX,Y2[0],LM,'orange'); tuyauTP(c,vx,Y2[1],LC,'vert');
    bouTP(c,X2V+LC,Y2[1],1,lv); repereTP(c,WX+LM,Y2[0]-70,Y2[1]+80,lv); ecartTP(c,WX,X2V,Y2[1],le); murTP(c,Y2[1]-60,Y2[1]+60,le);
    if(T>=tLong2-.6&&T<tReg2-.1) demandeCT(c,X2V+LC+110,Y2[1]-130,62,zoom(T,tLong2-.6,.4));
    repereTP(c,WX+LC,Y2[0]-70,Y2[1]+80,lc); depasseTP(c,WX+LC,WX+LM,Y2[0],lumGF(T,tOr2-.1,1e9,.3)); bouTP(c,WX+LC,Y2[1],1,lumGF(T,tCourt2-.1,tOr2-.2)); doigtTP(c,T,DG2); }

  /* ---------- Q1 : trois tuyaux contre le même mur ---------- */
  const YQ=[420,640,860], Q1T=[['jaune',LM],['violet',LC],['rouge',LL]], PQ=x=>({type:'disque',x,y:0,t:EP+14});
  const P1=YQ.map(y=>({...PQ(WX+70),y})), OP={dirs:[-PI/2,-PI/2,-PI/2],r:32,ep:6};
  function question1(c,T){ SOL(c); Q1T.forEach(([k,L],i)=>tuyau0(c,WX,YQ[i],L,k,{lueur:lumGF(T,cq1[i],cq1[i]+1.05)})); K.pastilles(c,T,0,P1,OP); }
  function reponse1(c,T){ SOL(c); const dm=lumGF(T,tDepR-.3,tBoutR-.4), db=lumGF(T,tBoutR-.1,tDepaR-.4), dp=lumGF(T,tDepaR-.1,tVioR-.4), lr=lumGF(T,tLongR-.15,tVioR-.4), lvb=lumGF(T,tVioR-.05,tJauR-.3), lvc=lumGF(T,tCourtR-.15,tJauR-.3), lj=lumGF(T,tJauR-.1), ld=lumGF(T,tDeuxR-.1,tDeuxR+1);
    tuyau0(c,WX,YQ[0],LM,'jaune',{lueur:lj}); tuyau0(c,WX,YQ[1],LC,'violet',{lueur:Math.max(lvc,ld)}); tuyau0(c,WX,YQ[2],LL,'rouge',{lueur:Math.max(lr,ld)});
    murTP(c,YQ[0]-90,YQ[2]+90,dm); YQ.forEach((y,i)=>{ bouTP(c,WX,y,-1,dm); bouTP(c,WX+Q1T[i][1],y,1,db); }); bouTP(c,WX+LC,YQ[1],1,lvb);
    repereTP(c,WX+LM,YQ[0]-70,YQ[2]+80,dp); depasseTP(c,WX+LM,WX+LL,YQ[2],dp); K.pastilles(c,T,0,P1,OP); }

  /* ---------- Q2 : en désordre ; rien ne glisse avant la réponse ---------- */
  const Q2T=[['bleu',LL,WX],['vert',LC,WX+660],['orange',LM,WX+160]], a6=tPous4-.15, b6=a6+.65, a7=b6+.25, b7=a7+.6;
  const VE4=[[a6,Q2T[1][2]+LC/2,YQ[1],0],[b6,WX+LC/2,YQ[1],0]], OR4=[[a7,Q2T[2][2]+LM/2,YQ[2],0],[b7,WX+LM/2,YQ[2],0]];
  const DG4=[[a6-.45,...loin(Q2T[1][2]+LC+3,YQ[1],.1)],[a6,Q2T[1][2]+LC+3,YQ[1],.1],[b6,WX+LC+3,YQ[1],.1],[a7,Q2T[2][2]+LM+3,YQ[2],.1],[b7,WX+LM+3,YQ[2],.1],[b7+.5,...loin(WX+LM+3,YQ[2],.1)]];
  const P2=x0=>YQ.map((y,i)=>({...PQ(x0[i]+70),y}));
  function question2(c,T){ SOL(c); Q2T.forEach(([k,L,x0],i)=>tuyau0(c,x0,YQ[i],L,k,{lueur:lumGF(T,cq2[i],cq2[i]+1.05)})); murTP(c,YQ[0]-90,YQ[2]+90,Math.max(lumGF(T,tMurA-.1,tMurA+.8),lumGF(T,tMurB-.1,tMurB+.8))); K.pastilles(c,T,1,P2(Q2T.map(q=>q[2])),OP); }
  function reponse2(c,T){ SOL(c); const [vx]=kf(T,VE4), [ox]=kf(T,OR4), dm=lumGF(T,tMur4-.15,tDep4-.6), dp=lumGF(T,tDep4-.1,tVert4-.4), lb=lumGF(T,tLong4-.15,tVert4-.4), fa=lumGF(T,tVert4-.1,finR2,.4), le=lumGF(T,tParti4-.2,finR2);
    if(fa>.01){ /* le vert, là où il était : en pointillés */ tuyau0(c,Q2T[1][2],YQ[1],LC,'vert',{alpha:.3*fa,ombre:false}); c.save(); c.globalAlpha=fa; c.strokeStyle='#1b6e2d'; c.lineWidth=5; c.setLineDash([16,12]); c.strokeRect(Q2T[1][2],YQ[1]-EP/2-7,LC,EP+14); c.restore(); bouTP(c,Q2T[1][2]+LC,YQ[1],1,lumGF(T,tLoin4-.2,tParti4-.3)); }
    ecartTP(c,WX,Q2T[1][2],YQ[1]+EP/2+34,le);
    tuyau0(c,WX,YQ[0],LL,'bleu',{lueur:lb}); tuyauTP(c,vx,YQ[1],LC,'vert'); tuyauTP(c,ox,YQ[2],LM,'orange');
    murTP(c,YQ[0]-90,YQ[2]+90,dm); repereTP(c,WX+LM,YQ[0]-70,YQ[2]+80,dp); depasseTP(c,WX+LM,WX+LL,YQ[0],dp);
    c.save(); c.beginPath(); c.rect(0,0,1296,1080); c.clip(); doigtTP(c,T,DG4); c.restore(); K.pastilles(c,T,1,P2([WX,vx-LC/2,ox-LM/2]),OP); }

  /* ---------- la salle de bains ---------- */
  const XL=1010, YT=690, XO=540, XC=990, LB=XC-XO, WB=40;   /* le lavabo ; le trou sous le lavabo, de la sortie du mur (XO) au coude (XC) */
  function salleTP(c,meubles=true){ c.fillStyle='#f6ecd6'; c.fillRect(0,0,1920,340); c.fillStyle='#c6e9f1'; c.fillRect(0,340,1920,460); c.strokeStyle='#eefafd'; c.lineWidth=4; for(let x=0;x<=1920;x+=76){ c.beginPath(); c.moveTo(x,340); c.lineTo(x,790); c.stroke(); } for(let y=340;y<790;y+=76){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#3b8ec4'; c.fillRect(0,332,1920,12); c.fillStyle='#8fb3c0'; c.fillRect(0,784,1920,16);
    let g=c.createLinearGradient(0,800,0,1080); g.addColorStop(0,'#d9d2c3'); g.addColorStop(1,'#ece6da'); c.fillStyle=g; c.fillRect(0,800,1920,280); c.strokeStyle='rgba(140,120,95,.35)'; c.lineWidth=4; for(const y of [846,910,990,1078]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let k=-12;k<=12;k++){ c.beginPath(); c.moveTo(960+k*110,800); c.lineTo(960+k*190,1080); c.stroke(); }
    if(!meubles) return;
    /* le miroir */ forme(c,'#b07a43','#6b3e12',6,boite(XL-170,90,340,240,18)); g=c.createLinearGradient(0,108,0,312); g.addColorStop(0,'#d8f1ff'); g.addColorStop(1,'#a9d8f2'); forme(c,g,null,0,boite(XL-152,108,304,204,10)); c.fillStyle='rgba(255,255,255,.55)'; for(const [x,w] of [[-90,40],[-20,16]]){ c.beginPath(); c.moveTo(XL+x,312); c.lineTo(XL+x+w,312); c.lineTo(XL+x+w+90,108); c.lineTo(XL+x+90,108); c.closePath(); c.fill(); }
    /* la serviette, la patère */ forme(c,'#adb5bd','#495057',4,boite(1690,300,200,16,8)); forme(c,'#ff8fc0','#a61e5a',5,d=>{ d.moveTo(1710,316); d.lineTo(1870,316); d.lineTo(1860,560); d.quadraticCurveTo(1790,576,1720,560); d.closePath(); }); c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.moveTo(1716,520); c.quadraticCurveTo(1790,534,1864,520); c.stroke();
    /* le robinet */ forme(c,'#e9ecef','#495057',5,boite(XL-36,372,72,30,10)); forme(c,'#dee2e6','#495057',5,boite(XL-11,394,22,64,8)); forme(c,'#e03131','#7a1111',4,ell(XL-42,370,13)); forme(c,'#3b8ef0','#0b4a8f',4,ell(XL+42,370,13));
    /* le lavabo : on voit dedans */ forme(c,'#ffffff','#868e96',6,d=>{ d.moveTo(XL-170,486); d.bezierCurveTo(XL-160,580,XL-70,596,XL,596); d.bezierCurveTo(XL+70,596,XL+160,580,XL+170,486); d.closePath(); });
    forme(c,'#ffffff','#868e96',6,ell(XL,486,172,34)); forme(c,'#dde3e8',null,0,ell(XL,490,146,23)); forme(c,'#868e96',null,0,ell(XL,500,14,5));
    /* sous le lavabo : le tuyau qui descend, le coude ; la sortie du mur */ forme(c,'#e9ecef','#868e96',5,boite(XL-17,590,34,YT-590+4,4)); forme(c,'#dee2e6','#868e96',5,boite(XC-4,YT-WB/2-8,XL-XC+30,WB+16,10));
    forme(c,'#ced4da','#495057',5,ell(XO-30,YT,26,34)); forme(c,'#e9ecef','#495057',5,boite(XO-30,YT-WB/2-6,30,WB+12,5));
    /* la boîte à outils */ forme(c,'#e03131','#7a1111',6,boite(110,890,200,110,10)); forme(c,'#c92a2a','#7a1111',5,boite(100,876,220,30,8)); forme(c,null,'#495057',8,d=>{ d.moveTo(170,876); d.lineTo(170,846); d.lineTo(250,846); d.lineTo(250,876); }); forme(c,'#ffd43b','#7a4300',3,boite(198,918,24,14,3)); }
  const SALLE=decorGF(salleTP,true);
  function flaqueTP(c,T,k=1){ c.save(); for(const [x,y,rx,ry] of [[XC+14,836,90,20],[1080,862,120,30],[1160,904,200,46],[1300,950,230,50],[1440,1000,270,54]]) forme(c,'#93cdeb',null,0,ell(x,y,rx*k,ry*k)); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=6; c.lineCap='round';
    for(const [x,y,w] of [[1110,890,70],[1360,986,110],[1520,1010,60]]){ c.beginPath(); c.moveTo(x-w/2*k,y); c.quadraticCurveTo(x,y-8,x+w/2*k,y); c.stroke(); } c.restore(); }
  /* la fuite : des gouttes qui tombent du coude, des ronds dans la flaque */
  function fuiteTP(c,T){ for(let k=0;k<2;k++){ const u=(T*1.15+k*.5)%1, y=YT+18+u*124; forme(c,'#4dabf7','#1864ab',3,d=>{ d.moveTo(XC+10,y-16); d.quadraticCurveTo(XC+20,y,XC+10,y+6); d.quadraticCurveTo(XC,y,XC+10,y-16); d.closePath(); });
      const v=(T*1.15+k*.5+.1)%1; c.save(); c.strokeStyle=`rgba(255,255,255,${.9*(1-v)})`; c.lineWidth=4; c.beginPath(); c.ellipse(XC+12,838,14+50*v,4+10*v,0,0,7); c.stroke(); c.restore(); } }
  /* le tas de tuyaux, couchés par terre, devant */
  const TAS=[['bleu',590,932,440],['rouge',560,984,400],['vert',620,1036,320]];
  function tasTP(c,sansBleu){ for(const [k,x,y,L] of TAS) if(!(sansBleu&&k==='bleu')) tuyau0(c,x,y,L,k,{w:38}); }
  /* l'eau qui coule du robinet */
  function eauTP(c,T,l){ if(l<=.01) return; const y1=mel(462,506,Math.min(1,l*1.4)); c.save(); const g=c.createLinearGradient(XL-13,0,XL+13,0); g.addColorStop(0,'#339af0'); g.addColorStop(.45,'#e7f5ff'); g.addColorStop(1,'#1c7ed6'); c.fillStyle=g; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(XL-12,452,24,y1-452,8); c.fill(); c.stroke();
    if(l>.5) for(let k=0;k<6;k++){ const u=(T*2.2+k/6)%1, a=(k%2?1:-1)*(.5+.25*(k%3)); forme(c,'#4dabf7','#1864ab',2,ell(XL+Math.sin(a)*70*u,500-90*u*(1-u)*2,6,7)); }
    if(l>.5){ c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=4; for(let k=0;k<3;k++){ const u=(T*1.6+k/3)%1; c.globalAlpha=1-u; c.beginPath(); c.ellipse(XL,500,14+60*u,3+9*u,0,0,7); c.stroke(); } } c.restore(); }
  /* les gouttes du « Splatch » */
  function splatTP(c,T){ const u=entreE(T,tSplat-.2,tSplat+.75); if(u<=0||u>=1) return; for(let k=0;k<9;k++){ const a=-PI/2+(k-4)*.32, v=330+(k%3)*60, x=1450+Math.cos(a)*v*u*.95, y=1000+Math.sin(a)*v*u+520*u*u;
      forme(c,'#74c0fc','#1864ab',3,ell(x,y,9,12)); } c.save(); c.strokeStyle=`rgba(255,255,255,${1-u})`; c.lineWidth=7; c.beginPath(); c.ellipse(1450,1004,60+220*u,12+40*u,0,0,7); c.stroke(); c.restore(); }

  /* ---------- Sabrina, plombière : pieds en (x, y) ; mains = [[x, y], [x, y]] (pixels) ; cle = la clé à molette dans la main droite (à l'écran), sinon dans la poche ---------- */
  const PEAU='#b9773f', BPE='#5c3317', SAL='#1c7ed6', SALB='#0b3f80';
  function cleTP(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); forme(c,'#ced4da','#495057',4,boite(-14,-20,28,150,12)); forme(c,'#e03131','#7a1111',4,boite(-16,50,32,86,12));
    forme(c,'#adb5bd','#495057',5,d=>{ d.moveTo(-30,-20); d.lineTo(-30,-74); d.lineTo(-8,-90); d.lineTo(-8,-62); d.lineTo(10,-62); d.lineTo(10,-96); d.lineTo(32,-80); d.lineTo(32,-20); d.closePath(); }); forme(c,'#868e96','#495057',3,ell(0,-34,9,6)); c.restore(); }
  function sabrinaTP(c,x,y,s,T,{mains=null,cle=0,entre=null}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.5*Math.sin(T*2.2);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; forme(c,'rgba(60,34,12,.25)',null,0,ell(0,4,110,15));
    for(const g of [-1,1]){ forme(c,SAL,SALB,5,d=>{ d.moveTo(g*6,-262); d.lineTo(g*62,-262); d.lineTo(g*54,-30); d.lineTo(g*12,-30); d.closePath(); }); forme(c,'#5c3317','#2b1708',4,d=>{ d.moveTo(g*8,-40); d.lineTo(g*58,-40); d.quadraticCurveTo(g*76,-30,g*76,-4); d.lineTo(g*8,-4); d.closePath(); }); }
    forme(c,'#ffd43b','#a86f00',5,boite(-70,-452,140,132,30));
    forme(c,SAL,SALB,6,d=>{ d.moveTo(-50,-404); d.lineTo(50,-404); d.lineTo(52,-300); d.lineTo(66,-296); d.lineTo(64,-240); d.lineTo(-64,-240); d.lineTo(-66,-296); d.lineTo(-52,-300); d.closePath(); }); forme(c,'#4dabf7',SALB,4,boite(-28,-386,56,48,8));
    for(const g of [-1,1]){ forme(c,null,SALB,12,d=>{ d.moveTo(g*44,-400); d.lineTo(g*50,-446); }); forme(c,'#ffd43b','#7a4300',3,ell(g*42,-396,8)); }
    forme(c,'#8a5a2b','#4d2c12',5,boite(-68,-272,136,22,6)); if(!cle) cleTP(c,-38,-250,-.12,.62);
    /* les bras : épaule → main, une manche jaune ; la main par-dessus ce que tient le film */
    const S=[[-62,-430],[62,-430]], H=mains?mains.map(loc):[[-88,-262],cle>1?[128,-560+14*Math.sin(T*5)]:[112,-292+b]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*24, cy=Math.max(sy,hy)+(cle>1&&i?-10:46); c.lineCap='round'; for(const [k,w] of [[BPE,32],[PEAU,23]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); }
      const u=.32, mx=(1-u)*(1-u)*sx+2*u*(1-u)*cx+u*u*hx, my=(1-u)*(1-u)*sy+2*u*(1-u)*cy+u*u*hy; for(const [k,w] of [['#a86f00',42],['#ffd43b',34]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(mx,my); c.stroke(); } c.lineCap='butt'; });
    /* la tête : cheveux noués, bandana rouge à pois */ c.save(); c.translate(0,b*.6); forme(c,'#2b1a12',null,0,ell(0,-600,40,34)); for(const g of [-1,1]) forme(c,PEAU,BPE,4,ell(g*62,-508,11,15)); forme(c,PEAU,BPE,5,ell(0,-512,62,64));
    forme(c,'#2b1a12',null,0,d=>{ d.moveTo(-64,-500); d.quadraticCurveTo(-74,-566,-30,-578); d.lineTo(30,-578); d.quadraticCurveTo(74,-566,64,-500); d.quadraticCurveTo(56,-540,0,-546); d.quadraticCurveTo(-56,-540,-64,-500); d.closePath(); });
    forme(c,'#e03131','#7a1111',5,d=>{ d.moveTo(-60,-540); d.quadraticCurveTo(0,-600,60,-540); d.quadraticCurveTo(0,-562,-60,-540); d.closePath(); }); c.fillStyle='#fff'; for(const [u,v] of [[-34,-560],[-8,-570],[20,-566],[42,-552]]){ c.beginPath(); c.arc(u,v,4.5,0,7); c.fill(); }
    for(const g of [-1,1]){ forme(c,'#fff',BPE,2.5,ell(g*23,-512,13,14)); forme(c,'#212529',null,0,ell(g*23+1,-510,7.5)); forme(c,'#fff',null,0,ell(g*23+4,-513,2.6)); c.strokeStyle='#2b1a12'; c.lineWidth=4; c.beginPath(); c.arc(g*23,-520,17,PI*1.22,PI*1.78); c.stroke(); forme(c,'rgba(255,120,110,.35)',null,0,ell(g*40,-488,11,8)); }
    forme(c,'#8d5a2b',null,0,ell(0,-494,8,6)); forme(c,'#ffffff',BPE,4,d=>{ d.arc(0,-480,20,.15,PI-.15); d.closePath(); }); c.restore();
    if(cle===1) cleTP(c,H[1][0],H[1][1]+10,.12); if(cle>1) cleTP(c,H[1][0],H[1][1]+12,.3*Math.sin(T*5));
    if(entre){ c.save(); c.scale(1/s,1/s); c.translate(-x,-y); entre(); c.restore(); }
    H.forEach(([hx,hy])=>{ forme(c,PEAU,BPE,5,ell(hx,hy,22,20)); forme(c,PEAU,BPE,4,boite(hx-20,hy-26,14,30,7)); }); c.restore(); }
  const SB=[400,1000,1.04];

  function accroche(c,T){ SALLE(c); flaqueTP(c,T); fuiteTP(c,T); tasTP(c,false); sabrinaTP(c,...SB,T,{cle:1}); splatTP(c,T); }
  /* fin de 04b : Sabrina tient le bleu, le pose dans le trou ; le robinet coule */
  const BI=[[finR2,430,630],[tInst-.15,430,630],[tInst+.65,XO,YT]], lache=T=>passe(T,tInst+.85,tInst+1.5);
  function pose(c,T,fin=false){ SALLE(c); flaqueTP(c,T,fin?.8:1); if(!fin&&T<tInst+.65) fuiteTP(c,T); tasTP(c,true); const [x0,y]=fin?[XO,YT]:kf(T,BI), u=fin?1:lache(T), eau=fin?1:passe(T,tCoule-.35,tCoule+.2);
    const bleu=()=>{ tuyau0(c,x0,y,LB,'bleu',{w:WB,ombre:false}); if(x0>=XO-.5&&y>=YT-.5){ for(const x of [XO+130,XO+320]) forme(c,'#adb5bd','#495057',4,boite(x-9,YT-WB/2-8,18,WB+16,5)); } };
    const H=[[x0+20,y],[x0+112,y]].map(([hx,hy],i)=>[mel(hx,i?SB[0]+117:SB[0]-92,u),mel(hy,SB[1]-292*SB[2],u)]);
    if(fin) bleu(); sabrinaTP(c,...SB,T,fin?{cle:2}:{mains:H,entre:bleu}); eauTP(c,T,eau); }

  /* ---------- 05 : trois petites images ---------- */
  const PB=[520,150,1360,760], CEL=[0,1,2].map(i=>[PB[0]+20+i*445,PB[1]+20,430,720]);
  const D05=decorGF(c=>{ salleTP(c,false); forme(c,'#8a5530','#4d2c12',8,boite(...PB,26)); CEL.forEach(([x,y,w,h])=>{ c.save(); c.beginPath(); c.roundRect(x,y,w,h,18); c.clip(); c.fillStyle='#f1eadc'; c.fillRect(x,y,w,h); c.strokeStyle='rgba(150,128,100,.3)'; c.lineWidth=3; for(let v=y+120;v<y+h;v+=150){ c.beginPath(); c.moveTo(x,v); c.lineTo(x+w,v); c.stroke(); }
      c.fillStyle='#7cc3dc'; c.fillRect(x,y,34,h); c.fillStyle='#57a6c2'; c.fillRect(x+24,y,10,h); c.strokeStyle='#245f75'; c.lineWidth=4; c.beginPath(); c.moveTo(x+34,y); c.lineTo(x+34,y+h); c.stroke(); c.restore(); c.strokeStyle='#4d2c12'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); }); },true);
  function appris(c,T){ D05(c); const L=[lumGF(T,tPourA-.1,tMetsA-.3),lumGF(T,tMetsA-.2,tRegA-.3),lumGF(T,tRegA-.1)], w=46, lr=212, lb=340;
    CEL.forEach(([x,y,wc,h],i)=>{ const l=L[i], X=x+34; if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=16*l; c.beginPath(); c.roundRect(x,y,wc,h,18); c.stroke(); c.restore(); } const yr=y+260, yb=y+470;
      if(i===0){ tuyauTP(c,x+262,yr,lr,'rouge',{w,a:-.35}); tuyauTP(c,x+226,yb+10,lb,'bleu',{w,a:.24}); }
      if(i===1){ const u=passe(T,tMetsA-.1,tMetsA+.6); tuyau0(c,X+90*(1-u),yr,lr,'rouge',{w}); tuyau0(c,X+44*(1-u),yb,lb,'bleu',{w}); const dm=lumGF(T,tMemeA-.1,tRegA-.4); murTP(c,yr-70,yb+70,dm,X,10); for(const v of [yr,yb]) bouTP(c,X,v,-1,dm,w); }
      if(i===2){ const dp=lumGF(T,tDepA-.1); tuyau0(c,X,yr,lr,'rouge',{w}); tuyau0(c,X,yb,lb,'bleu',{w}); repereTP(c,X+lr,yr-60,yb+60,dp,5); depasseTP(c,X+lr,X+lb,yb,dp,w); } }); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:1450,sol:1004,ech:184,ry:-.12},appris:{x:252,sol:1000,ech:178,ry:.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM.appris; if(T>=finR2) return TM.salle; if(T>=s1) return TM.cache;
    return {...TM.salle,x:mel(1720,1450,passe(T,0,1.15)),ry:mel(-.9,-.12,passe(T,.85,1.2))}; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) pose(c,T,true); else if(T>=ap) appris(c,T); else if(T>=finR2) pose(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  function geste(P,T,g){ if(T<1.05){ pasMarche(P,T); return true; } if(T>=ap&&T<f){ g.pouce(); return true; } return false; }

  /* ---------- la carte : les mêmes tuyaux, à la même échelle, le mur à gauche ---------- */
  const css=document.createElement('style');
  const puce=(id,x0,L,coul,k)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); d.fillStyle='#7cc3dc'; d.fillRect(0,40,18,142); d.fillStyle='#57a6c2'; d.fillRect(12,40,6,142); d.strokeStyle='#245f75'; d.lineWidth=3; d.beginPath(); d.moveTo(18,40); d.lineTo(18,182); d.stroke();
    tuyau0(d,18+x0*k,111,L*k,coul,{w:Math.round(EP*k*2.4)}); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const k1=296/LL, k2=296/(660+LC);
  const C1=Q1T.map(([k,L],i)=>puce('tpA'+i,0,L,k,k1)), C2=Q2T.map(([k,L,x0],i)=>puce('tpB'+i,x0-WX,L,k,k2)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : des tuyaux en désordre près du mur, et une question */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-40,-150); c.scale(.62,.62); solTP(c); c.restore(); c.lineJoin='round';
    tuyauTP(c,420,170,430,'rouge',{w:64,a:-.18}); tuyauTP(c,560,335,600,'bleu',{w:64,a:.12}); tuyauTP(c,380,445,300,'vert',{w:64,a:-.08}); demandeCT(c,850,170,96,1); }
  miniPaysageGS(outils,s1+.5,`Le plus long${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Les tuyaux de la plombière',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste}) };
};
