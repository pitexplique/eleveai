/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 22 : « Les savons du savonnier » (micro ce2_division_lien_multiplication), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-diviser-multiplier-paysage.json.
   Hugo, savonnier : 54 savons en boîtes de 6. 54 ÷ 6 = ? → 6 × ? = 54 dans la table de 6 ; 6 × 9 = 54 donc 54 ÷ 6 = 9 boîtes.
   Famille : 6 × 9 = 54 donne 54 ÷ 6 = 9 et 54 ÷ 9 = 6.
   Q1 : 7 × 8 = 56 ; 56 ÷ 8 = ? A 48, B 7, C 64 → B (la multiplication donne la réponse toute faite).
   Q2 : 35 savons, boîtes de 5 ; quelle égalité aide ? A 5 × 7 = 35, B 35 × 5, C 5 + 30 = 35 → A (35 ÷ 5 = 7 boîtes).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md22P).
   ============================================================ */

/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd22PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }
/* Un savon vu de face : (x, y) le centre, w la largeur */
const COUL_SAVON_MD22=['#f783ac','#8ce99a','#ffd43b','#b197fc','#74c0fc','#ffa94d'];
function savonMd22PE(c,x,y,w,coul='#f783ac'){ const h=w*.62; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=Math.max(2,w*.05);
  c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h*.35); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.roundRect(x-w*.32,y-h*.3,w*.4,h*.18,h*.09); c.fill(); }
/* Une boîte en carton ouverte : (x, yBas), w ; n savons dedans (rangées de 3) ; txt écrit sur le devant */
function boiteMd22PE(c,x,yBas,w,n,{txt='',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*.62;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.62,-h*1.75,w*1.24,h*1.95,20); c.fill(); }
  c.fillStyle='#a8743f'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(-w*.42,-h*1.22); c.lineTo(w*.42,-h*1.22); c.lineTo(w/2,-h); c.closePath(); c.fill();
  const ws=w*.27; for(let i=0;i<n;i++){ const rg=Math.floor(i/3), col=i%3, nb=Math.min(3,n-rg*3);
    savonMd22PE(c,(col-(nb-1)/2)*ws*1.08,-h*1.05-(1-rg)*ws*.42+(rg?ws*.1:0)-ws*.2,ws,COUL_SAVON_MD22[i%6]); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(3,w*.025); c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  if(txt) ecrire(c,txt,0,-h*.5,h*.62,'#5c3a1e'); c.restore(); }
/* HUGO, le savonnier : chemise verte, tablier blanc, gants bleus, un couteau à savon */
function hugoMd22PE(c,x,yBas,s=1,{coupe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-44,-400,88,300,14); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-400); c.lineTo(-40,-430); c.moveTo(30,-400); c.lineTo(40,-430); c.stroke();
  /* le couteau, main droite (côté gauche de l'image) */
  const a=coupe*.3; c.save(); c.translate(-86,-320); c.rotate(-.3+a);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-8,-10,16,44,5); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-7,-10); c.lineTo(-7,-90); c.lineTo(9,-70); c.lineTo(9,-10); c.closePath(); c.fill(); c.restore();
  c.strokeStyle='#2b8a3e'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-84,-326); c.moveTo(40,-400); c.lineTo(60,-280); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(-86,-320,17,0,7); c.arc(62,-272,17,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-504,44,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-490,6,0,7); c.arc(15,-490,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'atelier : mur clair, étagère de boîtes, établi, carrelage */
function atelierMd22PE(c){ c.fillStyle='#f1f3f5'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#ced4da'; c.fillRect(-120,590,1300,180); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let x=-120;x<1180;x+=90){ c.beginPath(); c.moveTo(x,590); c.lineTo(x,770); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-60,500,780,34); c.fillRect(-30,534,26,70); c.fillRect(660,534,26,70); }
/* Un pain de savon sur l'établi, déjà entamé */
function painSavonMd22PE(c,x,yBas,w){ const h=w*.45; c.fillStyle='#e599f7'; c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=3;
  c.beginPath(); c.roundRect(x-w/2,yBas-h,w*.72,h,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(x+w*.26,yBas-h,w*.24,h,10); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.roundRect(x-w*.42,yBas-h*.85,w*.3,h*.16,6); c.fill(); }
/* Une ardoise de bois : (x, y, w, h) */
function ardoiseMd22PE(c,x,y,w,h){ c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-12,y-12,w+24,h+24,18); c.fill();
  c.fillStyle='#2b3a33'; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); }
/* Une étiquette à une ou deux lignes dans UN seul cadre (x, y) le centre */
function etiquette2Md22PE(c,lignes,x,y,taille,{coul='#212529',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.08,z), t=taille*k;
  c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`; const lh=t*1.2, w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, h=lh*lignes.length+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,t*.4); c.fill(); }
  c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y-h/2+t*.225+lh*(i+.5)+t*.04)); c.restore(); }
/* Une flèche courbe de (x0, y0) à (x1, y1), u (0 → 1) */
function flecheMd22PE(c,x0,y0,x1,y1,coul,u=1){ if(u<=0) return; const xe=x0+(x1-x0)*u, ye=y0+(y1-y0)*u; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=7; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(xe,ye); c.stroke(); if(u<.95) return; const a=Math.atan2(y1-y0,x1-x0);
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1-26*Math.cos(a-.45),y1-26*Math.sin(a-.45)); c.lineTo(x1-26*Math.cos(a+.45),y1-26*Math.sin(a+.45)); c.closePath(); c.fill(); }

FILMS['diviser-multiplier']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.14,'01-chercher':8.22,'02-table':7.44,'03-famille':9.14,'04-question':16.695,'04b-reponse':11.625,
    '05-question':20.805,'05b-reponse':8.215,'06-appris':9.115,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-chercher':1.0,'02-table':1.0,'03-famille':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ch,ta,fa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tHugo0=m0('Hugo'), tSavonnier0=m0('savonnier'), tBoites0=m0('boîtes'), tSix0=m0('six'), tIl0=m0('il',2), t54_0=m0('cinquante-quatre');
  const m1=(w,k=1)=>mot('01-chercher',w,k), t54_1=m1('Cinquante-quatre'), tDiv1=m1('divisé'), tSix1=m1('six'), tTable1=m1('table'), tSix1b=m1('six',2), tSix1c=m1('six',3), tFois1=m1('fois'), tCombien1=m1('combien'), t54_1b=m1('cinquante-quatre',2);
  const m2=(w,k=1)=>mot('02-table',w,k), tSix2=m2('Six'), tFois2=m2('fois'), tNeuf2=m2('neuf'), t54_2=m2('cinquante-quatre'), t54_2b=m2('cinquante-quatre',2), tDiv2=m2('divisé'), tSix2b=m2('six',2), tNeuf2b=m2('neuf',2), tBoites2=m2('boîtes');
  const m3=(w,k=1)=>mot('03-famille',w,k), tMult3=m3('multiplication'), tDeux3=m3('deux'), t54_3=m3('cinquante-quatre'), tDiv3=m3('divisé'), tSix3=m3('six'), tNeuf3=m3('neuf'),
    t54_3b=m3('cinquante-quatre',2), tDiv3b=m3('divisé',2), tNeuf3b=m3('neuf',2), tSix3b=m3('six',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tHugoQ=mq1('Hugo'), tSeptQ=mq1('sept'), tFoisQ=mq1('fois'), tHuitQ=mq1('huit'), t56Q=mq1('cinquante-six'), t56Q2=mq1('cinquante-six',2), tDivQ=mq1('divisé'), tHuitQ2=mq1('huit',2);
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tSeptR=mr1('Sept'), tFoisR=mr1('fois'), tHuitR=mr1('huit'), t56R=mr1('cinquante-six'), tDoncR=mr1('donc'), t56R2=mr1('cinquante-six',2),
    tDivR=mr1('divisé'), tHuitR2=mr1('huit',2), tSeptR2=mr1('sept',2), tLaR=mr1('La'), tReponseR=mr1('réponse',2), tTouteR=mr1('toute');
  const mq2=(w,k=1)=>mot('05-question',w,k), t35Q=mq2('Trente-cinq'), tSavonsQ=mq2('savons'), tBoitesQ=mq2('boîtes'), tCinqQ=mq2('cinq'), tNombreQ=mq2('nombre');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tCinqR=mr2('Cinq'), tFoisR2=mr2('fois'), tSeptS=mr2('sept'), t35R=mr2('trente-cinq'), t35R2=mr2('trente-cinq',2), tDivR2=mr2('divisé'), tCinqR2=mr2('cinq',2), tSeptS2=mr2('sept',2), tBoitesR=mr2('boîtes');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPourA=mA('Pour'), tSixA=mA('six'), tFoisA=mA('fois'), tCombienA=mA('combien'), t54A=mA('cinquante-quatre'), tUneA=mA('une'), tDonneA=mA('donne');
  const finTitre=tHugo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const FB=[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok], FQ=[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPourA) ecrire(c,`÷${NBSP}: je cherche dans la table`,0,200,62*zoom(T,tPourA,.4),'#74c0fc','left');
      formuleMd22PE(c,T,230,330,['6','×','?','=','54'],[tSixA,tFoisA,tCombienA,t54A,t54A],76,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      if(T>=tUneA) ecrire(c,'une multiplication',0,460,62*zoom(T,tUneA,.4),'#ffd43b','left');
      if(T>=tDonneA) ecrire(c,'donne 2 divisions',0,580,62*zoom(T,tDonneA,.4),'#8ce99a','left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=fa){ famille(c,T); tab.maj(); return; }
    if(T>=ta){ table(c,T); tab.maj(); return; }
    if(T>=ch){ /* 01 : 54 ÷ 6 = ? ; dans la table de 6 : 6 × ? = 54 */
      formuleMd22PE(c,T,528,160,['54','÷','6','=','?'],[t54_1,tDiv1,tSix1,tSix1+.3,tSix1+.3],110,FQ);
      if(T>=tTable1) etiquetteME(c,'dans la table de 6',528,335,60,{z:zoom(T,tTable1,.45),coul:ORANGE});
      formuleMd22PE(c,T,528,510,['6','×','?','=','54'],[tSix1c,tFois1,tCombien1,t54_1b,t54_1b],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      tab.maj(); return; }
    /* l'accroche : l'atelier, Hugo et son pain de savon, une boîte de 6 */
    atelierMd22PE(c);
    painSavonMd22PE(c,480,500,300);
    if(T>=tBoites0) boiteMd22PE(c,160,500,260,6,{txt:T>=tSix0?'6':'',z:zoom(T,tBoites0,.4)});
    hugoMd22PE(c,880,700,.95,{coupe:Math.max(0,Math.sin(T*3))});
    if(T>=tHugo0&&T<tIl0) etiquetteME(c,'Hugo',600,90,62,{z:zoom(T,tHugo0,.45),coul:BLEU});
    if(T>=tSavonnier0&&T<tIl0) etiquetteME(c,'savonnier',600,195,56,{z:zoom(T,tSavonnier0,.45),coul:ORANGE});
    if(T>=tSix0) etiquetteME(c,'boîtes de 6',190,190,56,{z:zoom(T,tSix0,.45),coul:ORANGE});
    if(T>=t54_0) etiquetteME(c,'54 savons',600,130,64,{z:zoom(T,t54_0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* 02 : neuf boîtes de 6 ; 6 × 9 = 54, donc 54 ÷ 6 = 9 */
  function table(c,T){
    for(let k=0;k<9;k++){ const t=ta+.05+k*.08; if(T<t) continue;
      boiteMd22PE(c,105+(k%3)*170,250+Math.floor(k/3)*190,150,6,{z:zoom(T,t,.4),lueur:T>=tBoites2?.7:0}); }
    formuleMd22PE(c,T,790,200,['6','×','9','=','54'],[tSix2,tFois2,tNeuf2,t54_2,t54_2],90,FB);
    if(T>=t54_2b) etiquetteME(c,'donc',790,300,52,{z:zoom(T,t54_2b,.45),coul:'#495057'});
    formuleMd22PE(c,T,790,410,['54','÷','6','=','9'],[t54_2b,tDiv2,tSix2b,tNeuf2b,tNeuf2b],90,FB);
    if(T>=tBoites2) etiquetteME(c,'9 boîtes',790,570,60,{z:zoom(T,tBoites2,.45),coul:VERT,lueur:1});
  }
  /* 03 : la famille de calculs */
  function famille(c,T){
    if(T>=tMult3) etiquetteME(c,'une multiplication',528,75,58,{z:zoom(T,tMult3,.45),coul:BLEU});
    formuleMd22PE(c,T,528,220,['6','×','9','=','54'],[fa,fa,fa,fa,fa],96,FB);
    flecheMd22PE(c,420,290,285,420,'#ffd43b',entreE(T,tDeux3-.1,tDeux3+.4));
    flecheMd22PE(c,636,290,775,420,'#ffd43b',entreE(T,tDeux3-.1,tDeux3+.4));
    formuleMd22PE(c,T,285,500,['54','÷','6','=','9'],[t54_3,tDiv3,tSix3,tNeuf3,tNeuf3],84,FB);
    formuleMd22PE(c,T,785,500,['54','÷','9','=','6'],[t54_3b,tDiv3b,tNeuf3b,tSix3b,tSix3b],84,FB);
    if(T>=tDeux3) etiquetteME(c,'2 divisions',528,650,58,{z:zoom(T,tDeux3,.45),coul:ORANGE});
  }
  /* Q1 : l'ardoise d'Hugo : 7 × 8 = 56 ; 56 ÷ 8 = ? ; réponse : 7 */
  function question1(c,T){ const enR=T>=r1;
    ardoiseMd22PE(c,30,150,460,340);
    if(T>=tHugoQ) etiquetteME(c,'Hugo sait :',260,72,52,{z:zoom(T,tHugoQ,.45),coul:BLEU});
    formuleMd22PE(c,T,260,250,['7','×','8','=','56'],[tSeptQ,tFoisQ,tHuitQ,t56Q,t56Q],80,FB);
    const X=formuleMd22PE(c,T,260,410,['56','÷','8','=',enR&&T>=tSeptR2?'7':'?'],[t56Q2,tDivQ,tHuitQ2,tHuitQ2+.3,enR&&T>=tSeptR2?tSeptR2:tHuitQ2+.3],80,enR&&T>=tSeptR2?FB:FQ);
    if(enR){ flecheMd22PE(c,440,292,440,368,'#ffd43b',entreE(T,tDoncR-.1,tDoncR+.4));
      if(T>=tLaR) etiquette2Md22PE(c,T>=tTouteR?['la réponse',`toute faite${NBSP}!`]:['la réponse'],260,T>=tTouteR?598:562,50,{z:zoom(T,tLaR,.45),coul:VERT,lueur:T>=tTouteR?1:0}); }
  }
  /* Q2 : 35 savons, boîtes de 5 ; réponse : 5 × 7 = 35, donc 35 ÷ 5 = 7 boîtes */
  const TAS=[7,7,6,6,5,4];
  function question2(c,T){ const enR=T>=r2;
    if(!enR||T<tCinqR){ let n=0;
      TAS.forEach((nb,rg)=>{ for(let i=0;i<nb;i++){ const t=t35Q+n*.025; if(T>=t) savonMd22PE(c,256+(i-(nb-1)/2)*64,525-rg*42,58,COUL_SAVON_MD22[(n*5)%6]); n++; } }); }
    if(!enR){
      if(T>=t35Q) etiquetteME(c,'35 savons',256,80,56,{z:zoom(T,t35Q,.45),coul:ROSE});
      if(T>=tNombreQ) etiquetteME(c,`nombre de boîtes${NBSP}?`,256,180,50,{z:zoom(T,tNombreQ,.45),coul:ROSE,lueur:1});
      if(T>=tBoitesQ) boiteMd22PE(c,95,690,150,0,{txt:T>=tCinqQ?'5':'',z:zoom(T,tBoitesQ,.4)});
      if(T>=tCinqQ) etiquetteME(c,'boîtes de 5',345,640,48,{z:zoom(T,tCinqQ,.45),coul:ORANGE});
      return; }
    formuleMd22PE(c,T,256,70,['5','×','7','=','35'],[tCinqR,tFoisR2,tSeptS,t35R,t35R],76,FB);
    formuleMd22PE(c,T,256,170,['35','÷','5','=','7'],[t35R2,tDivR2,tCinqR2,tSeptS2,tSeptS2],76,FB);
    for(let i=0;i<7;i++){ const t=r2+.3+i*((tSeptS2-r2-.5)/7); if(T<t) continue; const haut=i<4;
      boiteMd22PE(c,haut?70+i*120:130+(i-4)*120,haut?410:580,112,5,{z:zoom(T,t,.4),lueur:T>=tSeptS2?.7:0}); }
    if(T>=tBoitesR) etiquetteME(c,'7 boîtes',256,660,52,{z:zoom(T,tBoitesR,.45),coul:VERT,lueur:1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('Hugo sait que',[tHugoQ,mq1('sait'),mq1('que')]),phraseE('7 × 8 = 56.',[tSeptQ,tFoisQ,tHuitQ,t56Q,t56Q])];
  qa.jusque('Combien'); phrase1.push(phraseE(`Combien font 56 ÷ 8${NBSP}?`,[mq1('Combien'),mq1('font',2),t56Q2,tDivQ,tHuitQ2]));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('35 savons,',[t35Q,tSavonsQ]),phraseE('en boîtes de 5.',[mq2('en'),tBoitesQ,mq2('de'),tCinqQ])];
  qb.jusque('Quelle'); phrase2.push(qb('Quelle égalité aide')); phrase2.push(qb('à trouver le nombre')); phrase2.push(qb(`de boîtes${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['48',tqa('A'),tqa('quarante-huit')],['7',tqa('B'),tqa('sept',2)],['64',tqa('C'),tqa('soixante-quatre')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('56 ÷ 8 = 7',[t56R2,tDivR,tHuitR2,tSeptR2,tSeptR2])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5 × 7 = 35',tqb('A'),tqb('trente-cinq',2)],['35 × 5',tqb('B'),tqb('cinq',3)],['5 + 30 = 35',tqb('C'),tqb('trente-cinq',4)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`35 ÷ 5 = 7${NBSP}boîtes`,[t35R2,tDivR2,tCinqR2,tSeptS2,tBoitesR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tNeuf2b+.8,'Diviser<br>avec la table');
  return { clips,FIN,titre:'Les savons du savonnier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ch,ta,fa,q1,r1,q2,r2,ap,f],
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
