/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 32 : « Les vitres de la verrière » (notion « Les formes », micro gs_forme_pareille), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-pareille-paysage.json.
   Flora est verrière. L'atelier (plein écran) : la grande fenêtre a deux trous, la lumière passe en couleur sur le sol ; à la fin, elle est finie.
   L'établi lumineux (ardoise), vu d'en haut : les vitres sont posées à plat, elles tournent et glissent, rien ne flotte.
   Q1 : la verte (carré droit) ? A triangle rouge, B petit carré jaune penché, C rectangle bleu → B.
   Q2 : la violette (rectangle debout) ? A rectangle orange penché, B carré rose, C triangle vert → A.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire ; 1, 2, 3, 4 seulement quand la voix les dit.
   ============================================================ */
FILMS['forme-pareille']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':14.46,'01-tourne':20.85,'02-taille':12.565,'03-question':17.83,'03b-reponse':18.765,'04-question':17.385,'04b-reponse':17.95,'05-appris':10.155,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-tourne':1.4,'02-taille':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':2.6,'05-appris':1.4});
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tCouleurs=m0('couleurs'), tRetr=m0('retrouver'), tTourne0=m0('tourné');
  const m1=m('01-tourne'), tSuis=m1('suis'), D1=[m1('Un'),m1('deux'),m1('trois')], tTri=m1('triangle'), tMain=m1('Maintenant'), t3b=m1('trois',2), tMeme1=m1('même');
  const m2=m('02-taille'), tJau2=m2('jaune'), tRou2=m2('rouge'), tTaille=m2('taille'), tCoul=m2('couleur'), tMais=m2('Mais'), tDeux2=m2('deux',2), tTri2=m2('triangles');
  const mq=m('03-question'), tVerte=mq('verte');
  const mr=m('03b-reponse'), tTourR=mr('tourne'), t4=mr('quatre'), tPar=mr('pareils'), tCar=mr('carré'), tVerR=mr('verte'), tPench=mr('penchée'), tPetite=mr('petite'), tRouR=mr('rouge'), t3=mr('trois'), tBleR=mr('bleue'), tLong=mr('deux'), tCourt=mr('deux',2);
  const mq2=m('04-question'), tVio=mq2('violette');
  const ms=m('04b-reponse'), tRed=ms('redresse'), tLo2=ms('Deux'), tCo2=ms('deux',2), tRect=ms('rectangle'), tVioR=ms('violette'), tRose=ms('rose'), t4r=ms('quatre'), tPar2=ms('pareils'), tVer2=ms('verte'), t3r=ms('trois'), tReg=ms('Regarde');
  const mA=m('05-appris'), tTouA=mA('tourner'), tGrA=mA('grandir'), tCoA=mA('couleur'), tCotA=mA('regarde'), tRecA=mA('reconnais');
  const finTitre=m0('Flora')-.1, bulle=(c,x,y,n,t,o={})=>bulleNbGS(c,x,y,n,{r:66,z:zoom(T_,t,.3),...o}); let T_=0;

  /* ---------- l'atelier, en plein écran (suffixe FP) ---------- */
  const FX=960, FY=64, FL=660, FH=704, SOL=800, W0=600, E0=FL/W0;    /* la fenêtre : milieu, haut, largeur, hauteur ; dedans : repère 600 × 640 */
  const VITRES=[['bleu',{type:'rectangle',x:95,y:160,t:256,r:1.85,a:PI/2}],['rouge',{type:'triangle',x:95,y:505,t:144,a:0}],['violet',{type:'disque',x:300,y:102,t:160}],
    ['vert',{type:'triangle',x:300,y:512,t:176,a:PI}],['rose',{type:'carre',x:505,y:160,t:114,a:PI/4}],['jaune',{type:'carre',x:300,y:315,t:160,a:0},1],['orange',{type:'rectangle',x:505,y:480,t:256,r:1.85,a:PI/2},1]];
  /* où tombe la lumière de chaque vitre, sur le sol : [x, y, demi-largeur], dans l'ordre de VITRES */
  const SOLS=[[800,858,96],[775,992,118],[985,858,96],[1010,992,118],[1352,858,96],[1168,858,96],[1290,992,130]];
  const X0=FX-FL/2, vEcran=F=>({...F,x:X0+F.x*E0,y:FY+F.y*E0,t:F.t*E0});
  function atelierFP(c,finie){ let g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#f6d9ae'); g.addColorStop(1,'#e6b884'); c.fillStyle=g; c.fillRect(0,0,1920,SOL);
    g=c.createRadialGradient(FX,420,200,FX,420,900); g.addColorStop(0,'rgba(255,250,225,.95)'); g.addColorStop(1,'rgba(255,250,225,0)'); c.fillStyle=g; c.fillRect(0,0,1920,SOL);
    g=c.createLinearGradient(0,SOL,0,1080); g.addColorStop(0,'#a56a3c'); g.addColorStop(1,'#c58a55'); c.fillStyle=g; c.fillRect(0,SOL,1920,280); c.strokeStyle='rgba(80,45,20,.35)'; c.lineWidth=4; for(let k=-9;k<=9;k++){ c.beginPath(); c.moveTo(FX+k*130,SOL); c.lineTo(FX+k*250,1080); c.stroke(); }
    c.fillStyle='#8a5530'; c.fillRect(0,SOL-22,1920,22);
    /* le casier : de grandes feuilles de verre, debout (à gauche) */
    [['#66d9e8',34],['#ff8787',88],['#ffd43b',142],['#8ce99a',196],['#b197fc',250]].forEach(([k,x],i)=>{ c.save(); c.shadowColor=k; c.shadowBlur=34; c.fillStyle=k; c.globalAlpha=.9; c.fillRect(x,430+(i%2)*46,44,340-(i%2)*46); c.restore(); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(x+7,446+(i%2)*46,9,300-(i%2)*46); });
    c.fillStyle='#8a5530'; c.strokeStyle='#5c3317'; c.lineWidth=5; for(const y of [560,748]){ c.beginPath(); c.roundRect(10,y,310,32,6); c.fill(); c.stroke(); }
    /* la fenêtre : ciel derrière, plomb entre les cases, bois autour */
    c.save(); c.shadowColor='#fff6cf'; c.shadowBlur=90; c.fillStyle='#fff'; c.fillRect(X0-20,FY-20,FL+40,FH+40); c.restore(); c.fillStyle='#7a4a26'; c.strokeStyle='#4d2c12'; c.lineWidth=6; c.beginPath(); c.roundRect(X0-32,FY-32,FL+64,FH+64,12); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.rect(X0,FY,FL,FH); c.clip(); g=c.createLinearGradient(0,FY,0,FY+FH); g.addColorStop(0,'#bfe6ff'); g.addColorStop(1,'#fffbe6'); c.fillStyle=g; c.fillRect(X0,FY,FL,FH);
    c.fillStyle='rgba(255,255,255,.5)'; for(let k=-3;k<8;k++){ c.beginPath(); c.moveTo(X0+k*150,FY+FH); c.lineTo(X0+k*150+40,FY+FH); c.lineTo(X0+k*150+340,FY); c.lineTo(X0+k*150+300,FY); c.closePath(); c.fill(); }
    c.strokeStyle=PLOMB_GF; c.lineWidth=11; const tr=(a,b,d,e)=>{ c.beginPath(); c.moveTo(X0+a*E0,FY+b*E0); c.lineTo(X0+d*E0,FY+e*E0); c.stroke(); }; tr(190,0,190,640); tr(410,0,410,640); tr(0,320,190,320); tr(410,320,600,320); tr(190,205,410,205); tr(190,425,410,425); c.restore();
    c.strokeStyle='#4d2c12'; c.lineWidth=8; c.strokeRect(X0,FY,FL,FH);
    for(const [k,F,trou] of VITRES) if(!trou||finie) formeGF(c,vEcran(F),{coul:k,verre:true,ep:12}); else formeGF(c,vEcran(F),{coul:'#ffffff',bord:PLOMB_GF,ep:12});
    /* la lumière de couleur : une nappe floue sur le sol, sous chaque vitre (floue exprès : jamais une forme déformée) */
    c.save(); c.beginPath(); c.rect(0,SOL,1920,280); c.clip(); c.filter='blur(16px)'; VITRES.forEach(([k,F,trou],i)=>{ if(trou&&!finie) return; const [x,y,w]=SOLS[i]; c.fillStyle=COUL_GF[k][0]; c.globalAlpha=.85; c.beginPath(); c.ellipse(x,y,w,42,0,0,7); c.fill(); c.fillStyle='#fff'; c.globalAlpha=.3; c.beginPath(); c.ellipse(x,y,w*.55,18,0,0,7); c.fill(); }); c.filter='none'; c.restore(); }
  const ATELIER=[decorGF(c=>atelierFP(c,false),true),decorGF(c=>atelierFP(c,true),true)];
  /* les rayons de couleur descendent de chaque vitre vers le sol ; l = leur force */
  function rayonsFP(c,T,finie,l){ if(l<=0) return; c.save(); c.beginPath(); c.rect(0,FY+FH+34,1920,1080); c.clip(); c.filter='blur(9px)'; const y0=FY+FH;   /* sous le cadre : la fenêtre reste nette */
    VITRES.forEach(([k,F,trou],i)=>{ if(trou&&!finie) return; const V=vEcran(F), [x1,y1,w]=SOLS[i], r=V.t*(F.type==='rectangle'?.27:.42), g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,'rgba(255,255,255,.75)'); g.addColorStop(.35,COUL_GF[k][0]); g.addColorStop(1,COUL_GF[k][0]);
      c.globalAlpha=l*(y1>900?.5:1)*(.3+.1*Math.sin(T*1.6+i*1.9)); c.fillStyle=g; c.beginPath(); c.moveTo(V.x-r,y0); c.lineTo(V.x+r,y0); c.lineTo(x1+w,y1); c.lineTo(x1-w,y1); c.closePath(); c.fill(); });
    c.filter='none'; c.restore(); }
  /* la poussière d'or dans la lumière */
  function poussiereFP(c,T){ c.save(); for(let k=0;k<34;k++){ const x=640+(k*137)%760+Math.sin(T*.5+k)*24, y=120+((k*83+T*(9+k%5*3))%720), b=.4+.6*Math.abs(Math.sin(T*1.1+k*2)); c.fillStyle=`rgba(255,248,205,${.75*b})`; c.beginPath(); c.arc(x,y,3+k%3*1.5,0,7); c.fill(); } c.restore(); }
  /* Flora : cheveux roux, lunettes de protection sur la tête, tablier de cuir, gros gants ; (x, yBas) = ses pieds */
  function floraFP(c,x,yBas,s,bras=.2){ c.save(); c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(x,yBas,100*s,16*s,0,0,7); c.fill(); c.restore(); personneGS(c,x,yBas,s,{haut:'#4263eb',tablier:false,cheveux:'#c2410c',peau:'#f2c49b',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineWidth=3; c.strokeStyle='#5c3317';
    c.fillStyle='#a9744f'; c.beginPath(); c.moveTo(-28,-262); c.lineTo(28,-262); c.lineTo(34,-206); c.lineTo(46,-196); c.lineTo(54,-84); c.lineTo(-54,-84); c.lineTo(-46,-196); c.lineTo(-34,-206); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-262); c.lineTo(-20,-290); c.moveTo(26,-262); c.lineTo(20,-290); c.stroke(); c.fillStyle='#8a5a38'; c.beginPath(); c.roundRect(-26,-160,52,40,6); c.fill(); c.stroke();
    c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-352,45,PI*1.12,PI*1.88); c.stroke(); c.lineWidth=4; for(const g of [-1,1]){ c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(g*17,-383,16,11,0,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15,-338,7,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15+2.5,-340.5,2.5,0,7); c.fill(); }
    c.lineCap='round'; for(const g of [-1,1]) for(const [coul,l] of [['#1c2f8f',25],['#4263eb',19]]){ /* les manches, bien visibles sur le mur */ c.strokeStyle=coul; c.lineWidth=l; c.beginPath(); c.moveTo(g*38,-276); c.lineTo(g*(62+30*bras),-190-70*bras); c.stroke(); } c.lineCap='butt';
    c.fillStyle=PEAU_GF.gant[0]; c.strokeStyle='#8f4d00'; c.lineWidth=3; for(const g of [-1,1]){ const u=62+30*bras, v=-190-70*bras; c.beginPath(); c.arc(g*u,v,19,0,7); c.fill(); c.stroke(); } c.restore(); }
  const FLX=1665, FLY=1010, FLS=1.86, gantFP=b=>[FLX-(62+30*b)*FLS,FLY-(190+70*b)*FLS];
  function dessinerAtelier(T,finie){ const c=K.fond; ATELIER[finie?1:0](c); const l=finie?(T<f?lumGF(T,tReg-.2,1e9,1.2):1):.75+.25*lumGF(T,tCouleurs-1.4,tCouleurs+1.2,.6,.6); rayonsFP(c,T,finie,l); poussiereFP(c,T);
    if(!finie){ /* « de toutes les couleurs » : chaque vitre brille à son tour */ VITRES.filter(v=>!v[2]).forEach(([k,F],i)=>{ const t=tCouleurs-1.5+i*.35, h=lumGF(T,t,t+.5); if(h>0) formeGF(c,vEcran(F),{coul:k,verre:true,ep:12,lueur:h}); }); }
    else if(T<f) [5,6].forEach(i=>{ const [k,F]=VITRES[i]; const h=lumGF(T,tReg+.7+(i-5)*.5,tReg+4.2); if(h>0) formeGF(c,vEcran(F),{coul:k,verre:true,ep:12,lueur:h}); });
    /* Flora lève une vitre triangle, le bord posé sur son gant : elle tourne autour du gant */
    const b=finie?1:douxE(entreE(T,tRetr-.9,tRetr-.2)), [gx,gy]=gantFP(b); floraFP(c,FLX,FLY,FLS,.15+.85*b);
    if(!finie&&T>=tRetr-.9){ const [hx,hy]=gantFP(.15+.85*b), t=175, ri=t/(2*Math.sqrt(3)), dx=-44, a=-.8*douxE(entreE(T,tTourne0-.9,tTourne0+.7)), z=Math.min(1,.05+b);
      formeGF(c,{type:'triangle',x:hx+(dx*Math.cos(a)+Math.sin(a)*(ri+4))*z,y:hy+(dx*Math.sin(a)-Math.cos(a)*(ri+4))*z,t:t*z,a},{coul:'bleu',verre:true,ep:14}); c.fillStyle=PEAU_GF.gant[0]; c.strokeStyle='#8f4d00'; c.lineWidth=5; c.beginPath(); c.arc(hx,hy,19*FLS,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(hx-10,hy-22,12,24,.35,0,7); c.fill(); c.stroke(); } }

  /* ---------- l'établi lumineux, vu d'en haut ---------- */
  const ETABLI=decorGF(c=>{ c.fillStyle='#8a5530'; c.fillRect(-106,0,1268,720); c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=3; for(const y of [6,14,706,714]){ c.beginPath(); c.moveTo(-106,y); c.lineTo(1162,y); c.stroke(); }
    const g=c.createRadialGradient(400,330,60,430,340,900); g.addColorStop(0,'#fffef8'); g.addColorStop(.55,'#fff3cf'); g.addColorStop(1,'#ffdf9b'); c.fillStyle=g; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.roundRect(-86,20,1228,680,16); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(-83,23,1222,674,14); c.clip(); c.fillStyle='rgba(255,255,255,.55)'; for(const [x,w] of [[-40,120],[330,60],[720,190]]){ c.beginPath(); c.moveTo(x,720); c.lineTo(x+w,720); c.lineTo(x+w+300,0); c.lineTo(x+300,0); c.closePath(); c.fill(); } c.restore(); });
  const vitre=(c,F,coul,o={})=>formeGF(c,F,{coul,verre:true,ep:14,...o});

  /* les questions : le modèle en haut à gauche, un « ? » à la place de la réponse, trois vitres sur l'établi (les mêmes que sur la carte) */
  const YM=190, XM=175, XR=520, YC=546, XC=[86,322,588];
  const V1={type:'carre',x:XM,y:YM,t:256,a:0}, C1=[['rouge',{type:'triangle',x:XC[0],y:YC+16,t:216,a:.22}],['jaune',{type:'carre',x:XC[1],y:YC,t:156,a:.5}],['bleu',{type:'rectangle',x:XC[2],y:YC,t:206,r:1.85,a:-.3}]];
  const V2={type:'rectangle',x:XM,y:YM,t:272,r:1.8,a:-PI/2}, C2=[['orange',{type:'rectangle',x:XC[0]-12,y:YC,t:206,r:1.8,a:-.42}],['rose',{type:'carre',x:XC[1],y:YC,t:156,a:.24}],['vert',{type:'triangle',x:XC[2]-12,y:YC+14,t:216,a:-.3}]];
  const P1=C1.map(v=>v[1]), P2q=C2.map(v=>v[1]), D1p={dirs:[-2.2,-.9,-1.3],tourne:[0,1,0]}, D2={dirs:[-2.2,-.9,-.75],tourne:[1,0,0]};   /* les pastilles A, B, C */
  /* la vitre glisse sur l'établi, poussée par le gant de Flora */
  function arrive(c,T,t,F,coul){ const u=douxE(entreE(T,t-1.1,t-.1)), y=F.y-420*(1-u); if(T<t-1.1) return; /* la main vient d'en haut à droite */ vitre(c,{...F,y},coul,{lueur:lumGF(T,t,t+1)}); const v=douxE(entreE(T,t+.5,t+1.2)); if(v<1) { const d=(F.type==='rectangle'?F.t/F.r:F.t)/2, a=-.5; doigtGF(c,F.x+d-14+520*v*Math.cos(a),y+10+520*v*Math.sin(a),.95,a,{qui:'gant'}); }; }

  function questionFP(c,T,q,V,coulV,C,noms,tV){ ETABLI(c); arrive(c,T,tV,V,coulV); if(T>=tV+1.4) demandeCT(c,XR,YM,84,zoom(T,tV+1.4,.4)); C.forEach(([k,F],i)=>{ const l=lumGF(T,noms[i],noms[i]+1.1); vitre(c,{...F,t:F.t*(1+.08*l)},k,{lueur:l}); }); if(q===q1) K.pastilles(c,T,0,P1,D1p); else K.pastilles(c,T,1,P2q,D2); }

  const cq1=['rouge','jaune','bleue'].map(w=>mq(w)), cq2=['orange','rose','verte'].map(w=>mq2(w));
  function reponse1(c,T){ ETABLI(c); const J=C1[1][1], droit={...J,a:0}, sur={...V1}, cote={...V1,x:XR};
    const a=douxE(entreE(T,tTourR-.1,tTourR+1.25)), g=douxE(entreE(T,t4-1.15,t4-.15)), d=douxE(entreE(T,tVerR-1.15,tVerR-.1));
    const F=T<t4-1.15?melangeGF(J,droit,a):T<tVerR-1.15?melangeGF(droit,sur,g):melangeGF(sur,cote,d);
    const tr=lumGF(T,t3,tBleR-.3), lo=lumGF(T,tLong,tCourt-.05), co=lumGF(T,tCourt);
    const cj=Math.max(lumGF(T,t4,tCar-.4),lumGF(T,tVerR,tPench-.7)), cv=lumGF(T,tVerR,tPench-.7), li=Math.max(lumGF(T,tPench,tRouR-.3),0);
    if(T>=t4-1.15) formeGF(c,J,{coul:'jaune',pointille:true,ep:9,alpha:1}); if(li>0){ formeGF(c,J,{coul:'jaune',verre:true,ep:14,alpha:li,lueur:lumGF(T,tPench,tRouR-.3)}); }
    vitre(c,V1,'vert',{cotes:cotesGF(4,[0,1,2,3],cv)}); vitre(c,C1[0][1],'rouge',{cotes:cotesGF(3,[0,1,2],tr)}); vitre(c,C1[2][1],'bleu',{cotes:[0,1,2,3].map(k=>k%2?co:lo)});
    vitre(c,F,'jaune',{cotes:cotesGF(4,[0,1,2,3],cj),lueur:lumGF(T,tCar,tVerR-1.3)*.9});
    if(T>=tTourR-.5&&T<t4+.1){ const v=douxE(entreE(T,t4-.2,t4+.1)), [x,y]=pointCoteGF(F,2,.5); doigtGF(c,x+24,y-30+420*v,.9,PI/2-.25); }
    if(T>=t4&&T<tVerR-1.2) bulle(c,XM,YM,4,t4); if(T>=t3&&T<tBleR-.2) bulle(c,XC[0],YC+16,3,t3,{r:40}); K.pastilles(c,T,0,P1,D1p); }
  function reponse2(c,T){ ETABLI(c); const O=C2[0][1], droit={...O,a:-PI/2,x:O.x+0}, sur={...V2}, cote={...V2,x:XR};
    const a=douxE(entreE(T,tRed-.1,tRed+1.05)), g=douxE(entreE(T,tLo2-1.15,tLo2-.15)), d=douxE(entreE(T,tVioR-1.15,tVioR-.1));
    const F=T<tLo2-1.15?melangeGF(O,droit,a):T<tVioR-1.15?melangeGF(droit,sur,g):melangeGF(sur,cote,d);
    const lo=lumGF(T,tLo2,tCo2-.05), co=lumGF(T,tCo2,tRect-.3), deux=lumGF(T,tVioR,tRose-.4), rs=lumGF(T,t4r,tVer2-.3), vt=lumGF(T,t3r);
    vitre(c,V2,'violet',{cotes:cotesGF(4,[0,1,2,3],deux)}); if(T>=tLo2-1.15) formeGF(c,O,{coul:'orange',pointille:true,ep:9});
    vitre(c,C2[1][1],'rose',{cotes:cotesGF(4,[0,1,2,3],rs)}); vitre(c,C2[2][1],'vert',{cotes:cotesGF(3,[0,1,2],vt)});
    vitre(c,F,'orange',{cotes:T>=tVioR-.2?cotesGF(4,[0,1,2,3],deux):[0,1,2,3].map(k=>k%2?co:lo),lueur:lumGF(T,tRect,tVioR-1.3)*.9});
    if(T>=tRed-.5&&T<tLo2+.1){ const v=douxE(entreE(T,tLo2-.2,tLo2+.1)); doigtGF(c,F.x+20,F.y+40+420*v,.9,PI/2-.25); }
    if(T>=t4r&&T<tVer2-.2) bulle(c,XC[1],YC,4,t4r,{r:46}); if(T>=t3r) bulle(c,XC[2]-12,YC+14,3,t3r,{r:40}); K.pastilles(c,T,1,P2q,D2); }

  /* 01 : la vitre bleue, le doigt suit ses côtés, puis la tourne */
  const T1={type:'triangle',x:490,y:398,t:440,a:0}, E1=[[0,D1[0]-2.1,D1[0],.75],[1,D1[1]-1.3,D1[1],PI/2],[2,D1[2]-1.3,D1[2],2.35]];
  function scene1(c,T){ ETABLI(c); const a=2.75*douxE(entreE(T,tMain+.6,t3b-.1)), F={...T1,a}, n=nbDitGS(T,D1), vif=lumGF(T,tTri,tMain+.1), re=lumGF(T,t3b);
    const l=k=>T<D1[2]+1?(k<n?1:0):Math.max(vif,re,.0); vitre(c,F,'bleu',{ep:18,cotes:[0,1,2].map(l),lueur:lumGF(T,tMeme1)*.9});
    if(n&&(T<tMain+.1||T>=t3b)) bulle(c,990,150,T<t3b?n:3,T<t3b?D1[n-1]:t3b,{r:88});
    if(T>=tSuis-.6&&T<D1[2]+.9){ const e=suiviGF(T,T1,E1), en=1-douxE(entreE(T,tSuis-.6,tSuis+.2)), so=douxE(entreE(T,D1[2]+.35,D1[2]+.9)), v=500*(en+so); doigtGF(c,e.x+Math.cos(e.a)*v,e.y+Math.sin(e.a)*v,1.1,e.a); }
    if(T>=tMain&&T<t3b+.5){ const p=.55+a, R=150, en=1-douxE(entreE(T,tMain,tMain+.6)), so=douxE(entreE(T,t3b-.1,t3b+.5)), v=560*(en+so); doigtGF(c,F.x+Math.cos(p)*R,F.y+Math.sin(p)*R+v,1.1,PI/2-.35+.5*(a/2.75)); } }
  /* 02 : la petite jaune glisse sur la grande rouge */
  const G2={type:'triangle',x:760,y:430,t:560,a:0}, P2={type:'triangle',x:170,y:470,t:250,a:0};
  function scene2(c,T){ ETABLI(c); const u=douxE(entreE(T,tMais+.1,tDeux2-.5)), F={...P2,x:P2.x+(G2.x-P2.x)*u,y:P2.y+(G2.y-P2.y)*u}, tr=lumGF(T,tDeux2,1e9,.3), tc=lumGF(T,tCoul,tMais-.2);
    vitre(c,G2,'rouge',{ep:18,cotes:cotesGF(3,[0,1,2],tr),lueur:Math.max(lumGF(T,tRou2,tTaille-.6),lumGF(T,tTaille+.35,tCoul-.4),tc)});
    vitre(c,F,'jaune',{ep:16,cotes:cotesGF(3,[0,1,2],tr),lueur:Math.max(lumGF(T,tJau2,tRou2-.4),lumGF(T,tTaille,tTaille+.5),tc)});
    if(T>=tMais-.5&&T<tDeux2+.3){ const en=1-douxE(entreE(T,tMais-.5,tMais+.05)), so=douxE(entreE(T,tDeux2-.35,tDeux2+.3)); doigtGF(c,F.x,F.y+30+460*(en+so),1.05,PI/2+.15); } }
  /* 05 : trois petits établis, un par idée ; tout est là dès le début */
  const PAN=[-86,331,748], PL=394;
  const FOND5=decorGF(c=>{ c.fillStyle='#8a5530'; c.fillRect(-106,0,1268,720); c.strokeStyle='rgba(60,30,10,.3)'; c.lineWidth=4; for(let y=60;y<720;y+=90){ c.beginPath(); c.moveTo(-106,y); c.lineTo(1162,y); c.stroke(); } for(const x of PAN){ const g=c.createRadialGradient(x+PL/2,350,40,x+PL/2,360,440); g.addColorStop(0,'#fffef8'); g.addColorStop(1,'#ffe6ad'); c.fillStyle=g; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.roundRect(x,56,PL,608,26); c.fill(); c.stroke(); } });
  function scene5(c,T){ FOND5(c); const vifs=[lumGF(T,tTouA,tGrA-.3),lumGF(T,tGrA,tCotA-.4),lumGF(T,tCotA)]; vifs.forEach((l,i)=>{ if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=14*l; c.beginPath(); c.roundRect(PAN[i],56,PL,608,26); c.stroke(); c.restore(); } });
    const cx=i=>PAN[i]+PL/2; vitre(c,{type:'triangle',x:cx(0),y:372,t:290,a:2*PI*douxE(entreE(T,tTouA-.6,tGrA+.2))},'bleu');
    const gr=douxE(entreE(T,tGrA-.1,tGrA+.7)), pc=douxE(entreE(T,tCoA-.25,tCoA)); const F={type:'carre',x:cx(1),y:360,t:130+150*gr,a:0}; if(pc<1) vitre(c,F,'rouge'); if(pc>0) vitre(c,F,'vert',{alpha:pc});
    c.save(); c.beginPath(); c.roundRect(PAN[2]+3,59,PL-6,602,24); c.clip(); const R={type:'rectangle',x:cx(2),y:330,t:330,r:1.8,a:PI/2}, d=(tRecA-tCotA)/4;
    const et=[0,1,2,3].map(k=>[(k+3)%4,tCotA+k*d-.1,tCotA+(k+1)*d-.18,[PI/2-.12,PI/2-.14,PI/2,PI/2+.14][k]]); const tous=lumGF(T,tRecA); vitre(c,R,'violet',{cotes:[0,1,2,3].map(k=>{ const i=et.findIndex(e=>e[0]===k); return Math.max(tous,lumGF(T,et[i][2])); })}); const e=suiviGF(T,R,et), so=(1-douxE(entreE(T,tCotA-.75,tCotA-.1))+douxE(entreE(T,tRecA,tRecA+.7)))*560; doigtGF(c,e.x+Math.cos(e.a)*so,e.y+Math.sin(e.a)*so,.72,e.a,{cadre:[PAN[2]+3,59,PL-6,602]}); c.restore(); }

  const plein=T=>T<s1||(T>=tReg-.25&&T<ap)||T>=f?{x:T>=f?420:400,sol:1000,ech:190,ry:.12}:null;
  function dessiner(T){ T_=T; if(plein(T)){ dessinerAtelier(T,T>=s1); return; } const c=tab.c; tab.effacer();
    if(T>=ap) scene5(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) questionFP(c,T,q2,V2,'violet',C2,cq2,tVio); else if(T>=r1) reponse1(c,T); else if(T>=q1) questionFP(c,T,q1,V1,'vert',C1,cq1,tVerte); else if(T>=s2) scene2(c,T); else scene1(c,T);
    tab.maj(); }

  const svg=([k,F])=>choixSvgGF(F,{coul:k,verre:true,ep:14},{w:330,h:222,k:.94});
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:q2,choix:C1.map((v,i)=>[svg(v),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:tReg-.25,choix:C2.map((v,i)=>[svg(v),cq2[i]])})];
  const mv=(F,k)=>formeSvgGF(F,{coul:k,verre:true,ep:16});
  miniPaysageGS(outils,s1+.5,`La même forme${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><rect width="1000" height="560" rx="36" fill="#fff0c2"/>${mv({type:'carre',x:208,y:280,t:310,a:0},'vert')}${mv({type:'triangle',x:540,y:170,t:236,a:.22},'rouge')}${mv({type:'carre',x:728,y:418,t:166,a:.5},'jaune')}${mv({type:'rectangle',x:828,y:150,t:246,r:1.85,a:-.3},'bleu')}</svg></div>`);
  return { clips,FIN,titre:'Les vitres de la verrière',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tReg-.25,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tReg-.25]],f,plein}) };
};
