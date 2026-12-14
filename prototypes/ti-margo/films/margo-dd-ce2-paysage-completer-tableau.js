/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 55 : « Les sabots du sabotier » (micro ce2_donnees_completer_tableau), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-completer-tableau-paysage.json.
   Mathis, sabotier : lundi 6, mardi ?, mercredi 8, total 21. 6 + ? + 8 = 21 ; 6 + 8 = 14 ; 21 − 14 = ?.
   Q1 : mardi ? A 7, B 35, C 14 → A (21 − 14 = 7 ; je vérifie 6 + 7 + 8 = 21 ; 35 : le total aussi additionné).
   Q2 : rouges 9, bleus 6, verts 7, total ? A 16, B 15, C 22 → C (9 + 6 = 15, 15 + 7 = 22 ; 15 oublie les verts).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd55P.
   ============================================================ */

/* Un tableau (blanc, opaque) ; la dernière ligne (total) sur fond jaune pâle, séparée d'un trait épais */
function tableauDd55PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]); c.fillStyle='#fff3bf'; c.fillRect(x,Y(lh.length-1),W,lh[lh.length-1]);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.85*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.lineWidth=r===lh.length-1?8:4; c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd55P(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
function ecrireDd55P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd55PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un sabot de bois de profil (talon en x, y ; s ≈ 1 → 150 px de long), coul = la peinture */
function sabotDd55PE(c,x,y,s=1,coul='#d9a066',dir=1){ c.save(); c.translate(x,y); c.scale(s*dir,s); c.fillStyle=coul; c.strokeStyle='#6b4423'; c.lineWidth=4;
  c.beginPath(); c.moveTo(0,0); c.lineTo(0,-46); c.quadraticCurveTo(6,-64,40,-62); c.lineTo(70,-56); c.quadraticCurveTo(140,-44,152,-14); c.quadraticCurveTo(156,0,140,4); c.lineTo(10,4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#4a2c14'; c.beginPath(); c.ellipse(36,-58,30,8,-.05,0,7); c.fill();
  c.strokeStyle='rgba(107,68,35,.45)'; c.lineWidth=3; c.beginPath(); c.moveTo(20,-20); c.quadraticCurveTo(80,-30,140,-12); c.stroke(); c.restore(); }
/* L'atelier : murs de planches, copeaux au sol, étagère de sabots */
function atelierDd55PE(c,etagere=true){ c.fillStyle='#e9c995'; c.fillRect(-100,0,1220,720); c.strokeStyle='#c9a26a'; c.lineWidth=4; for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(-100+i*90,0); c.lineTo(-100+i*90,560); c.stroke(); }
  c.fillStyle='#a0703c'; c.fillRect(-100,560,1220,160);
  c.fillStyle='#f3d9a6'; for(let i=0;i<40;i++){ const x=-80+(i*137)%1180, y=590+(i*53)%110; c.beginPath(); c.ellipse(x,y,16,6,(i%5)*.6,0,7); c.fill(); }
  if(!etagere) return; /* -ql p55c : sous le tableau, les sabots de l'étagère dépassaient de ses bords */
  c.fillStyle='#6b4423'; c.fillRect(-60,210,560,18); c.fillRect(-60,380,560,18);
  for(let i=0;i<3;i++){ sabotDd55PE(c,-40+i*180,206,.75); sabotDd55PE(c,40+i*180,206,.75,'#c48a4a'); sabotDd55PE(c,-40+i*180,376,.75,'#c48a4a'); sabotDd55PE(c,40+i*180,376,.75); } }
/* MATHIS, le sabotier : chemise à carreaux, tablier de toile, une gouge et un sabot */
function mathisDd55PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-58,-430,116,230,26); c.fill();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; for(let i=-2;i<=2;i++){ c.beginPath(); c.moveTo(i*24,-428); c.lineTo(i*24,-202); c.stroke(); } for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(-58,-410+i*46); c.lineTo(58,-410+i*46); c.stroke(); }
  c.fillStyle='#e9dcc0'; c.beginPath(); c.roundRect(-50,-370,100,260,12); c.fill(); c.strokeStyle='#b8a47e'; c.lineWidth=3; c.stroke();
  c.strokeStyle='#c92a2a'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-84,-300); c.moveTo(46,-405); c.lineTo(86,-320); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-296,16,0,7); c.arc(88,-316,16,0,7); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.moveTo(88,-316); c.lineTo(140,-380); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.beginPath(); c.moveTo(88,-316); c.lineTo(66,-290); c.stroke();
  sabotDd55PE(c,-150,-280,.8);
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-506,42,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['completer-tableau']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.82,'01-total':7.275,'02-manque':8.575,'03-soustraire':5.5,'04-question':12.505,'04b-reponse':13.4,
    '05-question':15.76,'05b-reponse':11.15,'06-appris':9.565,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-total':1.2,'02-manque':1.2,'03-soustraire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,to,ma,so,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMathis0=m0('Mathis'), tSabotier0=m0('sabotier'), tSabots0=m0('sabots'), tBois0=m0('bois'), tTableau0=m0('tableau'), tCase0=m0('case');
  const m1=(w,k=1)=>mot('01-total',w,k), tTotal1=m1('total'), tEnsemble1=m1('ensemble'), tVingt1=m1('vingt'), tJours1=m1('jours');
  const m2=(w,k=1)=>mot('02-manque',w,k), tLundi2=m2('Lundi'), tPlus2=m2('plus'), tMardi2=m2('mardi'), tPlus2b=m2('plus',2), tMercredi2=m2('mercredi'), tVingt2=m2('vingt'),
    tSix2=m2('six'), tHuit2=m2('huit'), tSix2b=m2('six',2), tPlus2c=m2('plus',3), tHuit2b=m2('huit',2), tQuatorze2=m2('quatorze');
  const m3=(w,k=1)=>mot('03-soustraire',w,k), tVide3=m3('vide'), tTotal3=m3('total'), tMoins3=m3('moins'), tConnait3=m3('connaît'), tVingt3=m3('vingt'), tMoins3b=m3('moins',2), tQuatorze3=m3('quatorze');
  const mq1=(w,k=1)=>mot('04-question',w,k), tMardiQ=mq1('mardi');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tVingtR=mr1('Vingt'), tMoinsR=mr1('moins'), tQuatorzeR=mr1('quatorze'), tSeptR=mr1('sept'), tVerifieR=mr1('vérifie'),
    tSixR=mr1('six'), tPlusR=mr1('plus'), tSeptR2=mr1('sept',2), tPlusR2=mr1('plus',2), tHuitR=mr1('huit'), tVingtR2=mr1('vingt',2), t35R=mr1('Trente-cinq'), tAussiR=mr1('aussi');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPeintQ=mq2('peint'), tNeufQ=mq2('neuf'), tSixQ=mq2('six'), tSeptQ=mq2('sept'), tToutQ=mq2('tout');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tNeuf2=mr2('Neuf'), tPlus2r=mr2('plus'), tSix2r=mr2('six'), tQuinze2=mr2('quinze'), tPlus2r2=mr2('Plus',2), tSept2=mr2('sept'), t22=mr2('vingt-deux'),
    tQuinze2b=mr2('Quinze',2), tVerts2=mr2('verts'), tColonne2=mr2('colonne');
  const mA=(w,k=1)=>mot('06-appris',w,k), tTotalA=mA('total'), tAdditionnerA=mA('additionner'), tCaseA=mA('case'), tMoinsA=mA('moins'), tConnaitA=mA('connaît'), tVerifieA=mA('vérifie');
  const finTitre=tMathis0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BL='#74c0fc', OR='#ffa94d', VI='#b197fc';
  /* tableau des jours (leçon et Q1) ; tableau des couleurs (Q2) */
  const TL={x:20,y:90,lc:[270,200],lh:[84,96,96,96,104]}, TQ={x:-100,y:28,lc:[270,190],lh:[78,96,96,96,104]}; /* HD : tableau des questions agrandi */
  const JOURS=[['lundi','6'],['mardi',null],['mercredi','8'],['total','21']];
  function paires(c,T,G,{lL={},lK={},mardi=null,clign=0,z=1,col1='paires',lignes=JOURS,quand={}}={}){ const k0=G.lh[1]/104;
    return tableauDd55PE(c,{...G,z,lueurL:lL,lueurK:lK,cell:(c,ri,k,x,y,w,h)=>{
      if(ri===0){ encreDd55P(c,k?col1:(lignes===JOURS?'jour':'couleur'),x,y,50*k0,'#1864ab'); return; }
      const [nom,n]=lignes[ri-1], tot=ri===lignes.length, coul=tot?'#5f3dc4':'#212529';
      if(k===0){ if(T>=(quand[ri]??-1)) encreDd55P(c,nom,x,y,50*k0,coul); return; }
      const v=n??mardi; if(v!=null&&T>=(quand[ri]??-1)){ encreDd55P(c,v,x,y,80*k0,n==null?ROUGE:coul); return; }
      if(n==null&&T>=(quand[ri]??-1)){ const l=.5+.5*Math.sin(T*7); c.strokeStyle=`rgba(224,49,49,${clign?.35+.65*l:1})`; c.lineWidth=6; c.strokeRect(x-40*k0,y-40*k0,80*k0,80*k0); encreDd55P(c,'?',x,y,70*k0,'#e03131'); } }}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tTotalA) ecrireDd55P(c,'① total = tout additionner',500,230,70,J,960);
      if(T>=tCaseA){ ecrireDd55P(c,'② case vide =',500,370,70,OR,1000); ecrireDd55P(c,"total − ce qu'on connaît",500,450,66,OR,1000); }
      if(T>=tVerifieA) ecrireDd55P(c,'③ je vérifie',500,580,74,OK,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=to){ /* 01 à 03 : la ligne total, l'addition à trou, la soustraction */
      const lL={}, lK={};
      if(T<ma){ if(T>=tTotal1) lL[4]=Math.min(1,entreE(T,tTotal1-.2,tTotal1+.2)); if(T>=tVingt1) lK['4,1']=1; }
      else if(T<so){ [[tLundi2,1],[tMardi2,2],[tMercredi2,3]].forEach(([t,ri])=>{ if(T>=t&&T<tVingt2) lL[ri]=Math.min(1,entreE(T,t,t+.25)); }); if(T>=tVingt2&&T<tSix2) lK['4,1']=1;
        if(T>=tSix2b) { lK['1,1']=1; lK['3,1']=1; } }
      else { if(T>=tVide3) lK['2,1']=.6+.4*Math.sin(T*7); }
      paires(c,T,TL,{lL,lK,clign:T>=so});
      if(T<ma){ if(T>=tEnsemble1) etiquetteME(c,'tout ensemble',790,280,60,{z:zoom(T,tEnsemble1,.45),coul:VERT});
        if(T>=tVingt1) ligneDd55PE(c,T,790,440,[['21',tVingt1,VI],['paires',tVingt1+.4,B]],80,480); }
      else { ligneDd55PE(c,T,790,200,[['6',tLundi2,B],['+',tPlus2,B],['?',tMardi2,RG],['+',tPlus2b,B],['8',tMercredi2,B],['=',tVingt2,B],['21',tVingt2,VI]],80,520);
        ligneDd55PE(c,T,790,360,[['6',tSix2b,BL],['+',tPlus2c,B],['8',tHuit2b,BL],['=',tQuatorze2,B],['14',tQuatorze2,OK]],84,520);
        if(T>=so) ligneDd55PE(c,T,790,520,[['21',tVingt3,VI],['−',tMoins3b,B],['14',tQuatorze3,OK],['=',tQuatorze3+.3,B],['?',tQuatorze3+.3,RG]],84,520);
        if(T>=so&&T>=tTotal3&&T<tVingt3) ecrireDd55P(c,'total − ce qu\'on connaît',790,640,50,J,520); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, l'étagère de sabots, Mathis */
    atelierDd55PE(c,T<tTableau0+.45);
    mathisDd55PE(c,860,700,.95);
    if(T>=tMathis0) etiquetteME(c,'Mathis',860,86,62,{z:zoom(T,tMathis0,.45),coul:BLEU});
    if(T>=tSabotier0&&T<tTableau0) etiquetteME(c,'sabotier',220,86,58,{z:zoom(T,tSabotier0,.45),coul:ORANGE});
    if(T>=tBois0&&T<tTableau0) etiquetteME(c,'des sabots en bois',220,500,54,{z:zoom(T,tBois0,.45),coul:VERT});
    if(T>=tTableau0){ c.fillStyle=`rgba(33,37,41,${.55*Math.min(1,entreE(T,tTableau0,tTableau0+.3))})`; c.fillRect(-100,0,1220,720);
      paires(c,T,TL,{z:zoom(T,tTableau0,.45),clign:T>=tCase0}); if(T>=tCase0) etiquetteME(c,'une case vide',255,636,50, /* HD : sous le tableau, hors de Mathis */{z:zoom(T,tCase0,.45),coul:ROUGE,lueur:1}); }
    tab.maj();
  }
  /* Q1 : mardi ? 21 − 14 = 7 ; 6 + 7 + 8 = 21 ✓ ; 35 : le total aussi */
  function question1(c,T){ const enR=T>=r1, lK={};
    if(enR&&T>=tSeptR) lK['2,1']=1;
    paires(c,T,TQ,{lK,mardi:enR&&T>=tSeptR?'7':null,clign:!enR});
    if(!enR){ sabotDd55PE(c,395,250,.85); sabotDd55PE(c,395,380,.85,'#c48a4a');
      if(T>=tMardiQ) etiquetteME(c,`? paires mardi`,200,580,52,{z:zoom(T,tMardiQ,.45),coul:ROSE,lueur:1}); return; }
    ligneDd55PE(c,T,210,550,[['21',tVingtR,VI],['−',tMoinsR,B],['14',tQuatorzeR,OK],['=',tSeptR,B],['7',tSeptR,RG]],70,520);
    if(T>=tVerifieR) ligneDd55PE(c,T,210,622,[['6',tSixR,B],['+',tPlusR,B],['7',tSeptR2,RG],['+',tPlusR2,B],['8',tHuitR,B],['=',tVingtR2,B],['21',tVingtR2,VI],['✓',tVingtR2+.3,OK]],62,540);
    if(T>=t35R) ecrireDd55P(c,`✗ 35${NBSP}: le total aussi${NBSP}!`,210,688,44,'#ff6b6b',540);
  }
  /* Q2 : rouges 9, bleus 6, verts 7, total ? ; 9 + 6 = 15 ; 15 + 7 = 22 ; 15 oublie les verts */
  const COUL=[['rouges','9'],['bleus','6'],['verts','7'],['total',null]];
  function question2(c,T){ const enR=T>=r2, lK={}, lL={};
    if(enR){ if(T>=tNeuf2&&T<tQuinze2b) { lL[1]=1; lL[2]=1; } if(T>=tSept2&&T<tQuinze2b) lL[3]=1; if(T>=t22) lK['4,1']=1; if(T>=tVerts2) lL[3]=1; }
    paires(c,T,TQ,{lL,lK,mardi:enR&&T>=t22?'22':null,clign:!enR,col1:'sabots',lignes:COUL,quand:enR?{}:{1:tNeufQ,2:tSixQ,3:tSeptQ,4:tToutQ}});
    if(!enR){ [['#e03131',-1],['#1c7ed6',0],['#2f9e44',1]].forEach(([coul,i])=>{ if(T>=[tNeufQ,tSixQ,tSeptQ][i+1]) sabotDd55PE(c,395,290+i*110,.85,coul); });
      if(T>=tToutQ) etiquetteME(c,`? en tout`,200,600,56,{z:zoom(T,tToutQ,.45),coul:ROSE,lueur:1}); return; }
    ligneDd55PE(c,T,210,552,[['9',tNeuf2,B],['+',tPlus2r,B],['6',tSix2r,B],['=',tQuinze2,B],['15',tQuinze2,OR]],70,520);
    if(T>=tPlus2r2) ligneDd55PE(c,T,210,624,[['15',tPlus2r2,OR],['+',tPlus2r2,B],['7',tSept2,B],['=',t22,B],['22',t22,OK]],70,520);
    if(T>=tQuinze2b) ecrireDd55P(c,`✗ 15${NBSP}: les verts oubliés`,210,692,44,'#ff6b6b',540);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de paires'),qa('Mathis a-t-il'),qa(`taillées mardi${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb(`Il peint ses sabots${NBSP}:`),qb('neuf rouges, six bleus,'),qb('sept verts. Combien'),qb(`en tout${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',tqa('A'),tqa('sept')],['35',tqa('B'),tqa('trente-cinq')],['14',tqa('C'),tqa('quatorze')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('21 − 14 = 7',[tVingtR,tMoinsR,tQuatorzeR,tSeptR,tSeptR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['16',tqb('A'),tqb('seize')],['15',tqb('B'),tqb('quinze')],['22',tqb('C'),tqb('vingt-deux')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('15 + 7 = 22',[tPlus2r2,tPlus2r2,tSept2,t22,t22])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuatorze3+.8,`Compléter<br>un tableau`);
  return { clips,FIN,titre:'Les sabots du sabotier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,to,ma,so,q1,r1,q2,r2,ap,f],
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
