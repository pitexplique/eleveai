/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 108 : « Le robot du pompier » (micro algo_deplacement), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-code-deplacement-paysage.json.
   Mehdi, pompier (tenue bleu marine à bandes jaunes, casque argent, télécommande), et son dalmatien ; le robot à chenilles et sa lance à eau.
   Une flèche = une case ; on ne compte pas la case de départ ; on teste avec le doigt (un mur → on corrige : ↑ → → → au lieu de → → → ↑).
   Q1 : le feu est 2 cases à droite et 3 cases plus haut → → → ↑ ↑ ↑ → B. Q2 : avancer de 5, reculer de 2 → 5 − 2 = 3 cases du départ → A.
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa108P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa108P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const lerpRa108P=(a,b,f)=>a+(b-a)*f, douxRa108P=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const DIRRa108P={d:0,g:Math.PI,h:-Math.PI/2,b:Math.PI/2};
/* Le QUADRILLAGE du sol (cases carrées) : coin haut gauche (x, y), côté s ; renvoie xy(i, j) = le centre de la case i (vers la droite), j (vers le haut, 0 = en bas) */
function grilleRa108P(c,x,y,s,cols,rows,{lueur=[]}={}){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+7,y+7,cols*s,rows*s); c.fillStyle='#f1f3f5'; c.fillRect(x,y,cols*s,rows*s);
  const xy=(i,j)=>[x+(i+.5)*s,y+(rows-j-.5)*s];
  for(const [i,j,u,co] of lueur) if(u>0){ const [a,b]=xy(i,j); c.fillStyle=co||`rgba(255,212,59,${.8*Math.min(1,u)})`; c.fillRect(a-s/2+3,b-s/2+3,s-6,s-6); }
  c.strokeStyle='#868e96'; c.lineWidth=3; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); } for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); }
  return xy; }
/* Le ROBOT DE POMPIER vu de dessus : (x, y) le centre, r ; deux chenilles, le corps rouge, la lance qui pointe dans la direction ang */
function robotPRa108P(c,x,y,r,ang,{z=1}={}){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.translate(x,y); c.rotate(ang);
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(-r*.8+4,-r*.85+5,r*1.6,r*1.7);
  c.fillStyle='#343a40'; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(-r*.82,sg*r*.85-r*.22,r*1.64,r*.44,r*.18); c.fill(); } c.strokeStyle='#868e96'; c.lineWidth=2; for(let k=-3;k<=3;k++) for(const sg of [-1,1]){ c.beginPath(); c.moveTo(k*r*.22,sg*r*.85-r*.2); c.lineTo(k*r*.22,sg*r*.85+r*.2); c.stroke(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.roundRect(-r*.66,-r*.6,r*1.32,r*1.2,r*.2); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(0,-r*.13,r*1.05,r*.26,r*.08); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(0,0,r*.32,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-r*.4,-r*.38,r*.1,0,7); c.arc(-r*.4,r*.38,r*.1,0,7); c.fill(); c.restore(); }
/* Le ROBOT DE POMPIER, de profil (vers la droite) : (x, yBas), s ; jet = l'eau qui sort de la lance (0 → 1) */
function robotProfilRa108P(c,x,yBas,s,{jet=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-150,-70,300,70,35); c.fill(); c.fillStyle='#868e96'; for(const wx of [-112,-56,0,56,112]){ c.beginPath(); c.arc(wx,-35,22,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=5; c.beginPath(); c.roundRect(-120,-190,240,124,18); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(-120,-150,240,16);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(30,-200,36,Math.PI,0); c.fill(); c.stroke(); c.save(); c.translate(30,-212); c.rotate(-.25); c.beginPath(); c.roundRect(0,-12,150,24,8); c.fill(); c.stroke(); c.restore();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-90,-170,10,0,7); c.fill();
  if(jet>0){ c.strokeStyle='rgba(116,192,252,.85)'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); const L=380*Math.min(1,jet); c.moveTo(178,-250); c.quadraticCurveTo(178+L*.5,-250-L*.35,178+L,-200+L*.1); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; c.stroke(); }
  c.restore(); }
/* Un FEU : (x, y) le bas des flammes, h la hauteur ; éteint de 0 à 1 (la vapeur remplace les flammes) */
function feuRa108P(c,x,y,h,T,{eteint=0}={}){ const k=h/100, f=1-Math.min(1,Math.max(0,eteint)); c.save(); c.translate(x,y);
  if(f>0){ for(const [co,sc,dx] of [['#e03131',1,0],['#ff922b',.72,4],['#ffd43b',.42,2]]){ c.fillStyle=co; c.beginPath(); const w=48*k*sc, hh=100*k*sc*f*(1+.08*Math.sin(T*11+sc*5));
    c.moveTo(-w+dx,0); c.quadraticCurveTo(-w-8*k,-hh*.5,-w*.35+dx,-hh*.72); c.quadraticCurveTo(-w*.2,-hh*.5,dx,-hh); c.quadraticCurveTo(w*.3,-hh*.55,w*.45+dx,-hh*.8); c.quadraticCurveTo(w+8*k,-hh*.45,w+dx,0); c.closePath(); c.fill(); } }
  if(eteint>0){ c.fillStyle=`rgba(233,236,239,${.8*Math.min(1,eteint)*Math.max(0,Math.min(1,3-eteint))})`; for(const [a,b,r] of [[-20,-50,22],[10,-75,26],[25,-40,20]]){ c.beginPath(); c.arc(a*k,b*k-Math.min(eteint,1.5)*20,r*k,0,7); c.fill(); } }
  c.restore(); }
/* Une PORTE vue de dessus, dans une case : (x, y) le centre, s le côté */
function porteRa108P(c,x,y,s){ c.fillStyle='#8c6239'; c.strokeStyle='#5c3612'; c.lineWidth=4; c.beginPath(); c.roundRect(x-s*.32,y-s*.4,s*.64,s*.8,6); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+s*.18,y,s*.06,0,7); c.fill(); }
/* Un MUR dans une case : des briques */
function murRa108P(c,x,y,s,z=1){ if(z<=0) return; const k=Math.min(1.08,z)*s/2-4; c.fillStyle='#c92a2a'; c.fillRect(x-k,y-k,2*k,2*k); c.strokeStyle='#f8f9fa'; c.lineWidth=3; for(let r=0;r<4;r++){ const yy=y-k+r*k/2; c.beginPath(); c.moveTo(x-k,yy); c.lineTo(x+k,yy); c.stroke(); for(let q=0;q<3;q++){ const xx=x-k+(q+(r%2?.5:0))*2*k/3; c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx,yy+k/2); c.stroke(); } } }
/* Le DOIGT qui suit le code : une main qui pointe vers le bas, le bout de l'index en (x, y) */
function doigtRa108P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e0ac69'; c.strokeStyle='#8d5524'; c.lineWidth=3; c.lineJoin='round';
  c.beginPath(); c.roundRect(-30,-120,64,60,20); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-12,-76,22,76,11); c.fill(); c.stroke(); c.fillStyle='#f8d7c4'; c.beginPath(); c.ellipse(-1,-10,7,9,0,0,7); c.fill();
  c.fillStyle='#e0ac69'; for(const dx of [14,26]){ c.beginPath(); c.ellipse(dx,-58,9,14,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(-34,-84,10,20,-.5,0,7); c.fill(); c.stroke(); c.restore(); }
/* MEHDI, pompier : tenue bleu marine à bandes jaunes, casque argent à visière, télécommande à antenne dans la main droite */
function mehdiRa108P(c,x,yBas,s){ persoRa108P(c,x,yBas,s,{haut:'#1b2a41',bas:'#1b2a41',peau:'#c68642',cheveux:'#1a1008',brasD:[[94,-300],[108,-250]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#ffd43b'; for(const yy of [-300,-220]) c.fillRect(-62,yy,124,14); for(const yy of [-120,-80]) { c.fillRect(-48,yy,44,10); c.fillRect(4,yy,44,10); }
  c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,50,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-54,-476); c.lineTo(54,-476); c.lineTo(62,-466); c.lineTo(-62,-466); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-18,-500,10,18,-.5,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-8,-528,16,52,6); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(90,-296,44,62,8); c.fill(); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(126,-296); c.lineTo(134,-340); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(112,-276,7,0,7); c.fill(); c.restore(); }
/* Le DALMATIEN assis, de profil (vers la droite) : blanc à taches noires, oreilles noires tombantes */
function dalmatienRa108P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const NO='#212529';
  c.strokeStyle='#f8f9fa'; c.lineWidth=12; c.beginPath(); c.moveTo(-60,-30); c.quadraticCurveTo(-110,-40,-104,-90); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(-20,-70,56,70,-.2,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(6,-110,26,110,12); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-36,-8,40,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(30,-156,40,34,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(70,-144,28,20,0,0,7); c.fill(); c.stroke();
  c.fillStyle=NO; c.beginPath(); c.ellipse(10,-150,14,30,.3,0,7); c.fill(); c.beginPath(); c.arc(96,-146,8,0,7); c.fill(); c.beginPath(); c.arc(40,-166,6,0,7); c.fill();
  for(const [a,b,r] of [[-40,-90,9],[-10,-50,8],[-50,-40,7],[0,-96,6],[20,-30,7],[-30,-120,6],[60,-128,5]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.fillRect(0,-128,44,10); c.restore(); }
/* Le HANGAR d'entraînement plein de fumée */
function hangarRa108P(c,T){ c.fillStyle='#495057'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#343a40'; c.lineWidth=6; for(let x=-120;x<1200;x+=110){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,560); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(-140,560,1340,240); c.strokeStyle='#ffd43b'; c.lineWidth=8; c.setLineDash([40,30]); c.beginPath(); c.moveTo(-140,640); c.lineTo(1200,640); c.stroke(); c.setLineDash([]);
  c.fillStyle='#5c3612'; c.fillRect(920,440,180,130); c.fillStyle='#8c6239'; c.fillRect(930,450,160,110);
  feuRa108P(c,1010,452,160,T);
  c.fillStyle='rgba(222,226,230,.55)'; for(let i=0;i<7;i++){ const x=((i*190+T*25)%1400)-120, y=80+(i%3)*70; c.beginPath(); c.arc(x,y,60,0,7); c.arc(x+55,y+12,46,0,7); c.arc(x-50,y+14,40,0,7); c.fill(); } }

FILMS['code-deplacement']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.685, '01-fleches':8.87, '02-coder':11.65, '03-tester':9.11, '04-question':18.715, '04b-reponse':11.93, '05-question':16.9, '05b-reponse':14.165, '06-appris':8.79, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['code-deplacement'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Mehdi')-.08, tPo=m0('pompier'), tFe=m0('feu'), tEn=m0('envoie'), tCa=m0('case'), tFo=m0('fonce');
  const aFl=m1('flèches'), aUn=m1('flèche'), aHa=m1('haut'), aDr=m1('droite'), aBa=m1('bas'), aGa=m1('gauche');
  const bPo=m2('porte'), bTr=m2('trois'), bUn=m2('une'), bJe=m2("J'écris"), bTr2=m2('trois',2), bUn2=m2('une',2), bCo=m2('compte'), bDe=m2('départ');
  const cTe=m3('teste'), cDo=m3('doigt'), cMu=m3('mur'), cCo=m3('corrige'), cRo=m3('robot');
  const dFe=mq1('feu'), dDx=mq1('deux'), dTr=mq1('trois'), dCo=mq1('code');
  const rDx=mr1('Deux'), rTr=mr1('trois'), rPi=mr1('pile'), rFe=mr1('feu'), rA=lettreT('04b-reponse','A'), rEc=mr1('échange'), rNo=mr1('nombres'), rC=lettreT('04b-reponse','C'), rMa=mr1('mauvais'), rCo=mr1('côté');
  const eCi=mq2('cinq'), eDx=mq2('deux'), eCb=mq2('combien');
  const gAv=mr2('avance'), gRe=mr2('revient'), gCi=mr2('cinq'), gMo=mr2('moins'), gDx=mr2('deux'), gTr=mr2('trois'), gB=lettreT('05b-reponse','B'), gSe=mr2('sept'), gC=lettreT('05b-reponse','C'), gOu=mr2('oublie'), gRc=mr2('reculé');
  const tA1=mA('Une'), tA2=mA('Je'), tA3=mA('Et');
  const rep1=mr1('Deux')-.12, rep2=mr2('Il')-.12;
  /* la leçon : le quadrillage 6 × 4 à droite (x = 540, cases de 95), le code à gauche */
  const LG=[540,215,95];
  const code=(c,T,dirs,ts,{y=330,s=96,x0=-20,lueur=-1}={})=>dirs.forEach((d,i)=>carteFlecheRD(c,x0+s/2+i*(s+16),y,s,d,{z:z3(T,ts[i]),lueur:i===lueur?1:0}));
  /* le chemin d'une suite de flèches depuis la case (i, j) ; u = nombre de flèches déjà tracées (réel) */
  const chemin=(c,xy,i0,j0,dirs,u,{coul='#e8590c'}={})=>{ let i=i0, j=j0; dirs.forEach((d,k)=>{ if(u<=k) return; const di={d:1,g:-1,h:0,b:0}[d], dj={d:0,g:0,h:1,b:-1}[d], [a,b]=xy(i,j), [p,q]=xy(i+di,j+dj); flecheRD(c,a,b,p,q,{u:Math.min(1,u-k),coul,lw:9}); i+=di; j+=dj; }); };
  /* la position du robot après u flèches (réel) */
  const pos=(xy,i0,j0,dirs,u)=>{ let i=i0, j=j0; for(let k=0;k<dirs.length;k++){ const f=Math.max(0,Math.min(1,u-k)); const di={d:1,g:-1,h:0,b:0}[dirs[k]], dj={d:0,g:0,h:1,b:-1}[dirs[k]]; i+=di*f; j+=dj*f; } return xy(i,j); };
  const angDe=(dirs,u)=>DIRRa108P[dirs[Math.max(0,Math.min(dirs.length-1,Math.ceil(u)-1))]]??0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'programmer un déplacement',520,62,62,ORANGE);
      apprisRa108P(c,T,1,-30,200,['une flèche : une case'],tA1,{taille:58,coul:'#74c0fc'});
      apprisRa108P(c,T,2,-30,360,['je ne compte pas la case de départ'],tA2,{taille:58,coul:'#ffd43b'});
      apprisRa108P(c,T,3,-30,520,['je teste mon code avec le doigt'],tA3,{taille:58});
      if(T>=tA3+.4) robotPRa108P(c,1000,640,52,-Math.PI/2,{z:zoom(T,tA3+.4,.35)}); }
    else if(T>=rep2){ /* il avance de 5, il revient de 2 : 3 cases du départ */
      blocRSA(c,-40,130,500,76,'avancer de 5 cases',{taille:40}); blocRSA(c,-40,220,500,76,'reculer de 2 cases',{taille:40});
      const xy=grilleRa108P(c,-40,330,62,8,1,{lueur:[[3,0,T>=gTr?1:0]]}); const u=douxRa108P((T-gAv)/1.2)*5-douxRa108P((T-gRe)/.8)*2, [X,Y]=xy(u,0);
      if(T>=gAv){ const [a,b]=xy(0,0), [p]=xy(Math.min(5,douxRa108P((T-gAv)/1.2)*5),0); flecheRD(c,a,b-46,p,b-46,{coul:'#e8590c',lw:8}); }
      if(T>=gRe){ const [a,b]=xy(5,0), [p]=xy(5-douxRa108P((T-gRe)/.8)*2,0); flecheRD(c,a,b+46,p,b+46,{coul:'#1c7ed6',lw:8}); }
      robotPRa108P(c,X,Y,24,T>=gRe&&T<gRe+.8?Math.PI:0); et(c,T,rep2+.12,'départ',-9,440,36,VERT);
      ligneTA(c,T,215,512,[['5',gCi],['−',gMo],['2',gDx],['=',gTr],['3',gTr,OK]],70);
      piegeTA(c,T,'B',0,606,['5 + 2 = 7 :','le chemin parcouru'],gB,gSe,gSe+.6,{taille:44}); piegeTA(c,T,'C',0,694,['le recul oublié'],gC,gOu,gRc+.4,{taille:46}); }
    else if(T>=q2){ /* avancer de 5, reculer de 2 */
      blocRSA(c,-40,130,500,76,'avancer de 5 cases',{taille:40,z:z3(T,eCi)}); blocRSA(c,-40,220,500,76,'reculer de 2 cases',{taille:40,z:z3(T,eDx)});
      const xy=grilleRa108P(c,-40,330,62,8,1); const [X,Y]=xy(0,0); robotPRa108P(c,X,Y,24,0); et(c,T,q2+.2,'départ',-9,440,36,VERT);
      if(T>=eCb) et(c,T,eCb,'à combien de cases',215,550,52,ORANGE); if(T>=eCb) et(c,T,eCb+.4,`du départ${NBSP}?`,215,650,52,ORANGE); }
    else if(T>=rep1){ /* deux flèches à droite, trois en haut : pile devant le feu */
      const xy=grilleRa108P(c,30,160,90,4,4), D=['d','d','h','h','h'], u=douxRa108P((T-rDx)/.9)*2+douxRa108P((T-rTr)/1.2)*3; const [fx,fy]=xy(2,3);
      feuRa108P(c,fx,fy+30,70,T,{eteint:(T-rFe)/.8}); chemin(c,xy,0,0,D,u); const [X,Y]=pos(xy,0,0,D,u); robotPRa108P(c,X,Y,30,u<2?0:-Math.PI/2);
      if(T>=rDx) et(c,T,rDx,'2',165,560,50,'#e8590c'); if(T>=rTr) et(c,T,rTr,'3',360,320,50,'#e8590c');
      et(c,T,rPi,`il arrive au feu${NBSP}!`,215,70,54,VERT,1);
      piegeTA(c,T,'A',0,628,['3 et 2 échangés'],rA,rEc,rNo+.4,{taille:48}); piegeTA(c,T,'C',0,690,['du mauvais côté'],rC,rMa,rCo+.4,{taille:48}); }
    else if(T>=q1){ /* le feu : 2 cases à droite, 3 cases plus haut */
      const xy=grilleRa108P(c,30,160,90,4,4); const [X,Y]=xy(0,0); robotPRa108P(c,X,Y,30,0); if(T>=dFe){ const [fx,fy]=xy(2,3); feuRa108P(c,fx,fy+30,70*Math.min(1,zoom(T,dFe,.35)),T); }
      mehdiRa108P(c,462,690,.36);
      if(T>=dDx) et(c,T,dDx,'2 à droite',150,575,46,'#e8590c'); if(T>=dTr) et(c,T,dTr,'3 en haut',150,665,46,'#1c7ed6');
      et(c,T,dCo,`le bon code${NBSP}?`,215,80,56,ORANGE); }
    else if(T>=l3){ /* je teste avec le doigt ; un mur : je corrige */
      const xy=grilleRa108P(c,...LG,6,4), [dx,dy]=xy(3,1); porteRa108P(c,dx,dy,95); const mu=T>=cMu; if(mu) murRa108P(c,...xy(2,0),95,zoom(T,cMu,.35));
      const D0=['d','d','d','h'], D1=['h','d','d','d'], D=T>=cCo?D1:D0;
      const u=T<cCo?Math.min(mu?2:4,(T-cDo)/.55):(T-cCo-.3)/.45; chemin(c,xy,0,0,D,u,{coul:T>=cCo?'#2b8a3e':'#e8590c'});
      const [X,Y]=pos(xy,0,0,D,Math.max(0,u)); if(T>=cDo&&T<cRo) doigtRa108P(c,X,Y-6,.9);
      if(T>=cRo){ const [rx,ry]=pos(xy,0,0,D1,(T-cRo)/.4); robotPRa108P(c,rx,ry,34,angDe(D1,(T-cRo)/.4)); } else { const [rx,ry]=xy(0,0); robotPRa108P(c,rx,ry,34,0); }
      code(c,T,D,[l3,l3,l3,l3],{lueur:T>=cDo&&T<cRo?Math.floor(Math.max(0,u)):-1});
      if(T<cMu) et(c,T,cTe,'je teste avec mon doigt',520,70,58,BLEU); else if(T<cCo) et(c,T,cMu,`un mur${NBSP}!`,520,70,60,RG); else et(c,T,cCo,'je corrige avant d’envoyer le robot',520,70,56,VERT,1); }
    else if(T>=l2){ /* aller à la porte : → → → ↑ ; la case de départ ne compte pas */
      const xy=grilleRa108P(c,...LG,6,4,{lueur:[[0,0,T>=bDe?1:0,'rgba(255,135,135,.6)']]}), [dx,dy]=xy(3,1); porteRa108P(c,dx,dy,95); const [X,Y]=xy(0,0); robotPRa108P(c,X,Y,34,0);
      chemin(c,xy,0,0,['d','d','d','h'],(T>=bTr?Math.min(3,(T-bTr)/.3):0)+(T>=bUn?Math.min(1,(T-bUn)/.4):0));
      if(T>=bTr) for(let k=1;k<=3;k++){ const [a,b]=xy(k,0); if(T>=bTr+(k-1)*.3) ecrire(c,String(k),a,b+28,40,'#e8590c'); }
      code(c,T,['d','d','d','h'],[bTr2,bTr2+.2,bTr2+.4,bUn2]);
      if(T<bJe) et(c,T,bPo,'aller à la porte',520,70,58,BLEU); else if(T<bCo) et(c,T,bJe,'j’écris le code',520,70,58,ORANGE); else et(c,T,bCo,'je ne compte pas la case de départ',520,70,56,VERT,1); }
    else if(T>=l1){ /* les flèches : une flèche, une case */
      const xy=grilleRa108P(c,...LG,6,4); const f=douxRa108P((T-aUn)/.6), [X,Y]=xy(f,0); robotPRa108P(c,X,Y,34,0); if(T>=aUn) chemin(c,xy,0,0,['d'],f);
      [['h',aHa],['d',aDr],['b',aBa],['g',aGa]].forEach(([d,t],i)=>carteFlecheRD(c,-20+48+i*112,330,96,d,{z:z3(T,t)}));
      if(T<aUn) et(c,T,aFl,'le code : des flèches',520,70,58,BLEU); else et(c,T,aUn,'une flèche, une case',520,70,60,VERT,1); }
    else { /* l'accroche : le hangar enfumé */
      hangarRa108P(c,T); mehdiRa108P(c,90,690,.72); dalmatienRa108P(c,260,690,.9); robotProfilRa108P(c,640,690,.8,{jet:(T-tFo)/.6,T});
      et(c,T,finTitre+.08,'Mehdi',90,245,52,BLEU);
      if(T<tFe) et(c,T,tPo,'Mehdi est pompier',520,62,56,ORANGE); else if(T<tEn) et(c,T,tFe,'un feu trop dangereux',520,62,56,RG); else if(T<tCa) et(c,T,tEn,'il envoie son robot',520,62,56,BLEU); else if(T<tFo) et(c,T,tCa,'case par case',520,62,56,VERT); else et(c,T,tFo,`le robot fonce${NBSP}!`,520,62,56,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Quel est le bon code${NBSP}?`,mq1('Quel'),mq1('est',2),mq1('le',2),mq1('bon'),dCo)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['→ → → ↑ ↑','trois',2],['→ → ↑ ↑ ↑','deux',3],['← ← ↑ ↑ ↑','deux',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('→ → ↑ ↑ ↑',rDx,rDx,rTr,rTr,rTr)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('À combien de cases',mq2('À'),eCb,mq2('de',3),mq2('cases',3)),ph(`du départ est‑il${NBSP}?`,mq2('du'),mq2('départ'),mq2('est-il'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['3','trois'],['7','sept'],['5','cinq',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('5 − 2 = 3',gCi,gMo,gDx,gTr,gTr)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bUn2+1,'Programmer<br>un déplacement');
  return { clips,FIN,titre:"Le robot du pompier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
