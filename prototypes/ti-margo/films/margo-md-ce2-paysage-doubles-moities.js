/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 26 : « Les planches du scieur » (micro ce2_calcul_doubles_moities), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-doubles-moities-paysage.json.
   Louis, scieur : une planche de 140 cm coupée en deux parts égales. Moitié de 140 : 140 = 100 + 40, moitié de 100 = 50, moitié de 40 = 20 → 70.
   Double de 37 : double de 30 = 60, double de 7 = 14 → 74. Le double et la moitié se défont : moitié de 74 = 37.
   Q1 : double de 48 planches ; A 86, B 24, C 96 → C (double de 40 = 80, double de 8 = 16, 80 + 16 = 96 ; 24 = la moitié).
   Q2 : planche de 360 cm en deux parts égales ; A 180, B 720, C 150 → A (moitié de 300 = 150, moitié de 60 = 30 ; 720 = le double).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md26P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneMd26PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un trait rouge qui barre un nombre : de x0 à x1 à la hauteur y, u (0 → 1) */
function barreMd26PE(c,x0,x1,y,u=1){ if(u<=0) return; c.strokeStyle='#ff6b6b'; c.lineWidth=9; c.lineCap='round';
  c.beginPath(); c.moveTo(x0-10,y); c.lineTo(x0-10+(x1-x0+20)*Math.min(1,u),y); c.stroke(); }
/* Une planche vue de côté : de x0 à x1, (y) le haut, h l'épaisseur ; coupe = abscisse du trait de coupe (ou null) */
function plancheMd26PE(c,x0,x1,y,h,{coupe=null,ecart=0,lueur=0}={}){
  const morceaux=coupe===null?[[x0,x1]]:[[x0-ecart/2,coupe-ecart/2],[coupe+ecart/2,x1+ecart/2]];
  morceaux.forEach(([a,b])=>{
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(a-12,y-12,b-a+24,h+24,14); c.fill(); }
    c.fillStyle='#e0b47a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.rect(a,y,b-a,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=3;
    for(let k=1;k<4;k++){ const yy=y+h*k/4; c.beginPath(); c.moveTo(a+8,yy); for(let x=a+8;x<b-8;x+=40) c.lineTo(x+20,yy+(k%2?3:-3)); c.lineTo(b-8,yy); c.stroke(); } });
  if(coupe!==null&&ecart===0){ c.strokeStyle='#e03131'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.moveTo(coupe,y-30); c.lineTo(coupe,y+h+30); c.stroke(); c.setLineDash([]); } }
/* Une pile de planches : (x, yBas) le bas, w la largeur, n planches */
function pileMd26PE(c,x,yBas,w,n,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=26;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-14,-n*h-14,w+28,n*h+28,16); c.fill(); }
  for(let i=0;i<n;i++){ const y=-(i+1)*h, d=(i%2?8:-6); c.fillStyle=i%2?'#d9a066':'#e0b47a'; c.strokeStyle='#8a5a2b'; c.lineWidth=3;
    c.beginPath(); c.rect(-w/2+d,y,w,h); c.fill(); c.stroke();
    c.fillStyle='#c48a4a'; c.beginPath(); c.ellipse(-w/2+d+12,y+h/2,6,h*.32,0,0,7); c.fill(); }
  c.restore(); }
/* Une scie égoïne : (x, y) la poignée, a l'angle */
function scieMd26PE(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(20,-18); c.lineTo(190,-6); c.lineTo(190,8); c.lineTo(20,22); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=2; for(let x=26;x<188;x+=9){ c.beginPath(); c.moveTo(x,20-(x-20)*.08); c.lineTo(x+4,26-(x-20)*.08); c.stroke(); }
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-26,-24,50,50,12); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(-12,-10,22,22,6); c.fill();
  c.restore(); }
/* LOUIS, le scieur : chemise à carreaux, salopette, casque antibruit rouge, lunettes, une scie à la main */
function louisMd26PE(c,x,yBas,s=1,{scie=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; for(let k=-40;k<=40;k+=20){ c.beginPath(); c.moveTo(k,-428); c.lineTo(k,-202); c.stroke(); }
  for(let k=-410;k<=-210;k+=24){ c.beginPath(); c.moveTo(-52,k); c.lineTo(52,k); c.stroke(); }
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-44,-330,88,130,10); c.fill(); c.fillRect(-36,-400,14,72); c.fillRect(22,-400,14,72);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-29,-332,6,0,7); c.arc(29,-332,6,0,7); c.fill();
  const a=Math.sin(scie*Math.PI*2)*.12;
  c.strokeStyle='#c92a2a'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-90,-300); c.moveTo(40,-400); c.lineTo(62,-280); c.stroke();
  scieMd26PE(c,-96,-292,Math.PI+.35+a,.9);
  c.fillStyle=PEAU; c.beginPath(); c.arc(-92,-298,17,0,7); c.arc(62,-272,17,0,7); c.fill();
  c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-504,44,Math.PI*1.02,Math.PI*1.98); c.fill();
  /* le casque antibruit : arceau et deux coquilles rouges */
  c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.arc(0,-500,50,Math.PI*1.05,Math.PI*1.95); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-58,-516,22,44,9); c.roundRect(36,-516,22,44,9); c.fill();
  /* les lunettes de protection */
  c.fillStyle='rgba(165,216,255,.55)'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-504,64,24,8); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-472,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La scierie : mur de planches, sciure au sol, deux tréteaux */
function scierieMd26PE(c){ c.fillStyle='#f3d9b1'; c.fillRect(-120,-60,1300,820);
  c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let y=-60;y<590;y+=70){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
  c.fillStyle='#d9c6a5'; c.fillRect(-120,590,1300,180);
  c.fillStyle='#f1e3c8'; for(let i=0;i<40;i++){ c.beginPath(); c.ellipse(-80+i*31,620+(i*37%60),12,5,0,0,7); c.fill(); }
  c.fillStyle='#8a5a2b'; [120,620].forEach(x=>{ c.fillRect(x-60,470,120,20); c.save(); c.translate(x,490); c.fillRect(-50,0,16,120); c.fillRect(34,0,16,120); c.restore(); }); }

FILMS['doubles-moities']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.67,'01-moitie':12.185,'02-double':9.635,'03-defaire':5.93,'04-question':16.545,'04b-reponse':11.445,
    '05-question':18.425,'05b-reponse':13.055,'06-appris':7.63,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moitie':1.0,'02-double':1.0,'03-defaire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mo,db,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLouis0=m0('Louis'), tScieur0=m0('scieur'), tPlanche0=m0('planche'), t140_0=m0('cent'), tCoupe0=m0('coupe'), tDeux0=m0('deux'), tEgales0=m0('égales');
  const m1=(w,k=1)=>mot('01-moitie',w,k), tMo1=m1('moitié'), t140_1=m1('cent'), tMorceaux1=m1('morceaux'), tMo1b=m1('moitié',2), t100_1=m1('cent',2), t50_1=m1('cinquante'),
    tMo1c=m1('moitié',3), t40_1=m1('quarante',2), t20_1=m1('vingt'), t70_1=m1('Soixante-dix');
  const m2=(w,k=1)=>mot('02-double',w,k), tDb2=m2('double'), t37_2=m2('trente-sept'), tDb2b=m2('double',2), t30_2=m2('trente'), t60_2=m2('soixante'),
    tDb2c=m2('double',3), t7_2=m2('sept'), t14_2=m2('quatorze'), t74_2=m2('Soixante-quatorze');
  const m3=(w,k=1)=>mot('03-defaire',w,k), tDb3=m3('double'), tMo3=m3('moitié'), tDefont3=m3('défont'), tMo3b=m3('moitié',2), t74_3=m3('soixante-quatorze'), t37_3=m3('trente-sept');
  const mq1=(w,k=1)=>mot('04-question',w,k), tLouisQ=mq1('Louis'), tDoubleQ=mq1('double'), t48Q=mq1('quarante-huit'), tPlanchesQ=mq1('planches'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tDbR=mr1('Double'), t40R=mr1('quarante'), t80R=mr1('quatre-vingts'), tDbR2=mr1('double',2), t8R=mr1('huit'), t16R=mr1('seize'),
    t96R=mr1('Quatre-vingt-seize'), t24R=mr1('Vingt-quatre'), tMoR=mr1('moitié');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPlancheQ2=mq2('planche'), t360Q=mq2('trois'), tCmQ=mq2('centimètres'), tCoupeeQ=mq2('coupée'), tDeuxQ=mq2('deux'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tMoR2=mr2('moitié'), t300R=mr2('trois'), t150R=mr2('cinquante'), tMoR2b=mr2('moitié',2), t60R=mr2('soixante'), t30R=mr2('trente'),
    t180R=mr2('cent',2), t720R=mr2('Sept'), tDbR3=mr2('double');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPourA=mA('Pour'), tCoupeA=mA('coupe'), tMorceauxA=mA('morceaux'), tEtA=mA('Et');
  const finTitre=tLouis0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, BL='#74c0fc', RG='#ff8787';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCoupeA) ecrire(c,'je coupe en morceaux faciles',0,200,62*zoom(T,tCoupeA,.4),BL,'left');
      ligneMd26PE(c,T,330,330,[['double de 37 =',tMorceauxA,B],['60',tMorceauxA,J],['+',tMorceauxA,B],['14',tMorceauxA,J]],72,640);
      if(T>=tEtA) ecrire(c,'double et moitié se défont',0,460,62*zoom(T,tEtA,.4),'#8ce99a','left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=de){ /* 03 : 37 → double → 74 ; 74 → moitié → 37 */
      ligneMd26PE(c,T,528,170,[['37',tDb3,B],['→',tDb3,B],['double',tDb3,J],['→',tDb3,B],['74',tDb3,OK]],100);
      ligneMd26PE(c,T,528,380,[['74',t74_3,B],['→',tMo3b,B],['moitié',tMo3b,BL],['→',tMo3b,B],['37',t37_3,OK]],100);
      if(T>=tDefont3) etiquetteME(c,'se défont',528,560,64,{z:zoom(T,tDefont3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    if(T>=db){ /* 02 : double de 37 = 60 + 14 = 74 */
      ligneMd26PE(c,T,528,120,[['double de',tDb2,J],['37',t37_2,B],['=',t37_2+.3,B],[T>=t74_2?'74':'?',T>=t74_2?t74_2:t37_2+.3,T>=t74_2?OK:J]],100);
      ligneMd26PE(c,T,528,300,[['double de',tDb2b,J],['30',t30_2,B],['=',t60_2,B],['60',t60_2,OK]],88);
      ligneMd26PE(c,T,528,450,[['double de',tDb2c,J],['7',t7_2,B],['=',t14_2,B],['14',t14_2,OK]],88);
      if(T>=t74_2) ligneMd26PE(c,T,528,600,[['60',t74_2,B],['+',t74_2,B],['14',t74_2,B],['=',t74_2,B],['74',t74_2,OK]],80);
      tab.maj(); return; }
    if(T>=mo){ /* 01 : moitié de 140 : 140 = 100 + 40 */
      ligneMd26PE(c,T,390,110,[['moitié de',tMo1,BL],['140',t140_1,B],['=',t140_1+.3,B],[T>=t70_1?'70':'?',T>=t70_1?t70_1:t140_1+.3,T>=t70_1?OK:J]],100,660);
      if(T>=tMorceaux1) ligneMd26PE(c,T,390,260,[['140',tMorceaux1,B],['=',tMorceaux1,B],['100',tMorceaux1,J],['+',tMorceaux1,B],['40',tMorceaux1,'#ffa94d']],88);
      ligneMd26PE(c,T,390,410,[['moitié de',tMo1b,BL],['100',t100_1,J],['=',t50_1,B],['50',t50_1,OK]],84);
      ligneMd26PE(c,T,390,550,[['moitié de',tMo1c,BL],['40',t40_1,'#ffa94d'],['=',t20_1,B],['20',t20_1,OK]],84);
      if(T>=t70_1) etiquetteME(c,'70 cm',925,110,62,{z:zoom(T,t70_1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    /* l'accroche : la scierie, Louis et sa longue planche */
    scierieMd26PE(c);
    const coupee=T>=tCoupe0;
    plancheMd26PE(c,30,700,400,70,{coupe:coupee?365:null,lueur:T>=tEgales0?.8:0});
    if(T>=t140_0) etiquetteME(c,'140 cm',365,300,64,{z:zoom(T,t140_0,.45),coul:ROSE});
    if(T>=tDeux0){ etiquetteME(c,'1 part',197,560,54,{z:zoom(T,tDeux0,.45),coul:BLEU}); etiquetteME(c,'1 part',533,560,54,{z:zoom(T,tDeux0+.15,.45),coul:BLEU}); }
    louisMd26PE(c,900,700,.95,{scie:T>=tCoupe0?T*1.6:0});
    if(T>=tLouis0&&T<tPlanche0) etiquetteME(c,'Louis',620,110,62,{z:zoom(T,tLouis0,.45),coul:BLEU});
    if(T>=tScieur0&&T<tPlanche0) etiquetteME(c,'scieur',620,200,58,{z:zoom(T,tScieur0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : deux piles de 48 planches ; réponse : 80 + 16 = 96 */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      ligneMd26PE(c,T,256,80,[['double de',tDoubleQ,J],['48',t48Q,B]],72,470);
      pileMd26PE(c,140,470,170,9,{z:T>=t48Q?zoom(T,t48Q,.4):0});
      pileMd26PE(c,375,470,170,9,{z:T>=tDoubleQ?zoom(T,t48Q+.3,.4):0});
      if(T>=t48Q){ ecrire(c,'48',140,530,64,B); if(T>=t48Q+.3) ecrire(c,'48',375,530,64,B); }
      if(T>=tCombienQ) etiquetteME(c,`? planches`,256,615,56,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    /* chaque calcul sur deux lignes, en grand (« double de 40 » puis « = 80 ») */
    ligneMd26PE(c,T,256,62,[['double de',tDbR,J],['40',t40R,B]],82,480);
    ligneMd26PE(c,T,300,140,[['=',t80R,B],['80',t80R,OK]],88);
    ligneMd26PE(c,T,256,232,[['double de',tDbR2,J],['8',t8R,B]],82,480);
    ligneMd26PE(c,T,300,314,[['=',t16R,B],['16',t16R,OK]],88);
    ligneMd26PE(c,T,256,418,[['80',t96R,B],['+',t96R,B],['16',t96R,B],['=',t96R,B],['96',t96R,OK]],84,480);
    if(T>=t96R) etiquetteME(c,'96 planches',256,522,54,{z:zoom(T,t96R,.45),coul:VERT,lueur:1});
    if(T>=t24R){ const X=ligneMd26PE(c,T,120,640,[['24',t24R,RG]],76,470); barreMd26PE(c,X[0][0],X[0][1],640,(T-t24R)/.4); }
    if(T>=tMoR) etiquetteME(c,'la moitié',345,640,52,{z:zoom(T,tMoR,.45),coul:ROSE});
  }
  /* Q2 : une planche de 360 cm en deux parts égales ; réponse : 150 + 30 = 180 */
  const F2=fin('05b-reponse')+.8;
  function question2(c,T){ const enR=T>=r2; c.save(); c.translate(272*entreE(T,F2,F2+.45),0); question2b(c,T,enR); c.restore(); }
  function question2b(c,T,enR){
    if(!enR){
      if(T>=tPlancheQ2) plancheMd26PE(c,30,480,300,70,{coupe:T>=tCoupeeQ?255:null});
      if(T>=t360Q) etiquetteME(c,'360 cm',255,190,64,{z:zoom(T,t360Q,.45),coul:ROSE});
      if(T>=tDeuxQ){ etiquetteME(c,'1 part',142,470,52,{z:zoom(T,tDeuxQ,.45),coul:BLEU}); etiquetteME(c,'1 part',368,470,52,{z:zoom(T,tDeuxQ+.15,.45),coul:BLEU}); }
      if(T>=tCombienQ2){ ecrire(c,'? cm',142,580,64*zoom(T,tCombienQ2,.4),J); ecrire(c,'? cm',368,580,64*zoom(T,tCombienQ2+.1,.4),J); }
      return; }
    ligneMd26PE(c,T,256,58,[['moitié de',tMoR2,BL],['300',t300R,B]],84,490);
    ligneMd26PE(c,T,300,140,[['=',t150R,B],['150',t150R,OK]],88);
    ligneMd26PE(c,T,256,232,[['moitié de',tMoR2b,BL],['60',t60R,B]],84,490);
    ligneMd26PE(c,T,300,314,[['=',t30R,B],['30',t30R,OK]],88);
    if(T>=t180R){ plancheMd26PE(c,30,480,392,72,{coupe:255,ecart:28,lueur:.7});
      ecrire(c,'180 cm',128,522,60*Math.min(1.05,zoom(T,t180R,.4)),OK); ecrire(c,'180 cm',382,522,60*Math.min(1.05,zoom(T,t180R+.1,.4)),OK); }
    if(T>=t720R){ const X=ligneMd26PE(c,T,120,640,[['720',t720R,RG]],80,470); barreMd26PE(c,X[0][0],X[0][1],640,(T-t720R)/.4); }
    if(T>=tDbR3) etiquetteME(c,'le double',372,640,52,{z:zoom(T,tDbR3,.45),coul:ROSE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('Louis commande',[tLouisQ,mq1('commande')]),phraseE('le double',[mq1('le'),tDoubleQ]),phraseE('de 48 planches.',[mq1('de'),t48Q,tPlanchesQ])];
  qa.jusque('Combien'); phrase1.push(phraseE(`Combien de planches${NBSP}?`,[tCombienQ,mq1('de',2),mq1('planches',2)]));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('Une planche',[mq2('Une'),tPlancheQ2]),phraseE(`de 360${NBSP}cm,`,[mq2('de'),t360Q]),phraseE('coupée en deux',[tCoupeeQ,mq2('en'),tDeuxQ]),phraseE('parts égales.',[mq2('parts'),mq2('égales')])];
  qb.jusque('Combien'); phrase2.push(phraseE(`Combien mesure chaque part${NBSP}?`,[tCombienQ2,mq2('mesure'),mq2('chaque'),mq2('part')]));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['86',tqa('A'),tqa('quatre-vingt-six')],['24',tqa('B'),tqa('vingt-quatre')],['96',tqa('C'),tqa('quatre-vingt-seize')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE(`96${NBSP}planches`,[t96R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['180',tqb('A'),tqb('cent',2)],['720',tqb('B'),tqb('sept')],['150',tqb('C'),tqb('cent',4)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`180${NBSP}cm`,[t180R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t74_2+.8,'Doubles<br>et moitiés');
  return { clips,FIN,titre:'Les planches du scieur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mo,db,de,q1,r1,q2,r2,ap,f],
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
