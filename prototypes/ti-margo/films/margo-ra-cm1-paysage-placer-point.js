/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 103 : « La fresque du peintre de fresques » (micro reperage_placer_point), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-placer-point-paysage.json.
   Tiago, peintre de fresques (salopette tachée, casquette, pinceau), sur sa nacelle, peint une panthère noire sur un mur ; des passants lèvent la tête. Le nez en (2 ; 4), la patte en (5 ; 0) sur l'axe du bas ;
   tous les points sur les nœuds, puis on les relie. Q1 : l'œil en (3 ; 5) ; A monte puis avance (5 ; 3), B j'avance de 3 puis je monte de 5, C (3 ; 3) → B.
   Q2 : au-dessus de (6 ; 2), à la hauteur de (1 ; 4) : A (6 ; 4), B (4 ; 6) inversé, C (1 ; 2) → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ra103P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa103P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa103P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteRa103P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSRa103P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXRa103P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVRa103P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineRa103P(i) */
const mineRa103P=i=>({haut:HAUTSRa103P[(i*3)%7],peau:PEAUXRa103P[(i*2)%5],cheveux:CHEVRa103P[(i*4+1)%5]});
const rampeRa103P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa103P=u=>u*u*(3-2*u);
const NBRa103P=' ', cpRa103P=(i,j)=>`(${i}${NBRa103P};${NBRa103P}${j})`;

/* LE MUR quadrillé : une grande feuille blanche qui porte le quadrillage et ses graduations (quadrillageRSA) ; renvoie R.xy(i, j) */
function murRa103P(c,G,o={}){ const t=Math.round(G.s*.42), z=Math.min(1.08,o.z??1); if(z>0){ const cx=G.x+G.cols*G.s/2, cy=G.y+G.rows*G.s/2; c.save(); c.translate(cx,cy); c.scale(z,z); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(G.x-G.s*.3-t*1.7+8,G.y-G.s*.3+8,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.fillStyle='#f8f9fa'; c.fillRect(G.x-G.s*.3-t*1.7,G.y-G.s*.3,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.restore(); }
  return quadrillageRSA(c,G,{fond:'#f8f9fa',trait:'#adb5bd',lw:3,texteDepart:'',...o}); }
/* LE CHEMIN depuis 0 ; « → 3 » AU-DESSUS de la flèche horizontale, « ↑ 5 » à droite de la verticale */
function cheminRa103P(c,R,i,j,u,taille=40){ cheminRSA(c,R,i,j,{u,etiquettes:false}); const [a,b]=R.xy(0,0), [m,n]=R.xy(i,0), [p,q]=R.xy(i,j);
  if(i&&u>=1) texteRSA(c,`→${NBRa103P}${i}`,(a+m)/2,b-taille*.75,taille,'#d9480f'); if(j&&u>=2) texteRSA(c,`↑${NBRa103P}${j}`,m+16,(n+q)/2,taille,'#1864ab','left'); }
/* UN POINT de la figure, sur un nœud : rond plein, z, lueur ; coul */
function ptRa103P(c,x,y,{r=11,coul='#212529',z=1,lueur=0}={}){ if(z<=0) return; if(lueur>0) haloRSA(c,x,y,r*2.6,lueur); c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r*Math.min(1.2,z),0,7); c.fill(); c.stroke(); }
function fauxRa103P(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=5; c.setLineDash([9,6]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }

/* LA PANTHÈRE : ses points sont tous sur des nœuds ; le nez (2 ; 4), la patte (5 ; 0) ; la queue (9 ; 4) → (10 ; 5) → (10 ; 6) */
const PANTRa103P=[[2,4],[3,5],[4,6],[5,5],[8,5],[9,4],[9,0],[8,0],[8,2],[5,2],[5,0],[4,0],[4,3],[3,3]], QUEUERa103P=[[9,4],[10,5],[10,6]];
/* points : combien de points sont posés (réel) ; relie : 0 → 1 le contour ; plein : 0 → 1 la peinture noire et l'œil jaune */
function panthereRa103P(c,R,{points=14,relie=0,plein=0,r=10}={}){ const P=PANTRa103P.map(([i,j])=>R.xy(i,j)), Q=QUEUERa103P.map(([i,j])=>R.xy(i,j));
  if(plein>0){ c.save(); c.globalAlpha=Math.min(1,plein); c.fillStyle='#212529'; c.beginPath(); P.forEach(([x,y],k)=>c[k?'lineTo':'moveTo'](x,y)); c.closePath(); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=r*1.6; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); Q.forEach(([x,y],k)=>c[k?'lineTo':'moveTo'](x,y)); c.stroke();
    const [ex,ey]=R.xy(3,4); c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(ex,ey,r*1.3,r*.9,0,0,7); c.fill(); c.fillStyle='#212529'; c.fillRect(ex-r*.18,ey-r*.8,r*.36,r*1.6);
    const [nx,ny]=R.xy(2,4); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=Math.max(2,r*.25); for(const d of [-1,0,1]){ c.beginPath(); c.moveTo(nx+r*1.6,ny+r*.6); c.lineTo(nx-r*1.8,ny+r*(.9+d*.9)); c.stroke(); }
    const [ox,oy]=R.xy(4,6); c.fillStyle='#e64980'; c.beginPath(); c.moveTo(ox,oy+r*1.6); c.lineTo(ox-r*.9,oy+r*3); c.lineTo(ox+r*.9,oy+r*3); c.closePath(); c.fill(); c.restore(); }
  if(relie>0){ const L=[...P,P[0]], n=L.length-1, v=relie*n; c.strokeStyle='#495057'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(L[0][0],L[0][1]);
    for(let k=1;k<=n;k++){ const w=Math.min(1,v-(k-1)); if(w<=0) break; const [a,b]=L[k-1], [x,y]=L[k]; c.lineTo(a+(x-a)*w,b+(y-b)*w); } c.stroke();
    if(relie>=1){ c.beginPath(); Q.forEach(([x,y],k)=>c[k?'lineTo':'moveTo'](x,y)); c.stroke(); } }
  P.forEach(([x,y],k)=>ptRa103P(c,x,y,{r,z:Math.min(1,Math.max(0,points-k)*2.5),coul:plein>.5?'#495057':'#212529'})); }

/* TIAGO, peintre de fresques : salopette blanche tachée de peinture, casquette rouge ; le pinceau dans la main droite (pinceau:true) */
function tiagoRa103P(c,x,yBas,s,T=0){ persoRa103P(c,x,yBas,s,{haut:'#f1f3f5',bas:'#e9ecef',peau:'#c68642',cheveux:'#212529',coupe:'court',bottes:'#495057',brasG:[[-92,-300],[-62,-236]],brasD:[[100,-330],[120,-410+Math.sin(T*3)*12]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  for(const [a,b,r,co] of [[-30,-330,9,'#fa5252'],[20,-260,11,'#4dabf7'],[-10,-120,8,'#ffd43b'],[30,-80,10,'#212529'],[-36,-200,7,'#51cf66']]){ c.fillStyle=co; c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-40,-200); c.moveTo(40,-400); c.lineTo(40,-200); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-480,46,Math.PI,0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0,-486); c.quadraticCurveTo(60,-492,84,-478); c.lineTo(0,-474); c.closePath(); c.fill();
  const hy=-410+Math.sin(T*3)*12; c.save(); c.translate(120,hy); c.rotate(-.5); c.fillStyle='#b07d45'; c.fillRect(-6,-60,12,60); c.fillStyle='#ced4da'; c.fillRect(-8,-78,16,20); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-8,-78); c.quadraticCurveTo(0,-110,8,-78); c.closePath(); c.fill(); c.restore();
  c.restore(); }
/* LA NACELLE : un panier jaune et son bras qui descend jusqu'au camion ; (x, y) le haut du panier */
function nacelleRa103P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#868e96'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(0,120); c.lineTo(-140,560); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#a87800'; c.lineWidth=5; c.beginPath(); c.roundRect(-120,0,240,130,10); c.fill(); c.stroke(); c.strokeStyle='#a87800'; c.lineWidth=4; for(let k=-80;k<=80;k+=40){ c.beginPath(); c.moveTo(k,0); c.lineTo(k,130); c.stroke(); } c.restore(); }

/* LE PINCEAU GÉANT, posé : (x, y) son milieu ; z */
function pinceauRa103P(c,x,y,{z=1,lueur=0}={}){ if(z<=0) return; if(lueur>0) haloRSA(c,x,y,40,lueur); c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k); c.rotate(-.6);
  c.fillStyle='#b07d45'; c.strokeStyle='#6f4a2a'; c.lineWidth=2; c.beginPath(); c.roundRect(-6,-4,12,42,5); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.fillRect(-8,-16,16,14); c.strokeRect(-8,-16,16,14);
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-8,-16); c.quadraticCurveTo(-6,-40,0,-46); c.quadraticCurveTo(6,-40,8,-16); c.closePath(); c.fill(); c.restore();
  c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); c.stroke(); }

/* LA RUE : ciel, immeubles au loin, trottoir */
function rueRa103P(c,plein=false){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#74c0fc'; for(const [x,w,h] of [[-120,180,420],[60,140,330],[880,200,380],[1060,160,300]]) c.fillRect(x,700-h,w,h);
  c.fillStyle='#d0ebff'; for(const [x,w,h] of [[-120,180,420],[60,140,330],[880,200,380],[1060,160,300]]) for(let a=x+20;a<x+w-30;a+=46) for(let b=700-h+24;b<660;b+=60) c.fillRect(a,b,24,32);
  if(plein){ c.fillStyle='#ced4da'; c.fillRect(-140,640,1340,160); c.fillStyle='#adb5bd'; c.fillRect(-140,640,1340,12); } else { c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(-140,-60,1340,860); } }

FILMS['placer-point']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.16, '01-point':11.51, '02-zero':8.45, '03-relier':6.68, '04-question':21.76, '04b-reponse':15.305, '05-question':19.475, '05b-reponse':15.95, '06-appris':8.86, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['placer-point'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Tiago')-.08, tFr=m0('fresques'), tPa=m0('panthère'), tIm=m0('immeuble'), tGe=m0('géant'), tQd=m0('quadrillage');
  const tNz=m1('nez'), tQ1=m1('quatre'), tZe1=m1('zéro'), tDe1=m1('deux',2), tQ12=m1('quatre',2), tVo=m1('Voilà');
  const tPt2=m2('patte'), tZe2=m2('zéro'), tCi2=m2('cinq',2), tMo2=m2('monte'), tPo2=m2('pose'), tBa2=m2('bas');
  const tPts=m3('points'), tRe=m3('relie'), tPn=m3('panthère');
  const tOe=mq1("L'œil"), tCi=mq1('cinq'), tQue=mq1('Que');
  const tPr=mr1('premier'), tTr=mr1('trois'), tCiR=mr1('cinq'), LA1=lettreT('04b-reponse','A'), tArr=mr1('arrive'), tCiA=mr1('cinq',2), tTrA=mr1('trois',2), LC1=lettreT('04b-reponse','C'), tUt=mr1('utilise'), tNbC=mr1('nombre',2);
  const tDe5=mq2('deux'), tQ5=mq2('quatre'), tOu5=mq2('Où');
  const tAu=mr2('au-dessus'), tSi=mr2('six'), tHt=mr2('hauteur'), tQr=mr2('quatre'), tSi2=mr2('six',2), tQr2=mr2('quatre',2), LB2=lettreT('05b-reponse','B'), tInv=mr2('inverse'), tOrd=mr2("l'ordre"), LC2=lettreT('05b-reponse','C'), tGa=mr2('garde'), tNbs=mr2('nombres');
  const tA1=mA("J'avance"), tA2=mA('Je'), tA3=mA('Et');
  const GL={x:140,y:106,s:64,cols:10,rows:6}, GQ={x:30,y:140,s:64,cols:7,rows:6};
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      rueRa103P(c); apprisRa103P(c,T,1,-30,200,['j’avance du premier nombre'],tA1,{taille:62,coul:'#d9480f'});
      apprisRa103P(c,T,2,-30,350,['je monte du deuxième'],tA2,{taille:62,coul:'#1864ab'});
      apprisRa103P(c,T,3,-30,500,['un 0 : je ne bouge pas','dans ce sens'],tA3,{taille:62,coul:'#2b8a3e'}); }
    else if(T>=r2){ /* au-dessus de (6 ; 2), à la hauteur de (1 ; 4) : (6 ; 4) */
      rueRa103P(c); const R=murRa103P(c,GQ); const [ax,ay]=R.xy(6,2), [bx,by]=R.xy(1,4), [px,py]=R.xy(6,4);
      c.save(); c.setLineDash([12,8]); c.lineWidth=5; c.strokeStyle='#e8590c'; const u1=rampeRa103P(T,tAu,.7); if(u1>0){ c.beginPath(); c.moveTo(ax,ay); c.lineTo(ax,ay+(py-ay)*u1); c.stroke(); }
      c.strokeStyle='#1c7ed6'; const u2=rampeRa103P(T,tHt,.9); if(u2>0){ c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+(px-bx)*u2,by); c.stroke(); } c.restore();
      ptRa103P(c,ax,ay,{coul:'#e8590c'}); coupleRSA(c,6,2,ax-10,ay+44,{taille:30,coul:'#d9480f'}); ptRa103P(c,bx,by,{coul:'#1c7ed6'}); coupleRSA(c,1,4,bx+20,by-42,{taille:30,coul:'#1864ab'});
      if(T>=tSi2) pinceauRa103P(c,px,py,{z:zoom(T,tSi2,.35),lueur:rampeRa103P(T,tQr2,.4)});
      if(T>=LB2){ const [a,b]=R.xy(4,6); fauxRa103P(c,a,b,22,rampeRa103P(T,LB2,.3)); marqueFA(c,a,b,false,{s:26,u:rampeRa103P(T,tInv,.4)}); }
      if(T>=LC2){ const [a,b]=R.xy(1,2); fauxRa103P(c,a,b,22,rampeRa103P(T,LC2,.3)); marqueFA(c,a,b,false,{s:26,u:rampeRa103P(T,tGa,.4)}); }
      if(T<tSi) et(c,T,tAu,'juste au-dessus',220,62,54,ORANGE); else if(T<tQr) et(c,T,tSi,`le premier reste 6`,220,62,54,ORANGE); else if(T<tQr2) et(c,T,tQr,`même hauteur${NBSP}: 4`,220,62,54,BLEU); else et(c,T,tQr2,`${cpRa103P(6,4)}${NBSP}!`,220,62,58,OK);
      piegeTA(c,T,'B',-54,640,['l’ordre inversé'],LB2,tInv,tOrd,{taille:44,r:24}); piegeTA(c,T,'C',-54,700,['les deux autres nombres'],LC2,tGa,tNbs,{taille:44,r:24}); }
    else if(T>=q2){ /* le pinceau : au-dessus de (6 ; 2), à la hauteur de (1 ; 4) */
      rueRa103P(c); const R=murRa103P(c,GQ); if(T>=tDe5){ const [x,y]=R.xy(6,2); ptRa103P(c,x,y,{coul:'#e8590c',z:zoom(T,tDe5,.3)}); coupleRSA(c,6,2,x-10,y+44,{taille:30,coul:'#d9480f',z:zoom(T,tDe5,.35)}); }
      if(T>=tQ5){ const [x,y]=R.xy(1,4); ptRa103P(c,x,y,{coul:'#1c7ed6',z:zoom(T,tQ5,.3)}); coupleRSA(c,1,4,x+20,y-42,{taille:30,coul:'#1864ab',z:zoom(T,tQ5,.35)}); }
      if(T<tOu5) et(c,T,q2+1.6,'un pinceau géant',220,62,54,BLEU); else et(c,T,tOu5,`le pinceau${NBSP}: ?`,220,62,56,ORANGE); }
    else if(T>=r1){ /* j'avance de 3, je monte de 5 : l'œil */
      rueRa103P(c); const R=murRa103P(c,GQ); cheminRa103P(c,R,3,5,T<tCiR?rampeRa103P(T,tTr-.2,.5):1+rampeRa103P(T,tCiR-.2,.6),36);
      const [x,y]=R.xy(3,5); if(T>=tCiR+.4) ptRa103P(c,x,y,{coul:'#fcc419',r:13,z:zoom(T,tCiR+.4,.3),lueur:1});
      if(T>=LA1){ const [a,b]=R.xy(5,3); fauxRa103P(c,a,b,22,rampeRa103P(T,LA1,.3)); marqueFA(c,a,b,false,{s:26,u:rampeRa103P(T,tArr,.4)}); }
      if(T>=LC1){ const [a,b]=R.xy(3,3); fauxRa103P(c,a,b,22,rampeRa103P(T,LC1,.3)); marqueFA(c,a,b,false,{s:26,u:rampeRa103P(T,tUt,.4)}); }
      if(T<tTr) et(c,T,tPr,'le premier : j’avance',220,62,54,ORANGE); else if(T<tCiR) et(c,T,tTr,'j’avance de 3',220,62,54,ORANGE); else et(c,T,tCiR,'je monte de 5',220,62,54,BLEU);
      piegeTA(c,T,'A',-54,640,[`il arrive en ${cpRa103P(5,3)}`],LA1,tCiA,tTrA,{taille:44,r:24}); piegeTA(c,T,'C',-54,700,[`il arrive en ${cpRa103P(3,3)}`],LC1,tUt,tNbC,{taille:44,r:24}); }
    else if(T>=q1){ /* l'œil en (3 ; 5) : comment le placer ? */
      rueRa103P(c); murRa103P(c,GQ); if(T<tQue) et(c,T,tCi,`l’œil${NBSP}: ${cpRa103P(3,5)}`,220,62,54,BLEU); else et(c,T,tQue,`comment le placer${NBSP}?`,220,62,54,ORANGE); }
    else if(T>=l3){ /* tous les points, on les relie : la panthère */
      rueRa103P(c); const R=murRa103P(c,GL); panthereRa103P(c,R,{points:(T-tPts)/.14+1,relie:rampeRa103P(T,tRe,1.1),plein:rampeRa103P(T,tPn,.6)});
      if(T<tRe) et(c,T,l3+.1,'tous les points, un par un',430,52,54,BLEU); else if(T<tPn) et(c,T,tRe,'il les relie',430,52,56,ORANGE); else et(c,T,tPn,`la panthère${NBSP}!`,430,52,58,OK); }
    else if(T>=l2){ /* la patte en (5 ; 0) : sur l'axe du bas */
      rueRa103P(c); const R=murRa103P(c,GL); const [nx,ny]=R.xy(2,4); ptRa103P(c,nx,ny);
      cheminRa103P(c,R,5,0,T<tCi2?0:rampeRa103P(T,tCi2-.2,.6),40); const [x,y]=R.xy(5,0); if(T>=tPo2) ptRa103P(c,x,y,{coul:'#e8590c',r:13,z:zoom(T,tPo2,.3),lueur:rampeRa103P(T,tBa2,.3)});
      if(T<tCi2) et(c,T,tZe2,`la patte${NBSP}: ${cpRa103P(5,0)}`,430,52,56,BLEU); else if(T<tMo2) et(c,T,tCi2,'j’avance de 5',430,52,56,ORANGE); else if(T<tBa2) et(c,T,tMo2,'je monte de 0',430,52,56,BLEU); else et(c,T,tBa2,'sur l’axe du bas',430,52,56,OK); }
    else if(T>=l1){ /* le nez en (2 ; 4) : j'avance de 2, je monte de 4 */
      rueRa103P(c); const R=murRa103P(c,GL,{z:zoom(T,l1,.4)}); const [a,b]=R.xy(0,0); if(T>=tZe1&&T<tDe1) haloRSA(c,a,b,GL.s*.5,.7+.3*Math.sin(T*6));
      cheminRa103P(c,R,2,4,T<tDe1?0:T<tQ12?rampeRa103P(T,tDe1-.2,.5):1+rampeRa103P(T,tQ12-.2,.6),40); const [x,y]=R.xy(2,4); if(T>=tVo) ptRa103P(c,x,y,{r:13,z:zoom(T,tVo,.3),lueur:1-rampeRa103P(T,tVo+1,.6)});
      if(T<tZe1) et(c,T,tQ1,`le nez${NBSP}: ${cpRa103P(2,4)}`,430,62,56,BLEU); else if(T<tDe1) et(c,T,tZe1,'il part de 0',430,62,56,VERT); else if(T<tQ12) et(c,T,tDe1,'il avance de 2',430,62,56,ORANGE); else if(T<tVo) et(c,T,tQ12,'il monte de 4',430,62,56,BLEU); else et(c,T,tVo,`le nez${NBSP}!`,430,62,58,OK); }
    else { /* l'accroche : le mur, la panthère, Tiago sur sa nacelle, les passants */
      rueRa103P(c,true); c.fillStyle='#f8f9fa'; c.fillRect(330,40,780,600); c.strokeStyle='#dee2e6'; c.lineWidth=2; for(let x=380;x<1100;x+=72){ c.beginPath(); c.moveTo(x,40); c.lineTo(x,640); c.stroke(); } for(let y=560;y>40;y-=72){ c.beginPath(); c.moveTo(330,y); c.lineTo(1110,y); c.stroke(); }
      const R={xy:(i,j)=>[380+i*72,580-j*72]}; panthereRa103P(c,R,{points:14,relie:1,plein:Math.max(.35,rampeRa103P(T,tPa,1.2)),r:6});
      nacelleRa103P(c,170,450,.8); tiagoRa103P(c,170,520,.62,T);
      for(const [x,i] of [[560,1],[690,4],[820,2]]) busteRa103P(c,x,672,44,mineRa103P(i));
      et(c,T,finTitre+.08,'Tiago',120,62,58,BLEU);
      if(T<tPa) et(c,T,tFr,'peintre de fresques',720,62,54,VERT); else if(T<tGe) et(c,T,tPa,'une panthère géante',720,62,54,VERT); else if(T<tQd) et(c,T,tGe,'un petit dessin devient géant',720,62,52,ORANGE); else et(c,T,tQd,`un quadrillage${NBSP}!`,720,62,58,OK); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`L’œil est en (3${NBSP};${NBSP}5).`,tOe,mq1('est'),mq1('en'),tCi),ph(`Comment le placer${NBSP}?`,tQue,mq1('doit'),mq1('faire'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['monte\u00a03, avance\u00a05','cinq',2],['avance\u00a03, monte\u00a05','cinq',3],['avance\u00a03, monte\u00a03','trois',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('avance\u00a03, monte\u00a05',mr1("j'avance"),tCiR)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Juste au-dessus de (6${NBSP};${NBSP}2),`,mq2('juste'),mq2('au-dessus'),mq2('du'),tDe5),ph(`à la hauteur de (1${NBSP};${NBSP}4)${NBSP}?`,mq2('à'),mq2('la'),mq2('hauteur'),tQ5)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['(6 ; 4)','quatre',2],['(4 ; 6)','six',3],['(1 ; 2)','deux',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`(6${NBSP};${NBSP}4)`,tQr2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l3+5.2,'Placer<br>un point');
  return { clips,FIN,titre:"La fresque du peintre de fresques",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
