/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 45 : « Les équipages du skipper » (micro division_sens), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-sens-paysage.json.
   Malo, skipper. Partager : 24 ÷ 4 = 6 (les marins montent un par un) ; grouper : 24 ÷ 8 = 3.
   Q1 : 36 ÷ 4 = 9 ; A 9, B 144, C 32 → A. Q2 : 42 ÷ 7 = 6 ; A 35, B 49, C 6 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu45P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu45P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu45P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu45P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu45P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu45P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu45P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu45P(i) */
const mineMu45P=i=>({haut:HAUTSMu45P[(i*3)%7],peau:PEAUXMu45P[(i*2)%5],cheveux:CHEVMu45P[(i*4+1)%5]});
/* Malo, le skipper : ciré jaune, casquette bleu marine */
function maloMu45P(c,x,yBas,s,o={}){ persoMu45P(c,x,yBas,s,{haut:'#ffd43b',bas:'#1b3a6b',peau:'#e0ac69',cheveux:'#5c3a1e',bottes:'#f8f9fa',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#c99a00'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-400); c.lineTo(0,-196); c.stroke();
  c.fillStyle='#1b3a6b'; c.strokeStyle='#0b1f3f'; c.lineWidth=4; c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-44,-502); c.quadraticCurveTo(-66,-538,-30,-542); c.quadraticCurveTo(0,-550,30,-542); c.quadraticCurveTo(66,-538,44,-502); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1b3a6b'; c.beginPath(); c.roundRect(-45,-508,90,22,5); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-512,8,0,7); c.fill(); c.fillStyle='#0b1f3f'; c.beginPath(); c.moveTo(-42,-487); c.quadraticCurveTo(0,-466,42,-487); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un marin à terre : marinière et bonnet */
function marinMu45P(c,x,yBas,s,i,o={}){ const m=mineMu45P(i); persoMu45P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#1b3a6b',peau:m.peau,cheveux:m.cheveux,bonnet:'#1c7ed6',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#1c7ed6'; for(let k=0;k<6;k++) c.fillRect(-60,-372+k*28,120,10); c.restore(); }
/* Un VOILIER de côté : (x, yBas) le milieu du dessous de la coque, w ; hv = la hauteur du mât au-dessus de la coque */
function voilierMu45P(c,x,yBas,w,{z=1,coul='#e03131',hv=w*.9,grande=false}={}){ if(z<=0) return; const k=Math.min(1.05,z), h=w*.24; c.save(); c.translate(x,yBas); c.scale(k,k); c.lineJoin='round';
  c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(3,w*.028); c.beginPath(); c.moveTo(0,-h); c.lineTo(0,-h-hv); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=Math.max(2,w*.012);
  c.beginPath(); c.moveTo(w*.03,-h-hv*.97); c.quadraticCurveTo(w*(grande?.5:.36),-h-hv*.45,w*(grande?.46:.4),-h-6); c.lineTo(w*.03,-h-6); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-w*.03,-h-hv*.86); c.quadraticCurveTo(-w*(grande?.44:.3),-h-hv*.4,-w*(grande?.46:.36),-h-6); c.lineTo(-w*.03,-h-6); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(0,-h-hv); c.lineTo(w*.13,-h-hv+w*.05); c.lineTo(0,-h-hv+w*.1); c.closePath(); c.fill(); coqueMu45P(c,w,coul); c.restore(); }
function coqueMu45P(c,w,coul){ const h=w*.24; c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=Math.max(2.5,w*.012); c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.quadraticCurveTo(w*.45,-h*.2,w*.32,0); c.lineTo(-w*.34,0); c.quadraticCurveTo(-w*.46,-h*.3,-w/2,-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-w*.455,-h*.74,w*.91,h*.13); }
/* Un GILET de sauvetage : (x, y) le centre, w */
function giletMu45P(c,x,y,w,z=1){ if(z<=0) return; const k=Math.min(1.06,z)*w/40; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#ff7a1a'; c.strokeStyle='#8a3b00'; c.lineWidth=2; c.beginPath(); c.moveTo(-17,-22); c.lineTo(-8,-22); c.quadraticCurveTo(0,-4,8,-22); c.lineTo(17,-22); c.lineTo(19,22); c.lineTo(-19,22); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.fillRect(-18,0,36,6); c.fillRect(-18.5,11,37,6); c.beginPath(); c.moveTo(0,-9); c.lineTo(0,22); c.stroke(); c.restore(); }
/* Une BOUÉE couronne : (x, y), r */
function boueeMu45P(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.06,z); c.save(); c.lineWidth=r*.52; for(let i=0;i<8;i++){ c.strokeStyle=i%2?'#f8f9fa':'#e03131'; c.beginPath(); c.arc(x,y,r*.7,i*Math.PI/4+.39,(i+1)*Math.PI/4+.4); c.stroke(); } c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r*.96,0,7); c.stroke(); c.beginPath(); c.arc(x,y,r*.44,0,7); c.stroke(); c.restore(); }
/* Un SAC de toile : (x, yBas), w, h ; ouvert en haut, cordon ; ce qu'il contient se peint par-dessus */
function sacMu45P(c,x,yBas,w,h,z=1){ if(z<=0) return; const k=Math.min(1.06,z); c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle='#4c6fa5'; c.strokeStyle='#dbe4ff'; c.lineWidth=4; c.beginPath(); c.moveTo(-w*.46,-h); c.lineTo(w*.46,-h); c.quadraticCurveTo(w*.54,-h*.4,w*.46,0); c.lineTo(-w*.46,0); c.quadraticCurveTo(-w*.54,-h*.4,-w*.46,-h); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* La MER et le ciel ; yS = l'horizon */
function portMu45P(c,T,yS){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff'; for(const [a,b,r] of [[520,70,30],[560,60,40],[606,74,28],[960,110,26],[1000,98,34],[1040,112,24]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } c.fillStyle='#4dabf7'; c.fillRect(-140,yS,1340,400); c.strokeStyle='#a5d8ff'; c.lineWidth=5; c.lineCap='round'; for(let l=0;l<4;l++) for(let i=0;i<9;i++){ const x=-150+((i*160+l*70+T*14)%1400), y=yS+26+l*34; c.beginPath(); c.moveTo(x-24,y); c.quadraticCurveTo(x,y-12,x+24,y); c.stroke(); } }
const BATMu45P=['#e03131','#2b8a3e','#9c36b5','#e8590c'];

FILMS['division-sens']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.7, '01-partager':10.82, '02-grouper':11.21, '03-deux-sens':5.975, '04-question':18.645, '04b-reponse':15.89, '05-question':16.09, '05b-reponse':12.66, '06-appris':10.08, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-sens'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Malo')-.08, tSk=m0('skipper'), tVo=m0('voilier'), tRo=m0('route'), tEq=m0('équipage'), tCo=m0('course');
  const t24=m1('Vingt-quatre'), t4=m1('quatre'), tPa=m1('partage'), t24b=m1('Vingt-quatre',2), tDi=m1('divisé'), t4b=m1('quatre',2), t6=m1('six');
  const tAu=m2('Pour'), t8=m2('huit'), tCb=m2('Combien'), tCh=m2('cherche'), tFo=m2('fois'), t8b=m2('huit',2), t24c=m2('vingt-quatre'), t3=m2('trois');
  const tD1=m3('Combien'), tD2=m3('combien',2), tD3=m3('division');
  const t36Q=mq1('trente-six'), t4Q=mq1('quatre'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), t36=mr1('Trente-six'), tDv=mr1('divisé'), t4r=mr1('quatre'), t9=mr1('neuf'), t4r2=mr1('quatre',2), tFr=mr1('fois'), t9b=mr1('neuf',2), t36b=mr1('trente-six',2), tMu=mr1('multiplie'), t144=mr1('cent'), tPl=mr1('plus'), tEn=mr1('enlève'), t4e=mr1('quatre',3);
  const t42Q=mq2('quarante-deux'), t7Q=mq2('sept'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tCs=mr2('Combien'), t7r=mr2('sept'), t42=mr2('quarante-deux'), t6r=mr2('Six'), tF6=mr2('fois',2), t7s=mr2('sept',2), t42b=mr2('quarante-deux',2), t6s=mr2('six',2), tRe=mr2('remplit'), tSac=mr2('sac'), tAj=mr2('ajoute'), t7a=mr2('sept',3);
  const tA1=mA('Partager'), tA2=mA('Grouper'), tA3=mA('Dans'), rep1=t36-.12, rep2=tCs-.12;
  const va=(T,t,d,a,b)=>{ const u=douxMU((T-t)/d); return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*26]; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'le sens de la division',520,62,62,ORANGE); apprisMu45P(c,T,1,-30,200,['partager :','combien dans chaque part ?'],tA1,{taille:70,coul:'#74c0fc'});
      apprisMu45P(c,T,2,-30,415,['grouper :','combien de parts ?'],tA2,{taille:70}); apprisMu45P(c,T,3,-30,630,[`dans les deux cas${NBSP}: ÷`],tA3,{taille:70,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 42 ÷ 7 = 6 : six sacs de sept bouées */
      for(let g=0;g<6;g++){ const x=5+(g%3)*200, y=126+Math.floor(g/3)*130, t=tCs+.2+g*.42; if(T<t) continue; sacMu45P(c,x,y,186,116,zoom(T,t,.25)); for(let i=0;i<7;i++){ const l=i<4?0:1; boueeMu45P(c,x+(l?(i-5)*44:(i-1.5)*42),y-82+l*46,20,zoom(T,t+.08+i*.04,.2)); } }
      ligneTA(c,T,205,325,[['42',t42],['÷',t42,J],['7',t7r],['=',t6s-.05],['6',t6s,OK]],100,{maxW:550}); ligneTA(c,T,205,440,[['6',t6r],['×',tF6,J],['7',t7s],['=',t42b-.05],['42',t42b]],96,{maxW:550});
      piegeTA(c,T,'A',-54,560,['un seul sac rempli'],R2('A'),tRe,tSac+.3,{taille:54}); piegeTA(c,T,'B',-54,662,['42 + 7 = 49'],R2('B'),tAj,t7a+.4,{taille:58}); }
    else if(T>=q2){ /* 42 bouées, des sacs de 7 */
      ligneTA(c,T,205,64,[['42',t42Q],['÷',t7Q-.15,J],['7',t7Q],['=',tComb2],['?',tComb2+.1,J]],108,{maxW:540});
      placesTA(42,13,205,236,590,208).forEach((p,i)=>{ const t=t42Q+i*.03; if(T>=t) boueeMu45P(c,p.x,p.y,19.5,zoom(T,t,.25)); });
      maloMu45P(c,-20,930,.98,{brasD:[[84,-350],[112,-330]]}); et(c,T,t42Q+.6,'42 bouées',330,398,48,ROSE);
      if(T>=t7Q-.4){ sacMu45P(c,330,600,186,142,zoom(T,t7Q-.4,.3)); if(T>=t7Q) for(let i=0;i<7;i++){ const l=i<4?0:1; boueeMu45P(c,330+(l?(i-5)*44:(i-1.5)*42),600-96+l*50,20,zoom(T,t7Q+i*.05,.2)); } } et(c,T,t7Q+.5,'sacs de 7',330,658,48,BLEU); }
    else if(T>=rep1){ /* 36 ÷ 4 = 9 : les gilets sont distribués un par un */
      for(let b=0;b<4;b++){ const x=-20+b*150; c.save(); c.translate(x,206); coqueMu45P(c,140,BATMu45P[b]); c.restore(); }
      for(let i=0;i<36;i++){ const b=i%4, n=Math.floor(i/4), t=t36+.1+i*.05; if(T>=t) giletMu45P(c,-20+b*150+(n%3-1)*42,148-Math.floor(n/3)*52,36,zoom(T,t,.2)); }
      ligneTA(c,T,205,285,[['36',t36],['÷',tDv,J],['4',t4r],['=',t9-.05],['9',t9,OK]],104,{maxW:550}); ligneTA(c,T,205,405,[['4',t4r2],['×',tFr,J],['9',t9b],['=',t36b-.05],['36',t36b]],96,{maxW:550});
      piegeTA(c,T,'B',-54,540,['36 × 4 = 144'],R1('B'),tMu,tPl,{taille:58}); piegeTA(c,T,'C',-54,650,['36 − 4 = 32'],R1('C'),tEn,t4e+.4,{taille:58}); }
    else if(T>=q1){ /* 36 gilets, 4 bateaux */
      ligneTA(c,T,205,64,[['36',t36Q],['÷',t4Q-.15,J],['4',t4Q],['=',tComb],['?',tComb+.1,J]],108,{maxW:540});
      placesTA(36,12,205,226,588,174).forEach((p,i)=>{ const t=t36Q+i*.03; if(T>=t) giletMu45P(c,p.x,p.y,40,zoom(T,t,.25)); });
      for(let b=0;b<4;b++){ const t=t4Q+b*.12, x=-20+b*150; if(T>=t){ voilierMu45P(c,x,470,138,{z:zoom(T,t,.25),coul:BATMu45P[b],hv:108}); if(T>=tComb) ecrire(c,'?',x+(b%2?0:0),405,72,'#212529'); } }
      maloMu45P(c,-20,1010,.98,{brasD:[[84,-350],[112,-330]]}); et(c,T,t36Q+.6,'36 gilets',345,555,52,ORANGE); et(c,T,t4Q+.5,'4 bateaux',345,656,52,BLEU); }
    else if(T>=l3){ /* deux questions, une seule opération */
      const cadre=(x,t,titre,coul)=>{ if(T<t) return; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.roundRect(x-285,30,570,440,26); c.stroke(); ecrire(c,titre[0],x,82,50,coul); ecrire(c,titre[1],x,144,50,coul); };
      cadre(208,tD1,['combien dans','chaque part ?'],'#74c0fc'); cadre(832,tD2,['combien','de parts ?'],'#ffc078');
      if(T>=tD1) for(let b=0;b<4;b++){ const x=-1+b*139; c.save(); c.translate(x,392); coqueMu45P(c,132,BATMu45P[b]); c.restore(); for(let i=0;i<6;i++) busteMu45P(c,x+(i%3-1)*40,266+Math.floor(i/3)*62,15.5,mineMu45P(b*6+i)); }
      if(T>=tD2) for(let g=0;g<3;g++){ const x=646+g*186; c.save(); c.translate(x,402); coqueMu45P(c,176,BATMu45P[g]); c.restore(); for(let i=0;i<8;i++) busteMu45P(c,x+(i%4-1.5)*42,266+Math.floor(i/4)*62,15.5,mineMu45P(g*8+i)); }
      ligneTA(c,T,208,540,[['24',tD1+.3],['÷',tD1+.4,J],['4',tD1+.5]],96); ligneTA(c,T,832,540,[['24',tD2+.2],['÷',tD2+.3,J],['8',tD2+.4]],96); et(c,T,tD3,'une division',520,652,58,VERT,1); }
    else if(T>=l2){ /* 24 marins, des équipages de 8 */
      const tg=[tCh,tFo,t8b+.1]; for(let g=0;g<3;g++) if(T>=tg[g]+.35){ const x=104+g*416; c.save(); c.translate(x,566); c.scale(Math.min(1,zoom(T,tg[g]+.35,.3)),1); coqueMu45P(c,372,BATMu45P[g]); c.restore(); }
      for(let i=0;i<24;i++){ const col=i%12, l=Math.floor(i/12), g=Math.floor(col/4), a=[-54+col*104.4,l?385:255], b=[104+g*416+(col%4-1.5)*78,l?406:300], u=douxMU((T-tg[g])/.5); busteMu45P(c,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,31,{...mineMu45P(i),z:zoom(T,tAu+i*.03,.25)}); }
      et(c,T,tAu+.5,'24 marins',270,160,50,BLEU); et(c,T,t8,'équipages de 8',770,160,50,ORANGE);
      ligneTA(c,T,520,62,[['24',tCb],['÷',tCb+.15,J],['8',tCb+.3],['=',t3-.05],['3',t3,OK]],110,{maxW:700}); et(c,T,t3+.1,'3 équipages',520,655,60,VERT); }
    else if(T>=l1){ /* 24 marins montent un par un dans 4 bateaux */
      const xb=b=>56+b*309; for(let b=0;b<4;b++){ const t=t4+b*.12; if(T>=t) voilierMu45P(c,xb(b),712,286,{z:zoom(T,t,.3),coul:BATMu45P[b],hv:262,grande:true}); }
      const P=placesTA(24,8,160,236,500,240); for(const vole of [false,true]) for(let i=0;i<24;i++){ const t=t24+i*.03, td=tPa+.1+i*.175; if(T<t||(T>td&&T<td+.45)!==vole) continue; const b=i%4, n=Math.floor(i/4), [x,y]=va(T,td,.45,[P[i].x,P[i].y-14],[xb(b)+(n%3-1)*80,n<3?586:500]); busteMu45P(c,x,y,26,{...mineMu45P(i),z:zoom(T,t,.25)}); }
      for(let b=0;b<4;b++) if(T>=t4+b*.12+.3){ c.save(); c.translate(xb(b),712); coqueMu45P(c,286,BATMu45P[b]); c.restore(); }
      et(c,T,t24+.5,'24 marins',160,52,52,BLEU); et(c,T,t4+.3,'4 bateaux',790,222,52,ORANGE); ligneTA(c,T,790,95,[['24',t24b],['÷',tDi,J],['4',t4b],['=',t6-.05],['6',t6,OK]],124,{maxW:660}); et(c,T,t6+.3,'6 marins par bateau',790,320,52,VERT); }
    else { /* l'accroche : le port de plaisance */
      portMu45P(c,T,360); const b=Math.sin(T*1.3)*4; voilierMu45P(c,330,470+b,190,{coul:'#1c7ed6'}); voilierMu45P(c,680,490-b,250,{coul:'#e03131'}); voilierMu45P(c,1010,480+b,220,{coul:'#2b8a3e'});
      c.fillStyle='#a9713a'; c.fillRect(-140,600,1340,200); c.strokeStyle='#7a4a1e'; c.lineWidth=4; for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(-140+i*98,600); c.lineTo(-170+i*102,800); c.stroke(); } c.beginPath(); c.moveTo(-140,600); c.lineTo(1200,600); c.stroke();
      const g=Math.sin(T*1.8)*8; maloMu45P(c,470,712,1.08,{brasD:[[100,-352],[162,-392+g]]}); marinMu45P(c,745,706,.92,1); marinMu45P(c,882,706,.92,2); marinMu45P(c,1019,706,.92,3);
      et(c,T,finTitre+.08,'Malo',20,62,58,BLEU); et(c,T,tSk,'skipper',55,160,52,VERT); if(T<tCo) et(c,T,T>=tEq?tEq:T>=tRo?tRo:tVo,T>=tEq?'l’équipage':T>=tRo?'la route':'un voilier',74,258,48,ORANGE); else et(c,T,tCo,'la course',74,258,52,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien de gilets',tComb,mq1('de',2),mq1('gilets',2)),ph(`par bateau${NBSP}?`,mq1('par'),mq1('bateau'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['9','neuf'],['144','cent'],['32','trente-deux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`9${NBSP}gilets`,t9)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Combien de sacs${NBSP}?`,tComb2,mq2('de',2),mq2('sacs',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['35','trente-cinq'],['49','quarante-neuf'],['6','six']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`6${NBSP}sacs`,t6s)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t6+.5,'Partager<br>ou grouper');
  return { clips,FIN,titre:"Les équipages du skipper",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
