/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 18 : « Les plants de la reboiseuse » (micro ce2_multiplication_10_100), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-10-100-paysage.json.
   Manon, reboiseuse : plateaux de 10 plants. 23 × 10 : le 2 et le 3 montent d'une colonne → 230. Sachets de 100 graines : 23 × 100 → 2 300.
   40 × 10 : le 4 monte, le 0 monte → 400 ; je ne compte pas les zéros, je regarde les colonnes.
   Q1 : 56 plateaux de 10 plants. A 560, B 5 600, C 506 → A (5 600 : × 100, barré). Q2 : 30 sachets de 100 graines. A 300, B 130, C 3 000 → C (300 : × 10, barré).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md18P).
   ============================================================ */

/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd18PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }

/* Le tableau des colonnes (c d u ou m c d u) : des chiffres qui MONTENT de colonne.
   chiffres : [{s, de, a, tVu, t0, t1, coul}] : s paraît à tVu dans la colonne de (indice dans rangs), puis glisse vers la colonne a entre t0 et t1 */
function colonnesMd18PE(c,T,x,y,w,rangs,chiffres,{lueurs={},z=1}={}){ if(z<=0) return; const n=rangs.length, h=w*1.02, hE=w*.5, x0=x-n*w/2, X=i=>x0+w*(i+.5);
  c.save(); c.globalAlpha=Math.min(1,z);
  rangs.forEach((r,i)=>{ c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x0+i*w,y-h/2,w,h); const l=lueurs[r]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.3*l})`; c.fillRect(x0+i*w,y-h/2-hE,w,h+hE); }
    ecrire(c,r,X(i),y-h/2-hE/2,w*.4,coulRangNA(r)); });
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(3,w*.03); c.strokeRect(x0,y-h/2-hE,n*w,h+hE);
  c.beginPath(); c.moveTo(x0,y-h/2); c.lineTo(x0+n*w,y-h/2); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2-hE); c.lineTo(x0+i*w,y+h/2); } c.stroke();
  for(const ch of chiffres){ if(T<ch.tVu) continue; const a=ch.a==null?ch.de:ch.a, u=a===ch.de?1:entreE(T,ch.t0,ch.t1);
    const xi=X(ch.de)+(X(a)-X(ch.de))*u, yi=y+h*.04-Math.sin(Math.PI*u)*h*.62;
    if(a!==ch.de&&u>0&&u<1){ c.strokeStyle='#ff922b'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.moveTo(X(ch.de),y-h*.3); c.quadraticCurveTo((X(ch.de)+X(a))/2,y-h*1.2,X(a),y-h*.3); c.stroke(); c.setLineDash([]); }
    ecrire(c,ch.s,xi,yi,w*.62*zoom(T,ch.tVu,.4),ch.coul||coulRangNA(rangs[u<.5?ch.de:a])); }
  c.restore(); }
/* Un jeune plant (tige et feuilles) dans sa motte : (x, yBas), h */
function plantMd18PE(c,x,yBas,h){ c.fillStyle='#6b4423'; c.beginPath(); c.ellipse(x,yBas-h*.12,h*.2,h*.12,0,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=Math.max(3,h*.07); c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas-h*.15); c.lineTo(x,yBas-h*.85); c.stroke();
  c.fillStyle='#40c057'; for(const [dx,dy,a] of [[-1,.55,-.6],[1,.45,.6],[-1,.8,-.4],[1,.78,.4]]){ c.save(); c.translate(x+dx*h*.14,yBas-h*dy); c.rotate(a); c.beginPath(); c.ellipse(0,0,h*.17,h*.08,0,0,7); c.fill(); c.restore(); } }
/* Un plateau de 10 plants (2 rangées de 5) : (x, y) le centre, w la largeur ; lueur */
function plateauMd18PE(c,x,y,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); const h=w*.42;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.6,-h*1.5,w*1.2,h*2.1,20); c.fill(); }
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill(); c.fillStyle='#495057'; c.fillRect(-w/2,-h/2,w,h*.18);
  for(let j=0;j<2;j++) for(let i=0;i<5;i++) plantMd18PE(c,-w/2+w*(i+.5)/5+(j?w*.05:0),-h*.05+j*h*.38,w*.3);
  c.restore(); }
/* Un sachet de graines : (x, yBas), w ; txt écrit dessus (ex. « 100 ») */
function sachetMd18PE(c,x,yBas,w,txt,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*1.3;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.7,-h*1.1,w*1.4,h*1.2,20); c.fill(); }
  c.fillStyle='#e9c46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(-w/2,0); c.lineTo(-w/2,-h); c.lineTo(-w*.35,-h*1.06); c.lineTo(-w*.15,-h*.98); c.lineTo(0,-h*1.06); c.lineTo(w*.15,-h*.98); c.lineTo(w*.35,-h*1.06); c.lineTo(w/2,-h); c.lineTo(w/2,0); c.closePath(); c.fill(); c.stroke();
  plantMd18PE(c,0,-h*.58,w*.4);
  ecrire(c,txt,0,-h*.3,w*.36,'#5c3a1a'); c.restore(); }
/* MANON, la reboiseuse : bottes, salopette verte, casquette ; elle tient une pelle ; pelle (−1 → 1) la fait creuser */
function manonMd18PE(c,x,yBas,s=1,{pelle=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-70,44,70,8); c.roundRect(2,-70,44,70,8); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-380,92,190,14); c.fill(); c.fillStyle='#237032'; c.fillRect(-26,-330,52,40);
  /* la pelle tenue des deux mains, sur la droite */
  const a=pelle*.12; c.save(); c.translate(80,-300); c.rotate(.18+a);
  c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(0,-90); c.lineTo(0,240); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,230); c.lineTo(34,230); c.lineTo(28,300); c.quadraticCurveTo(0,330,-28,300); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.strokeStyle='#e8590c'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(40,-400); c.lineTo(84,-330); c.moveTo(-40,-400); c.lineTo(66,-250); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(86,-326,15,0,7); c.arc(70,-246,15,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(0,-500,44,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.ellipse(-30,-470,14,36,.2,0,7); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.arc(0,-512,44,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,-520,64,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-494,6,0,7); c.arc(15,-494,6,0,7); c.fill();
  c.strokeStyle='#8a3a1a'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La colline nue : ciel, colline, quelques jeunes arbres déjà plantés */
function collineMd18PE(c,T=0){ c.fillStyle='#a5d8ff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(150,90,50,0,7); c.fill();
  c.fillStyle='#b7a27a'; c.beginPath(); c.moveTo(-120,520); c.quadraticCurveTo(300,120,700,300); c.quadraticCurveTo(950,400,1180,330); c.lineTo(1180,760); c.lineTo(-120,760); c.closePath(); c.fill();
  c.fillStyle='#8c7a55'; c.fillRect(-120,690,1300,80);
  for(const [x,y] of [[120,520],[260,420],[420,370],[560,330]]) plantMd18PE(c,x,y,80); }
/* Un trait rouge qui barre un calcul sans le cacher */
function barreMd18PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['fois-10-100']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.33,'01-fois-10':8.315,'02-fois-100':10.465,'03-colonnes':10.06,'04-question':17.41,'04b-reponse':10.195,
    '05-question':14.585,'05b-reponse':9.07,'06-appris':10.26,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fois-10':1.2,'02-fois-100':1.2,'03-colonnes':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c10,c100,col,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tManon0=m0('Manon'), tReb0=m0('reboiseuse'), tArbres0=m0('arbres'), tJeunes0=m0('jeunes'), tPlateaux0=m0('plateaux'), tDix0=m0('dix');
  const m1=(w,k=1)=>mot('01-fois-10',w,k), t23a=m1('Vingt-trois'), tPlat1=m1('plateaux'), t23b=m1('vingt-trois',2), tFois1=m1('fois'), tDix1=m1('dix',2), tMonte1=m1('monte'), tColonne1=m1('colonne'), tDeux1=m1('deux'), tPlants1=m1('plants');
  const m2=(w,k=1)=>mot('02-fois-100',w,k), tSachets2=m2('sachets'), tCent2=m2('cent'), t23c=m2('Vingt-trois'), t23d=m2('vingt-trois',2), tFois2=m2('fois'), tCent2b=m2('cent',2), tMonte2=m2('monte'), tColonnes2=m2('colonnes'), tDeux2=m2('deux',2);
  const m3=(w,k=1)=>mot('03-colonnes',w,k), t40=m3('quarante'), tFois3=m3('fois'), tDix3=m3('dix'), tQuatre3=m3('quatre'), tMonte3=m3('monte'), tZero3=m3('zéro'), tMonte3b=m3('monte',2), t400=m3('quatre',2), tCompte3=m3('compte'), tRegarde3=m3('regarde'), tColonnes3=m3('colonnes');
  const mq1=(w,k=1)=>mot('04-question',w,k), t56Q=mq1('cinquante-six'), tPlatQ=mq1('plateaux'), tDixQ=mq1('dix'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tFoisR=mr1('Fois'), tDixR=mr1('dix'), tMonteR=mr1('monte'), tColonneR=mr1('colonne'), tCinqR=mr1('cinq'), tCinqR2=mr1('Cinq',2), tFoisR2=mr1('fois',2), tCentR=mr1('cent',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), t30Q=mq2('Trente'), tSachQ=mq2('sachets'), tCentQ=mq2('cent'), tGrainesQ=mq2('graines'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tFoisS=mr2('Fois'), tCentS=mr2('cent'), tMonteS=mr2('monte'), tColonnesS=mr2('colonnes'), tTroisS=mr2('trois'), tTroisS2=mr2('Trois',2), tFoisS2=mr2('fois',2), tDixS=mr2('dix');
  const mA=(w,k=1)=>mot('06-appris',w,k), tFoisA=mA('Fois'), tFoisA2=mA('Fois',2), tCompteA=mA('compte'), tRegardeA=mA('regarde');
  const finTitre=tManon0-.08;

  /* 01 : 23 × 10 = 230 (c d u) */
  function fois10(c,T){
    if(T>=tPlat1) plateauMd18PE(c,165,600,250,{z:zoom(T,tPlat1,.4)});
    if(T>=tPlat1) etiquetteME(c,'10 plants',165,360,54,{z:zoom(T,tPlat1+.2,.45),coul:'#2b8a3e'});
    if(T>=t23b) formuleMd18PE(c,T,640,95,['23','×','10','=','230'],[t23b,tFois1,tDix1,tDeux1,tDeux1],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    colonnesMd18PE(c,T,650,410,200,['c','d','u'],[
      {s:'2',de:1,a:0,tVu:t23a,t0:tMonte1,t1:tColonne1},{s:'3',de:2,a:1,tVu:t23a,t0:tMonte1,t1:tColonne1},{s:'0',de:2,tVu:tColonne1+.15,coul:'#ff922b'}],
      {z:T>=t23a?zoom(T,t23a,.4):0});
    if(T>=tPlants1) etiquetteME(c,'230 plants',650,630,58,{z:zoom(T,tPlants1,.45),coul:'#2b8a3e',lueur:1});
  }
  /* 02 : 23 × 100 = 2 300 (m c d u) */
  function fois100(c,T){
    if(T>=tSachets2) sachetMd18PE(c,145,620,230,'100',{z:zoom(T,tSachets2,.4)});
    if(T>=tCent2) etiquetteME(c,'100 graines',145,300,46,{z:zoom(T,tCent2,.45),coul:'#8a5a2b'});
    if(T>=t23d) formuleMd18PE(c,T,690,95,['23','×','100','=','2'+NBSP+'300'],[t23d,tFois2,tCent2b,tDeux2,tDeux2],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    colonnesMd18PE(c,T,690,440,160,['m','c','d','u'],[
      {s:'2',de:2,a:0,tVu:t23c,t0:tMonte2,t1:tColonnes2},{s:'3',de:3,a:1,tVu:t23c,t0:tMonte2,t1:tColonnes2},
      {s:'0',de:2,tVu:tColonnes2+.15,coul:'#ff922b'},{s:'0',de:3,tVu:tColonnes2+.15,coul:'#ff922b'}],
      {z:T>=t23c?zoom(T,t23c,.4):0});
  }
  /* 03 : 40 × 10 = 400 ; je regarde les colonnes */
  function colonnes(c,T){
    if(T>=t40) formuleMd18PE(c,T,528,95,['40','×','10','=','400'],[t40,tFois3,tDix3,t400,t400],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    colonnesMd18PE(c,T,528,410,200,['c','d','u'],[
      {s:'4',de:1,a:0,tVu:t40,t0:tMonte3,t1:tMonte3+.6},{s:'0',de:2,a:1,tVu:t40,t0:tMonte3b,t1:tMonte3b+.6},{s:'0',de:2,tVu:tMonte3b+.75,coul:'#ff922b'}],
      {z:T>=t40?zoom(T,t40,.4):0,lueurs:{c:T>=tColonnes3?1:0,d:T>=tColonnes3?1:0,u:T>=tColonnes3?1:0}});
    if(T>=tRegarde3) etiquetteME(c,'je regarde les colonnes',528,660,58,{z:zoom(T,tRegarde3,.45),coul:'#e67700',lueur:1});
  }

  /* Q1 : 56 plateaux de 10 plants ; réponse : c d u, 560 ; 5 600 c'était × 100 */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      if(T>=t56Q) etiquetteME(c,'56 plateaux',250,100,62,{z:zoom(T,t56Q,.45),coul:'#8a5a2b'});
      if(T>=tPlatQ) plateauMd18PE(c,250,400,330,{z:zoom(T,tPlatQ,.4)});
      if(T>=tDixQ) etiquetteME(c,'de 10 plants',250,540,56,{z:zoom(T,tDixQ,.45),coul:'#2b8a3e'});
      if(T>=tCombienQ) etiquetteME(c,`combien de plants${NBSP}?`,250,640,52,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
      return; }
    formuleMd18PE(c,T,240,95,['56','×','10','=','560'],[r1,tFoisR,tDixR,tCinqR,tCinqR],64,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    colonnesMd18PE(c,T,250,360,150,['c','d','u'],[
      {s:'5',de:1,a:0,tVu:r1,t0:tMonteR,t1:tColonneR},{s:'6',de:2,a:1,tVu:r1,t0:tMonteR,t1:tColonneR},{s:'0',de:2,tVu:tColonneR+.15,coul:'#ff922b'}]);
    if(T>=tCinqR2){ const X=formuleMd18PE(c,T,250,600,['5'+NBSP+'600',':','×','100'],[tCinqR2,tFoisR2,tFoisR2,tCentR],72,[CRAIE.faux,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      barreMd18PE(c,X[0],600,190,entreE(T,tCentR+.2,tCentR+.7)); }
  }
  /* Q2 : 30 sachets de 100 graines ; réponse : m c d u, 3 000 ; 300 c'était × 10 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){
      if(T>=t30Q) etiquetteME(c,'30 sachets',250,100,62,{z:zoom(T,t30Q,.45),coul:'#8a5a2b'});
      if(T>=tSachQ) sachetMd18PE(c,250,500,230,'100',{z:zoom(T,tSachQ,.4)});
      if(T>=tCentQ) etiquetteME(c,'de 100 graines',250,560,56,{z:zoom(T,tCentQ,.45),coul:'#8a5a2b'});
      if(T>=tCombienQ2) etiquetteME(c,`combien de graines${NBSP}?`,250,655,52,{z:zoom(T,tCombienQ2,.45),coul:'#c2255c',lueur:1});
      return; }
    formuleMd18PE(c,T,245,95,['30','×','100','=','3'+NBSP+'000'],[r2,tFoisS,tCentS,tTroisS,tTroisS],54,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    colonnesMd18PE(c,T,250,360,115,['m','c','d','u'],[
      {s:'3',de:2,a:0,tVu:r2,t0:tMonteS,t1:tColonnesS},{s:'0',de:3,a:1,tVu:r2,t0:tMonteS,t1:tColonnesS},
      {s:'0',de:2,tVu:tColonnesS+.15,coul:'#ff922b'},{s:'0',de:3,tVu:tColonnesS+.15,coul:'#ff922b'}]);
    if(T>=tTroisS2){ const X=formuleMd18PE(c,T,250,600,['300',':','×','10'],[tTroisS2,tFoisS2,tFoisS2,tDixS],68,[CRAIE.faux,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      barreMd18PE(c,X[0],600,128,entreE(T,tDixS+.2,tDixS+.7)); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tFoisA,`× 10${NBSP}: chaque chiffre`,'#74c0fc'],[tFoisA,'monte d\'une colonne','#74c0fc'],[tFoisA2,`× 100${NBSP}: de deux colonnes`,'#8ce99a'],[tRegardeA,'je regarde les colonnes','#ffd43b']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,190+k*125+(k>=2?40:0),64*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=col){ colonnes(c,T); tab.maj(); return; }
    if(T>=c100){ fois100(c,T); tab.maj(); return; }
    if(T>=c10){ fois10(c,T); tab.maj(); return; }
    /* l'accroche : la colline, Manon plante ; un plateau de 10 plants */
    collineMd18PE(c,T);
    manonMd18PE(c,820,700,.95,{pelle:Math.sin(T*3)});
    if(T>=tPlateaux0) plateauMd18PE(c,400,630,300,{z:zoom(T,tPlateaux0,.4),lueur:T>=tDix0?.8:0});
    if(T>=tManon0&&T<tJeunes0) etiquetteME(c,'Manon',560,90,62,{z:zoom(T,tManon0,.45),coul:'#1c7ed6'});
    if(T>=tReb0&&T<tJeunes0) etiquetteME(c,'reboiseuse',560,195,56,{z:zoom(T,tReb0,.45),coul:'#e67700'});
    if(T>=tDix0) etiquetteME(c,'10 plants',400,450,62,{z:zoom(T,tDix0,.45),coul:'#2b8a3e',lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[(qa.saute(2),phraseE('56 plateaux',[t56Q,tPlatQ])),phraseE('de 10 plants.',[mq1('de'),tDixQ,mq1('plants')]),(qa.saute(5),qa(`Combien de plants${NBSP}?`))];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('30 sachets',[t30Q,tSachQ]),phraseE('de 100 graines.',[mq2('de'),tCentQ,tGrainesQ]),(qb.saute(5),qb(`Combien de graines${NBSP}?`))];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['560',tqa('A'),tqa('soixante')],['5'+NBSP+'600',tqa('B'),tqa('cents')],['506',tqa('C'),tqa('six',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('56 × 10 = 560',[r1+.1,tFoisR,tDixR,tCinqR,tCinqR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['300',tqb('A'),tqb('cents')],['130',tqb('B'),tqb('trente')],['3'+NBSP+'000',tqb('C'),tqb('mille')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('30 × 100 = 3'+NBSP+'000',[r2+.1,tFoisS,tCentS,tTroisS,tTroisS])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDeux1+.8,'Multiplier<br>par 10<br>ou par 100');
  return { clips,FIN,titre:'Les plants de la reboiseuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,c10,c100,col,q1,r1,q2,r2,ap,f],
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
