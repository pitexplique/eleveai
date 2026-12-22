/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 48 : « Les crêpes de la crêpière » (notion « Le temps », micro gs_temps_ordre), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 48). Voix : manim/voix/margo-gs-temps-ordre-paysage.json.
   Tout le film en PLEIN ÉCRAN. La crêperie (00, fin de 04b, 06) : Maëlle, crêpière, la POÊLE tenue par la main ; la crêpe qui saute retombe DANS la poêle.
   Les trois étapes = trois GRANDES images (panneaux) bien séparées : le BOL (la pâte), la PLAQUE (la crêpe cuit), l'ASSIETTE (la crêpe pliée).
   Chacune apparaît, ou s'allume, au mot qui la dit (d'abord, ensuite, enfin). Aucune heure, aucun chiffre, aucun texte.
   02 : les images se mélangent (l'assiette passe en premier, par-dessous) ; l'assiette est vide, le doigt de Ti Margo plie du vide ; croix rouge.
   Q1 : l'ordre mélangé ; A l'assiette, B le bol, C la plaque → B. À la réponse, l'assiette repasse par-dessous à la fin : bol, plaque, assiette.
   Q2 : trois bandes de trois assiettes : A jaune (croquée, vide, entière), B bleue (vide, entière, croquée), C verte (entière, croquée, vide) → C.
   Ceinture blanche. Compte à rebours 10 s.
   ============================================================ */
FILMS['temps-ordre']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':14.96,'01-recette':13.215,'02-desordre':9.815,'03-question':17.16,'03b-reponse':13.89,'04-question':18.775,'04b-reponse':16.71,'05-appris':7.545,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const PW=380, PH=500, PY=250, SX=[40,445,850], PCX=SX.map(x=>x+PW/2), PCY=PY+PH/2, BAS=PCY+PH/2+18+PH*.45/2;
  const CX0=860, CX1=1340, CY=716;   /* le comptoir de la crêperie */
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-recette':1.4,'02-desordre':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tFaim=m0('faim'), tMae0=m0('Maëlle'), tSaut=m0('sauter'), tDab0=m0("d'abord"), tEns0=m0('ensuite'), tEnf0=m0('enfin');
  const m1=m('01-recette'), tDab1=m1("D'abord"), tMel1=m1('mélange'), tFar=m1('farine'), tOeuf=m1('œufs'), tLait=m1('lait'), tPate1=m1('pâte'), tEns1=m1('Ensuite'), tVerse=m1('verse'), tPlaq1=m1('plaque'), tCuit1=m1('cuit'), tEnf1=m1('Enfin'), tPlie1=m1('plie'), tAss1=m1("l'assiette");
  const m2=m('02-desordre'), tPlie2=m2('plie'), tCuire=m2('cuire'), tImp=m2('Impossible'), tFaite=m2('faite'), tOrdre=m2("L'ordre");
  const mq=m('03-question'), cq1=["l'assiette",'bol','plaque'].map(w=>mq(w));
  const mr=m('03b-reponse'), tDabR=mr("D'abord"), tBolR=mr('bol'), tEnsR=mr('Ensuite'), tCuitR=mr('cuit'), tEnfR=mr('enfin'), tAssR=mr("l'assiette"), tSans=mr('Sans');
  const mq2=m('04-question'), tMiam=mq2('Miam'), tBande=mq2('bande'), tSuis=mq2('Suis'), cq2=['jaune','bleue','verte'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tDab4=ms("D'abord"), tEnt4=ms('entière'), tEns4=ms('Ensuite'), tCroq4=ms('croque'), tEnf4=ms('enfin'), tVide4=ms('vide'), tJau4=ms('jaune'), tBle4=ms('bleue'), tRev4=ms('revient'), tJaim=ms("J'aimerais");
  const mA=m('05-appris'), tPourA=mA('Pour'), tDabA=mA("d'abord"), tEnsA=mA('ensuite'), tEnfA=mA('enfin');
  const finTitre=tMae0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR2=tJaim-.25;

  /* ---------- outils (suffixe CR) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  const kf=(T,L)=>{ if(T<=L[0][0]) return L[0].slice(1); for(let i=1;i<L.length;i++) if(T<L[i][0]){ const u=douxE(entreE(T,L[i-1][0],L[i][0])); return L[i].slice(1).map((v,j)=>L[i-1][j+1]+(v-L[i-1][j+1])*u); } return L[L.length-1].slice(1); };
  const PEAU='#f2c39b', BPE='#9c5b34', MARB='#1c3f80';

  /* une main de Maëlle qui entre par le haut du panneau (la manche de sa marinière), la paume en (x, y) */
  function mainCR(c,x,y,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round';
    forme(c,'#ffffff',MARB,5,boite(-24,-900,48,866,10)); c.fillStyle=MARB; for(let v=-80;v>-900;v-=46) c.fillRect(-22,v,44,14);
    forme(c,PEAU,BPE,4,boite(-17,-44,34,30,8)); forme(c,PEAU,BPE,4,ell(0,-6,27,24)); forme(c,PEAU,BPE,4,boite(-34,-20,16,30,8)); c.restore(); }

  /* le BOL : (cx, by) = le dessous du pied ; k = l'échelle. pate, farine, oeufs, lait (0 → 1) ; fouet = sa place (-1 → 1) ; main = la main de Maëlle tient le fouet */
  function bolCR(c,cx,by,k,{pate=1,farine=0,oeufs=0,lait=0,fouet=0,main=false,lueur=0}={}){ c.save(); c.translate(cx,by); c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
    forme(c,'rgba(80,50,20,.22)',null,0,ell(0,2,120,16));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=40; forme(c,null,'#ffd43b',14,ell(0,-150,162,50)); c.restore(); }
    /* l'intérieur, le fond */ forme(c,'#e9cfa6','#8a5a2b',6,ell(0,-150,150,40));
    if(lait>.01){ c.save(); c.globalAlpha*=Math.min(1,lait); forme(c,'#f3f6fb','#c5d0dc',3,ell(0,-142,124,28)); c.restore(); }
    if(farine>.01){ c.save(); c.globalAlpha*=Math.min(1,farine); forme(c,'#ffffff','#ced4da',3,d=>{ d.moveTo(-110,-146); d.quadraticCurveTo(-58,-210,-6,-146); d.closePath(); }); forme(c,'#ffffff',null,0,ell(-58,-146,52,12)); c.restore(); }
    if(oeufs>.01){ c.save(); c.globalAlpha*=Math.min(1,oeufs); for(const [x,y] of [[38,-150],[84,-140]]){ forme(c,'#fffdf5','#dee2e6',2,ell(x,y,30,14)); forme(c,'#ffb300','#e67700',3,ell(x+2,y-2,14,9)); forme(c,'#fff3bf',null,0,ell(x-2,y-5,4,3)); } c.restore(); }
    if(pate>.01){ c.save(); c.globalAlpha*=Math.min(1,pate); forme(c,'#f6dc8c','#d4a73c',3,ell(0,-142,128,30)); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.beginPath(); c.ellipse(-12,-146,60,10,0,PI*1.1,PI*1.9); c.stroke(); c.restore(); }
    /* le fouet : les fils plongent dans la pâte, le manche monte à droite */
    const wx=40*fouet, hx=wx+96, hy=-318;
    c.strokeStyle='#868e96'; c.lineWidth=6; for(const d of [-34,-6,22]){ c.beginPath(); c.moveTo(wx+d,-146); c.quadraticCurveTo(wx+d*1.6+30,-230,wx+48,-246); c.stroke(); }
    forme(c,null,'#495057',4,ell(wx+48,-246,12,6,-.6)); c.strokeStyle='#5c3317'; c.lineWidth=22; c.beginPath(); c.moveTo(wx+50,-248); c.lineTo(hx,hy); c.stroke(); c.strokeStyle='#a9744f'; c.lineWidth=14; c.stroke();
    if(main) mainCR(c,hx+2,hy+8,-.5);
    /* l'avant du bol : par-dessus le bas des fils */
    const g=c.createLinearGradient(0,-150,0,0); g.addColorStop(0,'#fffaf0'); g.addColorStop(1,'#f0d4a8');
    forme(c,g,'#8a5a2b',6,d=>{ d.ellipse(0,-150,150,40,0,0,PI); d.bezierCurveTo(-150,-60,-96,-16,-56,-16); d.lineTo(56,-16); d.bezierCurveTo(96,-16,150,-60,150,-150); d.closePath(); });
    c.save(); c.beginPath(); c.ellipse(0,-150,150,40,0,0,PI); c.bezierCurveTo(-150,-60,-96,-16,-56,-16); c.lineTo(56,-16); c.bezierCurveTo(96,-16,150,-60,150,-150); c.closePath(); c.clip();
    c.strokeStyle='#3b8ef0'; c.lineWidth=16; c.beginPath(); c.ellipse(0,-112,152,40,0,0,PI); c.stroke(); c.lineWidth=7; c.beginPath(); c.ellipse(0,-88,148,38,0,0,PI); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-96,-96,14,34,.35,0,7); c.fill(); c.restore();
    forme(c,'#e6c393','#8a5a2b',5,boite(-60,-18,120,18,6)); c.restore(); }

  /* la PLAQUE à crêpes : (cx, by) = le bas du socle. crepe = sa taille (0 → 1), cuit (0 → 1), vapeur, louche (0 → 1 : elle verse), main = la main de Maëlle tient la louche */
  function plaqueCR(c,cx,by,k,T,{crepe=1,cuit=1,vapeur=0,louche=0,main=false,lueur=0}={}){ c.save(); c.translate(cx,by); c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
    forme(c,'rgba(80,50,20,.22)',null,0,ell(0,2,150,16));
    let g=c.createLinearGradient(-130,0,130,0); g.addColorStop(0,'#5c636a'); g.addColorStop(.45,'#adb5bd'); g.addColorStop(1,'#495057');
    forme(c,g,'#212529',5,d=>{ d.moveTo(-132,-80); d.lineTo(-120,-6); d.quadraticCurveTo(0,10,120,-6); d.lineTo(132,-80); d.closePath(); });
    forme(c,'#e03131','#7a1111',4,ell(86,-40,11)); forme(c,'#212529',null,0,ell(86,-40,4));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=40; forme(c,null,'#ffd43b',14,ell(0,-84,180,56)); c.restore(); }
    forme(c,'#343a40','#111315',6,ell(0,-84,166,48)); forme(c,'#212529',null,0,ell(0,-86,150,40)); c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-86,132,33,0,PI*1.15,PI*1.6); c.stroke();
    if(crepe>.01){ const f=mix('#f8e7ae','#efb04c',cuit), b=mix('#e0c47a','#b5651d',cuit); forme(c,f,b,4,ell(0,-86,140*crepe,37*crepe));
      if(cuit>.3){ c.save(); c.globalAlpha*=Math.min(1,(cuit-.3)*1.6); c.fillStyle='#c46d1e'; for(const [x,y,r] of [[-70,-92,9],[-24,-76,7],[30,-98,10],[72,-80,7],[-40,-102,6],[10,-84,6],[96,-94,5],[-98,-80,5]]){ c.beginPath(); c.ellipse(x*crepe,-86+(y+86)*crepe,r*1.3,r*.6,0,0,7); c.fill(); } c.restore(); } }
    if(vapeur>.01){ c.save(); c.globalAlpha*=Math.min(1,vapeur)*.85; c.strokeStyle='#ffffff'; c.lineWidth=9; for(const [x,p] of [[-60,0],[0,1.3],[60,2.6]]){ const v=(T*.9+p/3)%1; c.globalAlpha=Math.min(1,vapeur)*.85*Math.sin(PI*v); c.beginPath(); for(let s=0;s<=1;s+=.1){ const yy=-130-s*120-v*30, xx=x+16*Math.sin(s*7+T*3+p); s?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } c.restore(); }
    if(louche>.01){ /* la louche penchée ; la pâte coule au milieu */ c.save(); c.translate(30,-226); c.rotate(-.5*Math.min(1,louche*1.4));
      if(louche>.25){ c.save(); c.rotate(.5*Math.min(1,louche*1.4)); const h=Math.min(1,(louche-.25)*3); c.strokeStyle='#f6dc8c'; c.lineWidth=16; c.beginPath(); c.moveTo(-50,8); c.quadraticCurveTo(-44,60,-36,60+80*h); c.stroke(); c.restore(); }
      forme(c,'#ced4da','#495057',5,d=>{ d.moveTo(-58,0); d.quadraticCurveTo(-58,52,0,52); d.quadraticCurveTo(58,52,58,0); d.closePath(); }); forme(c,'#f6dc8c','#d4a73c',3,ell(0,0,56,10));
      c.strokeStyle='#495057'; c.lineWidth=14; c.beginPath(); c.moveTo(54,0); c.lineTo(118,-96); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=7; c.stroke();
      if(main) mainCR(c,120,-100,-.1); c.restore(); }
    c.restore(); }

  /* l'ASSIETTE : (cx, cy) = son milieu. crepe (0 → 1), pli (0 = ronde → 1 = pliée en quatre), bouchees (0, 1, 2), miettes */
  function assietteCR(c,cx,cy,k,{crepe=1,pli=1,bouchees=0,miettes=0,lueur=0}={}){ c.save(); c.translate(cx,cy); c.scale(k,k); c.lineJoin='round';
    forme(c,'rgba(80,50,20,.22)',null,0,ell(0,14,170,92));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=40; forme(c,null,'#ffd43b',14,ell(0,0,182,104)); c.restore(); }
    forme(c,'#ffffff','#868e96',5,ell(0,0,172,94)); forme(c,null,'#74c0fc',10,ell(0,0,158,85)); forme(c,'#f8f9fa','#dee2e6',3,ell(0,4,118,62));
    if(miettes>.01){ c.save(); c.globalAlpha*=Math.min(1,miettes); c.fillStyle='#d08a3c'; for(const [x,y,r] of [[-40,10,6],[-12,30,4],[26,-14,5],[50,22,7],[-62,-12,4],[8,6,3],[70,-4,4]]){ c.beginPath(); c.ellipse(x,y,r,r*.7,0,0,7); c.fill(); } c.restore(); }
    if(crepe>.01){ c.save(); c.globalAlpha*=Math.min(1,crepe); c.scale(1,.55); const A=2*PI-PI*pli, th=PI/2+.42*pli, R=150, ox=-Math.cos(th)*R*.42*pli, oy=6-Math.sin(th)*R*.42*pli, a0=th-A/2, a1=th+A/2;
      const sect=d=>{ if(A<2*PI-.01) d.moveTo(ox+Math.cos(a1)*R,oy+Math.sin(a1)*R); d.arc(ox,oy,R,a0,a1); d.closePath(); };
      const BQ=[...Array(bouchees)].map((_,b)=>{ const a=th+(b-(bouchees-1)/2)*.66; return [ox+Math.cos(a)*(R+12),oy+Math.sin(a)*(R+12)]; }), RB=60;
      if(bouchees){ c.beginPath(); c.rect(-1000,-1000,2000,2000); for(const [bx,by] of BQ){ c.moveTo(bx+RB,by); c.arc(bx,by,RB,0,2*PI); } c.clip('evenodd'); }
      c.save(); c.translate(0,16); forme(c,'#c97b2c',null,0,sect); c.restore();
      c.save(); c.beginPath(); sect(c); c.clip(); const g=c.createRadialGradient(ox,oy+R*.3,10,ox,oy,R); g.addColorStop(0,'#f7c766'); g.addColorStop(1,'#e9a443'); c.fillStyle=g; c.fillRect(-300,-300,600,600);
        c.fillStyle='rgba(176,92,20,.55)'; for(const [u,v,r] of [[.45,-.5,11],[.7,-.15,9],[.55,.35,12],[.82,.55,8],[.3,.05,8],[.62,-.85,9],[.35,.75,7],[.85,-.6,7]]){ const a=th+v*Math.min(A,PI)/2; c.beginPath(); c.ellipse(ox+Math.cos(a)*R*u,oy+Math.sin(a)*R*u,r*1.4,r,0,0,7); c.fill(); }
        if(pli>.5){ const ex=Math.cos(th+PI/2)*R, ey=Math.sin(th+PI/2)*R, nx=Math.cos(th)*14, ny=Math.sin(th)*14; c.save(); c.globalAlpha*=Math.min(1,(pli-.5)*2); c.lineCap='round'; c.strokeStyle='rgba(176,92,20,.55)'; c.lineWidth=16; c.beginPath(); c.moveTo(ox+ex+nx*1.6,oy+ey+ny*1.6); c.lineTo(ox-ex+nx*1.6,oy-ey+ny*1.6); c.stroke(); c.strokeStyle='rgba(255,240,190,.8)'; c.lineWidth=10; c.beginPath(); c.moveTo(ox+ex+nx*.4,oy+ey+ny*.4); c.lineTo(ox-ex+nx*.4,oy-ey+ny*.4); c.stroke(); c.restore(); }
              c.restore(); forme(c,null,'#b5651d',5,sect); c.restore();
      if(bouchees&&crepe>.01){ c.save(); c.globalAlpha*=Math.min(1,crepe); c.scale(1,.55); const A=2*PI-PI*pli, th=PI/2+.42*pli, R=150, ox=-Math.cos(th)*R*.42*pli, oy=6-Math.sin(th)*R*.42*pli, a0=th-A/2, a1=th+A/2;
        c.beginPath(); if(A<2*PI-.01) c.moveTo(ox+Math.cos(a1)*R,oy+Math.sin(a1)*R); c.arc(ox,oy,R,a0,a1); c.closePath(); c.clip();
        for(let b=0;b<bouchees;b++){ const a=th+(b-(bouchees-1)/2)*.66; forme(c,null,'#b5651d',6,ell(ox+Math.cos(a)*(R+12),oy+Math.sin(a)*(R+12),60)); } c.restore(); } }
    c.restore(); }

  /* ---------- un panneau (une grande image) : son milieu (cx, cy), son échelle s ; quoi = 'bol', 'plaque', 'assiette' ; o = l'état du dessin ---------- */
  function panneauCR(c,cx,cy,s,quoi,T,o={},{lueur=0,croix=0,alpha=1,deco=null}={}){ if(s<=.01||alpha<=.01) return; c.save(); c.globalAlpha*=alpha; c.translate(cx,cy); c.scale(s,s); c.translate(-PW/2,-PH/2);
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=50; forme(c,'#ffd43b',null,0,boite(-14,-14,PW+28,PH+28,30)); c.restore(); }
    c.save(); c.beginPath(); c.roundRect(0,0,PW,PH,22); c.clip(); c.fillStyle='#fff6e4'; c.fillRect(0,0,PW,PH);
    c.strokeStyle='rgba(214,170,120,.35)'; c.lineWidth=3; for(let x=50;x<PW;x+=70){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,PH*.64); c.stroke(); }
    const g=c.createLinearGradient(0,PH*.64,0,PH); g.addColorStop(0,'#dba46a'); g.addColorStop(1,'#b97a45'); c.fillStyle=g; c.fillRect(0,PH*.64,PW,PH*.36); c.fillStyle='#8a5530'; c.fillRect(0,PH*.64-4,PW,8);
    c.strokeStyle='rgba(120,70,30,.3)'; c.lineWidth=3; for(const y of [.74,.86,.96]){ c.beginPath(); c.moveTo(0,PH*y); c.lineTo(PW,PH*y); c.stroke(); }
    if(quoi==='bol') bolCR(c,PW/2-10,PH*.9,1,o); else if(quoi==='plaque') plaqueCR(c,PW/2,PH*.88,1.05,T,o); else assietteCR(c,PW/2,PH*.76,1,o);
    if(deco) deco(c); c.restore();
    forme(c,null,'#8a5530',10,boite(0,0,PW,PH,22));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); forme(c,null,'#ffd43b',12,boite(0,0,PW,PH,22)); c.restore(); }
    if(croix>.01){ const u=Math.min(1,croix); c.save(); c.strokeStyle='#e03131'; c.lineWidth=30; c.lineCap='round'; c.shadowColor='rgba(0,0,0,.25)'; c.shadowBlur=8; c.beginPath(); c.moveTo(70,90); c.lineTo(70+(PW-140)*Math.min(1,u*2),90+(PH-180)*Math.min(1,u*2));
      if(u>.5){ const v=(u-.5)*2; c.moveTo(PW-70,90); c.lineTo(PW-70-(PW-140)*v,90+(PH-180)*v); } c.stroke(); c.restore(); }
    c.restore(); }
  /* la flèche orange sous les panneaux, de x1 à x2 */
  function flecheCR(c,x1,x2,y,u){ if(u<=.01) return; c.save(); c.globalAlpha*=Math.min(1,u*1.5); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=14; c.lineCap='round';
    const v=Math.min(1,u), xe=x1+(x2-x1-30)*v, xm=(x1+xe)/2; c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo(xm,y+70*v,xe,y); c.stroke();
    const a=Math.atan2(y-(y+70*v),xe-xm); c.save(); c.translate(xe,y); c.rotate(a); c.beginPath(); c.moveTo(34,0); c.lineTo(-14,-24); c.lineTo(-14,24); c.closePath(); c.fill(); c.restore(); c.restore(); }
  /* le doigt vert de Ti Margo : L = [[t, x, y, a], …] ; cadre = où le bras est coupé */
  function doigtCR(c,T,L,cadre){ if(T<L[0][0]||T>L[L.length-1][0]) return; const [x,y,a]=kf(T,L); doigtGF(c,x,y,1,a,{qui:'margo',cadre}); }

  /* ---------- la crêperie : un mur chaud, des fanions, une fenêtre, le carrelage ; le comptoir (plaque, bol) ---------- */
  function creperieCR(c,meubles=true,fenetre=true){ let g=c.createLinearGradient(0,0,0,800); g.addColorStop(0,'#fde7c4'); g.addColorStop(1,'#f8d9a8'); c.fillStyle=g; c.fillRect(0,0,1920,800);
    c.fillStyle='#e3a76b'; c.fillRect(0,560,1920,240); c.strokeStyle='#b97a45'; c.lineWidth=4; for(let x=0;x<1920;x+=64){ c.beginPath(); c.moveTo(x,566); c.lineTo(x,800); c.stroke(); } c.fillStyle='#a8673a'; c.fillRect(0,552,1920,16);
    /* les fanions bleus et blancs */ c.strokeStyle='#6c4a2a'; c.lineWidth=4; c.beginPath(); c.moveTo(0,40); c.quadraticCurveTo(960,140,1920,40); c.stroke();
    for(let k=0;k<20;k++){ const x=40+k*96, u=x/1920, yy=40+200*u*(1-u); forme(c,k%2?'#ffffff':'#1c7ed6',k%2?'#adb5bd':'#0b4a8f',3,d=>{ d.moveTo(x-30,yy); d.lineTo(x+30,yy); d.lineTo(x,yy+56); d.closePath(); }); }
    if(fenetre){ /* la fenêtre aux volets bleus */ forme(c,'#1c7ed6','#0b4a8f',5,boite(1530,180,70,300,6)); forme(c,'#1c7ed6','#0b4a8f',5,boite(1820,180,70,300,6)); g=c.createLinearGradient(0,180,0,480); g.addColorStop(0,'#bfe3ff'); g.addColorStop(1,'#e7f5ff'); forme(c,g,'#8a5530',10,boite(1604,180,212,300,6)); }
    if(fenetre){ c.strokeStyle='#8a5530'; c.lineWidth=8; c.beginPath(); c.moveTo(1710,180); c.lineTo(1710,480); c.moveTo(1604,330); c.lineTo(1816,330); c.stroke(); forme(c,'#8a5530',null,0,boite(1590,476,240,18,4)); }
    /* le carrelage */ g=c.createLinearGradient(0,800,0,1080); g.addColorStop(0,'#e2cba5'); g.addColorStop(1,'#f0e0c2'); c.fillStyle=g; c.fillRect(0,800,1920,280); c.strokeStyle='rgba(140,100,60,.35)'; c.lineWidth=4; for(const y of [846,910,990]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let k=-12;k<=12;k++){ c.beginPath(); c.moveTo(960+k*110,800); c.lineTo(960+k*190,1080); c.stroke(); }
    if(!meubles) return;
    /* l'étagère aux bols */ forme(c,'#8a5530','#5c3317',4,boite(160,300,420,18,4)); for(const [x,k] of [[230,'#3b8ef0'],[330,'#e03131'],[430,'#ffd43b'],[520,'#40c057']]){ forme(c,'#fffaf0','#8a5a2b',4,d=>{ d.moveTo(x-38,262); d.quadraticCurveTo(x-36,300,x,300); d.quadraticCurveTo(x+36,300,x+38,262); d.closePath(); }); c.strokeStyle=k; c.lineWidth=7; c.beginPath(); c.moveTo(x-34,280); c.quadraticCurveTo(x,292,x+34,280); c.stroke(); }
    /* le comptoir */ g=c.createLinearGradient(0,CY,0,1000); g.addColorStop(0,'#b5774a'); g.addColorStop(1,'#8f5a33'); forme(c,g,'#5c3317',6,boite(CX0,CY,CX1-CX0,284,6)); for(const x of [CX0+30,CX0+(CX1-CX0)/2+10]) forme(c,null,'rgba(70,35,10,.45)',5,boite(x,CY+40,(CX1-CX0)/2-50,200,8));
    forme(c,'#efe4d2','#8a7656',5,boite(CX0-14,CY-22,CX1-CX0+28,26,6)); }
  const CREP=decorGF(c=>creperieCR(c,true),true), MUR=decorGF(c=>creperieCR(c,false),true);
  /* les objets du comptoir */
  function comptoirCR(c,T){ plaqueCR(c,CX0+190,CY-12,.58,T,{crepe:0}); bolCR(c,CX1-100,CY-10,.55,{}); }

  /* ---------- Maëlle, crêpière : pieds en (x, y), s l'échelle ; mains = [[x, y], [x, y]] (pixels) ; entre() = ce qu'elle tient, sous ses mains ---------- */
  function maelleCR(c,x,y,s,T,{mains=null,entre=null,rit=0}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.5*Math.sin(T*2.2);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; forme(c,'rgba(60,34,12,.25)',null,0,ell(0,4,110,15));
    for(const g of [-1,1]){ forme(c,'#343a40','#16181b',5,d=>{ d.moveTo(g*6,-262); d.lineTo(g*60,-262); d.lineTo(g*54,-30); d.lineTo(g*12,-30); d.closePath(); }); forme(c,'#5c3317','#2b1708',4,d=>{ d.moveTo(g*8,-40); d.lineTo(g*58,-40); d.quadraticCurveTo(g*76,-30,g*76,-4); d.lineTo(g*8,-4); d.closePath(); }); }
    /* la marinière */ c.save(); c.beginPath(); c.roundRect(-70,-452,140,212,30); c.fillStyle='#ffffff'; c.fill(); c.clip(); c.fillStyle=MARB; for(let v=-430;v<-240;v+=26) c.fillRect(-80,v,160,11); c.restore(); forme(c,null,MARB,5,boite(-70,-452,140,212,30));
    /* le tablier rouge */ forme(c,'#e03131','#7a1111',5,d=>{ d.moveTo(-44,-410); d.lineTo(44,-410); d.lineTo(48,-330); d.lineTo(70,-322); d.lineTo(74,-150); d.lineTo(-74,-150); d.lineTo(-70,-322); d.lineTo(-48,-330); d.closePath(); });
    forme(c,'#c92a2a','#7a1111',4,boite(-34,-290,68,52,8)); for(const g of [-1,1]) forme(c,null,'#7a1111',8,d=>{ d.moveTo(g*40,-408); d.lineTo(g*48,-450); });
    const S=[[-62,-430],[62,-430]], H=mains?mains.map(loc):[[-92,-268],[96,-270+b]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*26, cy=Math.max(sy,hy)+46; c.lineCap='round'; for(const [k,w] of [[BPE,32],[PEAU,23]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); }
      const u=.4, mx=(1-u)*(1-u)*sx+2*u*(1-u)*cx+u*u*hx, my=(1-u)*(1-u)*sy+2*u*(1-u)*cy+u*u*hy; for(const [k,w] of [[MARB,42],['#ffffff',34]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(mx,my); c.stroke(); }
      c.strokeStyle=MARB; c.lineWidth=8; c.beginPath(); c.moveTo(sx+(mx-sx)*.5-12,sy+(my-sy)*.5); c.lineTo(sx+(mx-sx)*.5+12,sy+(my-sy)*.5); c.stroke(); c.lineCap='butt'; });
    /* la tête : chignon auburn, bandeau bleu */ c.save(); c.translate(0,b*.6); forme(c,'#8a3f17',null,0,ell(0,-604,42,36)); for(const g of [-1,1]) forme(c,PEAU,BPE,4,ell(g*62,-508,11,15)); forme(c,PEAU,BPE,5,ell(0,-512,62,64));
    forme(c,'#8a3f17',null,0,d=>{ d.moveTo(-66,-490); d.quadraticCurveTo(-76,-566,-30,-578); d.lineTo(30,-578); d.quadraticCurveTo(76,-566,66,-490); d.quadraticCurveTo(58,-540,0,-546); d.quadraticCurveTo(-58,-540,-66,-490); d.closePath(); });
    forme(c,'#1c7ed6','#0b4a8f',5,d=>{ d.moveTo(-60,-540); d.quadraticCurveTo(0,-600,60,-540); d.quadraticCurveTo(0,-562,-60,-540); d.closePath(); }); c.fillStyle='#fff'; for(const [u,v] of [[-34,-560],[-8,-570],[20,-566],[42,-552]]){ c.beginPath(); c.arc(u,v,4.5,0,7); c.fill(); }
    for(const g of [-1,1]){ forme(c,'#fff',BPE,2.5,ell(g*23,-512,13,14)); forme(c,'#3b5bdb',null,0,ell(g*23+1,-510,7.5)); forme(c,'#111',null,0,ell(g*23+1,-510,4)); forme(c,'#fff',null,0,ell(g*23+4,-513,2.6)); c.strokeStyle='#6b2f10'; c.lineWidth=4; c.beginPath(); c.arc(g*23,-520,17,PI*1.22,PI*1.78); c.stroke(); forme(c,'rgba(255,120,110,.4)',null,0,ell(g*40,-488,11,8)); }
    c.fillStyle='rgba(150,80,40,.45)'; for(const [u,v] of [[-34,-494],[-26,-498],[28,-496],[36,-492]]){ c.beginPath(); c.arc(u,v,2.2,0,7); c.fill(); }
    forme(c,'#d08a5c',null,0,ell(0,-494,8,6)); const ro=8+10*rit; forme(c,'#ffffff',BPE,4,d=>{ d.ellipse(0,-482,20,ro,0,.1,PI-.1); d.closePath(); }); c.restore();
    if(entre){ c.save(); c.scale(1/s,1/s); c.translate(-x,-y); entre(); c.restore(); }
    H.forEach(([hx,hy])=>{ forme(c,PEAU,BPE,5,ell(hx,hy,22,20)); forme(c,PEAU,BPE,4,boite(hx-20,hy-26,14,30,7)); }); c.restore(); }
  /* la poêle : la main tient le manche en (hx, hy) ; u = le saut de la crêpe (0 → 1), elle retombe DANS la poêle */
  function poeleCR(c,hx,hy,u=-1){ c.save(); c.lineJoin='round'; c.lineCap='round'; const px=hx+212, py=hy-10;
    c.strokeStyle='#2b1a10'; c.lineWidth=24; c.beginPath(); c.moveTo(hx-18,hy+2); c.lineTo(px-96,py+2); c.stroke(); c.strokeStyle='#5c3317'; c.lineWidth=16; c.stroke();
    c.translate(px,py); forme(c,'#495057','#212529',5,d=>{ d.moveTo(-94,0); d.lineTo(-80,26); d.quadraticCurveTo(0,40,80,26); d.lineTo(94,0); d.closePath(); }); forme(c,'#2b2f33','#212529',5,ell(0,0,94,23)); forme(c,'#1a1c1f',null,0,ell(0,2,82,17));
    const v=u>0&&u<1?u:0, yc=-270*Math.sin(PI*v), sc=Math.cos(2*PI*v), dess=sc<0;
    forme(c,dess?'#d9963a':'#f2b650','#b5651d',4,ell(v*14*Math.sin(PI*v),yc-2,72,Math.max(3,15*Math.abs(sc))));
    if(!dess&&Math.abs(sc)>.5){ c.fillStyle='rgba(176,92,20,.55)'; for(const [x,y] of [[-30,-3],[12,2],[40,-5],[-6,-7]]){ c.beginPath(); c.ellipse(x,yc-2+y*Math.abs(sc),7,3,0,0,7); c.fill(); } }
    c.restore(); }
  const MA={x:470,y:1000,s:1.04}, MAIN_P=[612,650];
  function maelleCuisine(c,T,{saut=-1,rit=0}={}){ const dy=saut>0&&saut<.2?-24*Math.sin(PI*saut/.2):0, H=[[MA.x-92*MA.s,MA.y-268*MA.s],[MAIN_P[0],MAIN_P[1]+dy]];
    maelleCR(c,MA.x,MA.y,MA.s,T,{mains:H,rit,entre:()=>poeleCR(c,H[1][0],H[1][1],saut)}); }

  /* ---------- 00 : la crêperie ; « elle fait sauter les crêpes » ---------- */
  const sautA=T=>entreE(T,tSaut-.05,tSaut+.95);
  function accroche(c,T){ CREP(c); comptoirCR(c,T); const v=sautA(T); maelleCuisine(c,T,{saut:v>0&&v<1?v:-1,rit:lumGF(T,tSaut+.9,tDab0-.3)}); }

  /* ---------- les places des trois panneaux : [cx, cy, s] ; l'ordre de 01, le mélange de 02, la remise en ordre de 03b ---------- */
  const ORDRE=['bol','plaque','assiette'];
  /* l'assiette passe PAR-DESSOUS (rétrécie) pendant que les deux autres glissent ; t0 = le début */
  function glisse(t0,de,vers,sens){ const a=t0, b=t0+.4, d=t0+.85, e=t0+1.25, sB=.45;
    return { ass:[[a,PCX[de],PCY,1],[b,PCX[de],BAS,sB],[d,PCX[vers],BAS,sB],[e,PCX[vers],PCY,1]], glis:i=>[[b,PCX[i],PCY,1],[d,PCX[i+sens],PCY,1]] }; }
  const M2=glisse(tPlie2-.45,2,0,1), M3=glisse(r1+.45,0,2,-1);
  function places(T){ /* renvoie {bol:[cx,cy,s], plaque:…, assiette:…} */
    if(T<s2) return {bol:[PCX[0],PCY,1],plaque:[PCX[1],PCY,1],assiette:[PCX[2],PCY,1]};
    if(T<r1) return {bol:kf(T,M2.glis(0)),plaque:kf(T,M2.glis(1)),assiette:kf(T,M2.ass)};
    return {bol:kf(T,M3.glis(1)),plaque:kf(T,M3.glis(2)),assiette:kf(T,M3.ass)}; }
  /* la pastille d'un panneau : dans son coin en haut à gauche */
  const coinCR=([cx,cy,s])=>({type:'disque',x:cx-s*PW/2+40,y:cy-s*PH/2+40+47.3,t:0}), OP={dirs:[-PI/2,-PI/2,-PI/2],r:32,ep:6};
  const pastQ1=(c,T,P)=>K.pastilles(c,T,0,["assiette","bol","plaque"].map(k=>coinCR(P[k])),OP);

  /* ---------- 01 : la recette, trois grandes images qui apparaissent au mot qui les dit ---------- */
  /* chaque panneau grossit à son mot */
  function recette(c,T){ MUR(c); maelleCR(c,1590,1004,1,T,{rit:0});
    const P=places(T), z=t=>passe(T,t-.12,t+.3), mel1=T>=tMel1-.1?Math.sin((T-tMel1)*5.5)*(1-passe(T,tPate1+.6,tEns1-.2)):0;
    const [b0,b1]=[P.bol[0],P.bol[1]], [p0,p1]=[P.plaque[0],P.plaque[1]], [a0,a1]=[P.assiette[0],P.assiette[1]];
    panneauCR(c,b0,b1,z(tDab1),'bol',T,{pate:passe(T,tPate1-.2,tPate1+.4),farine:lumGF(T,tFar,tPate1+.1,.3,.5),oeufs:lumGF(T,tOeuf,tPate1+.1,.3,.5),lait:lumGF(T,tLait,tPate1+.1,.3,.5),fouet:mel1,main:true},{lueur:lumGF(T,tDab1,tEns1-.3)});
    const lou=T<tVerse-.25?0:T<tCuit1-.15?passe(T,tVerse-.25,tVerse+.35):1-passe(T,tCuit1-.15,tCuit1+.35);
    panneauCR(c,p0,p1,z(tEns1),'plaque',T,{crepe:passe(T,tVerse+.2,tPlaq1+.6),cuit:passe(T,tCuit1-.1,tCuit1+.8),vapeur:passe(T,tCuit1,tCuit1+.6),louche:lou,main:true},{lueur:lumGF(T,tEns1,tEnf1-.3)});
    panneauCR(c,a0,a1,z(tEnf1),'assiette',T,{pli:passe(T,tPlie1-.05,tPlie1+.85)},{lueur:Math.max(lumGF(T,tEnf1,tPlie1-.2),lumGF(T,tAss1-.1))}); }

  /* ---------- 02 : et si je plie la crêpe avant de la cuire ? ---------- */
  const DG2=()=>{ const x=PCX[0]+20, y=PCY+PH*.26-14; return [[tPlie2+.5,x+40,y+420,PI/2],[tPlie2+.95,x,y,PI/2],[tPlie2+1.3,x+26,y+18,PI/2+.08],[tPlie2+1.65,x-6,y-4,PI/2-.05],[tCuire+.2,x+24,y+16,PI/2+.08],[tCuire+.6,x,y,PI/2],[tImp-.2,x,y,PI/2],[tImp+.4,x+40,y+460,PI/2]]; };
  function desordre(c,T){ MUR(c); maelleCR(c,1590,1004,1,T,{rit:lumGF(T,tImp+.2,tFaite)});
    const P=places(T), vide=1-passe(T,s2+.05,s2+.6);
    panneauCR(c,...P.bol,'bol',T,{},{lueur:lumGF(T,tFaite-.9,tOrdre+.4)});
    panneauCR(c,...P.plaque,'plaque',T,{crepe:vide,vapeur:vide},{});
    const [ax,ay,as]=P.assiette, cadre=[ax-as*PW/2,ay-as*PH/2,as*PW,1080];
    panneauCR(c,ax,ay,as,'assiette',T,{crepe:vide},{croix:passe(T,tImp-.15,tImp+.45)});
    if(T>=tCuire-.4&&T<tImp-.1) demandeCT(c,ax+120,ay-150,62,zoom(T,tCuire-.4,.35));
    c.save(); c.beginPath(); c.rect(...cadre); c.clip(); doigtCR(c,T,DG2(),cadre); c.restore(); }

  /* ---------- Q1 : l'ordre mélangé ; rien ne s'allume, sauf au nom de chaque choix ---------- */
  const PLEIN={bol:{},plaque:{vapeur:1},assiette:{}};
  function question1(c,T){ MUR(c); const P=places(T);
    ["assiette","bol","plaque"].forEach((k,i)=>panneauCR(c,...P[k],k,T,PLEIN[k],{lueur:lumGF(T,cq1[i],cq1[i]+1.05)})); pastQ1(c,T,P); }
  function reponse1(c,T){ MUR(c); const P=places(T), Y=PY+PH+60;
    const lb=Math.max(lumGF(T,tDabR-.1,1e9,.3),.6*lumGF(T,tSans-.1,tSans+1.4)), lp=lumGF(T,tEnsR-.1,1e9,.3), la=lumGF(T,tEnfR-.1,1e9,.3);
    panneauCR(c,...P.bol,'bol',T,{},{lueur:lb}); panneauCR(c,...P.plaque,'plaque',T,{vapeur:1},{lueur:lp}); panneauCR(c,...P.assiette,'assiette',T,{},{lueur:la});
    flecheCR(c,PCX[0]+40,PCX[1]-40,Y,passe(T,tEnsR-.1,tEnsR+.6)); flecheCR(c,PCX[1]+40,PCX[2]-40,Y,passe(T,tEnfR-.1,tEnfR+.6)); pastQ1(c,T,P); }

  /* ---------- Q2 : trois bandes de trois assiettes ---------- */
  const BX=112, BW=1128, BH=232, BY=[172,452,732], CW=(BW-40)/3, ETATS={entiere:{},croquee:{bouchees:3,miettes:1},vide:{crepe:0,miettes:1}};
  const BANDES=[['jaune',['croquee','vide','entiere']],['bleu',['vide','entiere','croquee']],['vert',['entiere','croquee','vide']]];
  const celCR=(i,j)=>[BX+20+j*CW,BY[i]+16,CW,BH-32];
  function bandeCR(c,i,T,{z=1,lueur=0,cel=[0,0,0],rouge=[0,0,0]}={}){ if(z<=.01) return; const [k,E]=BANDES[i], [fo,bo]=COUL_GF[k], y=BY[i];
    c.save(); c.translate(BX+BW/2,y+BH/2); c.scale(z,z); c.translate(-BX-BW/2,-y-BH/2);
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=46; forme(c,'#ffd43b',null,0,boite(BX-14,y-14,BW+28,BH+28,30)); c.restore(); }
    forme(c,fo,bo,6,boite(BX,y,BW,BH,24));
    E.forEach((e,j)=>{ const [x,yy,w,h]=celCR(i,j); forme(c,'#fff6e4',bo,4,boite(x,yy,w,h,16));
      if(cel[j]>.01){ c.save(); c.globalAlpha*=Math.min(1,cel[j]); forme(c,null,'#ffd43b',12,boite(x+3,yy+3,w-6,h-6,14)); c.restore(); }
      c.save(); c.beginPath(); c.roundRect(x,yy,w,h,16); c.clip(); assietteCR(c,x+w/2,yy+h/2+4,.88,ETATS[e]); c.restore(); });
    for(let j=0;j<2;j++) if(rouge[j]>.01){ const [x,yy]=celCR(i,j), [x2,,w2,h]=celCR(i,j+1); c.save(); c.globalAlpha*=Math.min(1,rouge[j]); forme(c,null,'#e03131',12,boite(x-8,yy-8,x2+w2-x+16,h+16,18));
      c.restore(); }
    c.restore(); }
  /* la flèche rouge « la crêpe revient » : de la case j à la case j + 1, au-dessus */
  function revientCR(c,i,j,u){ if(u<=.01) return; const [x,yy,w]=celCR(i,j), x1=x+w*.62, x2=x+w+20+w*.38, y=yy+12; c.save(); c.globalAlpha*=Math.min(1,u*1.5); c.strokeStyle='#e03131'; c.fillStyle='#e03131'; c.lineWidth=12; c.lineCap='round';
    const v=Math.min(1,u), xe=x1+(x2-x1)*v; c.beginPath(); c.moveTo(x1,y+40); c.quadraticCurveTo((x1+xe)/2,y-40,xe,y+40); c.stroke(); if(v>.6){ c.save(); c.translate(xe,y+40); c.rotate(1.05); c.beginPath(); c.moveTo(28,0); c.lineTo(-12,-20); c.lineTo(-12,20); c.closePath(); c.fill(); c.restore(); } c.restore(); }
  const coinB=i=>({type:'disque',x:BX-2,y:BY[i]+BH/2,t:0}), OPB={dirs:[PI,PI,PI],r:32,ep:6};
  /* une petite table ronde en bois sous la grande assiette (plateau en (x, y)), posée au sol avec son ombre */
  function tableCR(c,x,y){ forme(c,'rgba(80,50,20,.25)',null,0,ell(x,960,230,34)); forme(c,'#8a5530','#4d2c12',5,boite(x-34,y+40,68,912-y,10)); forme(c,'#a8693a','#4d2c12',5,ell(x,950,130,26));
    forme(c,'#8a5530','#4d2c12',5,ell(x,y+30,330,118)); forme(c,'#c48552','#4d2c12',5,ell(x,y,330,118)); forme(c,null,'rgba(255,230,190,.35)',6,ell(x,y-4,290,96)); }
  function question2(c,T){ MUR(c); const zA=1-passe(T,tBande-.35,tBande+.05);
    if(zA>.01){ c.save(); c.globalAlpha=zA; tableCR(c,640,650); assietteCR(c,640,622,1.4,{}); c.restore(); }
    BANDES.forEach((_,i)=>bandeCR(c,i,T,{z:passe(T,tBande-.1+i*.2,tBande+.3+i*.2),lueur:lumGF(T,cq2[i],cq2[i]+1.05)})); if(T>=tBande) K.pastilles(c,T,1,[0,1,2].map(coinB),OPB); }
  const DG4=()=>{ const [x,y,w,h]=celCR(2,0), yb=y+h-30, X=j=>x+j*CW+w/2+30; return [[tDab4-.55,X(0)+20,yb+380,PI/2],[tDab4-.1,X(0),yb,PI/2],[tEns4-.4,X(0),yb,PI/2],[tEns4+.1,X(1),yb,PI/2],[tEnf4-.4,X(1),yb,PI/2],[tEnf4+.1,X(2),yb,PI/2],[tVide4+.5,X(2),yb,PI/2],[tVide4+1.1,X(2)+20,yb+400,PI/2]]; };
  function reponse2(c,T){ MUR(c);
    bandeCR(c,0,T,{rouge:[0,lumGF(T,tJau4-.1,finR2)]}); bandeCR(c,1,T,{rouge:[lumGF(T,tBle4-.1,finR2),0]});
    bandeCR(c,2,T,{cel:[lumGF(T,tDab4-.1,tJau4-.4),lumGF(T,tEns4-.1,tJau4-.4),lumGF(T,tEnf4-.1,tJau4-.4)],lueur:.0});
    revientCR(c,0,1,passe(T,tJau4-.1,tJau4+.6)); revientCR(c,1,0,passe(T,tBle4-.1,tBle4+.6));
    const cadre=[BX,BY[2],BW,1080-BY[2]]; c.save(); c.beginPath(); c.rect(0,0,1280,1080); c.clip(); doigtCR(c,T,DG4(),cadre); c.restore();
    K.pastilles(c,T,1,[0,1,2].map(coinB),OPB); }

  /* ---------- fin de 04b et 06 : la crêperie ; Maëlle fait encore sauter une crêpe ---------- */
  const sautF=T=>entreE(T,finR2+.6,finR2+1.6);
  function crepFin(c,T){ CREP(c); comptoirCR(c,T); const v=sautF(T); maelleCuisine(c,T,{saut:v>0&&v<1?v:-1,rit:.6}); }

  /* ---------- 05 : trois petites images, allumées dans l'ordre ---------- */
  const PB=[520,150,1370,660], SA=1.1, AX=[0,1,2].map(i=>PB[0]+22+SA*PW/2+i*(SA*PW+22)), AY=PB[1]+PB[3]/2;
  const D05=decorGF(c=>{ creperieCR(c,false); forme(c,'#8a5530','#4d2c12',8,boite(...PB,26)); },true);
  function appris(c,T){ D05(c); const L=[lumGF(T,tDabA-.1,1e9,.3),lumGF(T,tEnsA-.1,1e9,.3),lumGF(T,tEnfA-.1,1e9,.3)];
    ORDRE.forEach((k,i)=>panneauCR(c,AX[i],AY,SA,k,T,PLEIN[k],{lueur:L[i]}));
    const Y=PB[1]+PB[3]+40; flecheCR(c,AX[0]+40,AX[1]-40,Y,passe(T,tEnsA-.1,tEnsA+.5)); flecheCR(c,AX[1]+40,AX[2]-40,Y,passe(T,tEnfA-.1,tEnfA+.5)); }

  /* ---------- Ti Margo ---------- */
  const TM={crep:{x:1520,sol:1004,ech:184,ry:-.12},appris:{x:252,sol:1000,ech:178,ry:.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.crep; if(T>=ap) return TM.appris; if(T>=finR2) return TM.crep; if(T>=s1) return TM.cache;
    return {...TM.crep,x:mel(1790,1520,passe(T,0,1.15)),ry:mel(-.9,-.12,passe(T,.85,1.2))}; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) crepFin(c,T); else if(T>=ap) appris(c,T); else if(T>=finR2) crepFin(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) desordre(c,T); else if(T>=s1) recette(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  /* il se frotte le ventre : les deux mains sur le ventre */
  const ventre=(P,T)=>{ const w=.06*Math.sin(T*9); P.gesteD='ouverte'; P.gesteG='ouverte'; P.md.set(.34,1.42+w,.66); P.cd.set(.7,1.7,.3); P.mg.set(-.34,1.42-w,.66); P.cg.set(-.7,1.7,.3); P.tetZ=-.08; P.paupiere=-1.1; };
  function geste(P,T,g){ if(T<1.05){ pasMarche(P,T); return true; } if(T>=tFaim-.3&&T<tFaim+1.3){ ventre(P,T); return true; } if(T>=finR2&&T<ap){ ventre(P,T); return true; } if(T>=ap&&T<f){ g.pouce(); return true; } return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=[puce('crA0',d=>assietteCR(d,165,112,.9,{})),puce('crA1',d=>bolCR(d,148,214,.66,{})),puce('crA2',d=>plaqueCR(d,165,206,.9,0,{}))];
  const C2=BANDES.map(([k,E],i)=>puce('crB'+i,d=>{ const [fo,bo]=COUL_GF[k], w=96; forme(d,fo,bo,4,boite(6,50,318,122,16)); E.forEach((e,j)=>{ const x=16+j*101; forme(d,'#fff6e4',bo,3,boite(x,60,w,102,10)); d.save(); d.beginPath(); d.roundRect(x,60,w,102,10); d.clip(); assietteCR(d,x+w/2,112,.27,ETATS[e]); d.restore(); }); }));
  document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : les trois images en désordre, et une question */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.scale(.6,.6); creperieCR(c,false,false); c.restore();
    [['assiette',170],['plaque',500],['bol',830]].forEach(([k,x],i)=>{ c.save(); c.translate(x,300); c.rotate([-.06,.04,-.03][i]); panneauCR(c,0,0,.6,k,0,PLEIN[k],{}); c.restore(); }); demandeCT(c,500,62,52,1); }
  miniPaysageGS(outils,s1+.5,`Dans quel ordre${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Les crêpes de la crêpière',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste}) };
};
