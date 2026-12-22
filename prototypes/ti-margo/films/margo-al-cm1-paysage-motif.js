/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 55 : « Les coraux du biologiste marin » (micro algebre_motif), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-motif-paysage.json.
   Loïc, biologiste marin. Étoile à 3 branches : 4, 7, 10 coraux ; règle + 3 ; étape 4 : 13 ; étape 5 : 16.
   Q1 : plots en carré 4, 8, 12 → étape 4 : 16 ; A 13, B 24, C 16 → C. Q2 : étape 3 : 10, + 3 → étape 6 : 19 ; A 19, B 20, C 13 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al55P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl55P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAl55P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Loïc, le biologiste marin : combinaison, masque, tuba, bouteille, palmes ; mains = { brasG, brasD } de persoAl55P */
function loicAl55P(c,x,yBas,s,o={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fab005'; c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.roundRect(44,-486,40,176,18); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(54,-500,20,16); c.restore();
  persoAl55P(c,x,yBas,s,{haut:'#1c3f7a',bas:'#1c3f7a',bottes:'#fab005',peau:'#8d5524',cheveux:'#1a1008',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#4dabf7'; c.fillRect(-60,-330,120,14); /* la bande de la combinaison */
  c.fillStyle='#fab005'; c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.moveTo(-58,-30); c.lineTo(-74,8); c.lineTo(2,8); c.lineTo(-2,-30); c.closePath(); c.moveTo(4,-30); c.lineTo(0,8); c.lineTo(76,8); c.lineTo(60,-30); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(34,-446); c.quadraticCurveTo(56,-452,54,-500); c.lineTo(54,-540); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(-41,-470); c.lineTo(41,-470); c.stroke();
  c.fillStyle='rgba(165,216,255,.9)'; c.lineWidth=6; c.beginPath(); c.roundRect(-34,-484,68,34,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-466,5,0,7); c.arc(13,-466,5,0,7); c.fill(); c.restore(); }
/* Un bout de CORAIL rose : (x, y) le centre, r ; lueur = le halo jaune (le dernier planté) */
function corailAl55P(c,x,y,r,{z=1,lueur=0,coul='#f783ac'}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(0,0,r*1.55,0,7); c.fill(); }
  const B=[[0,r*.45,0,-r*.78],[0,r*.15,-r*.66,-r*.42],[0,r*.1,r*.66,-r*.36]]; c.lineCap='round';
  for(const [w,col] of [[r*.56,'#a61e4d'],[r*.36,coul]]){ c.strokeStyle=col; c.lineWidth=w; for(const [a,b,e,f] of B){ c.beginPath(); c.moveTo(a,b); c.lineTo(e,f); c.stroke(); } }
  c.fillStyle=coul; c.strokeStyle='#a61e4d'; c.lineWidth=r*.1; c.beginPath(); c.ellipse(0,r*.55,r*.62,r*.3,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* L'ÉTOILE de coraux, 3 branches : n coraux par branche + 1 au centre ; d = le pas ; tC = l'instant où les coraux poussent (un à un) ; neuf = halo des coraux du bout */
const ANGAl55P=[-Math.PI/2,Math.PI/6,Math.PI*5/6];
function etoileAl55P(c,T,x,y,d,n,{r=20,tC=-1e9,neuf=0,zc=1,pied=0}={}){ if(zc<=0) return; c.save(); c.translate(x,y); c.lineCap='round';
  if(pied){ c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.moveTo(0,0); c.lineTo(0,pied); c.stroke(); }
  const L=Math.min(1,zc)*(n*d+r*.7); for(const [w,col] of [[13,'#495057'],[7,'#ced4da']]){ c.strokeStyle=col; c.lineWidth=w; for(const a of ANGAl55P){ c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*L,Math.sin(a)*L); c.stroke(); } }
  corailAl55P(c,0,0,r,{z:zoom(T,tC,.25)}); let i=1;
  for(let k=1;k<=n;k++) for(const a of ANGAl55P){ corailAl55P(c,Math.cos(a)*k*d,Math.sin(a)*k*d,r,{z:zoom(T,tC+i*.06,.25),lueur:k===n?neuf:0}); i++; }
  c.restore(); }
/* Un PLOT orange posé sur le sable : (x, y) le centre, r */
function plotAl55P(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(0,0,r*1.5,0,7); c.fill(); }
  c.fillStyle='#fd7e14'; c.strokeStyle='#a33f00'; c.lineWidth=Math.max(2,r*.12); c.beginPath(); c.roundRect(-r*.8,-r*.95,r*1.6,r*1.7,r*.35); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(-r*.74,-r*.3,r*1.48,r*.36); c.fillStyle='#ffa94d'; c.beginPath(); c.ellipse(0,-r*.95,r*.8,r*.3,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Les PLOTS en carré : m plots par côté, 4 × (m − 1) en tout ; (x, y) le centre, g = le pas ; tP = l'instant où ils paraissent ;
   milieux = [tN] : les plots du milieu de chaque côté sont les NOUVEAUX (m impair), ils paraissent à tN, un à un, avec un halo */
function carreAl55P(c,T,x,y,g,m,r,{tP=-1e9,milieux=null}={}){ const P=[]; for(let j=0;j<m;j++) for(let i=0;i<m;i++) if(i===0||j===0||i===m-1||j===m-1) P.push([i,j]);
  const mi=(m-1)/2; let a=0, b=0;
  for(const [i,j] of P){ const nv=milieux&&((i===mi&&(j===0||j===m-1))||(j===mi&&(i===0||i===m-1))), px=x+(i-mi)*g, py=y+(j-mi)*g;
    if(nv){ const t=milieux[0]+b*.18; b++; plotAl55P(c,px,py,r,{z:zoom(T,t,.25),lueur:T<t+3?1:0}); }
    else { plotAl55P(c,px,py,r,{z:zoom(T,tP+a*.05,.25)}); a++; } } }
/* Un POISSON-CLOWN : (x, y), L, dir = 1 vers la droite */
function clownAl55P(c,T,x,y,L,dir=1,k=0){ c.save(); c.translate(x+Math.sin(T*1.1+k)*8,y+Math.sin(T*2+k)*5); c.scale(dir,1); c.lineJoin='round';
  c.fillStyle='#ff922b'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-L*.4,0); c.lineTo(-L*.62,-L*.22+Math.sin(T*6+k)*3); c.lineTo(-L*.62,L*.22+Math.sin(T*6+k)*3); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,L*.46,L*.27,0,0,7); c.fill(); c.save(); c.clip(); c.fillStyle='#fff'; c.fillRect(L*.12,-L,L*.12,2*L); c.fillRect(-L*.22,-L,L*.12,2*L); c.restore(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(L*.3,-L*.06,L*.07,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(L*.32,-L*.06,L*.04,0,7); c.fill(); c.restore(); }
/* Le FOND DE LA MER : l'eau claire, les rayons, le sable à partir de yS */
function merAl55P(c,T,yS){ const g=c.createLinearGradient(0,-60,0,yS); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#1c7ed6'); c.fillStyle=g; c.fillRect(-140,-60,1340,860);
  c.fillStyle='rgba(255,255,255,.08)'; for(const x of [-60,260,620,940]){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x+90,-60); c.lineTo(x+210,yS); c.lineTo(x+120,yS); c.closePath(); c.fill(); }
  c.fillStyle='#e9d8a6'; c.beginPath(); c.moveTo(-140,yS+20); for(let x=-140;x<=1200;x+=60) c.lineTo(x,yS+Math.sin(x*.02)*10); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill();
  c.fillStyle='rgba(255,255,255,.55)'; for(let i=0;i<7;i++){ const bx=40+i*170, by=yS-60-((T*60+i*97)%(yS-40)); c.beginPath(); c.arc(bx,by,6+i%3*2,0,7); c.fill(); } }
/* Le RÉCIF : des coraux et des algues, posés sur le sable (yS) */
function recifAl55P(c,T,x,yS,s=1){ c.save(); c.translate(x,yS); c.scale(s,s);
  c.strokeStyle='#2f9e44'; c.lineWidth=12; c.lineCap='round'; for(const [a,h] of [[-90,170],[-60,120],[100,150]]){ c.beginPath(); c.moveTo(a,10); c.quadraticCurveTo(a+Math.sin(T*1.5+a)*24,-h/2,a+Math.sin(T*1.5+a+1)*16,-h); c.stroke(); }
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(0,0,140,48,0,Math.PI,0); c.fill(); corailAl55P(c,-40,-78,46,{coul:'#ffa94d'}); corailAl55P(c,50,-70,40); corailAl55P(c,128,-30,30,{coul:'#b197fc'}); c.restore(); }

FILMS['motif']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.95, '01-etapes':9.08, '02-regle':15.08, '03-continuer':10.66, '04-question':21.545, '04b-reponse':13.06, '05-question':18.325, '05b-reponse':18.985, '06-appris':10.275, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['motif'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Loïc')-.08, tBio=m0('biologiste'), tRep=m0('replante');
  const tPl=m1('plante'), tE1=m1('Étape'), t1=m1('un'), t4=m1('quatre'), tE2=m1('Étape',2), t2=m1('deux'), t7=m1('sept'), tE3=m1('Étape',3), t3=m1('trois'), t10=m1('dix');
  const tBout=m2('bout'), tTB=m2('Trois'), tTC=m2('trois',2), tQ=m2('Quatre'), tP3=m2('plus',3), tT3=m2('trois',3), t7r=m2('sept'), tS2=m2('Sept',2), tP4=m2('plus',4), tT4=m2('trois',4), t10r=m2('dix'), tRe=m2('règle');
  const tMe=m3('règle'), tE4=m3('Étape'), t4c=m3('quatre'), t10c=m3('dix'), tP5=m3('plus'), t3c=m3('trois'), t13=m3('treize'), tE5=m3('Étape',2), t5=m3('cinq'), t13b=m3('treize',2), tP6=m3('plus',2), t3d=m3('trois',2), t16=m3('seize');
  const tE1Q=mq1('Étape'), t1Q=mq1('un'), t4Q=mq1('quatre'), tE2Q=mq1('Étape',2), t2Q=mq1('deux'), t8Q=mq1('huit'), tE3Q=mq1('Étape',3), t3Q=mq1('trois'), t12Q=mq1('douze'), tComb=mq1('Combien'), tE4Q=mq1("l'étape"), t4Qb=mq1('quatre',2);
  const R1=w=>lettreT('04b-reponse',w), tUn=mr1('Un'), tPlus=mr1('plus'), t4R=mr1('quatre',2), tD12=mr1('Douze'), tPR=mr1('plus',3), tq3=mr1('quatre',3), t16R=mr1('seize'), tAj=mr1('ajoute'), tSeul=mr1('seul'), tDbl=mr1('double');
  const tRev=mq2('Revenons'), tE3q=mq2('Étape'), t3q=mq2('trois'), t10q=mq2('dix'), tTr=mq2('trois',2), tComb2=mq2('Combien'), tE6q=mq2("l'étape"), t6q=mq2('six');
  const R2=w=>lettreT('05b-reponse',w), tPas=mr2("J'avance"), tE4r=mr2('Étape'), t4r=mr2('quatre'), t13r=mr2('treize'), tE5r=mr2('Étape',2), t5r=mr2('cinq'), t16r=mr2('seize'), tE6r=mr2('Étape',3), t6r=mr2('six'), t19r=mr2('dix-neuf'), tDb=mr2('double'), tTrois=mr2('trois'), tArr=mr2("s'arrête"), t4fin=mr2('quatre',2);
  const tA1=mA('regarde'), tA2=mA('vérifie'), tA3=mA("j'avance"), rep1=tUn-.12, rep2=tPas-.12;
  const flecheAl55P=(c,T,t,x0,x1,y,txt)=>{ if(T<t) return; const u=Math.min(1,(T-t)/.4), xe=x0+(x1-x0)*u; c.strokeStyle=c.fillStyle=CRAIE.jaune; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(xe-12,y); c.stroke(); c.beginPath(); c.moveTo(xe,y); c.lineTo(xe-22,y-14); c.lineTo(xe-22,y+14); c.fill(); ecrire(c,txt,(x0+x1)/2,y-44,54*Math.min(1.08,zoom(T,t,.35)),CRAIE.jaune); };
  const arcAl55P=(c,T,t,x,y0,y1,txt)=>{ if(T<t) return; const u=Math.min(1,(T-t)/.4); c.strokeStyle=c.fillStyle=CRAIE.jaune; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x,y0+14); c.quadraticCurveTo(x+60,(y0+y1)/2,x+(1-u)*60,y0+14+(y1-y0-28)*u); c.stroke();
    if(u>=1){ c.beginPath(); c.moveTo(x,y1-14); c.lineTo(x+20,y1-30); c.lineTo(x+4,y1-36); c.fill(); } ecrire(c,txt,x+92,(y0+y1)/2,50*Math.min(1.08,zoom(T,t,.35)),CRAIE.jaune); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'pas à pas !',520,66,62,ORANGE); apprisAl55P(c,T,1,-30,200,[`je regarde ce qui s'ajoute`],tA1,{taille:72,coul:'#74c0fc'});
      apprisAl55P(c,T,2,-30,370,['je vérifie la règle','à chaque étape'],tA2,{taille:72});
      apprisAl55P(c,T,3,-30,600,['j\'avance pas à pas'],tA3,{taille:72,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 10, 13, 16, 19 */
      ligneTA(c,T,150,80,[['étape',rep2],['3',rep2],[':',rep2],['10',rep2]],80,{maxW:390});
      ligneTA(c,T,150,190,[['étape',tE4r],['4',t4r],[':',t4r+.1],['13',t13r]],80,{maxW:390}); arcAl55P(c,T,tE4r,368,80,190,'+ 3');
      ligneTA(c,T,150,300,[['étape',tE5r],['5',t5r],[':',t5r+.1],['16',t16r]],80,{maxW:390}); arcAl55P(c,T,tE5r,368,190,300,'+ 3');
      ligneTA(c,T,150,410,[['étape',tE6r],['6',t6r],[':',t6r+.1],['19',t19r,OK]],80,{maxW:390}); arcAl55P(c,T,tE6r,368,300,410,'+ 3');
      piegeTA(c,T,'B',-54,540,['10 × 2'],R2('B'),tDb,tTrois+.4,{taille:58}); piegeTA(c,T,'C',-54,645,['étape 4 seulement'],R2('C'),tArr,t4fin+.4,{taille:54}); }
    else if(T>=q2){ /* l'étoile : étape 3, + 3, étape 6 ? */
      etoileAl55P(c,T,85,225,44,3,{r:18,tC:tRev+.2,zc:zoom(T,tRev,.3)});
      ligneTA(c,T,372,120,[['étape',tE3q],['3',t3q]],72,{maxW:270}); ligneTA(c,T,372,225,[['10',t10q,J],['coraux',t10q+.2]],72,{maxW:270});
      et(c,T,tTr,'+ 3 à chaque étape',215,395,48,ORANGE);
      ligneTA(c,T,160,650,[['étape',tE6q],['6',t6q],[':',t6q+.2],['?',t6q+.3,J]],78,{maxW:330,align:'left'});
      loicAl55P(c,40,1000,.8); }
    else if(T>=rep1){ /* 12 + 4 = 16 */
      carreAl55P(c,T,125,180,62,5,21,{milieux:[tPlus]}); et(c,T,t4R,'+ 4',395,180,62,ORANGE);
      ligneTA(c,T,205,400,[['12',tD12],['+',tPR,J],['4',tq3],['=',t16R-.05],['16',t16R,OK]],108,{maxW:550});
      et(c,T,t16R+.5,'16 plots',205,500,56,VERT);
      piegeTA(c,T,'A',-54,592,['12 + 1'],R1('A'),tAj,tSeul+.4,{taille:58}); piegeTA(c,T,'B',-54,682,['12 × 2'],R1('B'),tDbl,tDbl+.5,{taille:58}); }
    else if(T>=q1){ /* les plots en carré : 4, 8, 12, ? */
      /* chaque étape dans SON cadre, d'une couleur à elle : les trois carrés ne se fondent plus en une tour */
      const cadre=(t,y,d,col)=>{ if(T<t) return; c.save(); c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle='rgba(255,255,255,.07)'; c.strokeStyle=col; c.lineWidth=5; c.beginPath(); c.roundRect(40-d/2,y-d/2,d,d,20); c.fill(); c.stroke(); c.restore(); };
      cadre(tE1Q,85,104,'#74c0fc'); cadre(tE2Q,238,150,'#b197fc'); cadre(tE3Q,444,196,'#63e6be');
      if(T>=tE1Q) carreAl55P(c,T,40,85,46,2,16,{tP:t4Q}); if(T>=tE2Q) carreAl55P(c,T,40,238,46,3,16,{tP:t8Q}); if(T>=tE3Q) carreAl55P(c,T,40,444,46,4,16,{tP:t12Q});
      ligneTA(c,T,180,85,[['étape',tE1Q],['1',t1Q],[':',t4Q-.1],['4',t4Q,J]],62,{maxW:320,align:'left'}); ligneTA(c,T,180,238,[['étape',tE2Q],['2',t2Q],[':',t8Q-.1],['8',t8Q,J]],62,{maxW:320,align:'left'});
      ligneTA(c,T,180,444,[['étape',tE3Q],['3',t3Q],[':',t12Q-.1],['12',t12Q,J]],62,{maxW:320,align:'left'}); ligneTA(c,T,180,640,[['étape',tE4Q],['4',t4Qb],[':',t4Qb+.2],['?',t4Qb+.3,J]],78,{maxW:320,align:'left'});
      loicAl55P(c,40,1000,.8); }
    else if(T>=l3){ /* étape 4 : 13 ; étape 5 : 16 ; l'étoile grandit */
      et(c,T,tMe,'la règle : + 3',230,72,58,ROSE);
      ligneTA(c,T,230,240,[['étape',tE4],['4',t4c],[':',t4c+.1],['10',t10c],['+',tP5,J],['3',t3c],['=',t13-.05],['13',t13]],84,{maxW:620});
      ligneTA(c,T,230,400,[['étape',tE5],['5',t5],[':',t5+.1],['13',t13b],['+',tP6,J],['3',t3d],['=',t16-.05],['16',t16,OK]],84,{maxW:620});
      et(c,T,t16+.5,'16 coraux',230,545,60,VERT);
      etoileAl55P(c,T,880,400,46,T>=t16?5:T>=t13?4:3,{r:19,neuf:T>=t13?1:0}); }
    else if(T>=l2){ /* la règle : + 3 */
      const nf=T>=tBout?1:0; etoileAl55P(c,T,20,200,40,1,{r:17,neuf:nf}); etoileAl55P(c,T,300,200,40,2,{r:17,neuf:nf}); etoileAl55P(c,T,640,200,40,3,{r:17,neuf:nf});
      flecheAl55P(c,T,tTC,85,205,215,'+ 3'); flecheAl55P(c,T,tTC+.3,400,505,215,'+ 3');
      et(c,T,tTB,'3 branches',950,160,56,BLEU);
      ligneTA(c,T,300,440,[['4',tQ],['+',tP3,J],['3',tT3],['=',t7r-.05],['7',t7r]],104,{maxW:560}); ligneTA(c,T,300,590,[['7',tS2],['+',tP4,J],['3',tT4],['=',t10r-.05],['10',t10r]],104,{maxW:560});
      et(c,T,tRe,'la règle : + 3',870,515,62,ROSE,1); }
    else if(T>=l1){ /* étape 1, 2, 3 : 4, 7, 10 coraux */
      et(c,T,tPl+.2,'en étoile',540,60,58,ROSE);
      etoileAl55P(c,T,60,330,48,1,{r:22,tC:t4,zc:zoom(T,tE1,.3)}); etoileAl55P(c,T,400,330,48,2,{r:22,tC:t7,zc:zoom(T,tE2,.3)}); etoileAl55P(c,T,830,330,48,3,{r:22,tC:t10,zc:zoom(T,tE3,.3)});
      ligneTA(c,T,60,530,[['étape',tE1],['1',t1]],60); ligneTA(c,T,400,530,[['étape',tE2],['2',t2]],60); ligneTA(c,T,830,530,[['étape',tE3],['3',t3]],60);
      ligneTA(c,T,60,640,[['4',t4,J]],110); ligneTA(c,T,400,640,[['7',t7,J]],110); ligneTA(c,T,830,640,[['10',t10,J]],110); }
    else { /* l'accroche : le fond de la mer */
      merAl55P(c,T,560); recifAl55P(c,T,1010,580,1); clownAl55P(c,T,150,330,80,1,0); clownAl55P(c,T,500,192,66,-1,2); clownAl55P(c,T,960,300,84,-1,4);
      etoileAl55P(c,T,300,470,50,2,{r:22,pied:96}); loicAl55P(c,640,775,1.25,{brasG:[[-130,-300],[-200,-250]]}); corailAl55P(c,640-200*1.25,775-262*1.25,24,{lueur:.6});
      et(c,T,finTitre+.08,'Loïc',20,62,58,BLEU); et(c,T,tBio,'biologiste marin',150,160,52,VERT); et(c,T,tRep,'replante du corail',196,262,46,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`à l'étape 4${NBSP}?`,mq1('à'),tE4Q,t4Qb)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['13','treize'],['24','vingt-quatre'],['16','seize']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`16${NBSP}plots`,t16R)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien',tComb2),ph(`à l'étape 6${NBSP}?`,mq2('à',3),tE6q,t6q)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['19','dix-neuf'],['20','vingt'],['13','treize']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`19${NBSP}coraux`,t19r)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tRe+.4,'Poursuivre<br>un motif');
  return { clips,FIN,titre:"Les coraux du biologiste marin",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
