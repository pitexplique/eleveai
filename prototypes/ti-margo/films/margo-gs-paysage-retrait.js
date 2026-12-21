/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 26 : « Les fromages du fromager » (notion « Ajouter et enlever »,
   micro gs_pb_retrait), 20/12/2026. Voix (validées le 16/12) : manim/voix/margo-gs-retrait-paysage.json.
   Gaspard est fromager. Il en part : je recule, un de moins, encore un de moins (la bulle DESCEND, les doigts se baissent).
   Q1 : sept fromages de chèvre, un monsieur en achète trois ? A 10, B 4, C 5 → B.
   Q2 : huit dans la boîte fermée, Gaspard en sort deux ? A 7, B 2, C 6 → C (la boîte ne s'ouvre qu'à la réponse).
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : caméra proche, dessins à gauche de la carte (x < 730).
   ============================================================ */
FILMS['retrait']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.74,'01-partent':13.78,'02-verifier':13.69,'03-question':19.305,'03b-reponse':19.535,'04-question':21.975,'04b-reponse':20.865,'05-appris':9.75,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-partent':1.2,'02-verifier':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tG1=m0('Gaspard'), tG2=m0('Gaspard',2), tFab=m0('fabrique'), tVend=m0('vend'), tCompter=m0('compter');
  const m1=m('01-partent'), t5a=m1('cinq'), tDame=m1('dame'), tDeux1=m1('deux'), t5b=m1('cinq',2), D1=[m1('un'),m1('encore')], N1=[m1('quatre'),m1('trois')], tReste1=m1('reste');
  const m2=m('02-verifier'), tVerif=m2('vérifie'), C2=[m2('un'),m2('deux'),m2('trois')], tPart=m2('part'), tPetit=m2('petit');
  const mq1=m('03-question'), t7q=mq1('sept'), tFromQ=mq1('fromages'), tMons=mq1('monsieur'), t3q=mq1('trois'), tComb1=mq1('combien'), tLeve=mq1('lève'), t7q2=mq1('sept',2);
  const mr1=m('03b-reponse'), t7r=mr1('sept'), U1=[mr1('un'),mr1('encore'),mr1('encore',2)], R1=[mr1('six'),mr1('cinq'),mr1('quatre')], t4r2=mr1('quatre',2), tDix=mr1('dix'), tF5=mr1('cinq',2);
  const mq2=m('04-question'), t8q=mq2('huit'), tGasp=mq2('gaspard'), tSort=mq2('sort'), tGout=mq2('goûter'), tComb2=mq2('combien'), tTeteQ=mq2('tête');
  const mr2=m('04b-reponse'), t8r=mr2('huit'), U2=[mr2('un'),mr2('encore')], R2=[mr2('sept'),mr2('six')], tOuvre=mr2('ouvre'), t6ok=mr2('six',2), tDeuxF=mr2('deux'), tF7=mr2('sept',2);
  const mA=m('05-appris'), tAPart=mA('part'), tARec=mA('recule'), tAM1=mA('moins'), tAM2=mA('moins',2), tAEt=mA('et'), tATrouve=mA('trouve');
  const finTitre=tG2-.3, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe FR) ---------- */
  /* relecture 7 : la bulle ne grossit plus que de 8 % (son halo ne sort pas du cadre) ; la lueur suit le contour de l'objet (e = son épaisseur), jamais celle du voisin */
  const zoomFR=(T,t,k)=>Math.min(1.08,zoom(T,t,k));
  const contourFR=(c,l,e,trace)=>{ if(l<=0) return; c.save(); c.setLineDash([]); c.lineJoin='round'; c.fillStyle=c.strokeStyle=`hsl(48 100% ${Math.round(80-18*Math.min(1,l))}%)`; c.lineWidth=2*e; c.beginPath(); trace(); c.stroke(); c.fill(); c.restore(); };
  /* la boutique : mur clair, carreaux bleus, le comptoir (dessus de yS à yF, puis la face) jusqu'à xC ; à droite de xC, le sol */
  function boutiqueFR(c,{yS=540,yF=612,xC=1300,derriere=null}={}){ c.fillStyle='#fff4e0'; c.fillRect(-200,-200,1456,1120);
    for(let i=0;i<16;i++) for(let j=0;j<4;j++){ c.fillStyle=(i+j)%2?'#d0ebff':'#f1f8ff'; c.fillRect(-200+i*96,yS-200+j*50,96,50); }
    if(xC<1256){ c.fillStyle='#dee2e6'; c.fillRect(xC,yS,1456,700); c.fillStyle='#ced4da'; for(let i=0;i<8;i++) for(let j=0;j<6;j++) if((i+j)%2) c.fillRect(xC+i*60,yS+j*60,60,60); }
    if(derriere) derriere(c); const xd=Math.min(xC,1256); c.fillStyle='#d6a66c'; c.fillRect(-200,yS,xd+200,yF-yS); c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(-200,yS); c.lineTo(xd,yS); c.stroke();
    c.fillStyle='#9c6b3f'; c.fillRect(-200,yF,xd+200,600); c.strokeStyle='#7a4f28'; c.lineWidth=5; c.beginPath(); c.moveTo(-200,yF); c.lineTo(xd,yF); if(xC<1256){ c.moveTo(xd,yS); c.lineTo(xd,900); } c.stroke();
    c.strokeStyle='rgba(0,0,0,.14)'; c.lineWidth=3; for(let x=-160;x<xd;x+=110){ c.beginPath(); c.moveTo(x,yF+8); c.lineTo(x,900); c.stroke(); } }
  /* un fromage rond (cylindre) : (x, yB) = le milieu du bas ; w = la largeur, hs = la hauteur du côté */
  function cylFR(c,x,yB,w,hs,{cote,dessus,trait,l=0,a=1,deco=null,e=10}){ if(a<=0) return; const rx=w/2, ry=w*.17; c.save(); c.globalAlpha=Math.min(1,a);
    c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x+4,yB+5,rx*1.02,ry*1.05,0,0,7); c.fill();
    contourFR(c,l,e,()=>{ c.moveTo(x-rx,yB-hs); c.lineTo(x-rx,yB); c.ellipse(x,yB,rx,ry,0,Math.PI,0,true); c.lineTo(x+rx,yB-hs); c.ellipse(x,yB-hs,rx,ry,0,0,Math.PI,true); c.closePath(); });
    c.fillStyle=cote; c.strokeStyle=trait; c.lineWidth=Math.max(2.5,w*.03); c.beginPath(); c.moveTo(x-rx,yB-hs); c.lineTo(x-rx,yB); c.ellipse(x,yB,rx,ry,0,Math.PI,0,true); c.lineTo(x+rx,yB-hs); c.closePath(); c.fill(); c.stroke();
    if(deco) deco(rx,ry,true); c.fillStyle=dessus; c.strokeStyle=trait; c.beginPath(); c.ellipse(x,yB-hs,rx,ry,0,0,7); c.fill(); c.stroke(); if(deco) deco(rx,ry,false); c.restore(); }
  /* la tomme jaune (avec ses trous) et le petit fromage de chèvre blanc */
  const tommeFR=(c,x,yB,w,o={})=>{ const hs=w*.42; cylFR(c,x,yB,w,hs,{cote:'#f59f00',dessus:'#ffe066',trait:'#9c5700',...o,deco:(rx,ry,cote)=>{ c.fillStyle=cote?'#e67700':'#fcc419';
    const L=cote?[[-.55,.45,.08],[.05,.7,.07],[.5,.35,.09]]:[[-.45,-.1,.1],[.12,.3,.08],[.45,-.25,.09],[-.05,-.5,.07]];
    for(const [u,v,r] of L){ c.beginPath(); c.ellipse(x+u*rx,cote?yB-hs+v*hs:yB-hs+v*ry,r*rx,r*rx*(cote?.8:.45),0,0,7); c.fill(); } }}); };
  const chevreFR=(c,x,yB,w,o={})=>{ const hs=w*.6; cylFR(c,x,yB,w,hs,{cote:'#f1f3f5',dessus:'#fff',trait:'#868e96',...o,deco:(rx,ry,cote)=>{ if(!cote) return; c.fillStyle='#ced4da';
    for(const [u,v] of [[-.6,.3],[-.2,.6],[.3,.35],[.62,.7],[.05,.15]]){ c.beginPath(); c.arc(x+u*rx,yB-hs+v*hs,rx*.07,0,7); c.fill(); } }}); };
  /* le panier en osier : (x, yB) = le milieu du bas ; dedans(c, x, yHaut) dessine ce qu'il contient */
  function panierFR(c,x,yB,w,dedans=null,l=0){ const h=w*.5, y0=yB-h; haloCT(c,x,y0,w*.75,w*.6,l);
    c.strokeStyle='#8a5a2b'; c.lineWidth=w*.06; c.beginPath(); c.ellipse(x,y0,w*.4,w*.45,0,Math.PI,0); c.stroke();
    c.fillStyle='#7c4a1e'; c.beginPath(); c.ellipse(x,y0,w/2,w*.1,0,0,7); c.fill(); if(dedans) dedans(c,x,y0);
    c.fillStyle='#d4a056'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,y0); c.lineTo(x+w/2,y0); c.lineTo(x+w*.38,yB); c.lineTo(x-w*.38,yB); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.6)'; c.lineWidth=3; for(let k=1;k<4;k++){ const y=y0+k*h/4, d=w/2-(w*.12)*k/4; c.beginPath(); c.moveTo(x-d,y); c.lineTo(x+d,y); c.stroke(); }
    for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x+k*w*.18,y0); c.lineTo(x+k*w*.14,yB); c.stroke(); }
    c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.ellipse(x,y0,w/2,w*.1,0,0,Math.PI); c.stroke(); }
  /* une personne : chaque bras va de l'épaule à G ou D (main au bout) ; coiffe = 'calot' ou 'beret' ; chapeau = sa couleur ; moustache = un monsieur */
  function personFR(c,x,yBas,s,{haut='#4dabf7',peau='#e0a370',cheveux='#5c3b1e',tablier=null,coiffe=null,chapeau=null,moustache=false,G=[-62,-190],D=[62,-190],l=0,a=1}={}){ if(a<=0) return;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,yBas); c.scale(s,s); haloCT(c,0,-240,100,230,l);
    c.fillStyle='#495057'; c.fillRect(-26,-120,20,120); c.fillRect(6,-120,20,120);
    c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(-42,-290); c.lineTo(42,-290); c.lineTo(56,-110); c.lineTo(-56,-110); c.closePath(); c.fill(); c.stroke();
    if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-34,-262,68,152,10); c.fill(); c.stroke(); c.strokeStyle=tablier; c.lineWidth=5; c.beginPath(); c.moveTo(-26,-262); c.lineTo(-14,-292); c.moveTo(26,-262); c.lineTo(14,-292); c.stroke(); }
    c.lineCap='round'; for(const [sx,[bx,by]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=20; c.beginPath(); c.moveTo(sx*40,-280); c.lineTo(sx*40+(bx-sx*40)*.5,-280+(by+280)*.5); c.stroke(); c.strokeStyle=peau; c.lineWidth=15; c.beginPath(); c.moveTo(sx*40+(bx-sx*40)*.48,-280+(by+280)*.48); c.lineTo(bx,by); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(bx,by,12,0,7); c.fill(); } c.lineCap='butt';
    c.fillStyle=peau; c.beginPath(); c.arc(0,-335,44,0,7); c.fill();
    c.fillStyle=cheveux; c.beginPath(); c.arc(0,-348,46,Math.PI*1.05,Math.PI*1.95); c.fill(); if(!coiffe&&!chapeau){ c.beginPath(); c.arc(0,-392,20,0,7); c.fill(); }
    if(coiffe==='calot'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(-46,-366); c.lineTo(-34,-410); c.lineTo(34,-410); c.lineTo(46,-366); c.closePath(); c.fill(); c.stroke(); }
    if(coiffe==='beret'){ c.fillStyle='#364fc7'; c.strokeStyle='#1c2a6b'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-396); c.lineTo(4,-410); c.stroke(); c.beginPath(); c.ellipse(5,-380,56,21,-.1,0,7); c.fill(); c.stroke(); }
    if(chapeau){ c.fillStyle=chapeau; c.beginPath(); c.ellipse(0,-372,72,16,0,0,7); c.fill(); c.beginPath(); c.roundRect(-38,-420,76,50,[18,18,4,4]); c.fill(); c.fillStyle='#ffd43b'; c.fillRect(-38,-384,76,10); }
    c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-338,5,0,7); c.arc(15,-338,5,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-324,15,.25,Math.PI-.25); c.stroke();
    c.fillStyle='rgba(255,120,120,.45)'; c.beginPath(); c.arc(-26,-322,8,0,7); c.arc(26,-322,8,0,7); c.fill();
    if(moustache){ c.fillStyle=cheveux; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*11,-320,13,6.5,g*.3,0,7); c.fill(); c.stroke(); } } c.restore(); }
  const gaspardFR=(c,x,yBas,s,o={})=>personFR(c,x,yBas,s,{haut:'#4dabf7',tablier:'#fff',coiffe:'calot',cheveux:'#343a40',peau:'#e0a370',...o});
  /* la boîte ronde en bois : (x, yB) = le milieu du bas ; u = le couvercle (0 fermé → 1 ouvert, debout derrière) ; n fromages dedans, vus seulement si vu */
  function boiteFR(c,x,yB,rx,{u=0,n=0,vu=false,linge=false,l=0,lc=0}={}){ const ry=rx*.5, hs=rx*.6, yT=yB-hs; haloCT(c,x,yT,rx*1.3,ry+hs,l);
    const yL=yT-6-rx*.97*u, rL=rx+6;
    if(u>.5){ const k=2*u-1; c.fillStyle='#e8bf7f'; c.strokeStyle='#9c6b30'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yL,rL,ry*1.25*k+2,0,0,7); c.fill(); c.stroke(); c.fillStyle='#f3d9a4'; c.beginPath(); c.ellipse(x,yL,rL*.82,(ry*1.25*k+2)*.82,0,0,7); c.fill(); }
    c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x+5,yB+6,rx*1.02,ry*1.02,0,0,7); c.fill();
    c.fillStyle='#e3b778'; c.strokeStyle='#9c6b30'; c.lineWidth=5; c.beginPath(); c.moveTo(x-rx,yT); c.lineTo(x-rx,yB); c.ellipse(x,yB,rx,ry,0,Math.PI,0,true); c.lineTo(x+rx,yT); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(156,107,48,.45)'; c.lineWidth=3; for(const k of [-.7,-.35,0,.35,.7]){ c.beginPath(); c.moveTo(x+k*rx,yT+ry*Math.sqrt(1-k*k)); c.lineTo(x+k*rx,yB+ry*Math.sqrt(1-k*k)); c.stroke(); }
    if(u>0){ c.save(); c.beginPath(); c.ellipse(x,yT,rx,ry,0,0,7); c.fillStyle=vu?'#f3d9a4':linge?'#fff':'#4a2f17'; c.fill(); c.clip();
      if(!vu&&linge){ /* le torchon à carreaux rouges qui couvre les fromages : on ne voit pas combien il en reste */ c.fillStyle='rgba(224,49,49,.35)'; for(let k=-6;k<=6;k++){ c.fillRect(x+k*rx*.2-rx*.05,yT-ry,rx*.1,ry*2); c.fillRect(x-rx,yT+k*ry*.2-ry*.05,rx*2,ry*.1); } }
      if(vu&&n){ haloCT(c,x,yT,rx*.95,ry*.95,lc); const P=n===6?[[-.56,-.34],[0,-.34],[.56,-.34],[-.56,.36],[0,.36],[.56,.36]]:[[-.56,0],[0,0],[.56,0]];
        for(const [p,q] of P){ const cx=x+p*rx, cy=yT+q*ry+rx*.05, a=rx*.235, b=rx*.11; c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(cx,cy+rx*.07,a,b,0,0,7); c.fill(); c.stroke(); c.fillRect(cx-a,cy,a*2,rx*.07); c.fillStyle='#fff'; c.beginPath(); c.ellipse(cx,cy,a,b,0,0,7); c.fill(); c.stroke(); } }
      c.restore(); c.strokeStyle='#9c6b30'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yT,rx,ry,0,0,7); c.stroke(); }
    if(u<=.5){ const k=1-2*u, e=Math.max(2,ry*k+3); c.fillStyle='#c98f4a'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.moveTo(x-rL,yL); c.lineTo(x-rL,yL+18*k); c.ellipse(x,yL+18*k,rL,e,0,Math.PI,0,true); c.lineTo(x+rL,yL); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#e3a95c'; c.beginPath(); c.ellipse(x,yL,rL,e,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.strokeStyle='#c98f4a'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yL,rL*.5,e*.5,0,0,7); c.fill(); c.stroke(); } }
  const croixFR=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  /* la bulle qui compte : N[i] à partir de ts[i] ; quand le nombre baisse, la bulle DESCEND (petit plongeon) */
  function compteFR(c,T,x,y,r,N,ts,{lueurs=null,hop=true}={}){ let i=-1; ts.forEach((t,k)=>{ if(T>=t) i=k; }); if(i<0) return; const u=entreE(T,ts[i],ts[i]+.55), dy=hop&&i>0?30*Math.sin(Math.PI*u):0;
    bulleNbGS(c,x,y+dy,N[i],{r,z:i===0||!hop?zoomFR(T,ts[i],.4):1,lueur:lueurs?lueurs(i):(u<1?.9:0)}); }
  /* il part : de (xa, ya, wa) vers (xb, yb, wb), en arc ; u = 0 → 1 */
  const volFR=(u,[xa,ya,wa],[xb,yb,wb],h=150)=>{ const v=douxE(u); return [xa+(xb-xa)*v,ya+(yb-ya)*v-h*Math.sin(Math.PI*v),wa+(wb-wa)*v]; };
  /* la bulle du nombre vole dans la tête (comme le bus) */
  function voleFR(c,T,t0,n,[x,y,r],[X,Y,R,qx,qy],{z=1,lueur=0}={}){ const u=douxE(entreE(T,t0,t0+.9)); if(u<1) bulleNbGS(c,x+(X-x)*u,y+(Y-y)*u,n,{r,z,lueur:u>0?0:lueur}); else penseeCT(c,X,Y,R,n,qx,qy,{z:zoomFR(T,t0+.9,.35)}); }

  /* 01 et 02 : la planche de cinq tommes ; la dame et son panier à droite du comptoir */
  const X5=[125,285,445,605,765], W5=130, YB5=566, XC=1300;
  const dameX=T=>T<s2?1300-270*douxE(entreE(T,tDame-.7,tDame+.6)):1030+300*douxE(entreE(T,s2+.2,tVerif+1.8)), dameA=T=>T<s2?entreE(T,tDame-.7,tDame-.2):1-entreE(T,tVerif+.6,tVerif+1.8);
  const PANIER5=(x)=>[x-63,715-210+76+85];
  function planche5FR(c,T,n=5){ c.fillStyle='#e0b47a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(40,540,810,52,10); c.fill(); c.stroke(); c.fillStyle='#b8834a'; c.beginPath(); c.roundRect(40,590,810,16,6); c.fill(); c.stroke(); }
  /* Q1 : l'étagère à deux étages ; Q2 : la boîte et l'assiette */
  const TOP=[-15,115,245,375], BOT=[50,180,310], YT1=436, YB1=650, W7=100, PAN1=[575,655,200], DANS1=[-62,0,62];
  const SORT=[['T',3],['B',2],['T',2]], posQ1=([r,i])=>r==='T'?[TOP[i],YT1]:[BOT[i],YB1];
  const BX=190, BYB=612, BRX=170, ASS=[[432,640],[528,640]], PT=[12,94,70,-74,232], CPT=[450,106,64];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ boutiqueFR(c,{yS:640,yF:700}); /* trois dessins : un fromage qui part ; des doigts qui se baissent ; la boîte qui s'ouvre sur ceux qui restent */
      const P=[[18,'p1'],[378,'p2'],[738,'p3']], lum=[T>=tAPart-.2&&T<tARec-.3,T>=tARec-.2&&T<tAEt-.2,T>=tATrouve-.2];
      P.forEach(([x],k)=>{ haloCT(c,x+150,415,190,265,lum[k]?.9:0); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x,190,300,450,28); c.fill(); c.stroke(); });
      /* 1 : la planche, un fromage s'envole dans le panier */
      c.fillStyle='#e0b47a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(38,372,142,30,8); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; for(const x of [50,144]){ c.beginPath(); c.moveTo(x,402); c.lineTo(x+24,402); c.lineTo(x+12,436); c.closePath(); c.fill(); } /* ses deux équerres : la planche est fixée au mur */
      const u=entreE(T,tAPart-.3,tAPart+.8), [x1,y1,w1]=volFR(u,[109,384,116],[214,540,104],130);
      panierFR(c,214,615,166,(c,x,y)=>{ if(u>=1) tommeFR(c,x,y+8,104); }); if(u<1) tommeFR(c,x1,y1,w1,{l:u>0?.8:0});
      /* 2 : la main, cinq doigts, puis quatre, puis trois */
      mainLeveeE(c,528,534,2.25,T>=tAM2?3:T>=tAM1?4:5,'#1c7ed6');
      /* 3 : la boîte s'ouvre sur ceux qui restent */
      boiteFR(c,888,548,132,{u:douxE(entreE(T,tATrouve-.4,tATrouve+.5)),n:3,vu:true,lc:T>=tATrouve+.5?.8:0});
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2; const bras=enR?(T>=tOuvre-.4&&T<tOuvre+1.4):(T>=tSort-.5&&T<tSort+1.6);
      boutiqueFR(c,{yS:560,yF:700,derriere:c=>gaspardFR(c,585,790,1.25,{G:bras?[-96,-330]:[-62,-190],D:bras?[96,-330]:[62,-190],l:!enR&&T>=tGasp-.1&&T<tSort-.4?.7:0})});
      /* l'assiette et les deux petits fromages sortis */
      c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(484,648,106,24,0,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.ellipse(480,642,104,22,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#e9ecef'; c.beginPath(); c.ellipse(480,640,78,14,0,0,7); c.stroke();
      const uB=enR?douxE(entreE(T,tOuvre-.2,tOuvre+.8)):douxE(entreE(T,tSort-.9,tSort-.1))-douxE(entreE(T,tSort+1.2,tSort+1.9));
      boiteFR(c,BX,BYB,BRX,{u:uB,n:6,vu:enR&&T>=tOuvre-.2,linge:!enR,lc:enR&&T>=t6ok-.1&&T<tDeuxF-.3?.9:0,l:!enR&&T>=tComb2&&T<tComb2+1.6?.6:0});
      for(let k=0;k<2;k++){ const v=enR?1:entreE(T,tSort+k*.25,tSort+.7+k*.25); if(v<=0) continue; const [x,y,w]=volFR(v,[BX,BYB-110,44],[ASS[k][0],ASS[k][1],62],110);
        const l=enR?(T>=U2[k]-.05&&T<tOuvre-.4?(T<(k?R2[1]:R2[0])+.6?1:.35):T>=tDeuxF-.1&&T<tF7-.3?.9:0):(T>=tGout-.2&&T<tComb2-.3?.6:0); chevreFR(c,x,y,w,{l}); }
      if(enR){ penseeCT(c,PT[0],PT[1],PT[2],8,PT[3],PT[4],{z:1+.12*Math.max(0,1-Math.abs(T-t8r-.3)*3)});
        if(T>=tF7){ bulleNbGS(c,CPT[0],CPT[1],7,{r:CPT[2],z:zoomFR(T,tF7,.4),coul:GRIS}); croixFR(c,CPT[0],CPT[1],46,zoomFR(T,tF7+.5,.4)); }
        else if(T>=tDeuxF){ bulleNbGS(c,CPT[0],CPT[1],2,{r:CPT[2],z:zoomFR(T,tDeuxF,.4),coul:GRIS}); croixFR(c,CPT[0],CPT[1],46,zoomFR(T,tDeuxF+.5,.4)); }
        else compteFR(c,T,CPT[0],CPT[1],CPT[2],[7,6],R2,{lueurs:i=>T>=t6ok-.1?1:T<R2[i]+.6?.9:0,hop:true}); }
      else { if(T>=t8q) voleFR(c,T,tTeteQ-.9,8,[BX,140,66],PT,{z:zoomFR(T,t8q,.4),lueur:T<t8q+1?1:0}); if(T>=tComb2) demandeCT(c,CPT[0],CPT[1],62,zoomFR(T,tComb2,.4)); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1;
      /* le monsieur et son panier ; pendant la question il lève trois doigts */
      const mx=enR?612:612+260*(1-douxE(entreE(T,tMons-.6,tMons+.4))), ma=enR?1:entreE(T,tMons-.6,tMons-.1), leve=!enR&&T>=t3q-.25;
      boutiqueFR(c,{yS:560,yF:700,derriere:c=>personFR(c,mx,800,1.25,{haut:'#2f9e44',cheveux:'#adb5bd',peau:'#f1c27d',coiffe:'beret',moustache:true,G:leve?[-104,-352]:[-62,-190],a:ma})});
      if(leve) mainLeveeE(c,mx-130,800-445,.82,3,'#f1c27d',{lueur:T<tComb1-.3?.8:0});
      /* l'étagère */
      c.fillStyle='#b8834a'; c.strokeStyle='#7c4a1e'; c.lineWidth=4; for(const x of [-86,432]){ c.beginPath(); c.roundRect(x,YT1,16,YB1-YT1+6,4); c.fill(); c.stroke(); } c.fillStyle='#e0b47a'; c.beginPath(); c.roundRect(-92,YT1-4,548,20,6); c.fill(); c.stroke();
      const part=SORT.map((p,k)=>enR?entreE(T,U1[k]-.1,R1[k]-.15):0);
      panierFR(c,PAN1[0],PAN1[1],PAN1[2],(c,x,y)=>{ part.forEach((u,k)=>{ if(u>=1) chevreFR(c,x+DANS1[k],y+16,56); }); });
      const reste=enR&&T>=t4r2-.1&&T<tDix-.3, tous=!enR&&T>=tFromQ-.1&&T<tMons-.4;
      [...TOP.map((x,i)=>['T',i]),...BOT.map((x,i)=>['B',i])].forEach(p=>{ const k=SORT.findIndex(s=>s[0]===p[0]&&s[1]===p[1]); if(k>=0&&part[k]>0) return; const [x,y]=posQ1(p), i=(p[0]==='T'?0:4)+p[1];
        chevreFR(c,x,y,W7,{a:enR?1:entreE(T,q1+.2+i*.07,q1+.5+i*.07),l:reste||tous?.7:0}); });
      SORT.forEach((p,k)=>{ const u=part[k]; if(u<=0||u>=1) return; const [x0,y0]=posQ1(p), [x,y,w]=volFR(u,[x0,y0,W7],[PAN1[0]+DANS1[k],PAN1[1]-PAN1[2]*.5+16,56],[105,170,70][k]); chevreFR(c,x,y,w,{l:.8}); });
      if(enR){ if(T>=tF5){ bulleNbGS(c,20,110,5,{r:66,z:zoomFR(T,tF5,.4),coul:GRIS}); croixFR(c,20,110,46,zoomFR(T,tF5+.5,.4)); }
        else if(T>=tDix){ bulleNbGS(c,20,110,10,{r:66,z:zoomFR(T,tDix,.4),coul:GRIS}); croixFR(c,20,110,46,zoomFR(T,tDix+.5,.4)); }
        else { compteFR(c,T,20,110,66,[7,6,5,4],[r1,...R1],{lueurs:i=>i===0?(T>=t7r-.1&&T<t7r+.8?1:0):T>=t4r2-.1?1:T<R1[i-1]+.6?.9:0}); if(T>=t7r-.2) mainsCT(c,250,282,7-nbDitGS(T,R1),.95); } }
      else { if(T>=t7q) bulleNbGS(c,20,110,7,{r:66,z:zoomFR(T,t7q,.4),lueur:T<t7q+1?1:0}); if(T>=tComb1) demandeCT(c,440,86,58,zoomFR(T,tComb1,.4)); if(T>=t7q2-.1) mainsCT(c,250,282,7,.95*Math.min(1,zoomFR(T,t7q2-.1,.4))); }
      tab.maj(); return; }
    if(T>=s1){ const v=T>=s2; boutiqueFR(c,{yS:520,yF:612,xC:XC,derriere:c=>gaspardFR(c,-15,720,1.3,{G:[-46,-180],D:[46,-180]})}); planche5FR(c,T);
      /* la dame entre, achète deux tommes, puis s'en va avec son panier */
      const dx=dameX(T), da=dameA(T); if(da>0){ personFR(c,dx,715,1.2,{haut:'#e64980',chapeau:'#be4bdb',cheveux:'#7a4a2a',peau:'#f1c27d',a:da}); c.save(); c.globalAlpha=da;
        panierFR(c,dx-74,630,150,(c,x,y)=>{ for(let k=0;k<2;k++) if(v||T>=N1[k]-.15) tommeFR(c,x+(k?36:-36),y+10,68); }); c.restore(); }
      for(let i=0;i<5;i++){ if(i>=3&&v){ if(T>=tPart-.1){ const l=.5+.4*Math.sin((T-tPart)*6); c.save(); c.setLineDash([12,10]); c.strokeStyle=`rgba(232,89,12,${Math.min(1,(T-tPart+.1)*3)})`; c.lineWidth=6; c.beginPath(); c.ellipse(X5[i],YB5-30,64,56,0,0,7); c.stroke(); c.restore(); haloCT(c,X5[i],YB5-30,70,62,l*.6); } continue; }
        if(i>=3){ const k=4-i, u=entreE(T,D1[k]-.1,N1[k]-.15); if(u>=1) continue; if(u>0){ const [x,y,w]=volFR(u,[X5[i],YB5,W5],[dameX(T)-74+(k?36:-36),565,68],170); tommeFR(c,x,y,w,{l:.8}); continue; } }
        const l=v?(T>=C2[i]-.1?(T<C2[i]+.9?1:.4):0):(i>=3&&T>=tDeux1-.1&&T<t5b-.3?.7:i<3&&T>=tReste1-.1?.75:0); tommeFR(c,X5[i],YB5,W5,{l}); }
      if(v){ compteFR(c,T,285,132,84,[1,2,3],C2,{hop:false,lueurs:i=>i===2&&T>=tPetit-.2?1:T<C2[i]+.7?.9:0}); }
      else { compteFR(c,T,455,132,84,[5,4,3],[t5a,...N1],{lueurs:i=>i===0?(T<t5a+.9||T>=t5b-.1&&T<t5b+.8?1:0):i===2&&T>=tReste1-.1?1:T<N1[i-1]+.6?.9:0}); if(T>=t5b-.2) mainLeveeE(c,238,330,1.3,5-nbDitGS(T,N1),'#1c7ed6',{lueur:N1.some(t=>T>=t&&T<t+.6)?.9:0}); }
      tab.maj(); return; }
    /* l'accroche : la boutique, les étagères de grosses tommes, Gaspard derrière son comptoir */
    const lf=T>=tFab-.1&&T<tVend+.6?.6:0, salue=T>=tG1-.2&&T<tG1+1.6;
    boutiqueFR(c,{yS:560,yF:640,derriere:c=>{
    for(const y of [250,440]){ c.fillStyle='#e0b47a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(445,y,715,20,6); c.fill(); c.stroke(); for(let k=0;k<4;k++) tommeFR(c,528+k*160,y,130,{l:lf}); }
    for(let k=0;k<3;k++){ const x=560+k*230+Math.sin(T*1.3+k)*8; c.strokeStyle='rgba(130,201,30,.55)'; c.lineWidth=6; c.beginPath(); c.moveTo(x,120); c.bezierCurveTo(x+25,95,x-25,70,x,45); c.stroke(); }

    gaspardFR(c,220,850,1.45,{G:salue?[-100,-380]:[-62,-190],l:T>=tG2-.1&&T<tG2+2?.7:0}); }});
    tommeFR(c,560,600,150,{l:T>=tCompter-.1?.5:0}); chevreFR(c,800,604,96); chevreFR(c,940,604,96);
    tab.maj(); }

  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:1,phrase:phraseCT(`🧀 …${NBSP}?`,[tComb1,tComb1+.6]),pause:phraseCT('✋',[tLeve]),
      choix:[[mainsSvgGS(10),mq1('dix')],[mainsSvgGS(4),mq1('quatre')],[mainsSvgGS(5),mq1('cinq')]],reponse:phraseCT(`🧀${NBSP}${NBSP}4`,[R1[2]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:2,phrase:phraseCT(`🧀 …${NBSP}?`,[tComb2,tComb2+.6]),pause:phraseCT('💭',[tTeteQ]),
      choix:[[mainsSvgGS(7),mq2('sept')],[mainsSvgGS(2),mq2('deux',2)],[mainsSvgGS(6),mq2('six')]],reponse:phraseCT(`🧀${NBSP}${NBSP}6`,[R2[1]])})];
  /* la miniature : cinq tommes sur la planche, une s'envole vers le panier (aucune réponse) */
  const tomM=(x,y,w)=>{ const rx=w/2, ry=w*.17, hs=w*.42; return `<g stroke="#9c5700" stroke-width="5"><path d="M${x-rx} ${y-hs} V${y} A${rx} ${ry} 0 0 0 ${x+rx} ${y} V${y-hs} Z" fill="#f59f00"/><ellipse cx="${x}" cy="${y-hs}" rx="${rx}" ry="${ry}" fill="#ffe066"/><ellipse cx="${x-rx*.4}" cy="${y-hs}" rx="${rx*.12}" ry="${ry*.4}" fill="#fcc419" stroke="none"/><ellipse cx="${x+rx*.35}" cy="${y-hs+ry*.3}" rx="${rx*.1}" ry="${ry*.35}" fill="#fcc419" stroke="none"/></g>`; };
  miniPaysageGS(outils,s1+2,`Combien<br>en reste-t-il${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="910" height="437" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#fff4e0"/><path d="M0 330 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#d6a66c"/><rect x="20" y="350" width="600" height="40" rx="10" fill="#e0b47a" stroke="#8a5a2b" stroke-width="5"/>${[120,300,480].map(x=>tomM(x,372,156)).join('')}<path d="M575 300 Q610 190 650 175" fill="none" stroke="#e8590c" stroke-width="9" stroke-dasharray="18 14"/>${tomM(720,190,130)}<g stroke="#8a5a2b" stroke-width="10" fill="none"><path d="M770 330 A100 110 0 0 1 970 330"/></g><path d="M740 330 H990 L960 440 H770 Z" fill="#d4a056" stroke="#8a5a2b" stroke-width="6"/><path d="M752 372 H978 M762 408 H968" stroke="rgba(138,90,43,.6)" stroke-width="4"/></svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les fromages du fromager',ceinture:0,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
