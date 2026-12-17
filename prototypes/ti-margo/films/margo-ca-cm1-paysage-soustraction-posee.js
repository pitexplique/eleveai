/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 31 : « Les voyageurs du contrôleur de train » (micro calcul_soustraction_posee), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-soustraction-posee-paysage.json.
   Baptiste, contrôleur de train. 534 − 268 = 266, deux rangs cassés.
   Q1 : 452 − 178 ; A 274, B 384, C 326 → A. Q2 : 503 − 267 ; A 346, B 364, C 236 → C (zéro au milieu : 4, 10 puis 9, 13).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca31P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa31P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa31P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Baptiste, le contrôleur : uniforme et casquette bleus, cravate */
function baptisteCa31P(c,x,yBas,s,o={}){ persoCa31P(c,x,yBas,s,{haut:'#1f4e9c',bas:'#16305c',peau:'#8d5524',cheveux:'#212529',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-24,-404); c.lineTo(24,-404); c.lineTo(0,-330); c.closePath(); c.fill(); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-7,-402); c.lineTo(7,-402); c.lineTo(9,-345); c.lineTo(0,-330); c.lineTo(-9,-345); c.closePath(); c.fill(); c.fillStyle='#f5b50a'; for(const y of [-304,-264,-224]){ c.beginPath(); c.arc(0,y,6,0,7); c.fill(); } c.beginPath(); c.roundRect(26,-350,24,12,3); c.fill();
  c.fillStyle='#1f4e9c'; c.strokeStyle='#0e2447'; c.lineWidth=4; c.beginPath(); c.moveTo(-44,-500); c.quadraticCurveTo(-64,-530,-38,-538); c.quadraticCurveTo(0,-550,38,-538); c.quadraticCurveTo(64,-530,44,-500); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-45,-507,90,13); c.fillStyle='#0e2447'; c.beginPath(); c.ellipse(0,-490,49,9,0,0,7); c.fill(); c.fillStyle='#f5b50a'; c.beginPath(); c.arc(0,-520,8,0,7); c.fill(); c.restore(); }
/* Le TRAIN vu de côté, le nez à droite : (x, yBas) les rails, w */
function trainCa31P(c,x,yBas,w,{z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.05,z)*w/600; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.moveTo(-310,0); c.lineTo(310,0); c.stroke(); c.fillStyle='#212529'; for(const rx of [-240,-190,-70,-20,90,140,220]){ c.beginPath(); c.arc(rx,-18,17,0,7); c.fill(); } c.strokeStyle='#16305c'; c.lineWidth=5;
  for(const [a,b] of [[-295,-118],[-110,64]]){ c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(a,-148,b-a,120,10); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(72,-28); c.lineTo(72,-148); c.lineTo(190,-148); c.quadraticCurveTo(268,-138,300,-58); c.quadraticCurveTo(304,-28,276,-28); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1f4e9c'; c.fillRect(-293,-62,173,20); c.fillRect(-108,-62,170,20); c.fillRect(74,-62,218,20);
  c.fillStyle='#74c0fc'; c.lineWidth=3.5; for(const wx of [-283,-238,-172,-98,-53,13,84,129]){ c.beginPath(); c.roundRect(wx,-130,36,42,6); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(196,-130); c.quadraticCurveTo(240,-126,262,-90); c.lineTo(196,-90); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(280,-70,8,0,7); c.fill(); c.fillStyle='#f5b50a'; for(const dx of [-200,-15]){ c.beginPath(); c.roundRect(dx,-132,24,90,4); c.fill(); c.stroke(); } c.restore(); }
/* Un SIÈGE de train, vu de côté, tourné vers la droite : (x, yBas) */
function siegeCa31P(c,x,yBas,coul='#3b5bdb'){ c.save(); c.translate(x,yBas); c.lineJoin='round'; c.strokeStyle='#1b2a5c'; c.lineWidth=5; c.fillStyle='#495057'; c.fillRect(-30,-70,80,70); c.fillStyle=coul; c.beginPath(); c.roundRect(-96,-340,64,262,24); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-92,-132,210,62,20); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-84,-334,42,62,12); c.fill(); c.stroke(); c.restore(); }
/* La DAME assise, son billet à la main */
function dameCa31P(c,x,yBas){ c.save(); c.translate(x,yBas); c.lineCap='round'; c.lineJoin='round'; c.save(); c.translate(0,82); c.beginPath(); c.rect(-200,-640,420,440); c.clip(); persoCa31P(c,0,0,1,{haut:'#37b24d',peau:'#e0ac69',cheveux:'#ced4da',coupe:'chignon',brasG:[[-60,-300],[-30,-250]],brasD:[[96,-300],[146,-374]]}); c.restore(); c.strokeStyle='#6741d9'; c.lineWidth=50; c.beginPath(); c.moveTo(-18,-142); c.lineTo(88,-138); c.lineTo(96,-40); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(66,-30,82,30,12); c.fill(); c.restore(); }

FILMS['soustraction-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.85, '01-poser':14.385, '02-casser':8.24, '03-fin':13.755, '04-question':21.77, '04b-reponse':20.095, '05-question':20.38, '05b-reponse':23.84, '06-appris':13.025, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['soustraction-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Baptiste')-.08, tCo=m0('contrôleur'), tVe=m0('vérifie'), tVoy=m0('voyageurs'), tSi=m0('signal');
  const t534=m1('cinq'), t268=m1('Deux'), tPo=m1('pose'), tGr=m1('grand'), t4=m1('Quatre'), t8=m1('huit'), tIm=m1('Impossible');
  const kD=m2('casse'), k2=m2('deux'), k14=m2('quatorze'), e14=m2('Quatorze',2), e8=m2('huit'), e6=m2('six');
  const f2=m3('Deux'), f6=m3('six'), kC=m3('casse'), k4=m3('quatre'), g12=m3('Douze'), g6=m3('six',2), g6b=m3('six',3), h4=m3('Quatre',2), h2=m3('deux',2), h2b=m3('deux',3), h266=m3('deux',4), hVo=m3('voyageurs');
  const t452=mq1('quatre'), t178=mq1('Cent',2), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), a1=mr1('dizaine'), a12=mr1('douze'), a8=mr1('huit'), a4=mr1('quatre'), b1=mr1('centaine'), b14=mr1('quatorze'), b7=mr1('sept'), b7b=mr1('sept',2), c3=mr1('Trois'), c1=mr1('un'), c2=mr1('deux'), c274=mr1('Deux',2), tOu=mr1('oublie'), tCa=mr1('cassés'), tCal=mr1('calcule'), tEnv=mr1("l'envers");
  const t503=mq2('cinq'), tPl=mq2('places'), t267=mq2('Deux'), tOc=mq2('occupées'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), s3=mr2('Trois'), s7=mr2('sept'), sN=mr2("n'y"), sC=mr2('centaine'), sD=mr2('dizaine',2), s13=mr2('Treize'), s7b=mr2('sept',2), s6=mr2('six'), u9=mr2('Neuf'), u6=mr2('six',2), u3=mr2('trois',2), v4=mr2('Quatre'), v2=mr2('deux'), v2b=mr2('deux',2), v236=mr2('Deux',3), xOu=mr2('oublie'), xCa=mr2('cassés'), xCal=mr2('calcule'), xEnv=mr2("l'envers");
  const tA1=mA('chiffre'), tA1b=mA('casse'), tA2=mA('diminue')-.2, tA3=mA('vérifie')-.2, tA236=mA('deux'), tA267=mA('deux',2), tA503=mA('cinq'), rep1=mr1('Je')-.12, rep2=s3-.12, D=CRAIE.r1, U=CRAIE.r0, C=CRAIE.r2, dans=(T,a,b)=>T>=a&&T<b?1:0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa31P(c,T,1,-20,78,[`trop petit en haut${NBSP}?`,T>=tA1b?"je casse le rang d'à côté":''],tA1,{taille:74,coul:'#74c0fc'}); apprisCa31P(c,T,2,-20,310,['je le diminue de 1'],tA2,{taille:78}); apprisCa31P(c,T,3,-20,450,[`je vérifie${NBSP}:`],tA3,{taille:78,coul:'#ffd43b'});
      trainCa31P(c,955,415,330); ligneTA(c,T,520,600,[['236',tA236],['+',tA267-.3,J],['267',tA267],['=',tA503],['503',tA503,OK]],134); }
    else if(T>=rep2){ /* 503 − 267 = 236 : le zéro au milieu */
      poseeCA(c,T,315,104,['503','267'],{taille:96,signe:'−',res:'236',tRes:{u:s6,d:u3,c:v2b},casses:[{r:'c',t:sC,v:'4'},{r:'d',t:sC+.4,v:'10'},{r:'d',t:sD,v:'9'},{r:'u',t:sD+.4,v:'13'}],lueurs:{u:Math.max(dans(T,rep2,sN),dans(T,s13-.1,u9-.1)),d:Math.max(dans(T,sN,sC),dans(T,sC+.4,s13-.1),dans(T,u9-.1,v4-.1)),c:Math.max(dans(T,sC-.2,sC+.4),dans(T,v4-.1,v236-.1))}});
      const L=200, Y=455; if(T<sN) ligneTA(c,T,L,Y,[['3',s3],['−',s3+.2,J],['7',s7],['?',s7+.2,RG]],98); else if(T<sC-.1) ecrire(c,'0 dizaine',L,Y,98,RG); else if(T<sD-.1) { ligneTA(c,T,L,Y,[['1 centaine',sC,C]],84,{maxW:540}); ligneTA(c,T,L,Y+110,[['=',sC+.4],['10 dizaines',sC+.4,D]],84,{maxW:540}); } else if(T<s13-.1) { ligneTA(c,T,L,Y,[['1 dizaine',sD,D]],84,{maxW:540}); ligneTA(c,T,L,Y+110,[['=',sD+.4],['10 unités',sD+.4,U]],84,{maxW:540}); }
      else if(T<u9-.1) ligneTA(c,T,L,Y,[['13',s13],['−',s13+.3,J],['7',s7b],['=',s6],['6',s6,U]],98,{maxW:540}); else if(T<v4-.1) ligneTA(c,T,L,Y,[['9',u9],['−',u9+.2,J],['6',u6],['=',u3],['3',u3,D]],98,{maxW:540}); else if(T<v236-.1) ligneTA(c,T,L,Y,[['4',v4],['−',v4+.3,J],['2',v2],['=',v2b],['2',v2b,C]],98,{maxW:540}); else ligneTA(c,T,L,Y,[['236',v236,OK],['places',v236+1]],88,{maxW:540});
      piegeTA(c,T,'A',-50,570,[`346${NBSP}: rangs cassés,`,'pas diminués'],R2('A'),xOu,xCa+.4,{taille:48,maxW:490}); piegeTA(c,T,'B',-50,678,[`364${NBSP}: colonnes à l'envers`],R2('B'),xCal,xEnv+.4,{taille:48,maxW:490}); }
    else if(T>=q2){ /* 503 − 267, posée, sans résultat */
      et(c,T,t503,'503 places',200,46,50,BLEU); et(c,T,t267,'267 occupées',200,133,50,ORANGE); const o=poseeCA(c,T,315,246,['503','267'],{taille:104,signe:'−',tNb:[tPl,tOc]}); if(T>=tComb2) ecrire(c,'?',232,o.yRes,108*Math.min(1.06,zoom(T,tComb2,.35)),RG); trainCa31P(c,200,706,540); }
    else if(T>=rep1){ /* 452 − 178 = 274 */
      poseeCA(c,T,315,104,['452','178'],{taille:96,signe:'−',res:'274',tRes:{u:a4,d:b7b,c:c2},casses:[{r:'d',t:a1,v:'4'},{r:'u',t:a12,v:'12'},{r:'c',t:b1,v:'3'},{r:'d',t:b14,v:'14'}],lueurs:{u:dans(T,rep1,mr1('Je',2)-.1),d:dans(T,mr1('Je',2)-.1,c3-.1),c:dans(T,c3-.1,c274-.1)}});
      if(T<b1-.4) ligneTA(c,T,200,455,[['12',a12],['−',a12+.2,J],['8',a8],['=',a4],['4',a4,U]],98,{maxW:540}); else if(T<c3-.1) ligneTA(c,T,200,455,[['14',b14],['−',b14+.3,J],['7',b7],['=',b7b],['7',b7b,D]],98,{maxW:540}); else if(T<c274-.1) ligneTA(c,T,200,455,[['3',c3],['−',c3+.2,J],['1',c1],['=',c2],['2',c2,C]],98,{maxW:540}); else ligneTA(c,T,200,455,[['274',c274,OK],['voyageurs',c274+1]],90,{maxW:560});
      piegeTA(c,T,'B',-50,570,[`384${NBSP}: rangs cassés,`,'pas diminués'],R1('B'),tOu,tCa+.4,{taille:48,maxW:490}); piegeTA(c,T,'C',-50,678,[`326${NBSP}: colonnes à l'envers`],R1('C'),tCal,tEnv+.4,{taille:48,maxW:490}); }
    else if(T>=q1){ /* 452 − 178, posée, sans résultat */
      et(c,T,t452,'452 voyageurs',200,46,50,BLEU); et(c,T,t178,'178 descendent',200,133,50,ORANGE); const o=poseeCA(c,T,315,246,['452','178'],{taille:104,signe:'−',tNb:[t452+1.5,t178+1.2]}); if(T>=tComb) ecrire(c,'?',232,o.yRes,108*Math.min(1.06,zoom(T,tComb,.35)),RG); trainCa31P(c,200,706,540); }
    else if(T>=l1){ /* 534 − 268 = 266 */
      poseeCA(c,T,345,160,['534','268'],{taille:142,signe:'−',tNb:[tPo,tPo+.5],res:'266',tRes:{u:e6,d:g6b,c:h2b},casses:[{r:'d',t:k2,v:'2'},{r:'u',t:k14,v:'14'},{r:'c',t:k4,v:'4'},{r:'d',t:g12,v:'12'}],lueurs:{u:dans(T,t4-.1,l3),d:dans(T,l3,h4-.1),c:dans(T,h4-.1,h266-.1)}});
      if(T<t4-.1){ et(c,T,t534,'534 voyageurs',780,80,74,BLEU); et(c,T,t268,'268 descendent',780,215,74,ORANGE); if(T>=tGr) et(c,T,tGr,'le plus grand en haut',800,350,56,VERT); }
      else { if(T<kD) ligneTA(c,T,800,105,[['4',t4],['−',t4+.3,J],['8',t8],['?',t8+.2,RG]],126); else ligneTA(c,T,800,105,[['14',e14],['−',e14+.4,J],['8',e8],['=',e6],['6',e6,U]],126,{maxW:640}); if(T<kD&&T>=tIm) ecrire(c,`impossible${NBSP}!`,800,250,108*Math.min(1.06,zoom(T,tIm,.35)),RG); if(T>=kD&&T<e14-.1) et(c,T,kD,'je casse 1 dizaine',800,105,64,ORANGE);
        if(T>=l3){ if(T<kC) ligneTA(c,T,800,240,[['2',f2],['−',f2+.2,J],['6',f6],['?',f6+.2,RG]],126); else if(T<g12-.1) et(c,T,kC,'je casse 1 centaine',800,240,64,ROSE); else ligneTA(c,T,800,240,[['12',g12],['−',g12+.2,J],['6',g6],['=',g6b],['6',g6b,D]],126,{maxW:640}); }
        ligneTA(c,T,800,370,[['4',h4],['−',h4+.3,J],['2',h2],['=',h2b],['2',h2b,C]],126,{maxW:640}); ligneTA(c,T,800,492,[['266',h266,OK],['voyageurs',hVo]],98,{maxW:640}); }
      trainCa31P(c,800,706,520); }
    else { /* l'accroche : l'allée du train */
      c.fillStyle='#e9ecef'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ced4da'; c.fillRect(-140,0,1340,26); const dx=(T*46)%620; for(const x of [-60,330,720]){ c.save(); c.beginPath(); c.roundRect(x,128,340,230,26); c.clip(); c.fillStyle='#bfe3f7'; c.fillRect(x,120,350,250); c.fillStyle='#8ed08a'; c.fillRect(x,276,350,100); c.fillStyle='#3a9a4a'; for(let i=0;i<5;i++){ const xx=i*310-dx-100; c.beginPath(); c.arc(xx,272,44,0,7); c.arc(xx+60,282,30,0,7); c.fill(); } c.restore(); c.strokeStyle='#868e96'; c.lineWidth=11; c.beginPath(); c.roundRect(x,128,340,230,26); c.stroke(); }
      c.fillStyle='#adb5bd'; c.fillRect(-140,600,1340,260); c.fillStyle='#868e96'; c.fillRect(-140,600,1340,9); siegeCa31P(c,60,676,'#4263eb'); siegeCa31P(c,330,676); dameCa31P(c,330,676);
      baptisteCa31P(c,690,712,1.05,{brasG:[[-92,-306],[-128,-338]],brasD:T>=tSi?[[100,-400],[92,-500]]:[[92,-290],[62,-240]]}); const ok=T>=tVe+.5; c.save(); c.translate(497,362); c.rotate(-.1); c.fillStyle='#fffbe8'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-25,78,50,5); c.fill(); c.stroke(); c.fillStyle='#212529'; for(let i=0;i<9;i++) c.fillRect(-33+i*6.4,-15,i%3?2:4,28); c.restore();
      c.save(); c.translate(556,345); c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=4; c.beginPath(); c.roundRect(-18,-42,38,84,8); c.fill(); c.stroke(); c.fillStyle=ok?'#69db7c':'#74c0fc'; c.beginPath(); c.roundRect(-12,-34,26,38,4); c.fill(); c.restore(); if(ok){ c.save(); c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(530,245,36*Math.min(1.06,zoom(T,tVe+.5,.35)),0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(513,246); c.lineTo(526,259); c.lineTo(548,231); c.stroke(); c.restore(); }
      et(c,T,finTitre+.08,'Baptiste',65,66,62,BLEU); et(c,T,tCo,'contrôleur de train',590,66,62,VERT); if(T<tSi) et(c,T,T>=tVoy?tVoy:tVe,T>=tVoy?'les voyageurs':'les billets',932,535,46,ORANGE); et(c,T,tSi,'signal du départ',938,532,38,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',tComb),ph(`en reste-t-il${NBSP}?`,mq1('en'),mq1('reste-t-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['274','deux'],['384','trois'],['326','trois',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`274${NBSP}voyageurs`,c274)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien de places',tComb2,mq2('de'),mq2('places',2)),ph(`libres${NBSP}?`,mq2('libres'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['346','trois',2],['364','trois',3],['236','deux',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`236${NBSP}places libres`,v236)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,hVo+.5,'Poser une<br>soustraction');
  return { clips,FIN,titre:"Les voyageurs du contrôleur de train",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
