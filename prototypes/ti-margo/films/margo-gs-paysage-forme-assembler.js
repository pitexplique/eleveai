/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 36 : « Les images de la mosaïste » (notion « Les formes », micro gs_forme_assembler), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-assembler-paysage.json.
   Tout le film en PLEIN ÉCRAN, chez Louise, mosaïste : elle pose le dernier rayon de son soleil, puis le bateau et le poisson d'une grande image de la mer.
   TAILLES EXACTES : une pièce et son trou ont les MÊMES dimensions, le contour est dessiné À L'INTÉRIEUR de la forme ; une pièce ne grossit jamais (halo seulement).
   Q1 : « quel morceau va dans le trou de la voile ? » A carré jaune, B petit triangle vert, C triangle rouge, la tête en bas → C.
   Q2 : « dans quelle boîte y a-t-il tous les bons morceaux ? » A bleue (deux grands triangles, un petit), B rose (il manque un grand), C orange (deux carrés) → A.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['forme-assembler']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':14.145,'01-deux':12.9,'02-trou':15.045,'03-question':18.33,'03b-reponse':16.18,'04-question':18.81,'04b-reponse':17.28,'05-appris':9.42,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-deux':1.6,'02-trou':1.5,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':4,'05-appris':1.5});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tLou=m0('Louise',2), tMorc=m0('morceaux'), tIma=m0('images'), tPuz=m0('puzzle'), tBons=m0('bons');
  const m1=m('01-deux'), tDeux=m1('deux'), tPar=m1('pareils'), tMets=m1('mets'), tAutre=m1("l'autre"), tCar=m1('carré'), tPet=m1('petites'), tFab=m1('fabrique'), tFor1=m1('forme');
  const m2=m('02-trou'), tTrou=m2('trou'), tPe2=m2('petit'), tVid=m2('vide'), tGr2=m2('grand'), tDep=m2('dépasse'), tToc=m2('toc'), tFo2=m2('forme'), tTa2=m2('taille');
  const mq=m('03-question'), tManq=mq('voile'), tReg=mq('forme'), tTaQ=mq('taille'), cq1=['jaune','vert','rouge'].map(w=>mq(w));
  const mr=m('03b-reponse'), tTour=mr('tourne'), tTocR=mr('Toc'), tRem=mr('remplit'), tVer=mr('vert'), tTrA=mr('trop'), tViR=mr('vide'), tJau=mr('jaune'), tEnt=mr("n'entre");
  const mq2=m('04-question'), tPoi=mq2('poisson'), tCha=mq2('chaque'), tDoi=mq2('doigt'), cq2=['bleue','rose','orange'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tDG=ms('Deux'), tUn=ms("l'un"), tAu=ms("l'autre"), tCorps=ms('corps'), tPt=ms('petit'), tQue=ms('queue'), tRos=ms('rose'), tMan=ms('manque'), tOra=ms('orange'), tCarS=ms('carrés');
  const mA=m('05-appris'), tFoA=mA('forme'), tTaA=mA('taille'), tToA=mA('tourner');
  const finTitre=tLou-.15, tFini=K.fin('04b-reponse')+.35;
  const passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, courbe=(A,B,C,u)=>[0,1].map(i=>(1-u)*(1-u)*A[i]+2*u*(1-u)*B[i]+u*u*C[i]);

  /* ---------- les pièces de carrelage (suffixe AS) : la forme exacte, le contour (w pixels) à l'intérieur ---------- */
  const W=8, rect2=(x,y,H,a=0)=>({type:'triangle',x,y,t:H,h:H/2,a});     /* un demi-carré : H = le grand côté, la hauteur = H ÷ 2 */
  const chemAS=(c,F)=>{ c.beginPath(); if(F.type==='disque') c.arc(0,0,F.t/2,0,7); else pointsGF(F).forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); c.closePath(); };
  function haloAS(c,F,l){ if(l<=.01) return; c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.globalAlpha*=Math.min(1,l); c.lineJoin='round'; c.shadowColor='#ffb700'; c.shadowBlur=44; c.strokeStyle='#ffd43b'; c.lineWidth=26; chemAS(c,F); c.stroke(); c.stroke(); c.restore(); }
  function pieceAS(c,F,coul,{lueur=0,w=W,ombre=0}={}){ const [f0,b0]=COUL_GF[coul]||coul; haloAS(c,F,lueur); c.save(); c.translate(F.x,F.y);
    if(ombre>0){ c.save(); c.translate(7*ombre,12*ombre); c.rotate(F.a||0); c.fillStyle='rgba(30,20,10,.28)'; chemAS(c,F); c.fill(); c.restore(); } c.rotate(F.a||0);
    c.fillStyle=f0; chemAS(c,F); c.fill(); c.clip(); const R=F.t; c.fillStyle='rgba(255,255,255,.26)'; for(const [p,l] of [[-.24,.11],[-.06,.045]]){ c.beginPath(); c.moveTo((p-.6)*R,R); c.lineTo((p-.6+l)*R,R); c.lineTo((p+.6+l)*R,-R); c.lineTo((p+.6)*R,-R); c.closePath(); c.fill(); }
    c.strokeStyle=b0; c.lineWidth=2*w; c.lineJoin='miter'; c.miterLimit=12; chemAS(c,F); c.stroke(); c.restore(); }
  /* un trou : la même forme, creusée dans le mur ; l = sa lumière (on regarde le vide) */
  function trouAS(c,F,{l=0,bord=0}={}){ if(bord>0) haloAS(c,F,bord); c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.fillStyle='#4b3a33'; chemAS(c,F); c.fill(); c.clip();
    c.save(); c.shadowColor='rgba(0,0,0,.85)'; c.shadowBlur=18; c.shadowOffsetX=6; c.shadowOffsetY=10; c.strokeStyle='#2b1f1a'; c.lineWidth=6; chemAS(c,F); c.stroke(); c.restore();
    if(l>0){ c.globalAlpha*=l; c.fillStyle='#ffd43b'; chemAS(c,F); c.fill(); } c.restore(); }
  const pointsAS=(c,F,k='#5c3317',ep=6)=>{ c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.strokeStyle=k; c.lineWidth=ep; c.setLineDash([16,12]); chemAS(c,F); c.stroke(); c.restore(); };
  /* la même pièce en SVG */
  let nSvg=0; const pieceSvgAS=(F,coul,w=W)=>{ const [f0,b0]=COUL_GF[coul]||coul, id='as'+(++nSvg), P=pointsGF(F).map(p=>p.map(v=>+v.toFixed(2)).join(',')).join(' '), R=F.t, n=v=>+(v*R).toFixed(2);
    return `<g transform="translate(${+F.x.toFixed(2)} ${+F.y.toFixed(2)}) rotate(${+((F.a||0)*180/PI).toFixed(2)})"><clipPath id="${id}"><polygon points="${P}"/></clipPath><g clip-path="url(#${id})"><polygon points="${P}" fill="${f0}"/>${[[-.24,.11],[-.06,.045]].map(([p,l])=>`<polygon points="${n(p-.6)},${n(1)} ${n(p-.6+l)},${n(1)} ${n(p+.6+l)},${n(-1)} ${n(p+.6)},${n(-1)}" fill="#fff" fill-opacity=".26"/>`).join('')}<polygon points="${P}" fill="none" stroke="${b0}" stroke-width="${2*w}" stroke-miterlimit="12"/></g></g>`; };

  /* ---------- les fonds en petits carreaux ---------- */
  const alea=k=>{ const v=Math.sin(k*127.1+311.7)*43758.5453; return v-Math.floor(v); };
  function carreaux(c,[x,y,w,h],coul,p=62,q=p){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.fillStyle=coul[0]; c.fillRect(x,y,w,h); let k=0; for(let j=0;j*q<h;j++) for(let i=-1;i*p<w;i++){ c.fillStyle=coul[1+Math.floor(alea(++k+x+y)*(coul.length-1))]; c.fillRect(x+i*p+(j%2?p/2:0)+2.5,y+j*q+2.5,p-5,q-5); } c.restore(); }
  const CIEL=['#e6f4fb','#c6e6f7','#bfe2f5','#cdeaf9'], MER=['#7cc0ee','#4fa8e6','#459fe0','#5cb0ea'], SABLE=['#f3dfb0','#efd08d','#f3d899','#eccb82'];
  const cadre=(c,[x,y,w,h])=>{ c.strokeStyle='#5c3317'; c.lineWidth=26; c.strokeRect(x-10,y-10,w+20,h+20); c.strokeStyle='#b9793f'; c.lineWidth=15; c.strokeRect(x-10,y-10,w+20,h+20); };
  const vagues=(c,x0,x1,y,coul='#e7f5ff')=>{ c.save(); c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round'; for(let x=x0;x+80<x1;x+=118){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y+20,x+40,y); c.quadraticCurveTo(x+60,y+20,x+80,y); c.stroke(); } c.restore(); };

  /* ---------- le bateau : le mât, la coque en quatre morceaux ; la voile = le trou (mêmes nombres que le morceau rouge) ---------- */
  const TV=316, VOILE={type:'triangle',x:800,y:288,t:TV,a:0};
  function bateau(c){ c.save(); c.fillStyle='#b9793f'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.rect(789,62,22,385); c.fill(); c.stroke();
    c.fillStyle='#ffffff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(811,58); c.quadraticCurveTo(840,44,866,60); c.quadraticCurveTo(890,72,914,60); c.lineTo(914,94); c.quadraticCurveTo(890,106,866,94); c.quadraticCurveTo(840,78,811,92); c.closePath(); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.moveTo(520,440); c.lineTo(1080,440); c.lineTo(1000,568); c.lineTo(600,568); c.closePath(); c.clip(); ['#a9744f','#c98a55','#a9744f','#c98a55'].forEach((k,i)=>{ c.fillStyle=k; c.fillRect(520+140*i,440,140,130); c.strokeStyle='#5c3317'; c.lineWidth=8; c.strokeRect(520+140*i,440,140,130); }); c.restore();
    c.strokeStyle='#5c3317'; c.lineWidth=12; c.beginPath(); c.moveTo(520,440); c.lineTo(1080,440); c.lineTo(1000,568); c.lineTo(600,568); c.closePath(); c.stroke(); c.restore(); }
  /* ---------- le poisson : un carré penché coupé en deux grands triangles, la queue un petit triangle ---------- */
  const HG=286, HP=160, PX=690, PY=280, GRANDS=[rect2(PX,PY-HG/6,HG,0),rect2(PX,PY+HG/6,HG,PI)], QUEUE=rect2(PX+HG/2+HP/3,PY,HP,-PI/2), POISSON=[...GRANDS,QUEUE], DESSIN=['#fff8dc','#8a5a00'];
  function oeil(c,clin=0){ c.save(); c.translate(PX-52,PY-34); c.lineCap='round'; if(clin>.5){ c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.arc(0,-4,15,.25,PI-.25); c.stroke(); } else { c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,0,17,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-4,1,9,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-7,-2,3,0,7); c.fill(); } c.restore(); }
  function bulles(c,T,x,y,h){ c.save(); c.lineWidth=4; for(let k=0;k<4;k++){ const u=(T*.22+k*.25)%1; c.globalAlpha=Math.max(0,Math.min(1,4*u,4*(1-u))); c.strokeStyle='#ffffff'; c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(x+14*Math.sin(T*1.6+k*2),y-h*u,9+k%3*4,0,7); c.fill(); c.stroke(); } c.restore(); }
  function algues(c,T,x,y,s=1){ c.save(); c.lineCap='round'; for(let k=0;k<4;k++){ const d=(k-1.5)*26*s, h=(110+(k*47)%60)*s, b=16*Math.sin(T*1.1+k)*s; for(const [co,l] of [['#145222',18*s],['#40a060',11*s]]){ c.strokeStyle=co; c.lineWidth=l; c.beginPath(); c.moveTo(x+d,y); c.bezierCurveTo(x+d-18*s,y-h*.35,x+d+20*s+b,y-h*.65,x+d+b,y-h); c.stroke(); } } c.restore(); }

  /* ---------- Louise ; g et d = où vont ses mains (à gauche et à droite de l'écran) ---------- */
  function brasAS(c,X,Y,s,g,[hx,hy]){ const ex=X+g*38*s, ey=Y-274*s, cx=(ex+hx)/2+g*18, cy=(ey+hy)/2+16; c.save(); c.lineCap='round'; for(const [k,w] of [['#7a4a00',29*s],['#ffe066',22*s]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); } c.fillStyle='#a9683f'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy,16*s,0,7); c.fill(); c.stroke(); c.restore(); }
  function louiseAS(c,T,X,Y,s,g=null,d=null){ const P=(u,v)=>[X+u*s,Y+v*s], poly=(...p)=>{ c.beginPath(); p.forEach(([u,v],i)=>i?c.lineTo(...P(u,v)):c.moveTo(...P(u,v))); c.closePath(); c.fill(); c.stroke(); }, rond=(u,v,r)=>{ c.beginPath(); c.arc(...P(u,v),r*s,0,7); };
    c.save(); c.lineJoin='round'; c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(X,Y,100*s,15*s,0,0,7); c.fill();
    c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; for(const k of [-1,1]) poly([k*18-13,-130],[k*18+13,-130],[k*18+13,-8],[k*18-13,-8]); c.fillStyle='#e8590c'; for(const k of [-1,1]){ c.beginPath(); c.roundRect(...P(k*21-20,-18),40*s,18*s,7); c.fill(); c.stroke(); }
    c.fillStyle='#ffe066'; c.strokeStyle='#7a4a00'; poly([-42,-288],[42,-288],[54,-112],[-54,-112]);
    /* le tablier et sa poche pleine de petits carreaux */ c.fillStyle='#12b886'; c.strokeStyle='#08614a'; poly([-28,-258],[28,-258],[34,-200],[52,-188],[58,-88],[-58,-88],[-52,-188],[-34,-200]); c.lineWidth=8; for(const k of [-1,1]){ c.beginPath(); c.moveTo(...P(k*24,-256)); c.lineTo(...P(k*20,-288)); c.stroke(); } c.lineWidth=4; [['#ff6b6b',-14,-180],['#ffd43b',1,-184],['#4dabf7',15,-179]].forEach(([k,u,v])=>{ c.fillStyle=k; c.beginPath(); c.rect(...P(u-7,v),14*s,20*s); c.fill(); c.stroke(); }); c.fillStyle='#0ca678'; poly([-27,-168],[27,-168],[23,-122],[-23,-122]);
    /* les cheveux bouclés, la tête, le foulard */ c.fillStyle='#2b1b14'; for(const [u,v,r] of [[-40,-352,22],[40,-352,22],[-46,-324,19],[46,-324,19],[-22,-384,24],[22,-384,24],[0,-398,26]]){ rond(u,v,r); c.fill(); } c.fillStyle='#a9683f'; c.strokeStyle='#5c3317'; c.lineWidth=3; rond(0,-334,43); c.fill(); c.stroke();
    c.fillStyle='#ff6b6b'; c.strokeStyle='#a61e2d'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(-43,-346)); c.quadraticCurveTo(...P(-38,-384),...P(0,-385)); c.quadraticCurveTo(...P(38,-384),...P(43,-346)); c.quadraticCurveTo(...P(0,-366),...P(-43,-346)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; for(const k of [-1,1]){ rond(k*15,-336,6.5); c.fill(); } c.fillStyle='#fff'; for(const k of [-1,1]){ rond(k*15+2.5,-338.5,2.4); c.fill(); } c.fillStyle='rgba(255,90,70,.4)'; for(const k of [-1,1]){ rond(k*27,-319,8); c.fill(); } c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(...P(0,-321),15*s,.25,PI-.25); c.stroke(); c.restore();
    brasAS(c,X,Y,s,-1,g||P(-70,-176)); brasAS(c,X,Y,s,1,d||P(70,-176)); }

  /* ---------- l'atelier : un grand mur blanc, le cadre de l'image, les pots de carreaux ---------- */
  const SOL=820, IM=[540,62,800,690];
  const POTS=[['#ff6b6b','#e03131'],['#ffd43b','#f59f00'],['#69db7c','#2f9e44'],['#b197fc','#7048e8'],['#4dabf7','#1c7ed6'],['#ffa94d','#e8590c']];
  function pot(c,x,y,k,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.beginPath(); c.roundRect(-46,-124,92,124,14); c.fillStyle='rgba(255,255,255,.85)'; c.fill(); c.save(); c.clip(); for(let j=0;j<6;j++) for(let i=0;i<5;i++){ c.save(); c.translate(-38+i*19+(j%2)*8,-10-j*17); c.rotate((alea(k*50+j*7+i)-.5)*1.1); c.fillStyle=POTS[k][Math.floor(alea(k*31+j*5+i)*2)]; c.strokeStyle='rgba(0,0,0,.28)'; c.lineWidth=2; c.fillRect(-9,-9,18,18); c.strokeRect(-9,-9,18,18); c.restore(); } c.restore(); c.beginPath(); c.roundRect(-46,-124,92,124,14); c.strokeStyle='#5f7387'; c.lineWidth=5; c.stroke(); c.fillStyle='#c98a55'; c.strokeStyle='#5c3317'; c.beginPath(); c.roundRect(-50,-142,100,24,7); c.fill(); c.stroke(); c.restore(); }
  const etagere=(c,x,y,w)=>{ c.fillStyle='#b9793f'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,24,5); c.fill(); c.stroke(); };
  const mur=c=>{ const g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#fbf6ec'); g.addColorStop(1,'#efe3cd'); c.fillStyle=g; c.fillRect(0,0,1920,SOL); const h=c.createLinearGradient(0,SOL,0,1080); h.addColorStop(0,'#b98a63'); h.addColorStop(1,'#d8ae85'); c.fillStyle=h; c.fillRect(0,SOL,1920,260); c.strokeStyle='rgba(90,55,25,.35)'; c.lineWidth=4; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*125,SOL); c.lineTo(960+k*225,1080); c.stroke(); } c.fillStyle='#d9c3a0'; c.fillRect(0,SOL-20,1920,20); };
  const potsG=c=>{ etagere(c,-10,262,440); [0,1,2,3].forEach(k=>pot(c,62+k*102,262,k)); };
  const atelier=c=>{ mur(c); potsG(c); for(const y of [262,480,698]) etagere(c,1720,y,210); [[4,1776,262],[5,1874,262],[0,1776,480],[1,1874,480],[2,1776,698],[3,1874,698]].forEach(([k,x,y])=>pot(c,x,y,k,.92)); cadre(c,IM); };
  /* l'image du soleil : le rond du milieu, douze rayons ; le rayon de droite manque */
  const SX=940, SY=395, RAY={type:'triangle',x:SX+170,y:SY,t:88,h:124,a:PI/2};
  const rayon=k=>({...RAY,x:SX+170*Math.cos(k*PI/6),y:SY+170*Math.sin(k*PI/6),a:PI/2+k*PI/6});
  const FONDSOL=decorGF(c=>{ atelier(c); carreaux(c,IM,CIEL,57,57); c.save(); c.beginPath(); c.moveTo(540,752); c.lineTo(540,690); c.quadraticCurveTo(740,640,960,690); c.quadraticCurveTo(1150,730,1340,670); c.lineTo(1340,752); c.closePath(); c.save(); c.clip(); carreaux(c,[540,620,800,140],['#d3f0b5','#8ccf63','#7cc653','#99d873'],50,43); c.restore(); c.strokeStyle='#4c8a2f'; c.lineWidth=7; c.beginPath(); c.moveTo(540,690); c.quadraticCurveTo(740,640,960,690); c.quadraticCurveTo(1150,730,1340,670); c.stroke(); c.restore();
    for(let k=1;k<12;k++) pieceAS(c,rayon(k),k%2?'orange':'jaune',{w:6}); for(let k=0;k<8;k++){ const a=k*PI/4; c.fillStyle=k%2?'#ffd43b':'#ffc21a'; c.strokeStyle='#a86f00'; c.lineWidth=7; c.beginPath(); c.moveTo(SX,SY); c.arc(SX,SY,118,a,a+PI/4); c.closePath(); c.fill(); c.stroke(); } },true);
  /* la grande image de la mer, finie : le bateau en haut, le poisson en bas (les mêmes dessins, en plus petit) */
  const E=.72, posB=c=>{ c.translate(940-800*E,262-288*E); c.scale(E,E); }, posP=c=>{ c.translate(915-PX*E,610-PY*E); c.scale(E,E); };
  const FONDMER=decorGF(c=>{ atelier(c); const [x,y,w]=IM; carreaux(c,[x,y,w,380],CIEL,57,57); carreaux(c,[x,442,w,250],MER,57,57); carreaux(c,[x,692,w,60],SABLE,57,30); c.save(); posB(c); bateau(c); pieceAS(c,VOILE,'rouge'); c.restore(); vagues(c,x+24,770,468); vagues(c,1128,1330,468); },true);
  function fini(c,T){ FONDMER(c); algues(c,T,625,712,.8); algues(c,T,1255,712,.9); bulles(c,T,770,590,90); const l=T<f?lumGF(T,tFini+.3,tFini+1.8,.5,.6):0; c.save(); posB(c); if(l>0) pieceAS(c,VOILE,'rouge',{lueur:l}); c.restore(); c.save(); posP(c); POISSON.forEach(F=>haloAS(c,F,l)); POISSON.forEach(F=>pieceAS(c,F,'jaune')); const t0=T<f?tFini+1.9:f+1.5; oeil(c,T>=t0&&T<t0+.5?1:0); c.restore(); louiseAS(c,T,1560,1010,1.8,[1412,600+6*Math.sin(T*2)],T>=f?[1728+14*Math.sin(T*9),392]:null); }
  /* l'accroche : Louise tient le dernier rayon, et le pose dans son trou */
  const etincelle=(c,x,y,r)=>{ if(r<=0) return; c.save(); c.translate(x,y); c.fillStyle='#ffb700'; c.beginPath(); for(let k=0;k<8;k++){ const a=k*PI/4, d=k%2?r*.36:r; c.lineTo(d*Math.sin(a),-d*Math.cos(a)); } c.closePath(); c.fill(); c.restore(); };
  function accroche(c,T){ FONDSOL(c); const u=passe(T,tPuz-1.05,tPuz-.05), pris=passe(T,tMorc-.9,tMorc-.2), rep=passe(T,tPuz+.6,tPuz+1.4), z=T>=tPuz-.05;
    const [px,py]=courbe([1392,mel(690,500,pris)],[1330,390],[RAY.x,RAY.y],u), F={...RAY,x:px,y:py,a:mel(PI/2-.9,PI/2,u)};
    for(let k=1;k<12;k++){ const h=lumGF(T,tIma-.5+k*.09,tIma+.1+k*.09,.2,.3); haloAS(c,rayon(k),h*.8); } if(T>tIma-.7&&T<tIma+1.8) for(let k=1;k<12;k++) pieceAS(c,rayon(k),k%2?'orange':'jaune',{w:6});
    trouAS(c,RAY,{bord:z?0:lumGF(T,tPuz-1.3,tPuz-.2)});
    const main=z?[mel(RAY.x+52,1420,rep),mel(RAY.y+4,620,rep)]:[px+mel(40,52,u),py+mel(26,4,u)], co=passe(T,tLou-.5,tLou)-passe(T,tLou+1.7,tLou+2.3); louiseAS(c,T,1560,1010,1.8,main,[mel(1686,1728+14*Math.sin(T*9),co),mel(693,392,co)]);
    pieceAS(c,F,'orange',{w:6,lueur:Math.max(lumGF(T,tMorc-.2,tMorc+1),lumGF(T,tPuz,tPuz+.8))}); if(!z||rep<.05){ /* le pouce, par-dessus le rayon */ c.fillStyle='#a9683f'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.ellipse(main[0]-20,main[1]-4,20,11,.2,0,7); c.fill(); c.stroke(); }
    const lb=lumGF(T,tBons-.1,1e9,.4); if(lb>0) for(let k=0;k<4;k++) etincelle(c,62+k*102,104-8*Math.sin(T*3+k),20*lb*(.7+.3*Math.sin(T*5+k*1.7))); }

  /* ---------- le grand panneau de l'atelier (01 et 02) : Ti Margo à côté, ses doigts poussent les morceaux ---------- */
  const PG=[566,60,1326,900], DED=[584,78,1290,864];
  const cadrePan=(c,[x,y,w,h])=>{ c.save(); c.shadowColor='rgba(60,30,10,.4)'; c.shadowBlur=26; c.fillStyle='#8a5530'; c.beginPath(); c.roundRect(x,y,w,h,20); c.fill(); c.restore(); c.strokeStyle='#4d2c12'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,20); c.stroke(); };
  const creme=(c,[x,y,w,h])=>{ const g=c.createRadialGradient(x+w/2,y+h/2,60,x+w/2,y+h/2,Math.max(w,h)*.62); g.addColorStop(0,'#fffdf5'); g.addColorStop(1,'#ffedc4'); c.fillStyle=g; c.strokeStyle='#4d2c12'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.stroke(); };
  const FOND1=decorGF(c=>{ mur(c); potsG(c); cadrePan(c,PG); creme(c,DED); },true);
  const doigtAS=(c,x,y,v,a,cad=null,s=1.1)=>{ if(v>=1) return; doigtGF(c,x+Math.cos(a)*900*v,y+Math.sin(a)*900*v,s,a,{cadre:cad}); };
  /* 01 : deux demi-carrés pareils, côté S1 ; ils glissent de côté, sans se traverser */
  const S1=470, C1X=1229, C1Y=510, ECA=292, demi=(k,d)=>rect2(C1X+k*(S1/6+d),C1Y-k*S1/6,S1*Math.SQRT2,k>0?PI/4:-3*PI/4);
  function scene1(c,T){ FOND1(c); const j=passe(T,tMets-.25,tAutre+.25), e=passe(T,tPet-.5,tPet+.45), r=passe(T,tFab-.45,tFab+.55), d=ECA*(1-j+(e-r)*.8), C={type:'carre',x:C1X,y:C1Y,t:S1};
    haloAS(c,C,Math.max(lumGF(T,tCar-.05,tPet-.9),lumGF(T,tFor1-.35))); const l=[lumGF(T,tDeux,tPar-.25),lumGF(T,tDeux+.35,tPar-.25)], p=lumGF(T,tPar,tPar+1);
    [-1,1].forEach((k,i)=>pieceAS(c,demi(k,d),'violet',{lueur:Math.max(l[i],p),w:9}));
    const pousse=(t0,t1)=>1-passe(T,t0-.8,t0-.1)+passe(T,t1+.1,t1+.8), v=Math.min(pousse(tMets-.25,tAutre+.25),pousse(tPet-.5,tFab+.55)); const A=demi(-1,d), B=demi(1,d); doigtAS(c,A.x-55,A.y+45,v,PI-.12,DED); doigtAS(c,B.x+55,B.y-45,v,0,DED); }
  /* 02 : un trou carré dans un mur de carreaux, trois carrés posés sur l'étagère */
  const T02={type:'carre',x:1229,y:300,t:260,a:0}, ET=880, M2=[['bleu',{type:'carre',x:760,y:ET-75,t:150,a:0}],['orange',{type:'carre',x:1170,y:ET-195,t:390,a:0}],['rose',{type:'carre',x:1650,y:ET-130,t:260,a:0}]];
  const FOND2=decorGF(c=>{ FOND1(c); c.save(); c.beginPath(); c.roundRect(...DED,12); c.clip(); c.fillStyle='#d8c6a2'; c.fillRect(...DED); let k=0; for(let y=T02.y-130-260;y<960;y+=130) for(let x=T02.x-130*7;x<1900;x+=130){ k++; c.fillStyle=['#fffaf0','#fdf3df','#fff6e6','#e5f3ea','#fdf3df','#e6f0fa'][Math.floor(alea(k)*6)]; c.beginPath(); c.roundRect(x+3,y+3,124,124,4); c.fill(); } c.fillStyle='#b9793f'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.rect(DED[0]-10,ET+3,DED[2]+20,40); c.fill(); c.stroke(); c.restore(); c.strokeStyle='#4d2c12'; c.lineWidth=4; c.beginPath(); c.roundRect(...DED,12); c.stroke(); },true);
  function scene2(c,T){ FOND2(c); trouAS(c,T02,{bord:Math.max(lumGF(T,tTrou,tTrou+1.3),lumGF(T,tVid-.7,tVid-.15),lumGF(T,tVid+.1,tVid+.5))});
    /* [aller : départ, arrivée ; retour : départ, arrivée] */
    const V=[[tPe2-1.15,tPe2-.15,tVid+.55,tVid+1.25],[tGr2-1.05,tGr2-.05,tDep+.75,tDep+1.45],[tToc-.95,tToc-.02,1e8,1e9]];
    const P=M2.map(([k,F],i)=>{ const [a,b,d,e]=V[i], u=passe(T,a,b)-passe(T,d,e); const [x,y]=courbe([F.x,F.y],[F.x,i===1?F.y:350],[T02.x,T02.y],u); return {...F,x,y}; }), enL=i=>T>=V[i][0]&&T<V[i][3]?1:0, ordre=[0,1,2].sort((a,b)=>enL(a)-enL(b)||a-b);
    for(const i of ordre){ const [a,b,d,e]=V[i], leve=Math.max(0,Math.min(passe(T,a-.05,a+.15),1-(i===2?passe(T,b-.15,b):0),1-passe(T,e-.15,e))); pieceAS(c,P[i],M2[i][0],{w:9,ombre:i===0&&T>b&&T<d?0:leve,lueur:i===2?Math.max(lumGF(T,tToc,tToc+1),lumGF(T,tFo2,tFo2+.5),lumGF(T,tTa2)):0}); }
    /* il dépasse : le bord du trou en pointillé par-dessus */ if(T>=tGr2-.05&&T<tDep+.75){ pointsAS(c,T02,'#4b3a33',17); pointsAS(c,T02,'#ffffff',10); }
    P.forEach((F,i)=>{ const [a,b,d,e]=V[i], v=Math.min(1-passe(T,a-.5,a)+passe(T,b+.05,b+.5),i<2?1-passe(T,d-.45,d)+passe(T,e,e+.4):9), g=i===2?1:-1; doigtAS(c,F.x+g*F.t*.22,F.y-(i===1?40:0)+10,v,g>0?0:PI,DED); });
    toc(c,T02,(T-tToc)/.5); }
  /* « toc » : des petits traits autour du trou rempli */
  function toc(c,F,u){ if(u<=0||u>=1) return; c.save(); c.strokeStyle='#e8590c'; c.lineCap='round'; c.lineWidth=11*(1-.7*u); const S=sommetsGF(F), n=S.length; S.forEach((s,k)=>{ const q=S[(k+1)%n], L=Math.hypot(q[0]-s[0],q[1]-s[1]), N=[(q[1]-s[1])/L,(s[0]-q[0])/L]; for(const w of [.25,.5,.75]){ const x=mel(s[0],q[0],w), y=mel(s[1],q[1],w), d=22+26*u; c.beginPath(); c.moveTo(x+N[0]*d,y+N[1]*d); c.lineTo(x+N[0]*(d+24),y+N[1]*(d+24)); c.stroke(); } }); c.restore(); }

  /* ---------- question 1 : le bateau, et trois morceaux à la taille du trou, sur le panneau ---------- */
  const LX=172, LY=850, LS=1.45, IQ=[352,28,900,664], PAN=[14,728,1262,346];
  const FONDQ1=decorGF(c=>{ mur(c); const [x,y,w]=IQ; carreaux(c,[x,y,w,500],CIEL,60,60); c.fillStyle='#ffa94d'; c.strokeStyle='#a84300'; c.lineWidth=7; c.beginPath(); c.arc(478,150,62,0,7); c.fill(); c.stroke(); carreaux(c,[x,528,w,164],MER,60,46); bateau(c); vagues(c,x+24,1250,612); vagues(c,x+84,1250,656); cadre(c,IQ); },true);
  const PANNEAU=decorGF(c=>{ cadrePan(c,PAN); creme(c,[PAN[0]+16,PAN[1]+14,PAN[2]-32,PAN[3]-28]); },true);
  const YB=1041, RI=TV/(2*Math.sqrt(3)), XC=[236,648,1064], C1=[['jaune',{type:'carre',x:XC[0],y:902,t:206,a:0}],['vert',{type:'triangle',x:XC[1],y:YB-RI,t:180,a:0}],['rouge',{type:'triangle',x:XC[2],y:766+RI,t:TV,a:PI/3}]];
  const COPIE=XC.map(x=>({...VOILE,x,y:YB-RI}));      /* (tête en bas = un sixième de tour : il se redresse d'un petit tour)  le trou de la voile, recopié autour d'un mauvais morceau */
  const O1={dirs:[-2.95,-2.5,-2.62],r:38,ep:8}, PL1=[C1[0][1],COPIE[1],C1[2][1]];
  const main0=[LX+70*LS,LY-176*LS], pointe=(T,a,b)=>{ const u=passe(T,a-.5,a)-passe(T,b,b+.5); return [mel(main0[0],LX+185,u),mel(main0[1],LY-330*LS+20,u)]; };
  function question1(c,T){ FONDQ1(c); trouAS(c,VOILE,{bord:Math.max(lumGF(T,tManq,tManq+1.6),lumGF(T,tReg,tReg+.6),lumGF(T,tTaQ,tTaQ+.9))}); demandeCT(c,VOILE.x,VOILE.y+6,56,zoom(T,tManq,.4)); louiseAS(c,T,LX,LY,LS,null,pointe(T,tManq,tManq+2)); PANNEAU(c);
    C1.forEach(([k,F],i)=>pieceAS(c,F,k,{lueur:lumGF(T,cq1[i],cq1[i]+1.1)})); K.pastilles(c,T,0,PL1,O1); }
  function reponse1(c,T){ FONDQ1(c); const R=C1[2][1], t0=tTour-.2, t1=tTour+.95, t3=tTocR-.02, a=passe(T,t0,t1), u=passe(T,t1+.1,t3), pose=T>=t3, [x,y]=courbe([R.x,R.y],[1060,420],[VOILE.x,VOILE.y],u), F={...R,x,y,a:PI/3*(1-a)};
    trouAS(c,VOILE); if(!pose) demandeCT(c,VOILE.x,VOILE.y+6,56,1-passe(T,t1-.1,t1+.25)); else { pieceAS(c,VOILE,'rouge',{lueur:Math.max(lumGF(T,t3,t3+.7),lumGF(T,tRem,tVer-.5))}); toc(c,VOILE,(T-t3)/.5); }
    const co=passe(T,tTocR,tTocR+.4)-passe(T,tTocR+1.9,tTocR+2.4); louiseAS(c,T,LX,LY,LS,null,[mel(main0[0],LX+138+9*Math.sin(T*9),co),mel(main0[1],LY-345*LS,co)]); PANNEAU(c);
    if(T>=t1+.1) pointsAS(c,{...R,t:R.t-14},'#8f1111',7);
    /* le vert, puis le jaune, devant une copie du trou de la voile */
    const cv=passe(T,tTrA-.75,tTrA-.25)*(1-passe(T,tJau-.55,tJau-.1)), cj=passe(T,tEnt-.75,tEnt-.3); c.save(); if(cv>0){ c.globalAlpha=cv; trouAS(c,COPIE[1],{bord:Math.max(lumGF(T,tViR-.55,tViR-.05),lumGF(T,tViR+.2,tJau-.6))}); } if(cj>0){ c.globalAlpha=cj; trouAS(c,COPIE[0]); } c.restore();
    pieceAS(c,C1[1][1],'vert',{lueur:lumGF(T,tVer,tTrA-.8)}); pieceAS(c,C1[0][1],'jaune',{lueur:lumGF(T,tJau,tEnt-.8)}); if(cj>.5){ const J=C1[0][1]; c.save(); c.beginPath(); c.rect(J.x-103,J.y-103,206,206); c.clip(); pointsAS(c,COPIE[0],'#4b3a33',16); pointsAS(c,COPIE[0],'#ffffff',9); c.restore(); }
    K.pastilles(c,T,0,PL1,O1);
    if(!pose) pieceAS(c,F,'rouge',{ombre:Math.min(1,a*4)*(1-passe(T,t3-.15,t3))}); if(T<t3+.9) doigtAS(c,F.x+10,F.y+60,1-passe(T,t0-.6,t0-.05)+passe(T,t3+.15,t3+.8),PI/2+.16); }

  /* ---------- question 2 : le dessin du poisson, et trois boîtes ; les morceaux des boîtes ont la taille des morceaux du poisson ---------- */
  const IP=[352,28,900,500], BX=[222,644,1066], BY=594, BW=402, BH=474, COINS=[['bleue','#3b8ef0','#0b4a8f'],['rose','#ff8fc0','#a61e5a'],['orange','#ff922b','#a84300']];
  const FONDQ2=decorGF(c=>{ mur(c); const [x,y,w,h]=IP; carreaux(c,[x,y,w,h-50],MER,60,60); carreaux(c,[x,y+h-56,w,56],SABLE,60,28); cadre(c,IP); },true);
  const TABLE=decorGF(c=>{ const g=c.createLinearGradient(0,560,0,1080); g.addColorStop(0,'#b98a63'); g.addColorStop(1,'#d8ae85'); c.fillStyle=g; c.fillRect(0,562,1920,520); c.fillStyle='#8a5530'; c.fillRect(0,556,1920,14); },true);
  const boite=(c,x,[,k,b],l=0)=>{ if(l>0){ c.save(); c.globalAlpha=l; c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=24; c.beginPath(); c.roundRect(x-BW/2,BY,BW,BH,16); c.stroke(); c.restore(); } c.fillStyle=k; c.strokeStyle=b; c.lineWidth=6; c.beginPath(); c.roundRect(x-BW/2,BY,BW,BH,16); c.fill(); c.stroke(); c.fillStyle='#fffaf0'; c.lineWidth=4; c.beginPath(); c.roundRect(x-BW/2+17,BY+17,BW-34,BH-34,8); c.fill(); c.stroke(); };
  /* deux grands triangles tournés du même côté, un petit dessous : en vrac, jamais assemblés */
  const HB=BY+182, GA=x=>rect2(x-154+HG/6,HB,HG,PI/2), GB=x=>rect2(x+14+HG/6,HB,HG,PI/2), PB=x=>rect2(x-6,BY+BH-36-HP/6,HP,0), carB=(x,k)=>({type:'carre',x:x+k*87,y:HB+(k>0?22:-10),t:150,a:0});
  const CONT=[[GA(BX[0]),GB(BX[0]),PB(BX[0])],[GA(BX[1]),PB(BX[1])],[carB(BX[2],-1),carB(BX[2],1),PB(BX[2])]];
  const PL2=BX.map(x=>({type:'disque',x:x-BW/2+44,y:576+62.2,t:1})), O2={dirs:[-PI/2,-PI/2,-PI/2],r:38,ep:14};
  function scenePoisson(c,T,la=[0,0,0],corps=0){ FONDQ2(c); algues(c,T,430,500,.95); algues(c,T,1175,500,1.05); bulles(c,T,480,330,250); POISSON.forEach((F,i)=>haloAS(c,F,Math.max(la[i],i<2?corps:0))); POISSON.forEach(F=>pieceAS(c,F,DESSIN)); }
  function question2(c,T){ const p=(tDoi-tCha)/2.6, la=[0,1,2].map(i=>Math.max(lumGF(T,tPoi-.1,tPoi+1),lumGF(T,tCha+i*p,tCha+(i+1)*p-.1))); scenePoisson(c,T,la); oeil(c); louiseAS(c,T,LX,LY,LS,null,pointe(T,tPoi-.4,tPoi+1.2)); TABLE(c);
    BX.forEach((x,i)=>{ boite(c,x,COINS[i],lumGF(T,cq2[i],cq2[i]+1.1)); CONT[i].forEach(F=>pieceAS(c,F,'jaune')); }); K.pastilles(c,T,1,PL2,O2); }
  function reponse2(c,T){ const A=CONT[0], V=[[tDG+.75,tUn+.1,[560,640]],[tUn+.2,tAu+.45,[760,640]],[tPt+.1,tQue-.35,[760,760]]], cs=lumGF(T,tCorps-.1,tPt-.6), qs=lumGF(T,tQue-.1,tRos-.6);
    const but=i=>i<2?GRANDS[i]:QUEUE, ang=[0,PI,-PI/2], P=A.map((F,i)=>{ const [a,b,via]=V[i], u=passe(T,a,b), L=but(i), [x,y]=courbe([F.x,F.y],via,[L.x,L.y],u); return {...F,x,y,a:mel(F.a,ang[i],u)}; }), pose=i=>T>=V[i][1];
    scenePoisson(c,T,[0,0,qs],cs); P.forEach((F,i)=>{ if(pose(i)) pieceAS(c,but(i),'jaune'); }); oeil(c,T>=tQue+.7&&T<tQue+1.15?1:0); louiseAS(c,T,LX,LY,LS); TABLE(c);
    BX.forEach((x,i)=>{ boite(c,x,COINS[i],i===1?lumGF(T,tRos,tMan-.3):i===2?lumGF(T,tOra,tCarS-.4):0); if(i) CONT[i].forEach((F,j)=>pieceAS(c,F,'jaune',{lueur:i===2&&j<2?lumGF(T,tCarS):0})); });
    A.forEach((F,i)=>{ if(T>=V[i][0]) pointsAS(c,{...F,t:F.t-16,h:F.h-8},'#a86f00',5); else pieceAS(c,F,'jaune',{lueur:i<2?lumGF(T,tDG,V[0][0]-.1):lumGF(T,tPt-.35,V[2][0])}); });
    /* la boîte rose : la place vide du deuxième grand triangle */ const lm=passe(T,tMan-.2,tMan+.15); if(lm>0){ const F=GB(BX[1]); c.save(); c.globalAlpha=lm; haloAS(c,F,lumGF(T,tMan,tOra-.9)*.8); c.save(); c.translate(F.x,F.y); c.rotate(F.a); c.fillStyle='#fffaf0'; chemAS(c,F); c.fill(); c.restore(); pointsAS(c,{...F,t:F.t-8,h:F.h-4},'#c2255c',7); c.restore(); }
    K.pastilles(c,T,1,PL2,O2);
    P.forEach((F,i)=>{ const [a,b]=V[i]; if(T>=a&&!pose(i)) pieceAS(c,F,'jaune',{ombre:Math.min(passe(T,a,a+.15),1-passe(T,b-.15,b))}); if(T>=a-.4&&T<b+.45) doigtAS(c,F.x+8,F.y+16,1-passe(T,a-.4,a)+passe(T,b+.03,b+.45),PI/2+.1,null,1); }); }

  /* ---------- 05 : trois petits murs, un trou dans chacun ---------- */
  const PX5=[486,956,1426], PW=450, PY5=66, PH=846, CY=[300,690];
  const FOND5=decorGF(c=>{ mur(c); potsG(c); PX5.forEach(x=>{ cadrePan(c,[x,PY5,PW,PH]); creme(c,[x+14,PY5+14,PW-28,PH-28]); }); },true);
  function scene5(c,T){ FOND5(c); const v=[lumGF(T,tFoA-.5,tTaA-.6),lumGF(T,tTaA-.5,tToA-.6),lumGF(T,tToA-.4)]; v.forEach((l,i)=>{ if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=16*l; c.beginPath(); c.roundRect(PX5[i],PY5,PW,PH,20); c.stroke(); c.restore(); } });
    const X=PX5.map(x=>x+PW/2), monte=(F,L,a,b)=>{ const u=passe(T,a,b); return {...F,x:mel(F.x,L.x,u),y:mel(F.y,L.y,u)}; }, o=(a,b)=>Math.max(0,Math.min(passe(T,a,a+.15),1-passe(T,b-.12,b)));
    /* deux demi-carrés font le carré */ const S=270, dm=(k,y)=>rect2(X[0]+k*S/6,y-k*S/6,S*Math.SQRT2,k>0?PI/4:-3*PI/4), Q={type:'carre',x:X[0],y:CY[0],t:S}, b1=tFoA+.25; trouAS(c,Q,{bord:lumGF(T,b1,tTaA-.6)}); pieceAS(c,dm(-1,CY[0]),'violet'); pieceAS(c,monte(dm(1,CY[1]),dm(1,CY[0]),b1-1,b1),'violet',{ombre:o(b1-1,b1)});
    /* la bonne taille */ const G={type:'carre',x:X[1],y:CY[0],t:220}, b2=tTaA+.25; trouAS(c,G,{bord:lumGF(T,b2,tToA-.6)}); pieceAS(c,{type:'carre',x:X[1]-122,y:CY[1]+50,t:120},'bleu'); pieceAS(c,monte({type:'carre',x:X[1]+78,y:CY[1],t:220},G,b2-1,b2),'rose',{ombre:o(b2-1,b2)});
    /* on tourne le morceau */ const tr={type:'triangle',x:X[2],y:CY[0]+36,t:300,a:0}, a=passe(T,tToA-.35,tToA+.75), b3=tToA+1.65; trouAS(c,tr,{bord:lumGF(T,b3)}); pieceAS(c,monte({...tr,y:CY[1]-20,a:PI/3*(1-a)},tr,b3-.85,b3),'rouge',{ombre:o(b3-.85,b3)}); }

  const TM={accroche:{x:318,sol:1012,ech:182,ry:.12},cote:{x:262,sol:1004,ech:178,ry:.14},appris:{x:226,sol:1004,ech:170,ry:.12},cache:{x:-1500,sol:1010,ech:182,ry:0}};
  const plein=T=>T>=f?TM.accroche:T>=ap?TM.appris:T>=tFini?TM.accroche:T>=q1?TM.cache:T>=s1?TM.cote:TM.accroche;
  function dessiner(T){ const c=K.fond; if(T>=f) fini(c,T); else if(T>=ap) scene5(c,T); else if(T>=tFini) fini(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }

  /* la carte : les mêmes morceaux, les mêmes boîtes, une seule échelle pour les trois */
  const cadreSvg=(s,k,[x,y])=>`<svg width="330" height="222" viewBox="-165 -111 330 222" style="display:block;overflow:visible"><g transform="scale(${k}) translate(${-x} ${-y})">${s}</g></svg>`;
  const svg1=([k,F])=>cadreSvg(pieceSvgAS(F,k),.78,boiteGF(F));
  const boiteSvg=(x,i)=>{ const [,k,b]=COINS[i]; return `<rect x="${x-BW/2}" y="${BY}" width="${BW}" height="${BH}" rx="16" fill="${k}" stroke="${b}" stroke-width="6"/><rect x="${x-BW/2+17}" y="${BY+17}" width="${BW-34}" height="${BH-34}" rx="8" fill="#fffaf0" stroke="${b}" stroke-width="4"/>`+CONT[i].map(F=>pieceSvgAS(F,'jaune')).join(''); };
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:q2,choix:C1.map((v,i)=>[svg1(v),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:tFini,choix:BX.map((x,i)=>[cadreSvg(boiteSvg(x,i),.475,[x,BY+BH/2]),cq2[i]])})];
  /* la miniature : la voile manque, trois morceaux */
  const VM={type:'triangle',x:262,y:246,t:330,a:0}, tv=pointsGF(VM).map(p=>p.join(',')).join(' ');
  miniPaysageGS(outils,s1+.5,`Quel morceau${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="cielAS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#e3f5ff"/></linearGradient><clipPath id="cadreAS"><rect width="1000" height="560" rx="36"/></clipPath></defs><g clip-path="url(#cadreAS)"><rect width="1000" height="560" fill="url(#cielAS)"/><rect y="478" width="1000" height="90" fill="#4fa8e6"/><rect x="251" y="24" width="22" height="376" fill="#b9793f" stroke="#5c3317" stroke-width="6"/><path d="M40 392 H484 L424 512 H100 Z" fill="#c98a55" stroke="#5c3317" stroke-width="12"/><path d="M151 392 V512 M262 392 V512 M373 392 V512" stroke="#5c3317" stroke-width="8"/><g transform="translate(${VM.x} ${VM.y})"><polygon points="${tv}" fill="#4b3a33" stroke="#fff" stroke-width="8"/></g><circle cx="262" cy="256" r="60" fill="#fff" stroke="#c2255c" stroke-width="9"/><text x="262" y="289" font-family="Segoe UI" font-weight="900" font-size="92" fill="#c2255c" text-anchor="middle">?</text>${pieceSvgAS({type:'carre',x:612,y:428,t:200,a:0},'jaune',9)}${pieceSvgAS({type:'triangle',x:884,y:476,t:180,a:0},'vert',9)}${pieceSvgAS({type:'triangle',x:812,y:126,t:330,a:PI},'rouge',9)}</g></svg></div>`);
  return { clips,FIN,titre:'Les images de la mosaïste',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tFini,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFini]],f,plein,
      geste:(P,T,g)=>{ if(T>=tFini){ g.pouce(); return true; } return false; }}) };
};
