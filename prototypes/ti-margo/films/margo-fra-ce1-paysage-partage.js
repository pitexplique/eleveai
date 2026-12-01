/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 01 : « La pizza du pizzaïolo » (micro ce1_fraction_partage), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-partage-paysage.json.
   Enzo, le pizzaïolo, partage une pizza entre quatre amis. Coupée n'importe comment : une part énorme, une toute petite (pas juste !).
   Une fraction, c'est un partage en parts ÉGALES : la pizza en 4 parts égales ; chaque ami reçoit 1 part sur 4.
   Questions : la tablette partagée en parts égales → C ; la galette en 6 parts égales → A (six).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp1=' ';
/* Enzo, le pizzaïolo : veste et tablier blancs, foulard rouge, calot blanc, moustache ; (x, yBas) = les pieds (≈ 340 px à s = 1) */
function pizzaioloFp1E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#343a40'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.beginPath(); c.roundRect(-38,-170,76,125,[4,4,18,18]); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-26,-252); c.lineTo(26,-252); c.lineTo(0,-222); c.closePath(); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-336,72,30,[14,14,4,4]); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-290,4,5,0,0,7); c.fill(); }
  c.fillStyle='#3b2314'; c.beginPath(); c.ellipse(-10,-273,12,5,.2,0,7); c.ellipse(10,-273,12,5,-.2,0,7); c.fill();
  c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.arc(0,-266,8,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Le four à bois : un dôme de briques, la bouche rougeoie ; (x, yBas) = le milieu du bas ; w */
function fourFp1E(c,x,yBas,w,T=0){ const h=w*.62;
  c.fillStyle='#ce7a4a'; c.strokeStyle='#8a4a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas); c.ellipse(x,yBas,w/2,h,0,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,74,43,.55)'; c.lineWidth=3; for(let k=1;k<4;k++){ c.beginPath(); c.ellipse(x,yBas,w/2*(1-k*.04),h*k/4.2,0,Math.PI,2*Math.PI); c.stroke(); }
  const k=.75+.25*Math.sin(T*5); c.fillStyle='#2b1a10'; c.beginPath(); c.ellipse(x,yBas,w*.2,h*.42,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle=`rgba(255,146,43,${k})`; c.beginPath(); c.ellipse(x,yBas,w*.16,h*.28*k+h*.06,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(x,yBas,w*.08,h*.14*k+h*.03,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#868e96'; c.fillRect(x-w/2-10,yBas,w+20,18); }
/* Les garnitures d'une part de pizza (pour disquePartsE) : sauce, fromage, rondelles */
function garniPizzaFp1(c,cx,cy,R,a0,da){ c.save(); c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R*.84,a0,a0+da); c.closePath(); c.fillStyle='#e03131'; c.fill();
  c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R*.78,a0,a0+da); c.closePath(); c.fillStyle='#ffe066'; c.fill(); c.restore();
  const n=Math.max(1,Math.round(da/(Math.PI/4))); for(let k=0;k<n;k++){ const am=a0+da*(k+.5)/n, rr=R*(k%2?.38:.6);
    c.fillStyle='#c92a2a'; c.beginPath(); c.arc(cx+Math.cos(am)*rr,cy+Math.sin(am)*rr,R*.075,0,7); c.fill(); }
  /* on refait le chemin de la part : disquePartsE trace son trait de coupe sur le chemin courant */
  c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a0+da); c.closePath(); }
/* Une pizza coupée (ou entière si n = 0) : (x, y) = le centre */
function pizzaFp1E(c,x,y,r,n,{z=1,inegal=null,ecarte=()=>0,pale=0}={}){ if(z<=0) return; c.save(); c.globalAlpha=1-.65*pale;
  if(n===0){ const R=r*Math.min(1.15,z); c.fillStyle='#e8a849'; c.strokeStyle='#a8641c'; c.lineWidth=Math.max(4,R*.045); c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    garniPizzaFp1(c,x,y,R,0,2*Math.PI); }
  else disquePartsE(c,x,y,r,n,0,{fond:'#e8a849',bord:'#5c2d0e',z,inegal,ecarte,garniture:garniPizzaFp1});
  c.restore(); }
/* Une lueur dorée autour d'une part (secteur de a0 sur da) */
function lueurPartFp1(c,x,y,R,a0,da,u=1){ if(u<=0) return; c.strokeStyle=`rgba(255,212,59,${Math.min(1,u)})`; c.lineWidth=12; c.lineJoin='round';
  c.beginPath(); c.moveTo(x,y); c.arc(x,y,R+4,a0,a0+da); c.closePath(); c.stroke(); }
/* Une tablette de chocolat debout, en bandes (proportions P, de bas en haut) : SVG pour la carte */
function svgTabletteFp1(P){ const s=P.reduce((a,b)=>a+b,0); let x=4, r='';
  P.forEach((p,i)=>{ if(i) r+=`<line x1="${x.toFixed(1)}" y1="4" x2="${x.toFixed(1)}" y2="60"/>`; x+=192*p/s; });
  return `<svg width="200" height="64" viewBox="0 0 200 64" style="vertical-align:middle;flex-shrink:0;width:200px;height:64px;min-width:200px"><rect x="4" y="4" width="192" height="56" rx="6" fill="#8d5524" stroke="#3b1f0b" stroke-width="4"/><g stroke="#fff4e6" stroke-width="5">${r}</g></svg>`; }

FILMS['partage']=function(outils){
  const DUR={'00-accroche':10.79,'01-egal':7.44,'02-parts':7.76,'03-une-part':3.155,'04-question':9.26,'04b-reponse':7.6,
    '05-question':12.82,'05b-reponse':4.78,'06-appris':7.06,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-egal':1.2,'02-parts':1.2,'03-une-part':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,eg,pa,up,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .choix svg{width:50px;height:92px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tEnzo0=m0('Enzo'), tPizza0=m0('pizza'), tQuatre0=m0('quatre'), tChacun0=m0('Chacun');
  const m1=(w,n=1)=>mot('01-egal',w,n), tCoupe1=m1('coupe'), tEnorme1=m1('énorme'), tPetite1=m1('petite'), tJuste1=m1('juste');
  const m2=(w,n=1)=>mot('02-parts',w,n), tEgales2=m2('égales'), tPizza2=m2('pizza'), tCoupee2=m2('coupée'), tQuatre2=m2('quatre');
  const m3=(w,n=1)=>mot('03-une-part',w,n), tChaque3=m3('Chaque'), tUne3=m3('une'), tQuatre3=m3('quatre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTab1=mq1('tablette'), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tMeme1=mr1('même'), tTaille1=mr1('taille'), tAutres1=mr1('autres');
  const mq2=(w,n=1)=>mot('05-question',w,n), tGaletteQ2=mq2('galette');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tCompte2=mr2('compte'), tSix2=mr2('six');
  const mA=(w,n=1)=>mot('06-appris',w,n), tEgalesA=mA('égales'), tCompteA=mA('compte'), tCoupeA=mA('coupé');
  const finTitre=tEnzo0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const TAB=[[3,1,1,2],[1,2.6,1],[1,1,1,1]], TX=[85,240,395], TW=120, TH=400, TY=320;
  const Q4=Math.PI/2;

  function pizzeria(c){ c.fillStyle='#fff4e6'; c.fillRect(-170,0,1396,720);
    c.fillStyle='#ffe8cc'; for(let i=-2;i<14;i++) for(let j=0;j<5;j++) if((i+j)%2) c.fillRect(i*90,j*80,90,80);
    c.fillStyle='#c08550'; c.fillRect(-170,560,1396,160); c.fillStyle='#8a5a2b'; c.fillRect(-170,560,1396,14); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : la pizza en 4 parts égales */
      pizzaFp1E(c,528,360,210,4,{z:zz(T,ap)});
      for(let i=0;i<4;i++) if(T>=tCompteA+i*.35) lueurPartFp1(c,528,360,210,-Q4+i*Q4,Q4,1);
      if(T>=tEgalesA) ecrire(c,'parts égales',528,640,76*zz(T,tEgalesA),CRAIE.ok);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la galette en 6 parts égales */
      pizzeria(c);
      disquePartsE(c,240,330,200,6,0,{fond:'#f4c26b',bord:'#8a4a12',z:zz(T,q2+.2)});
      if(T>=r2&&T>=tCompte2) for(let i=0;i<6;i++){ const t=tCompte2+i*.17; if(T<t) continue; const a=-Math.PI/2+(i+.5)*Math.PI/3;
        lueurPartFp1(c,240,330,200,-Math.PI/2+i*Math.PI/3,Math.PI/3,1); ecrire(c,String(i+1),240+Math.cos(a)*125,330+Math.sin(a)*125,60*zz(T,t),'#5c2d0e'); }
      if(T>=r2&&T>=tSix2){ bandeauE(c,240,630,420,100,1); ecrire(c,`6${NBp1}parts égales`,240,632,62*zz(T,tSix2),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois tablettes de chocolat, debout */
      pizzeria(c); const lu=T>=r1&&T>=tC1;
      [tAq1,tBq1,tCq1].forEach((t,i)=>{ if(T<q1+.3) return;
        c.save(); c.globalAlpha=lu&&i!==2?.35:1;
        bandePartsE(c,TX[i],TY,TW,TH,TAB[i].length,0,{fond:'#8d5524',bord:'#fff4e6',vertical:true,inegal:TAB[i],z:zz(T,q1+.3+i*.15),lueur:lu&&i===2?1:0,rayon:8});
        c.restore(); if(T>=t) rondNombreE(c,'ABC'[i],TX[i],610,50,{z:zz(T,t),coul:lu&&i===2?CRAIE.ok:CRAIE.jaune}); });
      if(lu&&T>=tMeme1){ /* un gabarit d'une part glisse sur les 4 parts : même taille */
        const u=entreE(T,tMeme1,tMeme1+1.6), k=Math.min(3,Math.floor(u*4)), h=TH/4;
        c.strokeStyle='#ffd43b'; c.lineWidth=9; c.setLineDash([16,10]); c.strokeRect(TX[2]-TW/2-10,TY+TH/2-(k+1)*h-2,TW+20,h+4); c.setLineDash([]);
        if(T>=tTaille1) ecrire(c,'=',TX[2]+90,TY,90,'#2b8a3e'); }
      tab.maj(); return; }

    if(T>=up){ /* chaque ami reçoit une part sur quatre */
      pizzeria(c); const e=entreE(T,tChaque3,tChaque3+.8);
      pizzaFp1E(c,400,300,200,4,{ecarte:i=>i===0?1.6*e:.0});
      if(T>=tUne3) lueurPartFp1(c,400+Math.cos(-Q4/2)*200*.18*1.6*e,300+Math.sin(-Q4/2)*200*.18*1.6*e,200,-Q4,Q4,1);
      [[665,0],[780,1],[895,2],[1010,3]].forEach(([x,k])=>enfantE(c,x,712,1.4,{k,T,lueur:k===0&&T>=tUne3?1:0}));
      if(T>=tUne3){ bandeauE(c,850,190,330,170,1); ecrire(c,'1 part',850,150,64*zz(T,tUne3),CRAIE.blanc); }
      if(T>=tQuatre3) ecrire(c,'sur 4',850,230,64*zz(T,tQuatre3),CRAIE.jaune);
      tab.maj(); return; }

    if(T>=pa){ /* une fraction : un partage en parts égales ; la pizza en 4 parts égales */
      pizzeria(c);
      if(T<tCoupee2) pizzaFp1E(c,528,320,220,0); else pizzaFp1E(c,528,320,220,4,{z:zz(T,tCoupee2)});
      if(T>=tEgales2&&T<tPizza2){ bandeauE(c,528,640,640,100,1); ecrire(c,'des parts égales',528,642,64,CRAIE.ok); }
      if(T>=tQuatre2){ bandeauE(c,528,640,640,100,1); ecrire(c,`4${NBp1}parts égales`,528,642,68*zz(T,tQuatre2),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=eg){ /* coupée n'importe comment : une part énorme, une toute petite */
      pizzeria(c); const INEG=[200,40,70,50], R=220, X=528, Y=330;
      pizzaFp1E(c,X,Y,R,4,{z:zz(T,tCoupe1),inegal:INEG});
      if(T>=tEnorme1){ lueurPartFp1(c,X,Y,R,-Math.PI/2,200*Math.PI/180,1); ecrire(c,'énorme',X-370,Y+40,62*zz(T,tEnorme1),'#c92a2a'); }
      if(T>=tPetite1){ lueurPartFp1(c,X,Y,R,(-90+200)*Math.PI/180,40*Math.PI/180,1); ecrire(c,'toute petite',X+40,Y+R+60,58*zz(T,tPetite1),'#c92a2a'); }
      if(T>=tJuste1){ c.save(); c.globalAlpha=.8; croixE(c,X,Y,300,entreE(T,tJuste1,tJuste1+.5)); c.restore(); }
      tab.maj(); return; }

    /* la pizzeria : Enzo, le four, la pizza, quatre amis à table */
    pizzeria(c);
    fourFp1E(c,820,268,340,T);
    if(T>=tEnzo0-.3) pizzaioloFp1E(c,150,705,1.6,{T,tend:T>=tPizza0?1:0});
    if(T>=tPizza0) pizzaFp1E(c,400,330,140,0,{z:zz(T,tPizza0)});
    if(T>=tQuatre0){ [[630,0],[750,1],[870,2],[990,3]].forEach(([x,k],i)=>{ if(T>=tQuatre0+i*.12) enfantE(c,x,712,1.45,{k,T}); });
      rondNombreE(c,'4',810,333,44,{z:zz(T,tQuatre0)}); }
    if(T>=tChacun0) ecrire(c,'pareil !',400,125,64*zz(T,tChacun0),'#2b8a3e');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Quelle tablette est partagée en parts égales ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('En combien de parts égales est coupée cette galette ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  ra('Réponse C !'); const rep1=[ra('Toutes ses parts ont la même taille.')];
  rb('Réponse A !'); const rep2=[rb(`Je compte les parts${NBp1}:`),phraseE(`6${NBp1}parts égales.`,[tSix2,mr2('égales')])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[svgTabletteFp1(TAB[0]),tqa('A'),tqa('A')],[svgTabletteFp1(TAB[1]),tqa('B'),tqa('B')],[svgTabletteFp1(TAB[2]),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['6',tqb('A'),tqb('six')],['3',tqb('B'),tqb('trois')],['7',tqb('C'),tqb('sept')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-parts')-.3,'Partager en<br>parts égales');
  return { clips,FIN,titre:'La pizza du pizzaïolo',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,eg,pa,up,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=eg&&T<pa&&T>=tJuste1)?g.oups():(T>=pa&&T>=tQuatre2)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
