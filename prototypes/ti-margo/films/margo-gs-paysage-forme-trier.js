/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 33 : « Le toit du charpentier » (notion « Les formes », micro gs_forme_trier), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-trier-paysage.json.
   Basile est charpentier. Le chantier (plein écran) : la charpente est faite de triangles, deux toits manquent ; à la fin, la grue pose le jaune et l'orange.
   Les formes sont des cadres de planches peintes (creux), posés à plat sur le grand plan de Basile (ardoise).
   Q1 : un seul vrai triangle ? A bleue ouverte (un trou à un coin), B rouge (quatre côtés, le petit en haut), C verte (très plate, la tête en bas) → C.
   Q2 : laquelle n'est PAS un triangle ? A jaune très pointue et penchée, B violette au bord courbé, C orange avec un coin bien droit → B.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire ; 3 et 4 seulement quand la voix les dit.
   ============================================================ */
FILMS['forme-trier']=function(outils){
  const NBSP=' ', PI=Math.PI, EP=22;
  const DUR={'00-accroche':17.15,'01-solide':15.365,'02-regle':17.42,'03-question':17.635,'03b-reponse':15.975,'04-question':17.765,'04b-reponse':16.085,'05-appris':10.53,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-solide':1.4,'02-regle':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':2.6,'05-appris':1.4});
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tConst=m0('construit'), tBois=m0('bois'), tBeau=m0('beaucoup'), tAuj=m0("Aujourd'hui"), tVrais=m0('vrais');
  const m1=m('01-solide'), tPous=m1('pousse'), tOh=m1('Oh'), tIl=m1('Il'), tPench=m1('penche'), tJe2=m1('Je',2), tTri1=m1('triangle'), tNe=m1('ne'), tPas=m1('pas'), tSol=m1('solide'), tVoila=m1('Voilà')-.25;
  const m2=m('02-regle'), t3=m2('trois'), tDroits=m2('droits'), tSom=m2('trois',2), tPeut=m2('Il')-.2, tPointu=m2('pointu'), tPlat=m2('plat'), tTete=m2('tête'), tTouj=m2('toujours'), tMais=m2('Mais')-.2, tTrou=m2('trou'), tOuv=m2('ouvert'), tNest=m2("n'est");
  const mq=m('03-question'), cq1=['bleue','rouge','verte'].map(w=>mq(w));
  const mr=m('03b-reponse'), tFais=mr('fais'), t3r=mr('Trois'), tTriR=mr('triangle'), tMeme=mr('même'), tBleR=mr('bleue'), tOuvR=mr('ouverte'), tRouR=mr('rouge'), tPetit=mr('petit'), t4=mr('quatre');
  const mq2=m('04-question'), cq2=['jaune','violette','orange'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tVioR=ms('violette'), tCourb=ms('côté'), tComme=ms('comme'), tPiz=ms('pizza'), tTriS=ms('triangle'), t3s=ms('trois'), tJauS=ms('jaune'), tOraS=ms("l'orange"), t3t=ms('trois',2), tSont=ms('sont'), tHop=ms('Hop'), tToit=ms('toit');
  const mA=m('05-appris'), t3A=mA('trois'), tDrA=mA('droits'), tFerA=mA('fermé'), tPoA=mA('Pointu'), tPlA=mA('plat'), tPeA=mA('penché'), tCestA=mA("c'est");
  const finTitre=m0('Basile')-.15, tCam=tHop-.2, bulle=(c,x,y,n,t,o={})=>bulleNbGS(c,x,y,n,{r:46,z:zoom(T_,t,.3),...o}); let T_=0;

  /* ---------- le casque de Ti Margo (3D), derrière les yeux ---------- */
  { const g=new THREE.Group(); g.position.set(0,.5,-.1); g.rotation.x=-.13; tete.add(g); const or=toon(0xff922b), fonce=toon(0xd9480f);
    piece(g,new THREE.SphereGeometry(1,32,18,0,PI*2,0,PI/2).scale(.5,.42,.5),or,[0,.02,0],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.6,.6,.05,36),or,[0,.02,.03],CONTOUR_FIN);
    piece(g,new THREE.TorusGeometry(1,.1,10,36,PI).scale(.49,.42,.8).rotateY(PI/2),fonce,[0,.025,0],null); }

  /* ---------- le chantier, en plein écran (suffixe FT) ---------- */
  const SOL=880, MX=990, YB=500, DL=204, HT=262;          /* la ferme : milieu, bas, demi-largeur, hauteur */
  const PF={L:[MX-DL,YB],R:[MX+DL,YB],A:[MX,YB-HT],K:[MX,YB],G:[MX-DL/2,YB-HT/2],D:[MX+DL/2,YB-HT/2]};
  const BOIS='#e0a458', BORD='#7a4a1c';
  function plancheFT(c,[x0,y0],[x1,y1],w=24,coul=BOIS,bord=BORD,de=8){ const L=Math.hypot(x1-x0,y1-y0); c.save(); c.translate(x0,y0); c.rotate(Math.atan2(y1-y0,x1-x0)); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.rect(-de,-w/2,L+2*de,w); c.fill(); c.stroke(); c.globalAlpha=.35; c.lineWidth=2; c.beginPath(); c.moveTo(6,-w*.14); c.lineTo(L*.6,-w*.14); c.moveTo(L*.3,w*.2); c.lineTo(L-8,w*.2); c.stroke(); c.restore(); }
  const visFT=(c,x,y,r=9)=>{ c.fillStyle='#ced4da'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-r*.5,y-r*.5); c.lineTo(x+r*.5,y+r*.5); c.stroke(); };
  const fenetreFT=(c,x,y,w,h)=>{ c.fillStyle='#74c0fc'; c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(x+8,y+h-8); c.lineTo(x+w*.55,y+8); c.lineTo(x+w*.8,y+8); c.lineTo(x+w*.25,y+h-8); c.closePath(); c.fill(); c.lineWidth=6; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.moveTo(x,y+h/2); c.lineTo(x+w,y+h/2); c.stroke(); };
  const murFT=(c,x,y,w,h,k)=>{ c.fillStyle=k; c.strokeStyle='#a3806a'; c.lineWidth=5; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle='rgba(150,110,85,.28)'; c.lineWidth=3; for(let j=0;j*36<h;j++){ c.beginPath(); c.moveTo(x,y+j*36); c.lineTo(x+w,y+j*36); for(let i=0;i*76<w+76;i++){ c.moveTo(x+i*76+(j%2)*38,y+j*36); c.lineTo(x+i*76+(j%2)*38,y+j*36+36); } c.stroke(); } c.restore(); };
  /* les deux toits qui manquent : la tourelle (jaune) et l'appentis (orange) */
  const JP=[[0,-227],[67.5,113],[-67.5,113]], OP=[[-125,-150],[215,89],[-125,89]], TJ=1.02, TO=.77;
  const TOITJ={type:'polygone',pts:JP,x:680,y:540-113*TJ,t:TJ,a:0}, TOITO={type:'polygone',pts:OP,x:1206+125*TO,y:736-89*TO,t:TO,a:0};
  const CHANTIER=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#e3f6ff'); c.fillStyle=g; c.fillRect(0,0,1920,SOL);
    g=c.createRadialGradient(170,150,20,170,150,230); g.addColorStop(0,'#fff6b8'); g.addColorStop(.32,'#ffe45c'); g.addColorStop(.36,'rgba(255,236,130,.5)'); g.addColorStop(1,'rgba(255,236,130,0)'); c.fillStyle=g; c.fillRect(0,0,460,420);
    c.fillStyle='#fff'; for(const [x,y,s] of [[470,250,1],[1330,170,1.15],[1790,300,.8]]){ for(const [dx,dy,r] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    c.fillStyle='#a9d98a'; c.beginPath(); c.moveTo(0,760); c.quadraticCurveTo(420,640,900,770); c.quadraticCurveTo(1400,650,1920,740); c.lineTo(1920,SOL); c.lineTo(0,SOL); c.closePath(); c.fill();
    for(const [x,y,s] of [[80,800,1],[215,785,.8],[1800,790,1.05],[1560,770,.7]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-9*s,y,18*s,90*s); c.fillStyle='#4c9f45'; for(const [dx,dy,r] of [[0,-60,62],[-42,-20,46],[42,-20,46]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } }
    g=c.createLinearGradient(0,SOL,0,1080); g.addColorStop(0,'#d9b98a'); g.addColorStop(1,'#c49a63'); c.fillStyle=g; c.fillRect(0,SOL,1920,200); c.fillStyle='rgba(120,80,40,.22)'; for(let k=0;k<26;k++){ c.beginPath(); c.ellipse((k*743+90)%1920,912+(k*k*29+k*61)%155,14+k%4*6,5,0,0,7); c.fill(); }
    /* la maison */
    murFT(c,MX-190,YB+10,380,SOL-YB-10,'#ffe8cc'); murFT(c,618,544,124,SOL-544,'#ffd8a8'); murFT(c,MX+190,740,280,SOL-740,'#ffd8a8');
    c.fillStyle='#c0672f'; c.strokeStyle='#7a3d16'; c.lineWidth=6; c.beginPath(); c.roundRect(MX-52,690,104,SOL-690,[14,14,0,0]); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(MX+30,790,8,0,7); c.fill();
    fenetreFT(c,MX-158,560,96,96); fenetreFT(c,MX+62,560,96,96); fenetreFT(c,645,596,70,92); fenetreFT(c,1268,772,110,66);
    /* le tas de planches de Basile */
    for(let j=0;j<3;j++) for(let i=0;i<3-j;i++) plancheFT(c,[1330+i*14+j*24,1040-j*28],[1500+j*10,1040-j*28],26);
  },true);
  const FERME=[['L','R'],['A','K'],['K','G'],['K','D'],['L','A'],['A','R']], TRIS=[['L','G','K'],['G','A','K'],['A','D','K'],['D','R','K']], COULT=['#ff8787','#ffd43b','#69db7c','#74c0fc'];
  function fermeFT(c,ls){ TRIS.forEach((t,i)=>{ if(ls[i]>.02){ c.save(); c.globalAlpha=ls[i]; c.fillStyle=COULT[i]; c.shadowColor='#ffb700'; c.shadowBlur=30; c.beginPath(); t.forEach((k,j)=>j?c.lineTo(...PF[k]):c.moveTo(...PF[k])); c.closePath(); c.fill(); c.restore(); } });
    for(const [a,b] of FERME) plancheFT(c,PF[a],PF[b]); for(const k of 'LRAKGD') visFT(c,...PF[k],8); }
  /* Basile : casque jaune, moustache, salopette bleue, gants ; le marteau dans la main (à gauche de l'écran) */
  const marteauFT=c=>{ c.fillStyle='#c98a4b'; c.strokeStyle='#7a4a1c'; c.lineWidth=3; c.beginPath(); c.roundRect(-6,-92,12,120,4); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.beginPath(); c.roundRect(-34,-112,54,28,5); c.fill(); c.stroke(); c.beginPath(); c.moveTo(20,-112); c.lineTo(40,-104); c.lineTo(40,-96); c.lineTo(20,-88); c.closePath(); c.fill(); c.stroke(); };
  function basileFT(c,x,yBas,s,bras,frappe,marteau=true){ c.save(); c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(x,yBas,100*s,16*s,0,0,7); c.fill(); c.restore(); personneGS(c,x,yBas,s,{haut:'#e8590c',tablier:false,cheveux:'#5c3317',peau:'#e0a370',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineWidth=3; c.strokeStyle='#0b3a75';
    c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-26,-240); c.lineTo(26,-240); c.lineTo(30,-196); c.lineTo(51,-190); c.lineTo(58,-104); c.lineTo(44,-6); c.lineTo(8,-6); c.lineTo(2,-92); c.lineTo(-2,-92); c.lineTo(-8,-6); c.lineTo(-44,-6); c.lineTo(-58,-104); c.lineTo(-51,-190); c.lineTo(-30,-196); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=11; c.strokeStyle='#0b3a75'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*22,-236); c.lineTo(g*27,-288); c.stroke(); } c.lineWidth=7; c.strokeStyle='#1c7ed6'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*22,-236); c.lineTo(g*27,-288); c.stroke(); } c.fillStyle='#ffd43b'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*21,-234,6,0,7); c.fill(); }
    c.fillStyle='#1864ab'; c.lineWidth=3; c.strokeStyle='#0b3a75'; c.beginPath(); c.roundRect(-20,-228,40,32,5); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-50,-12,44,17,6); c.roundRect(6,-12,44,17,6); c.fill();
    /* le visage : yeux, moustache, casque */
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15,-340,7,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15+2.5,-342.5,2.5,0,7); c.fill(); }
    c.fillStyle='#5c3317'; c.beginPath(); c.moveTo(0,-326); c.quadraticCurveTo(15,-334,28,-317); c.quadraticCurveTo(13,-314,0,-319); c.quadraticCurveTo(-13,-314,-28,-317); c.quadraticCurveTo(-15,-334,0,-326); c.fill();
    c.fillStyle='#ffd43b'; c.strokeStyle='#a86f00'; c.lineWidth=4; c.beginPath(); c.arc(0,-364,49,PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-10,-417,20,50,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-62,-370,124,14,7); c.fill(); c.stroke();
    c.lineCap='round'; for(const g of [-1,1]) for(const [coul,l] of [['#8f3300',25],['#e8590c',19]]){ c.strokeStyle=coul; c.lineWidth=l; c.beginPath(); c.moveTo(g*38,-276); c.lineTo(g*(62+30*bras),-190-70*bras); c.stroke(); } c.lineCap='butt';
    const u=62+30*bras, v=-190-70*bras; if(marteau){ c.save(); c.translate(-u,v); c.rotate(-.42-.5*frappe); marteauFT(c); c.restore(); }
    c.fillStyle=PEAU_GF.gant[0]; c.strokeStyle='#8f4d00'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.arc(g*u,v,19,0,7); c.fill(); c.stroke(); } c.restore(); }
  /* la grue descend une forme : le câble tient son sommet, il sort par le haut de l'écran */
  function poseFT(c,T,F,coul,t0,t1,dx){ const u=douxE(entreE(T,t0,t1)), G={...F,x:F.x+dx*(1-u),y:F.y-760*(1-u)}, [sx,sy]=sommetsGF(G)[0], h=douxE(entreE(T,t1+.45,t1+1.35)), yc=sy-20-(sy+80)*h; if(yc>-30){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(sx,-10); c.lineTo(sx,yc); c.stroke(); c.lineWidth=7; c.beginPath(); c.arc(sx,yc+12,12,-PI/2,PI*.8); c.stroke(); c.restore(); }
    formeGF(c,G,{coul,creux:true,ep:20,lueur:lumGF(T,t1,t1+1.3,.2,.5)}); }
  function dessinerChantier(T){ const c=K.fond, fini=T>=tCam; CHANTIER(c);
    const t0=T<s1?tBeau-.15:tVoila+.35, ls=fini?TRIS.map((_,i)=>T<f?lumGF(T,tToit+.7+i*.2,1e9,.3):1):TRIS.map((_,i)=>Math.max(lumGF(T,t0+i*.3,T<s1?tAuj:1e9,.2,.4),T<s1?lumGF(T,tVrais+i*.12,1e9,.2):0)); fermeFT(c,ls);
    if(fini){ if(T>=f){ formeGF(c,TOITJ,{coul:'jaune',creux:true,ep:20}); formeGF(c,TOITO,{coul:'orange',creux:true,ep:20}); } else { poseFT(c,T,TOITJ,'jaune',tHop-.15,tToit+.1,0); poseFT(c,T,TOITO,'orange',tHop+.05,tToit+.35,14); } }
    if(T<s1){ const h=lumGF(T,tBois,tBois+1); if(h>0){ c.save(); c.globalAlpha=h; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.shadowColor='#ff8800'; c.shadowBlur=30; c.beginPath(); c.roundRect(1306,952,232,112,14); c.stroke(); c.restore(); } }
    const b=T<s1?douxE(entreE(T,tConst-.7,tConst)):fini?.5:1, fr=T<s1&&T>tConst&&T<tBois?Math.max(0,Math.sin((T-tConst)*7)):0; if(fini){ /* le marteau est posé par terre : Basile guide la grue */ c.save(); c.translate(1236,852); c.scale(1.86,1.86); c.rotate(PI); marteauFT(c); c.restore(); } basileFT(c,1700,1012,1.86,.1+.8*b,fr,!fini); }

  /* ---------- le plan de Basile, vu d'en haut ---------- */
  const papierFT=(c,x,y,w,h,r)=>{ c.fillStyle='#dcefff'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; for(let i=x+50;i<x+w;i+=62){ c.beginPath(); c.moveTo(i,y); c.lineTo(i,y+h); c.stroke(); } for(let j=y+40;j<y+h;j+=62){ c.beginPath(); c.moveTo(x,j); c.lineTo(x+w,j); c.stroke(); } c.restore(); c.strokeStyle='#5c3317'; c.beginPath(); c.roundRect(x,y,w,h,r); c.stroke(); };
  const TABLE=decorGF(c=>{ c.fillStyle='#b07a45'; c.fillRect(-106,0,1268,720); c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=3; for(const y of [7,13,707,713]){ c.beginPath(); c.moveTo(-106,y); c.lineTo(1162,y); c.stroke(); } papierFT(c,-86,20,1228,680,16); });
  const bois=(c,F,coul,o={})=>formeGF(c,F,{coul,creux:true,ep:EP,...o}), TAN=[BOIS,BORD], tan=(c,F,o={})=>bois(c,F,TAN[0],{bord:TAN[1],...o});
  const poly=(pts,x,y,o={})=>({type:'polygone',pts,x,y,t:1,a:0,...o});
  /* le trou : un rond rouge qui bat autour du coin ouvert */
  function trouFT(c,F,T,t0,t1,r){ if(T<t0||T>t1) return; const S=sommetsGF(F), k=F.trou.s, n=S.length, C=S[k], v=q=>{ const L=Math.hypot(q[0]-C[0],q[1]-C[1]); return [(q[0]-C[0])*F.trou.g/L,(q[1]-C[1])*F.trou.g/L]; }, a=v(S[(k+1)%n]), d=v(S[(k+n-1)%n]), x=C[0]+(a[0]+d[0])*.42, y=C[1]+(a[1]+d[1])*.42, b=.5+.5*Math.cos((T-t0)*2*PI*1.5); c.save(); c.globalAlpha=(.35+.65*b)*Math.min(1,(t1-T)/.15); c.strokeStyle='#e03131'; c.lineWidth=11; c.setLineDash([26,15]); c.beginPath(); c.arc(x,y,r*(1+.06*b),0,7); c.stroke(); c.restore(); }

  /* 01 : debout sur l'établi, le carré se penche, le triangle ne bouge pas */
  const YE=588, LC=370, XC0=34, TRI1={type:'triangle',x:882,y:YE-430*Math.sqrt(3)/6,t:430,a:0};
  const BANC=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,600); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#eaf7ff'); c.fillStyle=g; c.fillRect(-106,0,1268,720); c.fillStyle='#fff'; for(const [x,y,s] of [[120,110,.8],[1010,90,.9],[560,70,.5]]){ for(const [dx,dy,r] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    c.fillStyle='#b9e09c'; c.beginPath(); c.moveTo(-106,560); c.quadraticCurveTo(300,470,700,560); c.quadraticCurveTo(950,500,1162,550); c.lineTo(1162,720); c.lineTo(-106,720); c.closePath(); c.fill();
    c.fillStyle='#b07a45'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.rect(-120,YE+17,1300,150); c.fill(); c.stroke(); c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=3; for(const y of [640,672,700]){ c.beginPath(); c.moveTo(-106,y); c.lineTo(1162,y); c.stroke(); } });
  function scene1(c,T){ BANC(c); const th=.3*douxE(entreE(T,tOh-.35,tOh+.3))+.27*douxE(entreE(T,tIl,tPench+.25)), sx=Math.sin(th)*LC, sy=Math.cos(th)*LC;
    const S=[[XC0+sx,YE-sy],[XC0+LC+sx,YE-sy],[XC0+LC,YE],[XC0,YE]]; tan(c,poly(S,0,0),{lueur:lumGF(T,tPench,tJe2-.2)*.9}); S.forEach(p=>visFT(c,...p,11));
    const dur=Math.max(lumGF(T,tNe,tPas+.6),lumGF(T,tSol-.3)); tan(c,TRI1,{lueur:dur}); sommetsGF(TRI1).forEach(p=>visFT(c,...p,11));
    const cadre=[-106,0,1268,720];
    if(T<tJe2){ /* le doigt pousse le coin du haut */ const e=1-douxE(entreE(T,tPous-.45,tPous+.35)), so=douxE(entreE(T,tPench+.55,tJe2-.1)), v=420*(e+so); doigtGF(c,S[0][0]-16-v,S[0][1]+4,1.05,PI,{cadre}); }
    if(T>=tJe2){ /* il pousse le triangle trois fois : rien ne bouge */ const [,B]=sommetsGF(TRI1), A=sommetsGF(TRI1)[0], u=.3, px=A[0]+(B[0]-A[0])*u, py=A[1]+(B[1]-A[1])*u, e=1-douxE(entreE(T,tJe2,tTri1+.1)), so=douxE(entreE(T,tPas+.5,tPas+1.1)), p=T>tTri1+.1&&T<tPas+.4?22*Math.max(0,Math.sin((T-tTri1-.1)*2*PI*1.25)):0, v=560*(e+so)+p; doigtGF(c,px+17+v,py,1.05,-.08,{cadre}); } }

  /* 02 : la règle, puis trois triangles très différents, puis la forme ouverte */
  const G1={type:'triangle',x:490,y:425,t:530,a:0};
  const T3=[poly([[0,-284],[75,142],[-75,142]],52,445),poly([[-214,64],[0,-80],[214,64]],446,400),{type:'triangle',x:932,y:330,t:290,a:PI}], tN=[tPointu,tPlat,tTete];
  const OUV={type:'triangle',x:480,y:420,t:530,a:.12,trou:{s:0,g:92}};
  function scene2(c,T){ TABLE(c);
    if(T<tPeut){ const n1=T<tSom-.1?t3:tSom; tan(c,G1,{ep:26,cotes:cotesGF(3,[0,1,2],lumGF(T,t3,tSom-.15))}); if(T>=t3) bulle(c,490,425,3,n1,{r:74}); sommetsGF(G1).forEach(([x,y],k)=>{ const z=zoom(T,tSom,.3); if(z>0){ c.save(); c.translate(x,y); c.scale(z,z); c.shadowColor='#ff8800'; c.shadowBlur=26; c.fillStyle='#ffe34d'; c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.arc(0,0,33,0,7); c.fill(); c.stroke(); c.restore(); } }); }
    else if(T<tMais){ const tous=lumGF(T,tTouj); T3.forEach((F,i)=>{ const l=lumGF(T,tN[i]-.1,i<2?tN[i+1]-.25:tTouj-.3); tan(c,{...F,t:F.t*(1+.06*l)},{cotes:cotesGF(3,[0,1,2],Math.max(l,tous))}); }); }
    else { tan(c,OUV,{ep:26}); trouFT(c,OUV,T,tTrou-.1,1e9,88); const z=zoom(T,tNest,.3); if(z>0){ c.save(); c.translate(960,190); c.scale(z,z); c.fillStyle='#fff'; c.strokeStyle='#e03131'; c.lineWidth=9; c.beginPath(); c.arc(0,0,78,0,7); c.fill(); c.stroke(); c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-32,-32); c.lineTo(32,32); c.moveTo(32,-32); c.lineTo(-32,32); c.stroke(); c.restore(); } } }

  /* les questions : trois cadres de planches sur le plan, les mêmes que sur la carte */
  const VERTE=[[-230,-60],[230,-60],[0,100]], ROUGE=[[-44,-115],[44,-115],[150,115],[-150,115]];
  const ARC=24, VIOL=Array.from({length:ARC+1},(_,k)=>{ const p=-.56+1.12*k/ARC; return [Math.sin(p)*290,145-Math.cos(p)*290]; }).concat([[0,145]]), KARC=Array.from({length:ARC},(_,k)=>k);
  const C1=[['bleu',{type:'triangle',x:132,y:249,t:290,a:.15,trou:{s:1,g:74}}],['rouge',poly(ROUGE,535,225)],['vert',poly(VERTE,330,546)]];
  const C2=[['jaune',poly(JP,110,274,{a:.85})],['violet',poly(VIOL,533,215)],['orange',poly(OP,300,560)]];
  const P1=C1.map(v=>v[1]), P2=C2.map(v=>v[1]), D1={dirs:[-2.4,-2.2,-2.6]}, D2={dirs:[-2.2,2.5,2.9]};
  function questionFT(c,T,C,noms,i){ TABLE(c); C.forEach(([k,F],j)=>{ const l=lumGF(T,noms[j],noms[j]+1.1); bois(c,{...F,t:F.t*(1+.08*l),...(F.trou?{trou:{...F.trou,g:F.trou.g*(1+.08*l)}}:{})},k,{lueur:l}); }); K.pastilles(c,T,i,i?P2:P1,{...(i?D2:D1),ep:EP}); }
  const VT=C1[2][1], EV=[[0,tFais-.1,tFais+.75,PI/2-.1],[1,tFais+.75,tFais+1.5,PI/2],[2,tFais+1.5,t3r-.02,PI/2+.1]];
  function reponse1(c,T){ TABLE(c); const cv=[0,1,2].map(k=>Math.max(T<t3r?lumGF(T,EV[k][2]-.05):lumGF(T,t3r,tBleR-.5))), q=lumGF(T,t4), pt=lumGF(T,tPetit);
    bois(c,C1[0][1],'bleu',{lueur:lumGF(T,tBleR,tOuvR-.1)}); trouFT(c,C1[0][1],T,tOuvR-.05,tRouR-.15,70);
    bois(c,C1[1][1],'rouge',{cotes:[Math.max(pt,q),q,q,q],lueur:lumGF(T,tRouR,tPetit-.1)}); const g=lumGF(T,tMeme,tBleR-.4); bois(c,{...VT,t:1+.05*g},'vert',{cotes:cv,lueur:Math.max(lumGF(T,tTriR,tMeme-.2),g)});
    if(T>=tFais-.7&&T<t3r+.8){ const e=suiviGF(T,VT,EV), en=1-douxE(entreE(T,tFais-.7,tFais-.1)), so=douxE(entreE(T,t3r+.1,t3r+.7)), v=420*(en+so); doigtGF(c,e.x+Math.cos(e.a)*v,e.y+Math.sin(e.a)*v,.8,e.a); }
    if(T>=t3r+.15&&T<tBleR-.4) bulle(c,VT.x,VT.y+12,3,t3r+.15,{r:43}); if(T>=t4) bulle(c,C1[1][1].x,C1[1][1].y+22,4,t4,{r:52}); K.pastilles(c,T,0,P1,{...D1,ep:EP}); }
  /* la pizza, dedans */
  function pizzaFT(c,F,l){ if(l<=0) return; c.save(); c.translate(F.x,F.y); c.globalAlpha=l; c.beginPath(); F.pts.forEach((p,k)=>k?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fillStyle='#ffc94d'; c.fill(); c.clip(); c.strokeStyle='#d98a3a'; c.lineWidth=92; c.beginPath(); c.arc(0,145,290,-PI/2-.6,-PI/2+.6); c.stroke(); c.fillStyle='rgba(255,240,180,.8)'; for(const [x,y,r] of [[-60,-20,16],[30,20,14],[70,-50,13],[-4,70,11]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    for(const [x,y,r] of [[-52,-58,25],[50,-62,24],[-2,-8,25],[4,60,17]]){ c.fillStyle='#d9432f'; c.strokeStyle='#96230f'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); } c.fillStyle='#2f9e44'; for(const [x,y,a] of [[0,-70,.5],[-44,-8,-.6],[44,-12,.9]]){ c.beginPath(); c.ellipse(x,y,14,7,a,0,7); c.fill(); } c.restore(); }
  function reponse2(c,T){ TABLE(c); const V=C2[1][1], lc=lumGF(T,tCourb,tPiz+.1), t=Math.max(lumGF(T,t3s,tJauS-.35),lumGF(T,t3t,tSont+1.6));
    pizzaFT(c,V,douxE(entreE(T,tPiz-.15,tPiz+.25))); bois(c,V,'violet',{cotes:VIOL.map((_,k)=>KARC.includes(k)?lc:0),lueur:lumGF(T,tVioR,tCourb-.1)});
    bois(c,C2[0][1],'jaune',{cotes:cotesGF(3,[0,1,2],t),lueur:lumGF(T,tJauS,tOraS-.05)}); bois(c,C2[2][1],'orange',{cotes:cotesGF(3,[0,1,2],t),lueur:lumGF(T,tOraS,t3t-.1)}); K.pastilles(c,T,1,P2,{...D2,ep:EP}); }

  /* 05 : trois plans, dans l'ordre de la voix : trois côtés bien droits ; bien fermé ; pointu, plat ou penché */
  const PAN=[-86,331,748], PL=394, cx=i=>PAN[i]+PL/2;
  const FOND5=decorGF(c=>{ c.fillStyle='#b07a45'; c.fillRect(-106,0,1268,720); c.strokeStyle='rgba(60,30,10,.3)'; c.lineWidth=4; for(let y=60;y<720;y+=90){ c.beginPath(); c.moveTo(-106,y); c.lineTo(1162,y); c.stroke(); } for(const x of PAN) papierFT(c,x,56,PL,608,26); });
  const F5={type:'triangle',x:cx(0),y:385,t:290,a:0}, G5={...F5,x:cx(1)}, P5=[poly([[0,-104],[39,52],[-39,52]],cx(2),232),poly([[-112,28],[0,-38],[112,28]],cx(2),390),poly([[0,-104],[60,52],[-60,52]],cx(2)+18,550,{a:1.05})], t5=[tPoA,tPlA,tPeA];
  function scene5(c,T){ FOND5(c); [[t3A,tDrA+.35],[tFerA-.75,tPoA-.35],[tPoA,1e9]].forEach(([a,b],i)=>{ const l=lumGF(T,a,b); if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=14*l; c.beginPath(); c.roundRect(PAN[i],56,PL,608,26); c.stroke(); c.restore(); } });
    tan(c,F5,{ep:24,cotes:cotesGF(3,[0,1,2],lumGF(T,t3A,tDrA+.6))}); if(T>=t3A&&T<tDrA+.6) bulle(c,F5.x,F5.y,3,t3A);
    /* la troisième planche tourne autour de sa vis et ferme le triangle */
    const S=sommetsGF(G5), u=douxE(entreE(T,tFerA-.75,tFerA+.05)); if(u<1){ const a=.62*(1-u), [Cx,Cy]=S[2], E=[Cx+290*Math.cos(a),Cy+290*Math.sin(a)]; plancheFT(c,S[2],E,30,BOIS,BORD,10); plancheFT(c,S[2],S[0],30,BOIS,BORD,10); plancheFT(c,S[0],S[1],30,BOIS,BORD,10); } else tan(c,G5,{ep:24,lueur:lumGF(T,tFerA+.05,tPoA-.35)}); S.forEach((p,k)=>{ if(k!==1||u>=1) visFT(c,...p,10); });
    const tous=lumGF(T,tCestA+.1); P5.forEach((F,i)=>{ const l=lumGF(T,t5[i]-.05,i<2?t5[i+1]-.1:tCestA-.05); bois(c,{...F,t:1+.07*l},['jaune','vert','orange'][i],{ep:17,cotes:cotesGF(3,[0,1,2],Math.max(l,tous))}); }); }

  const plein=T=>T<s1||(T>=tVoila&&T<s2)||(T>=tCam&&T<ap)||T>=f?{x:T>=f?350:330,sol:1005,ech:190,ry:.12}:null;
  function dessiner(T){ T_=T; if(plein(T)){ dessinerChantier(T); return; } const c=tab.c; tab.effacer();
    if(T>=ap) scene5(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) questionFT(c,T,C2,cq2,1); else if(T>=r1) reponse1(c,T); else if(T>=q1) questionFT(c,T,C1,cq1,0); else if(T>=s2) scene2(c,T); else scene1(c,T);
    tab.maj(); }

  const svg=([k,F],z)=>choixSvgGF(F,{coul:k,creux:true,ep:EP},{w:330,h:222,k:z});
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:q2,choix:C1.map((v,i)=>[svg(v,.57),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:tCam,choix:C2.map((v,i)=>[svg(v,.58),cq2[i]])})];
  const mv=(F,k)=>formeSvgGF(F,{coul:k,creux:true,ep:EP});
  miniPaysageGS(outils,s1+.5,`Vrai triangle${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><rect width="1000" height="560" rx="36" fill="#dcefff"/>${mv({...C1[0][1],x:215,y:215,t:290},'bleu')}${mv({...C1[1][1],x:770,y:160},'rouge')}${mv({...VT,x:500,y:430},'vert')}</svg></div>`);
  return { clips,FIN,titre:'Le toit du charpentier',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,tVoila,s2,tPeut,tMais,q1,r1,q2,r2,tCam,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tCam]],f,plein}) };
};
