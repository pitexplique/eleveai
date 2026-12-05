/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 02 : « Les signes de la grutière » (micro ce1_espace_situer), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-situer-paysage.json.
   Fatou, la grutière (casque blanc, dans la cabine) ; Marc, l'ouvrier au sol (gilet orange, casque jaune), lui fait des signes.
   Repère : le seau à droite de la brouette / la brouette à gauche du seau. Marc FACE à nous : sa droite est de NOTRE côté gauche.
   Questions : Marc lève le bras GAUCHE → je le vois à ma droite (B) ; briques à gauche de la poutre → la poutre est à droite des briques (C).
   Questions et réponses à x < 512 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* Le chantier : ciel, sol de terre, barrière */
function chantierRd2PE(c,{sol=600}={}){ const g=c.createLinearGradient(0,-40,0,sol); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-170,-40,1396,sol+40);
  c.fillStyle='#fff'; for(const [x,y,r] of [[120,80,34],[170,70,44],[220,84,30],[760,60,30],[800,52,40],[845,64,28]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#c9a26b'; c.fillRect(-170,sol,1396,200); c.fillStyle='#a8834f'; c.fillRect(-170,sol,1396,8);
  c.fillStyle='#b08950'; for(let x=-150;x<1230;x+=97){ c.beginPath(); c.ellipse(x,sol+60+(x%3)*18,14,6,0,0,7); c.fill(); } }
/* La grue jaune : mât en treillis à x, flèche horizontale ; la cabine en haut ; une charge pendue au crochet (xc) */
function grueRd2PE(c,x,ySol,haut,{xc=null,descente=0,charge=true,lueurCharge=0,lueurCabine=0}={}){ const yH=ySol-haut, J='#fab005', JF='#e67700';
  c.strokeStyle=JF; c.lineWidth=5; c.fillStyle=J; c.fillRect(x-28,yH,56,haut);
  for(let y=yH;y<ySol;y+=56){ c.beginPath(); c.moveTo(x-28,y); c.lineTo(x+28,y+56); c.moveTo(x+28,y); c.lineTo(x-28,y+56); c.stroke(); }
  c.strokeRect(x-28,yH,56,haut);
  c.fillStyle=J; c.fillRect(x-160,yH-30,780,30); c.strokeRect(x-160,yH-30,780,30);
  for(let k=x-160;k<x+620;k+=40){ c.beginPath(); c.moveTo(k,yH-30); c.lineTo(k+20,yH); c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(x-160,yH-10,70,50);
  /* la cabine, avec Fatou (casque blanc) */
  if(lueurCabine>0){ c.fillStyle=`rgba(255,212,59,${.5*lueurCabine})`; c.beginPath(); c.arc(x+70,yH+42,80,0,7); c.fill(); }
  c.fillStyle=J; c.strokeStyle=JF; c.beginPath(); c.roundRect(x+28,yH,90,84,8); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.fillRect(x+40,yH+12,66,46);
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(x+73,yH+44,15,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x+73,yH+38,17,Math.PI,2*Math.PI); c.fill(); c.fillRect(x+54,yH+36,38,5);
  c.fillStyle='#212529'; c.beginPath(); c.arc(x+68,yH+46,2.5,0,7); c.arc(x+78,yH+46,2.5,0,7); c.fill();
  if(xc==null) return;
  const yCr=yH+90+descente; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(xc,yH); c.lineTo(xc,yCr); c.stroke();
  c.fillStyle='#495057'; c.fillRect(xc-16,yH-4,32,12); c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(xc,yCr+10,10,0,Math.PI); c.stroke();
  if(charge){ c.lineWidth=3; c.beginPath(); c.moveTo(xc,yCr); c.lineTo(xc-60,yCr+50); c.moveTo(xc,yCr); c.lineTo(xc+60,yCr+50); c.stroke(); briquesRd2PE(c,xc,yCr+130,130,{lueur:lueurCharge}); } }
/* Une palette de briques : (x, yBas) = le milieu du bas */
function briquesRd2PE(c,x,yBas,w,{lueur=0}={}){ const b=w/4, h=b*.5;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-16,yBas-h*4-30,w+32,h*4+40,16); c.fill(); }
  c.fillStyle='#a0703f'; c.fillRect(x-w/2-6,yBas-16,w+12,16); c.fillStyle='#7c4a12'; for(const d of [-.45,0,.45]) c.fillRect(x+d*w-8,yBas-16,16,16);
  for(let j=0;j<4;j++) for(let i=0;i<4;i++){ const dx=j%2?b/2:0; if(j%2&&i===3) continue; const bx=x-w/2+i*b+dx, by=yBas-16-(j+1)*h;
    c.fillStyle='#d9480f'; c.fillRect(bx,by,b-3,h-3); c.strokeStyle='#a33a09'; c.lineWidth=2; c.strokeRect(bx,by,b-3,h-3); } }
/* Une poutre en bois, couchée sur deux cales : (x, yBas) = le milieu du bas */
function poutreRd2PE(c,x,yBas,w,{lueur=0}={}){ const h=w*.18;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-16,yBas-h-38,w+32,h+48,16); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(x-w*.38,yBas-22,30,22); c.fillRect(x+w*.38-30,yBas-22,30,22);
  c.fillStyle='#c08552'; c.strokeStyle='#7c4a12'; c.lineWidth=4; c.fillRect(x-w/2,yBas-22-h,w,h); c.strokeRect(x-w/2,yBas-22-h,w,h);
  c.strokeStyle='#a0703f'; c.lineWidth=2; for(const d of [.3,.6]){ c.beginPath(); c.moveTo(x-w/2+8,yBas-22-h*d); c.lineTo(x+w/2-8,yBas-22-h*d); c.stroke(); } }
/* La brouette verte (roue à droite) et le seau gris */
function brouetteRd2PE(c,x,yBas,s,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-70,150,95,0,0,7); c.fill(); }
  c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-130,-90); c.lineTo(80,-60); c.moveTo(-60,-60); c.lineTo(-70,0); c.stroke();
  c.fillStyle='#2f9e44'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.moveTo(-100,-130); c.lineTo(100,-130); c.lineTo(60,-60); c.lineTo(-60,-60); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(80,-28,28,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(80,-28,9,0,7); c.fill(); c.restore(); }
function seauRd2PE(c,x,yBas,s,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-55,90,85,0,0,7); c.fill(); }
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(0,-100,46,Math.PI,2*Math.PI); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-100); c.lineTo(50,-100); c.lineTo(38,0); c.lineTo(-38,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(0,-100,50,10,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* MARC, l'ouvrier, vu de FACE (sa droite est à NOTRE gauche) ou de DOS (dos:true : sa droite est à notre droite).
   leve : 'droite' | 'gauche' | 'deux' | null (le bras levé de Marc) ; lueur : éclaire la main levée ; T fait remuer la main. */
function ouvrierRd2PE(c,x,yBas,s=1,{leve=null,lueur=0,dos=false,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642', ORANGE='#fd7e14';
  /* côté écran d'une main : face → sa droite à gauche (−1) ; dos → sa droite à droite (+1) */
  const cote=m=>(m==='droite'?-1:1)*(dos?-1:1);
  const leves=leve==='deux'?['droite','gauche']:leve?[leve]:[];
  c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-18,36,18,6); c.roundRect(2,-18,36,18,6); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill();
  c.fillStyle=ORANGE; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#f1f3f5'; c.fillRect(-44,-170,88,12); c.fillRect(-44,-140,88,12);
  if(!dos){ c.fillStyle='#868e96'; c.fillRect(-4,-252,8,150); }
  for(const sg of [-1,1]){ const m=leves.find(l=>cote(l)===sg), haut=!!m;
    const wig=haut?Math.sin(T*7)*8:0, main=haut?[sg*86+wig,-372]:[sg*58,-140];
    if(haut&&lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(main[0],main[1],40,0,7); c.fill(); }
    c.strokeStyle=ORANGE; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(sg*38,-232);
    if(haut){ c.lineTo(sg*70,-300); c.lineTo(main[0],main[1]+20); } else { c.lineTo(sg*58,-180); c.lineTo(main[0],main[1]); } c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(main[0],main[1],15,0,7); c.fill(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  if(dos){ c.fillStyle='#212529'; c.beginPath(); c.arc(0,-282,34,.1*Math.PI,.9*Math.PI); c.fill(); }
  else { c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,-284,4,5,0,0,7); c.ellipse(12,-284,4,5,0,0,7); c.fill();
    c.strokeStyle='#6b3410'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(0,-300,38,Math.PI,2*Math.PI); c.fill(); c.stroke(); c.fillRect(-46,-302,92,8);
  c.restore(); }
/* Ti Margo vu de DOS (vert, sac bleu, queue en spirale) ; leve:'droite' lève sa main droite (à notre droite) */
function margoDosRd2PE(c,x,yBas,s=1,{leve=false,lueur=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const V='#7bc043', VF='#4c8c2b';
  c.strokeStyle=VF; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(0,-60); c.quadraticCurveTo(-90,-10,-70,-60); c.arc(-50,-60,20,Math.PI,2.6*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=14; c.stroke();
  c.fillStyle=V; c.fillRect(-26,-80,18,80); c.fillRect(8,-80,18,80);
  c.beginPath(); c.ellipse(0,-130,42,64,0,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-34,-178,68,84,14); c.fill();
  const main=leve?[78+Math.sin(T*7)*6,-250]:[54,-90];
  if(leve&&lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(main[0],main[1],34,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=14; c.beginPath(); c.moveTo(-36,-160); c.lineTo(-54,-90); c.moveTo(36,-160); c.lineTo(main[0],main[1]); c.stroke();
  c.fillStyle=V; c.beginPath(); c.arc(-54,-90,10,0,7); c.arc(main[0],main[1],11,0,7); c.fill();
  c.beginPath(); c.ellipse(0,-222,46,40,0,0,7); c.fill(); c.fillStyle=VF; for(const [dx,dy] of [[-14,-236],[12,-226],[-4,-208],[20,-244]]){ c.beginPath(); c.arc(dx,dy,4,0,7); c.fill(); }
  c.restore(); }

FILMS['situer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.31,'01-repere':9.535,'02-face':7.295,'03-a-sa-place':8.855,'04-question':16.57,'04b-reponse':6.145,
    '05-question':17.535,'05b-reponse':10.555,'06-appris':11.57,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-repere':1.2,'02-face':1.4,'03-a-sa-place':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,fa,pl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local : la zone visible du tableau va de x ≈ −170 à 1226 ; on agrandit (×1,2), les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} body.repRd2 #carte .q{font-size:42px!important;} body.repRd2 #pause{min-height:0;margin:0;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tFatou0=m0('Fatou'), tGrue0=m0('grue'), tCharges0=m0('charges'), tMarc0=m0('Marc'), tSignes0=m0('signes');
  const m1=(w,n=1)=>mot('01-repere',w,n), tRepere1=m1('repère'), tSeau1=m1('seau'), tDroite1=m1('droite'), tBrouette1=m1('brouette'), tEt1=m1('Et'), tGauche1=m1('gauche'), tSeauB1=m1('seau',2);
  const m2=(w,n=1)=>mot('02-face',w,n), tFace2=m2('face'), tLeve2=m2('lève'), tDroite2=m2('droite'), tMais2=m2('Mais'), tGauche2=m2('gauche');
  const m3=(w,n=1)=>mot('03-a-sa-place',w,n), tDroite3=m3('droite'), tPlace3=m3('place'), tTourne3=m3('tourné'), tMains3=m3('mains'), tMeme3=m3('même');
  const mq1=(w,n=1)=>mot('04-question',w,n), tLeveQ1=mq1('lève'), tGaucheQ1=mq1('gauche'), tCoteQ1=mq1('côté');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tTourne1r=mr1('tourné'), tGauche1r=mr1('gauche'), tDroite1r=mr1('droite');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBriquesQ2=mq2('briques'), tGaucheQ2=mq2('gauche'), tPoutreQ2=mq2('poutre'), tOuQ2=mq2('où');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tGauche2r=mr2('gauche'), tAlors2r=mr2('alors'), tDroite2r=mr2('droite'), tRepere2r=mr2('repère'), tChange2r=mr2('change',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tPosA=mA('position'), tSiA=mA('Si'), tChangeA=mA('change',2), tFaceA=mA('face'), tPlaceA=mA('place');
  const finTitre=tFatou0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#e03131';
  const fl=(c,x1,y1,x2,y2,u,coul='#e8590c')=>flecheRD(c,x1,y1,x2,y2,{u,coul,lw:9});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tPosA,'une position : par rapport à un repère',220,CRAIE.blanc],[tChangeA,'je change de repère : le mot change',380,CRAIE.r1],
        [tFaceA,'face à moi : je me mets à sa place',540,CRAIE.ok]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(70,y,13,0,7); c.fill(); ecrire(c,s,100,y,47*Math.min(1,zoom(T,t,.4)),co,'left'); }); /* 04/12 : le zoom ne dépasse plus 1 (la ligne sortait de l'ardoise) */
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : les briques et la poutre */
      chantierRd2PE(c,{sol:600}); const enR=T>=r2;
      briquesRd2PE(c,165,600,220,{z:1,lueur:enR&&T>=tRepere2r?1:(!enR&&T>=tGaucheQ2+.4&&T<tOuQ2?1:0)});
      poutreRd2PE(c,405,600,205,{lueur:enR&&T>=tAlors2r&&T<tRepere2r?1:0});
      if(!enR&&T>=tGaucheQ2) fl(c,340,380,200,380,entreE(T,tGaucheQ2,tGaucheQ2+.3));
      if(!enR&&T>=tOuQ2) rondNombreE(c,'?',405,240,50,{z:zoom(T,tOuQ2,.5),coul:ORANGE});
      if(enR){ if(T>=tGauche2r&&T<tAlors2r){ fl(c,340,380,200,380,1); etiquetteME(c,'à gauche',165,290,44,{coul:ROUGE}); }
        if(T>=tAlors2r){ fl(c,200,380,340,380,entreE(T,tDroite2r,tDroite2r+.3)); if(T>=tDroite2r) etiquetteME(c,'à droite',405,290,44,{z:zoom(T,tDroite2r,.45),coul:BLEU,lueur:1}); }
        if(T>=tRepere2r) ecrire(c,'repère',165,628,40*zoom(T,tRepere2r,.4),'#212529'); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Marc face à moi lève le bras GAUCHE (à notre droite) */
      chantierRd2PE(c,{sol:620}); const enR=T>=r1;
      ouvrierRd2PE(c,170,690,1.42,{leve:T>=tLeveQ1?'gauche':null,lueur:enR&&T>=tGauche1r?1:0,T});
      if(!enR&&T>=tCoteQ1) rondNombreE(c,'?',90,90,46,{z:zoom(T,tCoteQ1,.5),coul:ORANGE});
      if(enR&&T>=tGauche1r) etiquetteME(c,'sa gauche',412,292,44,{z:zoom(T,tGauche1r,.45),coul:ROSE});
      if(enR&&T>=tDroite1r){ etiquetteME(c,'ma droite',400,480,44,{z:zoom(T,tDroite1r,.45),coul:BLEU,lueur:1}); fl(c,290,570,480,570,entreE(T,tDroite1r,tDroite1r+.3),BLEU); }
      tab.maj(); return; }

    if(T>=pl){ /* à sa place : Marc de dos, et moi de dos à côté de lui */
      chantierRd2PE(c,{sol:620});
      ouvrierRd2PE(c,360,690,1.35,{dos:true,leve:T>=tDroite3?'droite':null,lueur:T>=tMains3?1:0,T});
      if(T>=tTourne3-.3) margoDosRd2PE(c,700,680,1.25,{leve:T>=tMains3-.2,lueur:T>=tMains3?1:0,T});
      if(T>=tPlace3) etiquetteME(c,'à sa place',700,80,50,{z:zoom(T,tPlace3,.45),coul:VERT});
      if(T>=tMeme3) etiquetteME(c,'même côté',880,300,46,{z:zoom(T,tMeme3,.45),coul:BLEU,lueur:1});
      tab.maj(); return; }

    if(T>=fa){ /* Marc face à moi lève sa main droite : je la vois à MA gauche */
      chantierRd2PE(c,{sol:620});
      ouvrierRd2PE(c,528,690,1.45,{leve:T>=tLeve2?'droite':null,lueur:T>=tDroite2?1:0,T});
      if(T>=tFace2) etiquetteME(c,'face à moi',830,110,50,{z:zoom(T,tFace2,.45)});
      if(T>=tDroite2) etiquetteME(c,'sa droite',230,90,50,{z:zoom(T,tDroite2,.45),coul:ROSE});
      if(T>=tGauche2){ fl(c,330,640,150,640,entreE(T,tGauche2,tGauche2+.3),BLEU); etiquetteME(c,'ma gauche',240,560,50,{z:zoom(T,tGauche2,.45),coul:BLEU,lueur:1}); }
      tab.maj(); return; }

    if(T>=re){ /* le repère : la brouette et le seau */
      chantierRd2PE(c,{sol:600});
      const rB=T<tEt1, rS=T>=tEt1;
      brouetteRd2PE(c,330,600,1.5,{lueur:(rB&&T>=tRepere1)||(rS&&T>=tGauche1)?1:0});
      seauRd2PE(c,760,600,1.3,{lueur:(rB&&T>=tDroite1)||(rS&&T>=tSeauB1)?1:0});
      if(rB&&T>=tRepere1) ecrire(c,'repère',330,228,46*zoom(T,tRepere1,.4),'#212529');
      if(rB&&T>=tDroite1){ fl(c,500,300,660,300,entreE(T,tDroite1,tDroite1+.3)); etiquetteME(c,'à droite de la brouette',760,150,42,{z:zoom(T,tDroite1,.45),coul:BLEU}); }
      if(rS&&T>=tSeauB1) ecrire(c,'repère',760,228,46*zoom(T,tSeauB1,.4),'#212529');
      if(rS&&T>=tGauche1){ fl(c,660,300,500,300,entreE(T,tGauche1,tGauche1+.3)); etiquetteME(c,'à gauche du seau',330,150,42,{z:zoom(T,tGauche1,.45),coul:ROUGE}); }
      tab.maj(); return; }

    /* le chantier : la grue, Fatou dans la cabine, Marc au sol */
    chantierRd2PE(c,{sol:620});
    const des=60*douxE(entreE(T,tCharges0,tCharges0+2.5));
    grueRd2PE(c,250,620,470,{xc:760,descente:des,lueurCharge:T>=tCharges0&&T<tMarc0?1:0,lueurCabine:T>=tFatou0&&T<tCharges0?1:0});
    if(T>=tMarc0-.3) ouvrierRd2PE(c,520,690,1.05,{leve:T>=tSignes0?'deux':null,T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Marc est face à moi.'),qa('Il lève le bras gauche.'),qa('Je le vois'),qa('de quel côté ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Les briques sont'),qb('à gauche de la poutre.'),qb('Alors, où est la poutre,'),qb('par rapport'),qb('aux briques ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['à ma gauche',apres('04-question','A',q1+tqa('côté'))-q1,tqa('gauche',2)],['à ma droite',tqa('B'),tqa('droite')],['au milieu',tqa('C'),tqa('milieu')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Marc est tourné'),ra('vers moi :'),ra('sa gauche est'),ra('du côté'),ra('de ma droite.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['à gauche<br>des briques',apres('05-question','A',q2+tqb('briques',2))-q2,tqb('briques',3)],['sur les briques',tqb('B'),tqb('briques',4)],['à droite<br>des briques',tqb('C'),tqb('briques',5)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Si les briques sont'),rb('à gauche de la poutre,'),rb('alors la poutre est'),rb('à droite des briques.'),rb('Quand je change'),rb('de repère,'),rb('le mot change.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tGauche2+.6,'Ma droite,<br>ta droite');
  return { clips,FIN,titre:'Les signes de la grutière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,fa,pl,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      { const cl=document.body&&document.body.classList; if(cl&&cl.toggle) cl.toggle('repRd2',T>=r2&&T<ap); } const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
