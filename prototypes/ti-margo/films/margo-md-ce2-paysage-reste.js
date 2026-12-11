/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 23 : « Les œufs de l'aviculteur » (micro ce2_division_reste), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-reste-paysage.json.
   Karim, aviculteur : 26 œufs en boîtes de 6 → 4 boîtes pleines (4 × 6 = 24), il reste 2 œufs. 26 = 4 × 6 + 2 ; 2, c'est le reste, plus petit que 6.
   Le plus grand résultat de la table de 6 qui ne dépasse pas 26 : 24 ; 30, c'est trop.
   Q1 : 38 œufs, boîtes de 6. A 5 boîtes, reste 8 ; B 7 boîtes, reste 0 ; C 6 boîtes, reste 2 → C (6 × 6 = 36, 38 − 36 = 2 ; « reste 8 » barré).
   Q2 : 19 œufs, 4 voisins, 4 chacun, reste 3 : le partage est-il fini ? A oui : 3 est plus petit que 4 → A (4 × 4 = 16, 19 − 16 = 3 ; il en faudrait 4).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md23P).
   ============================================================ */

/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd23PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }
/* Un trait rouge HORIZONTAL qui barre un seul nombre : (x, y) son centre, w sa largeur, u (0 → 1) */
function barreMd23PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }
/* Un œuf debout : (x, y) le centre, r la demi-largeur */
function oeufMd23PE(c,x,y,r,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#fff4e6'; c.strokeStyle='#d9a066'; c.lineWidth=Math.max(2,r*.1);
  c.beginPath(); c.moveTo(0,-r*1.3); c.bezierCurveTo(r*.95,-r*1.3,r*1.05,r*1.05,0,r*1.05); c.bezierCurveTo(-r*1.05,r*1.05,-r*.95,-r*1.3,0,-r*1.3); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(-r*.35,-r*.4,r*.16,r*.32,-.3,0,7); c.fill(); c.restore(); }
/* Une boîte de 6 œufs vue de dessus : (x, y) le centre, w ; n œufs posés ; lueur */
function boiteOeufsMd23PE(c,x,y,w,n,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); const h=w*.62, rc=w*.13;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.62,-h*.72,w*1.24,h*1.44,24); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(3,w*.02); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.08); c.fill(); c.stroke();
  for(let i=0;i<6;i++){ const cx=(i%3-1)*w*.3, cy=(Math.floor(i/3)-.5)*h*.46;
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(cx,cy,rc,0,7); c.fill();
    if(i<n){ c.fillStyle='#fff4e6'; c.strokeStyle='#d9a066'; c.lineWidth=Math.max(2,w*.012); c.beginPath(); c.arc(cx,cy,rc*.9,0,7); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.arc(cx-rc*.3,cy-rc*.3,rc*.25,0,7); c.fill(); } }
  c.restore(); }
/* Un voisin debout : (x, yBas), h ; coul le pull ; k varie peau et cheveux ; lueur (rouge si rouge) */
function voisinMd23PE(c,x,yBas,h,coul,{k=0,z=1,lueur=0,rouge=0}={}){ if(z<=0) return; const s=h/100*Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69'][k%4], CHEV=['#212529','#6f4518','#3b1f0e','#e0a526'][k%4];
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-50,40,58,0,0,7); c.fill(); }
  if(rouge>0){ c.fillStyle=`rgba(224,49,49,${.35*rouge})`; c.beginPath(); c.ellipse(0,-50,42,60,0,0,7); c.fill(); }
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-15,-36,12,36,4); c.roundRect(3,-36,12,36,4); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-20,-74,40,44,9); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-88,17,0,7); c.fill();
  c.fillStyle=CHEV; c.beginPath(); c.arc(0,-92,17,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-88,2.6,0,7); c.arc(6,-88,2.6,0,7); c.fill();
  c.restore(); }
/* KARIM, l'aviculteur : casquette, bottes, salopette, un panier d'œufs */
function karimMd23PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(-40,-230,36,170,8); c.roundRect(4,-230,36,170,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-90,44,90,8); c.roundRect(2,-90,44,90,8); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(-46,-370,92,180,14); c.fill(); c.fillRect(-40,-430,12,70); c.fillRect(28,-430,12,70);
  c.strokeStyle='#e03131'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-74,-300); c.moveTo(40,-400); c.lineTo(66,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-76,-292,15,0,7); c.arc(68,-292,15,0,7); c.fill();
  /* le panier, main gauche (côté droit de l'image), trois œufs dedans */
  c.save(); c.translate(70,-200); c.rotate(Math.sin(T*2)*.04); c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.arc(0,-66,44,Math.PI,2*Math.PI); c.stroke();
  for(let i=0;i<3;i++) oeufMd23PE(c,-26+i*26,-72,14);
  c.fillStyle='#c08a55'; c.beginPath(); c.moveTo(-52,-66); c.lineTo(52,-66); c.lineTo(40,0); c.lineTo(-40,0); c.closePath(); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(const y of [-44,-22]){ c.beginPath(); c.moveTo(-48,y); c.lineTo(48,y); c.stroke(); } c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  /* la casquette */
  c.fillStyle='#1864ab'; c.beginPath(); c.arc(0,-506,44,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(-10,-512,74,14,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-490,6,0,7); c.arc(15,-490,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le poulailler en plein air : ciel, prairie, cabane de bois entière, grillage */
function poulaillerMd23PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#8ce99a'; c.fillRect(-120,420,1300,360);
  c.fillStyle='#a0522d'; c.beginPath(); c.rect(-40,230,300,200); c.fill(); c.fillStyle='#7f3f1e'; c.beginPath(); c.moveTo(-60,240); c.lineTo(110,140); c.lineTo(280,240); c.closePath(); c.fill();
  c.fillStyle='#3b1f0e'; c.beginPath(); c.roundRect(80,320,70,110,8); c.fill();
  c.strokeStyle='rgba(73,80,87,.45)'; c.lineWidth=2; for(let x=300;x<760;x+=26){ c.beginPath(); c.moveTo(x,330); c.lineTo(x+26,430); c.moveTo(x+26,330); c.lineTo(x,430); c.stroke(); }
  c.fillStyle='#8a5a2b'; for(const x of [300,530,760]) c.fillRect(x-6,320,12,115); }

FILMS['reste']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.01,'01-boites':8.065,'02-reste':10.28,'03-plus-grand':8.79,'04-question':17.715,'04b-reponse':10.835,
    '05-question':22.225,'05b-reponse':11.175,'06-appris':7.395,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-boites':1.0,'02-reste':1.0,'03-plus-grand':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,bo,re,pg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tKarim0=m0('Karim'), tAvic0=m0('aviculteur'), tPoules0=m0('poules'), tBoites0=m0('boîtes'), tSix0=m0('six'), tCe0=m0('Ce'), t26_0=m0('vingt-six');
  const m1=(w,k=1)=>mot('01-boites',w,k), tRemplis1=m1('remplis'), tQuatre1=m1('quatre'), tPleines1=m1('pleines'), tQuatre1b=m1('Quatre',2), tFois1=m1('fois'), tSix1=m1('six'), t24_1=m1('vingt-quatre'), tReste1=m1('reste'), tDeux1=m1('deux');
  const m2=(w,k=1)=>mot('02-reste',w,k), t26_2=m2('Vingt-six'), tCest2=m2("c'est"), tQuatre2=m2('quatre'), tFois2=m2('fois'), tSix2=m2('six'), tPlus2=m2('plus'), tDeux2=m2('deux'),
    tDeux2b=m2('Deux',2), tReste2=m2('reste'), tPetit2=m2('petit'), tRemplir2=m2('remplir');
  const m3=(w,k=1)=>mot('03-plus-grand',w,k), tTable3=m3('table'), tDepasse3=m3('dépasse'), t26_3=m3('vingt-six'), t24_3=m3('vingt-quatre'), tTrente3=m3('Trente'), tTrop3=m3('trop');
  const mq1=(w,k=1)=>mot('04-question',w,k), t38Q=mq1('Trente-huit'), tOeufsQ=mq1('œufs'), tDansQ=mq1('dans'), tDesQ=mq1('des'), tBoitesQ=mq1('boîtes'), tDeQ=mq1('de'), tSixQ=mq1('six');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tSixR=mr1('Six'), tFoisR=mr1('fois'), tSixR2=mr1('six',2), t36R=mr1('trente-six'), tResteR=mr1('reste'), tDeuxR=mr1('deux'),
    tAvecR=mr1('Avec'), tHuitR=mr1('huit'), tRemplirR=mr1('remplir'), tBoiteR=mr1('boîte');
  const mq2=(w,k=1)=>mot('05-question',w,k), tKarimQ=mq2('Karim'), t19Q=mq2('dix-neuf'), tOeufsQ2=mq2('œufs'), tQuatreQ=mq2('quatre'), tVoisinsQ=mq2('voisins'), tQuatreQ2=mq2('quatre',2),
    tOeufsQ3=mq2('œufs',2), tChacunQ=mq2('chacun'), tResteQ=mq2('reste'), tTroisQ=mq2('trois'), tLeQ=mq2('Le'), tPartageQ=mq2('partage',2), tFiniQ=mq2('fini');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tQuatreS=mr2('Quatre'), tFoisS=mr2('fois'), tQuatreS2=mr2('quatre',2), tSeize=mr2('seize'), tResteS=mr2('reste'), tTroisS=mr2('trois'),
    tRedonner=mr2('redonner'), tFaudrait=mr2('faudrait'), tQuatreS3=mr2('quatre',3), tPartageS=mr2('partage'), tFiniS=mr2('fini');
  const mA=(w,k=1)=>mot('06-appris',w,k), tResteA=mA('reste'), tPourA=mA('pour'), tToujoursA=mA('toujours');
  const finTitre=tKarim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const FB=[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=ap+.2) ecrire(c,'26 = 4 × 6 + 2',0,190,64*zoom(T,ap+.2,.4),'#ffffff','left');
      [[tResteA,`le reste${NBSP}: pas assez`,'#74c0fc'],[tPourA,'pour un paquet de plus','#74c0fc'],[tToujoursA,'plus petit que le paquet','#8ce99a']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,315+k*125,62*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pg){ plusGrand(c,T); tab.maj(); return; }
    if(T>=re){ leReste(c,T); tab.maj(); return; }
    if(T>=bo){ boites(c,T); tab.maj(); return; }
    /* l'accroche : le poulailler, les poules, Karim et son panier, une boîte de 6 */
    poulaillerMd23PE(c);
    if(T>=tPoules0) [[400,560],[620,600]].forEach(([x,y],k)=>pouleE(c,x,y,.55,{T,dir:k?-1:1,z:zoom(T,tPoules0+k*.15,.4)}));
    karimMd23PE(c,880,700,.95,{T});
    if(T>=tBoites0) boiteOeufsMd23PE(c,180,512,270,6,{z:zoom(T,tBoites0,.4)});
    if(T>=tKarim0&&T<tCe0) etiquetteME(c,'Karim',600,90,62,{z:zoom(T,tKarim0,.45),coul:BLEU});
    if(T>=tAvic0&&T<tCe0) etiquetteME(c,'aviculteur',600,195,56,{z:zoom(T,tAvic0,.45),coul:ORANGE});
    if(T>=tSix0) etiquetteME(c,'boîtes de 6',180,672,54,{z:zoom(T,tSix0,.45),coul:ORANGE});
    if(T>=t26_0) etiquetteME(c,'26 œufs',600,130,66,{z:zoom(T,t26_0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* 01 : quatre boîtes pleines, deux œufs à côté ; 4 × 6 = 24 */
  const XB=[150,395,640,885];
  function boites(c,T){
    XB.forEach((x,k)=>{ const t=bo+.1+k*.1; if(T<t) return;
      let n=0; for(let i=0;i<6;i++){ const ti=tRemplis1+(k*6+i)*((tQuatre1b-tRemplis1-.2)/24); if(T>=ti) n++; }
      boiteOeufsMd23PE(c,x,300,215,n,{z:zoom(T,t,.4),lueur:T>=tPleines1&&T<tQuatre1b?.7:0}); });
    if(T>=tPleines1) etiquetteME(c,'4 boîtes pleines',528,95,60,{z:zoom(T,tPleines1,.45),coul:VERT});
    formuleMd23PE(c,T,400,530,['4','×','6','=','24'],[tQuatre1b,tFois1,tSix1,t24_1,t24_1],96,FB);
    if(T>=tReste1){ oeufMd23PE(c,860,520,34,{z:zoom(T,tReste1,.4)}); oeufMd23PE(c,950,520,34,{z:zoom(T,tReste1+.1,.4)}); }
    if(T>=tDeux1) etiquetteME(c,'reste 2',905,640,56,{z:zoom(T,tDeux1,.45),coul:ROSE,lueur:1});
  }
  /* 02 : 26 = 4 × 6 + 2 ; le 2 est le reste, plus petit que 6 ; pas de boîte de plus */
  function leReste(c,T){
    const X=formuleMd23PE(c,T,528,150,['26','=','4','×','6','+','2'],[t26_2,tCest2,tQuatre2,tFois2,tSix2,tPlus2,tDeux2],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.ok]);
    if(T>=tDeux2b){ const u=zoom(T,tDeux2b,.5); c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.arc(X[6],150,62*Math.min(1.1,u),0,7); c.stroke(); }
    if(T>=tReste2) etiquetteME(c,'le reste',X[6],285,58,{z:zoom(T,tReste2,.45),coul:ROSE,lueur:1});
    if(T>=tPetit2) etiquetteME(c,'plus petit que 6',440,410,60,{z:zoom(T,tPetit2,.45),coul:VERT});
    if(T>=tRemplir2) boiteOeufsMd23PE(c,528,590,250,2,{z:zoom(T,tRemplir2,.4)});
  }
  /* 03 : le plus grand résultat de la table de 6 qui ne dépasse pas 26 */
  function plusGrand(c,T){
    if(T>=tTable3) etiquetteME(c,'la table de 6',528,80,60,{z:zoom(T,tTable3,.45),coul:ORANGE});
    if(T>=t26_3) etiquetteME(c,'ne dépasse pas 26',528,190,58,{z:zoom(T,t26_3,.45),coul:ROSE});
    formuleMd23PE(c,T,440,360,['4','×','6','=','24'],[t24_3,t24_3,t24_3,t24_3,t24_3],96,[CRAIE.ok,CRAIE.ok,CRAIE.ok,CRAIE.ok,CRAIE.ok]);
    formuleMd23PE(c,T,440,530,['5','×','6','=','30'],[tTrente3,tTrente3,tTrente3,tTrente3,tTrente3],96,[CRAIE.faux,CRAIE.faux,CRAIE.faux,CRAIE.faux,CRAIE.faux]);
    if(T>=tTrop3) etiquetteME(c,`trop${NBSP}!`,870,530,62,{z:zoom(T,tTrop3,.45),coul:'#c92a2a',lueur:1});
  }
  /* Q1 : 38 œufs, boîtes de 6 ; réponse : 6 boîtes pleines, 2 à côté ; 6 × 6 = 36 ; 38 − 36 = 2 */
  const TAS=[9,8,7,6,5,3];
  function question1(c,T){ const enR=T>=r1;
    if(!enR){ let n=0;
      TAS.forEach((nb,rg)=>{ for(let i=0;i<nb;i++){ const t=t38Q+n*.025; if(T>=t) oeufMd23PE(c,256+(i-(nb-1)/2)*46,465-rg*42,18); n++; } });
      if(T>=t38Q) etiquetteME(c,'38 œufs',256,80,58,{z:zoom(T,t38Q,.45),coul:ROSE});
      if(T>=tBoitesQ) boiteOeufsMd23PE(c,115,630,190,0,{z:zoom(T,tBoitesQ,.4)});
      if(T>=tSixQ) etiquetteME(c,'boîtes de 6',360,630,48,{z:zoom(T,tSixQ,.45),coul:ORANGE});
      return; }
    formuleMd23PE(c,T,256,70,['6','×','6','=','36'],[tSixR,tFoisR,tSixR2,t36R,t36R],76,FB);
    formuleMd23PE(c,T,256,170,['38','−','36','=','2'],[tResteR,tResteR,tResteR,tResteR,tDeuxR],76,FB);
    for(let k=0;k<6;k++){ const t=r1+.3+k*.15; if(T>=t) boiteOeufsMd23PE(c,87+(k%3)*169,290+Math.floor(k/3)*115,160,6,{z:zoom(T,t,.4)}); }
    if(T>=tResteR){ oeufMd23PE(c,90,535,30,{z:zoom(T,tResteR,.4)}); oeufMd23PE(c,165,535,30,{z:zoom(T,tResteR+.1,.4)}); }
    if(T>=tDeuxR) etiquetteME(c,'reste 2',335,535,52,{z:zoom(T,tDeuxR,.45),coul:VERT,lueur:1});
    if(T>=tHuitR){ ecrire(c,'reste 8',256,622,58*Math.min(1.06,zoom(T,tHuitR,.4)),CRAIE.faux); barreMd23PE(c,256,622,235,entreE(T,tRemplirR,tRemplirR+.5)); }
  }
  /* Q2 : 19 œufs, 4 voisins, 4 chacun, reste 3 ; réponse : 4 × 4 = 16, 19 − 16 = 3 ; il en faudrait 4 */
  const XV=[75,195,315,435], COULV=['#1c7ed6','#e64980','#f59f00','#7048e8'];
  const F2=fin('05b-reponse')+.8;
  function question2(c,T){ const enR=T>=r2; c.save(); c.translate(272*entreE(T,F2,F2+.7),0); question2b(c,T,enR); c.restore(); }
  function question2b(c,T,enR){
    XV.forEach((x,i)=>{ const t=enR?0:tVoisinsQ+i*.1; if(T<t) return;
      voisinMd23PE(c,x,400,190,COULV[i],{k:i,z:enR?1:zoom(T,t,.4),rouge:enR&&i===3&&T>=tRedonner+.6&&T<tPartageS?1:0});
      if(T>=(enR?0:tChacunQ)) for(let j=0;j<4;j++) oeufMd23PE(c,x+((j%2)-.5)*56,438+Math.floor(j/2)*54,21); });
    /* les 3 œufs à côté : à la réponse, ils vont devant les 3 premiers voisins */
    const u=enR?entreE(T,tRedonner,tRedonner+.6):0;
    if(T>=(enR?0:tResteQ)) for(let j=0;j<3;j++){ const x0=100+j*62, y0=575, x1=XV[j], y1=562; oeufMd23PE(c,x0+(x1-x0)*u,y0+(y1-y0)*u,24); }
    if(!enR){
      if(T>=t19Q) etiquetteME(c,'19 œufs',256,58,56,{z:zoom(T,t19Q,.45),coul:ROSE});
      if(T>=tVoisinsQ) etiquetteME(c,'4 voisins',256,145,50,{z:zoom(T,tVoisinsQ,.45),coul:BLEU});
      if(T>=tTroisQ) etiquetteME(c,'reste 3',395,575,50,{z:zoom(T,tTroisQ,.45),coul:ORANGE});
      if(T>=tFiniQ) etiquetteME(c,`partage fini${NBSP}?`,256,655,48,{z:zoom(T,tFiniQ,.45),coul:ROSE,lueur:1});
      return; }
    formuleMd23PE(c,T,256,55,['4','×','4','=','16'],[tQuatreS,tFoisS,tQuatreS2,tSeize,tSeize],70,FB);
    formuleMd23PE(c,T,256,140,['19','−','16','=','3'],[tResteS,tResteS,tResteS,tResteS,tTroisS],70,FB);
    if(T>=tFaudrait&&T<tPartageS) etiquetteME(c,'il en faudrait 4',256,650,50,{z:zoom(T,tFaudrait,.45),coul:'#c92a2a'});
    if(T>=tPartageS) etiquetteME(c,'partage fini',256,650,54,{z:zoom(T,tPartageS,.45),coul:VERT,lueur:1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('38 œufs,',[t38Q,tOeufsQ]),phraseE('dans des boîtes de 6.',[tDansQ,tDesQ,tBoitesQ,tDeQ,tSixQ])];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE(`19 œufs, 4 voisins${NBSP}:`,[t19Q,tOeufsQ2,tQuatreQ,tVoisinsQ]),phraseE('4 œufs chacun, reste 3.',[tQuatreQ2,tOeufsQ3,tChacunQ,tResteQ,tTroisQ])];
  qb.jusque('Le'); phrase2.push(qb(`Le partage est-il fini${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5 boîtes,<br>reste 8',tqa('A'),tqa('œufs',2)],['7 boîtes,<br>reste 0',tqa('B'),tqa('rien')],['6 boîtes,<br>reste 2',tqa('C'),tqa('œufs',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('6 boîtes, reste 2',[tSixR,tSixR,tResteR,tDeuxR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`oui${NBSP}: 3 est plus<br>petit que 4`,tqb('A'),tqb('quatre',3)],[`non${NBSP}: il redonne<br>un œuf à chacun`,tqb('B'),tqb('chacun',2)],[`non${NBSP}: il en<br>manque 3`,tqb('C'),tqb('trois',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('19 − 16 = 3',[tResteS,tResteS,tSeize,tTroisS,tTroisS])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDeux1+.8,'Le reste<br>d\'une division');
  return { clips,FIN,titre:'Les œufs de l\'aviculteur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,bo,re,pg,q1,r1,q2,r2,ap,f],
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
