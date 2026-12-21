/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 47 : « Les plateaux de la cheffe de cuisine » (micro division_posee), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-posee-paysage.json.
   Fatou, cheffe de cuisine. 84 ÷ 4 = 21 ; 96 ÷ 6 = 16 (3 dizaines cassées en 30 unités, + 6 = 36).
   Q1 : 72 ÷ 3 = 24 ; A 24, B 20, C 216 → A. Q2 : 85 ÷ 5 = 17 ; A 16, B 17, C 11 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu47P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu47P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu47P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Fatou, la cheffe : veste blanche à boutons, foulard rouge, toque */
function fatouMu47P(c,x,yBas,s,{cuillere=null,...o}={}){ persoMu47P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#495057',foulard:'#e03131',peau:'#6b3f1d',cheveux:'#1a1008',coupe:'chignon',...o}); c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#212529'; for(const k of [-352,-312,-272]) for(const g of [-18,18]){ c.beginPath(); c.arc(g,k,6,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-38,-498); c.lineTo(-38,-548); c.quadraticCurveTo(-78,-560,-62,-596); c.quadraticCurveTo(-46,-628,-14,-612); c.quadraticCurveTo(6,-640,30,-614); c.quadraticCurveTo(66,-622,68,-588); c.quadraticCurveTo(72,-556,38,-548); c.lineTo(38,-498); c.closePath(); c.fill(); c.stroke();
  if(cuillere){ c.strokeStyle='#8a5a2b'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(cuillere[0],cuillere[1]+30); c.lineTo(cuillere[0]-14,cuillere[1]-52); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(cuillere[0]-18,cuillere[1]-72,15,24,-.15,0,7); c.fill(); } c.restore(); }
/* Une BROCHETTE couchée : (x, y) le centre, w */
function brochetteMu47P(c,x,y,w){ c.save(); c.strokeStyle='#e9c46a'; c.lineWidth=w*.05; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.stroke(); ['#a0522d','#e03131','#a0522d','#69b34c','#a0522d'].forEach((k,i)=>{ c.fillStyle=k; c.beginPath(); c.roundRect(x-w*.34+i*w*.14,y-w*.075,w*.12,w*.15,w*.03); c.fill(); }); c.restore(); }
/* Un PLATEAU vide ou garni, vu de dessus : (x, y) le centre, w, h ; dizaines et unités : des paquets de dix (barres) et des pièces ; txt au milieu */
function plateauMu47P(c,x,y,w,h,{z=1,coul='#ced4da',txt='',coulT='#212529',taille=null}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.24); c.fill(); c.stroke(); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2+9,-h/2+9,w-18,h-18,h*.18); c.stroke(); if(txt!=='') ecrire(c,String(txt),0,2,taille||h*.62,coulT); c.restore(); }
/* Une ASSIETTE ronde : (x, y), r, et un nombre dedans */
function assietteMu47P(c,x,y,r,txt='',z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.strokeStyle='#ffa94d'; c.lineWidth=r*.08; c.beginPath(); c.arc(0,0,r*.8,0,7); c.stroke(); if(txt!=='') ecrire(c,String(txt),0,2,r*.9,'#212529'); c.restore(); }
/* Une CASSEROLE vue de côté : (x, yBas), w ; fumée si T est donné */
function casseroleMu47P(c,x,yBas,w,{z=1,coul='#adb5bd',fumee=null,manche=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z); c.scale(k,k); const h=w*.56;
  if(fumee!=null){ c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=w*.05; c.lineCap='round'; for(const d of [-.2,.05,.28]){ c.beginPath(); for(let i=0;i<=10;i++){ const yy=-h-8-i*w*.045, xx=d*w+Math.sin(fumee*1.6+i*.6+d*9)*w*.04; i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } }
  c.strokeStyle='#212529'; c.lineWidth=w*.1; c.lineCap='round'; c.beginPath(); c.moveTo(manche*w*.48,-h*.72); c.lineTo(manche*w*.86,-h*.8); c.stroke(); c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,[4,4,w*.12,w*.12]); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-w*.54,-h-6,w*1.08,14,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(-w*.36,-h*.8,w*.07,h*.55); c.restore(); }
/* n petites BOULES (boulettes ou tomates) rangées en lignes de parLigne ; x0, y0 = la première */
function boulesMu47P(c,T,t,x0,y0,n,parLigne,pas,r,coul,bord,queue=false,v=.02){ for(let i=0;i<n;i++){ const ti=t+i*v; if(T<ti) return; const x=x0+(i%parLigne)*pas, y=y0+Math.floor(i/parLigne)*pas; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r*Math.min(1.08,zoom(T,ti,.2)),0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.2,0,7); c.fill(); if(queue){ c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.moveTo(x-r*.3,y-r*1.05); c.lineTo(x,y-r*.7); c.lineTo(x+r*.35,y-r*1.05); c.stroke(); } } }
/* La CUISINE du grand restaurant */
function cuisineMu47P(c,T){ c.fillStyle='#e6f4f1'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#c3e0da'; c.lineWidth=3; for(let x=-140;x<1200;x+=78){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,498); c.stroke(); } for(const y of [-40,38,116,194,272,350,428,498]){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); } c.fillStyle='#868e96'; c.beginPath(); c.moveTo(640,-60); c.lineTo(700,100); c.lineTo(1080,100); c.lineTo(1140,-60); c.closePath(); c.fill(); }
function planMu47P(c){ c.fillStyle='#b08968'; c.strokeStyle='#5c4430'; c.lineWidth=5; c.beginPath(); c.roundRect(-160,500,450,320,10); c.fill(); c.stroke(); c.fillStyle='#ddb892'; c.beginPath(); c.roundRect(-160,484,466,34,8); c.fill(); c.stroke(); for(const x of [-85,98]){ c.fillStyle='#c49a6c'; c.beginPath(); c.roundRect(x,546,165,240,10); c.fill(); c.stroke(); } c.fillStyle='#5c4430'; for(const x of [58,120]){ c.beginPath(); c.arc(x,640,9,0,7); c.fill(); } }
/* Une assiette garnie POSÉE à plat, vue presque de côté : (x, yBas) */
function assiettePoseeMu47P(c,x,yBas,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z); c.scale(k,k); c.strokeStyle='#495057'; c.lineWidth=4; c.fillStyle='#dee2e6'; c.beginPath(); c.moveTo(-128,-30); c.quadraticCurveTo(-90,0,-50,0); c.lineTo(50,0); c.quadraticCurveTo(90,0,128,-30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-32,130,25,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#ffa94d'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-32,106,17,0,0,7); c.stroke();
  c.strokeStyle='#6b3410'; c.lineWidth=3; c.fillStyle='#a0522d'; c.beginPath(); c.ellipse(-30,-48,50,22,-.08,0,7); c.fill(); c.stroke(); c.strokeStyle='#3f7d20'; c.fillStyle='#69b34c'; for(const [a,b] of [[42,-42],[70,-40],[56,-60]]){ c.beginPath(); c.arc(a,b,15,0,7); c.fill(); c.stroke(); } c.restore(); }
function fourneauMu47P(c,T){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(560,470,640,330,12); c.fill(); c.stroke(); c.fillStyle='#212529'; c.fillRect(560,470,640,20); for(let i=0;i<5;i++){ c.fillStyle='#ced4da'; c.beginPath(); c.arc(640+i*96,532,17,0,7); c.fill(); } c.fillStyle='#212529'; c.beginPath(); c.roundRect(640,580,420,170,14); c.fill(); casseroleMu47P(c,715,470,160,{fumee:T,manche:-.5}); casseroleMu47P(c,960,470,210,{coul:'#c9713f',fumee:T+2,manche:.7}); }
/* un pas à pas à côté de la potence : la petite phrase du moment */

FILMS['division-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.74, '01-potence':11.16, '02-unites':11.335, '03-casser':19.7, '04-question':17.97, '04b-reponse':19.39, '05-question':17.86, '05b-reponse':22.97, '06-appris':11.91, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Fatou')-.08, tCh=m0('cheffe'), tPl=m0('plats'), tVe=m0('vérifie');
  const t84=m1('Quatre-vingt-quatre'), t4=m1('quatre'), tPo=m1('pose'), tDi=m1('dizaines'), t8=m1('huit'), tPar=m1('par'), t2=m1('deux');
  const t4u=m2('quatre'), tDu=m2('divisé'), t1u=m2('un'), t21=m2('Vingt'), tVer=m2('vérifie'), t4v=m2('quatre',3), tFv=m2('fois'), t21v=m2('vingt',2), t84v=m2('quatre-vingt-quatre');
  const t96=m3('Quatre-vingt-seize'), t6a=m3('six'), t9=m3('Neuf'), tPa=m3('par'), t1d=m3('une'), tRe=m3('reste'), t3d=m3('trois'), tCa=m3('casse'), t30=m3('trente'), tPs=m3('plus'), t6u=m3('six',3), t36=m3('trente-six'), t36b=m3('Trente-six',2), tPb=m3('par',2), t6q=m3('six',5), t16=m3('Seize');
  const t72Q=mq1('soixante-douze'), t3Q=mq1('trois'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), t7=mr1('Sept'), tP3=mr1('par'), t2d=mr1('deux'), tR1=mr1('reste'), t1r=mr1('une'), tCa1=mr1('casse'), t10=mr1('dix'), tp1=mr1('plus'), t2u=mr1('deux',2), t12=mr1('douze'), t12b=mr1('Douze',2), t4q=mr1('quatre'), t24=mr1('Vingt-quatre'), tOu=mr1('oublie'), tRe2=mr1('reste',2), tMu=mr1('multiplie');
  const t85Q=mq2('quatre-vingt-cinq'), t5Q=mq2('cinq'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), t8r=mr2('Huit'), tP5=mr2('par'), t1q=mr2('une'), tR3=mr2('trois'), t30b=mr2('Trente'), tp2=mr2('plus'), t5u=mr2('cinq',2), t35=mr2('trente-cinq'), t35b=mr2('Trente-cinq',2), t7q=mr2('sept'), t17=mr2('Dix-sept'), tOu2=mr2('oublie'), t30c=mr2('trente',2), tOu3=mr2('oublie',2), tR4=mr2('restent');
  const tA1=mA('partage'), tA2=mA('dizaines',2), tA3=mA('vérifie'), tA3b=mA('trois'), rep1=t7-.12, rep2=t8r-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'la division posée',520,62,62,ORANGE); apprisMu47P(c,T,1,-30,205,[`je partage d'abord les dizaines`],tA1,{taille:66,coul:'#74c0fc'});
      apprisMu47P(c,T,2,-30,345,['les dizaines qui restent :','je les casse en unités'],tA2,{taille:66});
      apprisMu47P(c,T,3,-30,580,T>=tA3b?[`je vérifie${NBSP}: 3 × 24 = 72`]:['je vérifie'],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 85 ÷ 5 = 17 */
      potenceMU(c,T,60,80,{div:'85',par:'5',tDiv:0,tPar:0,taille:128,quot:[['1',t1q],['7',t7q]],lignes:[[['3',0,tR3],['5',1,t5u,CRAIE.ret,true]],[['0',1,t7q+.5]]],rond:[[0,0,0,t8r,t1q+.4],[0,1,1,t35b,t7q+.4]]});
      if(T>=t30b&&T<t35b) et(c,T,t30b,T>=t35?'30 + 5 = 35':T>=t5u?'30 + 5':'3 dizaines = 30',320,395,42,ORANGE); if(T>=t35b&&T<t17) et(c,T,t35b,T>=t7q?'35 ÷ 5 = 7':'35 ÷ 5',330,395,48,ORANGE); if(T>=t17) et(c,T,t17,'17 tomates',330,395,54,VERT);
      piegeTA(c,T,'A',-54,560,['30 au lieu de 35'],R2('A'),tOu2,t30c+.4,{taille:54}); piegeTA(c,T,'C',-54,660,['3 dizaines oubliées'],R2('C'),tOu3,tR4,{taille:50}); }
    else if(T>=q2){ /* 85 tomates cerises sur 5 assiettes */
      potenceMU(c,T,175,80,{div:'85',par:'5',tDiv:t85Q,tPar:t5Q,taille:122,bas:.4});
      boulesMu47P(c,T,t85Q+.1,-62,250,85,20,28.2,11,'#e03131','#8f1d1d',true,.012); for(let i=0;i<5;i++){ const t=t5Q+i*.1; if(T>=t) assietteMu47P(c,-34+i*120,472,54,T>=tComb2?'?':'',zoom(T,t,.25)); }
      et(c,T,t85Q+.6,'85 tomates cerises',205,580,48,ROSE); et(c,T,t5Q+.5,'5 assiettes',205,668,48,BLEU); }
    else if(T>=rep1){ /* 72 ÷ 3 = 24 */
      potenceMU(c,T,60,80,{div:'72',par:'3',tDiv:0,tPar:0,taille:128,quot:[['2',t2d],['4',t4q]],lignes:[[['1',0,t1r],['2',1,t2u,CRAIE.ret,true]],[['0',1,t4q+.5]]],rond:[[0,0,0,t7,t2d+.4],[0,1,1,t12b,t4q+.4]]});
      if(T>=t10&&T<t12b) et(c,T,t10,T>=t12?'10 + 2 = 12':T>=t2u?'10 + 2':'1 dizaine = 10',320,395,44,ORANGE); if(T>=t12b&&T<t24) et(c,T,t12b,T>=t4q?'12 ÷ 3 = 4':'12 ÷ 3',330,395,48,ORANGE); if(T>=t24) et(c,T,t24,'3 × 24 = 72',325,395,52,VERT);
      piegeTA(c,T,'B',-54,560,['dizaine oubliée'],R1('B'),tOu,tRe2,{taille:54}); piegeTA(c,T,'C',-54,660,['72 × 3 = 216'],R1('C'),tMu-.1,tMu+.4,{taille:54}); }
    else if(T>=q1){ /* 72 boulettes dans 3 casseroles */
      potenceMU(c,T,175,80,{div:'72',par:'3',tDiv:t72Q,tPar:t3Q,taille:122,bas:.4});
      boulesMu47P(c,T,t72Q+.1,-58,268,72,18,31.5,13,'#a0522d','#5c2d12',false,.012); for(let i=0;i<3;i++){ const t=t3Q+i*.14; if(T>=t){ casseroleMu47P(c,8+i*186,510,124,{z:zoom(T,t,.25),manche:1}); if(T>=tComb) ecrire(c,'?',8+i*186,477,62,'#212529'); } }
      et(c,T,t72Q+.6,'72 boulettes',205,573,52,ROSE); et(c,T,t3Q+.5,'3 casseroles',205,664,52,BLEU); }
    else if(T>=l3){ /* 96 nems pour 6 assiettes */
      potenceMU(c,T,110,125,{div:'96',par:'6',tDiv:t96,tPar:t6a,taille:170,quot:[['1',t1d],['6',t6q]],lignes:[[['3',0,t3d],['6',1,t6u,CRAIE.ret,true]],[['0',1,t6q+.5]]],rond:[[0,0,0,t9,t1d+.4],[0,1,1,t36b,t6q+.4]]});
      et(c,T,t96+.5,'96 nems, 6 assiettes',800,62,48,BLEU);
      if(T>=t9){ ecrire(c,'9 dizaines ÷ 6',800,170,64,'#74c0fc'); if(T>=t1d) ecrire(c,T>=t3d?'1 dizaine, reste 3 dizaines':'1 dizaine',820,250,T>=t3d?44:60,B); }
      if(T>=tCa) et(c,T,tCa,'je casse les 3 dizaines',800,348,48,ORANGE); if(T>=t30) ligneTA(c,T,800,446,[['30',t30,CRAIE.ret],['+',tPs,J],['6',t6u],['=',t36-.05],['36',t36,CRAIE.ret]],82,{maxW:600});
      ligneTA(c,T,800,556,[['36',t36b,CRAIE.ret],['÷',tPb-.3,J],['6',tPb+.15],['=',t6q-.05],['6',t6q,OK]],82,{maxW:600}); et(c,T,t16,'16 nems par assiette',800,664,54,VERT); }
    else if(T>=l1){ /* 84 brochettes sur 4 plateaux */
      potenceMU(c,T,110,125,{div:'84',par:'4',tDiv:tPo,tPar:tPo+.3,taille:170,quot:[['2',t2],['1',t1u]],lignes:[[['0',0,t2+.6,CRAIE.gris],['4',1,t4u,CRAIE.ret,true]],[['0',1,t1u+.5]]],rond:[[0,0,0,t8,t2+.4],[1,1,1,tDu,t1u+.4]]});
      et(c,T,t84,'84 brochettes',800,62,54,BLEU); if(T>=t84) brochetteMu47P(c,800,150,330);
      for(let i=0;i<4;i++){ const t=t4+i*.12; if(T>=t) plateauMu47P(c,680+(i%2)*240,268+Math.floor(i/2)*134,216,112,{z:zoom(T,t,.25),txt:T>=t21?'21':T>=t2?'20':'',taille:62}); }
      if(T<l2){ if(T>=tDi&&T<t8) et(c,T,tDi,'d’abord les dizaines',800,520,50,ORANGE); if(T>=t8) ligneTA(c,T,800,520,[['8 dizaines',t8],['÷',tPar-.35,J],['4',tPar+.15]],64,{maxW:620}); if(T>=t2) ecrire(c,'2 dizaines',800,615,68*Math.min(1.06,zoom(T,t2,.3)),OK); }
      else { if(T<tVer) ligneTA(c,T,800,520,[['4 unités',t4u],['÷',tDu+.1,J],['4',tDu+.45],['=',t1u-.05],['1',t1u,OK]],70,{maxW:620}); et(c,T,t21,'21 par plateau',800,622,54,VERT); if(T>=tVer) ligneTA(c,T,800,520,[['4',t4v],['×',tFv,J],['21',t21v],['=',t84v-.05],['84',t84v,OK]],92,{maxW:620}); } }
    else { /* l'accroche : la cuisine */
      cuisineMu47P(c,T); const g=Math.sin(T*1.6)*5; fatouMu47P(c,440,790,1.18,{brasD:[[104,-300],[122,-372+g]],cuillere:[122,-372+g]}); planMu47P(c); fourneauMu47P(c,T);
      et(c,T,finTitre+.08,'Fatou',30,62,58,BLEU); et(c,T,tCh,'cheffe de cuisine',135,160,48,VERT); if(T<tVe) et(c,T,tPl,'elle invente les plats',112,256,36,ORANGE); else et(c,T,tVe,'chaque assiette',120,256,44,ROSE); if(T>=tVe) assiettePoseeMu47P(c,95,500,zoom(T,tVe,.4)); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',tComb),ph(`par casserole${NBSP}?`,mq1('par'),mq1('casserole'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['24','vingt-quatre'],['20','vingt'],['216','deux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`24${NBSP}boulettes`,t24)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien',tComb2),ph(`par assiette${NBSP}?`,mq2('par'),mq2('assiette'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['16','seize'],['17','dix-sept'],['11','onze']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`17${NBSP}tomates`,t17)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t36+.3,'Poser une<br>division');
  return { clips,FIN,titre:"Les plateaux de la cheffe de cuisine",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
