/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 47 : « Les traites de la chevrière » (micro ce2_duree_lire_heure), 13/12/2026.
   Voix (« go » du 13/12, retouche Q2 « 8 h 06 » 4064dd05e) : manim/voix/margo-dd-ce2-lire-heure-paysage.json.
   Maëlle, chevrière, trait ses chèvres toujours à la même heure. Leçon : petite aiguille = heures, grande = minutes ; 1 chiffre = 5 min (3 → 15, 6 → 30, 9 → 45) ;
   7 h 20 (dernier chiffre dépassé : 7 ; 4 × 5 = 20). Q1 : petite juste avant le 6, grande sur le 9 : A 6 h 45, B 5 h 45, C 9 h 30 → B.
   Q2 : petite un peu après le 8, grande 2 petits traits après le 4 : A 8 h 20, B 8 h 06, C 8 h 22 → C (20, 21, 22 ; 8 h 20 et 8 h 06 barrés).
   Horloges GRANDES, petite aiguille courte BLEUE, grande longue ORANGE ; questions et réponses à x < 512. Ceinture blanche. Suffixe Dd47P.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd47PE(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd47PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle='#ff6b6b'; c.lineWidth=Math.max(6,taille*.1); c.lineCap='round'; c.beginPath(); c.moveTo(x-8,y+taille*.05); c.lineTo(x+w+8,y-taille*.05); c.stroke(); } }
    x+=w+esp*k; }); }
/* Une tête de chèvre (blanche ou brune) qui passe au-dessus d'une barrière */
function chevreDd47PE(c,x,y,s=1,coul='#f8f9fa'){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#868e96'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-16,-52); c.quadraticCurveTo(-30,-92,-6,-104); c.moveTo(16,-52); c.quadraticCurveTo(30,-92,6,-104); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.ellipse(-46,-34,30,12,-.4,0,7); c.ellipse(46,-34,30,12,.4,0,7); c.fill();
  c.beginPath(); c.ellipse(0,-10,38,52,0,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,30,20,14,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-16,-18,6,8,0,0,7); c.ellipse(16,-18,6,8,0,0,7); c.fill();
  c.fillStyle=coul==='#f8f9fa'?'#dee2e6':'#a0784a'; c.beginPath(); c.moveTo(-8,40); c.lineTo(0,72); c.lineTo(8,40); c.closePath(); c.fill();
  c.restore(); }
/* Un seau en inox, plein de lait */
function seauDd47PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.arc(0,-90,52,Math.PI,2*Math.PI); c.stroke();
  const g=c.createLinearGradient(-50,0,50,0); g.addColorStop(0,'#adb5bd'); g.addColorStop(.5,'#f1f3f5'); g.addColorStop(1,'#868e96');
  c.fillStyle=g; c.beginPath(); c.moveTo(-56,-90); c.lineTo(56,-90); c.lineTo(42,0); c.lineTo(-42,0); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-90,56,12,0,0,7); c.fill(); c.restore(); }
/* La barrière de la chèvrerie, avec ses chèvres */
function barriereDd47PE(c,x0,x1,y,n=3,s=1){ c.fillStyle='#e9c46a'; c.fillRect(x0-20,y+40,x1-x0+40,90);
  for(let i=0;i<n;i++) chevreDd47PE(c,x0+(i+.5)*(x1-x0)/n,y-10,s,i%2?'#d4a373':'#f8f9fa');
  c.fillStyle='#a0522d'; c.fillRect(x0-20,y-6,x1-x0+40,22); c.fillRect(x0-20,y+36,x1-x0+40,22);
  for(let x=x0-10;x<=x1+10;x+=(x1-x0+20)/4) c.fillRect(x-9,y-30,18,110); }
/* MAËLLE, la chevrière : bottes vertes, pantalon, tablier bleu, cheveux longs, un seau à la main */
function maelleDd47PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-46,-110,40,110,8); c.roundRect(6,-110,40,110,8); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-40,-240,34,140,8); c.roundRect(6,-240,34,140,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-56,-430,112,210,26); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-46,-380,92,220,14); c.fill(); c.fillStyle='#1864ab'; c.fillRect(-30,-300,60,40);
  c.strokeStyle='#f8f9fa'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-78,-300); c.moveTo(44,-405); c.lineTo(78,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-78,-294,16,0,7); c.arc(78,-294,16,0,7); c.fill();
  seauDd47PE(c,96,-190,.8);
  c.fillStyle='#8d5524'; c.beginPath(); c.ellipse(0,-470,50,70,0,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,40,0,7); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(0,-506,42,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La loupe sur les petits traits entre le 4 et le 5 : 20, 21, 22… 25 ; la grande aiguille passe sur 22 ; allumes(j) → 0..1 */
function loupeDd47PE(c,x,y,w,h,allumes=()=>0,ecrits={},atteint=-1){ c.fillStyle='#fffdf5'; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,22); c.fill(); c.stroke();
  /* loupe large : « 4 » et « 5 » en haut, chaque minute écrite SOUS son trait, l'aiguille ne descend pas sous la ligne */
  const x0=x+40, pas=(w-80)/5, yb=y+h*.62;
  if(atteint>=0){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.roundRect(x0+atteint*pas-24,yb-62,48,h*.38+50,16); c.fill(); }
  c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x0-14,yb); c.lineTo(x0+5*pas+14,yb); c.stroke();
  for(let k=0;k<=5;k++){ const gros=k===0||k===5, l=Math.min(1,allumes(k)||0), xx=x0+k*pas;
    c.strokeStyle=l>0?'#f08c00':'#343a40'; c.lineWidth=(gros?9:5)*(1+.4*l); c.beginPath(); c.moveTo(xx,yb); c.lineTo(xx,yb-(gros?70:40)); c.stroke();
    if(gros) ecrire(c,k?'5':'4',xx,yb-100,46,'#212529');
    if(ecrits[k]) ecrire(c,ecrits[k],xx,yb+52,Math.min(56,pas*.55),'#d9480f'); }
  c.strokeStyle='#f76707'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x0+2*pas,yb-4); c.lineTo(x0+2*pas+26,y+40); c.stroke(); } /* pointe à ~35 px du bord haut de la loupe (correction HD) */

FILMS['lire-heure']=function(outils){
  const NBSP=' ', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':11.025,'01-aiguilles':8.985,'02-minutes':12.465,'03-heures':11.585,'04-question':16.15,'04b-reponse':16.995,
    '05-question':16.315,'05b-reponse':18.74,'06-appris':10.25,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aiguilles':1.2,'02-minutes':1.2,'03-heures':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c1,c2,c3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:42px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMaelle0=m0('Maëlle'), tChevriere0=m0('chevrière'), tDeux0=m0('deux'), tJour0=m0('jour'), tHeure0=m0('heure'), tHorloge0=m0('horloge');
  const m1=(w,k=1)=>mot('01-aiguilles',w,k), tDeux1=m1('deux'), tPetite1=m1('petite'), tHeures1=m1('heures'), tGrande1=m1('grande'), tMinutes1=m1('minutes');
  const m2=(w,k=1)=>mot('02-minutes',w,k), tChiffre2=m2('chiffre'), tCinq2=m2('cinq'), tTrois2=m2('trois'), t15_2=m2('quinze'), tSix2=m2('six'), t30_2=m2('trente'), tNeuf2=m2('neuf'), t45_2=m2('quarante-cinq');
  const m3=(w,k=1)=>mot('03-heures',w,k), tPetite3=m3('petite'), tDernier3=m3('dernier'), tSept3=m3('sept'), tGrande3=m3('grande'), tQuatre3=m3('quatre'), tQuatre3b=m3('quatre',2), tFois3=m3('fois'),
    tCinq3=m3('cinq'), tVingt3=m3('vingt'), tSept3b=m3('sept',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tTraiteQ=mq1('traite'), tQuelleQ=mq1('Quelle');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tPetiteR=mr1('petite'), tSixR=mr1('six'), tCinqR=mr1('cinq'), tGrandeR=mr1('grande'), tNeufR=mr1('neuf'), t45R=mr1('quarante-cinq'),
    tCinqR2=mr1('cinq',2), tEtR=mr1('Et'), tNeufR2=mr1('neuf',2), tEchangeR=mr1('échangeant');
  const mq2=(w,k=1)=>mot('05-question',w,k), tFinieQ2=mq2('finie'), tNoteQ2=mq2('note');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tQuatreR2=mr2('quatre'), tVingtR2=mr2('vingt'), tPuisR2=mr2('Puis'), tTraitsR2=mr2('traits'), t21R2=mr2('un'), t22R2=mr2('vingt-deux'),
    tHuitR2=mr2('Huit'), tHuitR2b=mr2('Huit',2), tOublieR2=mr2('oublie'), tHuitR2c=mr2('huit',3), tQuatreR2b=mr2('quatre',2), tQuatreR2c=mr2('quatre',3), tVingtR2d=mr2('vingt',4);
  const mA=(w,k=1)=>mot('06-appris',w,k), tPetiteA=mA('petite'), tDernierA=mA('dernier'), tGrandeA=mA('grande'), tCinqA=mA('cinq'), tPuisA=mA('puis');
  const finTitre=tMaelle0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  /* une boîte verte de réponse */
  const boite=(c,cx,y,w,h)=>{ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(cx-w/2,y-h/2,w,h,26); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneDd47PE(c,T,400,150,[['petite aiguille',tPetiteA,BL],['→ les heures',tPetiteA+.6,B]],64,760);
      ligneDd47PE(c,T,400,250,[['le dernier chiffre dépassé',tDernierA,B]],56,760);
      ligneDd47PE(c,T,400,390,[['grande aiguille',tGrandeA,OR],['→ les minutes',tGrandeA+.6,B]],64,760);
      ligneDd47PE(c,T,400,500,[['1 chiffre',tCinqA,J],['=',tCinqA,B],[MIN(5),tCinqA,J]],66,760);
      ligneDd47PE(c,T,400,610,[['puis les petits traits',tPuisA,B]],56,760);
      horlogeDd47PE(c,960,360,112,{h:5,m:45,z:zz(T,ap+.2)}); /* horloge écartée du texte (correction HD) */
      if(T>=ap+.2) ecrire(c,H(5,45),960,555,64,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=c3){ /* 03 : 7 h 20 */
      horlogeDd47PE(c,290,375,285,{h:7,m:20,lueur:{h:T>=tPetite3&&T<tGrande3?1:0,m:T>=tGrande3&&T<tSept3b?1:0},nb:{7:T>=tSept3&&T<tGrande3?1:0,4:T>=tQuatre3&&T<tSept3b?1:0}});
      if(T>=tDernier3) ligneDd47PE(c,T,820,130,[['dernier chiffre',tDernier3,B]],58,460);
      if(T>=tDernier3) ligneDd47PE(c,T,820,210,[['dépassé →',tDernier3+.5,B],['7',tSept3,BL]],62,460);
      ligneDd47PE(c,T,820,370,[['4',tQuatre3b,OR],['×',tFois3,B],['5',tCinq3,OR],['=',tVingt3,B],['20',tVingt3,OR]],84,460);
      if(T>=tSept3b){ boite(c,820,540,400,150); ligneDd47PE(c,T,820,542,[[H(7,20),tSept3b,'#fff']],100,380); }
      tab.maj(); return; }
    if(T>=c2){ /* 02 : 1 chiffre = 5 min ; 3 → 15, 6 → 30, 9 → 45 */
      const mm=T<tTrois2-.7?0:T<tSix2-.7?15*douxE(U(T,tTrois2-.7,tTrois2)):T<tNeuf2-.7?15+15*douxE(U(T,tSix2-.7,tSix2)):30+15*douxE(U(T,tNeuf2-.7,tNeuf2));
      horlogeDd47PE(c,290,375,285,{nh:0,nm:mm/5,vis:{h:0},secteur:mm>0?{de:0,a:mm,coul:'rgba(255,169,77,.35)'}:null,lueur:{m:1},
        nb:{3:T>=tTrois2&&T<tSix2?1:0,6:T>=tSix2&&T<tNeuf2?1:0,9:T>=tNeuf2?1:0}});
      if(T>=tChiffre2) ligneDd47PE(c,T,820,110,[['1 chiffre',tChiffre2,J],['=',tCinq2,B],[MIN(5),tCinq2,J]],70,460);
      ligneDd47PE(c,T,820,280,[['3',tTrois2,B],['→',t15_2,B],[MIN(15),t15_2,OR]],80,460);
      ligneDd47PE(c,T,820,420,[['6',tSix2,B],['→',t30_2,B],[MIN(30),t30_2,OR]],80,460);
      ligneDd47PE(c,T,820,560,[['9',tNeuf2,B],['→',t45_2,B],[MIN(45),t45_2,OR]],80,460);
      tab.maj(); return; }
    if(T>=c1){ /* 01 : les deux aiguilles */
      horlogeDd47PE(c,290,375,285,{h:10,m:10,lueur:{h:T>=tPetite1&&T<tGrande1?1:0,m:T>=tGrande1?1:0}});
      if(T>=tDeux1) ligneDd47PE(c,T,820,110,[['2 aiguilles',tDeux1,J]],70,460);
      if(T>=tPetite1){ ligneDd47PE(c,T,820,260,[['petite aiguille',tPetite1,BL]],64,460); ligneDd47PE(c,T,820,340,[['→ les heures',tHeures1,B]],60,460); }
      if(T>=tGrande1){ ligneDd47PE(c,T,820,490,[['grande aiguille',tGrande1,OR]],64,460); ligneDd47PE(c,T,820,570,[['→ les minutes',tMinutes1,B]],60,460); }
      tab.maj(); return; }
    /* l'accroche : la chèvrerie, l'horloge au mur, Maëlle */
    c.fillStyle='#f3d9a4'; c.fillRect(-120,20,1240,560); c.fillStyle='#e0b96a'; for(let x=-120;x<1120;x+=90) c.fillRect(x,20,6,560);
    c.fillStyle='#f2c94c'; c.fillRect(-120,580,1240,140);
    horlogeDd47PE(c,250,170,115,{h:5,m:40,coque:'#5c3d1e',lueur:{m:T>=tHorloge0?1:0,h:T>=tHorloge0?1:0}});
    barriereDd47PE(c,-40,560,470,3,1.05);
    seauDd47PE(c,640,700,1.1);
    maelleDd47PE(c,880,720,.9);
    if(T>=tMaelle0) etiquetteME(c,'Maëlle',880,80,60,{z:zz(T,tMaelle0),coul:BLEU});
    if(T>=tChevriere0) etiquetteME(c,'chevrière',880,170,54,{z:zz(T,tChevriere0),coul:ORANGE});
    if(T>=tDeux0) etiquetteME(c,'2 fois par jour',580,320,54,{z:zz(T,tDeux0),coul:VERT,lueur:T>=tHeure0?1:0});
    tab.maj();
  }
  /* Q1 : 5 h 45 ; réponse B */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){ horlogeDd47PE(c,215,285,215,{h:5,m:45,z:zz(T,q1+.1),coque:'#5c3d1e'});
      barriereDd47PE(c,-50,300,600,2,.8); seauDd47PE(c,420,700,1); return; }
    horlogeDd47PE(c,110,215,160,{h:5,m:45,coque:'#5c3d1e',lueur:{h:T>=tPetiteR&&T<tGrandeR?1:0,m:T>=tGrandeR&&T<tCinqR2?1:0},nb:{6:T>=tSixR&&T<tGrandeR?1:0,9:T>=tNeufR&&T<tCinqR2?1:0}});
    if(T>=tCinqR) ligneDd47PE(c,T,385,115,[['→',tCinqR,B],[H(5),tCinqR,BL]],62,200);
    if(T>=t45R) ligneDd47PE(c,T,385,230,[[MIN(45),t45R,OR]],58,180);
    if(T>=tNeufR2) ligneDd47PE(c,T,385,345,[[H(9,30),tNeufR2,RG,tEchangeR]],54,180);
    if(T>=tSixR) ligneDd47PE(c,T,215,460,[['pas encore le 6',tSixR,BL]],58,560);
    ligneDd47PE(c,T,215,550,[['9',tNeufR,OR],['×',tNeufR,B],['5',tNeufR,OR],['=',t45R,B],['45',t45R,OR]],70,560);
    if(T>=tCinqR2){ boite(c,100,645,280,100); ligneDd47PE(c,T,100,647,[[H(5,45),tCinqR2,'#fff']],70,250);
      ligneDd47PE(c,T,385,647,[[H(6,45),tCinqR2+.4,RG,tCinqR2+.9]],56,220); }
  }
  /* Q2 : 8 h 22 ; réponse C ; puis les deux pièges */
  function question2(c,T){ const enR=T>=r2, piege=enR&&T>=tHuitR2b;
    const lit=j=>enR&&((j===1&&T>=t21R2)||(j===2&&T>=t22R2))?1:0;
    const g=enR&&!piege?Math.max(0,Math.min(1,(T-tPuisR2)/.6)):0, gi=(u,v)=>u+(v-u)*g*g*(3-2*g); /* la loupe grandit par-dessus l'horloge quand on compte 20, 21, 22 */
    if(!piege&&g<1){ c.save(); c.globalAlpha=1-g; horlogeDd47PE(c,60,235,140,{h:8,m:22,coque:'#5c3d1e',z:enR?1:zz(T,q2+.1),
        traitsLueur:j=>(j===20&&enR&&T>=tQuatreR2&&T<tHuitR2)||(j===21&&lit(1))||(j===22&&lit(2))?1:(j>20&&j<25&&!enR?.35:0),nb:{4:enR&&T>=tQuatreR2&&T<tPuisR2?1:0}}); c.restore(); } /* l'horloge s'efface quand la loupe la couvre : son bord ne dépasse plus (correction HD) */
    if(!piege){ loupeDd47PE(c,gi(210,-60),gi(110,70),gi(296,570),gi(250,350),lit,enR?{0:T>=tPuisR2?'20':'',1:T>=t21R2?'21':'',2:T>=t22R2?'22':''}:{},enR&&T>=t22R2?2:-1); }
    if(!enR){ barriereDd47PE(c,-50,300,600,2,.8); seauDd47PE(c,420,700,1); return; }
    if(!piege){
      if(T>=tQuatreR2) ligneDd47PE(c,T,215,505,[['sur le 4',tQuatreR2,B],['→',tVingtR2,B],[MIN(20),tVingtR2,OR]],60,560);
      if(T>=tPuisR2) ligneDd47PE(c,T,215,590,[['20',tPuisR2,OR],['→',t21R2,B],['21',t21R2,OR],['→',t22R2,B],['22',t22R2,OR]],64,560);
      if(T>=tHuitR2){ boite(c,215,665,320,90); ligneDd47PE(c,T,215,667,[[H(8,22),tHuitR2,'#fff']],66,290); }
      return; }
    /* les pièges : 8 h 22 en haut, 8 h 20 et 8 h 06 barrés */
    boite(c,215,95,340,110); ligneDd47PE(c,T,215,97,[[H(8,22),r2,'#fff'],['✓',r2,'#fff']],74,310);
    ligneDd47PE(c,T,215,250,[[H(8,20),tHuitR2b,RG,tOublieR2]],72,560);
    if(T>=tOublieR2) ligneDd47PE(c,T,215,335,[['petits traits oubliés',tOublieR2,B]],52,560);
    if(T>=tHuitR2c){ ligneDd47PE(c,T,215,470,[[`8${NBSP}h${NBSP}06`,tHuitR2c,RG,tQuatreR2b]],72,560); }
    if(T>=tQuatreR2b) ligneDd47PE(c,T,215,560,[['le 4',tQuatreR2b,B],['→',tVingtR2d,B],[MIN(20),tVingtR2d,OR]],60,560);
    if(T>=tQuatreR2c) ligneDd47PE(c,T,215,640,[['pas',tQuatreR2c,B],[MIN(4),tQuatreR2c,RG,tVingtR2d]],56,560);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Maëlle va commencer'),qa('la traite.'),qa(`Quelle heure est-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('La traite est finie.'),qb("Maëlle note l'heure."),qb(`Quelle heure est-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[H(6,45),tqa('A'),tqa('quarante-cinq')],[H(5,45),tqa('B'),tqa('quarante-cinq',2)],[H(9,30),tqa('C'),tqa('trente')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(H(5,45),[tCinqR2])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(8,20),tqb('A'),tqb('vingt')],[`8${NBSP}h${NBSP}06`,tqb('B'),tqb('six')],[H(8,22),tqb('C'),tqb('vingt-deux')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(H(8,22),[tHuitR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tVingt3+.8,`Lire l'heure<br>sur l'horloge`);
  return { clips,FIN,titre:'Les traites de la chevrière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
