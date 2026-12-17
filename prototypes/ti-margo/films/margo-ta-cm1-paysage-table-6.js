/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 21 : « Les guitares du professeur » (micro table_6), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-6-paysage.json.
   Mehdi, professeur de guitare : 1 guitare = 6 cordes. 3 × 6 = 18 ; 7 × 6 = 6 × 7 = 35 + 7 = 42 ; 6 × 2, 6 × 4, 6 × 8 : le même chiffre au bout.
   Q1 : 9 guitares sans cordes ; A 45, B 54, C 15 → B. Q2 : 30 cordes neuves ; A 6, B 24, C 5 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta21P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa21P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa21P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un nombre dont le DERNIER chiffre change de couleur */
function dernierTa21P(c,s,x,y,taille,coulFin,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`; const a=s.slice(0,-1), b=s.slice(-1), wa=c.measureText(a).width, wb=c.measureText(b).width, x0=x-(wa+wb)/2;
  if(a) ecrire(c,a,x0+wa/2,y,taille,coul); ecrire(c,b,x0+wa+wb/2,y,taille,coulFin); }
/* Une GUITARE debout, vue de face : (x, yBas), h la hauteur ; cordes = nombre de cordes posées (0 à 6) ; jaune = la 6e corde en jaune ; lueur ; rot = penchée */
function guitareTa21P(c,x,yBas,h,{coul='#e8964a',cordes=6,jaune=false,lueur=0,z=1,rot=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.rotate(rot); const k=Math.min(1.06,z)*h/120; c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
  const corps=()=>{ c.beginPath(); c.moveTo(0,-64); c.bezierCurveTo(26,-66,24,-46,19,-39); c.bezierCurveTo(16,-33,29,-30,28,-15); c.bezierCurveTo(27,1,14,1,0,1); c.bezierCurveTo(-14,1,-27,1,-28,-15); c.bezierCurveTo(-29,-30,-16,-33,-19,-39); c.bezierCurveTo(-24,-46,-26,-66,0,-64); c.closePath(); };
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.85*lueur})`; c.lineWidth=7; corps(); c.stroke(); }
  c.fillStyle=coul; c.strokeStyle='#4a2508'; c.lineWidth=1.8; corps(); c.fill(); c.stroke();
  c.fillStyle='#3b1d08'; c.beginPath(); c.arc(0,-40,10.5,0,7); c.fill(); c.strokeStyle='#ffe8cc'; c.lineWidth=1.2; c.beginPath(); c.arc(0,-40,12.3,0,7); c.stroke();
  c.fillStyle='#5c3213'; c.strokeStyle='#2b1404'; c.lineWidth=1.2; c.beginPath(); c.rect(-8.6,-100,17.2,50); c.fill(); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=.8; for(const y of [-92,-84,-76.5,-69.5]){ c.beginPath(); c.moveTo(-8.4,y); c.lineTo(8.4,y); c.stroke(); }
  c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=.8; for(const sg of [-1,1]) for(const y of [-114,-108.5,-103]){ c.beginPath(); c.ellipse(sg*13.2,y,3.3,2.1,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#3b1d08'; c.beginPath(); c.roundRect(-10.5,-119,21,20,3); c.fill(); c.fillStyle='#3b1d08'; c.beginPath(); c.roundRect(-13,-16,26,5,2); c.fill();
  for(let i=0;i<cordes;i++){ const px=-7+i*2.8; c.strokeStyle=jaune&&i===5?'#ffd43b':'#fff'; c.lineWidth=jaune&&i===5?2.8:1.1; c.beginPath(); c.moveTo(px,-106); c.lineTo(px,-13.5); c.stroke(); }
  c.restore(); }
/* Une CORDE neuve, enroulée : (x, y), r */
function rouleauTa21P(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.1,z); c.save(); c.strokeStyle='#343a40'; c.lineWidth=r*.34; c.beginPath(); c.arc(x,y,r*.82,0,7); c.stroke(); c.strokeStyle='#e9ecef'; c.lineWidth=r*.16; c.beginPath(); c.arc(x,y,r*.82,0,7); c.stroke(); c.strokeStyle='#e8964a'; c.lineWidth=r*.3; c.beginPath(); c.moveTo(x,y-r*1.02); c.lineTo(x,y-r*.62); c.stroke(); c.restore(); }
/* Mehdi debout, une corde neuve à la main */
function mehdiTa21P(c,x,yBas,s,o={}){ persoTa21P(c,x,yBas,s,{haut:'#2f9e44',bas:'#364fc7',peau:'#c68642',cheveux:'#212529',...o}); }
/* Mehdi assis sur un tabouret, la guitare sur les genoux, la main sur une cheville ; u = le geste de la main */
function mehdiAssisTa21P(c,x,yBas,s,u=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#8a5a2b'; c.lineWidth=13; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*38,-118); c.lineTo(sg*62,0); c.stroke(); } c.lineWidth=9; c.beginPath(); c.moveTo(-50,-52); c.lineTo(50,-52); c.stroke(); c.fillStyle='#b5763a'; c.beginPath(); c.ellipse(0,-120,78,17,0,0,7); c.fill();
  c.save(); c.translate(0,70); c.beginPath(); c.rect(-200,-600,400,400); c.clip(); mehdiTa21P(c,0,0,1,{brasG:[[-112,-296],[-72,-236]],brasD:[[104,-318],[128,-338]]}); c.restore();
  c.strokeStyle='#364fc7'; c.lineWidth=42; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*24,-134); c.lineTo(sg*62,-122); c.lineTo(sg*66,-30); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(sg*66-30,-28,62,28,10); c.fill(); }
  guitareTa21P(c,-78,-118,330,{rot:1.02}); /* les deux mains par-dessus la guitare */
  c.strokeStyle='#c68642'; c.lineWidth=20; c.beginPath(); c.moveTo(-112,-226); c.lineTo(-40,-176); c.stroke(); c.fillStyle='#c68642'; c.beginPath(); c.arc(-36,-174,16,0,7); c.fill();
  const mx=176+Math.cos(u)*5, my=-306+Math.sin(u)*5; c.strokeStyle='#2f9e44'; c.lineWidth=26; c.beginPath(); c.moveTo(62,-300); c.lineTo(112,-326); c.stroke(); c.strokeStyle='#c68642'; c.lineWidth=20; c.beginPath(); c.moveTo(116,-328); c.lineTo(mx,my); c.stroke(); c.beginPath(); c.arc(mx,my,15,0,7); c.fill();
  c.strokeStyle='#f1f3f5'; c.lineWidth=4; c.beginPath(); c.moveTo(mx+6,my+8); c.quadraticCurveTo(mx+62,my+20+Math.sin(u)*8,mx+40,my+66); c.stroke(); c.restore(); }
/* La salle de musique : mur, partition, parquet */
function salleTa21P(c){ c.fillStyle='#fff3bf'; c.fillRect(-140,-60,1340,860); c.fillStyle='#d9a066'; c.fillRect(-140,610,1340,260); c.strokeStyle='#b5763a'; c.lineWidth=4; for(let x=-120;x<1300;x+=170){ c.beginPath(); c.moveTo(x,612); c.lineTo(x-50,800); c.stroke(); } c.fillStyle='#b5763a'; c.fillRect(-140,600,1340,14); }
/* Des NOTES de musique qui montent */
function notesTa21P(c,x,y,T){ c.save(); c.fillStyle='#5f3dc4'; c.strokeStyle='#5f3dc4'; c.lineWidth=7; for(let i=0;i<3;i++){ const px=x+i*62, py=y-i*34+Math.sin(T*3+i)*9; c.beginPath(); c.ellipse(px,py,17,13,-.35,0,7); c.fill(); c.beginPath(); c.moveTo(px+14,py-4); c.lineTo(px+14,py-64); c.quadraticCurveTo(px+38,py-52,px+36,py-28); c.stroke(); } c.restore(); }
/* 6 rangées de 7 points : les n premières en bleu, la dernière en jaune */
function pointsTa21P(c,x,y,p,nb,h6=false){ for(let l=0;l<6;l++) for(let i=0;i<7;i++){ if(l===5&&!nb[1]) continue; if(l<5&&!nb[0]) continue; c.fillStyle=l===5&&h6?'#ffd43b':'#74c0fc'; c.beginPath(); c.arc(x+i*p,y+l*p+(l===5&&h6?18:0),p*.33,0,7); c.fill(); } }

FILMS['table-6']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.415, '01-compter':7.04, '02-decouper':13.18, '03-pairs':14.695, '04-question':15.88, '04b-reponse':12.195, '05-question':16.045, '05b-reponse':13.145, '06-appris':9.445, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-6'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const G=['#e8964a','#e03131','#1c7ed6','#2f9e44','#f5c211','#ae3ec9','#e8590c','#15aabf','#f06595'];
  const finTitre=m0('Mehdi')-.08, tProf=m0('professeur'), tNotes=m0('apprend'), tChange=m0('change'), tUne=m0('Une'), t60=m0('six');
  const tTrois=m1('Trois'), tc=[m1('six'),m1('douze'),m1('dix-huit')], tT2=m1('Trois',2), tFo1=m1('fois'), tS1=m1('six',2), t18=m1('dix-huit',2);
  const tSe2=m2('Sept'), tFo2=m2('fois'), tS2=m2('six'), tPar2=m2('pareil'), tS2b=m2('six',2), tFo2b=m2('fois',2), tSe2b=m2('sept',2), tS2c=m2('Six',3), tCi2=m2('cinq'), tPl2=m2('plus'), tUn2=m2('un'), tCi2b=m2('Cinq',2), tFo2c=m2('fois',3), tSe2c=m2('sept',3), t35=m2('trente-cinq'), tPl2b=m2('Plus',2), tSe2d=m2('sept',4), t42=m2('quarante-deux');
  const L3=[['2','12',m3('six'),m3('fois'),m3('deux'),m3('douze')],['4','24',m3('Six',2),m3('fois',2),m3('quatre'),m3('vingt-quatre')],['8','48',m3('Six',3),m3('fois',3),m3('huit'),m3('quarante-huit')]], tAvec=[m3('deux',2),m3('quatre',2),m3('huit',2)], tAv=m3('Avec'), tMeme=m3('même');
  const t9=mq1('neuf'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tCi=mr1('Cinq'), tFoR=mr1('fois'), tN1=mr1('neuf'), t45=mr1('quarante-cinq'), tPlR=mr1('plus'), tN2=mr1('neuf',2), t54=mr1('cinquante-quatre'), tOub=mr1('oublie'), tDer=mr1('dernier'), tAdd=mr1('additionne'), tSiR=mr1('six');
  const t30Q=mq2('trente'), tComb2=mq2('Combien'), tEqu=mq2('équiper');
  const R2=w=>lettreT('05b-reponse',w), tCR=mr2('Cinq'), tFoR2=mr2('fois'), tSR=mr2('six'), t30=mr2('trente'), tCR2=mr2('cinq',2), tPour=mr2('Pour'), tSR2=mr2('six',2), t36=mr2('trente-six'), tEnl=mr2('enlève'), tTab=mr2('table');
  const tA1=mA('Six'), tAp=mA('plus'), tA2=mA('Et'), tA7=mA('sept'), tA42=mA('quarante-deux'), rep1=tCi-.12, rep2=tCR-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa21P(c,T,1,-20,150,[`6 fois${NBSP}: 5 fois,`,'plus encore une fois'],tA1,{taille:84,coul:'#74c0fc'});
      apprisTa21P(c,T,2,-20,445,[`l'ordre ne change rien${NBSP}:`],tA2,{taille:78});
      ligneTA(c,T,46,580,[['7 × 6',tA7,OK],['=',mA('et',2),OK],['6 × 7',mA('six',3),OK],['=',tA42,OK],['42',tA42,J]],104,{align:'left'});
      guitareTa21P(c,1035,360,310,{z:zoom(T,tA1,.3)}); }
    else if(T>=rep2){ /* 5 guitares équipées */
      ligneTA(c,T,200,58,[['5',tCR,OK],['×',tFoR2,J],['6',tSR],['=',t30],['30',t30]],100,{maxW:540});
      for(let i=0;i<5;i++){ const t=tCR+i*.35; if(T>=t) guitareTa21P(c,[-30,200,430,85,315][i],i<3?312:488,188,{coul:G[i],z:zoom(T,t,.25)}); }
      piegeTA(c,T,'A',-50,565,[`6 × 6 = 36${NBSP}:`,'pas assez de cordes'],tPour,tSR2,t36+.5,{taille:46});
      piegeTA(c,T,'B',-50,665,[`30 − 6 = 24`],R2('B'),tEnl,tTab,{taille:54}); }
    else if(T>=q2){ /* 30 cordes dans la boîte */
      et(c,T,t30Q,'30 cordes neuves',200,50,60,ORANGE);
      c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2508'; c.lineWidth=5; c.beginPath(); c.roundRect(-88,106,576,214,16); c.fill(); c.stroke(); c.fillStyle='#f3dfc1'; c.beginPath(); c.roundRect(-74,120,548,186,10); c.fill();
      if(T>=t30Q) for(let i=0;i<30;i++){ const t=t30Q+i*.03; if(T>=t) rouleauTa21P(c,200+(i%10-4.5)*53,152+Math.floor(i/10)*61,24,zoom(T,t,.25)); }
      mehdiTa21P(c,30,702,.66,{brasD:[[96,-300],[138,-338]]}); rouleauTa21P(c,124,476,26); guitareTa21P(c,330,600,255,{cordes:0});
      et(c,T,tComb2,'6 par guitare',318,662,50,BLEU); }
    else if(T>=rep1){ /* 5 cordes par guitare, puis la sixième */
      ligneTA(c,T,200,56,[['5',tCi],['×',tFoR,J],['9',tN1],['=',t45],['45',t45]],98,{maxW:540});
      ligneTA(c,T,200,162,[['45',tPlR-.2],['+',tPlR,J],['9',tN2,J],['=',t54],['54',t54,OK]],98,{maxW:540});
      for(let i=0;i<9;i++) guitareTa21P(c,-40+(i%5)*120+(i>4?60:0),i<5?372:532,146,{coul:G[i],cordes:T>=tPlR?6:T>=tCi?5:0,jaune:true});
      piegeTA(c,T,'A',-50,580,['seulement 5 × 9'],R1('A'),tOub,tDer+.3,{taille:54});
      piegeTA(c,T,'C',-50,668,[`9 + 6 = 15`],R1('C'),tAdd,tSiR,{taille:54}); }
    else if(T>=q1){ /* 9 guitares sans cordes */
      ligneTA(c,T,200,62,[['9',t9],['×',t9+.4,J],['6',t9+.6],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      for(let i=0;i<9;i++){ const t=t9+i*.08; if(T>=t) guitareTa21P(c,-36+(i%5)*118+(i>4?59:0),i<5?370:635,215,{coul:G[i],cordes:0,z:zoom(T,t,.25)}); } }
    else if(T>=l3){ /* le même chiffre au bout */
      L3.forEach(([n,p,a,b,d,e],i)=>{ const y=95+i*150, av=T>=tAvec[i]; ligneTA(c,T,440,y,[['6',a],['×',b,J],[n,d,av?J:B],['=',e]],140); if(T>=e) dernierTa21P(c,p,812,y,140*Math.min(1.06,zoom(T,e,.3)),J); });
      ligneTA(c,T,528,590,[['× 2, × 4, × 8',tAv,J],[':',tMeme-.3],['le même chiffre au bout',tMeme-.3]],84,{maxW:1120}); }
    else if(T>=l2){ /* 7 × 6 = 6 × 7 : cinq rangées de 7, plus une */
      pointsTa21P(c,-46,120,80,[T>=tS2b,T>=tS2b],T>=tPl2);
      ligneTA(c,T,815,95,[['7',tSe2],['×',tFo2,J],['6',tS2],['=',tPar2],['6',tS2b],['×',tFo2b,J],['7',tSe2b]],100,{maxW:565});
      ligneTA(c,T,815,235,[['6',tS2c],['=',tCi2-.2],['5',tCi2,'#74c0fc'],['+',tPl2],['1',tUn2,J]],92);
      ligneTA(c,T,815,395,[['5',tCi2b],['×',tFo2c,J],['7',tSe2c],['=',t35],['35',t35,'#74c0fc']],120,{maxW:565});
      ligneTA(c,T,815,560,[['35',tPl2b-.2],['+',tPl2b,J],['7',tSe2d,J],['=',t42],['42',t42,OK]],120,{maxW:565}); }
    else if(T>=l1){ /* 3 guitares : compter de six en six */
      const n=tc.filter(t=>T>=t).length, X=i=>170+i*358;
      for(let i=0;i<3;i++){ const t=tTrois+i*.12; if(T>=t) guitareTa21P(c,X(i),425,400,{coul:G[i],z:zoom(T,t,.25),lueur:i===n-1&&T<tT2?1:0}); if(T>=tc[i]) ecrire(c,String(6*i+6),X(i),502,112*Math.min(1.08,zoom(T,tc[i],.35)),i===2?OK:B); }
      ligneTA(c,T,528,638,[['3',tT2],['×',tFo1,J],['6',tS1],['=',t18],['18',t18,OK]],132); }
    else { /* l'accroche : la salle de musique */
      salleTa21P(c); for(let i=0;i<3;i++) guitareTa21P(c,690+i*165,455,310,{coul:G[i+1],lueur:i===1&&T>=tUne?1:0});
      mehdiAssisTa21P(c,200,705,1.12,T*7);
      et(c,T,finTitre+.08,'Mehdi',70,62,62,BLEU); et(c,T,tProf,'professeur de guitare',650,62,60,VERT);
      if(T>=tNotes&&T<tChange) notesTa21P(c,408,285,T); if(T<tUne) et(c,T,tChange,'il change les cordes',760,660,58,ORANGE); et(c,T,tUne,T>=t60?'1 guitare = 6 cordes':'1 guitare',745,660,62,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`de cordes${NBSP}?`,mq1('de',2),mq1('cordes',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['45','quarante-cinq'],['54','cinquante-quatre'],['15','quinze']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`54${NBSP}cordes`,t54)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien de guitares',tComb2,mq2('de'),mq2('guitares')),ph(`peut-il équiper${NBSP}?`,mq2('peut-il'),mq2('équiper'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['6','six'],['24','vingt-quatre'],['5','cinq']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`5${NBSP}guitares`,tCR2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t18+.8,'La table<br>de 6');
  return { clips,FIN,titre:"Les guitares du professeur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
