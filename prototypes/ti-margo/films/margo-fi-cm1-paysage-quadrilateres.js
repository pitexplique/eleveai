/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 94 : « Les puzzles du fabricant de puzzles » (micro figure_quadrilatere), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-quadrilateres-paysage.json.
   Rémi, fabricant de puzzles en bois (tablier, lunettes de protection, cale à poncer), et son puzzle de pangolin : des écailles à quatre côtés.
   Leçons : rectangle (4 angles droits, côtés opposés codés), losange penché (4 côtés codés), carré (les deux codages).
   Q1 : rectangle penché de 25°, 8 cm × 5 cm à 40 px par cm, 4 angles droits → C. Q2 : quadrilatère 3, 5, 6, 4 cm à 55 px par cm, angles ≈ 113°, 104°, 64°, 77° → A (quelconque).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi94P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi94P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisFi94P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
function traitsFi94P(c,A,B,n,{u=1,coul='#c92a2a',L=44,lw=9,lueur=0}={}){ if(!(u>0)) return; const k=Math.min(1.15,u), dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  if(lueur>0) halo_FA(c,mx,my,L*1.2+n*8,lueur); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, cx=mx+ux*o, cy=my+uy*o; c.beginPath(); c.moveTo(cx-nx*L/2*k,cy-ny*L/2*k); c.lineTo(cx+nx*L/2*k,cy+ny*L/2*k); c.stroke(); } c.restore(); }
const tourneFi94P=(pts,cx,cy,a)=>{ const t=a*Math.PI/180, co=Math.cos(t), si=Math.sin(t); return pts.map(([x,y])=>[cx+(x-cx)*co-(y-cy)*si,cy+(x-cx)*si+(y-cy)*co]); };
const easeFi94P=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
/* les 4 petits carrés d'angle droit d'un quadrilatère P */
function coinsFi94P(c,P,{u=1,t=34,lueur=0}={}){ for(let i=0;i<4;i++) codeFA(c,P[i],P[(i+3)%4],P[(i+1)%4],{t,u,lueur}); }
/* RÉMI, fabricant de puzzles : tablier de cuir, lunettes de protection relevées sur le front, crayon sur l'oreille, cale à poncer à la main droite */
function remiFi94P(c,x,yBas,s,{brasD=null}={}){ const D=brasD||[[92,-290],[66,-238]];
  persoFi94P(c,x,yBas,s,{haut:'#2f9e44',bas:'#495057',tablier:'#8a5a2b',bottes:'#5c3612',peau:'#f1c27d',cheveux:'#b5651d',coupe:'court',brasD:D});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-36,-512,32,20,7); c.roundRect(4,-512,32,20,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-502); c.lineTo(4,-502); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=7; c.beginPath(); c.moveTo(34,-496); c.lineTo(52,-440); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(52,-440); c.lineTo(55,-432); c.stroke();
  c.fillStyle='#d9480f'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.roundRect(D[1][0]-10,D[1][1]-6,52,26,6); c.fill(); c.stroke(); c.fillStyle='#e9d8a6'; c.fillRect(D[1][0]-10,D[1][1]+16,52,6);
  c.restore(); }
/* LE PANGOLIN en puzzle : un corps (dos rond, queue longue) découpé en écailles à quatre côtés, de bois clairs et foncés ; tête pointue, œil, pattes griffues.
   (x, y) = le milieu du dos au sol, s = échelle (longueur ≈ 760 × s) ; lu = lueur des pièces (0 → 1) */
function pangolinFi94P(c,x,y,s,{lu=0,T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
  const corps=()=>{ c.beginPath(); c.moveTo(-380,-10); c.quadraticCurveTo(-330,-40,-250,-60); c.quadraticCurveTo(-120,-250,60,-230); c.quadraticCurveTo(220,-210,250,-80); c.quadraticCurveTo(260,-30,240,0); c.lineTo(-380,0); c.closePath(); };
  c.fillStyle='#5c3612'; for(const lx of [-170,-60,110,190]){ c.beginPath(); c.roundRect(lx-18,-30,36,52,10); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; for(const k of [-10,0,10]){ c.beginPath(); c.moveTo(lx+k,22); c.lineTo(lx+k+4,32); c.stroke(); } }
  c.fillStyle='#c08a4a'; c.strokeStyle='#5c3612'; c.lineWidth=4; c.beginPath(); c.moveTo(232,-90); c.quadraticCurveTo(330,-110,388,-40); c.quadraticCurveTo(330,-20,240,-10); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(300,-72,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(302,-74,2.4,0,7); c.fill();
  c.save(); corps(); c.clip(); const BO=['#e0b77a','#c08a4a','#a9743c','#d9a95b','#8a5a2b'];
  const N=12, M=6, X0=-400, W=670, H=260, pt=(i,j)=>[X0+i*W/N+((i*7+j*13)%5-2)*9+(j*18), -j*H/M+((i*11+j*5)%5-2)*8];
  for(let i=0;i<N;i++) for(let j=0;j<M;j++){ const q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)]; c.fillStyle=BO[(i*3+j*2)%5]; c.beginPath(); c.moveTo(...q[0]); for(const p of q.slice(1)) c.lineTo(...p); c.closePath(); c.fill();
    c.strokeStyle='#3b2314'; c.lineWidth=5; c.stroke(); }
  if(lu>0){ c.fillStyle=`rgba(255,212,59,${.35*Math.min(1,lu)*(.6+.4*Math.sin(T*6))})`; c.fillRect(-400,-260,700,270); }
  c.restore(); corps(); c.strokeStyle='#3b2314'; c.lineWidth=6; c.stroke(); c.restore(); }
/* L'ATELIER : murs de bois, étagère de boîtes de puzzles, établi ; poussière de ponçage */
function atelierFi94P(c,T){ c.fillStyle='#f3d9b1'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#ddb98a'; c.lineWidth=3; for(let y=20;y<560;y+=60){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(640,130,460,16); c.fillRect(640,250,460,16);
  for(const [x,y,w,h,co] of [[660,70,90,60,'#4dabf7'],[760,80,110,50,'#f06595'],[880,62,80,68,'#69db7c'],[970,76,110,54,'#ffa94d'],[670,196,120,54,'#9775fa'],[800,186,90,64,'#ffd43b'],[905,200,150,50,'#3bc9db']]){ c.fillStyle=co; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x,y,w,h,5); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(x+w*.3,y); c.lineTo(x+w*.35,y+h); c.moveTo(x,y+h*.5); c.lineTo(x+w,y+h*.45); c.stroke(); }
  c.fillStyle='#ced4da'; c.fillRect(-140,610,1340,200);
  c.fillStyle='#a0522d'; c.fillRect(-20,560,1140,30); c.fillStyle='#7a4a21'; c.fillRect(0,590,24,120); c.fillRect(1060,590,24,120);
  c.fillStyle='rgba(233,216,166,.8)'; for(let i=0;i<10;i++){ const u=((T*.7+i*.1)%1); c.beginPath(); c.arc(180+i*9+u*40,540-u*70,4+i%3,0,7); c.fill(); } }

FILMS['quadrilateres']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.41, '01-rectangle':8.04, '02-losange':6.9, '03-carre':6.255, '04-question':18.705, '04b-reponse':13.555, '05-question':19.21, '05b-reponse':13.465, '06-appris':11.825, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['quadrilateres'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:92px;} #carte .q{font-size:44px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0, l01=(T,a,b)=>T>=a&&T<b?1:0;
  const finTitre=m0('Rémi')-.08, tPu=m0('puzzles'), tPa=m0('pangolin'), tEc=m0('écaille'), tQc=m0('quatre'), tQd=m0('quadrilatère');
  const aDr=m1('droits'), aRe=m1('rectangle'), aCo=m1('côtés'), aOp=m1('opposés'), aLo=m1('longueur');
  const bQu=m2('quatre'), bEg=m2('égaux'), bLo=m2('losange'), bBe=m2('besoin');
  const cDr=m3('droits'), cEg=m3('égaux'), cCa=m3('carré');
  const dPe=mq1('penchée'), dDr=mq1('droits'), dHu=mq1('huit'), dCi=mq1('cinq'), dQu=mq1('Quel');
  const eRe=mr1('rectangle'), ePe=mr1('penché'), eCa=mr1('carré'), eLo=mr1('losange'), eEg=mr1('égaux'), eHu=mr1('huit'), eDi=mr1('différents');
  const fCo=mq2('côtés'), f3=mq2('trois'), f5=mq2('cinq'), f6=mq2('six'), f4=mq2('quatre'), fAu=mq2('aucun'), fQu=mq2("Qu'est-ce");
  const gQu=mr2('Quatre'), gDi=mr2('différents'), gQc=mr2('quelconque'), gLo=mr2('losange'), gEg=mr2('égaux'), gRe=mr2('rectangle'), gDr=mr2('droits');
  const tA1=mA('Quatre'), tA2=mA('Quatre',2), tA3=mA('Les'), tA4=mA('tourne');
  /* les leçons */
  const REC=[[260,250],[780,250],[780,550],[260,550]];
  const LOS=tourneFi94P([[260,400],[520,250],[780,400],[520,550]],520,400,-12);
  const CAR=[[350,240],[690,240],[690,580],[350,580]];
  /* Q1 : 8 cm × 5 cm à 40 px par cm, penché de 25°, centré en (230, 290) */
  const RQ=[[70,190],[390,190],[390,390],[70,390]];
  /* Q2 : côtés 3, 5, 6, 4 cm à 55 px par cm ; P3 en bas à gauche, P2 en bas à droite, angle en P3 = 77° */
  const Q2=(()=>{ const a=77*Math.PI/180, P3=[0,0], P2=[6,0], P0=[4*Math.cos(a),4*Math.sin(a)], d=Math.hypot(P2[0]-P0[0],P2[1]-P0[1]), aa=(9-25+d*d)/(2*d), h=Math.sqrt(9-aa*aa), ex=[(P2[0]-P0[0])/d,(P2[1]-P0[1])/d], P1=[P0[0]+aa*ex[0]-h*ex[1],P0[1]+aa*ex[1]+h*ex[0]];
    return [P0,P1,P2,P3].map(([x,y])=>[60+x*55,390-y*55]); })();
  const cote=(c,P,i,txt,v,o={})=>coteFA(c,P[i][0],P[i][1],P[(i+1)%4][0],P[(i+1)%4][1],txt,Object.assign({dec:56,taille:50,vis:v},o));
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisFi94P(c,T,1,-30,195,[`4 angles droits${NBSP}: rectangle`],tA1,{taille:62,coul:'#74c0fc'});
      apprisFi94P(c,T,2,-30,345,[`4 côtés égaux${NBSP}: losange`],tA2,{taille:62});
      apprisFi94P(c,T,3,-30,495,[`les deux à la fois${NBSP}: carré`],tA3,{taille:62,coul:'#ffd43b'});
      et(c,T,tA4,'penchée ? je la tourne !',520,650,56,ORANGE); }
    else if(T>=r2){ /* quatre côtés tous différents, aucun angle droit : quelconque */
      figureFA(c,Q2,{coul:'#e0b77a',trait:'#8a5a2b',lw:8,lueurCotes:{0:l01(T,gQu,gDi+.8),1:l01(T,gQu,gDi+.8),2:l01(T,gQu,gDi+.8),3:l01(T,gQu,gDi+.8)}});
      cote(c,Q2,0,`3${NBSP}cm`,1); cote(c,Q2,1,`5${NBSP}cm`,1); cote(c,Q2,2,`6${NBSP}cm`,1); cote(c,Q2,3,`4${NBSP}cm`,1,{dec:56});
      et(c,T,gQc,'quelconque',215,538,54,VERT,1);
      piegeTA(c,T,'B',-36,620,['pas 4 côtés égaux'],(gEg)-.5,gEg,gEg+.6,{taille:46,maxW:470}); piegeTA(c,T,'C',-36,691,['aucun angle droit'],(gDr)-.5,gDr,gDr+.6,{taille:46,maxW:470}); }
    else if(T>=q2){ /* une pièce : 3, 5, 6, 4 cm, aucun angle droit */
      figureFA(c,Q2,{coul:'#e0b77a',trait:'#8a5a2b',lw:8,u:(T-fCo)/.8});
      cote(c,Q2,0,`3${NBSP}cm`,z3(T,f3)); cote(c,Q2,1,`5${NBSP}cm`,z3(T,f5)); cote(c,Q2,2,`6${NBSP}cm`,z3(T,f6)); cote(c,Q2,3,`4${NBSP}cm`,z3(T,f4),{dec:56});
      et(c,T,fAu,'aucun angle droit',165,545,48,RG);
      remiFi94P(c,468,715,.38); et(c,T,fQu,`le nom${NBSP}: ?`,185,650,56,ORANGE); }
    else if(T>=r1){ /* la pièce se redresse : un rectangle, même penché */
      const a=25*(1-easeFi94P((T-eRe)/(ePe+.4-eRe))), P=tourneFi94P(RQ,230,290,a);
      figureFA(c,P,{coul:'#d9a95b',trait:'#8a5a2b',lw:8}); coinsFi94P(c,P,{t:30,lueur:T>=r1+.5&&T<eRe?1:0});
      cote(c,P,0,`8${NBSP}cm`,1); cote(c,P,2,`8${NBSP}cm`,1); cote(c,P,1,`5${NBSP}cm`,1); cote(c,P,3,`5${NBSP}cm`,1);
      et(c,T,eRe,'rectangle',215,536,54,VERT,1);
      piegeTA(c,T,'A',-36,620,['pas 4 côtés égaux'],(eEg)-.5,eEg,eDi+.3,{taille:46,maxW:470}); piegeTA(c,T,'B',-36,691,['8 et 5 : différents'],(eDi)-.5,eDi,eDi+.6,{taille:46,maxW:470}); }
    else if(T>=q1){ /* une pièce penchée : 4 angles droits, 8 cm et 5 cm */
      const P=tourneFi94P(RQ,230,290,25); figureFA(c,P,{coul:'#d9a95b',trait:'#8a5a2b',lw:8,u:(T-q1-.3)/.8}); coinsFi94P(c,P,{t:30,u:(T-dDr)/.5});
      cote(c,P,0,`8${NBSP}cm`,z3(T,dHu)); cote(c,P,2,`8${NBSP}cm`,z3(T,dHu)); cote(c,P,1,`5${NBSP}cm`,z3(T,dCi)); cote(c,P,3,`5${NBSP}cm`,z3(T,dCi));
      et(c,T,dPe,'penchée',90,560,52,BLEU);
      remiFi94P(c,468,715,.38); et(c,T,dQu,`le nom précis${NBSP}: ?`,185,650,52,ORANGE); }
    else if(T>=l3){ /* le carré : les deux codages */
      figureFA(c,CAR,{coul:'#e0b77a',trait:'#8a5a2b',lw:9,u:(T-l3)/.8}); coinsFi94P(c,CAR,{t:40,u:(T-cDr)/.5});
      for(let i=0;i<4;i++) traitsFi94P(c,CAR[i],CAR[(i+1)%4],1,{u:z3(T,cEg)});
      et(c,T,cEg,'4 angles droits + 4 côtés égaux',520,66,54,BLEU);
      et(c,T,cCa,`c’est un carré${NBSP}!`,520,662,58,VERT,1); }
    else if(T>=l2){ /* le losange : quatre côtés égaux, pas d'angle droit */
      const ec=T>=bQu&&T<bEg+.8?1:0; figureFA(c,LOS,{coul:'#c08a4a',trait:'#5c3612',lw:9,u:(T-l2)/.8,lueurCotes:{0:ec,1:ec,2:ec,3:ec}});
      for(let i=0;i<4;i++) traitsFi94P(c,LOS[i],LOS[(i+1)%4],1,{u:z3(T,bEg)});
      et(c,T,bLo,`4 côtés égaux${NBSP}: losange`,520,66,58,VERT,1);
      et(c,T,bBe,'pas besoin d’angle droit',520,668,52,ORANGE); }
    else if(T>=l1){ /* le rectangle : 4 angles droits, côtés opposés égaux */
      const op=T>=aOp&&T<aLo+1;
      figureFA(c,REC,{coul:'#d9a95b',trait:'#8a5a2b',lw:9,u:(T-l1)/.8,lueurCotes:op?{0:1,2:1}:{}}); coinsFi94P(c,REC,{t:40,u:(T-aDr)/.5});
      if(op){ c.save(); c.strokeStyle='rgba(116,192,252,.8)'; c.lineWidth=28; c.lineCap='round'; for(const [A,B] of [[REC[1],REC[2]],[REC[3],REC[0]]]){ c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); } c.restore(); figureFA(c,REC,{coul:null,trait:'#8a5a2b',lw:9}); }
      traitsFi94P(c,REC[0],REC[1],1,{u:z3(T,aOp)}); traitsFi94P(c,REC[2],REC[3],1,{u:z3(T,aOp)}); traitsFi94P(c,REC[1],REC[2],2,{u:z3(T,aOp+.3)}); traitsFi94P(c,REC[3],REC[0],2,{u:z3(T,aOp+.3)});
      et(c,T,aRe,`4 angles droits${NBSP}: rectangle`,520,66,58,VERT,1);
      et(c,T,aLo,'côtés opposés : même longueur',520,668,52,BLEU); }
    else { /* l'accroche : l'atelier, le puzzle de pangolin */
      atelierFi94P(c,T); pangolinFi94P(c,560,548,.78,{lu:T>=tEc?1:0,T});
      remiFi94P(c,40,700,.6,{brasD:[[98,-300],[150,-262]]});
      et(c,T,finTitre+.08,'Rémi',60,300,58,BLEU);
      if(T<tPa) et(c,T,tPu,'des puzzles en bois',600,330,54,ORANGE); else if(T<tQc) et(c,T,tPa,'un pangolin',600,330,54,ORANGE); else if(T<tQd) et(c,T,tQc,'4 côtés',600,330,58,BLEU); else et(c,T,tQd,'un quadrilatère',600,330,58,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`Quel est son nom${NBSP}?`,dQu,Math.max(dQu+.15,mq1('est')),mq1('son'),mq1('nom'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Un carré','carré'],['Un losange','losange'],['Un rectangle','rectangle']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`quatre angles droits${NBSP}: rectangle`,mr1('Quatre'),mr1('angles'),mr1('droits'),eRe)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Qu’est-ce que c’est${NBSP}?`,fQu,mq2('que'),mq2("c'est"))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Un\u00a0quadrilatère quelconque','quadrilatère'],['Un losange','losange'],['Un rectangle','rectangle']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`tous différents${NBSP}: quelconque`,mr2('tous'),gDi,gQc)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,cCa+.8,'Les<br>quadrilatères');
  return { clips,FIN,titre:"Les puzzles du fabricant de puzzles",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
