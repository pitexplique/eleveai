/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 41 : « Les avions de la contrôleuse aérienne » (micro multiplication_puissance_dix), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-fois-10-100-1000-paysage.json.
   Léonie, contrôleuse aérienne. 46 × 10 = 460 ; × 100 = 4 600 ; × 1 000 = 46 000 ; 305 × 10 = 3 050 : les chiffres glissent.
   Q1 : 58 × 100 ; A 5 800, B 580, C 58 000 → A. Q2 : 207 × 1 000 ; A 27 000, B 207 000, C 2 070 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu41P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu41P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu41P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un AVION de ligne, de côté, le nez à droite : (x, y) le centre, w ; a = l'inclinaison (négatif : il monte) */
function avionMu41P(c,x,y,w,{coul='#1c7ed6',a=0,roues=false,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(a); const k=w/400*Math.min(1.06,z); c.scale(k,k); c.lineJoin='round'; c.lineWidth=6; c.strokeStyle='#343a40';
  if(roues){ for(const g of [-40,110]){ c.beginPath(); c.moveTo(g,30); c.lineTo(g,58); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(g,62,13,0,7); c.fill(); } }
  c.fillStyle=coul; c.beginPath(); c.moveTo(-178,-18); c.lineTo(-206,-100); c.lineTo(-160,-100); c.lineTo(-104,-32); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-196,-14); c.quadraticCurveTo(-120,-40,-60,-40); c.lineTo(120,-40); c.quadraticCurveTo(196,-34,204,4); c.quadraticCurveTo(190,36,120,38); c.lineTo(-70,38); c.quadraticCurveTo(-150,26,-196,-14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(-160,8); c.lineTo(200,8); c.quadraticCurveTo(196,16,190,20); c.lineTo(-130,20); c.closePath(); c.fill(); c.fillStyle='#74c0fc'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(-104+i*28,-13,8.5,0,7); c.fill(); } c.beginPath(); c.moveTo(152,-30); c.quadraticCurveTo(184,-22,194,-6); c.lineTo(154,-6); c.closePath(); c.fill();
  c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(40,16); c.lineTo(-20,16); c.lineTo(-86,84); c.lineTo(-52,84); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-150,-6); c.lineTo(-186,18); c.lineTo(-206,18); c.lineTo(-186,-6); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Léonie : uniforme bleu nuit, casque radio et micro */
function leonieMu41P(c,x,yBas,s,o={}){ persoMu41P(c,x,yBas,s,{haut:'#364fc7',bas:'#343a40',peau:'#8d5524',cheveux:'#1a1008',coupe:'long',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-24,-405); c.lineTo(0,-372); c.lineTo(24,-405); c.closePath(); c.fill(); c.fillStyle='#fcc419'; for(const g of [-52,30]) for(const d of [0,10]) c.fillRect(g,-392+d,22,5);
  c.lineCap='round'; c.strokeStyle='#ced4da'; c.lineWidth=11; c.beginPath(); c.arc(0,-470,49,Math.PI*1.02,Math.PI*1.98); c.stroke(); c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*46-12,-488,24,42,10); c.fill(); c.stroke(); } c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-44,-448); c.quadraticCurveTo(-42,-424,-16,-430); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-431,8,0,7); c.fill(); c.restore(); }
/* L'écran RADAR : (x, y) le centre, r ; le balai tourne */
function radarMu41P(c,T,x,y,r){ c.save(); c.translate(x,y); c.fillStyle='#343a40'; c.strokeStyle='#adb5bd'; c.lineWidth=r*.06; c.beginPath(); c.roundRect(-r*1.16,-r*1.16,r*2.32,r*2.32,r*.2); c.fill(); c.stroke(); c.fillStyle='#0b3d1f'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.strokeStyle='#40c057'; c.lineWidth=r*.03; for(const k of [1,.66,.33]){ c.beginPath(); c.arc(0,0,r*k,0,7); c.stroke(); } c.beginPath(); c.moveTo(-r,0); c.lineTo(r,0); c.moveTo(0,-r); c.lineTo(0,r); c.stroke();
  const a=T*1.3; c.fillStyle='rgba(105,219,124,.35)'; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r,a-.6,a); c.closePath(); c.fill(); c.fillStyle='#ffe066'; for(const [u,v] of [[-.5,-.42],[.44,-.2],[-.2,.55],[.55,.5]]){ c.beginPath(); c.arc(u*r,v*r,r*.075,0,7); c.fill(); } c.restore(); }
/* La PISTE et le ciel, dans un cadre (x0, y0, w, h) ; tour = la tour de contrôle à droite */
function pisteMu41P(c,x0,y0,w,h,tour=true){ c.save(); c.beginPath(); c.roundRect(x0,y0,w,h,16); c.clip(); c.fillStyle='#a5d8ff'; c.fillRect(x0,y0,w,h); c.fillStyle='#69b34c'; c.fillRect(x0,y0+h*.7,w,h*.3); c.fillStyle='#495057'; c.fillRect(x0,y0+h*.78,w,h*.15); c.fillStyle='#fff'; for(let i=0;i<8;i++) c.fillRect(x0+w*(i+.25)/8,y0+h*.845,w*.06,h*.022);
  if(tour){ const x=x0+w*.88, y=y0+h*.74, e=h/300; c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4*e; c.beginPath(); c.moveTo(x-16*e,y); c.lineTo(x-11*e,y-100*e); c.lineTo(x+11*e,y-100*e); c.lineTo(x+16*e,y); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(x-22*e,y-100*e); c.lineTo(x-34*e,y-142*e); c.lineTo(x+34*e,y-142*e); c.lineTo(x+22*e,y-100*e); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(x-36*e,y-154*e,72*e,13*e); } c.restore(); }
/* Les ZÉROS rouges qui arrivent à droite : q zéros à partir de l'instant t */
function zerosMu41P(c,T,X,y,w,q,t){ for(let j=0;j<q;j++){ const tz=t+j*.12; if(T>=tz) ecrire(c,'0',X[j],y+2,w*.72*Math.min(1.1,zoom(T,tz,.35)),ROUGE_MU); } }
/* La tour, vue de l'intérieur : la grande vitre, la piste, le pupitre */
function tourMu41P(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff'; for(const [x,y,r] of [[430,180,30],[470,168,38],[512,182,28],[900,250,26],[936,240,34],[972,252,24]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#69b34c'; c.fillRect(-140,390,1340,300); c.fillStyle='#495057'; c.beginPath(); c.moveTo(300,410); c.lineTo(1200,410); c.lineTo(1200,505); c.lineTo(180,505); c.closePath(); c.fill(); c.fillStyle='#fff'; for(let i=0;i<7;i++) c.fillRect(330+i*130,452,70,9);
  const u=(T*.11)%1.25; avionMu41P(c,420+u*760,380-Math.pow(Math.max(0,u-.3),1.4)*360,240,{coul:'#e03131',a:u>.3?-.22:0,roues:u<.55});
  c.fillStyle='#343a40'; for(const x of [310,800]) c.fillRect(x,-60,20,640); c.fillStyle='#495057'; c.fillRect(-140,565,1340,240); c.fillStyle='#868e96'; c.fillRect(-140,556,1340,18); }

FILMS['fois-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.59, '01-fois-10':14.485, '02-fois-100-1000':10.24, '03-zero-milieu':13.715, '04-question':18.285, '04b-reponse':13.68, '05-question':19.67, '05b-reponse':11.6, '06-appris':12.36, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['fois-10-100-1000'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Léonie')-.08, tCo=m0('contrôleuse'), tGu=m0('guide'), tDe=m0('décoller'), tLo=m0('loin');
  const t46=m1('quarante-six'), t10=m1('dix'), tF10=m1('Fois'), tGl=m1('glisse'), tRa=m1('rang'), tUn=m1('unités'), tDz=m1('dizaines'), t460=m1('Quatre');
  const tC=m2('Cent'), g2=m2('glissent'), tD2=m2('deux'), t4600=m2('quatre'), tM=m2('Mille',2), g3=m2('Trois'), t46000=m2('quarante-six');
  const t305=m3('trois'), tDix=m3('Dix'), t3050=m3('Trois',2), tZ=m3('zéro'), g1=m3('glisse'), tNo=m3('nouveau'), tNz=m3('zéro',2);
  const t58=mq1('cinquante-huit'), t100=mq1('cent'), tComb=mq1('combien');
  const R1=w=>lettreT('04b-reponse',w), rF=mr1('Fois'), rC=mr1('cent'), rG=mr1('glissent'), r2r=mr1('deux'), t5800=mr1('cinq'), bG=mr1('glisse'), bD=mr1('dix'), cG=mr1('glisse',2), cM=mr1('mille',2);
  const t207=mq2('deux'), t1k=mq2('Un',2), t1m=mq2('mille'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), sF=mr2('Fois'), sM=mr2('mille'), sG=mr2('glissent'), s3r=mr2('trois'), t207k=mr2('deux'), aO=mr2('oublie'), aZ=mr2('milieu'), c1=mr2('glisse'), c1r=mr2('rang');
  const tA1=mA('dix'), tA1b=mA('cent'), tA1c=mA('mille'), tA2=mA('zéros'), tA3=mA('zéro'), rep1=rF-.12, rep2=sF-.12;
  const glis=(T,t,d)=>douxMU((T-t)/d);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'les chiffres glissent à gauche',520,62,56,ORANGE); apprisMu41P(c,T,1,-30,180,[`× 10${NBSP}: 1 rang`,...(T>=tA1b?[`× 100${NBSP}: 2 rangs`]:[]),...(T>=tA1c?[`× 1${NBSP}000${NBSP}: 3 rangs`]:[])],tA1,{taille:66,coul:'#74c0fc'});
      apprisMu41P(c,T,2,-30,475,['des zéros arrivent à droite'],tA2,{taille:66}); apprisMu41P(c,T,3,-30,615,['le zéro du milieu reste'],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 207 × 1 000 */
      const G=glisseMU(c,T,205,196,93,'207',{n:6,tCh:sF-.1,sauts:[[sG,3]],dur:1,zeros:false}); zerosMu41P(c,T,G.X,196,93,3,t207k+.3);
      ligneTA(c,T,205,320,[['207',sF],['×',sF+.15,J],[`1${NBSP}000`,sM],['=',t207k-.05],[`207${NBSP}000`,t207k,OK]],100,{maxW:556}); et(c,T,s3r,'3 rangs vers la gauche',205,430,46,ORANGE);
      piegeTA(c,T,'A',-54,550,['zéro du milieu oublié'],R2('A'),aO,aZ+.3,{taille:54}); piegeTA(c,T,'C',-54,660,[`1 rang${NBSP}: × 10`],R2('C'),c1,c1r+.4,{taille:58}); }
    else if(T>=q2){ /* un vol de 207 km */
      ligneTA(c,T,205,64,[['207',t207],['×',t1m-.15,J],[`1${NBSP}000`,t1m],['=',tComb2],['?',tComb2+.1,J]],104,{maxW:550});
      pisteMu41P(c,-80,130,570,236); const u=.5+.5*Math.sin(T*.6-1.2); avionMu41P(c,60+u*180,212-Math.sin(u*Math.PI)*8,190,{coul:'#2b8a3e',a:-.04});
      et(c,T,t207+.5,`vol${NBSP}: 207 km`,205,418,50,BLEU); leonieMu41P(c,28,1036,1,{brasG:[[-98,-350],[-68,-430]],brasD:[[98,-350],[94,-408]]}); et(c,T,t1k,T>=t1m?`1 km = 1${NBSP}000 m`:'1 km',330,512,46,ORANGE); radarMu41P(c,T,330,634,60); }
    else if(T>=rep1){ /* 58 × 100 */
      const G=glisseMU(c,T,205,214,138,'58',{n:4,tCh:rF-.1,sauts:[[rG,2]],dur:.9,zeros:false}); zerosMu41P(c,T,G.X,214,138,2,t5800+.3);
      ligneTA(c,T,205,360,[['58',rF],['×',rC-.15,J],['100',rC],['=',t5800-.05],[`5${NBSP}800`,t5800,OK]],104,{maxW:550}); et(c,T,r2r,'2 rangs vers la gauche',205,462,46,ORANGE);
      piegeTA(c,T,'B',-54,566,[`1 rang${NBSP}: × 10`],R1('B'),bG,bD+.3,{taille:58}); piegeTA(c,T,'C',-54,668,[`3 rangs${NBSP}: × 1${NBSP}000`],R1('C'),cG,cM+.4,{taille:58}); }
    else if(T>=q1){ /* 58 atterrissages par jour */
      ligneTA(c,T,205,64,[['58',t58],['×',t100-.15,J],['100',t100],['=',tComb],['?',tComb+.1,J]],108,{maxW:550});
      pisteMu41P(c,-80,130,570,236); const u=Math.min(1,((T-q1)*.22)%1.5); c.save(); c.beginPath(); c.roundRect(-80,130,570,236,16); c.clip(); avionMu41P(c,-10+u*300,178+Math.min(1,u*1.5)*104,190,{a:u<.66?.16:0,roues:true}); c.restore();
      et(c,T,t58+.6,'58 avions par jour',205,418,50,BLEU); leonieMu41P(c,28,1036,1,{brasG:[[-98,-350],[-68,-430]],brasD:[[98,-350],[94,-408]]}); et(c,T,t100,'100 jours',330,512,50,ORANGE); radarMu41P(c,T,330,634,60); }
    else if(T>=l3){ /* 305 × 10 : le zéro du milieu */
      avionMu41P(c,160,158,440,{coul:'#c2255c',z:zoom(T,l3+.3,.5)}); et(c,T,t305,'305 passagers',160,312,58,BLEU); if(T>=tDix) et(c,T,tDix,'10 vols',160,406,54,ORANGE);
      const G=glisseMU(c,T,775,300,168,'305',{n:4,tT:t305-.2,tCh:t305,sauts:[[g1,1]],dur:1.1,zeros:false}); if(T>=tZ&&T<tNo){ c.save(); c.strokeStyle=CRAIE.ret; c.lineWidth=9; c.beginPath(); c.arc(G.X[1]-168*glis(T,g1,1.1),302,68,-Math.PI/2,-Math.PI/2+Math.min(1,(T-tZ)/.5)*2*Math.PI); c.stroke(); c.restore(); } zerosMu41P(c,T,G.X,300,168,1,tNz);
      ligneTA(c,T,520,520,[['305',tDix],['×',tDix+.25,J],['10',tDix+.35],['=',t3050-.05],[`3${NBSP}050`,t3050,OK]],124); if(T>=tZ) et(c,T,tZ,'le zéro du milieu glisse aussi',520,655,54,ORANGE); }
    else if(T>=l2){ /* 46 × 100, puis × 1 000 */
      const m=T>=tM; avionMu41P(c,150,150,430,{}); et(c,T,l2-.6,'46 passagers',140,300,58,BLEU); if(!m) et(c,T,tC,'100 avions',140,400,54,ORANGE); else et(c,T,tM,`1${NBSP}000 avions`,140,406,52,ORANGE);
      if(!m){ const G=glisseMU(c,T,775,290,168,'46',{n:4,sauts:[[g2,2]],dur:1,zeros:false}); zerosMu41P(c,T,G.X,290,168,2,t4600); }
      else { const G=glisseMU(c,T,775,290,113,'46',{n:6,sauts:[[g3-.35,3]],dur:1,zeros:false}); zerosMu41P(c,T,G.X,290,113,3,t46000+.25); }
      et(c,T,m?g3:tD2,m?'3 rangs':'2 rangs',m?985:985,470,54,ROSE); ligneTA(c,T,440,520,[['46',tC],['×',tC+.1,J],['100',tC+.2],['=',t4600-.05],[`4${NBSP}600`,t4600,OK]],108,{maxW:780}); ligneTA(c,T,480,652,[['46',tM],['×',tM+.1,J],[`1${NBSP}000`,tM+.2],['=',t46000-.05],[`46${NBSP}000`,t46000,OK]],108,{maxW:1100}); }
    else if(T>=l1){ /* 46 × 10 */
      avionMu41P(c,150,150,430,{z:zoom(T,l1+.3,.5)}); et(c,T,t46,'46 passagers',140,300,58,BLEU); et(c,T,t10,'10 avions',140,400,54,ORANGE);
      const G=glisseMU(c,T,775,290,168,'46',{n:4,tT:t46-.2,tCh:t46,sauts:[[tGl,1]],dur:1.2,zeros:false}); zerosMu41P(c,T,G.X,290,168,1,t460+.4);
      if(T>=tGl){ const u=Math.min(1,(T-tGl)/1.2), xa=G.X[0], xb=xa-168*u; c.strokeStyle=c.fillStyle=CRAIE.ret; c.lineWidth=9; c.lineCap='round'; if(u>.15){ c.beginPath(); c.moveTo(xa,418); c.lineTo(xb+22,418); c.stroke(); c.beginPath(); c.moveTo(xb,418); c.lineTo(xb+34,400); c.lineTo(xb+34,436); c.closePath(); c.fill(); } }
      ligneTA(c,T,440,545,[['46',tF10],['×',tF10+.2,J],['10',tF10+.35],['=',t460-.05],['460',t460,OK]],124); et(c,T,tRa,'1 rang',985,496,54,ROSE); if(T>=tUn&&T<t460) et(c,T,tUn,T>=tDz-.2?'unités → dizaines':'les unités…',440,660,52,ORANGE); et(c,T,t460+.9,'460 passagers',440,660,58,VERT); }
    else { /* l'accroche : dans la tour de contrôle */
      tourMu41P(c,T); leonieMu41P(c,560,770,1.2,{brasG:[[-104,-300],[-86,-368]],brasD:[[104,-300],[140,-250]]}); c.fillStyle='#495057'; c.fillRect(-140,640,1340,200); c.fillStyle='#868e96'; c.fillRect(-140,632,1340,16); radarMu41P(c,T,900,580,104); c.fillStyle='#212529'; c.beginPath(); c.roundRect(250,596,190,46,10); c.fill(); c.fillStyle='#69db7c'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(280+i*33,619,9,0,7); c.fill(); }
      et(c,T,finTitre+.08,'Léonie',30,62,58,BLEU); et(c,T,tCo,'contrôleuse aérienne',180,160,48,VERT); if(T<tDe) et(c,T,tGu,'elle guide les avions',128,254,40,ORANGE); else if(T<tLo-.4) et(c,T,tDe,'décoller, atterrir',128,254,42,ROSE); else et(c,T,tLo-.4,'toujours bien loin',128,254,42,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',tComb),ph(`d'atterrissages${NBSP}?`,mq1("d'atterrissages"))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`5${NBSP}800`,'cinq'],['580','cinq',2],[`58${NBSP}000`,'cinquante-huit',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`5${NBSP}800${NBSP}atterrissages`,t5800)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien',tComb2),ph(`de mètres${NBSP}?`,mq2('de'),mq2('mètres',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`27${NBSP}000`,'vingt-sept'],[`207${NBSP}000`,'deux',2],[`2${NBSP}070`,'deux',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`207${NBSP}000${NBSP}m`,t207k)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t460+1.5,'Multiplier<br>par 10, 100');
  return { clips,FIN,titre:"Les avions de la contrôleuse aérienne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
