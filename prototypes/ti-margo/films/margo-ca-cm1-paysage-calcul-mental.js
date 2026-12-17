/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 29 : « Les trajets de la monitrice d'auto-école » (micro calcul_mental), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-calcul-mental-paysage.json.
   Nadège, monitrice. 46 + 38 = 84 ; 65 → 70 → 100 : 35 ; le double de 45 : 90.
   Q1 : 57 + 36 ; A 83, B 21, C 93 → C. Q2 : 64 + ? = 100 ; A 36, B 164, C 46 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca29P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa29P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa29P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* La VOITURE d'auto-école, vue de côté, l'avant à droite (dir = -1 : à gauche) : (x, yBas) le milieu des roues, w ; u = tour des roues */
function voitureCa29P(c,x,yBas,w,{dir=1,u=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z)*w/400; c.scale(k,k); c.save(); c.scale(dir,1); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=6;
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-190,-40); c.lineTo(-192,-100); c.quadraticCurveTo(-188,-122,-150,-128); c.lineTo(-108,-196); c.quadraticCurveTo(-98,-210,-70,-210); c.lineTo(36,-210); c.quadraticCurveTo(58,-210,72,-196); c.lineTo(112,-130); c.quadraticCurveTo(184,-122,192,-92); c.lineTo(194,-40); c.closePath(); c.fill(); c.stroke();
  for(const P of [[[-128,-130],[-92,-190],[-26,-190],[-26,-130]],[[-10,-130],[-10,-190],[42,-190],[86,-130]]]){ c.fillStyle='#bfe3f7'; c.beginPath(); P.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.closePath(); c.fill(); c.lineWidth=4; c.stroke(); }
  for(const [hx,pe,ch] of [[38,'#8d5524','#2b1404'],[14,'#e0ac69','#8a4b1c']]){ c.fillStyle=ch; c.beginPath(); c.arc(hx-4,-160,19,0,7); c.fill(); c.fillStyle=pe; c.beginPath(); c.arc(hx+3,-156,15,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(hx+10,-159,2.6,0,7); c.fill(); }
  c.lineWidth=4; c.beginPath(); c.moveTo(-18,-126); c.lineTo(-18,-46); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(-186,-88,374,13); c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(184,-98,9,13,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-194,-112,11,24); c.beginPath(); c.moveTo(-8,-104); c.lineTo(14,-104); c.stroke();
  for(const rx of [-110,112]){ c.fillStyle='#212529'; c.beginPath(); c.arc(rx,-36,38,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(rx,-36,20,0,7); c.fill(); c.strokeStyle='#495057'; for(let i=0;i<3;i++){ const a=u+i*Math.PI/3; c.beginPath(); c.moveTo(rx-Math.cos(a)*18,-36-Math.sin(a)*18); c.lineTo(rx+Math.cos(a)*18,-36+Math.sin(a)*18); c.stroke(); } c.strokeStyle='#212529'; } c.restore();
  c.save(); c.scale(1,1); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3a5c'; c.lineWidth=4; c.beginPath(); c.roundRect(dir*-20-76,-250,152,38,8); c.fill(); c.stroke(); ecrire(c,'auto-école',dir*-20,-230,27,'#fff'); c.restore(); c.restore(); }
/* La ROUTE : un bandeau gris, pointillés blancs */
function routeCa29P(c,x0,x1,y,h){ c.fillStyle='#495057'; c.fillRect(x0,y,x1-x0,h); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.setLineDash([32,24]); c.beginPath(); c.moveTo(x0+8,y+h/2); c.lineTo(x1-8,y+h/2); c.stroke(); c.setLineDash([]); }
/* La voiture vue de FACE, Nadège et l'élève derrière le pare-brise : (x, yBas), s ; montre = le bras tendu */
function faceCa29P(c,x,yBas,s,montre){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=7; c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*205-38,-70,76,74,14); c.fill(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-212,-262); c.lineTo(-160,-452); c.quadraticCurveTo(-150,-478,-118,-478); c.lineTo(118,-478); c.quadraticCurveTo(150,-478,160,-452); c.lineTo(212,-262); c.closePath(); c.fill(); c.stroke();
  const vitre=()=>{ c.beginPath(); c.moveTo(-184,-262); c.lineTo(-140,-446); c.lineTo(140,-446); c.lineTo(184,-262); c.closePath(); }; c.fillStyle='#bfe3f7'; vitre(); c.fill(); c.save(); vitre(); c.clip();
  persoCa29P(c,-76,-12,.8,{haut:'#1c7ed6',peau:'#8d5524',cheveux:'#2b1404',coupe:'chignon',brasD:montre?[[88,-330],[58,-420]]:[[70,-290],[50,-250]]}); persoCa29P(c,82,-12,.8,{haut:'#f08c00',peau:'#e0ac69',cheveux:'#8a4b1c',coupe:'long',brasG:[[-72,-300],[-34,-318]],brasD:[[72,-300],[34,-318]]});
  c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.ellipse(82,-268,46,30,0,Math.PI,0); c.stroke(); c.restore(); c.strokeStyle='#212529'; c.lineWidth=7; vitre(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-212,-262); c.lineTo(212,-262); c.quadraticCurveTo(250,-230,250,-170); c.lineTo(250,-64); c.quadraticCurveTo(248,-44,226,-44); c.lineTo(-226,-44); c.quadraticCurveTo(-248,-44,-250,-64); c.lineTo(-250,-170); c.quadraticCurveTo(-250,-230,-212,-262); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-110,-182,220,48,14); c.fill(); for(const sg of [-1,1]){ c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(sg*186,-160,38,28,0,0,7); c.fill(); c.stroke(); } c.fillStyle='#1c7ed6'; c.fillRect(-246,-116,492,16); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-74,-96,148,36,6); c.fill(); c.lineWidth=4; c.stroke();
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3a5c'; c.lineWidth=5; c.beginPath(); c.roundRect(-112,-536,224,56,12); c.fill(); c.stroke(); ecrire(c,'auto-école',0,-506,39,'#fff'); c.restore(); }
/* Les PÉDALES de la monitrice, dans un rond */
function pedalesCa29P(c,x,y,r,z){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.05,z)*r/100; c.scale(k,k); c.fillStyle='#fff9db'; c.strokeStyle='#f5a50a'; c.lineWidth=7; c.beginPath(); c.arc(0,0,100,0,7); c.fill(); c.stroke(); for(const dx of [-44,0,44]){ c.strokeStyle='#868e96'; c.lineWidth=9; c.beginPath(); c.moveTo(dx,-72+Math.abs(dx)*.35); c.lineTo(dx,0); c.stroke(); c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(dx-16,-8,32,56,7); c.fill(); c.stroke(); c.strokeStyle='#adb5bd'; for(const dy of [6,20,34]){ c.beginPath(); c.moveTo(dx-9,dy); c.lineTo(dx+9,dy); c.stroke(); } } c.restore(); }
/* Le DRAPEAU d'arrivée, à damier : (x, yBas), h */
function drapeauCa29P(c,x,yBas,h){ c.save(); c.strokeStyle='#ced4da'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.stroke(); const q=h*.13; for(let i=0;i<5;i++) for(let j=0;j<3;j++){ c.fillStyle=(i+j)%2?'#f8f9fa':'#212529'; c.fillRect(x-5-(i+1)*q,yBas-h+j*q,q,q); } c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.strokeRect(x-5-5*q,yBas-h,5*q,3*q); c.restore(); }

FILMS['calcul-mental']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.595, '01-ajouter':19.17, '02-completer':15.985, '03-double':14.195, '04-question':17.07, '04b-reponse':14.585, '05-question':18.295, '05b-reponse':16.15, '06-appris':10.8, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['calcul-mental'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Nadège')-.08, tMo=m0('monitrice'), tCon=m0('conduire'), tPe=m0('propres'), tKm=m0('kilomètres');
  const t46=m1('quarante-six'), t38=m1('trente-huit'), tDz=m1('dizaines'), t40=m1('quarante'), t30=m1('trente'), t70=m1('soixante-dix'), tUn=m1('unités'), t6=m1('six'), t8=m1('huit'), t14=m1('quatorze'), t70b=m1('soixante-dix',2), t14b=m1('quatorze',2), t84=m1('quatre-vingt-quatre');
  const s65=m2('soixante-cinq'), sCo=m2('Combien'), s100=m2('cent'), s5=m2('cinq'), s70=m2('soixante-dix'), s30=m2('trente'), s35=m2('trente-cinq');
  const tAl=m3('aller'), t45=m3('quarante-cinq'), tRt=m3('retour'), tDo=m3('double'), t40a=m3('Quarante'), t40b=m3('quarante',2), t80=m3('quatre-vingts'), t5a=m3('Cinq'), t5b=m3('cinq',2), t10=m3('dix'), t90=m3('Quatre-vingt-dix');
  const t57Q=mq1('Cinquante-sept'), t36Q=mq1('trente-six'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), r50=mr1('Cinquante'), r30=mr1('trente'), r80=mr1('quatre-vingts'), r7=mr1('Sept'), r6=mr1('six'), r13=mr1('treize'), r93=mr1('Quatre-vingt-treize'), rOu=mr1('oublie'), rTr=mr1('treize',2), rFa=mr1('fait'), rSo=mr1('soustraction');
  const t64Q=mq2('soixante-quatre'), tComb2=mq2('Combien'), t100Q=mq2('cent');
  const R2=w=>lettreT('05b-reponse',w), v6=mr2('six'), v70=mr2('soixante-dix'), v30=mr2('trente'), v100=mr2('cent'), v36=mr2('trente-six'), vAj=mr2('ajoute'), vC2=mr2('cent',2), v46=mr2('quarante-six'), v110=mr2('cent',3), vTr=mr2('trop');
  const tA1=mA('dizaines')-.3, tA1b=mA('unités')-.3, tA2=mA('aller'), tA2b=mA('dizaine')-.3, tA3=mA('aller-retour'), tA3b=mA('double')-.2, rep1=r50-.12, rep2=mr2('Plus')-.12, D=CRAIE.r1, U=CRAIE.r0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa29P(c,T,1,-20,78,['les dizaines,',T>=tA1b?'puis les unités':''],tA1,{taille:74,coul:'#74c0fc'});
      apprisCa29P(c,T,2,-20,310,[`pour aller à 100${NBSP}:`,T>=tA2b?"d'abord la dizaine":''],tA2,{taille:74});
      apprisCa29P(c,T,3,-20,542,[`un aller-retour${NBSP}:`,T>=tA3b?'le double':''],tA3,{taille:74,coul:'#ffd43b'});
      voitureCa29P(c,925,220,330); }
    else if(T>=rep2){ /* 64 → 70 → 100 */
      sautsCA(c,T,-42,432,176,[[64,rep2],[70,v70],[100,v100]],[['+ 6',v6],['+ 30',v30]],{taille:66});
      ligneTA(c,T,200,333,[['64',v36-.2],['+',v36-.1,J],['36',v36,OK],['=',v36+.5],['100',v36+.6]],100,{maxW:540}); routeCa29P(c,-92,496,478,26); voitureCa29P(c,-92+110+Math.min(1,Math.max(0,(T-v6)/(v36-v6)))*300,494,156,{u:Math.min(T,v36)*5}); 
      piegeTA(c,T,'B',-50,580,['100 + 64 = 164'],R2('B'),vAj,vC2+.5,{taille:60,maxW:490}); piegeTA(c,T,'C',-50,672,['64 + 46 = 110'],v46-.3,v46,vTr,{taille:60,maxW:490}); }
    else if(T>=q2){ /* de 64 km à 100 km */
      routeCa29P(c,-99,505,400,90); voitureCa29P(c,60,458,300,{u:0}); et(c,T,t64Q,'64 km',50,205,66,BLEU); if(T>=t100Q-.3) drapeauCa29P(c,462,440,235); et(c,T,t100Q,'100 km',364,120,62,VERT);
      if(T>=tComb2) ligneTA(c,T,200,605,[['64',tComb2],['+',tComb2+.1,J],['?',tComb2+.2,RG],['=',t100Q],['100',t100Q]],110,{maxW:540}); }
    else if(T>=rep1){ /* 80 + 13 = 93 */
      ligneTA(c,T,200,63,[['50',r50,D],['+',r50+.4,J],['30',r30,D],['=',r80],['80',r80,D]],104,{maxW:540}); ligneTA(c,T,200,166,[['7',r7,U],['+',r7+.4,J],['6',r6,U],['=',r13],['13',r13,U]],104,{maxW:540});
      ligneTA(c,T,200,274,[['80',r93-.6,D],['+',r93-.5,J],['13',r93-.4,U],['=',r93],['93',r93,OK]],112,{maxW:560}); routeCa29P(c,-92,496,428,28); voitureCa29P(c,200,446,172);
      piegeTA(c,T,'A',-50,556,[`83${NBSP}: la dizaine`,'de 13 oubliée'],R1('A'),rOu,rTr+.4,{taille:50,maxW:490}); piegeTA(c,T,'B',-50,672,['57 − 36 = 21'],R1('B'),rFa,rSo+.4,{taille:60,maxW:490}); }
    else if(T>=q1){ /* matin et après-midi */
      et(c,T,t57Q,`matin${NBSP}: 57 km`,200,70,66,BLEU); et(c,T,t36Q,`après-midi${NBSP}: 36 km`,200,192,52,ORANGE); routeCa29P(c,-99,505,490,86); const p=Math.min(1,Math.max(0,(T-q1)/3)); voitureCa29P(c,200-(1-p)*(1-p)*420,548,380,{u:p*9}); et(c,T,tComb,`en tout${NBSP}: ? km`,200,650,62,ROSE); }
    else if(T>=l3){ /* l'aller et le retour : le double */
      routeCa29P(c,-40,1080,98,60); routeCa29P(c,-40,1080,272,60); const P=(a,d)=>{ const u=Math.max(0,Math.min(1,(T-a)/d)); return u*u*(3-2*u); }, p1=P(tAl,1.6), p2=P(tRt-.2,1.2);
      if(T<tRt-.2) voitureCa29P(c,110+p1*830,139,190,{u:p1*14}); else voitureCa29P(c,940-p2*830,313,190,{dir:-1,u:-p2*14});
      et(c,T,tAl,'aller',T>=tRt-.2?-5:-5,45,50,BLEU); et(c,T,t45,'45 km',520,48,56,BLEU); et(c,T,tRt,'45 km',520,215,56,ORANGE); et(c,T,tRt,'retour',1010,215,50,ORANGE);
      if(T>=tDo&&T<t40a-.1) ecrire(c,`le double${NBSP}!`,520,480,140*Math.min(1.06,zoom(T,tDo,.4)),J);
      ligneTA(c,T,520,405,[['40',t40a,D],['+',t40a+.4,J],['40',t40b,D],['=',t80],['80',t80,D]],112); ligneTA(c,T,520,520,[['5',t5a,U],['+',t5a+.3,J],['5',t5b,U],['=',t10],['10',t10,U]],112); ligneTA(c,T,520,645,[['80',t90-.6,D],['+',t90-.5,J],['10',t90-.4,U],['=',t90],['90 km',t90,OK]],126); }
    else if(T>=l2){ /* 65 → 70 → 100 */
      voitureCa29P(c,60,190,260); ligneTA(c,T,680,110,[['65',s65],['+',sCo,J],[T>=s35?'35':'?',T>=s35?s35:sCo+.2,T>=s35?OK:RG],['=',s100],['100',s100]],128,{maxW:800});
      sautsCA(c,T,90,950,445,[[65,s65],[70,s70],[100,s100]],[['+ 5',s5],['+ 30',s30]],{taille:88}); if(T>=s35) ecrire(c,`il manque 35 km`,520,650,112*Math.min(1.06,zoom(T,s35,.35)),OK); }
    else if(T>=l1){ /* 46 + 38 : les dizaines, puis les unités */
      et(c,T,t46,`lundi${NBSP}: 46 km`,200,68,72,BLEU); et(c,T,t38,`mardi${NBSP}: 38 km`,800,68,72,ORANGE);
      et(c,T,tDz,'dizaines',85,235,60,ORANGE); ligneTA(c,T,670,235,[['40',t40,D],['+',t40+.4,J],['30',t30,D],['=',t70],['70',t70,D]],126); et(c,T,tUn,'unités',85,390,60,BLEU); ligneTA(c,T,670,390,[['6',t6,U],['+',t6+.3,J],['8',t8,U],['=',t14],['14',t14,U]],126);
      voitureCa29P(c,60,655,270); ligneTA(c,T,680,580,[['70',t70b,D],['+',t70b+.7,J],['14',t14b,U],['=',t84],['84 km',t84,OK]],130,{maxW:860}); }
    else { /* l'accroche : dans la voiture-école */
      c.fillStyle='#cfeafd'; c.fillRect(-140,-60,1340,860); c.fillStyle='#8ed08a'; c.fillRect(-140,330,1340,500); for(const [x,r] of [[10,66],[170,50],[1060,72],[915,48]]){ c.fillStyle='#7a4a21'; c.fillRect(x-9,290,18,90); c.fillStyle='#3a9a4a'; c.beginPath(); c.arc(x,260,r,0,7); c.fill(); }
      c.fillStyle='#5c636a'; c.beginPath(); c.moveTo(430,330); c.lineTo(640,330); c.lineTo(1130,800); c.lineTo(-60,800); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=9; c.setLineDash([44,34]); c.beginPath(); c.moveTo(535,340); c.lineTo(535,800); c.stroke(); c.setLineDash([]);
      faceCa29P(c,535,712,1.1,T>=tCon); pedalesCa29P(c,1010,500,108,T>=tPe?zoom(T,tPe,.4):0); et(c,T,finTitre+.08,'Nadège',70,62,66,BLEU); et(c,T,tMo,"monitrice d'auto-école",725,62,60,VERT); et(c,T,tPe,'ses pédales',1000,655,40,ORANGE); et(c,T,tKm,'? km',60,560,70,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`en tout${NBSP}?`,mq1('en'),mq1('tout'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['83','quatre-vingt-trois'],['21','vingt'],['93','quatre-vingt-treize']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`93${NBSP}kilomètres`,r93)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien',tComb2),ph(`lui en manque-t-il${NBSP}?`,mq2('lui'),mq2('en'),mq2('manque-t-il'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['36','trente-six'],['164','cent',2],['46','quarante-six']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`36${NBSP}kilomètres`,v36)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t84+.8,'Calculer<br>de tête');
  return { clips,FIN,titre:"Les trajets de la monitrice d'auto-école",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
