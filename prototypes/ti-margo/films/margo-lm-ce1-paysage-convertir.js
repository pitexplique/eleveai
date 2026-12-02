/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 04 : « Les câbles de l'électricienne » (micro ce1_longueur_convertir_simple), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-convertir-paysage.json.
   Chloé, l'électricienne, pose des câbles : le mètre ruban (1 m = 100 cm), trois câbles de 1 m (100, 200, 300 : 3 m = 300 cm),
   kilo veut dire mille (1 km = 1 000 m).
   Questions : un câble de 2 m → B (200 cm) ; 1 m 40 cm → A (140 cm).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ⚠ Question 1 : « Chloé a un câble » : ce « a » compte pour un « A » ; le choix A est le 2e « A ».
   ============================================================ */

const NBp4=' ';
/* Chloé, l'électricienne : casque blanc, combinaison bleu clair, ceinture d'outils ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function electricienneLmp4E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#4dabf7'; c.fillRect(-28,-140,24,130); c.fillRect(4,-140,24,130);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.strokeStyle='#4dabf7'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-36,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05, hx=36+82*Math.sin(a), hy=-235+82*Math.cos(a);
  c.beginPath(); c.moveTo(36,-235); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-146,11,0,7); c.arc(hx,hy,11,0,7); c.fill();
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-42,-255,84,125,16); c.fill();
  /* la ceinture d'outils */
  c.fillStyle='#8a5a2b'; c.fillRect(-44,-150,88,18); c.fillStyle='#e8590c'; c.fillRect(-40,-132,24,34); c.fillStyle='#fcc419'; c.fillRect(-8,-132,18,30);
  c.fillStyle='#495057'; c.fillRect(18,-132,8,40); c.fillRect(30,-132,8,34);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-262,12,30,.2,0,7); c.ellipse(30,-262,12,30,-.2,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-300,40,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-48,-304,96,10,5); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-274,12,.2,Math.PI-.2); c.stroke();
  c.restore(); }
/* Un rouleau de câble (touret) : (x, yBas), r, coul */
function rouleauLmp4E(c,x,yBas,r,coul='#e8590c'){ const y=yBas-r; c.fillStyle='#a0522d'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle=coul; c.lineWidth=r*.1; for(let k=0;k<4;k++){ c.beginPath(); c.arc(x,y,r*(.82-k*.13),0,7); c.stroke(); }
  c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(x,y,r*.22,0,7); c.fill(); }
/* Un câble couché de xa à xb, son milieu en y ; une prise à chaque bout */
function cableLmp4E(c,xa,xb,y,coul,{h=26,lueur=0}={}){ if(xb<=xa) return;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(xa-12,y-h/2-14,xb-xa+24,h+28,h); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(xa,y-h/2,xb-xa,h,h/2); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(xa+8,y-h*.32,xb-xa-16,h*.2);
  c.fillStyle='#495057'; c.fillRect(xa-2,y-h*.7,10,h*1.4); c.fillRect(xb-8,y-h*.7,10,h*1.4); }
/* La maison neuve : murs de parpaings, poutres, sol de chantier */
function chantierLmp4E(c){ c.fillStyle='#f1f3f5'; c.fillRect(-170,0,1396,720);
  c.strokeStyle='#ced4da'; c.lineWidth=3; for(let j=0;j<9;j++){ const y=j*64; c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); for(let i=0;i<12;i++){ const x=-170+i*130+(j%2)*65; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+64); c.stroke(); } }
  c.fillStyle='#c08550'; c.fillRect(-170,40,1396,24); c.fillStyle='#ced4da'; c.fillRect(-170,580,1396,140); c.fillStyle='#adb5bd'; c.fillRect(-170,580,1396,10); }
/* Un mètre ruban jaune déroulé de x0 sur L px = 100 cm ; n10 = nombre de dizaines déjà écrites (0 → 10) */
function rubanLmp4E(c,x0,y,L,{n10=10,lueur=0}={}){ const h=100;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x0-16,y-16,L+32,h+32,18); c.fill(); }
  c.fillStyle='#fcc419'; c.strokeStyle='#b08900'; c.lineWidth=4; c.fillRect(x0-6,y,L+56,h); c.strokeRect(x0-6,y,L+56,h);
  c.strokeStyle='#343a40'; for(let i=0;i<=100;i++){ const x=x0+i*L/100, l=i%10===0?h*.5:(i%5===0?h*.32:h*.18); c.lineWidth=i%10===0?3.5:1.6; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+l); c.stroke(); }
  for(let k=1;k<=Math.min(10,n10);k++){ const x=x0+k*L/10; c.fillStyle=k===10?'#c92a2a':'#212529'; c.font=`800 38px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(k*10),x+(k===10?8:0),y+h*.72); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(x0-110,y-30,104,130,20); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(x0-58,y+35,26,0,7); c.fill(); }

/* Une égalité écrite en deux morceaux autour de xm : « 1 km » finit à xm - 16, « = 1 000 m » commence à xm + 16 (une vraie espace avant « = ») */
function egaliteLmp4E(c,g,d,xm,y,taille,cg,cd,zd=1){ ecrire(c,g,xm-16,y,taille,cg,'right'); if(zd>0) ecrire(c,d,xm+16,y,taille*zd,cd,'left'); }

FILMS['convertir']=function(outils){
  const DUR={'00-accroche':9.815,'01-m-cm':6.215,'02-plusieurs':9.52,'03-km':5.99,'04-question':16.605,'04b-reponse':6.86,
    '05-question':19.025,'05b-reponse':7.84,'06-appris':5.975,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-m-cm':1.4,'02-plusieurs':1.4,'03-km':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mc1,pl,km,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:44px!important;} #carte .choix.bon{transform:scale(var(--zbon,1))!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tChloe0=m0('Chloé'), tCables0=m0('câbles'), tM0=m0('mètres'), tCm0=m0('centimètres');
  const m1=(w,n=1)=>mot('01-m-cm',w,n), tMetre1=m1('mètre'), tCent1=m1('cent'), tCm1=m1('centimètres'), tMetre1b=m1('mètre',2), tCent1b=m1('cent',2);
  const m2=(w,n=1)=>mot('02-plusieurs',w,n), tTrois2=m2('Trois'), tCent2=m2('cent',3), tDeux2=m2('cents'), tTrois2c=m2('cents',2), tMetres2b=m2('mètres',2), tCents2c=m2('cents',3);
  const m3=(w,n=1)=>mot('03-km',w,n), tKilo3=m3('Kilo'), tMille3=m3('mille'), tKm3=m3('kilomètre',2), tMille3b=m3('mille',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tCableQ1=mq1('câble'), tDeuxQ1=mq1('deux');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tCent1r=mr1('Cent'), tDeux1r=mr1('deux'), tDeux1r2=mr1('deux',2), tDeux1r3=mr1('deux',3), tCm1r=mr1('centimètres');
  const mq2=(w,n=1)=>mot('05-question',w,n), tMetreQ2=mq2('mètre'), tCmQ2=mq2('centimètres');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tCent2r=mr2('cent'), tCent2b=mr2('cent',2), tPlus2=mr2('plus'), tQuar2=mr2('quarante'), tCent2c=mr2('cent',3);
  const mA=(w,n=1)=>mot('06-appris',w,n), tCentA=mA('cent'), tMilleA=mA('mille');
  const finTitre=Math.max(tChloe0-.08,3); /* le titre et la ceinture restent au moins 3 s */
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const COUL=['#e03131','#1971c2','#2b8a3e'];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      c.fillStyle='#fff9db'; c.fillRect(-170,0,1396,720);
      if(T>=ap+.2){ bandeauE(c,528,270,760,150,1); egaliteLmp4E(c,`1${NBp4}m`,`=${NBp4}100${NBp4}cm`,400,274,96,CRAIE.blanc,CRAIE.ok,T>=tCentA?zz(T,tCentA):0); }
      if(T>=tMilleA-.6){ bandeauE(c,528,480,880,150,1); egaliteLmp4E(c,`1${NBp4}km`,`=${NBp4}1${NBp4}000${NBp4}m`,400,484,96,CRAIE.blanc,'#74c0fc',T>=tMilleA?zz(T,tMilleA):0); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : un câble de 1 m et 40 cm */
      chantierLmp4E(c); const P=420, x0=-80, enR=T>=r2;   /* GRANDS câbles, dans la zone visible (x -100 à 535) : 1 m = 420, 40 cm = 168 */
      cableLmp4E(c,x0,x0+P*douxE(entreE(T,q2+.2,q2+.8)),330,COUL[0],{h:60});
      if(T>=tCmQ2-.4) cableLmp4E(c,x0+P,x0+P+.4*P*douxE(entreE(T,tCmQ2-.4,tCmQ2)),330,COUL[1],{h:60});
      if(T>=tMetreQ2) etiquetteME(c,enR&&T>=tCent2r?`100${NBp4}cm`:`1${NBp4}m`,x0+P/2,232,62,{z:zz(T,enR&&T>=tCent2r?tCent2r:tMetreQ2),lueur:enR&&T>=tCent2r?1:0});
      if(T>=tCmQ2) etiquetteME(c,`40${NBp4}cm`,x0+1.12*P,430,58,{z:zz(T,tCmQ2)});
      /* le script : « 1 m 40 cm » écrit en haut, quand la voix le dit */
      if(T>=tMetreQ2){ bandeauE(c,215,92,560,110,1); ecrire(c,`1${NBp4}m`,150,96,72,CRAIE.blanc,'right'); if(T>=tCmQ2) ecrire(c,`40${NBp4}cm`,186,96,72*zz(T,tCmQ2),'#74c0fc','left'); }
      if(enR&&T>=tCent2b){ bandeauE(c,215,598,600,176,1);
        ecrire(c,`100${NBp4}cm`,178,555,56,CRAIE.jaune,'right'); if(T>=tPlus2) ecrire(c,'+',215,555,56*zz(T,tPlus2),CRAIE.blanc); if(T>=tQuar2) ecrire(c,`40${NBp4}cm`,252,555,56*zz(T,tQuar2),'#74c0fc','left');
        if(T>=tCent2c) ecrire(c,`=${NBp4}140${NBp4}cm`,215,640,68*zz(T,tCent2c),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : deux câbles de 1 m bout à bout */
      chantierLmp4E(c); const P=300, x0=-85, enR=T>=r1;   /* GRANDS câbles, dans la zone visible (x -100 à 535) */
      [0,1].forEach(i=>{ cableLmp4E(c,x0+i*P,x0+(i+1)*P,330,COUL[i],{h:60,lueur:enR&&T>=tDeux1r2?1:0}); etiquetteME(c,`1${NBp4}m`,x0+(i+.5)*P,236,66); });
      if(T>=tDeuxQ1){ bandeauE(c,215,110,260,116,1); ecrire(c,`2${NBp4}m`,215,114,84*zz(T,tDeuxQ1),CRAIE.blanc); }
      if(enR&&T>=tCent1r){ bandeauE(c,215,478,580,112,1); ecrire(c,'100',20,482,64,CRAIE.jaune);
        if(T>=tDeux1r){ const zd=zz(T,tDeux1r); ecrire(c,'+',117,482,64*zd,CRAIE.blanc); ecrire(c,'100',212,482,64*zd,CRAIE.jaune); ecrire(c,'=',308,482,64*zd,CRAIE.blanc); ecrire(c,'200',405,482,64*zd,CRAIE.ok); } }
      /* « 2 m = 200 cm » au fil de la voix : « Deux mètres » puis « deux cents centimètres » */
      if(enR&&T>=tDeux1r2){ bandeauE(c,215,622,580,112,1); egaliteLmp4E(c,`2${NBp4}m`,`=${NBp4}200${NBp4}cm`,130,626,66,CRAIE.blanc,CRAIE.ok,T>=tDeux1r3?zz(T,tDeux1r3):0); }
      if(!enR&&T>=tCableQ1) rondNombreE(c,'?',420,450,50,{z:zz(T,tCableQ1+1.5),coul:'#e8590c'});
      tab.maj(); return; }

    if(T>=km){ /* kilo veut dire mille : 1 km = 1 000 m */
      c.fillStyle='#d0ebff'; c.fillRect(-170,0,1396,720); c.fillStyle='#8ce99a'; c.fillRect(-170,330,1396,390);
      c.fillStyle='#868e96'; c.fillRect(-170,470,1396,140); c.fillStyle='#f8f9fa'; for(let x=-160;x<1226;x+=150) c.fillRect(x,534,80,12);
      for(const x of [60,1000]){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-40,470); c.lineTo(x-40,380); c.arc(x,380,40,Math.PI,0); c.lineTo(x+40,470); c.closePath(); c.fill(); c.stroke();
        c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-40,380); c.arc(x,380,40,Math.PI,0); c.closePath(); c.fill(); }
      c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([16,10]); c.beginPath(); c.moveTo(60,650); c.lineTo(1000,650); c.stroke(); c.setLineDash([]);
      if(T>=tKilo3){ bandeauE(c,528,110,600,120,1); egaliteLmp4E(c,'kilo',`=${NBp4}1${NBp4}000`,470,114,80,'#ffa94d',CRAIE.blanc,T>=tMille3?zz(T,tMille3):0); }
      if(T>=tKm3){ bandeauE(c,528,260,800,130,1); egaliteLmp4E(c,`1${NBp4}km`,`=${NBp4}1${NBp4}000${NBp4}m`,405,264,88,CRAIE.blanc,CRAIE.ok,T>=tMille3b?zz(T,tMille3b):0); }
      tab.maj(); return; }

    if(T>=pl){ /* trois câbles de 1 m : 100, 200, 300 */
      chantierLmp4E(c); const P=300, x0=78;
      [0,1,2].forEach(i=>{ const t=i===0?tTrois2:tTrois2+.3+i*.3; if(T<t) return;
        cableLmp4E(c,x0+i*P,x0+i*P+P*douxE(entreE(T,t,t+.4)),330,COUL[i],{h:34});
        etiquetteME(c,`1${NBp4}m`,x0+(i+.5)*P,240,54,{z:zz(T,t)}); });
      [tCent2,tDeux2,tTrois2c].forEach((t,i)=>{ if(T>=t) etiquetteME(c,String(100*(i+1)),x0+(i+1)*P,440,58,{z:zz(T,t),coul:'#1864ab',fond:'#fff4e6'}); });
      if(T>=tMetres2b){ bandeauE(c,528,600,640,120,1); egaliteLmp4E(c,`3${NBp4}m`,`=${NBp4}300${NBp4}cm`,410,604,82,CRAIE.blanc,CRAIE.ok,T>=tCents2c?zz(T,tCents2c):0); }
      tab.maj(); return; }

    if(T>=mc1){ /* dans un mètre, cent centimètres : le mètre ruban */
      chantierLmp4E(c); const x0=90, L=960;
      const n10=T>=tCent1?Math.floor(1+9*entreE(T,tCent1,tCm1+.5)):0;
      rubanLmp4E(c,x0,330,L,{n10,lueur:T>=tMetre1b?1:0});
      if(T>=tMetre1){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(x0,300); c.lineTo(x0+L,300); c.stroke(); for(const x of [x0,x0+L]){ c.beginPath(); c.moveTo(x,285); c.lineTo(x,315); c.stroke(); }
        etiquetteME(c,`1${NBp4}m`,x0+L/2,250,60,{z:zz(T,tMetre1)}); }
      if(T>=tMetre1b){ bandeauE(c,560,580,760,130,1); egaliteLmp4E(c,`1${NBp4}m`,`=${NBp4}100${NBp4}cm`,420,584,88,CRAIE.blanc,CRAIE.ok,T>=tCent1b?zz(T,tCent1b):0); }
      tab.maj(); return; }

    /* la maison neuve : Chloé, ses rouleaux de câble */
    chantierLmp4E(c);
    rouleauLmp4E(c,150,640,120,'#e03131'); rouleauLmp4E(c,400,640,95,'#1971c2');
    electricienneLmp4E(c,860,700,1.45,{T,tend:T>=tCables0?1:0});
    if(T>=tCables0){ c.strokeStyle='#e03131'; c.lineWidth=12; c.beginPath(); c.moveTo(150,520); c.bezierCurveTo(400,380,600,520,780,430); c.stroke(); }
    if(T>=tM0) etiquetteME(c,'m',560,180,80,{z:zz(T,tM0)});
    if(T>=tCm0) etiquetteME(c,'cm',730,180,80,{z:zz(T,tCm0)});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Chloé a un câble'),qa('de deux mètres.'),qa('Combien de'),qa(`centimètres${NBp4}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBp4}!`)];
  qb('Question !'); const phrase2=[qb('Un câble mesure'),qb('un mètre et quarante'),qb('centimètres.'),qb('Combien de'),qb(`centimètres en tout${NBp4}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBp4}!`)];
  ra(`Réponse B${NBp4}!`); const rep1=[ra('Cent, deux cents.'),ra("Deux mètres, c'est"),ra('deux cents'),ra('centimètres.')];
  rb(`Réponse A${NBp4}!`); const rep2=[rb("Un mètre, c'est"),rb('cent centimètres.'),rb('Cent plus quarante,'),rb('cent quarante.')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      /* ⚠ « Chloé a un câble » : A = le 2e « A » ; « Combien de centimètres » : A = le 2e « centimètres » */
      choix:[[`20${NBp4}cm`,tqa('A',2),tqa('centimètres',2)],[`200${NBp4}cm`,tqa('B'),tqa('centimètres',3)],[`2${NBp4}cm`,tqa('C'),tqa('centimètres',4)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`140${NBp4}cm`,tqb('A'),tqb('centimètres',3)],[`41${NBp4}cm`,tqb('B'),tqb('centimètres',4)],[`104${NBp4}cm`,tqb('C'),tqb('centimètres',5)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-m-cm')-.3,'1 m =<br>100 cm');
  return { clips,FIN,titre:"Les câbles de l'électricienne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mc1,pl,km,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e relecture : un peu d'air entre la réponse écrite et la case A */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.rc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      /* la bonne réponse grossit un peu (1,05 au plus, au lieu de 1,14) : elle reste dans la carte */
      { const Qb=questions.find(q=>T>=A[q.rc]&&T<q.finR); let zb=1; if(Qb){ const tr=T-A[Qb.rc]; if(tr>=Qb.tBon) zb=1+.05*Math.sin(Math.min(1,(tr-Qb.tBon)/.8)*Math.PI); }
        document.documentElement.style.setProperty('--zbon',zb); }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
