/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 09 : « Les huîtres de l'ostréicultrice » (micro ce2_soustraction_posee), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-soustraction-paysage.json.
   Claire, ostréicultrice : 3 250 huîtres, elle en vend 1 175. 3 250 − 1 175 : 0 − 5 impossible, je casse une dizaine (5 → 4, 0 → 10) : 10 − 5 = 5 ;
   4 − 7 : je casse une centaine (2 → 1, 4 → 14) : 14 − 7 = 7 ; 1 − 1 = 0 ; 3 − 1 = 2 : 2 075.
   Q1 : 602 − 348 ? A 264, B 346, C 254 → C (une centaine puis une dizaine). Q2 : pour vérifier ? A 2 075 + 1 175, B 2 075 − 1 175, C 3 250 + 1 175 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na09P).
   ============================================================ */

/* Une huître : (x, y) = le centre ; r = la taille ; a = l'angle */
function huitreNa09PE(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-r,0); c.quadraticCurveTo(-r*.8,-r*.75,0,-r*.62); c.quadraticCurveTo(r*1.05,-r*.5,r,0); c.quadraticCurveTo(r*.7,r*.6,0,r*.55); c.quadraticCurveTo(-r*.9,r*.5,-r,0); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=Math.max(2,r*.08); c.stroke();
  c.strokeStyle='#ced4da'; c.lineWidth=Math.max(1.5,r*.06); for(let k=1;k<4;k++){ c.beginPath(); c.ellipse(-r*.1,0,r*(.25*k),r*(.15*k),0,-2.4,2.4); c.stroke(); }
  c.restore(); }
/* Une poche d'huîtres (filet) : (x, y) = le centre ; w ; retourne (0 → 1) la soulève */
function pocheNa09PE(c,x,y,w,retourne=0){ c.save(); c.translate(x,y-retourne*40); c.rotate(-retourne*.25);
  c.fillStyle='rgba(43,138,62,.35)'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-w*.18,w,w*.36,10); c.fill(); c.stroke();
  for(let k=0;k<5;k++) huitreNa09PE(c,-w*.38+k*w*.19,0,w*.08,k);
  c.lineWidth=2; for(let k=1;k<8;k++){ c.beginPath(); c.moveTo(-w/2+k*w/8,-w*.18); c.lineTo(-w/2+k*w/8,w*.18); c.stroke(); }
  c.restore(); }
/* CLAIRE, l'ostréicultrice : ciré jaune, salopette, bottes, gants ; leve (0 → 1) lève les bras */
function claireNa09PE(c,x,yBas,s=1,{leve=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-44,-150,38,150,8); c.roundRect(6,-150,38,150,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-300,92,160,16); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-58,-410,116,170,30); c.fill(); c.fillStyle='#2b8a3e'; c.fillRect(-30,-330,60,90);
  const b=leve*70; c.strokeStyle='#fcc419'; c.lineWidth=28; c.lineCap='round';
  c.beginPath(); c.moveTo(-50,-390); c.lineTo(-80,-300-b); c.stroke(); c.beginPath(); c.moveTo(50,-390); c.lineTo(80,-300-b); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.arc(-82,-290-b,18,0,7); c.arc(82,-290-b,18,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-442,28,34); c.beginPath(); c.arc(0,-476,44,0,7); c.fill();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(0,-494,46,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(-42,-462,12,30,.2,0,7); c.ellipse(42,-462,12,30,-.2,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-478,6,0,7); c.arc(15,-478,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-462,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le parc à huîtres à marée basse : ciel, mer au loin, sable mouillé, tables en fer avec leurs poches */
function parcNa09PE(c,T=0,{poches=true}={}){ c.fillStyle='#dbe4ff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#4dabf7'; c.fillRect(-120,230,1300,80); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; for(let k=0;k<8;k++){ const xx=-80+k*160+Math.sin(T+k)*12; c.beginPath(); c.moveTo(xx,260); c.lineTo(xx+60,260); c.stroke(); }
  c.fillStyle='#c9b48a'; c.fillRect(-120,310,1300,460); c.fillStyle='rgba(116,192,252,.35)'; for(let k=0;k<6;k++){ c.beginPath(); c.ellipse(-40+k*220,560+(k%2)*80,90,18,0,0,7); c.fill(); }
  if(poches) for(const [tx,ty,w] of [[60,390,320],[480,420,320]]){ c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(tx,ty); c.lineTo(tx+w,ty); for(const dx of [20,w-20]){ c.moveTo(tx+dx,ty); c.lineTo(tx+dx,ty+70); } c.stroke();
    pocheNa09PE(c,tx+w*.27,ty-20,140); pocheNa09PE(c,tx+w*.73,ty-20,140); } }
/* Un panier d'huîtres (osier) ou une bourriche (bois, couvercle) : (x, yBas) ; w */
function panierNa09PE(c,x,yBas,w,{bourriche=false,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(!bourriche) for(let i=0;i<6;i++) huitreNa09PE(c,-w*.32+(i%3)*w*.32,-w*.5-Math.floor(i/3)*w*.12,w*.15,i);
  c.fillStyle=bourriche?'#e9c46a':'#c08550'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(-w/2,-w*.5); c.lineTo(w/2,-w*.5); c.lineTo(w*.42,0); c.lineTo(-w*.42,0); c.closePath(); c.fill(); c.stroke();
  c.lineWidth=3; for(let j=1;j<4;j++){ c.beginPath(); c.moveTo(-w/2+j*w*.02,-w*.5+j*w*.125); c.lineTo(w/2-j*w*.02,-w*.5+j*w*.125); c.stroke(); }
  if(bourriche){ c.fillStyle='#d4a373'; c.beginPath(); c.roundRect(-w*.54,-w*.6,w*1.08,w*.12,6); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-w*.06,-w*.62,w*.12,w*.62); }
  c.restore(); }

FILMS['soustraction']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.59,'01-poser':9.87,'02-casser':8.32,'03-fin':13.73,'04-question':20.295,'04b-reponse':21.295,
    '05-question':27.78,'05b-reponse':11.89,'06-appris':11.205,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-poser':1,'02-casser':1,'03-fin':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,po,ca,fi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const n=s=>s.replace(' ',NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tClaire0=m0('Claire'), tOstr0=m0('ostréicultrice'), tHuitres0=m0('huîtres'), t3250=m0('trois'), tVend0=m0('vend'), t1175=m0('mille',2), tCombien0=m0('Combien');
  const m1=(w,k=1)=>mot('01-poser',w,k), tPose1=m1('pose'), tUnites1=m1('unités'), tZero1=m1('zéro'), tMoins1=m1('moins'), tCinq1=m1('cinq'), tImp1=m1('Impossible');
  const m2=(w,k=1)=>mot('02-casser',w,k), tCasse2=m2('casse'), tQuatre2=m2('quatre'), tDizaines2=m2('dizaines'), tDix2a=m2('dix'), tDix2b=m2('Dix',2), tMoins2=m2('moins'), tCinq2a=m2('cinq'), tCinq2b=m2('cinq',2);
  const m3=(w,k=1)=>mot('03-fin',w,k), tQuatre3=m3('Quatre'), tMoins3a=m3('moins'), tSept3a=m3('sept'), tCasse3=m3('casse'), tQuat3=m3('quatorze'), tMoins3b=m3('moins',2), tSept3b=m3('sept',2), tSept3c=m3('sept',3),
    tUne3b=m3('Une',2), tMoins3c=m3('moins',3), tUne3c=m3('une',3), tZero3=m3('zéro'), tTrois3=m3('Trois'), tMoins3d=m3('moins',4), tUn3=m3('un'), tDeux3a=m3('deux'), t2075=m3('deux',2), tHuitres3=m3('huîtres');
  const mq1=(w,k=1)=>mot('04-question',w,k), tPanierQ=mq1('panier'), t602=mq1('six'), t348=mq1('trois'), tBourrQ=mq1('bourriches'), tCombQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tDeux1a=mr1('Deux'), tMoins1a=mr1('moins'), tHuit1a=mr1('huit'), tCent1=mr1('centaine'), tDiz1=mr1('dizaine'),
    tDouze1=mr1('Douze'), tMoins1b=mr1('moins',2), tHuit1b=mr1('huit',2), tQuatre1a=mr1('quatre'), tNeuf1=mr1('Neuf'), tMoins1c=mr1('moins',3), tQuatre1b=mr1('quatre',2), tCinq1a=mr1('cinq'),
    tCinq1b=mr1('Cinq',2), tMoins1d=mr1('moins',4), tTrois1a=mr1('trois'), tDeux1b=mr1('deux',2), t254=mr1('Deux',3), t346=mr1('Trois',2), tEnvers1=mr1("l'envers");
  const mq2=(w,k=1)=>mot('05-question',w,k), tVerifQ2=mq2('vérifier'), t3250Q=mq2('trois'), tMoinsQ2=mq2('moins'), t1175Q=mq2('mille',2), tFontQ2=mq2('font'), t2075Q=mq2('deux',2), tQuelQ2=mq2('quel');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tResteR2=mr2('reste'), tPlusR2a=mr2('plus'), tVenduR2=mr2('vendu'), tDepartR2=mr2('départ'), t2075R=mr2('deux'), tPlusR2b=mr2('plus',2), t1175R=mr2('mille',2), t3250R=mr2('trois');
  const mA=(w,k=1)=>mot('06-appris',w,k), tRetA=mA('retourne'), tPetitA=mA('petit'), tVerifA=mA('vérifie');
  const finTitre=tClaire0-.08;

  /* un calcul de colonne dans un bandeau ; faux = « ? » rouge (impossible) */
  const colonne=(c,T,x,y,toks,ts,w,taille=54,faux=false)=>{ bandeauE(c,x,y,w,taille*1.7,1);
    formuleE(c,T,x,y,toks,ts,taille,toks.map((s,k)=>faux?CRAIE.faux:(k===toks.length-1?CRAIE.ok:CRAIE.blanc))); };

  function lecon(c,T){ /* 01 à 03 : 3 250 − 1 175, posée en grand ; les cassages */
    const X0=560, Y0=240, TA=130;
    const casses=[{col:'d',t:tQuatre2,nouveau:'4'},{col:'u',t:tDix2a,nouveau:'10'},{col:'c',t:tCasse3+.2,nouveau:'1'},{col:'d',t:tCasse3+.6,nouveau:'14'}];
    const lu={u:(T>=tUnites1&&T<fi)?1:0, d:(T>=fi&&T<tUne3b)||(T>=tCasse2&&T<tDix2a)?1:0, c:T>=tUne3b&&T<tTrois3?1:0, m:T>=tTrois3&&T<t2075?1:0};
    poseeNA(c,T,X0,Y0,3250,1175,{taille:TA,signe:'−',res:T>=ca?2075:null,tRes:[tCinq2b,tSept3c,tZero3,tDeux3a],casses,lueurs:lu,z:zoom(T,tPose1,.4)});
    const xF=880;
    if(T>=tZero1&&T<ca){ colonne(c,T,xF,170,['0','−','5','?'],[tZero1,tMoins1,tCinq1,tCinq1+.2],340,72,true);
      if(T>=tImp1) etiquetteME(c,'impossible',xF,320,60,{z:zoom(T,tImp1,.45),coul:'#c92a2a'}); }
    if(T>=ca&&T<fi){ if(T>=tCasse2) etiquetteME(c,'je casse une dizaine',xF,170,44,{z:zoom(T,tCasse2,.45),coul:'#e67700'});
      if(T>=tDix2b) colonne(c,T,xF,320,['10','−','5','=','5'],[tDix2b,tMoins2,tCinq2a,tCinq2b,tCinq2b],380,72); }
    if(T>=fi&&T<t2075){
      if(T<tCasse3) colonne(c,T,xF,170,['4','−','7','?'],[tQuatre3,tMoins3a,tSept3a,tSept3a+.2],340,72,true);
      else if(T<tUne3b){ etiquetteME(c,'je casse une centaine',xF,170,42,{z:zoom(T,tCasse3,.45),coul:'#e67700'});
        if(T>=tQuat3) colonne(c,T,xF,320,['14','−','7','=','7'],[tQuat3,tMoins3b,tSept3b,tSept3c,tSept3c],380,72); }
      else if(T<tTrois3) colonne(c,T,xF,170,['1','−','1','=','0'],[tUne3b,tMoins3c,tUne3c,tZero3,tZero3],380,72);
      else colonne(c,T,xF,170,['3','−','1','=','2'],[tTrois3,tMoins3d,tUn3,tDeux3a,tDeux3a],380,72); }
    if(T>=t2075){ for(let i=0;i<7;i++) huitreNa09PE(c,790+(i%4)*64+(i>3?32:0),300+(i>3?66:0),38,i); etiquetteME(c,`${n('2 075')} huîtres`,880,470,62,{z:zoom(T,t2075,.45),coul:'#2b8a3e',lueur:1}); }
    ecrire(c,n('3 250'),50,120,62,CRAIE.jaune); ecrire(c,'vendues',50,225,48,CRAIE.blanc); ecrire(c,n('1 175'),50,290,62,CRAIE.jaune);
  }

  function question1(c,T){ const enR=T>=r1, X0=430, Y0=210, TA=120;
    if(T>=tPanierQ&&!enR){ panierNa09PE(c,5,695,205,{z:zoom(T,tPanierQ,.4)}); if(T>=t602) etiquetteME(c,'602',5,560,58,{z:zoom(T,t602,.45),coul:'#c92a2a'});
      if(T>=tBourrQ){ panierNa09PE(c,228,695,205,{bourriche:true,z:zoom(T,tBourrQ,.4)}); etiquetteME(c,'348',228,560,58,{z:zoom(T,tBourrQ,.45),coul:'#1864ab'}); } }
    if(T>=t602) poseeNA(c,T,X0,Y0,602,T>=t348?348:'',{taille:TA,signe:'−',res:enR?254:null,tRes:[tQuatre1a,tCinq1a,tDeux1b,0],z:zoom(T,t602,.4),
      casses:enR?[{col:'c',t:tCent1,nouveau:'5'},{col:'d',t:tCent1+.35,nouveau:'10'},{col:'d',t:tDiz1,nouveau:'9'},{col:'u',t:tDiz1+.35,nouveau:'12'}]:[],
      lueurs:{u:enR&&T>=tDeux1a&&T<tNeuf1?1:0,d:enR&&T>=tNeuf1&&T<tCinq1b?1:0,c:enR&&T>=tCinq1b&&T<t254?1:0}});
    if(!enR){ if(T>=tCombQ) ecrire(c,'?',X0-80,Y0+2.15*TA*1.15,90*(.92+.08*Math.sin(T*4))*zoom(T,tCombQ,.5),CRAIE.jaune); return; }
    const y=620;
    if(T<tCent1) colonne(c,T,250,y,['2','−','8','?'],[tDeux1a,tMoins1a,tHuit1a,tHuit1a+.2],340,68,true);
    else if(T<tDouze1) etiquetteME(c,T<tDiz1?'je casse une centaine':'puis une dizaine',250,y,46,{z:zoom(T,T<tDiz1?tCent1:tDiz1,.45),coul:'#e67700'});
    else if(T<tNeuf1) colonne(c,T,250,y,['12','−','8','=','4'],[tDouze1,tMoins1b,tHuit1b,tQuatre1a,tQuatre1a],440,66);
    else if(T<tCinq1b) colonne(c,T,250,y,['9','−','4','=','5'],[tNeuf1,tMoins1c,tQuatre1b,tCinq1a,tCinq1a],440,66);
    else if(T<t254) colonne(c,T,250,y,['5','−','3','=','2'],[tCinq1b,tMoins1d,tTrois1a,tDeux1b,tDeux1b],440,66);
    else if(T<t346) etiquetteME(c,'254 huîtres',250,y,62,{z:zoom(T,t254,.45),coul:'#2b8a3e',lueur:1});
    else { ecrire(c,'346 ?',250,y,66,CRAIE.faux); const u=entreE(T,tEnvers1-.2,tEnvers1+.5); if(u>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(150,y+14); c.lineTo(150+200*u,y+14-28*u); c.stroke(); } }
  }

  function question2(c,T){ const enR=T>=r2;
    if(!enR){ claireNa09PE(c,440,700,.9,{leve:0});
      if(T>=t3250Q){ formuleE(c,T,180,120,[n('3 250'),'−',n('1 175')],[t3250Q,tMoinsQ2,t1175Q],76,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
        if(T>=tFontQ2) formuleE(c,T,180,230,['=',n('2 075')],[tFontQ2,t2075Q],76,[CRAIE.jaune,CRAIE.ok]); }
      if(T>=tVerifQ2) etiquetteME(c,`vérifier${NBSP}?`,160,380,60,{z:zoom(T,tVerifQ2,.45),coul:'#c2255c'});
      if(T>=tQuelQ2) ecrire(c,'?',170,540,130*(.92+.08*Math.sin(T*4))*zoom(T,tQuelQ2,.5),CRAIE.jaune);
      return; }
    { const TL=56, toks=[n('3 250'),'−',n('1 175'),'=',n('2 075')], cols=[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc];
      c.save(); c.font=`800 ${TL}px "Segoe UI"`; const w=toks.map(t=>c.measureText(t).width); c.restore(); const g=TL*.32, L=w.reduce((a,b)=>a+b,0)+g*4; let x=213-L/2;
      toks.forEach((t,k)=>{ ecrire(c,t,x,62,TL,cols[k],'left'); x+=w[k]+g; }); }
    /* ce qui reste + ce qui est vendu : les huîtres vendues reviennent dans le parc */
    const p=douxE(entreE(T,tVenduR2,tDepartR2));
    if(T>=tResteR2){ for(let i=0;i<6;i++) huitreNa09PE(c,0+(i%3)*90,180+Math.floor(i/3)*80,46,(i%3-1)*.25); etiquetteME(c,'ce qui reste',90,330,44,{z:zoom(T,tResteR2,.45),coul:'#1864ab'}); }
    if(T>=tPlusR2a){ ecrire(c,'+',275,215,90,CRAIE.jaune); const xv=450-(450-380)*p;
      for(let i=0;i<4;i++) huitreNa09PE(c,xv-45+(i%2)*90,180+Math.floor(i/2)*80,46,(i%2-.5)*.4); }
    if(T>=tVenduR2) etiquetteME(c,'ce qui est vendu',318,405,42,{z:zoom(T,tVenduR2,.45),coul:'#e67700'});
    if(T>=tDepartR2&&T<t2075R+.01) etiquetteME(c,'= le départ',215,500,52,{z:zoom(T,tDepartR2,.45),coul:'#2b8a3e',lueur:1});
    if(T>=t2075R){ formuleE(c,T,215,515,[n('2 075'),'+',n('1 175')],[t2075R,tPlusR2b,t1175R],74,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      if(T>=t3250R) formuleE(c,T,215,620,['=',n('3 250')],[t3250R,t3250R],74,[CRAIE.jaune,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tRetA,'je ne retourne jamais une colonne',CRAIE.blanc],[tPetitA,`trop petit${NBSP}: je casse une dizaine`,CRAIE.ret],[tVerifA,'je vérifie avec une addition',CRAIE.ok]].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,230+k*150,56*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=po){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : le parc à huîtres à marée basse ; Claire retourne une poche */
    parcNa09PE(c,T);
    claireNa09PE(c,860,700,1,{leve:.5+.5*Math.sin(T*2.4)}); pocheNa09PE(c,860,330-28*Math.sin(T*2.4),180,.5+.5*Math.sin(T*2.4));
    if(T>=tClaire0&&T<tHuitres0+1) etiquetteME(c,'Claire',860,90,54,{z:zoom(T,tClaire0,.45),coul:'#1c7ed6'});
    if(T>=tOstr0&&T<t3250) etiquetteME(c,'ostréicultrice',400,110,48,{z:zoom(T,tOstr0,.45),coul:'#2b8a3e'});
    if(T>=t3250) etiquetteME(c,`${n('3 250')} huîtres`,280,120,52,{z:zoom(T,t3250,.45),coul:'#c92a2a'});
    if(T>=tVend0){ panierNa09PE(c,560,700,170,{bourriche:true,z:zoom(T,tVend0,.4)}); if(T>=t1175) etiquetteME(c,`vendues${NBSP}: ${n('1 175')}`,560,520,44,{z:zoom(T,t1175,.45),coul:'#1864ab'}); }
    if(T>=tCombien0) etiquetteME(c,`il en reste${NBSP}?`,280,220,46,{z:zoom(T,tCombien0,.45),coul:'#e03131'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa(`Combien en reste-t-il${NBSP}?`)]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Pour vérifier,')]; qb.jusque('quel'); phrase2.push(qb(`quel calcul fait Claire${NBSP}?`)); qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['264',tqa('A'),tqa('deux',2)],['346',tqa('B'),tqa('trois',2)],['254',tqa('C'),tqa('deux',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('254 huîtres',[t254,t254])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`${n('2 075')} + ${n('1 175')}`,tqb('A'),tqb('deux',3)],[`${n('2 075')} − ${n('1 175')}`,tqb('B'),tqb('deux',4)],[`${n('3 250')} + ${n('1 175')}`,tqb('C'),tqb('trois',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`${n('2 075')} + ${n('1 175')} = ${n('3 250')}`,[t2075R,tPlusR2b,t1175R,t3250R,t3250R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuat3+.6,'Poser<br>une soustraction');
  return { clips,FIN,titre:`Les huîtres de l'ostréicultrice`,ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,po,ca,fi,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=t2075)?g.fier():(T>=tImp1&&T<ca?g.reflechit():g.montre());
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
