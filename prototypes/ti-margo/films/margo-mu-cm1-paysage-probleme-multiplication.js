/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 42 : « Les musiciens du chef d'orchestre » (micro multiplication_probleme), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-probleme-multiplication-paysage.json.
   Karim, chef d'orchestre. 7 rangées de 9 chaises = 63 ; 12 violonistes, 8 pages chacun = 96 ; « Il faut 96 pages. »
   Q1 : 6 classeurs de 14 partitions ; A 20, B 84, C 8 → B. Q2 : 9 €, 6 fois plus cher ; A 15 €, B 63 €, C 54 € → C.
   Pendant les questions, le signe « × » n'est PAS écrit : c'est à l'élève de choisir l'opération.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu42P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu42P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu42P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu42P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu42P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu42P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu42P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu42P(i) */
const mineMu42P=i=>({haut:HAUTSMu42P[(i*3)%7],peau:PEAUXMu42P[(i*2)%5],cheveux:CHEVMu42P[(i*4+1)%5]});
/* Karim, le chef d'orchestre : habit noir, chemise blanche, nœud papillon, baguette dans la main droite */
function karimMu42P(c,T,x,yBas,s,o={}){ const g=Math.sin(T*2.6), mx=128+g*8, my=-412+g*16; persoMu42P(c,x,yBas,s,{haut:'#343a40',bas:'#212529',peau:'#a8672f',cheveux:'#1a1008',brasD:[[110,-352],[mx,my]],...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-26,-405); c.lineTo(26,-405); c.lineTo(20,-270); c.lineTo(0,-240); c.lineTo(-20,-270); c.closePath(); c.fill(); c.fillStyle='#212529'; for(const k of [-352,-318,-284]){ c.beginPath(); c.arc(0,k,4,0,7); c.fill(); } c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-27,-404); c.lineTo(-40,-340); c.lineTo(-4,-238); c.moveTo(27,-404); c.lineTo(40,-340); c.lineTo(4,-238); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(0,-396); c.lineTo(-24,-409); c.lineTo(-24,-383); c.closePath(); c.moveTo(0,-396); c.lineTo(24,-409); c.lineTo(24,-383); c.closePath(); c.fill(); c.beginPath(); c.arc(0,-396,6,0,7); c.fill(); if(!o.brasD){ c.strokeStyle='#fff'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(mx,my); c.lineTo(mx-52+g*10,my-104); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(mx,my+3,9,0,7); c.fill(); } c.restore(); }
/* Une CHAISE de côté : (x, yBas), h */
function chaiseMu42P(c,x,yBas,h,z=1){ if(z<=0) return; const k=Math.min(1.08,z)*h/60; c.save(); c.translate(x,yBas); c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#ffa94d'; c.lineWidth=6; c.beginPath(); c.moveTo(-15,-1); c.lineTo(-15,-58); c.moveTo(-15,-28); c.lineTo(16,-28); c.lineTo(16,-1); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-14,-37,33,11,5); c.fill(); c.beginPath(); c.roundRect(-21,-60,11,25,4); c.fill(); c.restore(); }
/* Un VIOLON : (x, y) le centre, h ; a = l'inclinaison */
function violonMu42P(c,x,y,h,a=0){ c.save(); c.translate(x,y); c.rotate(a); const k=h/200; c.scale(k,k); c.strokeStyle='#5c2d12'; c.lineWidth=5; c.fillStyle='#343a40'; c.fillRect(-7,-104,14,96); c.beginPath(); c.arc(0,-104,11,0,7); c.fill(); c.fillStyle='#c9713f'; c.beginPath(); c.moveTo(0,-34); c.bezierCurveTo(46,-36,44,6,26,18); c.bezierCurveTo(24,30,56,36,48,68); c.bezierCurveTo(42,100,-42,100,-48,68); c.bezierCurveTo(-56,36,-24,30,-26,18); c.bezierCurveTo(-44,6,-46,-36,0,-34); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.fillRect(-6,-34,12,58); c.fillRect(-10,52,20,28); c.strokeStyle='#f8f9fa'; c.lineWidth=2.5; for(const g of [-4,0,4]){ c.beginPath(); c.moveTo(g,-90); c.lineTo(g,56); c.stroke(); } c.restore(); }
/* Un PUPITRE et sa partition : (x, yBas), h */
function pupitreMu42P(c,x,yBas,h,z=1){ if(z<=0) return; const k=Math.min(1.06,z)*h/300; c.save(); c.translate(x,yBas); c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#ced4da'; c.lineWidth=11; c.beginPath(); c.moveTo(0,-150); c.lineTo(0,-46); c.moveTo(0,-50); c.lineTo(-58,-4); c.moveTo(0,-50); c.lineTo(58,-4); c.stroke(); c.fillStyle='#495057'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(-104,-292); c.lineTo(104,-292); c.lineTo(116,-150); c.lineTo(-116,-150); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-84,-284); c.lineTo(84,-284); c.lineTo(94,-164); c.lineTo(-94,-164); c.closePath(); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=3; for(const y of [-262,-228,-194]) for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-76,y+i*8); c.lineTo(76,y+i*8); c.stroke(); } c.fillStyle='#212529'; for(const [a,b] of [[-52,-252],[-14,-258],[30,-250],[-40,-216],[8,-222],[50,-214],[-24,-184],[24,-188]]){ c.beginPath(); c.ellipse(a,b,8,6,-.3,0,7); c.fill(); } c.restore(); }
/* Un CLASSEUR debout, vu du dos : (x, yBas), w ; txt = le nombre de partitions */
function classeurMu42P(c,x,yBas,w,txt,coul,z=1){ if(z<=0) return; const k=Math.min(1.06,z), h=w*.98; c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle='#fff'; c.fillRect(-w*.36,-h-w*.07,w*.72,w*.2); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,9); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.36,-h*.86,w*.72,h*.5,7); c.fill(); if(txt!=='') ecrire(c,String(txt),0,-h*.6,w*.4,'#212529'); c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.arc(0,-h*.19,w*.09,0,7); c.stroke(); c.restore(); }
/* Une feuille de PARTITION avec un nombre : (x, y) le centre, w */
function pageMu42P(c,x,y,w,txt){ const h=w*1.2; c.save(); c.translate(x,y); c.fillStyle='#ced4da'; c.fillRect(-w/2+7,-h/2-6,w,h); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.rect(-w/2,-h/2,w,h); c.fill(); c.stroke(); ecrire(c,String(txt),0,2,w*.86,'#c2255c'); c.restore(); }
/* La SALLE de concert */
function concertMu42P(c){ c.fillStyle='#5b1a2e'; c.fillRect(-140,-60,1340,640); for(let i=0;i<14;i++){ c.fillStyle=i%2?'#a61e4d':'#8a1941'; c.beginPath(); c.moveTo(-140+i*100,-60); c.lineTo(-40+i*100,-60); c.lineTo(-48+i*100,470); c.quadraticCurveTo(-90+i*100,486,-132+i*100,470); c.closePath(); c.fill(); } c.fillStyle='#d9a066'; c.fillRect(-140,470,1340,340); c.strokeStyle='rgba(90,45,18,.35)'; c.lineWidth=4; for(let i=0;i<9;i++){ c.beginPath(); c.moveTo(-140+i*165,470); c.lineTo(-300+i*205,800); c.stroke(); } }
/* Un MUSICIEN assis, de face, qui tient son violon, avec son pupitre à côté */
function musicienMu42P(c,T,x,yBas,s,i){ const m=mineMu42P(i); chaiseMu42P(c,x-34*s,yBas,150*s); persoMu42P(c,x,yBas+40*s,s*.62,{haut:'#212529',bas:'#212529',peau:m.peau,cheveux:m.cheveux,coupe:i%2?'long':'court',brasG:[[-92,-300],[-26,-332]],brasD:[[96,-330],[60,-378]]}); violonMu42P(c,x+14*s,yBas-190*s,104*s,.95); }

FILMS['probleme-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.44, '01-groupes':13.415, '02-chacun':11.585, '03-phrase':4.91, '04-question':18.615, '04b-reponse':15.88, '05-question':19.035, '05b-reponse':13.34, '06-appris':9.98, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-multiplication'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Karim')-.08, tCh=m0('chef'), tRy=m0('rythme'), tAv=m0('Avant'), tC0=m0('chaises'), tP0=m0('pupitres'), tPa0=m0('partitions');
  const t7=m1('Sept'), t9=m1('neuf'), tAj=m1('neuf',2), tGr=m1('groupes'), tMu=m1('multiplication'), t7b=m1('Sept',3), tf=m1('fois',2), t9b=m1('neuf',3), t63=m1('soixante-trois');
  const t12=m2('Douze'), t8=m2('huit'), tCh1=m2('chacun'), tMe=m2('même'), tGr2=m2('groupes'), t12b=m2('Douze',2), tf2=m2('fois'), t8b=m2('huit',2), t96=m2('quatre-vingt-seize');
  const tPh=m3('phrase'), tIl=m3('il'), tFa=m3('faut'), t96b=m3('quatre-vingt-seize'), tPg=m3('pages');
  const t6Q=mq1('six'), t14Q=mq1('quatorze'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), rG=mr1('Six'), r14=mr1('quatorze'), a6=mr1('six',2), af=mr1('fois'), a10=mr1('dix'), a60=mr1('soixante'), b6=mr1('six',3), bf=mr1('fois',2), b4=mr1('quatre'), b24=mr1('vingt-quatre'), t84=mr1('Quatre-vingt-quatre'), tAd=mr1('additionne'), tSo=mr1('soustrait');
  const tBa=mq2('baguette'), t9Q=mq2('neuf'), tPu=mq2('pupitre'), t6F=mq2('six'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), s6=mr2('Six'), s9=mr2('neuf'), sf=mr2('fois',2), s6b=mr2('six',2), t54=mr2('cinquante-quatre'), tAj2=mr2('ajoute'), tDe=mr2('plus',2), tDo=mr2('donne'), tDx=mr2('deux');
  const tA1=mA('groupes'), tA2=mA('Chacun'), tA2b=mA('fois'), tA3=mA('finis'), rep1=rG-.12, rep2=s6-.12;
  const CL=['#1c7ed6','#e03131','#2b8a3e','#e67700','#9c36b5','#0b7285'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un problème de multiplication',520,62,54,ORANGE); apprisMu42P(c,T,1,-30,215,[`des groupes égaux${NBSP}: ×`],tA1,{taille:78,coul:'#74c0fc'});
      apprisMu42P(c,T,2,-30,390,[T>=tA2b?`chacun, fois plus${NBSP}: je multiplie`:'chacun'],tA2,{taille:62}); apprisMu42P(c,T,3,-30,565,['je finis par une phrase'],tA3,{taille:72,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 6 fois plus cher : 9 × 6 = 54 */
      const b=(x,y,t,k)=>{ if(T<t) return; c.fillStyle=k; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,84,66,8); c.fill(); c.stroke(); ecrire(c,'9',x+42,y+35,52,'#fff'); };
      ecrire(c,'baguette',150,66,46,'#74c0fc','left'); b(-60,32,rep2,'#1c7ed6'); for(let i=0;i<6;i++) b(-60+i*91,128,s6+i*.13,'#e67700'); et(c,T,s6+.9,`pupitre${NBSP}: 6 fois plus`,205,250,46,ORANGE);
      ligneTA(c,T,205,372,[['9',s9],['×',sf,J],['6',s6b],['=',t54-.05],[`54${NBSP}€`,t54,OK]],116,{maxW:550});
      piegeTA(c,T,'A',-54,505,['9 + 6 = 15','6 euros de plus'],R2('A'),tAj2,tDe+.3,{taille:50}); piegeTA(c,T,'B',-54,645,['9 + 54 = 63','les deux ensemble'],R2('B'),tDo,tDx+.3,{taille:50}); }
    else if(T>=q2){ /* une baguette 9 €, un pupitre 6 fois plus cher */
      if(T>=tBa){ const k=Math.min(1,zoom(T,tBa,.3)); c.save(); c.strokeStyle='#fff'; c.lineWidth=11*k; c.lineCap='round'; c.beginPath(); c.moveTo(-60,140); c.lineTo(130,44); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(-62,141,24*k,13*k,-.46,0,7); c.fill(); c.restore(); } et(c,T,tBa+.15,'baguette',36,212,46,BLEU); et(c,T,t9Q,`9${NBSP}€`,32,312,66,VERT);
      if(T>=tPu) pupitreMu42P(c,350,264,250,zoom(T,tPu,.3)); et(c,T,tPu+.15,'pupitre',350,318,46,BLEU); et(c,T,t6F,'6 fois plus cher',318,420,48,ORANGE,1); if(T>=tComb2) et(c,T,tComb2,`?${NBSP}€`,372,560,84,ROSE); karimMu42P(c,T,14,1050,1,{brasG:[[-84,-350],[-82,-408]]}); }
    else if(T>=rep1){ /* 6 groupes de 14 */
      for(let i=0;i<6;i++) classeurMu42P(c,-46+i*100,92,80,14,CL[i],1); et(c,T,rG,T>=r14?'6 groupes égaux de 14':'6 groupes égaux',205,142,42,ORANGE);
      ligneTA(c,T,205,240,[['6',a6],['×',af,J],['10',a10],['=',a60-.05],['60',a60]],96,{maxW:550}); ligneTA(c,T,205,345,[['6',b6],['×',bf,J],['4',b4],['=',b24-.05],['24',b24]],96,{maxW:550}); ligneTA(c,T,205,462,[['6',t84-.6],['×',t84-.5,J],['14',t84-.4],['=',t84-.05],['84',t84,OK]],112,{maxW:550});
      piegeTA(c,T,'A',-54,582,['6 + 14 = 20'],R1('A'),tAd,tAd+.7,{taille:58}); piegeTA(c,T,'C',-54,674,['14 − 6 = 8'],R1('C'),tSo,tSo+.6,{taille:58}); }
    else if(T>=q1){ /* 6 classeurs de 14 partitions */
      if(T<t6Q) pupitreMu42P(c,205,500,400); for(let i=0;i<6;i++){ const t=t6Q+i*.1; if(T>=t) classeurMu42P(c,26+(i%3)*180,180+Math.floor(i/3)*180,146,T>=t14Q?14:'',CL[i],zoom(T,t,.25)); }
      et(c,T,t6Q+.7,'6 classeurs',346,440,50,BLEU); et(c,T,t14Q+.3,'14 partitions',346,540,44,ORANGE); et(c,T,mq1('chaque')-.1,'dans chaque',346,640,44,ORANGE); karimMu42P(c,T,14,1050,1,{brasG:[[-84,-350],[-82,-408]]}); }
    else if(T>=l3){ /* la phrase-réponse */
      ligneTA(c,T,520,90,[['12',l3-1],['×',l3-1,J],['8',l3-1],['=',l3-1],['96',l3-1,OK]],120); et(c,T,tPh,'la phrase-réponse',520,235,58,ORANGE); if(T>=tIl){ c.fillStyle='rgba(255,255,255,.1)'; c.beginPath(); c.roundRect(212,320,900,190,30); c.fill(); } ligneTA(c,T,662,415,[['Il',tIl],['faut',tFa],['96',t96b,OK],['pages.',tPg]],138,{maxW:840}); karimMu42P(c,T,36,1010,1.08,{brasG:[[-98,-350],[-92,-408]]}); }
    else if(T>=l2){ /* 12 violonistes, 8 pages chacun */
      for(let i=0;i<12;i++){ const x=-16+(i%4)*152, y=66+Math.floor(i/4)*236, t=t12+i*.06; if(T<t) continue; busteMu42P(c,x-6,y,31,{...mineMu42P(i),haut:'#495057',z:zoom(T,t,.25)}); violonMu42P(c,x+46,y+34,88,.5); const tp=(T<tCh1?t8:t8)+i*.05; if(T>=tp) pageMu42P(c,x-6,y+118,54,8); }
      et(c,T,t12+.6,'12 violonistes',835,66,56,BLEU); et(c,T,t8+.3,'8 pages',835,170,56,ROSE); et(c,T,tCh1,`chacun${NBSP}!`,835,276,66,ORANGE,1); et(c,T,tGr2,'des groupes égaux',835,392,52,VERT); ligneTA(c,T,828,550,[['12',t12b],['×',tf2,J],['8',t8b],['=',t96-.05],['96',t96,OK]],122,{maxW:570}); }
    else if(T>=l1){ /* 7 rangées de 9 chaises */
      for(let l=0;l<7;l++){ const t=t7+l*.12; if(T<t) break; for(let i=0;i<9;i++) if(i===0||T>=t9) chaiseMu42P(c,-46+i*62,96+l*96,66,i?zoom(T,t9+i*.04+l*.02,.25):zoom(T,t,.25)); if(T>=tGr){ c.strokeStyle='#74c0fc'; c.lineWidth=5; c.beginPath(); c.roundRect(-82,22+l*96,568,86,18); c.stroke(); } }
      et(c,T,t7+.5,'7 rangées',810,66,56,BLEU); et(c,T,t9+.2,'de 9 chaises',810,166,56,ORANGE); ligneTA(c,T,810,285,[0,1,2,3,4,5,6].flatMap(i=>[...(i?[['+',tAj+i*.16,J]]:[]),['9',tAj+i*.16]]),80,{maxW:610});
      et(c,T,tGr,'des groupes égaux',810,395,52,VERT); if(T>=tMu) ligneTA(c,T,810,520,[['7',t7b],['×',tMu,J],['9',t9b],['=',t63-.05],['63',t63,OK]],130,{maxW:600}); et(c,T,t63+.6,'63 chaises',810,655,60,VERT); }
    else { /* l'accroche : la salle de concert */
      concertMu42P(c); musicienMu42P(c,T,690,520,.94,1); musicienMu42P(c,T,880,520,.94,2); musicienMu42P(c,T,1070,520,.94,3); pupitreMu42P(c,785,560,160); pupitreMu42P(c,976,560,160); chaiseMu42P(c,60,520,120); chaiseMu42P(c,160,520,120); pupitreMu42P(c,700,706,190); pupitreMu42P(c,1030,706,190); karimMu42P(c,T,440,790,1.24); chaiseMu42P(c,868,702,140);
      et(c,T,finTitre+.08,'Karim',22,62,58,BLEU); et(c,T,tCh,"chef d'orchestre",128,160,48,VERT); if(T<tAv) et(c,T,tRy,'il donne le rythme',109,254,40,ORANGE); else if(T<tP0) et(c,T,tC0,'les chaises',50,254,44,ROSE); else if(T<tPa0) et(c,T,tP0,'les pupitres',55,254,44,ROSE); else et(c,T,tPa0,'les partitions',74,254,44,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`de partitions${NBSP}?`,mq1('de'),mq1('partitions',3))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['20','vingt'],['84','quatre-vingt-quatre'],['8','huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`84${NBSP}partitions`,t84)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien coûte',tComb2,mq2('coûte',3)),ph(`le pupitre${NBSP}?`,mq2('le'),mq2('pupitre',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`15${NBSP}€`,'quinze'],[`63${NBSP}€`,'soixante-trois'],[`54${NBSP}€`,'cinquante-quatre']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`54${NBSP}euros`,t54)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t63+1.2,'Problème :<br>je multiplie');
  return { clips,FIN,titre:"Les musiciens du chef d'orchestre",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
