/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 51 : « La tournée de la ramoneuse » (micro ce2_duree_probleme), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-duree-probleme-paysage.json.
   Zoé, ramoneuse. Leçon : 2 cheminées de 40 min : 40 + 40 = 80 min = 60 + 20 = 1 h 20 ; 9 h + 1 h 20 = 10 h 20.
   Q1 : départ 8 h 30, route 25 min, ramonage 1 h : A 8 h 55, B 9 h 55, C 9 h 30 → B. Q2 : 3 cheminées de 30 min + pause 15 min : A 1 h 45, B 45 min, C 2 h 15 → A.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd51P.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd51PE(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd51PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle='#ff6b6b'; c.lineWidth=Math.max(6,taille*.1); c.lineCap='round'; c.beginPath(); c.moveTo(x-8,y+taille*.05); c.lineTo(x+w+8,y-taille*.05); c.stroke(); } }
    x+=w+esp*k; }); }
/* Une cheminée de briques (fumée si fume) */
function chemineeDd51PE(c,x,yBas,s=1,fume=false){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#c0582d'; c.fillRect(-45,-200,90,200); c.strokeStyle='#f1e3c6'; c.lineWidth=3;
  for(let r=0;r<8;r++){ c.beginPath(); c.moveTo(-45,-r*25); c.lineTo(45,-r*25); c.stroke(); for(let i=0;i<3;i++){ const xx=-45+((r%2)*15)+i*30; c.beginPath(); c.moveTo(xx,-r*25); c.lineTo(xx,-r*25-25); c.stroke(); } }
  c.fillStyle='#495057'; c.fillRect(-56,-222,112,26);
  if(fume){ c.fillStyle='rgba(134,142,150,.6)'; for(let i=0;i<(fume==='court'?2:3);i++){ c.beginPath(); c.arc(10+i*22,-250-i*36,20+i*8,0,7); c.fill(); } }
  c.restore(); }
/* Le hérisson à ramoner : une brosse ronde noire au bout d'une perche */
function herissonDd51PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.lineTo(0,160); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=4; for(let i=0;i<24;i++){ const a=i/24*2*Math.PI; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*38,Math.sin(a)*38); c.stroke(); } c.restore(); }
/* Une tasse fumante (la pause) */
function tasseDd51PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-40,-80,80,80,12); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.beginPath(); c.arc(44,-44,18,-1.4,1.4); c.stroke(); c.fillStyle='#8d5524'; c.fillRect(-34,-74,68,12);
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(const dx of [-14,8]){ c.beginPath(); c.moveTo(dx,-90); c.quadraticCurveTo(dx+12,-110,dx,-130); c.stroke(); } c.restore(); }
/* ZOÉ, la ramoneuse : combinaison noire, casque, suie sur les joues */
function zoeDd51PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-40,-240,36,206,8); c.roundRect(4,-240,36,206,8); c.fill();
  c.beginPath(); c.roundRect(-56,-430,112,210,26); c.fill(); c.fillStyle='#fab005'; c.fillRect(-56,-330,112,10);
  c.strokeStyle='#212529'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-80,-300); c.moveTo(44,-405); c.lineTo(86,-360); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-296,16,0,7); c.arc(90,-356,16,0,7); c.fill();
  herissonDd51PE(c,104,-470,1);
  c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(0,-480,46,54,0,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,40,0,7); c.fill();
  c.fillStyle='rgba(33,37,41,.35)'; c.beginPath(); c.arc(-24,-480,9,0,7); c.arc(22,-476,7,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,-510,44,Math.PI,2*Math.PI); c.fill(); c.fillRect(-52,-514,104,10);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Un panneau clair pour la droite du temps */
function panneauClairDd51PE(c,x,y,w,h){ c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); }

FILMS['duree-probleme']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':9.155,'01-etapes':10.805,'02-convertir':4.455,'03-fin':6.89,'04-question':20.855,'04b-reponse':15.385,
    '05-question':19.965,'05b-reponse':16.61,'06-appris':5.595,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etapes':1.2,'02-convertir':1.2,'03-fin':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c1,c2,c3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:40px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tZoe0=m0('Zoé'), tRam0=m0('ramoneuse'), tChem0=m0('cheminées'), tHer0=m0('hérisson');
  const m1=(w,k=1)=>mot('01-etapes',w,k), tDeux1=m1('deux'), t40_1=m1('quarante'), tPrem1=m1('Première'), t40_1b=m1('quarante',2), tPlus1=m1('plus'), t40_1c=m1('quarante',3), t80_1=m1('quatre-vingts');
  const m2=(w,k=1)=>mot('02-convertir',w,k), t60_2=m2('soixante'), tPlus2=m2('plus'), t20_2=m2('vingt'), tUne2=m2('une');
  const m3=(w,k=1)=>mot('03-fin',w,k), tDeuxieme3=m3('Deuxième'), tNeuf3=m3('neuf'), tPlus3=m3('Plus'), t20_3=m3('vingt'), tFinit3=m3('finit'), tDix3=m3('dix'), t20_3b=m3('vingt',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tHuitQ=mq1('huit'), t30Q=mq1('trente'), t25Q=mq1('vingt-cinq'), tRamQ=mq1('ramone'), tHeureQ=mq1('heure'), tQuelleQ=mq1('quelle');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tHuitR=mr1('Huit'), tPlusR=mr1('plus'), t25R=mr1('vingt-cinq'), t855R=mr1('cinquante-cinq'), tPlusR2=mr1('Plus',2), tHeureR=mr1('heure'),
    t955R=mr1('cinquante-cinq',2), tHuitR3=mr1('Huit',3), tOublieR=mr1('oublie'), tNeufR2=mr1('neuf',2), tOublieR2=mr1('oublie',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tTroisQ2=mq2('trois'), t30Q2=mq2('trente'), tPauseQ2=mq2('pause'), t15Q2=mq2('quinze'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tTroisR2=mr2('Trois'), tFoisR2=mr2('fois'), t30R2=mr2('trente'), t90R2=mr2('quatre-vingt-dix'), tPlusR2b=mr2('Plus'), t15R2=mr2('quinze'),
    t105R2=mr2('cent'), t60R2=mr2('Soixante'), tPlusR2c=mr2('plus',2), t45R2=mr2('quarante-cinq'), t145R2=mr2('quarante-cinq',2), t45R2b=mr2('Quarante-cinq',3), tSeuleR2=mr2('seule'), tPauseR2=mr2('pause');
  const mA=(w,k=1)=>mot('06-appris',w,k), tLitA=mA('lit'), tCalculeA=mA('calcule'), tOublieA=mA('oublie'), tAucuneA=mA('aucune');
  const finTitre=tZoe0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  const boite=(c,cx,y,w,h)=>{ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(cx-w/2,y-h/2,w,h,26); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneDd51PE(c,T,500,140,[['①',tLitA,J],['je lis toutes les étapes',tLitA,B]],64,960);
      ligneDd51PE(c,T,500,290,[['②',tCalculeA,J],["je les calcule l'une après l'autre",tCalculeA,B]],60,960);
      ligneDd51PE(c,T,500,440,[['③',tOublieA,J],["je n'en oublie aucune",tOublieA,OR]],64,960);
      ligneDd51PE(c,T,500,590,[[MIN(80),tAucuneA+.4,J],['=',tAucuneA+.4,B],[H(1,20),tAucuneA+.4,J]],76,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=c1){ /* 01, 02, 03 : deux étapes */
      const en2=T>=c2, en3=T>=c3;
      if(!en3){ chemineeDd51PE(c,120,430,1.2,true); chemineeDd51PE(c,330,430,1.2,true);
        if(T>=tDeux1) ligneDd51PE(c,T,770,120,[['2 cheminées',tDeux1,B]],66,560);
        if(T>=t40_1) ligneDd51PE(c,T,770,230,[[MIN(40),t40_1,OR],['chacune',t40_1+.4,B]],66,560);
        if(T>=tPrem1) ligneDd51PE(c,T,500,560,[['①',tPrem1,J],['40',t40_1b,OR],['+',tPlus1,B],['40',t40_1c,OR],['=',t80_1,B],[MIN(80),t80_1,OK]],90,1000);
        if(en2){ c.fillStyle=CRAIE.fond||'#1f3b2c'; ligneDd51PE(c,T,500,660,[['=',t60_2,B],['60',t60_2,J],['+',tPlus2,B],['20',t20_2,J],['=',tUne2,B],[H(1,20),tUne2,OK]],76,1000); }
        tab.maj(); return; }
      /* 03 : 9 h + 1 h 20 = 10 h 20 */
      ligneDd51PE(c,T,500,100,[['②',tDeuxieme3,J],['début',tNeuf3,B],[H(9),tNeuf3,BL]],80,1000);
      if(T>=tFinit3) ligneDd51PE(c,T,500,220,[['fin',tFinit3,B],[H(10,20),tDix3,OK]],80,1000);
      panneauClairDd51PE(c,60,320,920,340);
      const marques=[{x:200,txt:H(9)}]; if(T>=tDix3) marques.push({x:820,txt:H(10,20),lueur:1,z:zz(T,tDix3)});
      friseDO(c,140,900,520,{marques,bonds:T>=tPlus3?[{a:200,b:820,txt:`+ ${H(1,20)}`,u:U(T,tPlus3,t20_3+.3)}]:[],taille:56});
      tab.maj(); return; }
    /* l'accroche : le toit, la cheminée, Zoé et son hérisson */
    c.fillStyle='#a5d8ff'; c.fillRect(-120,10,1240,700);
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-120,720); c.lineTo(-120,470); c.lineTo(700,330); c.lineTo(1120,470); c.lineTo(1120,720); c.fill();
    c.strokeStyle='#a61e1e'; c.lineWidth=4; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(-120,500+i*30); c.lineTo(700,360+i*30); c.stroke(); }
    chemineeDd51PE(c,400,470,1.5,true);
    zoeDd51PE(c,860,720,.85);
    if(T>=tZoe0) etiquetteME(c,'Zoé',640,60,60,{z:zz(T,tZoe0),coul:BLEU});
    if(T>=tRam0) etiquetteME(c,'ramoneuse',910,60,54,{z:zz(T,tRam0),coul:ORANGE});
    if(T>=tChem0) etiquetteME(c,'les cheminées',104,230,48,{z:zz(T,tChem0),coul:'#212529'});
    if(T>=tHer0) etiquetteME(c,'le hérisson',940,190,50,{z:zz(T,tHer0),coul:'#212529'});
    tab.maj();
  }
  /* Q1 : 8 h 30 + 25 min + 1 h ; réponse B 9 h 55 */
  function question1(c,T){ const enR=T>=r1, X0=40, X1=385, xq=mn=>X0+(X1-X0)*mn/85;
    if(!enR){ if(T>=tHuitQ) ligneDd51PE(c,T,180,70,[['départ',tHuitQ,B],[H(8,30),t30Q,J]],56,400);
      if(T>=t25Q) ligneDd51PE(c,T,180,150,[['route',t25Q,B],[MIN(25),t25Q,OR]],56,400);
      if(T>=tHeureQ) ligneDd51PE(c,T,180,230,[['ramonage',tRamQ,B],[H(1),tHeureQ,BL]],56,400);
      chemineeDd51PE(c,440,320,.8,true); }
    else { ligneDd51PE(c,T,215,65,[[H(8,30),tHuitR,J],['+',tPlusR,B],[MIN(25),t25R,OR],['=',t855R,B],[H(8,55),t855R,OK]],58,560);
      if(T>=tPlusR2) ligneDd51PE(c,T,215,150,[[H(8,55),tPlusR2,J],['+',tPlusR2,B],[H(1),tHeureR,BL],['=',t955R,B],[H(9,55),t955R,OK]],58,560);
      if(T>=tHuitR3) ligneDd51PE(c,T,215,240,[[H(8,55),tHuitR3,RG,tOublieR],['→',tOublieR,B],['ramonage oublié',tOublieR,B]],54,560);
      if(T>=tNeufR2) ligneDd51PE(c,T,215,315,[[H(9,30),tNeufR2,RG,tOublieR2],['→',tOublieR2,B],['route oubliée',tOublieR2,B]],54,560); }
    panneauClairDd51PE(c,-70,370,575,300);
    const marques=[{x:X0,txt:H(8,30),z:zz(T,tHuitQ)},{x:xq(25),txt:''}];
    marques.push({x:X1,txt:enR&&T>=t955R?H(9,55):'',lueur:enR?1:0});
    const bonds=[]; if(T>=t25Q||enR) bonds.push({a:X0,b:xq(25),txt:MIN(25),u:enR?U(T,tPlusR,t25R+.3):U(T,t25Q,t25Q+.8)});
    if(T>=tHeureQ||enR) bonds.push({a:xq(25),b:X1,txt:H(1),u:enR?U(T,tPlusR2,tHeureR+.3):U(T,tHeureQ,tHeureQ+.8),coul:BLEU});
    friseDO(c,X0-40,X1+50,515,{marques,bonds,taille:46});
    if(enR&&T>=t855R) ecrire(c,H(8,55),xq(25)+15,615,46,'#e8590c');
    if(!enR&&T>=tQuelleQ) etiquetteME(c,'?',X1,595,54,{z:zz(T,tQuelleQ),coul:'#c2255c',lueur:1});
  }
  /* Q2 : 3 × 30 min + 15 min ; réponse A 1 h 45 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){ if(T>=t30Q2) ligneDd51PE(c,T,215,70,[[MIN(30),t30Q2,OR],['chacune',t30Q2+.3,B]],60,560);
      for(let i=0;i<3;i++) if(T>=tTroisQ2-.2) chemineeDd51PE(c,20+i*130,420,.95,'court');
      if(T>=tPauseQ2){ tasseDd51PE(c,440,420,1.1); ligneDd51PE(c,T,215,500,[['pause',tPauseQ2,B],[MIN(15),t15Q2,BL]],60,560); }
      if(T>=tCombienQ2) etiquetteME(c,'? en tout',215,620,56,{z:zz(T,tCombienQ2),coul:'#c2255c',lueur:1}); return; }
    ligneDd51PE(c,T,215,70,[['3',tTroisR2,J],['×',tFoisR2,B],['30',t30R2,OR],['=',t90R2,B],[MIN(90),t90R2,OK]],66,560);
    if(T>=tPlusR2b) ligneDd51PE(c,T,215,165,[['90',tPlusR2b,OK],['+',tPlusR2b,B],['15',t15R2,BL],['=',t105R2,B],[MIN(105),t105R2,OK]],62,560);
    if(T>=t60R2) ligneDd51PE(c,T,215,260,[[MIN(105),t60R2,OK],['=',t60R2,B],['60',t60R2,J],['+',tPlusR2c,B],['45',t45R2,J]],62,560);
    if(T>=t145R2){ boite(c,215,360,320,100); ligneDd51PE(c,T,215,362,[['=',t145R2,'#fff'],[H(1,45),t145R2,'#fff']],70,290); }
    if(T>=t45R2b) ligneDd51PE(c,T,215,480,[[MIN(45),t45R2b,RG,t45R2b+.6]],62,560);
    if(T>=tSeuleR2) ligneDd51PE(c,T,215,570,[['1 cheminée',tSeuleR2,B],['+',tPauseR2,B],['la pause',tPauseR2,BL]],54,560);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Zoé part à huit heures'),qa('trente. Elle roule'),qa('vingt-cinq minutes, puis'),qa('ramone pendant une'),qa('heure. À quelle heure'),qa(`a-t-elle fini${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb("L'après-midi, elle"),qb('ramone trois cheminées'),qb('de trente minutes, et'),qb('fait une pause de'),qb('quinze minutes. Combien'),qb(`de temps en tout${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[H(8,55),tqa('A'),tqa('cinquante-cinq')],[H(9,55),tqa('B'),tqa('cinquante-cinq',2)],[H(9,30),tqa('C'),tqa('trente',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(H(9,55),[t955R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(1,45),tqb('A'),tqb('quarante-cinq')],[MIN(45),tqb('B'),tqb('minutes',3)],[H(2,15),tqb('C'),tqb('quinze',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(H(1,45),[t145R2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t20_3b+.8,`Un problème<br>de durée`);
  return { clips,FIN,titre:'La tournée de la ramoneuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
