/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 08 : « Les pavés du paveur » (micro ce2_addition_posee), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-addition-paysage.json.
   Yanis, paveur : lundi 1 268 pavés, mardi 1 457 ; je pose 1 268 + 1 457 : 8 + 7 = 15 (je retiens 1), 6 + 5 + 1 = 12 (je retiens 1), 2 + 4 + 1 = 7, 1 + 1 = 2 : 2 725.
   Q1 : 1 346 + 1 275 ? A 2 611, B 2 621, C 2 511 → B. Q2 : 2 346 + 58 ? A 8 146 (pose décalée), B 2 394, C 2 404 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na08P).
   ============================================================ */

/* Un pavé vu de face, un peu en relief : (x, y) = le centre ; w = le côté */
function paveNa08PE(c,x,y,w,coul='#868e96'){ c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-w/2+4,y-w/2+6,w,w,w*.16); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2,y-w/2,w,w,w*.16); c.fill(); c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.roundRect(x-w/2+w*.12,y-w/2+w*.1,w*.5,w*.18,w*.08); c.fill(); }
/* Une palette de pavés empilés : (x, yBas) ; w = la largeur ; lueur */
function paletteNa08PE(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.62,-w*.95,w*1.24,w*1.05,22); c.fill(); }
  c.fillStyle='#c08550'; c.fillRect(-w/2,-w*.12,w,w*.12); c.fillStyle='#8a5a2b'; for(const dx of [-.42,0,.42]) c.fillRect(dx*w-w*.06,-w*.12,w*.12,w*.12);
  const p=w/4.4; for(let r=0;r<4;r++) for(let i=0;i<4;i++) paveNa08PE(c,-w/2+p*.7+i*p*1.07,-w*.12-p*.62-r*p*1.05,p,['#868e96','#adb5bd','#7d8590'][(r+i)%3]);
  c.restore(); }
/* YANIS, le paveur, à genoux : genouillères, maillet en caoutchouc ; frappe (0 → 1) lève le maillet */
function yanisNa08PE(c,x,yBas,s=1,{frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  /* jambes à genoux, genouillères */
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-70,-70,120,56,16); c.fill(); c.beginPath(); c.roundRect(20,-70,46,70,12); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-96,-30,60,30,10); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.roundRect(10,-26,62,26,10); c.fill();
  /* le buste : t-shirt, gilet orange à bandes */
  c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-40,-250,96,190,26); c.fill(); c.fillStyle='#e9ecef'; c.fillRect(-40,-150,96,12); c.fillRect(-40,-120,96,12);
  /* le bras qui tient le maillet */
  const a=-.5-frappe*1.3; c.save(); c.translate(-26,-222); c.rotate(a);
  c.strokeStyle=PEAU; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(-90,20); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.moveTo(-96,20); c.lineTo(-96,-60); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-136,-96,80,44,12); c.fill(); c.restore();
  /* l'autre bras, posé sur le genou */
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(40,-220); c.lineTo(70,-130); c.lineTo(50,-80); c.stroke();
  /* la tête, la casquette */
  c.fillStyle=PEAU; c.fillRect(-4,-282,26,36); c.beginPath(); c.arc(8,-318,44,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(8,-334,46,Math.PI,2*Math.PI); c.fill(); c.fillRect(-66,-338,60,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-8,-318,6,0,7); c.arc(22,-318,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(8,-302,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La rue en travaux : ciel, façades, lit de sable, la partie déjà pavée, des plots */
function rueNa08PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,820);
  [[-100,'#ffe8cc'],[150,'#e7f5ff'],[400,'#fff3bf'],[650,'#ffdeeb'],[900,'#e6fcf5']].forEach(([x,col])=>{ c.fillStyle=col; c.fillRect(x,40,240,340); c.strokeStyle='#adb5bd'; c.lineWidth=3; c.strokeRect(x,40,240,340);
    c.fillStyle='#74c0fc'; for(const [wx,wy] of [[30,80],[140,80],[30,210],[140,210]]) c.fillRect(x+wx,wy,70,80); });
  c.fillStyle='#e9c46a'; c.fillRect(-120,380,1300,400);
  for(let r=0;r<5;r++) for(let i=0;i<9;i++) paveNa08PE(c,-80+i*72+(r%2)*36,420+r*66,62,['#868e96','#adb5bd','#7d8590'][(r+i)%3]);
  for(const x of [700,1060]){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(x-28,690); c.lineTo(x,600); c.lineTo(x+28,690); c.closePath(); c.fill(); c.fillStyle='#fff'; c.fillRect(x-18,640,36,12); } }

FILMS['addition']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.385,'01-aligner':8.175,'02-retenue':7.48,'03-fin':11.77,'04-question':20.215,'04b-reponse':16.55,
    '05-question':20.815,'05b-reponse':13.485,'06-appris':10.805,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aligner':1,'02-retenue':1,'03-fin':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,al,re,fi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;}'; document.head.append(css);
  const n=s=>s.replace(' ',NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tYanis0=m0('Yanis'), tPaveur0=m0('paveur'), tLundi0=m0('Lundi'), t1268=m0('mille'), tMardi0=m0('mardi'), t1457=m0('mille',2), tCombien0=m0('Combien');
  const m1=(w,k=1)=>mot('01-aligner',w,k), tPose1=m1('pose'), tUnites1=m1('unités'), tDizaines1=m1('dizaines'), tColonne1=m1('colonne');
  const m2=(w,k=1)=>mot('02-retenue',w,k), tHuit2=m2('huit'), tPlus2=m2('plus'), tSept2=m2('sept'), tQuinze2=m2('quinze'), tCinq2=m2('cinq'), tRet2=m2('retiens');
  const m3=(w,k=1)=>mot('03-fin',w,k), tSix3=m3('Six'), tPl3a=m3('plus'), tCinq3=m3('cinq'), tPl3b=m3('plus',2), tUn3a=m3('un'), tDouze3=m3('douze'), tDeux3a=m3('deux'), tRet3=m3('retiens'),
    tDeux3b=m3('deux',2), tPl3c=m3('plus',3), tQuatre3=m3('quatre'), tPl3d=m3('plus',4), tUn3c=m3('un',3), tSept3=m3('sept'), tUn3d=m3('un',4), tPl3e=m3('plus',5), tUn3e=m3('un',5), tDeux3c=m3('deux',3), t2725=m3('deux',4), tPaves3=m3('pavés');
  const mq1=(w,k=1)=>mot('04-question',w,k), tMerQ=mq1('Mercredi'), t1346=mq1('mille'), tJeuQ=mq1('jeudi'), t1275=mq1('mille',2), tCombQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tSix1=mr1('Six'), tPl1a=mr1('plus'), tCinq1=mr1('cinq'), tOnze1=mr1('onze'), tRet1a=mr1('retiens'),
    tQuatre1=mr1('Quatre'), tPl1b=mr1('plus',2), tSept1=mr1('sept'), tPl1c=mr1('plus',3), tUn1b=mr1('un',2), tDouze1=mr1('douze'), tRet1b=mr1('retiens',2),
    tTrois1=mr1('Trois'), tPl1d=mr1('plus',4), tDeux1a=mr1('deux'), tPl1e=mr1('plus',5), tUn1d=mr1('un',4), tSix1b=mr1('six',2),
    tUn1e=mr1('Un',5), tPl1f=mr1('plus',6), tUn1f=mr1('un',6), tDeux1b=mr1('deux',2), t2621=mr1('Deux',3);
  const mq2=(w,k=1)=>mot('05-question',w,k), tYanisQ2=mq2('Yanis'), t2346=mq2('deux'), tLivreQ2=mq2('livre'), t58=mq2('cinquante-huit'), tCombQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tCinqR2=mr2('cinq'), tHuitR2=mr2('huit'), tAvecR2=mr2('Avec'), tRetR2=mr2('retenues'), t2404=mr2('deux',2), tQuatreR2a=mr2('quatre'), tCentR2=mr2('cent'), tQuatreR2b=mr2('quatre',2),
    t8146=mr2('Huit',2), tDecale=mr2('décalé');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPoseA=mA('pose'), tCommA=mA('commence'), tDepA=mA('dépasse');
  const finTitre=tYanis0-.08;

  /* la formule d'une colonne dans un bandeau : toks, instants, la retenue (indice) en orange, le résultat en vert */
  const colonne=(c,T,x,y,toks,ts,w,taille=54)=>{ bandeauE(c,x,y,w,taille*1.7,1);
    formuleE(c,T,x,y,toks,ts,taille,toks.map((s,k)=>k===toks.length-1?CRAIE.ok:(k===4&&toks.length===7?CRAIE.ret:CRAIE.blanc))); };
  /* le halo sur une petite retenue de poseeNA (x des unités, y du haut, taille, colonne) */
  const haloRet=(c,T,x,y,taille,col,l)=>{ if(l<=0) return; const X={d:1,c:2,m:3}[col]; c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=5; c.beginPath(); c.arc(x-X*taille*.8+taille*.05,y-taille*.72,taille*.34*(1+.08*Math.sin(T*6)),0,7); c.stroke(); };

  function lecon(c,T){ /* 01 à 03 : 1 268 + 1 457, posée en grand */
    const X0=560, Y0=230, TA=130;
    const lu={u:(T>=tUnites1&&T<tDizaines1)||(T>=re&&T<fi)?1:0, d:(T>=tDizaines1&&T<tColonne1)||(T>=tSix3&&T<tDeux3b)?1:0, c:T>=tDeux3b&&T<tUn3d?1:0, m:T>=tUn3d&&T<t2725?1:0};
    poseeNA(c,T,X0,Y0,1268,1457,{taille:TA,res:T>=re?2725:null,tRes:[tCinq2,tDeux3a,tSept3,tDeux3c],retenues:[{col:'d',t:tRet2},{col:'c',t:tRet3}],lueurs:lu,z:zoom(T,tPose1,.4)});
    if(T>=tColonne1&&T<re) etiquetteME(c,`la colonne décide${NBSP}!`,X0-150,650,58,{z:zoom(T,tColonne1,.45),coul:'#1c7ed6'});
    const xF=880;
    if(T>=re&&T<fi){ if(T>=tHuit2) colonne(c,T,xF,170,['8','+','7','=','15'],[tHuit2,tPlus2,tSept2,tQuinze2,tQuinze2],380,72);
      if(T>=tCinq2) ecrire(c,`j'écris 5`,xF,320,62*zoom(T,tCinq2,.4),CRAIE.ok); if(T>=tRet2) ecrire(c,'je retiens 1',xF,430,62*zoom(T,tRet2,.4),CRAIE.ret); }
    if(T>=fi&&T<t2725){ const F=[[tSix3,tDeux3b,['6','+','5','+','1','=','12'],[tSix3,tPl3a,tCinq3,tPl3b,tUn3a,tDouze3,tDouze3]],
        [tDeux3b,tUn3d,['2','+','4','+','1','=','7'],[tDeux3b,tPl3c,tQuatre3,tPl3d,tUn3c,tSept3,tSept3]],[tUn3d,t2725,['1','+','1','=','2'],[tUn3d,tPl3e,tUn3e,tDeux3c,tDeux3c]]];
      for(const [a,b,toks,ts] of F) if(T>=a&&T<b) colonne(c,T,xF,170,toks,ts,380,toks.length>5?58:72);
      if(T>=tDeux3a&&T<tDeux3b){ ecrire(c,`j'écris 2`,xF,320,62*zoom(T,tDeux3a,.4),CRAIE.ok); if(T>=tRet3) ecrire(c,'je retiens 1',xF,430,62*zoom(T,tRet3,.4),CRAIE.ret); } }
    if(T>=t2725){ paletteNa08PE(c,900,440,260,{z:zoom(T,t2725,.4),lueur:.8}); etiquetteME(c,`${n('2 725')} pavés`,900,560,62,{z:zoom(T,t2725,.45),coul:'#2b8a3e',lueur:1}); }
    /* rappel des deux tas, à gauche */
    ecrire(c,'lundi',60,120,44,CRAIE.blanc); ecrire(c,n('1 268'),60,175,52,CRAIE.jaune); ecrire(c,'mardi',60,260,44,CRAIE.blanc); ecrire(c,n('1 457'),60,315,52,CRAIE.jaune);
  }

  function question1(c,T){ const enR=T>=r1, X0=440, Y0=190, TA=125;
    if(T>=tMerQ&&!enR){ etiquetteME(c,`mercredi${NBSP}: ${T>=t1346?n('1 346'):''}`.trim(),230,580,50,{z:zoom(T,tMerQ,.45),coul:'#1c7ed6'}); }
    if(T>=tJeuQ&&!enR){ etiquetteME(c,`jeudi${NBSP}: ${T>=t1275?n('1 275'):''}`.trim(),230,670,50,{z:zoom(T,tJeuQ,.45),coul:'#1c7ed6'}); }
    if(T>=t1346) poseeNA(c,T,X0,Y0,1346,T>=t1275?1275:'',{taille:TA,res:enR?2621:null,tRes:[tOnze1,tDouze1,tSix1b,tDeux1b],
      retenues:enR?[{col:'d',t:tRet1a},{col:'c',t:tRet1b}]:[],z:zoom(T,t1346,.4),
      lueurs:{u:enR&&T>=tSix1&&T<tQuatre1?1:0,d:enR&&T>=tQuatre1&&T<tTrois1?1:0,c:enR&&T>=tTrois1&&T<tUn1e?1:0,m:enR&&T>=tUn1e&&T<t2621?1:0}});
    if(!enR){ if(T>=tCombQ) ecrire(c,'?',X0-150,Y0+2.15*TA*1.15,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombQ,.5),CRAIE.jaune); return; }
    const F=[[tSix1,tQuatre1,['6','+','5','=','11'],[tSix1,tPl1a,tCinq1,tOnze1,tOnze1]],[tQuatre1,tTrois1,['4','+','7','+','1','=','12'],[tQuatre1,tPl1b,tSept1,tPl1c,tUn1b,tDouze1,tDouze1]],
      [tTrois1,tUn1e,['3','+','2','+','1','=','6'],[tTrois1,tPl1d,tDeux1a,tPl1e,tUn1d,tSix1b,tSix1b]],[tUn1e,t2621,['1','+','1','=','2'],[tUn1e,tPl1f,tUn1f,tDeux1b,tDeux1b]]];
    for(const [a,b,toks,ts] of F) if(T>=a&&T<b) colonne(c,T,250,620,toks,ts,480,64);
    if(T>=t2621){ for(const col of ['d','c']) haloRet(c,T,X0,Y0,TA,col,.6+.4*Math.sin(T*5)); etiquetteME(c,`${n('2 621')} pavés`,250,620,62,{z:zoom(T,t2621,.45),coul:'#2b8a3e',lueur:1}); }
  }

  function question2(c,T){ const enR=T>=r2;
    if(!enR){ /* deux façons de poser : alignée, décalée */
      if(T>=t2346){ const z=zoom(T,t2346,.4); poseeNA(c,T,380,150,2346,T>=t58?58:'',{taille:92,z}); poseeNA(c,T,380,440,2346,T>=t58?58:'',{taille:92,decalBas:2,z,entetes:false}); }
      if(T>=tLivreQ2&&T<t58) paveNa08PE(c,470,380,70);
      if(T>=tCombQ2){ ecrire(c,'?',475,350,90*zoom(T,tCombQ2,.5),CRAIE.jaune); ecrire(c,'?',475,640,90*zoom(T,tCombQ2+.2,.5),CRAIE.jaune); }
      return; }
    /* la réponse : le 58 se cale sous les dizaines et les unités */
    const X0=400, Y0=170, TA=95, dec=2*(1-douxE(entreE(T,tCinqR2-.2,tHuitR2+.3)));
    poseeNA(c,T,X0,Y0,2346,'',{taille:TA,res:dec<.01?2404:null,tRes:[tQuatreR2b,tCentR2,tQuatreR2a,t2404],
      retenues:T>=tAvecR2?[{col:'d',t:tAvecR2+.2},{col:'c',t:tRetR2}]:[],lueurs:{d:T>=tCinqR2&&T<tHuitR2?1:0,u:T>=tHuitR2&&T<tAvecR2?1:0}});
    { const col=TA*.8; ecrire(c,'5',X0-col-dec*col,Y0+TA*1.15,TA,CRAIE.blanc); ecrire(c,'8',X0-dec*col,Y0+TA*1.15,TA,CRAIE.blanc); }
    if(T>=tAvecR2&&T<t8146){ const L=[[tAvecR2+.2,'6 + 8 = 14',515],[tRetR2,'4 + 5 + 1 = 10',570],[t2404,'3 + 1 = 4',625],[tQuatreR2a,'2 + 0 = 2',680]];
      for(const [t,s,y] of L) if(T>=t) ecrire(c,s,130,y,48*zoom(T,t,.4),CRAIE.blanc,'left'); }
    if(T>=t8146){ c.save(); c.globalAlpha=.75; poseeNA(c,T,X0,520,2346,58,{taille:60,decalBas:2,res:8146,tRes:[t8146,t8146,t8146,t8146],entetes:false,coulRes:CRAIE.faux}); c.restore();
      { const u=entreE(T,tDecale-.2,tDecale+.5); if(u>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(X0-3*48-38,658); c.lineTo(X0-3*48-38+(3*48+76)*Math.min(1,u),658); c.stroke(); } } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      poseeNA(c,T,215,240,1268,1457,{taille:76,res:2725,retenues:[{col:'d',t:0},{col:'c',t:0}],lueurs:{u:T>=tCommA&&T<tDepA?.8:0,d:T>=tDepA?.8:0}});
      [[tPoseA,'unités sous unités',CRAIE.blanc],[tCommA,'je commence par les unités',CRAIE.r0],[tDepA,`plus de 9${NBSP}: je retiens 1`,CRAIE.ret]].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,310,230+k*140,46*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=al){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : la rue en travaux ; Yanis pose des pavés ; deux palettes */
    rueNa08PE(c);
    yanisNa08PE(c,850,700,1.15,{frappe:Math.max(0,Math.sin(T*3.2))});
    if(T>=tYanis0&&T<tLundi0) etiquetteME(c,'Yanis',850,90,60,{z:zoom(T,tYanis0,.45),coul:'#1c7ed6'});
    if(T>=tPaveur0&&T<tLundi0) etiquetteME(c,'paveur',850,190,54,{z:zoom(T,tPaveur0,.45),coul:'#2b8a3e'});
    if(T>=tLundi0){ paletteNa08PE(c,140,695,270,{z:zoom(T,tLundi0,.4)}); etiquetteME(c,'lundi',140,260,54,{z:zoom(T,tLundi0,.45),coul:'#1864ab'}); }
    if(T>=t1268) etiquetteME(c,n('1 268'),140,360,62,{z:zoom(T,t1268,.45),coul:'#c92a2a'});
    if(T>=tMardi0){ paletteNa08PE(c,500,695,270,{z:zoom(T,tMardi0,.4)}); etiquetteME(c,'mardi',500,260,54,{z:zoom(T,tMardi0,.45),coul:'#1864ab'}); }
    if(T>=t1457) etiquetteME(c,n('1 457'),500,360,62,{z:zoom(T,t1457,.45),coul:'#c92a2a'});
    if(T>=tCombien0){ ecrire(c,'+',320,540,120*zoom(T,tCombien0,.4),'#e03131'); etiquetteME(c,'= ?',700,150,90,{z:zoom(T,tCombien0,.5)*(.95+.05*Math.sin(T*4)),coul:'#e03131'}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa(`Combien en tout${NBSP}?`)]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb(`Combien en a‑t‑il${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[n('2 611'),tqa('A'),tqa('deux',2)],[n('2 621'),tqa('B'),tqa('deux',3)],[n('2 511'),tqa('C'),tqa('deux',4)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(`${n('2 621')} pavés`,[t2621,t2621])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[n('8 146'),tqb('A'),tqb('huit')],[n('2 394'),tqb('B'),tqb('deux',2)],[n('2 404'),tqb('C'),tqb('deux',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`${n('2 404')} pavés`,[t2404,t2404])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t2725+.8,'Poser<br>une addition');
  return { clips,FIN,titre:'Les pavés du paveur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,al,re,fi,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=t2725)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
