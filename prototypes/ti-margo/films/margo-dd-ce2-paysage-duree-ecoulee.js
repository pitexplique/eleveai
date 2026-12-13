/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 50 : « Le chantier de la plaquiste » (micro ce2_duree_calculer), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-duree-ecoulee-paysage.json.
   Inès, plaquiste. Leçon : 8 h 15 → 11 h par bonds : 45 min jusqu'à 9 h, puis 2 h ; 2 h 45 ; piège 11 − 8 = 3 (barré : les 15 min du début oubliées).
   Q1 : 13 h 40 → 15 h 10 : A 2 h 30, B 1 h 10, C 1 h 30 → C (20 min + 1 h 10). Q2 : 8 h 25 + 50 min : A 9 h 25, B 9 h 15, C 8 h 75 → B (35 min jusqu'à 9 h, il reste 15).
   Droite du temps sur un panneau clair ; questions et réponses à x < 512. Ceinture blanche. Suffixe Dd50P.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd50PE(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd50PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle='#ff6b6b'; c.lineWidth=Math.max(6,taille*.1); c.lineCap='round'; c.beginPath(); c.moveTo(x-8,y+taille*.05); c.lineTo(x+w+8,y-taille*.05); c.stroke(); } }
    x+=w+esp*k; }); }
/* Une cloison en cours : ossature en métal, plaques blanches posées jusqu'à la part u */
function cloisonDd50PE(c,x,y,w,h,u=1){ c.fillStyle='#adb5bd'; c.fillRect(x,y,w,14); c.fillRect(x,y+h-14,w,14);
  const n=Math.max(2,Math.round(w/110)); for(let i=0;i<=n;i++) c.fillRect(x+i*(w-14)/n,y,14,h);
  const np=Math.round(n*u); for(let i=0;i<np;i++){ c.fillStyle='#f8f9fa'; c.fillRect(x+i*(w-14)/n+3,y+4,(w-14)/n-2,h-8); c.fillStyle='#ced4da'; for(let k=1;k<4;k++){ c.beginPath(); c.arc(x+i*(w-14)/n+12,y+k*h/4,4,0,7); c.fill(); } } }
/* INÈS, la plaquiste : casque jaune, combinaison grise, genouillères, visseuse */
function inesDd50PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-40,-240,36,206,8); c.roundRect(4,-240,36,206,8); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-44,-140,44,44,10); c.roundRect(0,-140,44,44,10); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-56,-430,112,210,26); c.fill(); c.fillStyle='#fd7e14'; c.fillRect(-56,-300,112,14);
  c.strokeStyle='#868e96'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-80,-300); c.moveTo(44,-405); c.lineTo(88,-340); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-296,16,0,7); c.arc(92,-336,16,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(84,-386,70,34,8); c.fill(); c.fillRect(96,-356,22,46); c.fillStyle='#adb5bd'; c.fillRect(154,-374,30,8);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(0,-480,48,58,0,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,40,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-510,46,Math.PI,2*Math.PI); c.fill(); c.fillRect(-56,-514,112,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un panneau clair pour la droite du temps */
function panneauClairDd50PE(c,x,y,w,h){ c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); }

FILMS['duree-ecoulee']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':10.165,'01-droite':7.165,'02-bonds':11.915,'03-piege':7.375,'04-question':16.66,'04b-reponse':14.51,
    '05-question':18.455,'05b-reponse':15.09,'06-appris':8.135,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-droite':1.2,'02-bonds':1.2,'03-piege':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c1,c2,c3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:42px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tInes0=m0('Inès'), tPlaquiste0=m0('plaquiste'), tPlaques0=m0('plaques'), tTemps0=m0('temps');
  const m1=(w,k=1)=>mot('01-droite',w,k), tHuit1=m1('huit'), t15_1=m1('quinze'), tOnze1=m1('onze'), tCombien1=m1('Combien');
  const m2=(w,k=1)=>mot('02-bonds',w,k), tBonds2=m2('bonds'), tDe2=m2('De'), tNeuf2=m2('neuf'), t45_2=m2('quarante-cinq'), tDe2b=m2('De',2), tOnze2=m2('onze'), tDeux2=m2('deux'), tTout2=m2('tout'),
    tDeux2b=m2('deux',2), t45_2b=m2('quarante-cinq',2);
  const m3=(w,k=1)=>mot('03-piege',w,k), tAtt3=m3('Attention'), tOnze3=m3('onze'), tMoins3=m3('moins'), tHuit3=m3('huit'), tTrois3=m3('trois'), tJuste3=m3('juste'), tOublie3=m3('oublie'), t15_3=m3('quinze');
  const mq1=(w,k=1)=>mot('04-question',w,k), tClQ=mq1('cloison'), t13Q=mq1('treize'), t40Q=mq1('quarante'), t15hQ=mq1('quinze'), tDixQ=mq1('dix'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tDe1=mr1('De'), t14R=mr1('quatorze'), t20R=mr1('vingt'), tDe1b=mr1('De',2), tDixR=mr1('dix'), t1h10R=mr1('une'), tDixRb=mr1('dix',2),
    tToutR=mr1('tout'), t130R=mr1('trente'), tUneR=mr1('Une',3), tOublieR=mr1('oublie');
  const mq2=(w,k=1)=>mot('05-question',w,k), tHuitQ2=mq2('huit'), t25Q2=mq2('vingt-cinq'), t50Q2=mq2('cinquante'), tQuelleQ2=mq2('quelle');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tJusqueR2=mr2("Jusqu'à"), t35R2=mr2('trente-cinq'), tResteR2=mr2('reste'), t15R2=mr2('quinze'), tNeufR2=mr2('neuf',2), t15R2b=mr2('quinze',2),
    tHuitR2=mr2('Huit'), tExisteR2=mr2("n'existe"), t59R2=mr2('cinquante-neuf'), tSuivR2=mr2('suivante');
  const mA=(w,k=1)=>mot('06-appris',w,k), tBondsA=mA('bonds'), tRondeA=mA('ronde'), tSuiteA=mA('suite'), tAjouteA=mA('ajoute');
  const finTitre=tInes0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  const boite=(c,cx,y,w,h)=>{ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(cx-w/2,y-h/2,w,h,26); c.fill(); };
  /* leçon : 8 h 15 → x 100, 11 h → x 920 */
  const xl=mn=>100+820*mn/165;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneDd50PE(c,T,500,150,[['on avance par bonds',tBondsA,OR]],76,960);
      ligneDd50PE(c,T,500,300,[['①',tRondeA,J],["d'abord jusqu'à l'heure ronde",tRondeA-.6,B]],62,960);
      ligneDd50PE(c,T,500,430,[['②',tSuiteA,J],['puis la suite',tSuiteA,B]],66,960);
      ligneDd50PE(c,T,500,570,[['③',tAjouteA,J],['on ajoute les bonds',tAjouteA,BL]],66,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=c3){ /* 03 : le piège 11 − 8 = 3 */
      if(T>=tAtt3) etiquetteME(c,`Attention${NBSP}!`,500,90,62,{z:zz(T,tAtt3),coul:'#c92a2a'});
      ligneDd50PE(c,T,500,270,[['11',tOnze3,B],['−',tMoins3,B],['8',tHuit3,B],['=',tTrois3,B],['3',tTrois3,RG]],110,700);
      if(T>=tJuste3){ c.strokeStyle='#ff6b6b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(250,300); c.lineTo(750,240); c.stroke(); }
      if(T>=tOublie3) ligneDd50PE(c,T,500,450,[['on oublie les',tOublie3,B],[MIN(15),t15_3,OR],['du début',t15_3+.5,B]],64,960);
      tab.maj(); return; }
    if(T>=c1){ /* 01 et 02 : 8 h 15 → 11 h par bonds */
      const en2=T>=c2;
      if(T>=tHuit1) etiquetteME(c,'début',100,250,52,{z:zz(T,tHuit1),coul:VERT});
      if(T>=tOnze1) etiquetteME(c,'fin',920,250,52,{z:zz(T,tOnze1),coul:'#c92a2a'});
      panneauClairDd50PE(c,-60,320,1150,330);
      const marques=[{x:xl(0),txt:H(8,15),z:zz(T,tHuit1)}]; if(T>=tOnze1) marques.push({x:xl(165),txt:H(11),z:zz(T,tOnze1)});
      if(en2&&T>=tNeuf2) marques.push({x:xl(45),txt:H(9),z:zz(T,tNeuf2),lueur:T<t45_2+.5?1:0});
      const bonds=en2?[{a:xl(0),b:xl(45),txt:MIN(45),u:U(T,tDe2,t45_2+.2)},{a:xl(45),b:xl(165),txt:H(2),u:U(T,tDe2b,tDeux2+.3),coul:BLEU}]:[];
      friseDO(c,xl(0)-60,xl(165)+60,520,{marques,bonds,taille:56});
      if(!en2&&T>=tCombien1) etiquetteME(c,'?',510,420,64,{z:zz(T,tCombien1),coul:'#c2255c',lueur:1});
      if(en2&&T>=tBonds2&&T<tTout2) etiquetteME(c,'on avance par bonds',500,110,58,{z:zz(T,tBonds2),coul:ORANGE});
      if(en2&&T>=tTout2) ligneDd50PE(c,T,500,110,[[H(2),tDeux2b,BL],['+',tDeux2b,B],[MIN(45),t45_2b,OR],['=',t45_2b,B],[H(2,45),t45_2b,OK]],84,1000);
      tab.maj(); return; }
    /* l'accroche : la cloison, Inès */
    c.fillStyle='#e9ecef'; c.fillRect(-120,10,1240,700); c.fillStyle='#ced4da'; c.fillRect(-120,600,1240,120);
    cloisonDd50PE(c,-40,90,640,500,T>=tPlaques0?.4+.6*douxE(U(T,tPlaques0,tPlaques0+3)):.4);
    inesDd50PE(c,860,720,.88);
    if(T>=tInes0) etiquetteME(c,'Inès',860,70,60,{z:zz(T,tInes0),coul:BLEU});
    if(T>=tPlaquiste0) etiquetteME(c,'plaquiste',860,160,54,{z:zz(T,tPlaquiste0),coul:ORANGE});
    if(T>=tTemps0) etiquetteME(c,'combien de temps ?'.replace(' ?',NBSP+'?'),280,650,52,{z:zz(T,tTemps0),coul:VERT,lueur:1});
    tab.maj();
  }
  /* Q1 : 13 h 40 → 15 h 10 ; réponse C */
  function question1(c,T){ const enR=T>=r1, X0=45, X1=400, xq=mn=>X0+(X1-X0)*mn/90;
    if(!enR){ cloisonDd50PE(c,-40,40,420,280,.5); inesDd50PE(c,440,330,.5); }
    else { ligneDd50PE(c,T,215,80,[[MIN(20),T>=t20R?t20R:1e9,OR],['+',tDixR,B],[H(1,10),tDixRb,BL]],70,560);
      if(T>=t130R){ boite(c,215,185,330,100); ligneDd50PE(c,T,215,187,[['=',t130R,'#fff'],[H(1,30),t130R,'#fff']],70,300); }
      if(T>=tUneR) ligneDd50PE(c,T,215,290,[[H(1,10),tUneR,RG,tOublieR],['→',tOublieR,B],['1er bond oublié',tOublieR,B]],50,560); }
    panneauClairDd50PE(c,-70,360,575,300);
    const marques=[]; if(T>=t13Q||enR) marques.push({x:X0,txt:H(13,40),z:enR?1:zz(T,t13Q)}); if(T>=tDixQ||enR) marques.push({x:X1,txt:H(15,10),z:enR?1:zz(T,tDixQ)});
    if(enR&&T>=t14R) marques.push({x:xq(20),txt:''});
    const bonds=enR?[{a:X0,b:xq(20),txt:'',u:U(T,tDe1,t20R+.2)},{a:xq(20),b:X1,txt:H(1,10),u:U(T,tDe1b,tDixRb+.2),coul:BLEU}]:[];
    friseDO(c,X0-40,X1+50,520,{marques,bonds,taille:46});
    if(enR){ const v=U(T,tDe1,t20R+.2); if(v>.5){ c.save(); c.globalAlpha=Math.min(1,(v-.5)*2); c.font='800 44px "Segoe UI"'; c.textAlign='center'; c.textBaseline='bottom'; c.fillStyle='#e8590c'; c.fillText(MIN(20),(X0+xq(20))/2-45,520-10-Math.min(110,(xq(20)-X0)/2*.55)-8); c.restore(); } } /* 20 min décalé à gauche : il ne touche plus l'arc bleu */
    if(enR&&T>=t14R) ecrire(c,H(14),xq(20)+10,630,48,'#e8590c');
    if(!enR&&T>=tCombienQ) etiquetteME(c,'?',222,430,56,{z:zz(T,tCombienQ),coul:'#c2255c',lueur:1});
  }
  /* Q2 : 8 h 25 + 50 min ; réponse B : 9 h 15 */
  function question2(c,T){ const enR=T>=r2, X0=45, X1=400, xq=mn=>X0+(X1-X0)*mn/50;
    if(!enR){ if(T>=tHuitQ2) ligneDd50PE(c,T,215,80,[['début',tHuitQ2,B],[H(8,25),t25Q2,J]],60,560);
      if(T>=t50Q2) ligneDd50PE(c,T,215,170,[['durée',t50Q2,B],[MIN(50),t50Q2,OR]],60,560);
      cloisonDd50PE(c,-30,225,300,120,.6); inesDd50PE(c,380,350,.25); }
    else { if(T>=tResteR2) ligneDd50PE(c,T,215,70,[['50',tResteR2,OR],['−',tResteR2,B],['35',tResteR2,OR],['=',t15R2,B],['15',t15R2,OR]],66,560);
      if(T>=tNeufR2){ boite(c,215,160,290,90); ligneDd50PE(c,T,215,162,[[H(9,15),tNeufR2,'#fff']],66,260); }
      if(T>=tHuitR2) ligneDd50PE(c,T,215,250,[[H(8,75),tHuitR2,RG,tExisteR2]],60,560);
      if(T>=tSuivR2) ligneDd50PE(c,T,215,325,[[MIN(60),tSuivR2,J],['=',tSuivR2,B],[H(1),tSuivR2,J]],50,560); }
    panneauClairDd50PE(c,-70,370,575,300);
    const marques=[]; if(T>=t25Q2||enR) marques.push({x:X0,txt:H(8,25),z:enR?1:zz(T,t25Q2)});
    if(enR&&T>=tJusqueR2) marques.push({x:xq(35),txt:''});
    if(enR&&T>=tNeufR2) marques.push({x:X1,txt:H(9,15),z:zz(T,tNeufR2),lueur:1});
    const bonds=enR?[{a:X0,b:xq(35),txt:MIN(35),u:U(T,tJusqueR2,t35R2+.2)},{a:xq(35),b:X1,txt:MIN(15),u:U(T,tResteR2,t15R2+.3),coul:BLEU}]:[];
    friseDO(c,X0-40,X1+50,530,{marques,bonds,taille:46});
    if(enR&&T>=tJusqueR2) ecrire(c,H(9),xq(35),640,48,'#e8590c');
    if(!enR&&T>=tQuelleQ2) etiquetteME(c,'?',X1,610,56,{z:zz(T,tQuelleQ2),coul:'#c2255c',lueur:1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Inès pose une cloison'),qa('de treize heures quarante'),qa('à quinze heures dix.'),qa(`Combien de temps${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Inès commence à huit'),qb('heures vingt-cinq et'),qb('travaille cinquante'),qb('minutes. À quelle heure'),qb(`finit-elle${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[H(2,30),tqa('A'),tqa('trente')],[H(1,10),tqa('B'),tqa('dix',2)],[H(1,30),tqa('C'),tqa('trente',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE(H(1,30),[t130R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(9,25),tqb('A'),tqb('vingt-cinq',2)],[H(9,15),tqb('B'),tqb('quinze')],[H(8,75),tqb('C'),tqb('soixante-quinze')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE(H(9,15),[tNeufR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t45_2b+.8,`Une durée,<br>par bonds`);
  return { clips,FIN,titre:'Le chantier de la plaquiste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
