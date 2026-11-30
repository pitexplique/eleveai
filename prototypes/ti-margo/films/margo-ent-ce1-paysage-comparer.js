/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 08 : « Les sardines des deux bateaux » (micro ce1_entier_comparer), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-comparer-paysage.json.
   Au port, au soleil couchant : Lina (352 sardines) et Malo (325), en cirés jaunes. Tableau C D U : centaines pareilles (3 et 3),
   dizaines 5 et 2 → 352 > 325 ; la pointe du signe montre le plus petit.
   Questions : 104 ○ 99 → B (>) ; quelle phrase est vraie → C (601 < 610).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un signe tracé à la craie : type '>' '<' ou '=' ; (x, y) = le centre ; h = la hauteur ; pointe 0 → 1 : la pointe clignote (orange) */
function signeCo8pE(c,x,y,h,type,{coul=CRAIE.blanc,z=1,pointe=0,T=0}={}){ if(z<=0) return; h*=Math.min(1.15,z);
  const a=h*.36, b=h*.42; c.strokeStyle=coul; c.lineWidth=h*.13; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
  if(type==='='){ c.moveTo(x-a,y-h*.17); c.lineTo(x+a,y-h*.17); c.moveTo(x-a,y+h*.17); c.lineTo(x+a,y+h*.17); }
  else { const s=type==='>'?1:-1; c.moveTo(x-s*a,y-b); c.lineTo(x+s*a,y); c.lineTo(x-s*a,y+b); }
  c.stroke(); c.lineCap='butt'; c.lineJoin='miter';
  if(pointe>0&&type!=='='){ const s=type==='>'?1:-1, k=.5+.5*Math.sin(T*9);
    c.strokeStyle=`rgba(255,146,43,${.4+.6*k})`; c.lineWidth=Math.max(5,h*.06); c.beginPath(); c.arc(x+s*a,y,h*(.2+.06*k),0,7); c.stroke(); } }
/* Deux nombres l'un sous l'autre, sous un seul en-tête « c d u » : (x, y0) = le centre de l'en-tête ; nombres = ['352','325'] ;
   luCol = lueur d'une colonne ; zc[i][k] = zoom d'un chiffre ; coul[i][k] = sa couleur ; gris = colonne grisée */
function cduDeuxCo8pE(c,x,y0,nombres,{taille=130,luCol={},zc=[{},{}],coul=[{},{}],gris={}}={}){ const K=['c','d','u'], col=taille*.85, pas=taille*1.2;
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=luCol[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.38*Math.min(1,l)})`; c.beginPath(); c.roundRect(cx-col*.45,y0-taille*.42,col*.9,taille*.6+pas*nombres.length,18); c.fill(); }
    ecrire(c,k,cx,y0,taille*.42,[CRAIE.r2,CRAIE.r1,CRAIE.r0][i]); });
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-col*1.5,y0+taille*.32); c.lineTo(x+col*1.5,y0+taille*.32);
  for(const u of [-.5,.5]){ c.moveTo(x+u*col,y0-taille*.3); c.lineTo(x+u*col,y0+taille*.4+pas*nombres.length); } c.stroke();
  nombres.forEach((n,j)=>{ const s=String(n).padStart(3,' '), y=y0+taille*.35+pas*(j+.5);
    K.forEach((k,i)=>{ const z=(zc[j]||{})[k]??1; if(s[i]!==' '&&z>0) ecrire(c,s[i],x+(i-1)*col,y,taille*Math.min(1.45,z),gris[k]?CRAIE.gris:((coul[j]||{})[k]||CRAIE.blanc)); }); }); }
/* Un pêcheur en ciré jaune (chapeau de pluie) : (x, yBas) = les pieds ; s ; peau, cheveux ; couettes (Lina) */
function pecheurCo8pE(c,x,yBas,s,{peau='#f1c27d',cheveux='#5c3d0a',couette=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#1864ab'; c.fillRect(-28,-110,22,110); c.fillRect(6,-110,22,110);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-18,30,18,6); c.roundRect(4,-18,30,18,6); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,-225); c.lineTo(40,-225); c.lineTo(52,-95); c.lineTo(-52,-95); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-222); c.lineTo(0,-98); c.stroke(); c.fillStyle='#e67700'; for(const yy of [-195,-160,-125]){ c.beginPath(); c.arc(8,yy,4,0,7); c.fill(); }
  c.strokeStyle='#fcc419'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-212); c.lineTo(-62,-145); c.moveTo(36,-212); c.lineTo(64,-145); c.stroke(); c.lineCap='butt';
  c.fillStyle=peau; c.beginPath(); c.arc(-62,-140,11,0,7); c.arc(64,-140,11,0,7); c.fill();
  c.beginPath(); c.arc(0,-266,38,0,7); c.fill();
  c.fillStyle=cheveux; if(couette){ c.beginPath(); c.arc(-44,-250,14,0,7); c.arc(44,-250,14,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-264,5,0,7); c.arc(13,-264,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-255,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(0,-282,40,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-284,62,12,0,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Une sardine argentée : (x, y) = le centre ; l = la longueur ; a = l'angle */
function sardineCo8pE(c,x,y,l,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=Math.max(1.5,l*.03); c.beginPath(); c.ellipse(0,0,l*.42,l*.13,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(0,-l*.04,l*.36,l*.05,0,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(l*.38,0); c.lineTo(l*.55,-l*.13); c.lineTo(l*.55,l*.13); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-l*.3,-l*.02,Math.max(2,l*.03),0,7); c.fill(); c.restore(); }
/* Une caisse de sardines : (x, yBas) = le milieu du bas ; w ; étiquette lbl (zoom zl) */
function caisseCo8pE(c,x,yBas,w,{lbl='',zl=0}={}){ const h=w*.5;
  for(let k=0;k<6;k++) sardineCo8pE(c,x-w*.36+k*w*.145,yBas-h-w*.03+(k%2)*w*.03,w*.24,(k%2?.35:-.35));
  c.fillStyle='#c98b4f'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke();
  c.strokeStyle='#a9714b'; c.lineWidth=3; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x-w/2,yBas-k*h/3); c.lineTo(x+w/2,yBas-k*h/3); c.stroke(); }
  if(lbl&&zl>0){ const k=Math.min(1.12,zl), tw=w*.62*k, th=h*.62*k; c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-tw/2,yBas-h/2-th/2,tw,th,10); c.fill(); c.stroke();
    ecrire(c,lbl,x,yBas-h/2+2,th*.78,'#c92a2a'); } }
/* Un bateau de pêche : (x, yEau) = le milieu de la ligne d'eau ; w ; coul = la coque */
function bateauCo8pE(c,x,yEau,w,coul){ const h=w*.22;
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w*.1,yEau-h); c.lineTo(x-w*.1,yEau-h-w*.55); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-w*.1,yEau-h-w*.55); c.lineTo(x+w*.06,yEau-h-w*.5); c.lineTo(x-w*.1,yEau-h-w*.45); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.rect(x+w*.02,yEau-h-w*.18,w*.24,w*.18); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.fillRect(x+w*.06,yEau-h-w*.14,w*.07,w*.07); c.fillRect(x+w*.16,yEau-h-w*.14,w*.07,w*.07);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.beginPath(); c.moveTo(x-w/2,yEau-h); c.lineTo(x+w/2,yEau-h); c.lineTo(x+w*.4,yEau+h*.3); c.lineTo(x-w*.4,yEau+h*.3); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(x-w*.46,yEau-h*.78,w*.92,h*.16); }
/* Un filet de pêche plein de sardines : (x, yHaut) = le milieu du haut ; w ; h */
function filetCo8pE(c,x,yHaut,w,h){
  const forme=()=>{ c.beginPath(); c.moveTo(x-w*.42,yHaut+h*.08); c.quadraticCurveTo(x-w*.55,yHaut+h*.75,x,yHaut+h); c.quadraticCurveTo(x+w*.55,yHaut+h*.75,x+w*.42,yHaut+h*.08); c.closePath(); };
  c.save(); forme(); c.clip();
  for(let j=0;j<5;j++) for(let i=0;i<3;i++) sardineCo8pE(c,x-w*.28+i*w*.28+(j%2)*w*.12,yHaut+h*.22+j*h*.15,w*.3,(i+j)%2?.4:-.3);
  c.strokeStyle='#5c3d0a'; c.lineWidth=3; for(let k=-8;k<=8;k++){ c.beginPath(); c.moveTo(x+k*w*.12-h,yHaut); c.lineTo(x+k*w*.12+h,yHaut+h*2); c.moveTo(x+k*w*.12+h,yHaut); c.lineTo(x+k*w*.12-h,yHaut+h*2); c.stroke(); }
  c.restore(); forme(); c.strokeStyle='#5c3d0a'; c.lineWidth=6; c.stroke();
  c.strokeStyle='#a9714b'; c.lineWidth=12; c.beginPath(); c.moveTo(x-w*.44,yHaut+h*.08); c.lineTo(x+w*.44,yHaut+h*.08); c.stroke(); }
/* Une étoile dorée : (x, y) = le centre ; r ; z */
function etoileCo8pE(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.15,z); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath();
  for(let i=0;i<10;i++){ const rr=i%2?r*.45:r, an=-Math.PI/2+i*Math.PI/5; c.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr); } c.closePath(); c.fill(); c.stroke(); }
/* Une étiquette blanche avec un nombre : (x, y) = le centre ; w, h */
function etiquetteCo8pE(c,x,y,w,h,txt,z=1){ if(z<=0) return; const k=Math.min(1.12,z); w*=k; h*=k;
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); ecrire(c,txt,x,y+3,h*.72,'#c92a2a'); }

FILMS['comparer']=function(outils){
  const DUR={'00-accroche':12.975,'01-centaines':5.49,'02-dizaines':7.985,'03-signe':8.53,'04-question':15.38,'04b-reponse':9.945,
    '05-question':16.675,'05b-reponse':10.43,'06-appris':9.47,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-centaines':1,'02-dizaines':1,'03-signe':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ce,di,si,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu0=m0('Au'), tDeux0=m0('deux'), tLina0=m0('Lina'), tTrois0=m0('trois'), tMalo0=m0('Malo'), tTrois0b=m0('trois',2);
  const m1=(w,n=1)=>mot('01-centaines',w,n), tCentaines1=m1('centaines'), tTrois1=m1('trois'), tTrois1b=m1('trois',2), tPareil1=m1('Pareil');
  const m2=(w,n=1)=>mot('02-dizaines',w,n), tDizaines2=m2('dizaines'), tCinq2=m2('cinq'), tDeux2=m2('deux'), tCinq2b=m2('Cinq',2), tLina2=m2('Lina');
  const m3=(w,n=1)=>mot('03-signe',w,n), tTrois3=m3('trois'), tPlus3=m3('plus'), tTrois3b=m3('trois',2), tPointe3=m3('pointe'), tPetit3=m3('petit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuel1=mq1('Quel'), tCentQ1=mq1('cent'), tQVDNQ1=mq1('quatre-vingt-dix-neuf');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tCent1r=mr1('Cent'), tCentaine1r=mr1('centaine'), tQVDN1r=mr1('quatre-vingt-dix-neuf'), tPas1r=mr1('pas'), tCent1r2=mr1('Cent',2), tPlus1r=mr1('plus');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSixQ2=mq2('six'), tSixQ2b=mq2('six',2);
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCentaines2r=mr2('centaines'), tDizaines2r=mr2('dizaines'), tZero2=mr2('zéro'), tUn2=mr2('un'), tSix2r=mr2('Six'), tPetit2r=mr2('petit'), tPointe2r=mr2('pointe');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCentainesA=mA('centaines'), tDizainesA=mA('dizaines'), tUnitesA=mA('unités'), tPointeA=mA('pointe'), tPetitA=mA('petit');
  const finTitre=tAu0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0, lis=(t0,t1,T)=>T>=t0&&T<t1?1:0;
  /* un chiffre qui GROSSIT et reste gros : 1 → 1,35 */
  const gonfle=(T,t)=>T<t?1:1+.35*Math.min(1,(T-t)/.35);

  function port(c,T){
    const g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#ffc078'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(0,0,1056,400);
    c.fillStyle='rgba(255,146,43,.35)'; c.beginPath(); c.arc(900,250,110,0,7); c.fill(); c.fillStyle='#ff922b'; c.beginPath(); c.arc(900,250,72,0,7); c.fill();
    c.fillStyle='#4dabf7'; c.fillRect(0,330,1056,240); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4;
    for(const [x,y,l] of [[120,380,90],[520,360,120],[880,350,160],[700,420,90],[320,440,110],[960,410,70]]){ c.beginPath(); c.moveTo(x-l/2,y); c.lineTo(x+l/2,y); c.stroke(); }
    if(T>=tDeux0-.3){ bateauCo8pE(c,300,450,330,'#e03131'); bateauCo8pE(c,770,450,330,'#1971c2'); }
    c.fillStyle='#a9714b'; c.fillRect(0,540,1056,180); c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let y=575;y<720;y+=40){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
    c.fillStyle='#6b4423'; for(let x=40;x<1056;x+=190) c.fillRect(x,540,26,40);
    if(T>=tLina0-.3) pecheurCo8pE(c,150,700,1,{peau:'#c68642',cheveux:'#212529',couette:true});
    if(T>=tLina0-.3) caisseCo8pE(c,345,700,230,{lbl:'352',zl:T>=tTrois0?zoom(T,tTrois0,.4):0});
    if(T>=tMalo0-.3) pecheurCo8pE(c,620,700,1,{peau:'#f1c27d',cheveux:'#a0522d'});
    if(T>=tMalo0-.3) caisseCo8pE(c,830,700,230,{lbl:'325',zl:T>=tTrois0b?zoom(T,tTrois0b,.4):0});
    const nom=(t,x,y)=>{ c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.roundRect(x-80,y-36,160,72,36); c.fill(); ecrire(c,t,x,y+2,52,'#1864ab'); };
    if(T>=tLina0) nom('Lina',150,330);
    if(T>=tMalo0) nom('Malo',620,330);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCentainesA) ecrire(c,'centaines',220,250,60*zz(T,tCentainesA),CRAIE.r2);
      if(T>=tDizainesA){ ecrire(c,'→',425,250,64,CRAIE.blanc); ecrire(c,'dizaines',600,250,60*zz(T,tDizainesA),CRAIE.r1); }
      if(T>=tUnitesA){ ecrire(c,'→',775,250,64,CRAIE.blanc); ecrire(c,'unités',905,250,60*zz(T,tUnitesA),CRAIE.r0); }
      if(T>=tPointeA){ signeCo8pE(c,380,450,150,'<',{z:zz(T,tPointeA),pointe:1,T}); signeCo8pE(c,680,450,150,'>',{z:zz(T,tPointeA),pointe:1,T}); }
      if(T>=tPetitA) ecrire(c,'la pointe → le plus petit',528,630,58*zz(T,tPetitA),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q2){ /* 610 et 601 */
      const rep=T>=r2;
      if(!rep){
        caisseCo8pE(c,125,560,210,{lbl:'610',zl:zz(T,tSixQ2)});
        caisseCo8pE(c,365,560,210,{lbl:'601',zl:zz(T,tSixQ2b)});
        if(T>=tSixQ2) ecrire(c,'610',125,300,100*zz(T,tSixQ2),CRAIE.blanc);   /* 30/11 mère : nombres en GRAND au-dessus des caisses */
        if(T>=tSixQ2b) ecrire(c,'601',365,300,100*zz(T,tSixQ2b),CRAIE.blanc);
        if(T>=tSixQ2) ecrire(c,'?',245,150,100*zz(T,tSixQ2),'#ffa94d');
      } else {
        const d0=T>=tZero2, d1=T>=tUn2;
        cduDeuxCo8pE(c,240,120,['610','601'],{taille:110,luCol:{c:lis(tCentaines2r,tDizaines2r,T),d:T>=tDizaines2r?1:0},
          zc:[{d:d1?gonfle(T,tUn2):1},{d:d0?gonfle(T,tZero2):1}],coul:[{d:d1?CRAIE.ok:CRAIE.blanc},{d:d0?'#ffa94d':CRAIE.blanc}],gris:{u:T>=tDizaines2r}});
        if(T>=tSix2r){ bandeauE(c,240,600,440,130,entreE(T,tSix2r-.2,tSix2r+.1));
          ecrire(c,'601',115,600,76,CRAIE.blanc); signeCo8pE(c,240,600,80,'<',{coul:CRAIE.ok,z:zz(T,tPetit2r),pointe:T>=tPointe2r?1:0,T});
          if(T>=tPetit2r) ecrire(c,'610',365,600,76,CRAIE.blanc); }
      }
      tab.maj(); return; }
    if(T>=q1){ /* 104 ○ 99 */
      const rep=T>=r1;
      etiquetteCo8pE(c,120,110,180,100,'104',zz(T,tCentQ1));
      etiquetteCo8pE(c,380,110,150,100,'99',zz(T,tQVDNQ1));
      if(T>=tQuel1){ c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.arc(250,110,44,0,7); c.stroke(); }
      if(!rep){
        if(T>=tCentQ1) filetCo8pE(c,120,200,210,300);
        if(T>=tQVDNQ1) filetCo8pE(c,380,200,210,300);
      } else {
        signeCo8pE(c,250,110,70,'>',{coul:CRAIE.ok,z:zz(T,tB1)});
        if(T>=tCent1r){ plaqueCentE(c,120,430,19,zoom(T,tCent1r,.35),T>=tCentaine1r?1:0);
          for(let k=0;k<4;k++) cubeUniteE(c,60+k*40,500,26,zoom(T,tCent1r+.2+k*.08,.35)); }
        if(T>=tQVDN1r){ for(let k=0;k<9;k++) barreDixE(c,300+k*21,430,17,zoom(T,tQVDN1r+k*.06,.35));
          for(let k=0;k<9;k++) cubeUniteE(c,298+k*21,500,17,zoom(T,tQVDN1r+.55+k*.04,.35)); }
        if(T>=tPas1r) ecrire(c,'pas de centaine',330,195,44*zz(T,tPas1r),'#ffa94d');
        if(T>=tCent1r2){ bandeauE(c,240,620,440,120,entreE(T,tCent1r2-.2,tCent1r2+.1));
          ecrire(c,'104',125,620,76,CRAIE.blanc); signeCo8pE(c,245,620,80,'>',{coul:CRAIE.ok,z:zz(T,tPlus1r)});
          if(T>=tPlus1r) ecrire(c,'99',355,620,76,CRAIE.blanc); }
      }
      tab.maj(); return; }
    if(T>=si){ /* 352 > 325 ; la pointe montre le plus petit */
      if(T>=tTrois3) ecrire(c,'352',230,320,150*zz(T,tTrois3),CRAIE.jaune);
      signeCo8pE(c,528,320,170,'>',{coul:CRAIE.ok,z:zz(T,tPlus3),pointe:T>=tPointe3?1:0,T});
      if(T>=tTrois3b) ecrire(c,'325',835,320,150*zz(T,tTrois3b),CRAIE.jaune);
      if(T>=tPlus3&&T<tPointe3) ecrire(c,'plus grand que',528,500,60*zz(T,tPlus3),CRAIE.ok);
      if(T>=tPointe3) ecrire(c,'la pointe',560,500,56*zz(T,tPointe3),'#ffa94d');
      if(T>=tPetit3){ ecrire(c,'le plus petit',800,600,56*zz(T,tPetit3),'#ffa94d'); c.strokeStyle='#ffa94d'; c.lineWidth=6; c.beginPath(); c.moveTo(670,400); c.lineTo(870,400); c.stroke(); }
      tab.maj(); return; }
    if(T>=ce){ /* le tableau C D U : centaines, puis dizaines */
      const dans2=T>=di;
      ecrire(c,'Lina',210,263,64,dans2&&T>=tLina2?CRAIE.jaune:CRAIE.blanc);
      ecrire(c,'Malo',210,443,64,CRAIE.blanc);
      if(dans2&&T>=tLina2) etoileCo8pE(c,90,263,38,zoom(T,tLina2,.4));
      cduDeuxCo8pE(c,600,120,['352','325'],{taille:150,luCol:{c:dans2?0:(T>=tCentaines1?1:0),d:dans2&&T>=tDizaines2?1:0},
        zc:[{c:!dans2&&T>=tTrois1?zoom(T,tTrois1,.4):1,d:dans2?gonfle(T,tCinq2):1},{c:!dans2&&T>=tTrois1b?zoom(T,tTrois1b,.4):1}],
        coul:[{c:!dans2&&T>=tTrois1?CRAIE.jaune:CRAIE.blanc,d:dans2&&T>=tCinq2?CRAIE.ok:CRAIE.blanc},{c:!dans2&&T>=tTrois1b?CRAIE.jaune:CRAIE.blanc,d:dans2&&T>=tDeux2?'#ffa94d':CRAIE.blanc}],
        gris:{c:dans2&&T>=tDizaines2,u:dans2&&T>=tDizaines2}});
      if(!dans2&&T>=tPareil1){ bandeauE(c,600,640,560,110,entreE(T,tPareil1-.2,tPareil1+.1)); ecrire(c,'3 et 3 : pareil !',600,640,62,CRAIE.jaune); }
      if(dans2&&T>=tCinq2b&&T<tLina2){ bandeauE(c,600,640,560,110,entreE(T,tCinq2b-.2,tCinq2b+.1)); ecrire(c,'5 est plus grand',600,640,62,CRAIE.ok); }
      if(dans2&&T>=tLina2){ bandeauE(c,600,640,600,110,1); ecrire(c,'Lina en a le plus !',600,640,62,CRAIE.jaune); }
      tab.maj(); return; }

    /* le port au soleil couchant */
    port(c,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE('Quel signe entre 104 et 99 ?',[tQuel1,mq1('signe'),mq1('entre'),tCentQ1,mq1('et'),tQVDNQ1,tQVDNQ1])]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quelle phrase est vraie ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['&lt;',tqa('A'),tqa('petit')],['&gt;',tqa('B'),tqa('grand')],['=',tqa('C'),tqa('égal')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('104 > 99',[tCent1r2,tPlus1r,tPlus1r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['610 &lt; 601',tqb('A'),tqb('un')],['610 = 601',tqb('B'),tqb('un',2)],['601 &lt; 610',tqb('C'),tqb('dix',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('601 < 610',[tSix2r,tPetit2r,tPetit2r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-signe')-.4,'Comparer<br>avec &lt; et &gt;');
  return { clips,FIN,titre:'Les sardines des deux bateaux',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ce,di,si,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=di&&T<si)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
