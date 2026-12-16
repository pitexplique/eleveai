/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 04 : « Les trousses de l'ambulancière »
   (micro entier_diviseurs_communs), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-diviseurs-communs-paysage.json.
   Léa prépare des trousses de secours toutes pareilles : 12 bandes, 18 compresses. Diviseurs de 12 : 1, 2, 3, 4, 6, 12 ; de 18 : 1, 2, 3, 6, 9, 18 ;
   communs (entourés dans les deux listes) : 1, 2, 3, 6 ; le plus grand, 6 : 6 trousses de 2 bandes et 3 compresses.
   Q1 : moins de trousses, sans reste : A 4, B 9, C 3 → C. Q2 : 20 pansements, 30 paires de gants, au plus : A 15, B 10, C 50 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF04P).
   ============================================================ */

/* LÉA, l'ambulancière : pantalon bleu marine, veste blanche et bleue à bandes jaunes, queue de cheval ; ≈ 460 px à s = 1 */
function leaEF04P(c,x,yBas,s=1,{T=0,salue=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#1d2b53'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill(); c.fillStyle='#fcc419'; c.fillRect(-40,-90,80,10);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-50,-24,48,24,8); c.roundRect(2,-24,48,24,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-60,-385,120,205,28); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(-60,-300,120,60);
  c.fillStyle='#fcc419'; c.fillRect(-60,-250,120,10); c.fillStyle='#e03131'; c.fillRect(22,-360,22,8); c.fillRect(29,-367,8,22);
  const b=salue*(.6+.25*Math.sin(T*8));
  c.strokeStyle='#f8f9fa'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-362); c.lineTo(-74,-250); c.stroke();
  c.beginPath(); c.moveTo(56,-362); c.lineTo(56+40*b+20,-250-140*b); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-74,-246,14,0,7); c.arc(76+40*b,-246-140*b,14,0,7); c.fill();
  c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#7a4a1f'; c.beginPath(); c.arc(0,-458,44,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.ellipse(-48,-430,14,40,.4,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-446,5,0,7); c.arc(14,-446,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-428,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une TROUSSE de secours rouge à croix blanche : (x, y) = coin haut gauche */
function trousseEF04P(c,x,y,w,h,lueur=0){ c.save();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-10,y-22,w+20,h+32,16); c.fill(); }
  c.strokeStyle='#7a1d1d'; c.lineWidth=5; c.beginPath(); c.arc(x+w/2,y,w*.18,Math.PI,2*Math.PI); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.stroke();
  c.fillStyle='#fff'; const k=Math.min(w,h)*.16; c.fillRect(x+w/2-k,y+h*.2,2*k,h*.6); c.fillRect(x+w/2-h*.3,y+h/2-k,h*.6,2*k); c.restore(); }
/* Une BANDE roulée (x, y = centre, r) ; une COMPRESSE (x, y = centre, a = côté) */
function bandeEF04P(c,x,y,r){ c.save(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.beginPath(); for(let a=0;a<12;a+=.3){ const rr=r*.15+r*.06*a; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.stroke(); c.restore(); }
function compresseEF04P(c,x,y,a){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-a/2,y-a/2,a,a,4); c.fill(); c.stroke();
  c.strokeStyle='#dee2e6'; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x-a/2+k*a/4,y-a/2+3); c.lineTo(x-a/2+k*a/4,y+a/2-3); c.moveTo(x-a/2+3,y-a/2+k*a/4); c.lineTo(x+a/2-3,y-a/2+k*a/4); c.stroke(); } c.restore(); }
/* Un PANSEMENT (x, y = centre, l = longueur) ; une paire de GANTS bleus (x, y = centre, h) */
function pansementEF04P(c,x,y,l){ c.save(); c.fillStyle='#f3d9a4'; c.strokeStyle='#c9a66b'; c.lineWidth=2; c.beginPath(); c.roundRect(x-l/2,y-l*.18,l,l*.36,l*.18); c.fill(); c.stroke();
  c.fillStyle='#fff3e0'; c.fillRect(x-l*.18,y-l*.13,l*.36,l*.26); c.restore(); }
function gantsEF04P(c,x,y,h){ c.save(); c.fillStyle='#74c0fc'; c.strokeStyle='#1971c2'; c.lineWidth=2;
  for(const dx of [-h*.22,h*.22]){ c.beginPath(); c.roundRect(x+dx-h*.17,y-h*.1,h*.34,h*.5,h*.08); c.fill(); c.stroke();
    for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(x+dx-h*.16+k*h*.085,y-h*.42,h*.07,h*.36,h*.03); c.fill(); } } c.restore(); }
/* Une LISTE « 12 : 1, 2, 3 … » dans un carton : items = [[t, 'texte', tRond?], …] ; un nombre dont tRond est passé est entouré */
function listeEF04P(c,T,t0,pref,items,x,y,taille,{maxW=1200,coul='#212529',coulRond='#2b8a3e',fond='#fff9db',serre=0}={}){ if(T<t0) return; c.save();
  const sR=serre?' ,  ':'  ,  ', sP=serre?', ':',  ';
  const txt=[pref+(serre?'  ':'  '),...items.map((it,i)=>it[1]+(i<items.length-1?(it[2]!=null?sR:sP):''))];
  c.font=`800 ${taille}px "Segoe UI"`; let ws=txt.map(s=>c.measureText(s).width), W=ws.reduce((a,b)=>a+b,0);
  const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=txt.map(s=>c.measureText(s).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.5; c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  txt.forEach((s,i)=>{ const it=i?items[i-1]:null;
    if(!i){ c.fillStyle='#1c7ed6'; c.fillText(s,xx,y+taille*.04); }
    else if(T>=it[0]){ c.fillStyle=coul; c.fillText(s,xx,y+taille*.04);
      if(it[2]!=null&&T>=it[2]){ const wn=c.measureText(it[1]).width; c.strokeStyle=coulRond; c.lineWidth=5; c.beginPath(); c.ellipse(xx+wn/2,y+taille*.02,wn/2+taille*(serre?.15:.22),taille*(serre?.56:.6),0,0,7); c.stroke(); } }
    xx+=ws[i]; }); c.restore(); }
/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleEF04P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette réduite pour tenir dans maxW ; une à plusieurs lignes */
function etiquetteEF04P(c,txt,x,y,taille,o={},maxW=580){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.8; c.restore();
  return etiquetteME(c,txt,x,y,taille*Math.min(1,maxW/w),o); }
function etiquetteLignesEF04P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Une ligne de l'ardoise (gauche), réduite si elle dépasse maxW */
function ligneEF04P(c,T,t,txt,x,y,taille,coul,maxW=1060){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  const k=Math.min(zoom(T,t,.2),maxW/w); ecrire(c,txt,x,y,taille*k,coul,'left'); c.restore(); }

FILMS['diviseurs-communs']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.99,'01-listes':17.35,'02-communs':8.54,'03-plus-grand':7.14,'04-question':19.09,'04b-reponse':13.94,
    '05-question':17.19,'05b-reponse':16.34,'06-appris':10.54,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-listes':1.2,'02-communs':1.2,'03-plus-grand':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,li,co,pg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLea0=m0('Léa'), tAmb0=m0('ambulancière'), tTrousses0=m0('trousses'), tPareilles0=m0('pareilles'), tTable0=m0('table');
  const m1=(w,k=1)=>mot('01-listes',w,k), t12b=m1('Douze'), t18c=m1('dix-huit'), tDivs1=m1('diviseurs'), tCeux=m1('Ceux'),
    L12=[m1('un'),m1('deux',2),m1('trois'),m1('quatre'),m1('six'),m1('douze',3)], L18=[m1('un',2),m1('deux',3),m1('trois',2),m1('six',2),m1('neuf'),m1('dix-huit',3)];
  const m2=(w,k=1)=>mot('02-communs',w,k), tC1=m2('un'), tC2=m2('deux',2), tC3=m2('trois'), tC6=m2('six'), tComm2=m2('communs');
  const m3=(w,k=1)=>mot('03-plus-grand',w,k), tGrand3=m3('grand'), tSix3=m3('six'), tSix3b=m3('six',2), tDeux3=m3('deux'), tTrois3=m3('trois');
  const mq1=(w,k=1)=>mot('04-question',w,k), t12Q=mq1('douze'), t18Q=mq1('dix-huit'), tMoinsQ=mq1('moins'), tResteQ=mq1('reste');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1r=mr1('C'), tTrois1=mr1('Trois'), tListes1=mr1('listes'), tTrois1b=mr1('trois',2), tQuatre1=mr1('quatre'), tSix1=mr1('six'),
    tQ1=mr1('Quatre',2), tPas1=mr1('pas'), tN1=mr1('Neuf'), tPas1b=mr1('pas',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), t20Q=mq2('vingt'), t30Q=mq2('trente'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tDivs2=mr2('diviseurs'), tU2=mr2('un'), tD2=mr2('deux'), tC52=mr2('cinq'), tX2=mr2('dix'), tGrand2=mr2('grand'),
    tX2c=mr2('dix',3), tD2b=mr2('deux',2), tT2=mr2('trois'), tQuinze=mr2('Quinze'), tCr=mr2('C');
  const mA=(w,k=1)=>mot('06-appris',w,k), tEcrisA=mA("J'écris"), tGardeA=mA('garde'), tCommA=mA('communs'), tGrandA=mA('grand');
  const finTitre=tLea0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const liste12=(c,T,y,ronds=[],tt=62,x=540,maxW=1180)=>listeEF04P(c,T,tDivs1,'diviseurs de 12 :',[1,2,3,4,6,12].map((n,i)=>[L12[i],String(n),ronds[i]]),x,y,tt,{maxW});
  const liste18=(c,T,y,ronds=[],tt=62,x=540,maxW=1180)=>listeEF04P(c,T,tCeux,'diviseurs de 18 :',[1,2,3,6,9,18].map((n,i)=>[L18[i],String(n),ronds[i]]),x,y,tt,{maxW});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneEF04P(c,T,tEcrisA,"1. j'écris les diviseurs de chaque nombre",40,140,52,CRAIE.jaune);
      ligneEF04P(c,T,tGardeA,'2. je garde ceux des deux listes :',40,290,52,CRAIE.ok);
      ligneEF04P(c,T,tCommA,'les diviseurs communs',110,385,52,CRAIE.ok);
      ligneEF04P(c,T,tGrandA,'3. le plus grand donne le plus de lots',40,540,52,CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 20 pansements, 30 paires de gants ; réponse : communs 1, 2, 5, 10 ; 10 trousses */
      ardoise(c); const rep=T>=r2;
      if(!rep){ if(T>=t20Q){ etiquetteME(c,'20 pansements',215,70,50,{z:zoom(T,t20Q,.45),coul:BLEU}); for(let k=0;k<20;k++) pansementEF04P(c,-30+(k%10)*52,150+Math.floor(k/10)*44,44); }
        if(T>=t30Q){ etiquetteME(c,'30 paires de gants',215,280,50,{z:zoom(T,t30Q,.45),coul:BLEU}); for(let k=0;k<30;k++) gantsEF04P(c,-30+(k%10)*52,370+Math.floor(k/10)*62,46); }
        if(T>=tCombienQ2) etiquetteEF04P(c,`le plus de trousses possible${NBSP}?`,215,630,44,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1}); }
      else { listeEF04P(c,T,tDivs2,'20 :',[['1',tU2],['2',tD2],['4'],['5',tC52],['10',tX2],['20']].map(([n,tr])=>[tDivs2,n,tr]),215,70,46,{maxW:580,serre:1});
        listeEF04P(c,T,tDivs2,'30 :',[['1',tU2],['2',tD2],['3'],['5',tC52],['6'],['10',tX2],['15'],['30']].map(([n,tr])=>[tDivs2,n,tr]),215,158,46,{maxW:580,serre:1});
        if(T>=tU2) formuleEF04P(c,T,[[tU2,'communs : 1'],[tD2,', 2'],[tC52,', 5'],[tX2,', 10']],215,250,46,{coul:VERT,maxW:580,lueur:T>=tGrand2&&T<tQuinze?1:0});
        if(T>=tX2c) etiquetteLignesEF04P(c,['10 trousses :','2 pansements','et 3 paires de gants'],215,410,40,{z:zoom(T,tX2c,.45),coul:'#212529'});
        if(T>=tQuinze) etiquetteEF04P(c,'✗ A : 15 ne divise pas 20',215,548,38,{z:zoom(T,tQuinze,.45),coul:ROUGE});
        if(T>=tCr) etiquetteEF04P(c,'✗ C : 20 + 30',215,630,38,{z:zoom(T,tCr,.45),coul:ROUGE}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 12 bandes, 18 compresses, moins de trousses ; réponse : 3 trousses */
      ardoise(c); const rep=T>=r1;
      if(!rep){ if(T>=t12Q){ etiquetteME(c,'12 bandes',215,70,50,{z:zoom(T,t12Q,.45),coul:BLEU}); for(let k=0;k<12;k++) bandeEF04P(c,-40+k*44,160,19); }
        if(T>=t18Q){ etiquetteME(c,'18 compresses',215,260,50,{z:zoom(T,t18Q,.45),coul:BLEU}); for(let k=0;k<18;k++) compresseEF04P(c,-30+(k%9)*54,345+Math.floor(k/9)*56,44); }
        if(T>=tMoinsQ) etiquetteEF04P(c,'moins de trousses, sans reste',215,560,44,{z:zoom(T,tMoinsQ,.45),coul:ROSE,lueur:T>=tResteQ?1:0}); }
      else { formuleEF04P(c,T,[[tTrois1,'3'],[tListes1,' : dans les deux listes']],215,70,48,{coul:VERT,maxW:580});
        formuleEF04P(c,T,[[tTrois1b,'12 ÷ 3 = '],[tQuatre1,'4']],100,170,52); formuleEF04P(c,T,[[tTrois1b,'18 ÷ 3 = '],[tSix1,'6']],100,265,52);
        if(T>=tTrois1b) for(let k=0;k<3;k++) trousseEF04P(c,282+k*76,190,64,52);
        if(T>=tQ1) formuleEF04P(c,T,[[tQ1,'✗ A : 18 ÷ 4 = 4, '],[tPas1,'reste 2',ROUGE]],215,420,40,{maxW:580});
        if(T>=tN1) formuleEF04P(c,T,[[tN1,'✗ B : 12 ÷ 9 = 1, '],[tPas1b,'reste 3',ROUGE]],215,510,40,{maxW:580}); }
      tab.maj(); return; }

    if(T>=pg){ /* 03 : le plus grand, 6 : 6 trousses de 2 bandes et 3 compresses */
      ardoise(c);
      if(T>=tGrand3) formuleEF04P(c,T,[[tGrand3,'le plus grand : '],[tSix3,'6',VERT]],300,90,56);
      if(T>=tSix3b) etiquetteME(c,'6 trousses',840,90,56,{z:zoom(T,tSix3b,.45),coul:ORANGE,lueur:1});
      for(let k=0;k<6&&T>=tSix3b;k++){ const x0=-50+k*192; if(T<tSix3b+k*.15) break; trousseEF04P(c,x0,240,170,200);
        c.fillStyle='rgba(255,255,255,.88)'; c.beginPath(); c.roundRect(x0+14,280,142,140,12); c.fill();
        if(T>=tDeux3) for(let i=0;i<2;i++) bandeEF04P(c,x0+50+i*70,315,24);
        if(T>=tTrois3) for(let i=0;i<3;i++) compresseEF04P(c,x0+38+i*47,385,36); }
      formuleEF04P(c,T,[[tDeux3,'12 ÷ 6 = 2']],250,560,62); formuleEF04P(c,T,[[tTrois3,'18 ÷ 6 = 3']],800,560,62);
      tab.maj(); return; }

    if(T>=li){ /* 01-02 : les deux listes ; les communs entourés */
      ardoise(c); const enC=T>=co;
      if(T>=t12b){ etiquetteME(c,'12 bandes',260,90,58,{z:zoom(T,t12b,.45),coul:BLEU}); for(let k=0;k<12;k++) if(T>=t12b+k*.04) bandeEF04P(c,60+k*36,170,16); }
      if(T>=t18c){ etiquetteME(c,'18 compresses',800,90,58,{z:zoom(T,t18c,.45),coul:BLEU}); for(let k=0;k<18;k++) if(T>=t18c+k*.03) compresseEF04P(c,612+(k%9)*44,163+Math.floor(k/9)*35,30); }
      liste12(c,T,280,enC?[tC1,tC2,tC3,null,tC6,null]:[]); liste18(c,T,430,enC?[tC1,tC2,tC3,tC6,null,null]:[]);
      if(enC&&T>=tComm2) etiquetteME(c,'diviseurs communs : 1, 2, 3, 6',540,600,58,{z:zoom(T,tComm2,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* l'accroche : le garage ; Léa, l'ambulance ; les trousses sur la table */
    c.fillStyle='#e9ecef'; c.fillRect(-120,0,1300,720); c.fillStyle='#adb5bd'; c.fillRect(-120,600,1300,120); c.fillStyle='#ced4da'; for(let x=-120;x<1180;x+=160) c.fillRect(x,0,6,600);
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(640,330,500,240,20); c.fill(); c.stroke();
    c.fillStyle='#fcc419'; c.fillRect(640,470,500,20); c.fillStyle='#1c7ed6'; c.fillRect(640,500,500,14); c.fillStyle='#a5d8ff'; c.fillRect(1030,360,90,70);
    c.fillStyle='#e03131'; c.fillRect(840,380,22,70); c.fillRect(816,404,70,22); c.fillStyle='#343a40'; for(const xx of [730,1040]){ c.beginPath(); c.arc(xx,580,36,0,7); c.fill(); } c.restore();
    c.fillStyle='#8a5a2b'; c.fillRect(360,520,250,20); c.fillRect(380,540,14,80); c.fillRect(576,540,14,80);
    for(let k=0;k<3;k++) trousseEF04P(c,372+k*80,476,70,44,T>=tPareilles0&&T<tTable0+1?1:0);
    leaEF04P(c,230,690,1,{T,salue:T<tLea0+1.5?1:0});
    if(T>=tLea0) etiquetteME(c,'Léa',230,110,56,{z:zoom(T,tLea0,.45),coul:BLEU});
    if(T>=tAmb0) etiquetteME(c,'ambulancière',580,110,52,{z:zoom(T,tAmb0,.45),coul:VERT});
    if(T>=tTrousses0) etiquetteME(c,'trousses de secours',890,230,48,{z:zoom(T,tTrousses0,.45),coul:ROUGE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa('Combien peut-elle'),qa(`en faire, sans reste${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb('Combien de trousses'),qb(`identiques, au plus${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[['4',tqa('A'),tqa('quatre')],['9',tqa('B'),tqa('neuf')],['3',tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tC1r,'C !']],
      reponse:[phraseE('3 trousses',[tTrois1b,mr1('trousses')]),phraseE('de 4 bandes',[mr1('de'),tQuatre1,mr1('bandes')]),phraseE('et 6 compresses',[mr1('et'),tSix1,mr1('compresses')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['15',tqb('A'),tqb('quinze')],['10',tqb('B'),tqb('dix')],['50',tqb('C'),tqb('cinquante')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[phraseE('le plus grand : 10',[mr2('Le'),mr2('plus'),tGrand2,tGrand2,mr2('dix',2)]),phraseE(`10 trousses${NBSP}!`,[tX2c,mr2('trousses')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-communs')-.3,'Diviseurs<br>communs');
  return { clips,FIN,titre:"Les trousses de l'ambulancière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,li,co,pg,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tComm2&&T<pg)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
