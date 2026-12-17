/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 22 : « Le calendrier de l'aide-soignant » (micro table_7), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-7-paysage.json.
   Gaël, aide-soignant : 1 semaine = 7 jours. 3 × 7 = 21 ; 8 × 7 = 8 × 5 + 8 × 2 = 56 ; 7 × 7 = 49, par cœur.
   Q1 : 6 semaines de plâtre ; A 42, B 13, C 30 → A. Q2 : 63 jours ; A 56, B 9, C 10 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta22P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa22P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa22P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Les CASES d'un calendrier, 7 par ligne : coin (x, y), case cw × ch, n lignes ; coupe = vrai : 5 colonnes bleues, un jour, 2 colonnes orange ; vis(l) = la ligne paraît ; lueur(l) = la ligne éclairée */
function casesTa22P(c,x,y,cw,ch,n,{coupe=false,ecart=0,vis=()=>true,lueur=()=>0,a=true,b=true}={}){ c.save(); c.lineWidth=Math.max(2,cw*.045); for(let l=0;l<n;l++){ if(!vis(l)) continue; for(let i=0;i<7;i++){ const f=i<5?'#74c0fc':'#ffa94d', act=coupe&&(i<5?a:b); c.fillStyle=act?f:lueur(l)?'#ffe066':'#f8f9fa'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(x+i*cw+(i>4?ecart:0)+cw*.04,y+l*ch+ch*.06,cw*.92,ch*.88,Math.min(cw,ch)*.14); c.fill(); c.stroke(); } } c.restore(); }
/* Le CALENDRIER accroché au mur : (x, y) le coin, w ; une ligne éclairée */
function calendrierTa22P(c,x,y,w,lueur){ const cw=w/7.6, h=w*.92; c.save(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x,y,w,w*.17,[14,14,0,0]); c.fill(); c.stroke(); for(const k of [.2,.4,.6,.8]){ c.fillStyle='#495057'; c.beginPath(); c.roundRect(x+w*k-5,y-13,10,26,5); c.fill(); }
  for(let i=0;i<7;i++) ecrire(c,'LMMJVSD'[i],x+cw*.3+(i+.5)*cw,y+w*.24,cw*.62,'#212529'); casesTa22P(c,x+cw*.3,y+w*.31,cw,w*.115,5,{lueur:l=>lueur&&l===1}); c.restore(); }
/* Gaël, l'aide-soignant : tunique blanche, pantalon blanc, badge bleu */
function gaelTa22P(c,x,yBas,s,o={}){ persoTa22P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#dee2e6',bottes:'#1c7ed6',peau:'#8d5524',cheveux:'#212529',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-398); c.lineTo(0,-196); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(16,-356,34,24,4); c.fill(); c.fillStyle='#fff'; c.fillRect(22,-347,22,5); c.beginPath(); c.roundRect(-44,-262,34,36,4); c.stroke(); c.restore(); }
/* Une DAME âgée : cheveux blancs en chignon, robe violette */
function dameTa22P(c,x,yBas,s,o={}){ persoTa22P(c,x,yBas,s,{haut:'#9c6ade',bas:'#9c6ade',bottes:'#495057',peau:'#f1c27d',cheveux:'#e9ecef',coupe:'chignon',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#9c6ade'; c.beginPath(); c.moveTo(-60,-220); c.lineTo(60,-220); c.lineTo(76,-92); c.lineTo(-76,-92); c.closePath(); c.fill(); c.strokeStyle='#6741d9'; c.lineWidth=5; c.beginPath(); c.moveTo(-76,-94); c.lineTo(76,-94); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*14,-464,11,0,7); c.stroke(); } c.restore(); }
/* ADAM, un garçon, la jambe dans le plâtre, deux béquilles */
function adamTa22P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#868e96'; c.lineCap='round'; c.lineWidth=12; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*112,-6); c.lineTo(sg*92,-330); c.stroke(); c.lineWidth=18; c.beginPath(); c.moveTo(sg*76,-330); c.lineTo(sg*108,-330); c.stroke(); c.beginPath(); c.moveTo(sg*74,-232); c.lineTo(sg*104,-232); c.stroke(); c.lineWidth=12; } c.restore();
  persoTa22P(c,x,yBas,s,{haut:'#f5c211',bas:'#1c7ed6',peau:'#e0ac69',cheveux:'#a8480f',brasG:[[-104,-308],[-86,-236]],brasD:[[104,-308],[86,-236]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(2,-172); c.lineTo(54,-172); c.lineTo(56,-44); c.quadraticCurveTo(80,-34,78,-8); c.lineTo(0,-8); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=4; for(const y of [-140,-110,-80,-50]){ c.beginPath(); c.moveTo(6,y); c.lineTo(50,y-10); c.stroke(); } c.restore(); }
/* Une VALISE : (x, yBas), w */
function valiseTa22P(c,x,yBas,w){ c.save(); c.strokeStyle='#4a2508'; c.lineWidth=w*.06; c.beginPath(); c.roundRect(x-w*.17,yBas-w*.82,w*.34,w*.2,w*.06); c.stroke(); c.fillStyle='#c2255c'; c.lineWidth=w*.035; c.beginPath(); c.roundRect(x-w/2,yBas-w*.68,w,w*.68,w*.08); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; for(const sg of [-1,1]) c.fillRect(x+sg*w*.28-w*.045,yBas-w*.68,w*.09,w*.68); c.restore(); }
/* La chambre : mur vert d'eau, fenêtre, lit, sol */
function chambreTa22P(c){ c.fillStyle='#e6fcf5'; c.fillRect(-140,-60,1340,860); c.fillStyle='#c3fae8'; c.fillRect(-140,430,1340,170); c.fillStyle='#dee2e6'; c.fillRect(-140,600,1340,260); c.fillStyle='#96f2d7'; c.fillRect(-140,424,1340,10);
  c.fillStyle='#adb5bd'; c.fillRect(-140,420,24,262); c.fillRect(38,520,18,170); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(-160,520,212,84,16); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-160,546,214,76,12); c.fill(); c.stroke(); }

FILMS['table-7']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.54, '01-compter':10.055, '02-decouper':13.85, '03-carre':11.825, '04-question':14.845, '04b-reponse':13.865, '05-question':15.875, '05b-reponse':14.0, '06-appris':8.43, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-7'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Gaël')-.08, tAS=m0('aide-soignant'), tLav=m0('laver'), tMan=m0('manger'), tMar=m0('marcher'), tAu=m0('Au'), tUne=m0('une'), t70=m0('sept');
  const tc=[m1('Sept',2),m1('quatorze'),m1('vingt')], tT1=m1('Trois'), tFo1=m1('fois'), tS1=m1('sept',3), tT1b=m1('trois',2), t21=m1('vingt',2);
  const tH2=m2('Huit'), tCoupe=m2('coupe'), tSe2=m2('sept'), tCi2=m2('cinq'), tPl2=m2('plus'), tDe2=m2('deux'), tH2b=m2('Huit',2), tFo2=m2('fois'), tCi2b=m2('cinq',2), t40=m2('quarante'), tH2c=m2('Huit',3), tFo2b=m2('fois',2), tDe2b=m2('deux',2), t16=m2('seize'), t40b=m2('Quarante',2), tPl2b=m2('plus',2), t16b=m2('seize',2), t56=m2('cinquante-six');
  const tSe3=m3('sept'), tFo3=m3('fois'), tSe3b=m3('sept',2), tA3=m3('Sept',3), tFo3b=m3('fois',2), tCi3=m3('cinq'), t35=m3('trente-cinq'), tPl3=m3('plus'), tB3=m3('sept',4), tFo3c=m3('fois',3), tDe3=m3('deux'), t14=m3('quatorze'), t49=m3('quarante-neuf'), tCel=m3('Celui-là'), tApp=m3('apprends-le');
  const tSiQ=mq1('six'), tAdam=mq1('Adam'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tS=mr1('Six'), tF=mr1('fois'), tC=mr1('cinq'), t30=mr1('trente'), tPlR=mr1('plus'), tSb=mr1('six',2), tFb=mr1('fois',2), tD=mr1('deux'), t12=mr1('douze'), t42=mr1('quarante-deux'), tAdd=mr1('additionne'), tSeR=mr1('sept'), tOub=mr1('oublie'), tAut=mr1('autres');
  const t63Q=mq2('soixante-trois'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tN=mr2('Neuf'), tFoR=mr2('fois'), tSR=mr2('sept'), t63=mr2('soixante-trois'), tN2=mr2('neuf',2), tEnl=mr2('enlève'), tTab=mr2('table'), tDix=mr2('dix'), t70R=mr2('soixante-dix'), tTrop=mr2('trop');
  const tA1=mA('Fois'), tAc=mA('cinq'), tA2=mA('Et'), tA7=mA('sept',2), tA49=mA('quarante-neuf'), rep1=tS-.12, rep2=tN-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa22P(c,T,1,-20,150,[`fois 7${NBSP}:`,'fois 5, plus fois 2'],tA1,{taille:88,coul:'#74c0fc'});
      apprisTa22P(c,T,2,-20,450,[`par cœur${NBSP}:`],tA2,{taille:88});
      ligneTA(c,T,46,585,[['7',tA7,J],['×',mA('fois',4),J],['7',mA('sept',3),J],['=',tA49,J],['49',tA49,J]],116,{align:'left'});
      if(T>=tA1) casesTa22P(c,745,378,50,36,7,{coupe:true,ecart:14,a:T>=tAc,b:T>=mA('deux')}); }
    else if(T>=rep2){ /* 9 lignes de 7 cases */
      ligneTA(c,T,200,60,[['9',tN,OK],['×',tFoR,J],['7',tSR],['=',t63],['63',t63]],100,{maxW:540});
      casesTa22P(c,-18,122,62,42,9,{vis:l=>T>=tN+l*.14,lueur:l=>T<tN+l*.14+.3});
      piegeTA(c,T,'A',-50,553,[`63 − 7 = 56`],R2('A'),tEnl,tTab,{taille:54});
      piegeTA(c,T,'C',-50,652,[`10 × 7 = 70${NBSP}:`,'une semaine de trop'],mr2('Et'),tDix,tTrop,{taille:46}); }
    else if(T>=q2){ /* Madame Rose rentre chez elle */
      c.fillStyle='#e6fcf5'; c.fillRect(-140,-60,680,860); c.fillStyle='#dee2e6'; c.fillRect(-140,672,680,160); c.fillStyle='#b5763a'; c.strokeStyle='#4a2508'; c.lineWidth=6; c.beginPath(); c.roundRect(70,200,250,474,[14,14,0,0]); c.fill(); c.stroke(); c.fillStyle='#d8f5a2'; c.beginPath(); c.roundRect(92,222,206,452,[8,8,0,0]); c.fill();
      gaelTa22P(c,-12,700,.82,{brasD:[[96,-320],[112,-404-Math.sin(T*5)*8]]}); dameTa22P(c,196,704,.8,{brasD:[[104,-282],[160,-180]]}); valiseTa22P(c,342,704,148);
      c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(-140,-60,700,182,0); c.fill(); ligneTA(c,T,200,60,[['63 jours',t63Q],['=',t63Q],['?',tComb2,RG],['semaines',tComb2]],90,{maxW:550}); }
    else if(T>=rep1){ /* 6 lignes : 5 colonnes et 2 colonnes */
      ligneTA(c,T,200,52,[['6',tS],['×',tF,J],['5',tC,'#74c0fc'],['=',t30],['30',t30]],92,{maxW:540});
      ligneTA(c,T,200,152,[['6',tSb],['×',tFb,J],['2',tD,'#ffa94d'],['=',t12],['12',t12]],92,{maxW:540});
      ligneTA(c,T,200,252,[['30',t42-.5],['+',t42-.4,J],['12',t42-.3],['=',t42],['42',t42,OK]],92,{maxW:540});
      casesTa22P(c,-18,318,60,32,6,{coupe:true,ecart:20,a:T>=tC,b:T>=tD});
      piegeTA(c,T,'B',-50,567,[`6 + 7 = 13`],R1('B'),tAdd,tSeR,{taille:54});
      piegeTA(c,T,'C',-50,662,['seulement 6 × 5'],R1('C'),tOub,tAut,{taille:54}); }
    else if(T>=q1){ /* Adam et son plâtre */
      c.fillStyle='#e6fcf5'; c.fillRect(-140,-60,680,860); c.fillStyle='#dee2e6'; c.fillRect(-140,640,680,200); c.fillStyle='#96f2d7'; c.fillRect(-140,632,680,9);
      gaelTa22P(c,30,700,.95,{brasD:[[106,-312],[160,-300]]}); adamTa22P(c,330,704,.82);
      c.fillStyle='#1f3b2c'; c.fillRect(-140,-60,700,182); ligneTA(c,T,200,60,[['6 semaines',tSiQ],['=',tSiQ],['?',tComb,RG],['jours',tComb]],90,{maxW:550}); }
    else if(T>=l3){ /* 7 × 7, un carré */
      casesTa22P(c,-56,62,76,78,7,{coupe:true,ecart:22,vis:l=>T>=tSe3+l*.06,a:T>=tCi3,b:T>=tDe3}); if(T>=t35) ecrire(c,'35',134,670,84,'#74c0fc'); if(T>=t14) ecrire(c,'14',422,670,84,'#ffa94d');
      ligneTA(c,T,825,95,[['7',tSe3],['×',tFo3,J],['7',tSe3b],['=',tSe3b+.3],[T>=t49?'49':'?',T>=t49?t49:tSe3b+.3,T>=t49?OK:RG]],130,{maxW:550});
      ligneTA(c,T,825,250,[['7',tA3],['×',tFo3b,J],['5',tCi3,'#74c0fc'],['=',t35],['35',t35]],100);
      ligneTA(c,T,825,370,[['7',tB3],['×',tFo3c,J],['2',tDe3,'#ffa94d'],['=',t14],['14',t14]],100);
      ligneTA(c,T,825,490,[['35',t49-.5],['+',t49-.4,J],['14',t49-.3],['=',t49],['49',t49,OK]],100,{maxW:550});
      et(c,T,tApp,`par cœur${NBSP}!`,830,635,80,ROSE,1); }
    else if(T>=l2){ /* 8 semaines : 5 colonnes et 2 colonnes */
      casesTa22P(c,-56,88,76,66,8,{coupe:true,ecart:T>=tCoupe?22:0,vis:l=>T>=tH2+l*.06,a:T>=tCi2,b:T>=tDe2}); if(T>=tCi2) ecrire(c,'5',134,46,76,'#74c0fc'); if(T>=tDe2) ecrire(c,'2',422,46,76,'#ffa94d'); if(T>=t40) ecrire(c,'40',134,670,84,'#74c0fc'); if(T>=t16) ecrire(c,'16',422,670,84,'#ffa94d');
      ligneTA(c,T,825,95,[['7',tSe2],['=',tCi2-.2],['5',tCi2,'#74c0fc'],['+',tPl2],['2',tDe2,'#ffa94d']],110);
      ligneTA(c,T,825,260,[['8',tH2b],['×',tFo2,J],['5',tCi2b,'#74c0fc'],['=',t40],['40',t40]],116,{maxW:550});
      ligneTA(c,T,825,410,[['8',tH2c],['×',tFo2b,J],['2',tDe2b,'#ffa94d'],['=',t16],['16',t16]],116,{maxW:550});
      ligneTA(c,T,825,580,[['40',t40b],['+',tPl2b,J],['16',t16b],['=',t56],['56',t56,OK]],116,{maxW:550}); }
    else if(T>=l1){ /* 3 lignes : compter de sept en sept */
      for(let i=0;i<7;i++) ecrire(c,'LMMJVSD'[i],20+i*108,62,64,'#ced4da'); casesTa22P(c,-34,104,108,112,3,{lueur:l=>T>=tc[l]&&(l===2||T<tc[l+1])&&T<tT1});
      for(let i=0;i<3;i++) if(T>=tc[i]) ecrire(c,String(7*i+7),875,160+i*112,112*Math.min(1.08,zoom(T,tc[i],.35)),i===2?OK:B);
      ligneTA(c,T,528,520,[['3',tT1],['×',tFo1,J],['7',tS1],['=',t21],['21',t21,OK]],128); ligneTA(c,T,528,650,[['3 semaines',tT1b,J],['=',t21],['21 jours',t21,OK]],84); }
    else { /* l'accroche : la chambre d'hôpital */
      chambreTa22P(c); calendrierTa22P(c,715,135,350,T>=t70);
      dameTa22P(c,425,715,.98,{brasG:[[-100,-290],[-126,-262]]}); gaelTa22P(c,205,715,1.1,{brasD:[[100,-280],[108,-240]]}); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(312,456,15,0,7); c.fill();
      et(c,T,finTitre+.08,'Gaël',205,56,62,BLEU); et(c,T,tAS,'aide-soignant',560,56,62,VERT); if(T<tAu) et(c,T,T>=tMar?tMar:T>=tMan?tMan:tLav,'il aide à '+(T>=tMar?'marcher':T>=tMan?'manger':'se laver'),820,640,60,ORANGE); et(c,T,tUne,T>=t70?'1 semaine = 7 jours':'1 semaine',835,640,54,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',tComb),ph(`de jours${NBSP}?`,mq1('de'),mq1('jours'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['42','quarante-deux'],['13','treize'],['30','trente']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`42${NBSP}jours`,t42)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien',tComb2),ph(`de semaines${NBSP}?`,mq2('de'),mq2('semaines'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['56','cinquante-six'],['9','neuf'],['10','dix']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`9${NBSP}semaines`,tN2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t56+.8,'La table<br>de 7');
  return { clips,FIN,titre:"Le calendrier de l'aide-soignant",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
