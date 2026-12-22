/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 105 : « La mission du secouriste en montagne » (micro reperage_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-reperage-defi-paysage.json.
   Hugo, secouriste en montagne (combinaison rouge), et sa chienne Flèche, un berger allemand ; un hélicoptère au loin. Sur la carte : le refuge (1 ; 2), le grand sapin (4 ; 2), même hauteur ; de 1 à 4 : 3 carreaux ; un gant 1 carreau au-dessus du sapin : (4 ; 3).
   Q1 : Hugo (1 ; 1), la skieuse (4 ; 3), le plus court chemin en suivant les lignes ; A 3 (oublie de monter), B 5 = 3 + 2, C 2 (oublie d'avancer) → B.
   Q2 : le rocher (5 ; 4), le sac 2 à gauche puis 1 en dessous ; A (7 ; 3) à droite, B (3 ; 5) monte, C (3 ; 3) → C. Une flèche par carreau, comptée.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ra105P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa105P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa105P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteRa105P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSRa105P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXRa105P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVRa105P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineRa105P(i) */
const mineRa105P=i=>({haut:HAUTSRa105P[(i*3)%7],peau:PEAUXRa105P[(i*2)%5],cheveux:CHEVRa105P[(i*4+1)%5]});
const rampeRa105P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa105P=u=>u*u*(3-2*u);
const NBRa105P='\u00a0', cpRa105P=(i,j)=>`(${i}${NBRa105P};${NBRa105P}${j})`;
const DIRRa105P={d:[1,0],g:[-1,0],h:[0,1],b:[0,-1]};

/* LA CARTE DE MONTAGNE : feuille blanche bleutée, quadrillage, graduations depuis 0 ; renvoie R.xy(i, j) */
function planRa105P(c,G,o={}){ const t=Math.round(G.s*.42), z=Math.min(1.08,o.z??1); if(z>0){ const cx=G.x+G.cols*G.s/2, cy=G.y+G.rows*G.s/2; c.save(); c.translate(cx,cy); c.scale(z,z); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(G.x-G.s*.3-t*1.7+8,G.y-G.s*.3+8,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.fillStyle='#f8f9fa'; c.fillRect(G.x-G.s*.3-t*1.7,G.y-G.s*.3,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.restore(); }
  return quadrillageRSA(c,G,{fond:'#f8f9fa',trait:'#a5d8ff',lw:3,texteDepart:'',depart:0,...o}); }
/* LES PAS : n flèches d'UN carreau, depuis le nœud (i, j), vers dir ; u = flèches tracées (réel) ; numéros 1, 2, 3 à côté */
function pasRa105P(c,R,i,j,dir,n,u,{coul='#e8590c',taille=30,lw=8,d0=0,haut=false}={}){ const [di,dj]=DIRRa105P[dir];
  for(let k=0;k<n;k++){ const v=Math.max(0,Math.min(1,u-k)); if(v<=0) break; const [a,b]=R.xy(i+di*k,j+dj*k), [m,n2]=R.xy(i+di*(k+1),j+dj*(k+1)), e=.2;
    flecheRD(c,a+(m-a)*e,b+(n2-b)*e,a+(m-a)*(1-e),b+(n2-b)*(1-e),{u:v,coul,lw});
    if(v>=.7){ const cx=(a+m)/2+(dj?30:0), cy=(b+n2)/2+(di?(haut?-34:34):0); c.fillStyle='#fff'; c.beginPath(); c.arc(cx,cy,taille*.62,0,7); c.fill(); texteRSA(c,String(k+1+d0),cx,cy+2,taille,coul); } } }
function fauxRa105P(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=5; c.setLineDash([9,6]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
function carteRa105P(c,x,y,s,dir,{z=1,coul='#1c7ed6',nb=null}={}){ if(z<=0) return; carteFlecheRD(c,x,y,s,dir,{z,coul}); if(nb!=null) ecrire(c,String(nb),x+s*.85,y+2,s*.62*Math.min(1,z),'#fff'); }
/* LES REPÈRES de la carte, posés sur un nœud : 'refuge', 'sapin', 'gant', 'hugo', 'skieuse', 'rocher', 'sac' ; (x, y) le nœud ; r ; z ; lueur */
function repereRa105P(c,type,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; if(lueur>0) haloRSA(c,x,y,r*1.5,lueur); c.save(); c.translate(x,y); const k=Math.min(1.12,z)*r/30; c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.arc(0,0,30,0,7); c.fill(); c.stroke();
  if(type==='refuge'){ c.fillStyle='#a0522d'; c.fillRect(-16,-4,32,20); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-22,-2); c.lineTo(0,-22); c.lineTo(22,-2); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-20,-6); c.lineTo(0,-24); c.lineTo(20,-6); c.lineTo(14,-6); c.lineTo(0,-18); c.lineTo(-14,-6); c.closePath(); c.fill(); c.fillStyle='#ffd43b'; c.fillRect(-4,4,8,12); }
  else if(type==='sapin'){ c.fillStyle='#6f4a2a'; c.fillRect(-3,12,6,10); c.fillStyle='#2b8a3e'; for(const [w,y] of [[22,16],[17,4],[12,-8]]){ c.beginPath(); c.moveTo(-w,y); c.lineTo(0,y-18); c.lineTo(w,y); c.closePath(); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.moveTo(-6,-20); c.lineTo(0,-26); c.lineTo(6,-20); c.closePath(); c.fill(); }
  else if(type==='gant'){ c.fillStyle='#7048e8'; c.strokeStyle='#4c2a9e'; c.lineWidth=2; c.beginPath(); c.roundRect(-12,-14,22,26,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-14,-2,6,10,-.5,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-12,10,22,7); }
  else if(type==='hugo'){ c.fillStyle='#e03131'; c.beginPath(); c.arc(0,14,16,Math.PI,0); c.fill(); c.fillStyle='#c68642'; c.beginPath(); c.arc(0,-6,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(0,-9,11,Math.PI,0); c.fill(); c.fillStyle='#fff'; c.fillRect(-2,2,4,12); c.fillRect(-6,6,12,4); }
  else if(type==='skieuse'){ c.fillStyle='#e64980'; c.beginPath(); c.arc(0,14,16,Math.PI,0); c.fill(); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(0,-6,11,0,7); c.fill(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-9,12,Math.PI,0); c.fill(); c.fillStyle='#339af0'; c.fillRect(-12,-12,24,5); c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-20,22); c.lineTo(20,16); c.stroke(); }
  else if(type==='rocher'){ c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(-20,14); c.lineTo(-16,-4); c.lineTo(-4,-16); c.lineTo(12,-12); c.lineTo(20,4); c.lineTo(18,14); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-6,-15); c.lineTo(10,-12); c.lineTo(4,-6); c.closePath(); c.fill(); }
  else if(type==='sac'){ c.fillStyle='#f76707'; c.strokeStyle='#a33a00'; c.lineWidth=2; c.beginPath(); c.roundRect(-14,-14,28,32,8); c.fill(); c.stroke(); c.fillStyle='#d9480f'; c.beginPath(); c.roundRect(-10,2,20,12,4); c.fill(); c.strokeStyle='#a33a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-14,7,Math.PI,0); c.stroke(); }
  c.restore(); }
/* LA CHIENNE FLÈCHE, berger allemand (de profil vers la droite) : (x, yBas), s ; harnais rouge à croix blanche ; T : la queue */
function flecheRa105P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const B='#a0612a', N='#2b2118';
  c.strokeStyle=B; c.lineWidth=14; c.beginPath(); c.moveTo(-70,-90); c.quadraticCurveTo(-110,-80+Math.sin(T*6)*10,-120,-50); c.stroke();
  c.lineWidth=16; for(const a of [-50,-30,40,58]){ c.beginPath(); c.moveTo(a,-70); c.lineTo(a+(a>0?4:-2),0); c.stroke(); }
  c.fillStyle=B; c.beginPath(); c.ellipse(0,-90,78,34,0,0,7); c.fill(); c.fillStyle=N; c.beginPath(); c.ellipse(-6,-104,60,20,0,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-10,-124,44,52,8); c.fill(); c.fillStyle='#fff'; c.fillRect(8,-114,8,30); c.fillRect(-2,-103,28,8);
  c.fillStyle=B; c.beginPath(); c.moveTo(50,-110); c.quadraticCurveTo(70,-150,96,-160); c.lineTo(118,-130); c.quadraticCurveTo(90,-110,80,-80); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(104,-150,30,22,.2,0,7); c.fill(); c.fillStyle=N; c.beginPath(); c.ellipse(126,-140,20,12,.2,0,7); c.fill(); c.beginPath(); c.arc(144,-138,6,0,7); c.fill();
  for(const a of [-.1,.35]){ c.save(); c.translate(94,-168); c.rotate(a); c.fillStyle=N; c.beginPath(); c.moveTo(-10,0); c.lineTo(0,-34); c.lineTo(10,0); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(104,-156,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(105,-156,3,0,7); c.fill(); c.restore(); }
/* HUGO, secouriste : combinaison rouge, bonnet noir */
function hugoRa105P(c,x,yBas,s){ persoRa105P(c,x,yBas,s,{haut:'#e03131',bas:'#c92a2a',peau:'#c68642',cheveux:'#212529',coupe:'court',bonnet:'#212529',bottes:'#212529',brasG:[[-96,-300],[-92,-236]],brasD:[[96,-300],[130,-250]]});
  c.fillStyle='#fff'; c.fillRect(x-8*s,yBas-330*s,16*s,44*s); c.fillRect(x-22*s,yBas-316*s,44*s,16*s); }
/* L'HÉLICOPTÈRE au loin */
function helicoRa105P(c,x,y,s,T){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(0,0,40,22,0,0,7); c.fill(); c.fillRect(30,-6,60,10); c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(-16,-4,14,12,0,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-22); c.lineTo(0,-30); const w=60*Math.abs(Math.cos(T*20)); c.moveTo(-w,-30); c.lineTo(w,-30); c.moveTo(-26,26); c.lineTo(26,26); c.stroke(); c.restore(); }
/* LA MONTAGNE DE JOUR : ciel, sommets enneigés, pente blanche */
function montRa105P(c,pente=true){ c.fillStyle=pente?'#74c0fc':'#1e3a5f'; c.fillRect(-140,-60,1340,860); c.fillStyle=pente?'#4c6ef5':'#2c4f80'; c.beginPath(); c.moveTo(-140,440); c.lineTo(140,160); c.lineTo(420,400); c.lineTo(720,120); c.lineTo(1000,380); c.lineTo(1200,240); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill();
  c.fillStyle=pente?'#f8f9fa':'#c5d3e3'; for(const [a,b] of [[140,160],[720,120]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a-80,b+70); c.lineTo(a+80,b+66); c.closePath(); c.fill(); }
  if(pente){ c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-140,520); c.quadraticCurveTo(500,440,1200,500); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill(); }
  else { c.fillStyle='#172c46'; c.fillRect(-140,600,1340,200); } }

FILMS['reperage-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.245, '01-reperes':10.065, '02-chemin':6.95, '03-indice':9.665, '04-question':18.98, '04b-reponse':12.515, '05-question':20.765, '05b-reponse':15.52, '06-appris':12.08, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['reperage-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Hugo')-.3, tSe=m0('secouriste'), tCh=m0('chienne'), tGe=m0('gens'), tMi=m0('minute'), tCa=m0('carte');
  const tDe1=m1('deux'), tSa1=m1('sapin'), tDe12=m1('deux',2), tMe1=m1('Même'), tHt1=m1('hauteur');
  const tCo2=m2('combien'), tDe2=m2('De',2), tUn2=m2('un'), tAa2=m2('à'), tQu2=m2('quatre'), tTr2=m2('trois'), tTo2=m2('tout');
  const tRa3=m3('radio'), tGa3=m3('gant'), tCr3=m3('carreau'), tQu3=m3('Quatre'), tTr3=m3('trois'), tJe3=m3('Je'), tCp3=m3('compte');
  const tHuQ=mq1('Hugo'), tUnQ=mq1('un',2), tSkQ=mq1('skieuse'), tTrQ=mq1('trois'), tCoQ=mq1('combien');
  const tTr=mr1('Trois'), tDr=mr1('droite'), tPu=mr1('puis'), tDe=mr1('deux'), tHt=mr1('haut'), tCi=mr1('cinq'), LA1=lettreT('04b-reponse','A'), tOu1=mr1('oublie'), tMo1=mr1('monter'), LC1=lettreT('04b-reponse','C'), tOu12=mr1('oublie',2), tAv1=mr1("d'avancer"), tFl=mr1('Flèche');
  const tQuQ2=mq2('quatre'), tGaQ2=mq2('gauche'), tDsQ2=mq2('dessous'), tOuQ2=mq2('Où');
  const tGa=mr2('gauche'), tCi2=mr2('cinq'), tMo=mr2('moins'), tDe2r=mr2('deux'), tTrA=mr2('trois'), tDs=mr2('dessous'), tQu=mr2('quatre'), tMo2=mr2('moins',2), tUn=mr2('un'), tTrB=mr2('trois',2), tTrC=mr2('trois',4), LA2=lettreT('05b-reponse','A'), tPa=mr2('part'), tDr2=mr2('droite'), LB2=lettreT('05b-reponse','B'), tMt=mr2('monte'), tDsc=mr2('descendre');
  const tA1=mA('pars'), tA2=mA('suis'), tA3=mA('vérifie'), tSv=mA('sauvée');
  const GL={x:170,y:140,s:84,cols:6,rows:5}, GQ={x:40,y:210,s:76,cols:6,rows:4}, GQ2={x:40,y:196,s:64,cols:7,rows:5}, rL=34, rQ=30, rQ2=27;
  const lerp=(p,q,v)=>[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      c.fillStyle='#1e3a5f'; c.fillRect(-140,-60,1340,860); apprisRa105P(c,T,1,-30,180,['je pars d’un repère'],tA1,{taille:58,coul:'#ffd43b'});
      apprisRa105P(c,T,2,-30,360,['je suis chaque indice,','dans l’ordre'],tA2,{taille:58,coul:'#ffd43b'});
      apprisRa105P(c,T,3,-30,560,['je vérifie sur la carte'],tA3,{taille:58,coul:'#ffd43b'});
      if(T>=tSv){ flecheRa105P(c,880,720,.8,T); hugoRa105P(c,1060,720,.55); } }
    else if(T>=r2){ /* 5 − 2 = 3 ; 4 − 1 = 3 : le sac en (3 ; 3) */
      montRa105P(c,false); const R=planRa105P(c,GQ2); const [rx,ry]=R.xy(5,4); repereRa105P(c,'rocher',rx,ry,rQ2);
      const ug=2*rampeRa105P(T,tGa-.2,1), ub=rampeRa105P(T,tDs-.2,.6); pasRa105P(c,R,5,4,'g',2,ug,{taille:26,lw:7,haut:true}); pasRa105P(c,R,3,4,'b',1,ub,{coul:'#1c7ed6',taille:26,lw:7});
      carteRa105P(c,70,62,60,'g',{coul:'#e8590c',nb:2}); carteRa105P(c,200,62,60,'b',{nb:1});
      ligneTA(c,T,400,62,[['5',tCi2,'#ffa94d'],['−',tMo],['2',tDe2r,'#ffa94d'],['=',tTrA],['3',tTrA,OK]],50,{maxW:200}); ligneTA(c,T,400,150,[['4',tQu,'#74c0fc'],['−',tMo2],['1',tUn,'#74c0fc'],['=',tTrB],['3',tTrB,OK]],50,{maxW:200});
      if(T>=tTrB){ const [x,y]=R.xy(3,3); repereRa105P(c,'sac',x,y,rQ2,{z:zoom(T,tTrB,.35),lueur:rampeRa105P(T,tTrC,.4)}); } if(T>=tTrC){ const [x,y]=R.xy(3,3); coupleRSA(c,3,3,x-56,y+40,{taille:32,coul:'#2b8a3e',z:zoom(T,tTrC,.35)}); }
      if(T>=LA2){ const [a,b]=R.xy(7,3); fauxRa105P(c,a,b,20,rampeRa105P(T,LA2,.3)); marqueFA(c,a,b,false,{s:22,u:rampeRa105P(T,tPa,.4)}); }
      if(T>=LB2){ const [a,b]=R.xy(3,5); fauxRa105P(c,a,b,20,rampeRa105P(T,LB2,.3)); marqueFA(c,a,b,false,{s:22,u:rampeRa105P(T,tMt,.4)}); }
      piegeTA(c,T,'A',-54,628,['il part à droite'],LA2,tPa,tDr2,{taille:44,r:24}); piegeTA(c,T,'B',-54,694,['il monte au lieu de descendre'],LB2,tMt,tDsc,{taille:44,r:24,maxW:570}); }
    else if(T>=q2){ /* le rocher en (5 ; 4) ; le sac : 2 à gauche, puis 1 en dessous */
      montRa105P(c,false); const R=planRa105P(c,GQ2); const [x,y]=R.xy(5,4); repereRa105P(c,'rocher',x,y,rQ2,{z:zoom(T,q2+.4,.35)}); if(T>=tQuQ2) coupleRSA(c,5,4,x+12,y-50,{taille:30,coul:'#364fc7',z:zoom(T,tQuQ2,.35)});
      if(T>=tGaQ2) carteRa105P(c,70,62,60,'g',{z:zoom(T,tGaQ2,.35),coul:'#e8590c',nb:2}); if(T>=tDsQ2) carteRa105P(c,200,62,60,'b',{z:zoom(T,tDsQ2,.35),nb:1});
      if(T>=tOuQ2) et(c,T,tOuQ2,`le sac${NBSP}: ?`,400,62,52,ORANGE); }
    else if(T>=r1){ /* 3 vers la droite + 2 vers le haut = 5 carreaux */
      montRa105P(c,false); const R=planRa105P(c,GQ); const [hx,hy]=R.xy(1,1), [sx,sy]=R.xy(4,3); repereRa105P(c,'hugo',hx,hy,rQ); repereRa105P(c,'skieuse',sx,sy,rQ,{lueur:rampeRa105P(T,tCi,.4)});
      const ur=3*rampeRa105P(T,tTr-.2,1.2), uh=2*rampeRa105P(T,tDe-.2,1); pasRa105P(c,R,1,1,'d',3,ur); pasRa105P(c,R,4,1,'h',2,uh,{coul:'#1c7ed6',d0:3});
      ligneTA(c,T,250,62,[['3',tTr,'#ffa94d'],['+',tPu],['2',tDe,'#74c0fc'],['=',tCi],['5 carreaux',tCi,OK]],58,{maxW:460});
      if(T>=LA1){ const [a,b]=R.xy(4,1); fauxRa105P(c,a,b,22,rampeRa105P(T,LA1,.3)); marqueFA(c,a,b,false,{s:24,u:rampeRa105P(T,tOu1,.4)}); }
      if(T>=LC1){ const [a,b]=R.xy(1,3); fauxRa105P(c,a,b,22,rampeRa105P(T,LC1,.3)); marqueFA(c,a,b,false,{s:24,u:rampeRa105P(T,tOu12,.4)}); }
      piegeTA(c,T,'A',-54,628,['3 : il oublie de monter'],LA1,tOu1,tMo1,{taille:44,r:24}); piegeTA(c,T,'C',-54,694,['2 : il oublie d’avancer'],LC1,tOu12,tAv1,{taille:44,r:24});
      if(T>=tFl) flecheRa105P(c,600+(T-tFl)*160,580,.6,T); }
    else if(T>=q1){ /* Hugo en (1 ; 1), la skieuse en (4 ; 3) ; combien de carreaux, au minimum ? */
      montRa105P(c,false); const R=planRa105P(c,GQ); const [hx,hy]=R.xy(1,1), [sx,sy]=R.xy(4,3);
      if(T>=tHuQ){ repereRa105P(c,'hugo',hx,hy,rQ,{z:zoom(T,tHuQ,.35)}); } if(T>=tUnQ) coupleRSA(c,1,1,hx+74,hy-34,{taille:30,coul:'#364fc7',z:zoom(T,tUnQ,.35)});
      if(T>=tSkQ){ repereRa105P(c,'skieuse',sx,sy,rQ,{z:zoom(T,tSkQ,.35)}); } if(T>=tTrQ) coupleRSA(c,4,3,sx+12,sy-52,{taille:30,coul:'#364fc7',z:zoom(T,tTrQ,.35)});
      if(T>=tCoQ) et(c,T,tCoQ,'en suivant les lignes : ?',250,62,46,ORANGE); }
    else if(T>=l3){ /* la radio : un gant, un carreau au-dessus du sapin : (4 ; 3) */
      montRa105P(c,false); const R=planRa105P(c,GL); const [fx,fy]=R.xy(1,2), [sx,sy]=R.xy(4,2); repereRa105P(c,'refuge',fx,fy,rL); repereRa105P(c,'sapin',sx,sy,rL,{lueur:T>=tCr3?1:0});
      const uh=rampeRa105P(T,tCr3,.6); pasRa105P(c,R,4,2,'h',1,uh,{coul:'#1c7ed6',taille:34});
      if(T>=tQu3){ const [x,y]=R.xy(4,3); repereRa105P(c,'gant',x,y,rL,{z:zoom(T,tQu3,.35)}); } if(T>=tTr3){ const [x,y]=R.xy(4,3); coupleRSA(c,4,3,x+20,y-64,{taille:40,coul:'#2b8a3e',z:zoom(T,tTr3,.35)}); }
      if(T<tGa3) et(c,T,tRa3,'la radio grésille…',460,62,56,VERT); else if(T<tJe3) et(c,T,tGa3,'un gant : 1 carreau au-dessus du sapin',460,62,44,BLEU); else et(c,T,tJe3,'je pars du repère, puis je compte',460,62,48,VERT); }
    else if(T>=l2){ /* du refuge au sapin : de 1 à 4, 3 carreaux */
      montRa105P(c,false); const R=planRa105P(c,GL); const [fx,fy]=R.xy(1,2), [sx,sy]=R.xy(4,2); repereRa105P(c,'refuge',fx,fy,rL); repereRa105P(c,'sapin',sx,sy,rL);
      pasRa105P(c,R,1,2,'d',3,3*rampeRa105P(T,tUn2,1.2),{taille:34});
      if(T<tDe2) et(c,T,tCo2,'combien de carreaux ?',460,62,56,ORANGE);
      else ligneTA(c,T,460,62,[['de',tDe2],['1',tUn2,'#ffa94d'],['à',tAa2],['4',tQu2,'#ffa94d'],[':',tTr2],['3 carreaux',tTr2,OK]],60,{maxW:760}); }
    else if(T>=l1){ /* le refuge en (1 ; 2), le sapin en (4 ; 2) : même hauteur */
      montRa105P(c,false); const R=planRa105P(c,GL,{z:zoom(T,l1,.4)}); const [fx,fy]=R.xy(1,2), [sx,sy]=R.xy(4,2);
      if(T>=tMe1){ const [a,b]=R.xy(0,2), [m]=R.xy(6,2); c.save(); c.strokeStyle=`rgba(255,212,59,${.85*rampeRa105P(T,tMe1,.3)})`; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(m,b); c.stroke(); c.restore(); }
      if(T>=l1+.2){ repereRa105P(c,'refuge',fx,fy,rL,{z:zoom(T,l1+.2,.35)}); } if(T>=tDe1) coupleRSA(c,1,2,fx,fy+66,{taille:38,coul:'#364fc7',z:zoom(T,tDe1,.35)});
      if(T>=tSa1){ repereRa105P(c,'sapin',sx,sy,rL,{z:zoom(T,tSa1,.35)}); } if(T>=tDe12) coupleRSA(c,4,2,sx,sy+66,{taille:38,coul:'#364fc7',z:zoom(T,tDe12,.35)});
      if(T<tSa1) et(c,T,l1+.1,'le refuge',460,62,58,BLEU); else if(T<tMe1) et(c,T,tSa1,'le grand sapin',460,62,58,VERT); else if(T<tHt1) et(c,T,tMe1,'même deuxième nombre : 2',460,62,52,ORANGE); else et(c,T,tHt1,'même hauteur !',460,62,58,ORANGE); }
    else { /* l'accroche : la pente, Hugo, Flèche, l'hélicoptère */
      montRa105P(c,true); helicoRa105P(c,900-T*6,200,.9,T); hugoRa105P(c,130,690,.95); flecheRa105P(c,330,690,1.1,T);
      et(c,T,finTitre+.3,'Hugo, secouriste',720,62,58,BLEU);
      if(T>=tCh&&T<tGe) et(c,T,tCh,'sa chienne Flèche',790,380,56,ORANGE); else if(T>=tGe&&T<tMi) et(c,T,tGe,'les gens perdus dans la neige',780,380,50,VERT); else if(T>=tMi&&T<tCa) et(c,T,tMi,'chaque minute compte',790,380,54,ROSE); else if(T>=tCa) et(c,T,tCa,'lire la carte, vite et bien',790,380,52,VERT); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Hugo (1${NBSP};${NBSP}1),`,tHuQ,tUnQ),ph(`la skieuse (4${NBSP};${NBSP}3).`,mq1('Une'),tSkQ,tTrQ),ph(`Combien de carreaux, au minimum${NBSP}?`,tCoQ,mq1('de'),mq1('carreaux'),mq1('au'),mq1('minimum'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['3 carreaux','trois',2],['5 carreaux','cinq'],['2 carreaux','deux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`5 carreaux`,tCi,mr1('carreaux',2))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Un rocher${NBSP}: (5${NBSP};${NBSP}4).`,mq2('Un'),mq2('rocher'),tQuQ2),ph(`Le sac${NBSP}: 2 à gauche,`,mq2('Le'),mq2('sac'),mq2('deux'),mq2('à'),tGaQ2),ph(`1 en dessous${NBSP}?`,mq2('un',2),mq2('en',2),tDsQ2)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['(7 ; 3)','trois'],['(3 ; 5)','cinq',2],['(3 ; 3)','trois',4]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`(3${NBSP};${NBSP}3)`,tTrC)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+6.5,'Résoudre un défi<br>de repérage');
  return { clips,FIN,titre:"La mission du secouriste en montagne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
