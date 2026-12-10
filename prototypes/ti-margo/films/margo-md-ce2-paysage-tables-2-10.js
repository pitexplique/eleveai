/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 14 : « Les tabourets de la chaisière » (micro ce2_tables_2_3_4_5_10), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-tables-2-10-paysage.json.
   Léa, chaisière : un tabouret a 3 pieds, une chaise 4. Cinq tabourets : 3, 6, 9, 12, 15 → 5 × 3 = 15. Six chaises : 6 × 4 = 24 ; 6 × 2 = 12, le double de 12 = 24.
   Les vis : 7 × 10 = 70 ; par boîtes de 5, la moitié : 7 × 5 = 35.
   Q1 : 8 tabourets, combien de pieds ? A 11, B 24, C 21 → B (3, 6 … 24 ; 8 × 3 = 24 ; 11 = 8 + 3 barré).
   Q2 : 40 pieds, combien de chaises ? A 8, B 36, C 10 → C (10 × 4 = 40).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md14P).
   ============================================================ */

/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleMd14PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }

/* Un tabouret à TROIS pieds : (x, yBas), h la hauteur ; lueur (0 → 1) */
function tabouretMd14PE(c,x,yBas,h,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  const rx=h*.4, ry=h*.11, ys=-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-h*.5,rx*1.35,h*.62,0,0,7); c.fill(); }
  c.lineCap='round';
  c.strokeStyle='#8a5a2b'; c.lineWidth=h*.07; c.beginPath(); c.moveTo(0,ys+ry*.6); c.lineTo(0,-h*.16); c.stroke();
  c.strokeStyle='#a9713a'; c.lineWidth=h*.08; c.beginPath(); c.moveTo(-rx*.62,ys+ry); c.lineTo(-rx*.98,0); c.moveTo(rx*.62,ys+ry); c.lineTo(rx*.98,0); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=h*.035; c.beginPath(); c.moveTo(-rx*.84,-h*.38); c.lineTo(rx*.84,-h*.38); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(0,ys+h*.05,rx,ry,0,0,7); c.fill();
  c.fillStyle='#c98b4f'; c.beginPath(); c.ellipse(0,ys,rx,ry,0,0,7); c.fill();
  c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=2; c.beginPath(); c.ellipse(0,ys,rx*.6,ry*.55,0,0,7); c.stroke();
  c.restore(); }
/* Une chaise à QUATRE pieds, de trois quarts : (x, yBas), h la hauteur (dossier compris) ; lueur */
function chaiseMd14PE(c,x,yBas,h,{z=1,lueur=0,coul='#c98b4f'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  const w=h*.5, dx=h*.16, dy=h*.1, ys=-h*.47;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-h*.1,-h-h*.06,w+dx+h*.2,h*1.1,20); c.fill(); }
  c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=h*.05;
  /* pieds arrière (qui montent en dossier) */
  c.beginPath(); c.moveTo(-w/2+dx,-dy); c.lineTo(-w/2+dx,-h); c.moveTo(w/2+dx,-dy); c.lineTo(w/2+dx,-h); c.stroke();
  c.fillStyle='#a9713a'; for(const yy of [-h*.92,-h*.78]){ c.beginPath(); c.roundRect(-w/2+dx,yy,w,h*.07,4); c.fill(); }
  /* l'assise */
  c.fillStyle=coul; c.beginPath(); c.moveTo(-w/2,ys); c.lineTo(w/2,ys); c.lineTo(w/2+dx,ys-dy); c.lineTo(-w/2+dx,ys-dy); c.closePath(); c.fill();
  c.fillStyle='#8a5a2b'; c.fillRect(-w/2,ys,w,h*.05);
  /* pieds avant */
  c.strokeStyle='#a9713a'; c.lineWidth=h*.055; c.beginPath(); c.moveTo(-w/2+h*.02,ys+h*.04); c.lineTo(-w/2+h*.02,0); c.moveTo(w/2-h*.02,ys+h*.04); c.lineTo(w/2-h*.02,0); c.stroke();
  c.restore(); }
/* Une boîte de vis : (x, y) le centre, w, h ; txt le nombre écrit dessus */
function boiteVisMd14PE(c,x,y,w,h,txt,{z=1,coul='#e9c46a',taille=50}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle=coul; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,8); c.fill(); c.stroke();
  c.fillStyle='rgba(138,90,43,.25)'; c.fillRect(-w/2,-h/2,w,h*.16);
  ecrire(c,txt,0,h*.08,taille,'#212529'); c.restore(); }
/* Un fagot de pieds de chaise (bouts ronds empilés) : (x, yBas), r le rayon d'un bout */
function fagotMd14PE(c,x,yBas,r,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  const rangs=[6,5,4,3,2]; rangs.forEach((n,j)=>{ for(let i=0;i<n;i++){ const cx=(i-(n-1)/2)*r*2.05, cy=-r-j*r*1.8;
    c.fillStyle='#c98b4f'; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill(); c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.stroke();
    c.strokeStyle='rgba(138,90,43,.6)'; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,r*.5,0,7); c.stroke(); } });
  c.restore(); }
/* LÉA, la chaisière : tablier de cuir, chignon ; elle visse (à gauche) avec un tournevis ; visse (−1 → 1) */
function leaMd14PE(c,x,yBas,s=1,{visse=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-210,36,210,8); c.roundRect(4,-210,36,210,8); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-54,-430,108,240,26); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-46,-380,92,250,14); c.fill(); c.fillStyle='#6b4423'; c.fillRect(-30,-300,60,46);
  c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,-380); c.lineTo(-20,-440); c.moveTo(40,-380); c.lineTo(20,-440); c.stroke();
  /* le bras qui visse, le tournevis */
  const a=visse*.15; c.strokeStyle='#ffd43b'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-110,-300); c.stroke();
  c.save(); c.translate(-118,-290); c.rotate(a); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-14,-10,28,50,8); c.fill(); c.fillStyle='#adb5bd'; c.fillRect(-4,38,8,56); c.restore();
  c.strokeStyle='#ffd43b'; c.beginPath(); c.moveTo(40,-400); c.lineTo(60,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-112,-296,15,0,7); c.arc(62,-292,14,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#2b1a0e'; c.beginPath(); c.arc(0,-506,44,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(24,-540,22,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-494,6,0,7); c.arc(15,-494,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'atelier : murs de planches, établi, copeaux au sol */
function atelierMd14PE(c,T=0){ c.fillStyle='#e8c99b'; c.fillRect(-120,-60,1300,820);
  c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let k=0;k<14;k++){ c.beginPath(); c.moveTo(-120+k*100,-60); c.lineTo(-120+k*100,640); c.stroke(); }
  c.fillStyle='#b08050'; c.fillRect(-120,640,1300,120);
  c.strokeStyle='#f3d9a4'; c.lineWidth=4; for(let k=0;k<22;k++){ const xx=-60+(k*97)%1200, yy=660+(k*37)%50; c.beginPath(); c.arc(xx,yy,9,0,Math.PI*1.5); c.stroke(); } }
/* Un trait rouge qui barre un calcul sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreMd14PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['tables-2-10']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.275,'01-table-3':10.72,'02-table-4':13.605,'03-tables-5-10':10.85,'04-question':14.655,'04b-reponse':13.68,
    '05-question':17.135,'05b-reponse':5.49,'06-appris':9.16,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-table-3':1.2,'02-table-4':1.2,'03-tables-5-10':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,t3,t4,t5,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLea0=m0('Léa'), tChais0=m0('chaisière'), tTab0=m0('tabourets'), tUn0=m0('Un'), tTrois0=m0('trois'), tChaise0=m0('chaise'), tQuatre0=m0('quatre'), tCombien0=m0('Combien');
  const m1=(w,k=1)=>mot('01-table-3',w,k), tCinq1=m1('Cinq'), tN3=[m1('trois',4),m1('six'),m1('neuf'),m1('douze'),m1('quinze')], tCinq1b=m1('Cinq',2), tFois1=m1('fois'), tTrois1b=m1('trois',5), t15=m1('quinze',2);
  const m2=(w,k=1)=>mot('02-table-4',w,k), tSix2=m2('Six'), tSix2b=m2('six',2), tFois2=m2('fois'), tQuatre2=m2('quatre',2), t24a=m2('vingt-quatre'),
    tSix2c=m2('six',3), tFois2b=m2('fois',2), tDeux2=m2('deux'), t12a=m2('douze'), tDouble2=m2('double'), tDe2=m2('de',2), t12b=m2('douze',2), t24b=m2('vingt-quatre',2), tFois2c=m2('Fois',3), tDD2=m2('double',3);
  const m3=(w,k=1)=>mot('03-tables-5-10',w,k), tBoites3=m3('boîtes'), tDix3=m3('dix'), tSept3=m3('sept'), tFois3=m3('fois'), tDix3b=m3('dix',2), t70=m3('soixante-dix'),
    tBoites3b=m3('boîtes',2), tCinq3=m3('cinq'), tMoitie3=m3('moitié'), tSept3b=m3('sept',2), tFois3b=m3('fois',2), tCinq3b=m3('cinq',2), t35=m3('trente-cinq');
  const mq1=(w,k=1)=>mot('04-question',w,k), tHuitQ=mq1('huit'), tTabQ=mq1('tabourets'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tN8=[mr1('Trois'),mr1('six'),mr1('neuf'),mr1('douze'),mr1('quinze'),mr1('dix-huit'),mr1('vingt'),mr1('vingt-quatre')],
    tHuitR=mr1('Huit'), tFoisR=mr1('fois'), tTroisR=mr1('trois',2), t24R=mr1('vingt-quatre',2), tOnze=mr1('Onze'), tHuitR2=mr1('huit',2), tPlusR=mr1('plus'), tTroisR2=mr1('trois',3);
  const mq2=(w,k=1)=>mot('05-question',w,k), t40Q=mq2('quarante'), tPiedsQ=mq2('pieds'), tChaisesQ=mq2('chaises'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tDixR=mr2('Dix'), tFoisR2=mr2('fois'), tQuatreR2=mr2('quatre'), t40R=mr2('quarante'), tChaisesR=mr2('chaises');
  const mA=(w,k=1)=>mot('06-appris',w,k), tDeuxA=mA('deux'), tQuatreA=mA('quatre'), tCinqA=mA('cinq');
  const finTitre=tLea0-.08;

  /* 01 : cinq tabourets et le compte de 3 en 3 */
  function table3(c,T){
    for(let k=0;k<5;k++){ const x=128+200*k, t=tCinq1+k*.15; if(T<t) continue;
      tabouretMd14PE(c,x,540,240,{z:zoom(T,t,.4),lueur:T>=tN3[k]&&T<tCinq1b?.8:0});
      if(T>=tN3[k]) rondNombreE(c,['3','6','9','12','15'][k],x,615,52,{z:zoom(T,tN3[k],.5),coul:k===4?CRAIE.ok:CRAIE.jaune}); }
    if(T<tCinq1b){ if(T>=tCinq1) etiquetteME(c,`5 tabourets de 3 pieds`,528,110,58,{z:zoom(T,tCinq1,.45),coul:'#8a5a2b'}); }
    else formuleMd14PE(c,T,528,110,['5','×','3','=','15'],[tCinq1b,tFois1,tTrois1b,t15,t15],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
  }
  /* 02 : six chaises ; 6 × 4 = 24 ; 6 × 2 = 12 ; le double de 12 = 24 */
  function table4(c,T){
    for(let k=0;k<6;k++){ const x=95+172*k, t=tSix2+k*.12; if(T>=t) chaiseMd14PE(c,x,705,185,{z:zoom(T,t,.4)}); }
    if(T<tSix2b){ if(T>=tSix2) etiquetteME(c,`6 chaises de 4 pieds`,528,95,58,{z:zoom(T,tSix2,.45),coul:'#8a5a2b'}); }
    else formuleMd14PE(c,T,528,95,['6','×','4','=','24'],[tSix2b,tFois2,tQuatre2,t24a,t24a],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tSix2c) formuleMd14PE(c,T,528,215,['6','×','2','=','12'],[tSix2c,tFois2b,tDeux2,t12a,t12a],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#74c0fc']);
    if(T>=tDouble2) formuleMd14PE(c,T,528,330,['double de 12','=','24'],[tDouble2,t24b,t24b],80,['#74c0fc',CRAIE.blanc,CRAIE.ok]);
    if(T>=tFois2c) etiquetteME(c,`× 4${NBSP}: le double du double${NBSP}!`,528,422,50,{z:zoom(T,tFois2c,.45),coul:'#e67700',lueur:T>=tDD2?1:0});
  }
  /* 03 : boîtes de 10 vis, boîtes de 5 vis */
  function tables5_10(c,T){
    for(let k=0;k<7;k++){ const x=60+105*k;
      if(T>=tBoites3+k*.1) boiteVisMd14PE(c,x,150,95,110,'10',{z:zoom(T,tBoites3+k*.1,.4)});
      if(T>=tBoites3b+k*.1) boiteVisMd14PE(c,x,425,95,72,'5',{z:zoom(T,tBoites3b+k*.1,.4),coul:'#a5d8ff',taille:46}); }
    if(T>=tDix3) etiquetteME(c,'10 vis',920,150,56,{z:zoom(T,tDix3,.45),coul:'#8a5a2b'});
    if(T>=tSept3) formuleMd14PE(c,T,400,285,['7','×','10','=','70'],[tSept3,tFois3,tDix3b,t70,t70],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tCinq3) etiquetteME(c,'5 vis',920,425,56,{z:zoom(T,tCinq3,.45),coul:'#1864ab'});
    if(T>=tMoitie3) etiquetteME(c,'la moitié',920,575,56,{z:zoom(T,tMoitie3,.45),coul:'#e67700',lueur:1});
    if(T>=tSept3b) formuleMd14PE(c,T,400,575,['7','×','5','=','35'],[tSept3b,tFois3b,tCinq3b,t35,t35],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
  }

  /* Q1 : huit tabourets (2 rangées de 4), x < 512 */
  const TB=[]; for(let j=0;j<2;j++) for(let i=0;i<4;i++) TB.push([60+125*i,j?440:225]);
  function question1(c,T){ const enR=T>=r1;
    TB.forEach(([x,y],k)=>{ const t=enR?0:tHuitQ+k*.1; if(T<t) return;
      tabouretMd14PE(c,x,y,135,{z:enR?1:zoom(T,t,.4),lueur:enR&&T>=tN8[k]&&T<tHuitR?.8:0});
      if(enR&&T>=tN8[k]) rondNombreE(c,['3','6','9','12','15','18','21','24'][k],x,y-58,38,{z:zoom(T,tN8[k],.5),coul:k===7?CRAIE.ok:CRAIE.jaune}); });
    if(!enR){
      if(T>=tHuitQ) etiquetteME(c,'8 tabourets',245,565,56,{z:zoom(T,tHuitQ,.45),coul:'#8a5a2b'});
      if(T>=tCombienQ) etiquetteME(c,`combien de pieds${NBSP}?`,245,655,52,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
      return; }
    if(T>=tHuitR) formuleMd14PE(c,T,245,565,['8','×','3','=','24'],[tHuitR,tFoisR,tTroisR,t24R,t24R],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tOnze){ const X=formuleMd14PE(c,T,245,660,['11','=','8','+','3'],[tOnze,tHuitR2,tHuitR2,tPlusR,tTroisR2],62,[CRAIE.faux,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      barreMd14PE(c,X[0],660,82,entreE(T,tTroisR2+.2,tTroisR2+.7)); }
  }
  /* Q2 : 40 pieds, des chaises de 4 pieds ; réponse : 10 chaises */
  const CH10=[]; for(let j=0;j<2;j++) for(let i=0;i<5;i++) CH10.push([40+100*i,j?400:210]);
  function question2(c,T){ const enR=T>=r2;
    if(!enR){
      if(T>=t40Q){ fagotMd14PE(c,170,420,26,{z:zoom(T,t40Q,.4)}); etiquetteME(c,'40 pieds',170,490,58,{z:zoom(T,t40Q,.45),coul:'#8a5a2b'}); }
      if(T>=tChaisesQ){ chaiseMd14PE(c,405,440,260,{z:zoom(T,tChaisesQ,.4)}); etiquetteME(c,'4 pieds',420,110,56,{z:zoom(T,tChaisesQ,.45),coul:'#1864ab'}); }
      if(T>=tCombienQ2) etiquetteME(c,`combien de chaises${NBSP}?`,245,630,52,{z:zoom(T,tCombienQ2,.45),coul:'#c2255c',lueur:1});
      return; }
    CH10.forEach(([x,y],k)=>{ const t=tDixR+k*.06; if(T>=t) chaiseMd14PE(c,x,y,104,{z:zoom(T,t,.4)}); });
    if(T>=tDixR) formuleMd14PE(c,T,245,500,['10','×','4','=','40'],[tDixR,tFoisR2,tQuatreR2,t40R,t40R],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tChaisesR) etiquetteME(c,'10 chaises',245,620,58,{z:zoom(T,tChaisesR,.45),coul:'#2b8a3e',lueur:1});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tDeuxA,`× 2${NBSP}: le double`,'#74c0fc'],[tQuatreA,`× 4${NBSP}: le double du double`,'#8ce99a'],[tCinqA,`× 5${NBSP}: la moitié de × 10`,'#ffd43b']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,230+k*150,60*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=t5){ tables5_10(c,T); tab.maj(); return; }
    if(T>=t4){ table4(c,T); tab.maj(); return; }
    if(T>=t3){ table3(c,T); tab.maj(); return; }
    /* l'accroche : l'atelier ; Léa visse les pieds d'un tabouret ; un tabouret (3 pieds) et une chaise (4 pieds) contre le mur */
    atelierMd14PE(c,T);
    tabouretMd14PE(c,620,650,190);
    leaMd14PE(c,830,700,.95,{visse:Math.sin(T*4)});
    if(T>=tTab0){ tabouretMd14PE(c,130,650,240,{z:zoom(T,tTab0,.4),lueur:T>=tUn0&&T<tChaise0?.8:0}); chaiseMd14PE(c,380,650,330,{z:zoom(T,tTab0+.2,.4),lueur:T>=tChaise0&&T<tCombien0?.8:0}); }
    if(T>=tLea0&&T<tUn0) etiquetteME(c,'Léa',560,90,62,{z:zoom(T,tLea0,.45),coul:'#1c7ed6'});
    if(T>=tChais0&&T<tUn0) etiquetteME(c,'chaisière',560,195,56,{z:zoom(T,tChais0,.45),coul:'#e67700'});
    if(T>=tTrois0) etiquetteME(c,'3 pieds',130,300,58,{z:zoom(T,tTrois0,.45),coul:'#8a5a2b'});
    if(T>=tQuatre0) etiquetteME(c,'4 pieds',400,230,58,{z:zoom(T,tQuatre0,.45),coul:'#1864ab'});
    if(T>=tCombien0) etiquetteME(c,`combien de pieds${NBSP}?`,560,90,56,{z:zoom(T,tCombien0,.45),coul:'#c2255c',lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa('Combien de pieds'),qa(`faut-il${NBSP}?`)]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb('Combien de chaises'),qb(`peut-elle faire${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['11',tqa('A'),tqa('onze')],['24',tqa('B'),tqa('vingt-quatre')],['21',tqa('C'),tqa('vingt')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('8 × 3 = 24',[tHuitR,tFoisR,tTroisR,t24R,t24R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['8',tqb('A'),tqb('huit')],['36',tqb('B'),tqb('trente-six')],['10',tqb('C'),tqb('dix')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('10 × 4 = 40',[tDixR,tFoisR2,tQuatreR2,t40R,t40R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t15+.6,'Les tables<br>de 2, 3, 4,<br>5 et 10');
  return { clips,FIN,titre:'Les tabourets de la chaisière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,t3,t4,t5,q1,r1,q2,r2,ap,f],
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
