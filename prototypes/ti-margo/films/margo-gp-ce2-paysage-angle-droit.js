/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 62 : « Les marches de l'escaliéteur » (micro ce2_angle_droit), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-angle-droit-paysage.json.
   Victor, escaliéteur (tablier de toile, crayon à l'oreille) : le dessus et le devant des marches forment un angle droit.
   Le coin de l'équerre = le modèle ; il colle sans jour → droit ; un jour (agrandi) → pas droit ; droit même penché (l'équerre tourne avec lui).
   Q1 : trois coins A (plus ouvert), B (plus pointu), C (droit) → C. Q2 : quel instrument ? A règle graduée, B équerre, C compas → B.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp62P.
   ============================================================ */

function ecrireGp62P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
const radGp62=d=>d*Math.PI/180;
/* L'atelier : murs de planches, sol clair semé de copeaux */
function atelierGp62PE(c){ c.fillStyle='#e9d8a6'; c.fillRect(-120,0,1300,720); c.strokeStyle='#d4b483'; c.lineWidth=3; for(let x=-110;x<1180;x+=90){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,520); c.stroke(); }
  c.fillStyle='#c9a36b'; c.fillRect(-120,520,1300,200); c.strokeStyle='#f3d9a4'; c.lineWidth=4;
  for(let i=0;i<40;i++){ const x=-100+(i*131)%1260, y=540+(i*37)%170; c.beginPath(); c.arc(x,y,9+(i%3)*3,0,Math.PI*1.4); c.stroke(); } }
/* L'escalier de bois vu de côté : x0 = le pied de la 1re contremarche, yb = le sol ; n marches de h × p ; renvoie le coin intérieur k (dessus k / devant k+1) */
function escalierGp62PE(c,x0,yb,{n=4,h=90,p=130,lDessus=0,lDevant=0}={}){ const pts=[[x0,yb]]; for(let k=0;k<n;k++){ pts.push([x0+k*p,yb-(k+1)*h]); pts.push([x0+(k+1)*p,yb-(k+1)*h]); } pts.push([x0+n*p,yb]);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x+10,y+8):c.moveTo(x+10,y+8)); c.closePath(); c.fill();
  c.fillStyle='#d9a066'; c.strokeStyle='#7f5539'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(127,85,57,.35)'; c.lineWidth=3; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x0+k*p,yb-k*h); c.lineTo(x0+k*p,yb); c.stroke(); }
  const coin=k=>[x0+(k+1)*p,yb-(k+1)*h];
  if(lDessus>0){ const [x,y]=coin(0); c.strokeStyle=`rgba(255,212,59,${Math.min(1,lDessus)})`; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(x-p,y); c.lineTo(x,y); c.stroke(); }
  if(lDevant>0){ const [x,y]=coin(0); c.strokeStyle=`rgba(255,146,43,${Math.min(1,lDevant)})`; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h); c.stroke(); }
  return coin; }
/* Une grande équerre de menuisier en bois, accrochée (x, y = le coin) */
function equerreBoisGp62PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#a47148'; c.strokeStyle='#6b3e1f'; c.lineWidth=4;
  c.beginPath(); c.rect(0,-200,30,200); c.rect(0,-30,140,30); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(15,-205,6,0,7); c.fill(); c.restore(); }
/* VICTOR, l'escaliéteur : chemise bleue, tablier de toile beige, crayon à l'oreille */
function victorGp62PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-46,-60,40,60,8); c.roundRect(6,-60,40,60,8); c.fill();
  c.fillStyle='#5c4033'; c.beginPath(); c.roundRect(-40,-240,34,184,8); c.roundRect(6,-240,34,184,8); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-58,-430,116,200,26); c.fill();
  c.fillStyle='#e9d8a6'; c.strokeStyle='#b08968'; c.lineWidth=4; c.beginPath(); c.roundRect(-48,-380,96,230,12); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-26,-300,52,40,6); c.stroke(); c.strokeStyle='#b08968'; c.beginPath(); c.moveTo(-48,-380); c.lineTo(-30,-428); c.moveTo(48,-380); c.lineTo(30,-428); c.stroke();
  c.strokeStyle='#1c7ed6'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-405); c.lineTo(-80,-290); c.moveTo(50,-405); c.lineTo(84,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-284,16,0,7); c.arc(84,-294,16,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-512,42,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.save(); c.translate(44,-500); c.rotate(-.5); c.fillStyle='#fab005'; c.fillRect(-4,-30,10,56); c.fillStyle='#f3d9a4'; c.beginPath(); c.moveTo(-4,26); c.lineTo(6,26); c.lineTo(1,40); c.closePath(); c.fill(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(40,-494,9,0,7); c.fill();
  c.restore(); }
/* Un coin de bois : sommet S, un côté vers a1, l'autre vers a2 (degrés), longs de L ; épaisseur lw ; lueur = halo du coin */
function coinBoisGp62PE(c,S,a1,a2,{L=160,lw=18,lueur=0}={}){ halo_FA(c,S[0],S[1],50,lueur);
  c.lineCap='round'; for(const [col,w] of [['#6b3e1f',lw+6],['#d9a066',lw]]){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); for(const a of [a1,a2]){ c.moveTo(S[0],S[1]); c.lineTo(S[0]+L*Math.cos(radGp62(a)),S[1]-L*Math.sin(radGp62(a))); } c.stroke(); } }
/* Le « jour » ou le « trop » entre deux directions a1 et a2 depuis S, sur une longueur L : coin de couleur */
function coinCouleurGp62PE(c,S,a1,a2,L,coul){ c.fillStyle=coul; c.beginPath(); c.moveTo(S[0],S[1]); c.arc(S[0],S[1],L,-radGp62(a1),-radGp62(a2),a2>a1); c.closePath(); c.fill(); }
/* La loupe (comme au 61) */
function loupeGp62PE(c,cx,cy,R,fx,fy,k,dessin,{z=1}={}){ if(z<=0) return; const s=Math.min(1.06,z); R*=s;
  c.strokeStyle='rgba(73,80,87,.6)'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(fx,fy); c.lineTo(cx,cy); c.stroke(); c.setLineDash([]);
  c.strokeStyle='#495057'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(cx+R*.72,cy+R*.72); c.lineTo(cx+R*1.15,cy+R*1.15); c.stroke();
  c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.clip(); c.fillStyle='#e9d8a6'; c.fillRect(cx-R,cy-R,2*R,2*R);
  c.translate(cx,cy); c.scale(k*s,k*s); c.translate(-fx,-fy); dessin(c); c.restore();
  c.strokeStyle='#343a40'; c.lineWidth=10; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); }

FILMS['angle-droit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.38,'01-equerre':7.125,'02-verifier':10.125,'03-penche':6.365,'04-question':10.805,'04b-reponse':13.14,
    '05-question':15.15,'05b-reponse':12.605,'06-appris':8.275,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-equerre':1.2,'02-verifier':1.2,'03-penche':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,eq,ve,pe,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:52px!important;min-height:92px;line-height:1.08;} #carte .q{font-size:44px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tVictor0=m0('Victor'), tEsc0=m0('escaliéteur'), tEscaliers0=m0('escaliers'), tDessus0=m0('dessus'), tDevant0=m0('devant'), tDroit0=m0('droit');
  const m1=(w,k=1)=>mot('01-equerre',w,k), tEquerre1=m1('équerre'), tCoin1=m1('coin'), tDroit1=m1('droit'), tModele1=m1('modèle');
  const m2=(w,k=1)=>mot('02-verifier',w,k), tPose2=m2('pose'), tCollent2=m2('collent'), tDroit2=m2('droit'), tReste2=m2('reste'), tJour2=m2('jour',2), tPas2=m2('pas');
  const m3=(w,k=1)=>mot('03-penche',w,k), tPenche3=m3('penché'), tTourne3=m3('tourne'), tLui3=m3('lui'), tDroit3=m3('droit',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tCoinsQ=mq1('coins'), tDroitQ=mq1('droit');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tRemplitR=mr1('remplit'), tCoinCR=mr1('C',2), tCoinAR=mr1('A'), tOuvertR=mr1('ouvert'), tJourR=mr1('jour'), tCoinBR=mr1('B'), tPointuR=mr1('pointu'), tEntreR=mr1('entre');
  const mq2=(w,k=1)=>mot('05-question',w,k), tInstrQ=mq2('instrument');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tPorteR=mr2('porte'), tVerifieR=mr2('vérifie'), tRegleR=mr2('règle'), tLongueursR=mr2('longueurs'), tCompasR=mr2('compas'), tCerclesR=mr2('cercles');
  const mA=(w,k=1)=>mot('06-appris',w,k), tEqA=mA("L'équerre"), tColleA=mA('colle'), tPencheA=mA('penché');
  const finTitre=tVictor0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const JOUR='rgba(255,146,43,.75)', TROP='rgba(250,82,82,.6)';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tEqA) ecrireGp62P(c,"l'équerre : un angle droit",528,250,70,J,1150);
      if(T>=tColleA) ecrireGp62P(c,'le coin colle : angle droit',528,400,70,B,1150);
      if(T>=tPencheA-.3) ecrireGp62P(c,'droit, même penché',528,550,74,OR,1100);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pe){ /* 03 : droit, même penché */
      atelierGp62PE(c); const S=[470,600], a=30*douxE(entreE(T,tTourne3,tLui3+.3));
      angleFA(c,S,30,120,{L:460,lw:14,coul:'#5c4033',u:zoom(T,pe,.6)});
      if(T>=tPenche3) etiquetteME(c,'penché',860,170,60,{z:zoom(T,tPenche3,.45),coul:BLEU});
      equerreFA(c,S[0],S[1],{a,sens:1,L1:400,L2:290,z:zoom(T,tPenche3+.3,.5),lueurCoin:T>=tDroit3?1:0});
      if(T>=tDroit3){ codeFA(c,S,[S[0]+Math.cos(radGp62(30))*100,S[1]-Math.sin(radGp62(30))*100],[S[0]+Math.cos(radGp62(120))*100,S[1]-Math.sin(radGp62(120))*100],{t:44,u:entreE(T,tDroit3,tDroit3+.5)});
        etiquetteME(c,'droit, même penché',780,660,58,{z:zoom(T,tDroit3,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }
    if(T>=ve){ /* 02 : on pose le coin de l'équerre ; il colle → droit ; un jour → pas droit */
      atelierGp62PE(c);
      const S1=[400,600], S2=[960,600], pose=douxE(entreE(T,tPose2-.2,tPose2+.6)), pose2=douxE(entreE(T,tReste2-.6,tReste2+.2));
      coinBoisGp62PE(c,S1,180,90,{L:330,lueur:T>=tCollent2&&T<tReste2?1:0});
      equerreFA(c,S1[0]+12-(1-pose)*60,S1[1]-12-(1-pose)*140,{a:180,sens:-1,L1:290,L2:270,z:pose>0?1:0,lueurCoin:T>=tDroit2&&T<tReste2?1:0});
      if(T>=tDroit2){ codeFA(c,[S1[0]-12,S1[1]-12],[S1[0]-112,S1[1]-12],[S1[0]-12,S1[1]-112],{t:40,u:entreE(T,tDroit2,tDroit2+.5)}); etiquetteME(c,'angle droit',180,190,58,{z:zoom(T,tDroit2,.45),coul:VERT}); }
      if(T>=tReste2-.6){ const sc=c2=>{ coinBoisGp62PE(c2,S2,180,80,{L:330}); if(T>=tJour2) coinCouleurGp62PE(c2,[S2[0]-12,S2[1]-12],90,80.6,280,JOUR);
          equerreFA(c2,S2[0]-12,S2[1]-12-(1-pose2)*140,{a:180,sens:-1,L1:290,L2:270}); };
        sc(c);
        if(T>=tJour2) loupeGp62PE(c,720,250,120,S2[0]+20,S2[1]-260,2.6,sc,{z:zoom(T,tJour2,.5)});
        if(T>=tPas2) etiquetteME(c,'pas droit',950,110,58,{z:zoom(T,tPas2,.45),coul:ROUGE,lueur:1}); }
      tab.maj(); return; }
    if(T>=eq){ /* 01 : l'équerre, son coin est un angle droit : le modèle */
      atelierGp62PE(c);
      equerreFA(c,260,620,{a:0,sens:1,L1:640,L2:460,z:zoom(T,tEquerre1-.3,.5),lueurCoin:T>=tCoin1?1:0});
      if(T>=tDroit1) codeFA(c,[260,620],[400,620],[260,480],{t:54,u:entreE(T,tDroit1,tDroit1+.5)});
      if(T>=tDroit1) etiquetteME(c,'angle droit',740,190,64,{z:zoom(T,tDroit1,.45),coul:VERT,lueur:1});
      if(T>=tModele1) etiquetteME(c,'le modèle',740,320,58,{z:zoom(T,tModele1,.45),coul:BLEU});
      tab.maj(); return; }
    /* l'accroche : l'atelier, l'escalier, Victor */
    atelierGp62PE(c); equerreBoisGp62PE(c,40,330,1.1);
    const coin=escalierGp62PE(c,560,700,{lDessus:T>=tDessus0?1:0,lDevant:T>=tDevant0?1:0});
    victorGp62PE(c,330,710,.95);
    if(T>=tVictor0) etiquetteME(c,'Victor',330,100,62,{z:zoom(T,tVictor0,.45),coul:BLEU});
    if(T>=tEsc0) etiquetteME(c,'escaliéteur',800,110,62,{z:zoom(T,tEsc0,.45),coul:ORANGE});
    if(T>=tDessus0) etiquetteME(c,'dessus',600,500,48,{z:zoom(T,tDessus0,.45),coul:'#e67700'});
    if(T>=tDevant0) etiquetteME(c,'devant',850,520,48,{z:zoom(T,tDevant0,.45),coul:'#d9480f'});
    if(T>=tDroit0){ const [x,y]=coin(0); codeFA(c,[x,y],[x-100,y],[x,y-100],{t:40,u:entreE(T,tDroit0,tDroit0+.5)}); etiquetteME(c,'angle droit',820,250,58,{z:zoom(T,tDroit0,.45),coul:VERT,lueur:1}); }
    tab.maj();
  }
  /* Q1 : trois coins A (110°), B (70°), C (90°), sommets en bas, un côté vers la droite → C */
  const CQ=[[0,520,110,'A'],[185,520,70,'B'],[360,520,90,'C']];
  function question1(c,T){ const enR=T>=r1; atelierGp62PE(c);
    CQ.forEach(([x,y,a,L],i)=>{ coinBoisGp62PE(c,[x,y],0,a,{L:i===2?140:160,lw:18,lueur:(!enR&&T>=tCoinsQ&&T<tDroitQ)||(enR&&((i===2&&T>=tRemplitR&&T<tCoinAR)||(i===0&&T>=tCoinAR&&T<tCoinBR)||(i===1&&T>=tCoinBR)))?1:0});
      ecrireGp62P(c,L,x+70,y+70,60,'#1864ab'); });
    if(!enR){ equerreFA(c,-80,290,{a:0,sens:1,L1:200,L2:140}); victorGp62PE(c,-55,690,.3); if(T>=tDroitQ) rondNombreE(c,'?',300,220,50,{z:zoom(T,tDroitQ,.5),coul:ORANGE}); return; }
    /* C : l'équerre le remplit */
    const [xc,yc]=CQ[2]; const v=douxE(entreE(T,tRemplitR-.3,tRemplitR+.4)); equerreFA(c,xc+10,yc-10-(1-v)*120,{a:0,sens:1,L1:130,L2:140,lueurCoin:T>=tCoinCR?1:0,z:v>0?1:0});
    if(T>=tCoinCR){ codeFA(c,[xc+10,yc-10],[xc+60,yc-10],[xc+10,yc-60],{t:30}); ecrireGp62P(c,'C : il colle',200,70,54,VERT,600); }
    if(T>=tJourR){ coinCouleurGp62PE(c,[CQ[0][0]+10,CQ[0][1]-10],110,90,160,JOUR); ecrireGp62P(c,'A : plus ouvert',200,138,54,ORANGE,600); }
    if(T>=tPointuR){ coinCouleurGp62PE(c,[CQ[1][0]+10,CQ[1][1]-10],90,70,160,TROP); ecrireGp62P(c,'B : plus pointu',200,206,54,ROUGE,600); }
  }
  /* Q2 : l'établi, une règle graduée, une équerre, un compas → B */
  function question2(c,T){ const enR=T>=r2; atelierGp62PE(c);
    c.fillStyle='#b5835a'; c.fillRect(-105,240,560,370); c.strokeStyle='#7f5539'; c.lineWidth=6; c.strokeRect(-105,240,560,370);
    regleRD(c,-60,285,32,{n:12,avant:20,lueurs:{},bord:enR&&T>=tRegleR&&T<tCompasR?1:0});
    equerreFA(c,-60,575,{a:0,sens:1,L1:260,L2:200,lueurCoin:enR&&T>=tPorteR&&T<tRegleR?1:0});
    compasFA(c,330,495,95,{a:0,h:145,lueurPointe:enR&&T>=tCompasR?1:0});
    if(enR&&T>=tCerclesR){ c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.arc(330,495,95,-Math.PI,-Math.PI+2*Math.PI*entreE(T,tCerclesR,tCerclesR+.8)); c.stroke(); }
    if(!enR){ victorGp62PE(c,507,690,.28); if(T>=tInstrQ) rondNombreE(c,'?',200,150,50,{z:zoom(T,tInstrQ,.5),coul:ORANGE}); return; }
    if(T>=tPorteR) ecrireGp62P(c,"l'équerre : un angle droit",200,60,50,VERT,570);
    if(T>=tLongueursR) ecrireGp62P(c,'✗ la règle : des longueurs',200,125,48,ROUGE,570);
    if(T>=tCerclesR) ecrireGp62P(c,'✗ le compas : des cercles',200,190,48,ROUGE,570);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Victor teste trois coins.'),qa('Lequel est'),qa(`un angle droit${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Pour vérifier'),qb('un angle droit,'),qb('quel instrument'),qb(`Victor prend-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rep1=[ra("L'équerre remplit"),ra('exactement le coin C.')];
  const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`); const rep2=[rb("L'équerre porte"),rb('un angle droit.')];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['A',tqa('A'),tqa('A')],['B',tqa('B'),tqa('B')],['C',tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la règle graduée',tqb('A'),tqb('graduée')],["l'équerre",tqb('B'),tqb("l'équerre")],['le compas',tqb('C'),tqb('compas')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tModele1+.6,`L'angle<br>droit`);
  return { clips,FIN,titre:"Les marches de l'escaliéteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,eq,ve,pe,q1,r1,q2,r2,ap,f],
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
