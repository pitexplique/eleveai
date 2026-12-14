/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 59 : « Les camions du terrassier » (micro ce2_donnees_probleme), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-donnees-probleme-paysage.json.
   Yanis, terrassier : lundi 8, mardi 6, mercredi 10 camions ; 1 camion = 5 tonnes. Nombres utiles : lundi → 8 et 5 ; 8 × 5 = 40 tonnes.
   Q1 : camions en tout ? A 10, B 24, C 4 → B (8 + 6 = 14, 14 + 10 = 24 ; 10 = un seul jour ; 4 = une soustraction).
   Q2 : tonnes mardi ? A 11, B 50, C 30 → C (6 × 5 = 30 ; 11 = 6 + 5 ; 50 = mercredi, 10 × 5).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd59P.
   ============================================================ */

/* Un tableau (blanc, opaque) : lc = largeurs des colonnes, lh = hauteurs des lignes ; en-tête bleu pâle ; lueurK = cases encadrées */
function tableauDd59PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.85*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd59P(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
function ecrireDd59P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
function ligneDd59PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un camion benne chargé de terre (x, y = le sol, cabine à droite ; s ≈ 1 → 300 px) */
function camionDd59PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#7f5539'; c.beginPath(); c.moveTo(-150,-110); c.quadraticCurveTo(-90,-170,-20,-150); c.quadraticCurveTo(20,-140,40,-110); c.closePath(); c.fill();
  c.fillStyle='#f08c00'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-160,-112); c.lineTo(50,-112); c.lineTo(40,-50); c.lineTo(-150,-50); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-130+k*45,-108); c.lineTo(-130+k*45,-54); c.stroke(); }
  c.fillStyle='#fab005'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(60,-50); c.lineTo(60,-140); c.lineTo(120,-140); c.lineTo(150,-90); c.lineTo(150,-50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(74,-128); c.lineTo(114,-128); c.lineTo(136,-94); c.lineTo(74,-94); c.closePath(); c.fill();
  c.fillStyle='#495057'; c.fillRect(-160,-50,312,16);
  for(const xx of [-110,-50,110]){ c.fillStyle='#212529'; c.beginPath(); c.arc(xx,-18,28,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(xx,-18,11,0,7); c.fill(); }
  c.restore(); }
/* Une petite pelleteuse jaune (x, y = le sol ; s) */
function pelleteuseDd59PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-90,-40,180,40,20); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-70,-130,120,90,10); c.fill(); c.fillStyle='#a5d8ff'; c.fillRect(-56,-118,50,44);
  c.strokeStyle='#fab005'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(40,-100); c.lineTo(130,-170); c.lineTo(190,-80); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(170,-90); c.lineTo(220,-90); c.lineTo(200,-40); c.lineTo(170,-50); c.closePath(); c.fill(); c.restore(); }
/* Le chantier : ciel, tas de terre, piquets et ruban */
function chantierDd59PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-100,0,1220,720); c.fillStyle='#a87c56'; c.fillRect(-100,430,1220,290);
  c.fillStyle='#8b5e3c'; c.beginPath(); c.moveTo(-100,440); c.quadraticCurveTo(80,300,280,440); c.closePath(); c.fill(); c.beginPath(); c.moveTo(560,440); c.quadraticCurveTo(700,340,820,440); c.closePath(); c.fill();
  c.fillStyle='rgba(0,0,0,.12)'; for(let i=0;i<30;i++){ c.beginPath(); c.arc(-80+(i*97)%1180,470+(i*41)%240,6+(i%3)*3,0,7); c.fill(); }
  c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(-100,400); c.lineTo(600,400); c.stroke(); c.fillStyle='#fff'; for(let i=0;i<8;i++) c.fillRect(-80+i*90,394,30,12);
  camionDd59PE(c,140,640,.95); pelleteuseDd59PE(c,470,560,.9); }
/* YANIS, le terrassier : casque, gilet orange à bandes, une pelle */
function yanisDd59PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-48,-40,44,40,8); c.roundRect(4,-40,44,40,8); c.fill();
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-240,34,204,8); c.roundRect(6,-240,34,204,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-58,-430,116,230,26); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-54,-420,108,200,18); c.fill(); c.fillStyle='#e9ecef'; c.fillRect(-54,-330,108,14); c.fillRect(-54,-280,108,14);
  c.strokeStyle='#fd7e14'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-84,-300); c.moveTo(46,-405); c.lineTo(84,-320); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-296,16,0,7); c.arc(86,-316,16,0,7); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.moveTo(96,-420); c.lineTo(96,-120); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(70,-130); c.lineTo(122,-130); c.lineTo(112,-60); c.lineTo(96,-46); c.lineTo(80,-60); c.closePath(); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(0,-506,46,Math.PI,2*Math.PI); c.fill(); c.fillRect(-58,-510,116,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['donnees-probleme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.265,'01-tableau':10.03,'02-utile':8.655,'03-operation':4.88,'04-question':13.775,'04b-reponse':12.765,
    '05-question':12.97,'05b-reponse':13.315,'06-appris':6.84,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.2,'02-utile':1.2,'03-operation':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ta,ut,op,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tYanis0=m0('Yanis'), tTerrassier0=m0('terrassier'), tDeplace0=m0('déplace'), tConstruire0=m0('construire'), tTableau0=m0('tableau'), tCamions0=m0('camions');
  const m1=(w,k=1)=>mot('01-tableau',w,k), tHuit1=m1('huit'), tSix1=m1('six'), tDix1=m1('dix'), tChaque1=m1('chaque'), tCinq1=m1('cinq'), tTonnes1=m1('tonnes');
  const m2=(w,k=1)=>mot('02-utile',w,k), tProbleme2=m2('problème'), tUtiles2=m2('utiles'), tTonnes2=m2('tonnes'), tLundi2=m2('lundi'), tHuit2=m2('huit'), tCinq2=m2('cinq');
  const m3=(w,k=1)=>mot('03-operation',w,k), tHuit3=m3('Huit'), tCamions3=m3('camions'), tCinq3=m3('cinq'), tTonnes3=m3('tonnes'), tFois3=m3('fois'), t40_3=m3('quarante');
  const mq1=(w,k=1)=>mot('04-question',w,k), tToutQ=mq1('tout'), tJoursQ=mq1('jours');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tHuitR=mr1('Huit'), tPlusR=mr1('plus'), tSixR=mr1('six'), t14R=mr1('quatorze'), tPlusR2=mr1('Plus',2), tDixR=mr1('dix'), t24R=mr1('vingt-quatre'),
    tDixR2=mr1('Dix',2), tMercrediR=mr1('mercredi'), tQuatreR=mr1('quatre'), tSoustractionR=mr1('soustraction');
  const mq2=(w,k=1)=>mot('05-question',w,k), tTonnesQ=mq2('tonnes'), tMardiQ=mq2('mardi');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tSixR2=mr2('Six'), tCinqR2=mr2('cinq'), tFoisR2=mr2('fois'), t30R=mr2('trente'), t11R=mr2('Onze'), tPlusR3=mr2('plus'), t50R=mr2('cinquante'), tMercrediR2=mr2('mercredi'), tDixR3=mr2('dix'), tCinqR4=mr2('cinq',4);
  const mA=(w,k=1)=>mot('06-appris',w,k), tUtilesA=mA('utiles'), tChoisisA=mA('choisis'), tOperationA=mA('opération');
  const finTitre=tYanis0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const LIG=[['lundi','8'],['mardi','6'],['mercredi','10']];
  /* leçon : tableau à gauche (x 0 → 440, y 140 → 526) ; questions : (x −60 → 330, y 50 → 386) */
  const TL={x:-80,y:140,lc:[260,210],lh:[86,100,100,100]}, TQ={x:-70,y:40,lc:[240,190],lh:[72,88,88,88]};
  function tableau(c,T,G,{z=1,lL={},lK={},quand=[-1,-1,-1]}={}){ const k0=G.lh[1]/100;
    return tableauDd59PE(c,{...G,z,lueurL:lL,lueurK:lK,cell:(c,ri,k,x,y)=>{
      if(ri===0){ encreDd59P(c,k?'camions':'jour',x,y,40*k0,'#1864ab'); return; }
      if(T<quand[ri-1]) return; const [j,n]=LIG[ri-1]; encreDd59P(c,k?n:j,x,y,(k?78:44)*k0,'#212529'); }}); }
  /* « 1 camion = 5 tonnes » : un camion dessiné + l'égalité */
  function regle(c,x,y,s,{lueur=0,z=1,xc=null,xe=null,te=null}={}){ if(z<=0) return; camionDd59PE(c,xc??x-215*s,y+40*s,.62*s); etiquetteME(c,'1 camion = 5 tonnes',xe??x+120*s,y-10*s,te??50*s,{coul:ROUGE,lueur,z}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tUtilesA) ecrireDd59P(c,'① je cherche les nombres utiles',500,230,64,J,1000);
      if(T>=tChoisisA) ecrireDd59P(c,"② je choisis l'opération",500,380,70,OR,1000);
      if(T>=tOperationA+.4) ecrireDd59P(c,'③ 6 × 5 = 30',500,530,80,OK,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ta){ /* 01 à 03 : le tableau, la règle, les nombres utiles, 8 × 5 = 40 */
      const lL={}, lK={};
      if(T<ut){ [[tHuit1,1],[tSix1,2],[tDix1,3]].forEach(([t,ri])=>{ if(T>=t-.6&&T<t+1) lL[ri]=1; }); }
      else { if(T>=tLundi2) lL[1]=.7; if(T>=tHuit2) lK['1,1']=1; }
      tableau(c,T,TL,{lL,lK,quand:T<ut?[tHuit1-.7,tSix1-.7,tDix1-.9]:[-1,-1,-1]});
      if(T>=tCinq1||T>=ut) regle(c,770,210,1,{xc:525,xe:898,te:46, /* -ql p59d : l'étiquette couvrait l'avant du camion, écartés */ lueur:(T<ut&&T<tTonnes1+1)||(T>=ut&&T>=tCinq2&&T<op)?1:0,z:T<ut?zoom(T,tCinq1,.45):1});
      if(T>=ut&&T<op){ if(T>=tUtiles2) etiquetteME(c,'je cherche les nombres utiles',790,370,42,{z:zoom(T,tUtiles2,.45),coul:VERT});
        if(T>=tTonnes2) etiquetteME(c,`lundi${NBSP}: combien de tonnes${NBSP}?`,790,460,42,{z:zoom(T,tTonnes2,.45),coul:ROSE});
        if(T>=tHuit2) ligneDd59PE(c,T,790,570,[['8',tHuit2,OR],['et',tCinq2,B],['5',tCinq2,OR]],80,400); }
      if(T>=op) ligneDd59PE(c,T,500,630,[['8',tHuit3,B],['camions',tCamions3,B],['×',tFois3,OR],['5',tCinq3,B],['tonnes',tTonnes3,B],['=',t40_3,B],['40',t40_3,OK],['tonnes',t40_3+.3,OK]],64,1040);
      tab.maj(); return; }
    /* l'accroche : le chantier, les camions, Yanis */
    chantierDd59PE(c);
    yanisDd59PE(c,860,700,.95);
    if(T>=tYanis0) etiquetteME(c,'Yanis',860,86,62,{z:zoom(T,tYanis0,.45),coul:BLEU});
    if(T>=tTerrassier0) etiquetteME(c,'terrassier',260,90,60,{z:zoom(T,tTerrassier0,.45),coul:ORANGE});
    if(T>=tDeplace0&&T<tTableau0) etiquetteME(c,'il creuse et déplace la terre',330,220,46,{z:zoom(T,tDeplace0,.45),coul:VERT});
    if(T>=tTableau0){ c.fillStyle=`rgba(33,37,41,${.55*Math.min(1,entreE(T,tTableau0,tTableau0+.3))})`; c.fillRect(-100,0,1220,720);
      etiquetteME(c,'un tableau',400,300,66,{z:zoom(T,tTableau0,.45),coul:BLEU}); if(T>=tCamions0) etiquetteME(c,'les camions de terre',400,420,52,{z:zoom(T,tCamions0,.45),coul:ORANGE}); }
    tab.maj();
  }
  /* Q1 : camions en tout ? 8 + 6 = 14 ; 14 + 10 = 24 ; 10 = un seul jour ; 4 = une soustraction */
  function question1(c,T){ const enR=T>=r1, lL={};
    if(!enR){ if(T>=tToutQ) { lL[1]=.6; lL[2]=.6; lL[3]=.6; } }
    else { if(T>=tHuitR) lL[1]=1; if(T>=tSixR) lL[2]=1; if(T>=tDixR) lL[3]=1; }
    tableau(c,T,TQ,{lL});
    if(!enR){ camionDd59PE(c,280,560,.9); if(T>=tToutQ) etiquetteME(c,`en tout${NBSP}?`,170,640,58,{z:zoom(T,tToutQ,.45),coul:ROSE,lueur:1}); return; }
    camionDd59PE(c,462,330,.42); /* HD p59 : décollé du tableau */
    ligneDd59PE(c,T,205,450,[['8',tHuitR,B],['+',tPlusR,B],['6',tSixR,B],['=',t14R,B],['14',t14R,OR]],64,520);
    if(T>=tPlusR2) ligneDd59PE(c,T,205,525,[['14',tPlusR2,OR],['+',tPlusR2,B],['10',tDixR,B],['=',t24R,B],['24',t24R,OK]],64,520);
    if(T>=tDixR2) ecrireDd59P(c,`✗ 10${NBSP}: un seul jour`,205,605,44,RG,540);
    if(T>=tQuatreR) ecrireDd59P(c,`✗ 4 = 10 − 6`,205,672,44,RG,540);
  }
  /* Q2 : tonnes mardi ? 6 × 5 = 30 ; 11 = 6 + 5 ; 50 = 10 × 5 (mercredi) */
  function question2(c,T){ const enR=T>=r2, lL={}, lK={};
    if(T>=tMardiQ||enR) lL[2]=1; if(enR&&T>=tSixR2) lK['2,1']=1; if(enR&&T>=tMercrediR2) lL[3]=.7;
    tableau(c,T,TQ,{lL,lK});
    regle(c,215,440,.82,{xc:0,xe:322,te:36, /* -ql p59b : l'étiquette ne couvre plus le camion, ≥ 25 px du panneau */ lueur:(!enR&&T>=tTonnesQ)||(enR&&T>=tCinqR2&&T<t30R)?1:0});
    if(!enR){ if(T>=tMardiQ) etiquetteME(c,`mardi${NBSP}: ? tonnes`,200,580,56,{z:zoom(T,tMardiQ,.45),coul:ROSE,lueur:1}); return; }
    ligneDd59PE(c,T,205,540,[['6',tSixR2,B],['×',tFoisR2,OR],['5',tCinqR2,B],['=',t30R,B],['30',t30R,OK],['tonnes',t30R+.3,OK]],64,540);
    if(T>=t11R) ecrireDd59P(c,`✗ 11 = 6 + 5`,205,615,44,RG,540);
    if(T>=t50R) ligneDd59PE(c,T,205,680,[['✗ 50',t50R,RG],[':',t50R,RG],['mercredi,',tMercrediR2,RG],['10 × 5',tDixR3,RG]],44,540);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de camions'),qa('sont partis en tout'),qa(`sur les trois jours${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Combien de tonnes'),qb('de terre sont'),qb(`parties mardi${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['10',tqa('A'),tqa('dix')],['24',tqa('B'),tqa('vingt-quatre')],['4',tqa('C'),tqa('quatre')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('14 + 10 = 24',[tPlusR2,tPlusR2,tDixR,t24R,t24R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['11',tqb('A'),tqb('onze')],['50',tqb('B'),tqb('cinquante')],['30',tqb('C'),tqb('trente')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('6 × 5 = 30',[tSixR2,tFoisR2,tCinqR2,t30R,t30R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t40_3+.8,`Un problème<br>avec un tableau`);
  return { clips,FIN,titre:'Les camions du terrassier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ta,ut,op,q1,r1,q2,r2,ap,f],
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
