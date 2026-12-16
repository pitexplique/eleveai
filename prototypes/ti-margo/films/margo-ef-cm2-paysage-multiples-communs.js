/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 05 : « Les deux lignes du conducteur de bus »
   (micro entier_multiples_communs), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-multiples-communs-paysage.json.
   Samir : ligne rouge toutes les 6 min, ligne verte toutes les 8 min, départ ensemble à 7 h 00. Droite du temps : sauts rouges 6, 12, 18, 24 ;
   sauts verts 8, 16, 24 ; 24 entouré des deux couleurs (24 = 6 × 4 = 8 × 3), 7 h 24. Méthode : dans la table du plus grand, 8 ? non, 16 ? non, 24 ? oui.
   Q1 : bleue 4 min, jaune 10 min : A 20, B 40, C 14 → A. Q2 : après 7 h 24 ? A 7 h 32, B 7 h 30, C 7 h 48 → C (24 × 2 = 48).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF05P).
   ============================================================ */

/* SAMIR, le conducteur de bus : chemise bleue, pantalon gris foncé, cravate ; ≈ 450 px à s = 1 */
function samirEF05P(c,x,yBas,s=1,{T=0,salue=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#111'; c.beginPath(); c.roundRect(-50,-24,48,24,8); c.roundRect(2,-24,48,24,8); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-60,-385,120,205,28); c.fill(); c.fillStyle='#1d2b53'; c.beginPath(); c.moveTo(-8,-378); c.lineTo(8,-378); c.lineTo(12,-280); c.lineTo(0,-266); c.lineTo(-12,-280); c.closePath(); c.fill();
  const b=salue*(.6+.25*Math.sin(T*8));
  c.strokeStyle='#4dabf7'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-362); c.lineTo(-74,-250); c.stroke();
  c.beginPath(); c.moveTo(56,-362); c.lineTo(56+40*b+20,-250-140*b); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-74,-246,14,0,7); c.arc(76+40*b,-246-140*b,14,0,7); c.fill();
  c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-458,43,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.ellipse(0,-422,22,10,0,0,Math.PI); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-448,5,0,7); c.arc(14,-448,5,0,7); c.fill();
  c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(0,-430,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un BUS de côté : (x, y) = coin haut gauche, w × h, couleur ; renvoie rien */
function busEF05P(c,x,y,w,h,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,h*.14); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; const n=Math.max(2,Math.round(w/110)); for(let k=0;k<n;k++){ c.beginPath(); c.roundRect(x+w*.06+k*(w*.88/n),y+h*.12,w*.88/n-10,h*.36,6); c.fill(); }
  c.fillStyle='#fff'; c.fillRect(x,y+h*.62,w,h*.06); c.fillStyle='#343a40';
  for(const xx of [x+w*.2,x+w*.8]){ c.beginPath(); c.arc(xx,y+h,h*.17,0,7); c.fill(); } c.restore(); }
/* Une HORLOGE à aiguilles : (x, y) = centre, r ; h, m = l'heure */
function horlogeEF05P(c,x,y,r,h,m){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,r*.08); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.lineWidth=Math.max(2,r*.05); for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8); c.lineTo(x+Math.cos(a)*r*.92,y+Math.sin(a)*r*.92); c.stroke(); }
  const am=m/60*2*Math.PI-Math.PI/2, ah=(h%12+m/60)/12*2*Math.PI-Math.PI/2; c.lineCap='round';
  c.lineWidth=r*.1; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(ah)*r*.5,y+Math.sin(ah)*r*.5); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=r*.06; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(am)*r*.78,y+Math.sin(am)*r*.78); c.stroke(); c.restore(); }
/* La DROITE DU TEMPS en minutes, de x0 à x1 pour 0 … n ; renvoie x(m) */
function tempsEF05P(c,x0,x1,y,n){ const X=m=>x0+(x1-x0)*m/n; c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(x0-16,y); c.lineTo(x1+18,y); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x1+32,y); c.lineTo(x1+14,y-10); c.lineTo(x1+14,y+10); c.closePath(); c.fill();
  c.lineWidth=3; for(let m=0;m<=n;m++){ c.beginPath(); c.moveTo(X(m),y-(m%2?7:11)); c.lineTo(X(m),y+(m%2?7:11)); c.stroke(); } c.restore(); return X; }
/* Un SAUT en arc de a à b, hauteur h (> 0 vers le haut, < 0 vers le bas), u de 0 à 1 */
function sautEF05P(c,a,b,y,h,coul,u=1){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let k=0;k<=24*Math.min(1,u);k++){ const s=k/24, x=a+(b-a)*s, yy=y-h*4*s*(1-s); k?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke();
  if(u>=1){ const sg=Math.sign(h)||1; c.fillStyle=coul; c.beginPath(); c.moveTo(b,y-4*sg); c.lineTo(b-14,y-18*sg); c.lineTo(b+4,y-20*sg); c.closePath(); c.fill(); } c.restore(); }
/* Deux cercles (deux couleurs) autour d'un point */
function deuxRondsEF05P(c,x,y,c1,c2,r=34){ c.save(); c.lineWidth=6; c.strokeStyle=c1; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.strokeStyle=c2; c.beginPath(); c.arc(x,y,r+10,0,7); c.stroke(); c.restore(); }
/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleEF05P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
function etiquetteEF05P(c,txt,x,y,taille,o={},maxW=580){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.8; c.restore();
  return etiquetteME(c,txt,x,y,taille*Math.min(1,maxW/w),o); }
function etiquetteLignesEF05P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
function ligneEF05P(c,T,t,txt,x,y,taille,coul,maxW=1060){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  const k=Math.min(zoom(T,t,.2),maxW/w); ecrire(c,txt,x,y,taille*k,coul,'left'); c.restore(); }

FILMS['multiples-communs']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.44,'01-sauts':11.59,'02-rencontre':9.18,'03-methode':12.81,'04-question':20.36,'04b-reponse':16.21,
    '05-question':17.14,'05b-reponse':15.49,'06-appris':13.03,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-sauts':1.2,'02-rencontre':1.2,'03-methode':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,sa,rc,me,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);
  const H=s=>s.replace(/ /g,NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSamir0=m0('Samir'), tCond0=m0('conducteur'), tSept0=m0('sept'), tRouge0=m0('rouge'), tVerte0=m0('verte'), tEns0=m0('ensemble');
  const m1=(w,k=1)=>mot('01-sauts',w,k), tRouge1=m1('rouge'), tSix1=m1('six'), R1=[m1('six',2),m1('douze'),m1('dix-huit'),m1('vingt-quatre')], tVert1=m1('vert'), tHuit1=m1('huit'),
    V1=[m1('huit',2),m1('seize'),m1('vingt-quatre',2)];
  const m2=(w,k=1)=>mot('02-rencontre',w,k), tTables2=m2('tables'), tMult2=m2('multiple'), tSept2=m2('sept'), t24h=m2('vingt-quatre',2);
  const m3=(w,k=1)=>mot('03-methode',w,k), tAv3=m3("j'avance"), tGrand3=m3('grand'), tHuit3=m3('huit'), tHuit3b=m3('huit',2), tNon3=m3('non'), tSeize3=m3('seize'), tNon3b=m3('non',2), t243=m3('vingt-quatre'),
    tOui3=m3('oui'), tSix3=m3('six'), tPrem3=m3('premier');
  const mq1=(w,k=1)=>mot('04-question',w,k), tSeptQ=mq1('sept'), tBleueQ=mq1('bleue'), tQuatreQ=mq1('quatre'), tJauneQ=mq1('jaune'), tDixQ=mq1('dix'), tEnsQ=mq1('ensemble',2);
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tTable1=mr1('table'), tDix1=mr1('dix'), tDix1b=mr1('dix',2), tPas1=mr1('pas'), tVingt1=mr1('vingt'), tOui1=mr1('oui'),
    tQ1=mr1('Quatre',2), tF1=mr1('fois'), tC1=mr1('cinq'), tV1b=mr1('vingt',2), tB1=mr1('B'), tPrem1=mr1('premier'), tCr1=mr1('C');
  const mq2=(w,k=1)=>mot('05-question',w,k), t24Q=mq2('vingt-quatre'), tRougeQ=mq2('rouge'), tVerteQ=mq2('verte'), tEnsQ2=mq2('ensemble');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tDeux2=mr2('deux'), tF2=mr2('fois'), t242=mr2('vingt-quatre'), t48=mr2('quarante-huit'), tSept2r=mr2('sept'), t48b=mr2('quarante-huit',2),
    tA2=mr2('À'), tVert2=mr2('vert'), tA2b=mr2('À',2), tRouge2=mr2('rouge');
  const mA=(w,k=1)=>mot('06-appris',w,k), tAvA=mA("j'avance"), tTombA=mA('tomber'), t24A=mA('vingt-quatre'), tSuivA=mA('suivants'), t48A=mA('quarante-huit'), t72A=mA('soixante-douze');
  const finTitre=tSamir0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const RG='#ff6b6b', VE='#51cf66', BL='#4dabf7', JA='#fcc419';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const heure=(c,T,t,txt,h,m,x,y,taille=54)=>{ if(T<t) return; const z=zoom(T,t,.45); horlogeEF05P(c,x-taille*2.6,y,taille*.8,h,m); etiquetteME(c,H(txt),x+taille*.6,y,taille,{z,coul:'#212529'}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneEF05P(c,T,tAvA,"1. j'avance dans la table du plus grand",40,130,52,CRAIE.jaune);
      ligneEF05P(c,T,tTombA,"2. je m'arrête au premier nombre",40,270,52,CRAIE.ok);
      ligneEF05P(c,T,t24A,"de l'autre table : 24",110,360,52,CRAIE.ok);
      ligneEF05P(c,T,tSuivA,'3. les suivants :',40,490,52,CRAIE.blanc);
      formuleEF05P(c,T,[[t48A,'24 × 2 = 48, '],[t72A,'24 × 3 = 72']],600,600,58,{coul:BLEU});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : ensemble à 7 h 24, la fois d'après ? ; réponse : 24 × 2 = 48, 7 h 48 */
      ardoise(c); const rep=T>=r2;
      if(!rep){ heure(c,T,t24Q,'7 h 24',7,24,250,90,54);
        if(T>=tRougeQ){ busEF05P(c,-70,200,170,80,'#e03131'); etiquetteEF05P(c,'toutes les 6 min',310,240,44,{z:zoom(T,tRougeQ,.45),coul:ROUGE},380); }
        if(T>=tVerteQ){ busEF05P(c,-70,340,170,80,'#2f9e44'); etiquetteEF05P(c,'toutes les 8 min',310,380,44,{z:zoom(T,tVerteQ,.45),coul:VERT},380); }
        if(T>=tEnsQ2) etiquetteEF05P(c,`et la fois d'après${NBSP}?`,215,560,48,{z:zoom(T,tEnsQ2,.45),coul:ROSE,lueur:1}); }
      else { formuleEF05P(c,T,[[t242,'24 × 2'],[t48,' = 48']],215,75,58,{maxW:580});
        if(T>=t48) formuleEF05P(c,T,[[t48,'48 = 6 × 8 = 8 × 6']],215,170,50,{coul:BLEU,maxW:580});
        heure(c,T,tSept2r,'7 h 48',7,48,250,295,56);
        if(T>=tA2) etiquetteEF05P(c,H('✗ A : 7 h 32 : seulement le vert'),215,455,40,{z:zoom(T,tA2,.45),coul:ROUGE});
        if(T>=tA2b) etiquetteEF05P(c,H('✗ B : 7 h 30 : seulement le rouge'),215,545,40,{z:zoom(T,tA2b,.45),coul:ROUGE}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : bleue 4 min, jaune 10 min ; réponse : 10 ? non, 20 ? oui ; sauts bleus et jaunes */
      ardoise(c); const rep=T>=r1;
      if(!rep){ heure(c,T,tSeptQ,'7 h 00',7,0,250,80,54);
        if(T>=tBleueQ){ busEF05P(c,-70,200,170,80,'#1c7ed6'); if(T>=tQuatreQ) etiquetteEF05P(c,'toutes les 4 min',310,240,44,{z:zoom(T,tQuatreQ,.45),coul:BLEU},380); }
        if(T>=tJauneQ){ busEF05P(c,-70,350,170,80,'#fab005'); if(T>=tDixQ) etiquetteEF05P(c,'toutes les 10 min',310,390,44,{z:zoom(T,tDixQ,.45),coul:ORANGE},380); }
        if(T>=tEnsQ) etiquetteEF05P(c,`ensemble${NBSP}?`,215,570,54,{z:zoom(T,tEnsQ,.45),coul:ROSE,lueur:1}); }
      else { const X=tempsEF05P(c,-40,440,340,20), y0=340;
        sautEF05P(c,X(0),X(10),y0,110,JA,entreE(T,tDix1-.3,tDix1b)); sautEF05P(c,X(10),X(20),y0,110,JA,entreE(T,tVingt1-.3,tVingt1+.2));
        for(let k=0;k<5;k++) sautEF05P(c,X(k*4),X(k*4+4),y0,60,BL,entreE(T,tQ1+k*.25,tQ1+k*.25+.25));
        if(T>=tDix1b) ecrire(c,'10',X(10),y0+42,40,JA); if(T>=tVingt1) ecrire(c,'20',X(20),y0+42,40,CRAIE.blanc);
        if(T>=tV1b) deuxRondsEF05P(c,X(20),y0+42,JA,BL,30);
        if(T>=tDix1b) formuleEF05P(c,T,[[tDix1b,'10 ? '],[tPas1,'non',ROUGE]],215,70,50,{maxW:580});
        if(T>=tVingt1) formuleEF05P(c,T,[[tVingt1,'20 ? '],[tOui1,'oui',VERT],[tQ1,' : 20 = 4 × 5']],215,165,50,{maxW:580});
        if(T>=tB1) etiquetteLignesEF05P(c,['✗ B : 4 × 10 : commun,','mais pas le premier'],215,505,38,{z:zoom(T,tB1,.45),coul:ROUGE});
        if(T>=tCr1) etiquetteEF05P(c,'✗ C : 4 + 10',215,628,40,{z:zoom(T,tCr1,.45),coul:ROUGE}); }
      tab.maj(); return; }

    if(T>=me){ /* 03 : la méthode, dans la table du plus grand */
      ardoise(c);
      if(T>=tAv3) formuleEF05P(c,T,[[tAv3,'la table du plus grand : '],[tHuit3,'8',VERT]],540,80,58);
      formuleEF05P(c,T,[[tHuit3b,'8 ? '],[tNon3,'non',ROUGE]],300,215,64); formuleEF05P(c,T,[[tSeize3,'16 ? '],[tNon3b,'non',ROUGE]],300,335,64);
      formuleEF05P(c,T,[[t243,'24 ? '],[tOui3,'oui',VERT],[tSix3,' : 24 = 6 × 4']],420,460,64);
      if(T>=tPrem3) etiquetteME(c,'le premier multiple commun',540,610,56,{z:zoom(T,tPrem3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=sa){ /* 01-02 : la droite du temps, sauts rouges de 6 et verts de 8 ; 24 dans les deux ; 7 h 24 */
      ardoise(c); const X=tempsEF05P(c,40,1040,380,24), y0=380, enR=T>=rc;
      R1.forEach((t,k)=>{ sautEF05P(c,X(k*6),X(k*6+6),y0,90,RG,entreE(T,t-.35,t)); if(T>=t) ecrire(c,String(k*6+6),X(k*6+6),y0-140,50,RG); });
      V1.forEach((t,k)=>{ sautEF05P(c,X(k*8),X(k*8+8),y0,-90,VE,entreE(T,t-.35,t)); if(T>=t) ecrire(c,String(k*8+8),X(k*8+8),y0+140,50,VE); });
      if(!enR){ if(T>=tSix1) etiquetteME(c,'rouge : toutes les 6 min',300,90,46,{z:zoom(T,tSix1,.45),coul:ROUGE});
        if(T>=tHuit1) etiquetteME(c,'vert : toutes les 8 min',300,640,46,{z:zoom(T,tHuit1,.45),coul:VERT}); }
      else { deuxRondsEF05P(c,X(24),y0,RG,VE,30);
        if(T>=tTables2) formuleEF05P(c,T,[[tTables2,'24 = 6 × 4 = 8 × 3']],330,90,56);
        if(T>=tMult2) etiquetteME(c,'un multiple commun',820,640,48,{z:zoom(T,tMult2,.45),coul:BLEU,lueur:1});
        heure(c,T,tSept2,'7 h 24',7,24,290,640,50); }
      tab.maj(); return; }

    /* l'accroche : la gare des bus ; Samir, son bus rouge, le bus vert ; 7 h 00 */
    c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#868e96'; c.fillRect(-120,600,1300,120); c.fillStyle='#ced4da'; c.fillRect(-120,270,1300,330);
    c.fillStyle='#adb5bd'; c.fillRect(-120,250,1300,24);
    busEF05P(c,620,300,520,170,'#2f9e44'); busEF05P(c,400,370,540,190,'#e03131');
    samirEF05P(c,230,690,1,{T,salue:T<tSamir0+1.5?1:0});
    if(T>=tSept0) heure(c,T,tSept0,'7 h 00',7,0,1000,110,50);
    if(T>=tSamir0) etiquetteME(c,'Samir',200,110,56,{z:zoom(T,tSamir0,.45),coul:BLEU});
    if(T>=tCond0) etiquetteME(c,'conducteur de bus',560,110,48,{z:zoom(T,tCond0,.45),coul:VERT});
    if(T>=tRouge0) etiquetteME(c,'ligne rouge',670,660,44,{z:zoom(T,tRouge0,.45),coul:ROUGE});
    if(T>=tVerte0) etiquetteME(c,'ligne verte',1010,210,40,{z:zoom(T,tVerte0,.45),coul:VERT});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Après'); const phrase1=[qa('Après combien'),qa('de minutes'),qa('repartent-elles'),qa(`ensemble${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.saute(4); const phrase2=[phraseE(`Après ${H('7 h 24')},`,[mq2('Après'),mq2('sept')]),qb('quand les lignes'),qb('rouge et verte'),qb('repartent-elles encore'),qb(`ensemble${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['20',tqa('A',2),tqa('vingt')],['40',tqa('B'),tqa('quarante')],['14',tqa('C'),tqa('quatorze')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[phraseE('4 × 5 = 20',[tQ1,tF1,tC1,tV1b,tV1b]),phraseE(`20${NBSP}minutes${NBSP}!`,[tV1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H('7 h 32'),tqb('A'),tqb('trente-deux')],[H('7 h 30'),tqb('B'),tqb('trente')],[H('7 h 48'),tqb('C'),tqb('quarante-huit')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[phraseE('24 × 2 = 48',[t242,t242,t242,t48,t48]),phraseE(`${H('7 h 48')}${NBSP}!`,[t48b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-rencontre')-.3,'Multiples<br>communs');
  return { clips,FIN,titre:'Les deux lignes du conducteur de bus',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,sa,rc,me,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tPrem3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
