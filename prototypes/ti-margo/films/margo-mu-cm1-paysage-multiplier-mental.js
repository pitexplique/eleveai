/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 39 : « Les couverts de la serveuse » (micro multiplication_mental), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-multiplier-mental-paysage.json.
   Sarah, serveuse. 14 × 6 = 60 + 24 = 84 ; 13 × 20 = 26 × 10 = 260 ; 17 × 9 = 170 − 17 = 153.
   Q1 : 23 × 4 = 92 ; A 83, B 92, C 80 → B. Q2 : 18 × 9 = 162 ; A 171, B 180, C 162 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu39P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu39P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu39P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu39P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu39P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu39P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu39P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu39P(i) */
const mineMu39P=i=>({haut:HAUTSMu39P[(i*3)%7],peau:PEAUXMu39P[(i*2)%5],cheveux:CHEVMu39P[(i*4+1)%5]});
/* Sarah, la serveuse : chemise blanche, tablier noir, chignon ; plateau = [x, y] de la main droite qui porte un plateau */
function sarahMu39P(c,x,yBas,s,{porte=null,...o}={}){ persoMu39P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#343a40',tablier:'#212529',peau:'#c68642',cheveux:'#3b2314',coupe:'chignon',brasD:[[112,-350],[146,-440]],...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(150,-462,84,14,0,0,7); c.fill(); c.stroke();
  if(porte==='gateau') for(const k of [-50,0,50]) gateauMu39P(c,150+k,-470,38); else for(const k of [-48,0,48]){ c.fillStyle='rgba(165,216,255,.9)'; c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.moveTo(150+k-17,-528); c.lineTo(150+k-12,-470); c.lineTo(150+k+12,-470); c.lineTo(150+k+17,-528); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
/* Une PART de gâteau : (x, yBas), w */
function gateauMu39P(c,x,yBas,w){ c.save(); c.translate(x,yBas); c.strokeStyle='#7a3b12'; c.lineWidth=Math.max(2,w*.05); c.lineJoin='round'; c.fillStyle='#ffd8a8'; c.beginPath(); c.rect(-w/2,-w*.62,w,w*.62); c.fill(); c.stroke(); c.fillStyle='#f06595'; c.fillRect(-w/2,-w*.36,w,w*.12); c.beginPath(); c.roundRect(-w*.54,-w*.78,w*1.08,w*.24,w*.1); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-w*.88,w*.13,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une TABLE vue de dessus : nappe, n assiettes posées dessus (couverts) ou n chaises autour ; (x, y), r */
function tabMu39P(c,x,y,r,n,{chaises=false,coul='#f8f9fa',z=1}={}){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k); c.lineWidth=Math.max(2,r*.06);
  if(chaises) for(let i=0;i<n;i++){ const a=Math.PI/4+i*2*Math.PI/n; c.save(); c.rotate(a); c.fillStyle='#e67700'; c.strokeStyle='#5c2d12'; c.beginPath(); c.roundRect(r*.92,-r*.3,r*.46,r*.6,r*.12); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle=coul; c.strokeStyle='#495057'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  if(!chaises) for(let i=0;i<n;i++){ const a=-Math.PI/2+i*2*Math.PI/n; c.fillStyle='#fff'; c.strokeStyle='#1c3f7a'; c.beginPath(); c.arc(Math.cos(a)*r*.64,Math.sin(a)*r*.64,r*.24,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Un PLATEAU de dix places, 9 verres ; dixieme = 0..1 : le dixième verre (celui en trop) */
function dixPlacesMu39P(c,x,y,w,z=1,dixieme=0){ if(z<=0) return; const h=w*.46, k=Math.min(1.06,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#8a5a2b'; c.strokeStyle='#3b2314'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.2); c.fill(); c.stroke();
  for(let i=0;i<10;i++){ const a=i===9?dixieme:1; if(a<=0) continue; c.globalAlpha=a; c.fillStyle=i===9?'#ff8787':'#a5d8ff'; c.strokeStyle='#e7f5ff'; c.lineWidth=2; c.beginPath(); c.arc((i%5-2)*w*.185,(Math.floor(i/5)-.5)*h*.46,w*.072,0,7); c.fill(); c.stroke(); } c.restore(); }
/* La SALLE du restaurant */
function salleMu39P(c){ c.fillStyle='#ffe8cc'; c.fillRect(-140,-60,1340,860); c.fillStyle='#c9713f'; c.fillRect(-140,520,1340,300); c.strokeStyle='rgba(0,0,0,.12)'; c.lineWidth=4; for(let i=0;i<10;i++){ c.beginPath(); c.moveTo(-140+i*150,520); c.lineTo(-240+i*170,800); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(640,60,460,260); c.fillStyle='#a5d8ff'; c.fillRect(658,78,204,224); c.fillRect(878,78,204,224); c.fillStyle='#69b34c'; c.beginPath(); c.arc(700,302,54,Math.PI,0); c.arc(810,302,46,Math.PI,0); c.arc(940,302,60,Math.PI,0); c.arc(1040,302,40,Math.PI,0); c.fill(); }
/* Une TABLE dressée, vue de côté : nappe blanche, assiettes et verres ; (x, yBas), w */
function dresseeMu39P(c,x,yBas,w){ c.save(); c.translate(x,yBas); const h=w*.5; c.strokeStyle='#5c2d12'; c.lineWidth=w*.05; c.lineCap='round'; for(const k of [-.36,.36]){ c.beginPath(); c.moveTo(k*w,-h*.7); c.lineTo(k*w,-4); c.stroke(); }
  for(const k of [-.3,0,.3]){ c.fillStyle='rgba(165,216,255,.95)'; c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.moveTo(k*w+w*.075,-h-w*.13); c.lineTo(k*w+w*.085,-h); c.lineTo(k*w+w*.125,-h); c.lineTo(k*w+w*.135,-h-w*.13); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#1c3f7a'; c.beginPath(); c.ellipse(k*w-w*.03,-h-w*.012,w*.085,w*.02,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.46,-h*.45); c.lineTo(-w*.46,-h*.45); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['multiplier-mental']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.975, '01-decouper':16.24, '02-fois-20':12.645, '03-fois-9':13.6, '04-question':17.825, '04b-reponse':17.11, '05-question':17.405, '05b-reponse':14.81, '06-appris':12.795, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplier-mental'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Sarah')-.08, tSe=m0('serveuse'), tCl=m0('clients'), tCo=m0('commandes'), tPl=m0('plats'), tDr=m0('dresse'), tTe=m0('tête');
  const t14=m1('Quatorze'), t6=m1('six'), tDe=m1('découpe'), t14b=m1('quatorze',2), tD=m1('dix'), t4=m1('quatre'), tDF=m1('Dix',2), t60=m1('soixante'), tQF=m1('Quatre',2), t24=m1('vingt-quatre'), tS=m1('Soixante',2), tPs=m1('plus'), t24b=m1('vingt-quatre',2), t84=m1('quatre-vingt-quatre');
  const t13=m2('Treize'), t20=m2('vingt'), tF20=m2('Fois'), tF2=m2('fois',2), tF10=m2('fois',3), t13b=m2('Treize',2), t2=m2('deux',2), t26=m2('vingt-six'), t10=m2('Fois',5), t260=m2('deux',3);
  const t17=m3('Dix-sept'), t9=m3('neuf'), tF9=m3('Fois'), tFd=m3('fois',2), tMo=m3('moins'), t17b=m3('Dix-sept',2), tFc=m3('fois',4), t10b=m3('dix',2), t170=m3('cent'), tMo2=m3('Moins',2), t17c=m3('dix-sept',3), t153=m3('cent',2);
  const t23Q=mq1('vingt-trois'), t4Q=mq1('quatre'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tV=mr1('Vingt'), tVf=mr1('fois'), tV4=mr1('quatre'), t80=mr1('quatre-vingts'), t3=mr1('Trois'), t3f=mr1('fois',2), t34=mr1('quatre',2), t12=mr1('douze'), t80b=mr1('Quatre-vingts',2), tp=mr1('plus'), t12b=mr1('douze',2), t92=mr1('quatre-vingt-douze'), tAj=mr1('ajoute'), tLi=mr1('lieu'), tOu=mr1('oublie'), tDer=mr1('dernières');
  const t18Q=mq2('Dix-huit'), t9Q=mq2('neuf'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), t18=mr2('Dix-huit'), t18f=mr2('fois'), t18d=mr2('dix'), t180=mr2('cent'), tEn=mr2("J'enlève"), t18b=mr2('dix-huit',2), t162=mr2('cent',2), tEn2=mr2('enlève'), t9r=mr2('neuf'), tOu2=mr2('oublie'), tTr=mr2('trop');
  const tA1=mA('Je'), tA2=mA('Fois',3), tA3=mA('fois',6), rep1=tV-.12, rep2=t18-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'de tête !',520,66,62,ORANGE); apprisMu39P(c,T,1,-30,215,[`14 × 6 = 10 × 6 + 4 × 6`],tA1,{taille:80,coul:'#74c0fc'});
      apprisMu39P(c,T,2,-30,390,[`× 20${NBSP}: × 2, puis × 10`],tA2,{taille:80});
      apprisMu39P(c,T,3,-30,565,[`× 9${NBSP}: × 10, moins une fois`],tA3,{taille:80,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 18 × 9 = 180 − 18 */
      et(c,T,rep2+.1,'9 = 10 − 1',205,60,60,ORANGE); ligneTA(c,T,205,195,[['18',t18],['×',t18f,J],['10',t18d],['=',t180-.05],['180',t180]],104,{maxW:550}); ligneTA(c,T,205,330,[['180',tEn],['−',tEn+.15,J],['18',t18b],['=',t162-.05],['162',t162,OK]],104,{maxW:550});
      et(c,T,t162+.5,`162 €`,205,450,60,VERT);
      piegeTA(c,T,'A',-54,565,['180 − 9'],R2('A'),tEn2,t9r+.4,{taille:58}); piegeTA(c,T,'B',-54,662,['180 : rien enlevé'],R2('B'),tOu2,tTr,{taille:54}); }
    else if(T>=q2){ /* 18 clients, un dessert à 9 euros */
      ligneTA(c,T,205,64,[['18',t18Q],['×',t9Q-.15,J],['9',t9Q],['=',tComb2],['?',tComb2+.1,J]],108,{maxW:540});
      placesTA(18,6,205,262,560,290).forEach((p,i)=>{ const t=t18Q+i*.045; if(T>=t) busteMu39P(c,p.x,p.y-10,27,{...mineMu39P(i),z:zoom(T,t,.25)}); });
      sarahMu39P(c,-10,1010,1.02,{porte:'gateau'}); et(c,T,t18Q+.5,'18 clients',376,456,48,BLEU); et(c,T,t9Q,`dessert${NBSP}: 9${NBSP}€`,352,668,48,ROSE); }
    else if(T>=rep1){ /* 23 × 4 = 80 + 12 */
      for(let i=0;i<23;i++){ const d=i>=20, t=d?t3:tV; tabMu39P(c,-48+(i%10)*56,34+Math.floor(i/10)*58,17,4,{chaises:true,coul:d?'#ffc078':'#a5d8ff',z:d?(T>=t?1:.98):1}); }
      ligneTA(c,T,205,262,[['20',tV],['×',tVf,J],['4',tV4],['=',t80-.05],['80',t80]],92,{maxW:550}); ligneTA(c,T,205,362,[['3',t3],['×',t3f,J],['4',t34],['=',t12-.05],['12',t12]],92,{maxW:550}); ligneTA(c,T,205,472,[['80',t80b],['+',tp,J],['12',t12b],['=',t92-.05],['92',t92,OK]],104,{maxW:550});
      piegeTA(c,T,'A',-54,582,['80 + 3'],R1('A'),tAj,tLi,{taille:58}); piegeTA(c,T,'C',-54,674,['20 × 4 seulement'],R1('C'),tOu,tDer,{taille:54}); }
    else if(T>=q1){ /* 23 tables de 4 chaises */
      ligneTA(c,T,205,64,[['23',t23Q],['×',t4Q-.15,J],['4',t4Q],['=',tComb],['?',tComb+.1,J]],108,{maxW:540});
      placesTA(23,6,205,306,570,364).forEach((p,i)=>{ const t=t23Q+i*.035; if(T>=t) tabMu39P(c,p.x,p.y,24,4,{chaises:true,z:zoom(T,t,.25)}); });
      sarahMu39P(c,-10,1040,.98); et(c,T,t23Q+.7,'23 tables',362,560,48,BLEU); et(c,T,t4Q+.2,'de 4 chaises',362,662,48,ORANGE); }
    else if(T>=l3){ /* 17 plateaux de 9 verres */
      const dix=T>=tMo2?1-Math.min(1,(T-tMo2)/.6):T>=t10b?Math.min(1,(T-t10b)/.4):0;
      placesTA(17,3,175,322,480,560,{jour:.12}).forEach((p,i)=>{ const t=t17+i*.05; if(T>=t) dixPlacesMu39P(c,p.x,p.y,136,zoom(T,t,.25),T>=t9?dix:0); });
      et(c,T,t9+.2,'9 verres par plateau',175,660,48,BLEU);
      ligneTA(c,T,770,85,[['17',t17],['×',t9-.15,J],['9',t9]],124); et(c,T,tF9,`× 9${NBSP}: × 10, moins une fois`,770,225,46,ORANGE);
      ligneTA(c,T,770,365,[['17',t17b],['×',tFc,J],['10',t10b],['=',t170-.05],['170',t170]],106,{maxW:680}); ligneTA(c,T,770,505,[['170',tMo2-.25],['−',tMo2,J],['17',t17c],['=',t153-.05],['153',t153,OK]],106,{maxW:680}); et(c,T,t153+.7,'153 verres',770,640,60,VERT); }
    else if(T>=l2){ /* 13 clients, menu à 20 euros */
      placesTA(13,5,185,335,520,350).forEach((p,i)=>{ const t=t13+i*.06; if(T>=t) busteMu39P(c,p.x,p.y-10,31,{...mineMu39P(i),z:zoom(T,t,.25)}); }); et(c,T,t13+.8,'13 clients',185,96,54,BLEU); et(c,T,t20,`menu${NBSP}: 20${NBSP}€`,185,600,62,ROSE);
      ligneTA(c,T,770,85,[['13',t13],['×',t20-.15,J],['20',t20]],124); et(c,T,tF20,`× 20${NBSP}: × 2, puis × 10`,770,225,48,ORANGE);
      ligneTA(c,T,770,365,[['13',t13b],['×',t2-.2,J],['2',t2],['=',t26-.05],['26',t26]],106,{maxW:680}); ligneTA(c,T,770,505,[['26',t10-.2],['×',t10,J],['10',t10+.25],['=',t260-.05],['260',t260,OK]],106,{maxW:680}); et(c,T,t260+1,`260 €`,770,640,60,VERT); }
    else if(T>=l1){ /* 14 tables de 6 couverts */
      const cp=T>=tDe, j=cp?82*Math.min(1,(T-tDe)/.5):0; for(let i=0;i<14;i++){ const b=i>=10, t=t14+i*.05; if(T>=t) tabMu39P(c,-32+(i%5)*106,104+Math.floor(i/5)*116+(b?j:0),46,T>=t6?6:0,{coul:!cp?'#f8f9fa':b?'#ffc078':'#a5d8ff',z:zoom(T,t,.25)}); }
      et(c,T,tD,'10 tables',180,316,50,BLEU); et(c,T,t4,'4 tables',180,528,50,ORANGE); et(c,T,t6+.2,'6 couverts par table',180,650,46,ROSE);
      ligneTA(c,T,790,80,[['14',t14],['×',t6-.15,J],['6',t6]],124); ligneTA(c,T,790,215,[['14',t14b],['=',tD-.1],['10',tD,'#74c0fc'],['+',t4-.1,J],['4',t4,'#ffc078']],92,{maxW:660});
      ligneTA(c,T,790,345,[['10',tDF,'#74c0fc'],['×',tDF+.25,J],['6',tDF+.45],['=',t60-.05],['60',t60]],96,{maxW:660}); ligneTA(c,T,790,465,[['4',tQF,'#ffc078'],['×',tQF+.25,J],['6',tQF+.45],['=',t24-.05],['24',t24]],96,{maxW:660}); ligneTA(c,T,790,615,[['60',tS],['+',tPs,J],['24',t24b],['=',t84-.05],['84',t84,OK]],116,{maxW:660}); }
    else { /* l'accroche : la salle du restaurant */
      salleMu39P(c); dresseeMu39P(c,250,560,250); dresseeMu39P(c,930,560,270); sarahMu39P(c,560,770,1.3); dresseeMu39P(c,200,740,350); dresseeMu39P(c,958,755,300);
      et(c,T,finTitre+.08,'Sarah',20,62,58,BLEU); et(c,T,tSe,'serveuse',80,160,52,VERT); if(T<tDr) et(c,T,tCo,'les commandes, les plats',196,262,38,ORANGE); else et(c,T,tDr,T>=tTe-.3?'tout de tête !':'dresser les tables',210,262,T>=tTe-.3?54:46,ROSE,T>=tTe-.3?1:0); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`de chaises${NBSP}?`,mq1('de',2),mq1('chaises',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['83','quatre-vingt-trois'],['92','quatre-vingt-douze'],['80','quatre-vingts']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`92${NBSP}chaises`,t92)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph("Combien d'euros",tComb2,mq2("d'euros")),ph(`en tout${NBSP}?`,mq2('en'),mq2('tout'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['171','cent'],['180','cent',2],['162','cent',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`162${NBSP}euros`,t162)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t60+.5,'Multiplier<br>de tête');
  return { clips,FIN,titre:"Les couverts de la serveuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
