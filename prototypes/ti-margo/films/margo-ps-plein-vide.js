/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 30 : « Le seau de sable » (micro ps_contenance_plein_vide), 23/12/2026.
   Script : manim/SCRIPTS-ti-margo-maternelle-complements.md (§30, short). Plein : jusqu'en haut ; vide : rien dedans.
   La plage : le ciel, la mer, le sable du fond ; devant, une dune de sable (toile de devant) : Ti Margo est derrière, on le voit
   jusqu'à la taille. Les objets sont peints derrière Ti Margo (son poing passe devant eux) ; la dune cache ce qui descend dans le sable.
   Le seau : un seau rouge, vu un peu d'en haut (dessiné en 3D simple : on voit son ouverture, ou son fond quand il est retourné).
   Accroche : avec une petite pelle bleue, Ti Margo creuse à ses pieds (la pelle plonge derrière la dune), lève le sable et le
   verse dans le seau (la pelle reste au-dessus du bord, loin du museau) : trois pelletées, le seau est plein. Il pose la pelle,
   s'approche, soulève le seau, le retourne (le haut part vers la droite, loin de lui), le pose : il le soulève, voilà un château.
   Le seau, tenu en l'air à côté de lui (pas contre son visage), penche son ouverture vers nous : il est vide, on voit son fond.
   Question (nouveau plan) : deux GROS seaux pareils, à GAUCHE le vide, à DROITE le plein de sable (Ti Margo entre les deux).
   La même lumière pâle sur les deux au mot « seaux », puis 12 s de silence, rien ne s'allume.
   Réponse : le seau vide s'allume au mot « seau-là » et penche vers nous : on voit son fond ; « l'autre » : lumière pâle sur le plein.
   Fin : « C'est fini. À bientôt ! », l'écran s'assombrit, sans jeu. Rien à lire.
   ============================================================ */
FILMS['plein-vide']=function(outils){
  const DUR={'00-accroche':12.005,'01-question':7.89,'01b-reponse':9.433,'02-fin':3.484};
  /* constantes lues par le décor : AVANT kitPSv */
  const DUNE=1460, YS=1452;                                    /* le haut de la dune ; le milieu du pied des objets posés dessus */
  const WX=820, ST={tw:170,bw:136,h:125};                      /* le seau de l'accroche (et le château) */
  const QX=[250,880], SQ={tw:250,bw:200,h:240};                /* la question : vide à gauche, plein à droite */
  const XA=430, XC=590, XQ=540;                                /* Ti Margo : à la pelle ; au château ; pendant la question */
  const ROUGE={co:'#e03131',tr:'#8f1717',bord:'#ff8787',dedans:'#9b1c1c',fond:'#ff8787'};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tPlage=m0('plage'), tRemplis=m0('remplis'), tPlein=m0('plein'), tRetourne=m0('retourne'), tChateau=m0('chateau'), tEt=m0('et'), tVide0=m0('vide');
  const mq=m('01-question'), tToi=mq('toi'), tSeauxQ=mq('seaux'), tDoigt=mq('doigt');
  const mr=m('01b-reponse'), tSeaula=mr('seaula'), tVideR=mr('vide'), tLautre=mr('lautre'), tSableR=mr('sable'), tHautR=mr('haut');
  const mf=m('02-fin'), tBye=mf('bientot');

  /* ---------- le décor : le ciel, le soleil, la mer, le sable du fond ---------- */
  function decor(c){ let g=c.createLinearGradient(0,0,0,880); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,880);
    c.strokeStyle='#fcc419'; c.lineWidth=9; c.lineCap='round'; for(let k=0;k<10;k++){ const a=k*Math.PI/5; c.beginPath(); c.moveTo(860+Math.cos(a)*76,360+Math.sin(a)*76); c.lineTo(860+Math.cos(a)*104,360+Math.sin(a)*104); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#f59f00'; c.lineWidth=5; c.beginPath(); c.arc(860,360,60,0,7); c.fill(); c.stroke();
    nuagePS(c,250,330,.8); nuagePS(c,560,560,.55);
    g=c.createLinearGradient(0,880,0,1215); g.addColorStop(0,'#339af0'); g.addColorStop(1,'#74c0fc'); c.fillStyle=g; c.fillRect(0,880,1080,335);
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=6; for(const [y,d] of [[950,0],[1030,60],[1110,20],[1180,80]]){ c.beginPath(); for(let x=-40+d;x<1100;x+=160){ c.moveTo(x,y); c.quadraticCurveTo(x+40,y-16,x+80,y); } c.stroke(); }
    c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(0,1215); for(let x=0;x<=1080;x+=60) c.quadraticCurveTo(x+30,1203,x+60,1215); c.lineTo(1080,1232); c.lineTo(0,1232); c.closePath(); c.fill();
    g=c.createLinearGradient(0,1225,0,1470); g.addColorStop(0,'#fff3bf'); g.addColorStop(1,'#ffe8a3'); c.fillStyle=g; c.fillRect(0,1225,1080,250); }
  /* la dune de devant (toile de devant) : elle cache Ti Margo sous la taille */
  function dune(c){ c.save(); const g=c.createLinearGradient(0,DUNE,0,1920); g.addColorStop(0,'#f8d9a0'); g.addColorStop(1,'#f0c27a'); c.fillStyle=g;
    c.beginPath(); c.moveTo(0,1920); c.lineTo(0,DUNE+6); for(let x=0;x<1080;x+=135) c.quadraticCurveTo(x+67,DUNE-8,x+135,DUNE+(x%270?6:2)); c.lineTo(1080,1920); c.closePath(); c.fill();
    c.strokeStyle='#d9a55a'; c.lineWidth=5; c.beginPath(); c.moveTo(0,DUNE+6); for(let x=0;x<1080;x+=135) c.quadraticCurveTo(x+67,DUNE-8,x+135,DUNE+(x%270?6:2)); c.stroke();
    c.fillStyle='rgba(190,140,70,.35)'; for(let i=0;i<70;i++){ const x=(i*157)%1080, y=DUNE+30+((i*89)%420); c.beginPath(); c.arc(x,y,3+(i%3),0,7); c.fill(); }
    /* des coquillages */
    for(const [x,y,s,co] of [[150,1610,1,'#ffc9c9'],[930,1580,.9,'#fff'],[640,1660,.8,'#ffd8a8']]){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=co; c.strokeStyle='#c9885a'; c.lineWidth=4;
      c.beginPath(); c.moveTo(-34,8); c.quadraticCurveTo(-30,-32,0,-36); c.quadraticCurveTo(30,-32,34,8); c.quadraticCurveTo(0,20,-34,8); c.fill(); c.stroke();
      c.beginPath(); for(const a of [-.8,-.4,0,.4,.8]){ c.moveTo(0,12); c.lineTo(Math.sin(a)*30,-30*Math.cos(a)); } c.stroke(); c.restore(); }
    c.restore(); }

  /* ---------- un tronc de cône vu un peu d'en haut (seau, château) : centre (cx, cy), psi = il se retourne (0 debout, π à l'envers,
     le haut part vers la droite), tau = il penche son ouverture vers nous ; rA le rayon du haut (bout +a), rB celui du bas ---------- */
  const BETA=15*Math.PI/180, VC=[0,Math.sin(BETA),Math.cos(BETA)];
  const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
  function cone(cx,cy,psi,tau,rA,rB,h){ const a0=[Math.sin(psi),Math.cos(psi),0], u=[Math.cos(psi),-Math.sin(psi),0], ct=Math.cos(tau), st=Math.sin(tau);
    const a=[a0[0]*ct,a0[1]*ct,st], w=[-a0[0]*st,-a0[1]*st,ct];
    const pr=P=>[cx+P[0],cy-(P[1]*Math.cos(BETA)-P[2]*Math.sin(BETA))];
    const pt=(d,rr,t)=>[a[0]*d+rr*(Math.cos(t)*u[0]+Math.sin(t)*w[0]),a[1]*d+rr*(Math.cos(t)*u[1]+Math.sin(t)*w[1]),a[2]*d+rr*(Math.cos(t)*u[2]+Math.sin(t)*w[2])];
    const cercle=(d,rr,N=44)=>{ const L=[]; for(let i=0;i<N;i++) L.push(pr(pt(d,rr,i/N*2*Math.PI))); return L; };
    const devant=(d,rr,N=44)=>{ const L=[]; for(let i=0;i<=N;i++){ const t=i/N*2*Math.PI, o=[Math.cos(t)*u[0]+Math.sin(t)*w[0],Math.cos(t)*u[1]+Math.sin(t)*w[1],Math.cos(t)*u[2]+Math.sin(t)*w[2]]; L.push([pr(pt(d,rr,t)),dot(o,VC)>0]); } return L; };
    const haut=cercle(h/2,rA), bas=cercle(-h/2,rB);
    return {a,u,w,pr,pt,cercle,devant,haut,bas,coque:enveloppe([...haut,...bas]),ouvert:dot(a,VC)>0}; }
  function enveloppe(P){ const p=P.slice().sort((A,B)=>A[0]-B[0]||A[1]-B[1]), cr=(o,A,B)=>(A[0]-o[0])*(B[1]-o[1])-(A[1]-o[1])*(B[0]-o[0]), lo=[], hi=[];
    for(const x of p){ while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],x)<=0) lo.pop(); lo.push(x); }
    for(let i=p.length-1;i>=0;i--){ const x=p[i]; while(hi.length>=2&&cr(hi[hi.length-2],hi[hi.length-1],x)<=0) hi.pop(); hi.push(x); }
    return lo.slice(0,-1).concat(hi.slice(0,-1)); }
  const poly=(c,P)=>{ c.moveTo(...P[0]); for(const x of P.slice(1)) c.lineTo(...x); c.closePath(); };
  /* un trait sur la seule moitié de devant d'un cercle */
  function demiDevant(c,L){ c.beginPath(); for(let i=1;i<L.length;i++) if(L[i][1]&&L[i-1][1]){ c.moveTo(...L[i-1][0]); c.lineTo(...L[i][0]); } c.stroke(); }
  /* une étoile (l'autocollant du seau) */
  function etoileS(c,x,y,R){ c.beginPath(); for(let k=0;k<10;k++){ const an=-Math.PI/2+k*Math.PI/5, rr=k%2?R*.45:R; c.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr); } c.closePath(); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.fill(); c.stroke(); }
  const SABLE='#f0c060', SABLE_T='#b07a2a';
  function grains(c,P,n){ c.fillStyle='rgba(160,105,40,.45)'; const xs=P.map(p=>p[0]), ys=P.map(p=>p[1]), x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
    for(let i=0;i<n;i++){ const x=x0+((i*37)%97)/97*(x1-x0), y=y0+((i*61)%89)/89*(y1-y0); c.beginPath(); c.arc(x,y,2.6,0,7); c.fill(); } }

  /* ---------- le seau : sable = la part pleine (0 vide → 1 plein jusqu'en haut), tas = le petit tas au-dessus du bord ;
     l = halo doré, pa = lumière pâle, s = il grandit (depuis le pied) ---------- */
  function seau(c,cx,cy,psi,tau,{tw,bw,h},{sable=0,tas=0,l=0,pa=0,s=1}={}){ if(s<=0) return; const G=cone(cx,cy,psi,tau,tw/2,bw/2,h);
    c.save(); const piedY=cy+h/2; c.translate(cx,piedY); c.scale(s,s); c.translate(-cx,-piedY); c.lineJoin='round';
    if(l>0){ lueurPS(c,cx,cy,tw*.78,h*.85,l*.8); haloPS(c,cc=>poly(cc,G.coque),l,{ep:26}); }
    if(pa>0) haloPS(c,cc=>poly(cc,G.coque),pa,{pale:true,ep:22});
    c.fillStyle=ROUGE.co; c.strokeStyle=ROUGE.tr; c.lineWidth=6; c.beginPath(); poly(c,G.coque); c.fill(); c.stroke();
    /* le reflet, l'étoile, sur la face de devant */
    const fA=G.pr(G.pt(h/2-14,tw/2-16,.72*Math.PI)), fB=G.pr(G.pt(-h/2+14,bw/2-16,.72*Math.PI));
    if(dot(G.w,VC)>.3){ c.strokeStyle='rgba(255,255,255,.42)'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(...fA); c.lineTo(...fB); c.stroke();
      const e=G.pr(G.pt(0,(tw+bw)/4,Math.PI/2)); etoileS(c,e[0],e[1],tw*.13); }
    if(G.ouvert){ /* l'ouverture : le dedans sombre, le fond clair (on le voit quand il penche vers nous), le sable */
      c.save(); c.beginPath(); poly(c,G.haut); c.fillStyle=ROUGE.dedans; c.fill(); c.clip();
      if(sable<1){ const F=G.cercle(-h/2+8,bw/2-6); c.fillStyle=ROUGE.fond; c.beginPath(); poly(c,F); c.fill(); c.strokeStyle='rgba(120,20,20,.45)'; c.lineWidth=3; c.stroke(); }
      if(sable>0){ const S=G.cercle(-h/2+8+sable*(h-14),bw/2-6+(tw-bw)/2*sable); c.fillStyle=SABLE; c.beginPath(); poly(c,S); c.fill(); grains(c,S,14); }
      c.restore();
      c.strokeStyle=ROUGE.bord; c.lineWidth=10; c.beginPath(); poly(c,G.haut); c.stroke();
      if(tas>0){ const S=G.cercle(h/2,tw/2-7), som=G.pr(G.pt(h/2+40*tas,0,0)), D=enveloppe([...S,som]);
        c.fillStyle=SABLE; c.strokeStyle=SABLE_T; c.lineWidth=4; c.beginPath(); poly(c,D); c.fill(); c.stroke(); grains(c,D,10); }
      c.strokeStyle=ROUGE.bord; c.lineWidth=10; demiDevant(c,G.devant(h/2,tw/2));
      c.strokeStyle=ROUGE.tr; c.lineWidth=3; c.beginPath(); poly(c,G.haut); c.stroke(); }
    else { /* retourné : on voit le dessous du seau, et le bord en bas */
      c.fillStyle='#f25555'; c.strokeStyle=ROUGE.tr; c.lineWidth=4; c.beginPath(); poly(c,G.bas); c.fill(); c.stroke();
      c.strokeStyle=ROUGE.bord; c.lineWidth=9; demiDevant(c,G.devant(h/2,tw/2-4)); }
    c.restore(); }

  /* ---------- le château de sable (le seau retourné) : créneaux = c'est seulement quand le seau est assez haut ---------- */
  function chateau(c,cx,yPied,{tw,bw,h},creneaux,l=0){ const cy=yPied-h/2, G=cone(cx,cy,0,0,bw/2,tw/2,h);
    if(l>0) lueurPS(c,cx,cy,tw*.8,h*.9,l*.6);
    c.save(); c.lineJoin='round';
    const merlon=(t,z)=>{ const p=G.pr(G.pt(h/2,bw/2-12,t)); c.fillStyle=SABLE; c.strokeStyle=SABLE_T; c.lineWidth=4; c.beginPath(); c.roundRect(p[0]-13*z,p[1]-16*z,26*z,20*z,4); c.fill(); c.stroke(); };
    if(creneaux) for(const t of [1.2*Math.PI,1.5*Math.PI,1.8*Math.PI]) merlon(t,.85);
    c.fillStyle=SABLE; c.strokeStyle=SABLE_T; c.lineWidth=5; c.beginPath(); poly(c,G.coque); c.fill(); c.stroke();
    c.fillStyle='#f7d384'; c.beginPath(); poly(c,G.haut); c.fill(); c.lineWidth=3; c.stroke();
    if(creneaux) for(const t of [.12*Math.PI,.37*Math.PI,.63*Math.PI,.88*Math.PI]) merlon(t,1);
    grains(c,G.coque,22);
    /* la porte et deux fenêtres, creusées */
    const pd=G.pr(G.pt(-h/2+6,tw/2-2,Math.PI/2)); c.fillStyle='#b07a2a'; c.beginPath(); c.moveTo(pd[0]-19,pd[1]); c.lineTo(pd[0]-19,pd[1]-34); c.arc(pd[0],pd[1]-34,19,Math.PI,0); c.lineTo(pd[0]+19,pd[1]); c.closePath(); c.fill();
    for(const t of [.3*Math.PI,.7*Math.PI]){ const p=G.pr(G.pt(h*.12,(tw+bw)/4,t)); c.beginPath(); c.roundRect(p[0]-9,p[1]-11,18,22,4); c.fill(); }
    c.restore(); }

  /* ---------- la pelle bleue : (hx, hy) le poing, an l'angle (0 vers la droite, π/2 vers le bas) ; charge = le sable sur la pelle ---------- */
  const PL=82;                                                     /* du poing au milieu de la pelle */
  function pelle(c,hx,hy,an,charge){ c.save(); c.translate(hx,hy); c.rotate(an); c.lineCap='round';
    c.strokeStyle='#1864ab'; c.lineWidth=17; c.beginPath(); c.moveTo(-14,0); c.lineTo(58,0); c.stroke();
    c.strokeStyle='#4dabf7'; c.lineWidth=10; c.beginPath(); c.moveTo(-14,0); c.lineTo(58,0); c.stroke();
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(55,-14); c.lineTo(62,-28); c.quadraticCurveTo(110,-34,112,0); c.quadraticCurveTo(110,34,62,28); c.lineTo(55,14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(86,-8,16,8,0,0,7); c.fill();
    if(charge>0){ c.fillStyle=SABLE; c.strokeStyle=SABLE_T; c.lineWidth=3; c.beginPath(); c.ellipse(84,-24,30*charge,15*charge,0,Math.PI,0); c.closePath(); c.fill(); c.stroke(); }
    c.restore(); }
  const bout=(hx,hy,an)=>[hx+PL*Math.cos(an),hy+PL*Math.sin(an)];

  /* ---------- les gestes de l'accroche ---------- */
  const DEG=Math.PI/180, HIDE=[630,1505,86*DEG], DIG=[630,1400,75*DEG], UP=[630,1300,60*DEG], HIGH=[650,1235,45*DEG], CARRY=[690,1250,-20*DEG], TIP=[695,1245,0];
  /* les poses de la pelle, image clé par image clé : [instant, pose] */
  const KP=[[2.25,HIDE],[2.55,HIDE]];
  const PEL=[2.75,3.85,4.95], CHG=[], CHUTE=[];
  PEL.forEach((s,k)=>{ KP.push([s+.25,DIG],[s+.42,UP],[s+.56,HIGH],[s+.72,CARRY],[s+.84,TIP],[s+.93,CARRY],[s+1.05,HIGH]); CHG.push([s+.33,s+.8]); CHUTE.push([s+.8,s+.95]); });
  KP.push([6.17,UP],[6.38,HIDE]);
  const PEL_FIN=6.38;
  function pelleEtat(T){ if(T<KP[1][0]||T>=PEL_FIN) return null;
    for(let i=1;i<KP.length;i++){ const [t0,A]=KP[i-1], [t1,B]=KP[i]; if(T>=t0&&T<t1){ const u=douxE(entreE(T,t0,t1)); return [A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u]; } }
    return HIDE; }
  const charge=T=>CHG.some(([a,b])=>T>=a&&T<b)?1:0;
  const niveau=T=>CHUTE.filter(([a,b])=>T>=b).length/3;
  /* le seau : on s'approche, on le soulève, on le retourne, on le pose, on le soulève (château), il penche vers nous */
  const W=[6.45,7.05];                                             /* Ti Margo va de XA à XC */
  const S0=[7.05,7.4], S1=[7.45,7.75], S2=[7.75,8.45], S3=[8.45,8.75], S4=[8.85,9.25], S5=[10.65,11.25];
  const CB=[WX,YS-ST.h/2], CL=[830,1290], CD=[885,1177];
  function seauEtat(T){ /* [cx, cy, psi, tau, sable, tas] */
    const plein=niveau(T), tas=plein>=1?1:0;
    if(T<S1[0]) return [...CB,0,0,plein,tas];
    if(T<S1[1]){ const u=douxE(entreE(T,S1[0],S1[1])); return [CB[0]+(CL[0]-CB[0])*u,CB[1]+(CL[1]-CB[1])*u,0,0,1,1]; }
    if(T<S2[1]){ const u=douxE(entreE(T,S2[0],S2[1])); return [...CL,Math.PI*u,0,1,1]; }
    if(T<S3[1]){ const u=douxE(entreE(T,S3[0],S3[1])); return [CL[0]+(CB[0]-CL[0])*u,CL[1]+(CB[1]-CL[1])*u,Math.PI,0,1,0]; }
    if(T<S4[0]) return [...CB,Math.PI,0,1,0];
    const u=douxE(entreE(T,S4[0],S4[1])), v=douxE(entreE(T,S5[0],S5[1]));
    return [CB[0]+(CD[0]-CB[0])*u,CB[1]+(CD[1]-CB[1])*u,Math.PI,65*DEG*v,0,0]; }
  const leve=T=>T<S4[0]?0:CB[1]-seauEtat(T)[1];                   /* de combien le seau est monté au-dessus du château */

  /* où va le poing (null : rien) */
  function vise(T){ if(T>=q) return null;
    if(T>=2.05&&T<KP[1][0]) return [620+(HIDE[0]-620)*douxE(entreE(T,2.05,2.25)),1470+(HIDE[1]-1470)*douxE(entreE(T,2.05,2.25))];
    const p=pelleEtat(T); if(p) return [p[0],p[1]];
    if(T>=PEL_FIN&&T<W[0]) return [HIDE[0],HIDE[1]];
    if(T>=S0[0]&&T<S0[1]) return [CB[0]+(-150)*(1-douxE(entreE(T,S0[0],S0[1]))),CB[1]+60*(1-douxE(entreE(T,S0[0],S0[1])))];
    if(T>=S0[1]){ const s=seauEtat(T), v=douxE(entreE(T,S5[0],S5[1])); return [s[0]-78*v,s[1]+6*v]; }   /* seau penché : tenu par le bord gauche, l ouverture reste visible */
    return null; }
  const ouEst=T=>T>=q?[XQ,false]:(T<W[0]?[XA,false]:(T<W[1]?[XA+(XC-XA)*entreE(T,W[0],W[1]),true]:[XC,false]));

  function dessiner(T){ K.debut(); const R=T>=r;
    if(T<acc+3.5) ceinturePS(fond,300,300,.6);
    if(T<q){
      const [cx,cy,psi,tau,sa,ta]=seauEtat(T);
      if(T>=S3[1]) chateau(fond,WX,YS,ST,leve(T)>=20,luPS(T,tChateau-.15,tChateau+1.3));
      const l=Math.max(luPS(T,tPlein-.15,tPlein+1.3),luPS(T,tVide0-.2)*.75);
      seau(fond,cx,cy,psi,tau,ST,{sable:sa,tas:ta,l});
      /* le sable qui tombe de la pelle dans le seau */
      CHUTE.forEach(([a,b],k)=>{ if(T>=a&&T<b){ const u=entreE(T,a,b), [bx,by]=bout(...TIP), tx=WX, ty=CB[1]-ST.h*.42+ (1-(k+1)/3)*30;
        fond.fillStyle=SABLE; fond.strokeStyle=SABLE_T; fond.lineWidth=3; for(const [dx,dy,rr] of [[0,0,20],[-16,-12,12],[14,-14,11]]){ fond.beginPath(); fond.arc(bx+(tx-bx)*u+dx*(1-u*.4),by+(ty-by)*u*u+dy,rr*(1-.3*u),0,7); fond.fill(); fond.stroke(); } } });
      const p=pelleEtat(T); if(p) pelle(fond,p[0],p[1],p[2],charge(T)); }
    else { const z=R?1:entreE(T,q+.15,q+.75);
      const pq=R?0:luPS(T,tSeauxQ-.2,tDoigt+1.1)*.55;
      const lV=R?luPS(T,tSeaula-.25):0, oV=R?douxE(entreE(T,tSeaula-.1,tSeaula+.6)):0, pP=R?luPS(T,tLautre-.2):0;
      seau(fond,QX[0],YS-SQ.h/2,0,46*DEG*oV,SQ,{sable:0,l:lV,pa:pq,s:z});
      seau(fond,QX[1],YS-SQ.h/2,0,0,SQ,{sable:1,tas:1,pa:Math.max(pq,pP*.9),s:z}); }
    dune(dev); K.nuit(T); }

  /* ---------- la main droite de Ti Margo, au pixel ---------- */
  function versV(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry), cy=(SOL_V-960)/PPU_V; let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_V-z)/D_V; mx=((X_V(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((cy+(960-py)/PPU_V*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD='poing'; }

  miniPSv(4.3,'<span style="color:#e8590c">Plein</span> ou <span style="color:#1c7ed6">vide</span> ?',{y:230,fs:84,x:90,w:900});
  const f=K.film({ titre:'Le seau de sable', cuts:[q],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); scene.sansCrayon=true; scene.taille=1; scene.y=0;
      const [x,va]=ouEst(T); placerV(x,T<q?.6:.15); if(T>=q) scene.y=-.3; dessiner(T);   /* accroche : tourné vers son seau ; question : un peu plus bas derrière la dune (la queue y est cachée) */
      /* au repos, les deux mains derrière la dune */
      const repos=()=>{ P.md.set(.42,1.2,.32); P.cd.set(.56,1.72,.1); P.gesteD='ouverte'; P.mg.set(-.42,1.2,.32); P.cg.set(-.56,1.72,.1); };
      const salut=(t,d)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(.46,1.62+.22*e,.62); P.cd.set(.62,1.5,.2); P.tetZ=0; P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; };
      if(va){ marcher(T,P); P.qSway=-1.5; P.mg.set(-.42,1.2,.32); P.cg.set(-.56,1.72,.1); P.md.set(.42,1.2,.32); P.cd.set(.56,1.72,.1); return; }
      g.ouvre(); repos();
      if(T<acc+1.4) salut(T-acc,1.4);
      else if(T<q){ P.tetY=.22; P.regY=.25; if(T>=tPlein-.15&&T<tPlein+.7) P.jaw=.55; if(T>=tChateau-.1&&T<tChateau+1) P.paupiere=-1.1; }
      else if(T<r){ if(T>=K.fin('01-question')){ P.tetZ=-.13; P.paupiere=-1.1; } }
      else if(T<fin){ if(T>=tSeaula) P.tetZ=-.1; }
      else if(T>=tBye-.2) salut(T-tBye+.2,3.4);
      P.qSway=T<q?-1.5:-2.2;   /* la queue rentrée derrière lui : elle ne cache ni le seau, ni le château */
      const d=vise(T); if(d) versV(P,d[0],d[1]); } });
  f.question.rebours=12; return f;
};
