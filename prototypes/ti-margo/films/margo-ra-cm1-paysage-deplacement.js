/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 104 : « Les pistes de la conductrice de dameuse » (micro reperage_deplacement), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-deplacement-paysage.json.
   La nuit, Romane conduit sa dameuse (cabine rouge, chenilles, lame, phares jaunes) ; un lièvre blanc détale. Sur le plan : de (1 ; 1), 4 carreaux à droite → (5 ; 1) ; 2 vers le haut → (5 ; 3).
   Gauche : le premier nombre diminue ; bas : le deuxième. Q1 : de (2 ; 1), 3 à droite puis 2 en haut ; A (4 ; 4) inversé, B (3 ; 2) départ oublié, C (5 ; 3) → C.
   Q2 : de (3 ; 0), code ↑ ↑ → ; A (4 ; 2), B (5 ; 1) flèches échangées, C (1 ; 2) départ oublié → A. Chaque déplacement : une flèche par carreau, comptée.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ra104P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa104P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa104P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteRa104P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSRa104P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXRa104P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVRa104P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineRa104P(i) */
const mineRa104P=i=>({haut:HAUTSRa104P[(i*3)%7],peau:PEAUXRa104P[(i*2)%5],cheveux:CHEVRa104P[(i*4+1)%5]});
const rampeRa104P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa104P=u=>u*u*(3-2*u);
const NBRa104P=' ', cpRa104P=(i,j)=>`(${i}${NBRa104P};${NBRa104P}${j})`;
const DIRRa104P={d:[1,0],g:[-1,0],h:[0,1],b:[0,-1]};

/* LE PLAN DES PISTES : feuille bleu pâle, quadrillage, graduations depuis 0 ; renvoie R.xy(i, j) */
function planRa104P(c,G,o={}){ const t=Math.round(G.s*.42), z=Math.min(1.08,o.z??1); if(z>0){ const cx=G.x+G.cols*G.s/2, cy=G.y+G.rows*G.s/2; c.save(); c.translate(cx,cy); c.scale(z,z); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(G.x-G.s*.3-t*1.7+8,G.y-G.s*.3+8,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.fillStyle='#edf2ff'; c.fillRect(G.x-G.s*.3-t*1.7,G.y-G.s*.3,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.restore(); }
  return quadrillageRSA(c,G,{fond:'#edf2ff',trait:'#91a7ff',lw:3,texteDepart:'',...o}); }
/* LES PAS : n flèches d'UN carreau chacune, depuis le nœud (i, j), dans la direction dir ('d','g','h','b') ; u = flèches tracées (réel) ; numéros 1, 2, 3 à côté */
function pasRa104P(c,R,i,j,dir,n,u,{coul='#e8590c',taille=30,lw=8}={}){ const [di,dj]=DIRRa104P[dir];
  for(let k=0;k<n;k++){ const v=Math.max(0,Math.min(1,u-k)); if(v<=0) break; const [a,b]=R.xy(i+di*k,j+dj*k), [m,n2]=R.xy(i+di*(k+1),j+dj*(k+1)), e=.16;
    flecheRD(c,a+(m-a)*e,b+(n2-b)*e,a+(m-a)*(1-e),b+(n2-b)*(1-e),{u:v,coul,lw});
    if(v>=.7){ const cx=(a+m)/2+(dj?24:0), cy=(b+n2)/2-(di?24:0); c.fillStyle='#fff'; c.beginPath(); c.arc(cx,cy,taille*.62,0,7); c.fill(); texteRSA(c,String(k+1),cx,cy+2,taille,coul); } } }
/* LA DAMEUSE posée sur un nœud (vue de côté, vers la droite) : (x, y) le nœud ; r ; z ; lueur */
function damRa104P(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; if(lueur>0) haloRSA(c,x,y,r*1.6,lueur); c.save(); c.translate(x,y); const k=Math.min(1.12,z)*r/30; c.scale(k,k);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-30,4,54,16,8); c.fill(); c.fillStyle='#868e96'; for(const a of [-20,-4,12]){ c.beginPath(); c.arc(a,12,5,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=2; c.beginPath(); c.roundRect(-28,-12,50,18,4); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-12,-28,26,18,4); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.fillRect(-8,-25,18,11); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(26,-10); c.lineTo(34,-12); c.lineTo(36,20); c.lineTo(26,18); c.closePath(); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(20,-4,3.5,0,7); c.fill();
  c.restore(); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); c.stroke(); }
function fauxRa104P(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=5; c.setLineDash([9,6]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
/* UNE CARTE-CODE : carte flèche + son nombre écrit en clair à droite (nb) */
function carteRa104P(c,x,y,s,dir,{z=1,coul='#1c7ed6',nb=null}={}){ if(z<=0) return; carteFlecheRD(c,x,y,s,dir,{z,coul}); if(nb!=null) ecrire(c,String(nb),x+s*.85,y+2,s*.62*Math.min(1,z),'#fff'); }

/* LA GRANDE DAMEUSE de l'accroche (vue de côté) : (x, yBas), s ; Romane dans la cabine ; phares allumés */
function grandeDamRa104P(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(255,236,153,.22)'; c.beginPath(); c.moveTo(250,-150); c.lineTo(640,-260); c.lineTo(640,40); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-260,-90,480,90,45); c.fill(); c.fillStyle='#868e96'; for(let a=-210;a<=170;a+=76){ c.beginPath(); c.arc(a,-45,30,0,7); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.arc(a,-45,12,0,7); c.fill(); c.fillStyle='#868e96'; }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=6; c.beginPath(); c.roundRect(-250,-200,440,110,16); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-80,-340,210,150,20); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(-60,-320,170,90,10); c.fill(); busteRa104P(c,20,-275,30,{haut:'#4c6ef5',peau:'#f1c27d',cheveux:'#b5651d'}); c.fillStyle='#e64980'; c.beginPath(); c.arc(20,-300,31,Math.PI,0); c.fill(); /* Romane, bonnet rose */
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(220,-200); c.lineTo(290,-220); c.lineTo(300,10); c.lineTo(220,0); c.closePath(); c.fill(); c.stroke(); /* la lame */
  c.fillStyle='#495057'; c.fillRect(-330,-120,80,70); c.fillStyle='#ffd43b'; for(const a of [150,180]){ c.beginPath(); c.arc(a,-160,14,0,7); c.fill(); }
  c.restore(); }
/* LE LIÈVRE BLANC qui détale (vers la droite) : (x, yBas), s ; oreilles longues au bout noir */
function lievreRa104P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; const g=Math.sin(T*10)*.3; c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,-50,60,28,-.15,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-60,-56,12,0,7); c.fill(); c.stroke();
  c.strokeStyle='#f8f9fa'; c.lineWidth=14; c.beginPath(); c.moveTo(-30,-36); c.lineTo(-80,-10+g*20); c.moveTo(30,-36); c.lineTo(80,-14-g*20); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(58,-74,26,20,.2,0,7); c.fill(); c.stroke();
  for(const a of [-.5,-.25]){ c.save(); c.translate(46,-88); c.rotate(a-1.2); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,-34,9,34,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-62,7,8,0,0,7); c.fill(); c.restore(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(68,-78,4,0,7); c.fill(); c.fillStyle='#f783ac'; c.beginPath(); c.arc(83,-72,4,0,7); c.fill(); c.restore(); }
/* LA NUIT EN MONTAGNE : ciel, étoiles, sommets enneigés, flocons ; pente:true = la piste de l'accroche */
function nuitRa104P(c,T,pente=false){ c.fillStyle='#1b2a41'; c.fillRect(-140,-60,1340,860); c.fillStyle='rgba(255,255,255,.8)';
  for(let i=0;i<30;i++){ const x=-90+(i*197)%1220, y=20+(i*83)%300; c.beginPath(); c.arc(x,y,1.6,0,7); c.fill(); }
  c.fillStyle='#364fc7'; c.beginPath(); c.moveTo(-140,420); c.lineTo(160,170); c.lineTo(420,380); c.lineTo(700,140); c.lineTo(1000,360); c.lineTo(1200,250); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill();
  c.fillStyle='#dbe4ff'; for(const [a,b] of [[160,170],[700,140]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a-70,b+60); c.lineTo(a+70,b+56); c.closePath(); c.fill(); }
  if(pente){ c.fillStyle='#e7f5ff'; c.beginPath(); c.moveTo(-140,560); c.quadraticCurveTo(500,470,1200,520); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill(); c.strokeStyle='#c5d3e3'; c.lineWidth=3; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-140,600+k*24); c.quadraticCurveTo(500,520+k*24,1200,570+k*24); c.stroke(); } }
  c.fillStyle='rgba(255,255,255,.75)'; for(let i=0;i<26;i++){ const x=-90+((i*151+T*20)%1240), y=((i*97+T*40)%800)-40; c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); } }

FILMS['deplacement']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.725, '01-droite':9.625, '02-haut':7.58, '03-retour':8.71, '04-question':18.95, '04b-reponse':16.185, '05-question':18.83, '05b-reponse':15.08, '06-appris':10.11, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['deplacement'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('La')-.08, tRo=m0('Romane'), tDa=m0('dameuse'), tPi=m0('pistes'), tPf=m0('parfait'), tLi=m0('lièvre');
  const tUn1=m1('un',2), tRl=m1('roule'), tQ1=m1('quatre'), tPr1=m1('premier'), tAu1=m1('augmente'), tCi1=m1('cinq'), tUn13=m1('un',3);
  const tDe2=m2('deux'), tHa2=m2('haut'), tDx2=m2('deuxième'), tDe22=m2('deux',2), tCi2=m2('cinq'), tTr2=m2('trois');
  const tRe3=m3('retour'), tGa3=m3('gauche'), tDi3=m3('diminue'), tBa3=m3('bas'), tDi32=m3('diminue',2);
  const tUnQ=mq1('un'), tTrQ=mq1('trois'), tDeQ=mq1('deux',2), tOuQ=mq1('Où');
  const tDr=mr1('droite'), tD1=mr1('deux'), tP1=mr1('plus'), tT1=mr1('trois'), tC1=mr1('cinq'), tHt=mr1('haut'), tU1=mr1('un'), tP12=mr1('plus',2), tD12=mr1('deux',2), tT12=mr1('trois',2), tT13=mr1('trois',3), LA1=lettreT('04b-reponse','A'), tInv=mr1('inverse'), tDep=mr1('déplacements'), LB1=lettreT('04b-reponse','B'), tOub=mr1('oublie'), tDpt=mr1('départ');
  const tZeQ=mq2('zéro'), tFlQ=mq2('flèches'), tDrQ=mq2('droite'), tOu2=mq2('Où');
  const tDr2=mr2('droite'), tTrS=mr2('trois'), tPlS=mr2('plus'), tUnS=mr2('un'), tQuS=mr2('quatre'), tHt2=mr2('haut'), tZeS=mr2('zéro'), tPlS2=mr2('plus',2), tDeS=mr2('deux'), tDeS2=mr2('deux',2), tDeS3=mr2('deux',3), LB2=lettreT('05b-reponse','B'), tEc=mr2('échange'), tFl2=mr2('flèches',2), LC2=lettreT('05b-reponse','C'), tOu22=mr2('oublie'), tDp2=mr2('départ');
  const tA1=mA('Droite'), tA2=mA('Haut'), tA3=mA('Et');
  const GL={x:170,y:150,s:84,cols:7,rows:5}, GQ={x:30,y:210,s:70,cols:6,rows:4}, rL=34, rQ=28;
  const lerp=(p,q,v)=>[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      c.fillStyle='#1b2a41'; c.fillRect(-140,-60,1340,860); apprisRa104P(c,T,1,-30,180,['droite ou gauche :','le premier nombre change'],tA1,{taille:58,coul:'#ffa94d'});
      apprisRa104P(c,T,2,-30,380,['haut ou bas :','le deuxième change'],tA2,{taille:58,coul:'#74c0fc'});
      apprisRa104P(c,T,3,-30,580,['je pars du bon point'],tA3,{taille:58,coul:'#8ce99a'}); }
    else if(T>=r2){ /* 3 + 1 = 4 ; 0 + 2 = 2 : (4 ; 2) */
      nuitRa104P(c,T); const R=planRa104P(c,GQ); const ur=rampeRa104P(T,tDr2-.2,.6), uh=2*rampeRa104P(T,tHt2-.2,1); pasRa104P(c,R,3,0,'d',1,ur); pasRa104P(c,R,4,0,'h',2,uh,{coul:'#1c7ed6'});
      const p=T<tHt2?lerp(R.xy(3,0),R.xy(4,0),ur):lerp(R.xy(4,0),R.xy(4,2),uh/2); damRa104P(c,p[0],p[1],rQ,{lueur:rampeRa104P(T,tDeS3,.4)});
      carteRa104P(c,70,62,64,'h'); carteRa104P(c,160,62,64,'h'); carteRa104P(c,250,62,64,'d',{coul:'#e8590c'});
      ligneTA(c,T,400,40+62,[['3',tTrS,'#ffa94d'],['+',tPlS],['1',tUnS,'#ffa94d'],['=',tQuS],['4',tQuS,OK]],52,{maxW:200}); ligneTA(c,T,400,160,[['0',tZeS,'#74c0fc'],['+',tPlS2],['2',tDeS,'#74c0fc'],['=',tDeS2],['2',tDeS2,OK]],52,{maxW:200});
      if(T>=tDeS3){ const [x,y]=R.xy(4,2); coupleRSA(c,4,2,x+70,y-40,{taille:34,coul:'#2b8a3e',z:zoom(T,tDeS3,.35)}); }
      if(T>=LB2){ const [a,b]=R.xy(5,1); fauxRa104P(c,a,b,22,rampeRa104P(T,LB2,.3)); marqueFA(c,a,b,false,{s:24,u:rampeRa104P(T,tEc,.4)}); }
      if(T>=LC2){ const [a,b]=R.xy(1,2); fauxRa104P(c,a,b,22,rampeRa104P(T,LC2,.3)); marqueFA(c,a,b,false,{s:24,u:rampeRa104P(T,tOu22,.4)}); }
      piegeTA(c,T,'B',-54,628,['2 à droite, 1 en haut'],LB2,tEc,tFl2,{taille:44,r:24}); piegeTA(c,T,'C',-54,694,['le départ oublié'],LC2,tOu22,tDp2,{taille:44,r:24}); }
    else if(T>=q2){ /* de (3 ; 0), le code ↑ ↑ → */
      nuitRa104P(c,T); const R=planRa104P(c,GQ); const [x,y]=R.xy(3,0); damRa104P(c,x,y,rQ); if(T>=tZeQ) coupleRSA(c,3,0,x,y+86,{taille:30,coul:'#364fc7',z:zoom(T,tZeQ,.35)});
      if(T>=tFlQ) carteRa104P(c,70,62,64,'h',{z:zoom(T,tFlQ,.35)}); if(T>=tFlQ+.3) carteRa104P(c,160,62,64,'h',{z:zoom(T,tFlQ+.3,.35)}); if(T>=tDrQ) carteRa104P(c,250,62,64,'d',{z:zoom(T,tDrQ,.35),coul:'#e8590c'});
      if(T>=tOu2) et(c,T,tOu2,`l’arrivée${NBSP}: ?`,230,146,52,ORANGE); }
    else if(T>=r1){ /* 2 + 3 = 5 ; 1 + 2 = 3 : (5 ; 3) */
      nuitRa104P(c,T); const R=planRa104P(c,GQ); const ur=3*rampeRa104P(T,tDr-.2,1.2), uh=2*rampeRa104P(T,tHt-.2,1); pasRa104P(c,R,2,1,'d',3,ur); pasRa104P(c,R,5,1,'h',2,uh,{coul:'#1c7ed6'});
      const p=T<tHt?lerp(R.xy(2,1),R.xy(5,1),ur/3):lerp(R.xy(5,1),R.xy(5,3),uh/2); damRa104P(c,p[0],p[1],rQ,{lueur:rampeRa104P(T,tT13,.4)});
      ligneTA(c,T,230,62,[['2',tD1,'#ffa94d'],['+',tP1],['3',tT1,'#ffa94d'],['=',tC1],['5',tC1,OK]],60,{maxW:440}); ligneTA(c,T,230,150,[['1',tU1,'#74c0fc'],['+',tP12],['2',tD12,'#74c0fc'],['=',tT12],['3',tT12,OK]],60,{maxW:440});
      if(T>=tT13){ const [x,y]=R.xy(5,3); coupleRSA(c,5,3,x+66,y-30,{taille:34,coul:'#2b8a3e',z:zoom(T,tT13,.35)}); }
      if(T>=LA1){ const [a,b]=R.xy(4,4); fauxRa104P(c,a,b,22,rampeRa104P(T,LA1,.3)); marqueFA(c,a,b,false,{s:24,u:rampeRa104P(T,tInv,.4)}); }
      if(T>=LB1){ const [a,b]=R.xy(3,2); fauxRa104P(c,a,b,22,rampeRa104P(T,LB1,.3)); marqueFA(c,a,b,false,{s:24,u:rampeRa104P(T,tOub,.4)}); }
      piegeTA(c,T,'A',-54,628,['2 à droite, 3 en haut : inversé'],LA1,tInv,tDep,{taille:44,r:24}); piegeTA(c,T,'B',-54,694,['le départ oublié'],LB1,tOub,tDpt,{taille:44,r:24}); }
    else if(T>=q1){ /* de (2 ; 1) : 3 à droite, puis 2 en haut */
      nuitRa104P(c,T); const R=planRa104P(c,GQ); const [x,y]=R.xy(2,1); damRa104P(c,x,y,rQ); if(T>=tUnQ) coupleRSA(c,2,1,x,y+60,{taille:30,coul:'#364fc7',z:zoom(T,tUnQ,.35)});
      if(T>=tTrQ) carteRa104P(c,80,62,70,'d',{z:zoom(T,tTrQ,.35),coul:'#e8590c',nb:3}); if(T>=tDeQ) carteRa104P(c,250,62,70,'h',{z:zoom(T,tDeQ,.35),nb:2});
      if(T>=tOuQ) et(c,T,tOuQ,`l’arrivée${NBSP}: ?`,230,146,52,ORANGE); }
    else if(T>=l3){ /* le retour : gauche, le premier diminue ; bas, le deuxième diminue */
      nuitRa104P(c,T); lievreRa104P(c,1000,690,.9,T);
      if(T>=tGa3){ carteRa104P(c,120,280,120,'g',{z:zoom(T,tGa3,.35),coul:'#e8590c'}); if(T>=tDi3){ et(c,T,tDi3,'le premier nombre diminue',620,280,56,ORANGE); } }
      if(T>=tBa3){ carteRa104P(c,120,480,120,'b',{z:zoom(T,tBa3,.35)}); if(T>=tDi32){ et(c,T,tDi32,'le deuxième nombre diminue',620,480,56,BLEU); } }
      et(c,T,tRe3,`et pour le retour${NBSP}?`,470,62,58,VERT); }
    else if(T>=l2){ /* de (5 ; 1), 2 vers le haut : (5 ; 3) */
      nuitRa104P(c,T); lievreRa104P(c,1000,690,.9,T); const R=planRa104P(c,GL); pasRa104P(c,R,1,1,'d',4,4); const uh=2*rampeRa104P(T,tHa2-.2,1); pasRa104P(c,R,5,1,'h',2,uh,{coul:'#1c7ed6',taille:34});
      const p=lerp(R.xy(5,1),R.xy(5,3),uh/2); damRa104P(c,p[0],p[1],rL);
      if(T>=tTr2){ const [x,y]=R.xy(5,3); coupleRSA(c,5,3,x+20,y-60,{taille:40,coul:'#2b8a3e',z:zoom(T,tTr2,.35)}); }
      if(T<tDx2) et(c,T,tDe2,'2 vers le haut',460,62,56,BLEU); else if(T<tDe22) et(c,T,tDx2,'le deuxième nombre augmente',460,62,54,BLEU); else et(c,T,tDe22,`le deuxième${NBSP}: + 2`,460,62,56,BLEU); }
    else if(T>=l1){ /* de (1 ; 1), 4 carreaux vers la droite : (5 ; 1) */
      nuitRa104P(c,T); lievreRa104P(c,1000,690,.9,T); const R=planRa104P(c,GL,{z:zoom(T,l1,.4)}); const ur=4*rampeRa104P(T,tRl,1.6); pasRa104P(c,R,1,1,'d',4,ur,{taille:34});
      const p=lerp(R.xy(1,1),R.xy(5,1),ur/4); damRa104P(c,p[0],p[1],rL);
      if(T>=tUn1){ const [x,y]=R.xy(1,1); coupleRSA(c,1,1,x,y+64,{taille:36,coul:'#364fc7',z:zoom(T,tUn1,.35)}); }
      if(T>=tUn13){ const [x,y]=R.xy(5,1); coupleRSA(c,5,1,x,y-70,{taille:40,coul:'#2b8a3e',z:zoom(T,tUn13,.35)}); }
      if(T<tPr1) et(c,T,tRl,'4 carreaux vers la droite',460,62,56,ORANGE); else if(T<tAu1) et(c,T,tPr1,'le premier nombre',460,62,56,ORANGE); else et(c,T,tAu1,`le premier${NBSP}: + 4`,460,62,56,ORANGE); }
    else { /* l'accroche : la nuit, la dameuse et ses phares, le lièvre blanc */
      nuitRa104P(c,T,true); grandeDamRa104P(c,380,640,.9,T); lievreRa104P(c,880+((T-tLi)>0?(T-tLi)*60:0),600,1.1,T);
      et(c,T,finTitre+.08,'la nuit',150,62,58,BLEU);
      if(T>=tRo&&T<tDa) et(c,T,tRo,'Romane',720,62,58,BLEU); else if(T>=tDa&&T<tPi) et(c,T,tDa,'sa dameuse',720,62,58,ORANGE); else if(T>=tPi&&T<tLi) et(c,T,tPi,'elle lisse la neige des pistes',740,62,52,VERT); else if(T>=tLi) et(c,T,tLi,'le lièvre blanc',720,62,56,VERT); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`De (2${NBSP};${NBSP}1)${NBSP}:`,mq1('part'),tUnQ),ph('3 vers la droite,',tTrQ,mq1('vers'),mq1('la'),mq1('droite')),ph(`puis 2 vers le haut${NBSP}?`,mq1('puis'),tDeQ,mq1('vers',2),mq1('le'),mq1('haut'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['(4 ; 4)','quatre',2],['(3 ; 2)','deux',3],['(5 ; 3)','trois',3]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`(5${NBSP};${NBSP}3)`,tT13)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`De (3${NBSP};${NBSP}0), le code`,mq2('part'),tZeQ,mq2('ce'),mq2('code')),ph(`↑ ↑ →${NBSP}: où arrive-t-elle${NBSP}?`,tFlQ,tFlQ,tDrQ,tOu2,mq2('arrive-t-elle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['(4 ; 2)','deux',2],['(5 ; 1)','un'],['(1 ; 2)','deux',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`(4${NBSP};${NBSP}2)`,tDeS3)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+6.6,'Décrire<br>un déplacement');
  return { clips,FIN,titre:"Les pistes de la conductrice de dameuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
