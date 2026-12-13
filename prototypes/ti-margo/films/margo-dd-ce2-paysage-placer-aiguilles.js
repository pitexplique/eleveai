/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 48 : « L'horloge du campaniste » (micro ce2_duree_positionner_aiguilles), 13/12/2026.
   Voix (« go » du 13/12, retouche Q2 4064dd05e) : manim/voix/margo-dd-ce2-placer-aiguilles-paysage.json.
   Bastien, campaniste, remet les aiguilles à l'heure. Leçon : 4 h 25 = d'abord la grande (25 min = 5 × 5 → sur le 5), puis la petite un peu après le 4 ;
   la petite avance : 4 h sur le 4, 4 h 30 au milieu, 4 h 45 presque sur le 5.
   Q1 : 2 h 40, trois horloges A (grande sur le 4), B (aiguilles échangées), C (grande sur le 8, petite près du 3) → C.
   Q2 : 9 h 15, où va la grande ? A sur le 3, B sur le 9, C sur le 5 → A (3 × 5 = 15 ; le 9 = la petite ; le 5 = 25 min).
   Horloges GRANDES, petite aiguille courte BLEUE, grande longue ORANGE ; questions et réponses à x < 512. Ceinture blanche. Suffixe Dd48P.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd48PE(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
  horlogeDO(c,x,y,r,{...o,vis:{...(o.vis||{}),m:0}}); const z=o.z??1; if(z<=0||v<=0) return;
  let nm=o.nm??null; if(o.h!=null) nm=((o.m||0)%60)/5; if(nm==null) return;
  const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); c.lineCap='round';
  const a=(nm%12)/12*2*Math.PI, L=r*.84*Math.min(1,v), lw=r*.045, lu=Math.min(1,(o.lueur&&o.lueur.m)||0);
  if(lu>0){ c.save(); c.globalAlpha=.55*lu; c.strokeStyle='#ffd43b'; c.lineWidth=lw*3; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
  c.strokeStyle='#f76707'; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*r*.12,Math.cos(a)*r*.12); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill();
  const nb=o.nb||{}, nbr=o.nombres||'tous', n0=(Math.round(nm)%12)||12;
  /* le chiffre montré par la grande aiguille repasse DEVANT elle (sinon elle le cache) */
  if(nbr!=='aucun'&&Math.abs(nm-Math.round(nm))<.45&&!(nb[n0]>.05)&&(nbr==='tous'||n0%3===0)){ const t=(n0%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, tl=r*(nbr==='quarts'?.26:.2);
    c.fillStyle=o.fond||'#fffdf5'; c.beginPath(); c.arc(px,py,tl*.62,0,7); c.fill();
    c.fillStyle='#212529'; c.font=`800 ${Math.round(tl)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n0),px,py+r*.01); } for(const n in nb){ const l=Math.min(1,nb[n]||0); if(l<=.05) continue; const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72;
    c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill();
    c.fillStyle='#c92a2a'; c.font=`800 ${Math.round(r*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),px,py+r*.01); }
  c.restore(); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, barré], …], centrée en cx, réduite si plus large que maxW */
function ligneDd48PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle='#ff6b6b'; c.lineWidth=Math.max(6,taille*.1); c.lineCap='round'; c.beginPath(); c.moveTo(x-8,y+taille*.05); c.lineTo(x+w+8,y-taille*.05); c.stroke(); } }
    x+=w+esp*k; }); }
/* Une cloche en bronze suspendue (battant), à la poutre y0 */
function clocheDd48PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#5c3d1e'; c.fillRect(-14,-30,28,34);
  const g=c.createLinearGradient(-90,0,90,0); g.addColorStop(0,'#a8741a'); g.addColorStop(.45,'#e9b949'); g.addColorStop(1,'#8a5a12');
  c.fillStyle=g; c.beginPath(); c.moveTo(-40,0); c.quadraticCurveTo(-50,90,-96,150); c.lineTo(96,150); c.quadraticCurveTo(50,90,40,0); c.quadraticCurveTo(0,-26,-40,0); c.fill();
  c.fillStyle='#8a5a12'; c.fillRect(-100,140,200,16); c.fillStyle='#495057'; c.beginPath(); c.arc(0,170,16,0,7); c.fill(); c.restore(); }
/* BASTIEN, le campaniste : salopette bleue, casquette, une grosse clé à la main */
function bastienDd48PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-240,36,206,8); c.roundRect(4,-240,36,206,8); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-56,-430,112,200,26); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-46,-360,92,140,12); c.fill(); c.fillRect(-46,-236,92,20);
  c.strokeStyle='#1864ab'; c.lineWidth=10; c.beginPath(); c.moveTo(-36,-360); c.lineTo(-40,-426); c.moveTo(36,-360); c.lineTo(40,-426); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-36,-356,6,0,7); c.arc(36,-356,6,0,7); c.fill();
  c.strokeStyle='#e9ecef'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-80,-300); c.moveTo(44,-405); c.lineTo(86,-330); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-296,16,0,7); c.arc(88,-326,16,0,7); c.fill();
  c.save(); c.translate(100,-360); c.rotate(.5); c.fillStyle='#adb5bd'; c.fillRect(-8,-10,16,110); c.beginPath(); c.arc(0,-18,24,0,7); c.fill(); c.fillStyle='#e9ecef'; c.fillRect(-9,-44,18,26); c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.arc(0,-512,42,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,-516,70,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une pastille ronde avec sa lettre (A, B, C) */
function pastilleDd48PE(c,x,y,l,on=0){ c.fillStyle=on>0?'#2b8a3e':'#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); c.stroke(); ecrire(c,l,x,y+2,40,on>0?'#fff':'#212529'); }

FILMS['placer-aiguilles']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':10.225,'01-grande':10.905,'02-petite':8.095,'03-avance':12.955,'04-question':11.61,'04b-reponse':15.415,
    '05-question':14.68,'05b-reponse':14.04,'06-appris':9.62,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-grande':1.2,'02-petite':1.2,'03-avance':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c1,c2,c3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:42px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBastien0=m0('Bastien'), tCampaniste0=m0('campaniste'), tCloches0=m0('cloches'), tHorloges0=m0('horloges'), tAiguilles0=m0('aiguilles');
  const m1=(w,k=1)=>mot('01-grande',w,k), tQuatre1=m1('quatre'), t25_1=m1('vingt-cinq'), tGrande1=m1('grande'), t25_1b=m1('vingt-cinq',2), tCinq1=m1('cinq'), tFois1=m1('fois'), tCinq1b=m1('cinq',2),
    tGrande1b=m1('grande',2), tCinq1c=m1('cinq',3);
  const m2=(w,k=1)=>mot('02-petite',w,k), tPetite2=m2('petite'), tQuatre2=m2('quatre'), tApres2=m2('après'), tQuatre2b=m2('quatre',2), tPas2=m2('pas'), tCinq2=m2('cinq');
  const m3=(w,k=1)=>mot('03-avance',w,k), tAvance3=m3('avance'), tA1=m3('À'), tQuatre3=m3('quatre',2), tA2=m3('À',2), tTrente3=m3('trente'), tMilieu3=m3('milieu'), tA3=m3('À',3),
    t45_3=m3('quarante-cinq'), tPresque3=m3('presque'), tCinq3=m3('cinq');
  const mq1=(w,k=1)=>mot('04-question',w,k), tDeuxQ=mq1('deux'), t40Q=mq1('quarante'), tQuelleQ=mq1('Quelle'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), t40R=mr1('Quarante'), tHuitR=mr1('huit'), tFoisR=mr1('fois'), tCinqR=mr1('cinq'), tHuitR2=mr1('huit',2), tPetiteR=mr1('petite'),
    tDeuxR=mr1('deux'), tTroisR=mr1('trois'), tPresR=mr1('près'), tSurA=mr1('Sur'), tQuatreR=mr1('quatre'), tVingtR=mr1('vingt');
  const mq2=(w,k=1)=>mot('05-question',w,k), tNeufQ2=mq2('neuf'), t15Q2=mq2('quinze'), tGrandeQ2=mq2('grande');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2r=mr2('A'), t15R2=mr2('Quinze'), tTroisR2=mr2('trois'), tFoisR2=mr2('fois'), tCinqR2=mr2('cinq'), tGrandeR2=mr2('grande'), tTroisR2b=mr2('trois',2),
    tNeufR2=mr2('neuf'), tPetiteR2=mr2('petite'), tCinqR2b=mr2('cinq',2), t25R2=mr2('vingt-cinq');
  const mA=(w,k=1)=>mot('06-appris',w,k), tGrandeA=mA('grande'), tCinqA=mA('cinq'), tPuisA=mA('Puis'), tApresA=mA('après'), tAvanceA=mA('avance');
  const finTitre=tBastien0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  const boite=(c,cx,y,w,h)=>{ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(cx-w/2,y-h/2,w,h,26); c.fill(); };
  /* les trois horloges de la question 1 : A grande sur le 4 (2 h 20), B aiguilles échangées, C 2 h 40 */
  const H3=[{l:'A',x:65,y:270,o:{h:2,m:20}},{l:'B',x:365,y:270,o:{nh:8,nm:2}},{l:'C',x:215,y:552,o:{h:2,m:40}}];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneDd48PE(c,T,400,140,[['①',tGrandeA,J],["d'abord la grande",tGrandeA,OR]],66,760);
      ligneDd48PE(c,T,400,240,[[MIN(5),tCinqA,J],['par chiffre',tCinqA+.5,B]],60,760);
      ligneDd48PE(c,T,400,390,[['②',tPuisA,J],['puis la petite',tPuisA,BL]],66,760);
      ligneDd48PE(c,T,400,490,[["un peu après l'heure",tApresA,B]],60,760);
      ligneDd48PE(c,T,400,610,[['elle avance avec les minutes',tAvanceA,B]],54,760);
      horlogeDd48PE(c,920,330,125,{h:2,m:40,z:zz(T,ap+.2)});
      if(T>=ap+.2) ecrire(c,H(2,40),920,525,64,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=c3){ /* 03 : la petite avance avec les minutes */
      if(T>=tAvance3) ligneDd48PE(c,T,500,55,[['la petite avance avec les minutes',tAvance3,BL]],50,1000);
      const H3b=[[170,0,tA1,[[H(4),'sur le 4']],tQuatre3],[510,30,tA2,[[H(4,30),'au milieu']],tMilieu3],[850,45,tA3,[[H(4,45),'presque'],['','sur le 5']],tPresque3]];
      for(const [x,mm,t,txts,t2] of H3b){ if(T<t-.2) continue;
        horlogeDd48PE(c,x,265,150,{h:4,m:mm,z:zz(T,t-.2),lueur:{h:1}});
        ecrire(c,txts[0][0],x,475,66,J); if(T>=t2) ecrire(c,txts[0][1],x,560,54,B); if(txts[1]&&T>=tCinq3) ecrire(c,txts[1][1],x,635,54,B); }
      tab.maj(); return; }
    if(T>=c1){ /* 01 et 02 : 4 h 25, d'abord la grande, puis la petite */
      const en2=T>=c2;
      const mm=en2?25:25*douxE(U(T,tGrande1b-.2,tCinq1c));
      const vh=en2?douxE(U(T,tPetite2,tApres2)):0, hh=en2?4+(25/60)*douxE(U(T,tApres2-.3,tQuatre2b)):4;
      horlogeDd48PE(c,290,375,285,{nh:hh,nm:mm/5,vis:{h:vh,m:T>=tGrande1?1:0},lueur:{m:!en2&&T>=tGrande1?1:0,h:en2?1:0},nb:{5:!en2&&T>=tCinq1c?1:0,4:en2&&T>=tQuatre2b&&T<tPas2?1:0}});
      if(T>=tQuatre1){ boite(c,820,95,380,120); ligneDd48PE(c,T,820,97,[[H(4,25),tQuatre1,'#fff']],84,350); }
      if(T>=tGrande1) ligneDd48PE(c,T,820,235,[['①',tGrande1,J],['la grande',tGrande1,OR]],62,460);
      if(T>=t25_1b) ligneDd48PE(c,T,820,330,[[MIN(25),t25_1b,OR],['=',tCinq1,B],['5',tCinq1,J],['×',tFois1,B],['5',tCinq1b,J]],60,460);
      if(T>=tCinq1c&&!en2) ligneDd48PE(c,T,820,430,[['→',tCinq1c,B],['sur le 5',tCinq1c,OR]],62,460);
      if(en2){ ligneDd48PE(c,T,820,430,[['→',c2,B],['sur le 5',c2,OR]],54,460);
        if(T>=tPetite2) ligneDd48PE(c,T,820,535,[['②',tPetite2,J],['la petite',tPetite2,BL]],62,460);
        if(T>=tApres2) ligneDd48PE(c,T,820,625,[['un peu après le 4',tApres2,BL]],54,460); }
      tab.maj(); return; }
    /* l'accroche : le clocher, la cloche, le grand cadran, Bastien */
    c.fillStyle='#ced4da'; c.fillRect(-120,10,1240,700); c.fillStyle='#adb5bd';
    for(let r=0;r<9;r++) for(let i=0;i<10;i++) c.fillRect(-120+i*130+(r%2)*65,20+r*78,120,68);
    c.fillStyle='#5c3d1e'; c.fillRect(-120,40,1240,40); c.fillRect(-60,40,40,680);
    clocheDd48PE(c,200,100,1.25);
    horlogeDd48PE(c,560,360,165,{h:4,m:25,coque:'#5c3d1e',lueur:{m:T>=tAiguilles0?1:0,h:T>=tAiguilles0?1:0}});
    bastienDd48PE(c,880,720,.9);
    if(T>=tBastien0) etiquetteME(c,'Bastien',880,80,60,{z:zz(T,tBastien0),coul:BLEU});
    if(T>=tCampaniste0) etiquetteME(c,'campaniste',880,170,54,{z:zz(T,tCampaniste0),coul:ORANGE});
    if(T>=tCloches0) etiquetteME(c,'les cloches',200,450,52,{z:zz(T,tCloches0),coul:'#212529'});
    if(T>=tHorloges0) etiquetteME(c,'les horloges',560,620,52,{z:zz(T,tHorloges0),coul:'#212529'});
    tab.maj();
  }
  /* Q1 : 2 h 40 ; trois horloges ; réponse C */
  function question1(c,T){ const enR=T>=r1, surA=enR&&T>=tSurA;
    if(!enR||T<t40R){
      if(T>=tDeuxQ||enR){ boite(c,215,62,250,96); ligneDd48PE(c,T,215,64,[[H(2,40),enR?r1:tDeuxQ,'#fff']],70,230); /* en haut, centrée, comme 9 h 15 */ }
      H3.forEach(({l,x,y,o},i)=>{ const x2=x; horlogeDd48PE(c,x2,y,115,{...o,coque:'#5c3d1e',z:enR?1:zz(T,q1+.1+i*.15)});
        pastilleDd48PE(c,x2-115,y-115,l,enR&&i===2&&T>=tC1?1:0); });
      if(!enR) clocheDd48PE(c,470,590,.5);
      return; }
    if(!surA){ /* la réponse : l'horloge C en grand */
      horlogeDd48PE(c,165,265,185,{h:2,m:40,coque:'#5c3d1e',lueur:{m:T>=tHuitR&&T<tPetiteR?1:0,h:T>=tPetiteR?1:0},nb:{8:T>=tHuitR2&&T<tPetiteR?1:0,3:T>=tTroisR?1:0}});
      pastilleDd48PE(c,-20,80,'C',1);
      ligneDd48PE(c,T,430,110,[[H(2,40),r1,J]],56,150);
      ligneDd48PE(c,T,215,530,[['8',tHuitR,OR],['×',tFoisR,B],['5',tCinqR,OR],['=',t40R,B],['40',t40R,OR]],76,560);
      if(T>=tPresR) ligneDd48PE(c,T,215,625,[['plus près du 3',tPresR,BL]],60,560);
      return; }
    /* le piège : l'horloge A */
    horlogeDd48PE(c,165,265,185,{h:2,m:20,coque:'#5c3d1e',lueur:{m:T>=tQuatreR?1:0},nb:{4:T>=tQuatreR?1:0}});
    pastilleDd48PE(c,-20,80,'A',0);
    if(T>=tVingtR){ c.strokeStyle='#ff6b6b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-30,470); c.lineTo(360,60); c.stroke(); }
    ligneDd48PE(c,T,215,530,[['sur la A',tSurA,B]],60,560);
    if(T>=tQuatreR) ligneDd48PE(c,T,215,625,[['le 4',tQuatreR,OR],['→',tVingtR,B],[MIN(20),tVingtR,RG]],66,560);
  }
  /* Q2 : 9 h 15 ; où va la grande ? réponse A */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){ if(T>=tNeufQ2){ boite(c,215,70,260,100); ligneDd48PE(c,T,215,72,[[H(9),tNeufQ2,'#fff'],['15',t15Q2,'#fff']],70,230); }
      horlogeDd48PE(c,215,345,195,{h:9,m:15,vis:{m:0},coque:'#5c3d1e',z:zz(T,q2+.1)});
      if(T>=tGrandeQ2){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(385,110,110,110,24); c.fill(); ecrire(c,'?',440,168,84,OR); }
      clocheDd48PE(c,450,520,.55); return; }
    const v=douxE(U(T,tGrandeR2-.3,tTroisR2b));
    boite(c,420,70,170,90); ligneDd48PE(c,T,420,72,[[H(9,15),r2,'#fff']],50,150);
    horlogeDd48PE(c,170,235,165,{h:9,m:15,vis:{m:Math.max(.02,v)},coque:'#5c3d1e',lueur:{m:T>=tGrandeR2&&T<tNeufR2?1:0,h:T>=tNeufR2&&T<tCinqR2b?1:0},
      nb:{3:T>=tTroisR2&&T<tNeufR2?1:0,9:T>=tNeufR2&&T<tCinqR2b?1:0,5:T>=tCinqR2b?.7:0}});
    ligneDd48PE(c,T,215,480,[['3',tTroisR2,OR],['×',tFoisR2,B],['5',tCinqR2,OR],['=',t15R2,B],['15',t15R2,OR]],76,560);
    if(T>=tNeufR2) ligneDd48PE(c,T,215,570,[['le 9',tNeufR2,BL],['→',tPetiteR2,B],['la petite',tPetiteR2,BL]],58,560);
    if(T>=tCinqR2b) ligneDd48PE(c,T,215,650,[['le 5',tCinqR2b,B],['→',t25R2,B],[MIN(25),t25R2,RG]],58,560);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Bastien doit afficher'),qa('deux heures quarante.'),qa(`Quelle horloge est juste${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Pour neuf heures quinze,'),qb('où Bastien met-il'),qb(`la grande aiguille${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['horloge A',tqa('A'),tqa('A')+.3],['horloge B',tqa('B'),tqa('B')+.3],['horloge C',tqa('C'),tqa('C')+.3]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('8 × 5 = 40',[tHuitR,tFoisR,tCinqR,t40R,t40R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['sur le 3',tqb('A'),tqb('trois')],['sur le 9',tqb('B'),tqb('neuf',2)],['sur le 5',tqb('C'),tqb('cinq')]],
      tete:[[r2+.1,'Réponse '],[tA2r,'A !']],reponse:[phraseE('3 × 5 = 15',[tTroisR2,tFoisR2,tCinqR2,t15R2,t15R2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tApres2+.8,`Placer<br>les aiguilles`);
  return { clips,FIN,titre:"L'horloge du campaniste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,c1,c2,c3,q1,r1,q2,r2,ap,f],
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
