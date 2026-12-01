/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 12 : « Le ruban du charpentier » (micro ce1_entier_droite), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-droite-paysage.json.
   Bastien, le charpentier, mesure une poutre ; son ruban devient une demi-droite graduée de 10 en 10 ;
   placer 70 = 7 sauts de 10 depuis 0 ; un grand ruban de 100 en 100 : le 5e trait, c'est 500.
   Questions : le trait juste après 40 → C (50) ; la flèche qui montre 300 (de 100 en 100) → B.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Bastien, le charpentier : chemise verte, ceinture à outils, crayon sur l'oreille ; (x, yBas) = les pieds (≈ 330 px à s = 1) */
function charpentierEx12E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#e0ac69';
  c.fillStyle='#868e96'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#2f9e44'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(-46,-148,92,22); c.fillStyle='#495057'; c.fillRect(-30,-150,10,40); c.fillStyle='#fcc419'; c.fillRect(12,-146,20,30);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,-294,37,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.save(); c.translate(34,-300); c.rotate(-.5); c.fillStyle='#fcc419'; c.fillRect(-4,-26,9,52); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-4,26); c.lineTo(5,26); c.lineTo(.5,34); c.fill(); c.restore();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-286,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c1d1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une graduation : un ruban jaune (ou une ligne) de x0 à x1, des traits tous les pas px ; ruban : dessin de mètre ruban */
function grad12E(c,x0,y,n,pas,{ruban=false,lw=6,h=26,coul=null}={}){ const x1=x0+n*pas;
  if(ruban){ c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.fillRect(x0-14,y-34,x1-x0+40,68); c.strokeRect(x0-14,y-34,x1-x0+40,68); }
  const k=coul||(ruban?'#212529':CRAIE.blanc);
  c.strokeStyle=k; c.lineWidth=lw; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1+20,y); c.stroke();
  if(!ruban){ c.fillStyle=k; c.beginPath(); c.moveTo(x1+40,y); c.lineTo(x1+16,y-13); c.lineTo(x1+16,y+13); c.closePath(); c.fill(); }
  for(let i=0;i<=n;i++){ c.lineWidth=lw; c.beginPath(); c.moveTo(x0+i*pas,y-h); c.lineTo(x0+i*pas,y+h); c.stroke(); } }
/* Une flèche qui pointe vers le bas, sa pointe en (x, y) */
function flecheBas12E(c,x,y,coul='#e8590c',L=80){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=8; c.beginPath(); c.moveTo(x,y-L); c.lineTo(x,y-20); c.stroke();
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-16,y-26); c.lineTo(x+16,y-26); c.closePath(); c.fill(); }

FILMS['droite']=function(outils){
  const DUR={'00-accroche':11.715,'01-graduations':10.36,'02-placer':7.92,'03-pas':7.535,'04-question':15.545,'04b-reponse':6.98,
    '05-question':12.255,'05b-reponse':6.555,'06-appris':10.245,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-graduations':1.2,'02-placer':1.2,'03-pas':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,gr,pl,pa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBastien0=m0('Bastien'), tPoutre0=m0('poutre'), tRuban0=m0('ruban'), tTraits0=m0('traits'), tZero0=m0('zéro'), tDix0=m0('dix'), tVingt0=m0('vingt'), tTrente0=m0('trente');
  const m1=(w,n=1)=>mot('01-graduations',w,n), tDemi1=m1('demi-droite'), tZero1=m1('zéro'), tTrait1=m1('trait'), tPas1=m1('pas'), tDix1=m1('dix');
  const m2=(w,n=1)=>mot('02-placer',w,n), tSD2=m2('soixante-dix'), tSept2=m2('sept'), tSauts2=m2('sauts'), tZero2=m2('zéro'), tHop2=m2('Hop'), tSD2b=m2('soixante-dix',2);
  const m3=(w,n=1)=>mot('03-pas',w,n), tRuban3=m3('ruban'), tCent3=m3('cent'), tCent3b=m3('cent',2), tCinquieme3=m3('cinquième'), tZero3=m3('zéro'), tCents3=m3('cents');
  const mq1=(w,n=1)=>mot('04-question',w,n), tFlecheQ=mq1('flèche'), tQuaranteQ=mq1('quarante');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tDix1r=mr1('dix'), tCinquante1=mr1('cinquante');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRubanQ2=mq2('ruban'), tCentQ2=mq2('cent'), tAq2=mq2('A'), tBq2=mq2('B'), tCq2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tCent2=mr2('Cent'), tCents2=mr2('cents'), tCents2b=mr2('cents',2), tTroisieme2=mr2('troisième');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPasA=mA('pas'), tUnA=mA('un',2), tDixA=mA('dix',2), tCentA=mA('cent',2), tSautsA=mA('sauts'), tZeroA=mA('zéro');
  const finTitre=tBastien0-.08;

  function atelier(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#d9a066'; c.fillRect(0,640,1056,80);
    c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=4; for(const x of [60,996]){ c.fillRect(x-14,40,28,600); c.strokeRect(x-14,40,28,600); }
    c.beginPath(); c.moveTo(40,60); c.lineTo(528,10); c.lineTo(1016,60); c.lineTo(1016,84); c.lineTo(528,34); c.lineTo(40,84); c.closePath(); c.fill(); c.stroke(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPasA) ecrire(c,'1. je cherche le pas',528,150,70*zoom(T,tPasA,.4),'#ffa94d');
      if(T>=tUnA) ecrire(c,'+1',300,290,76*zoom(T,tUnA,.4),CRAIE.blanc);
      if(T>=tDixA) ecrire(c,'+10',528,290,76*zoom(T,tDixA,.4),CRAIE.blanc);
      if(T>=tCentA) ecrire(c,'+100',770,290,76*zoom(T,tCentA,.4),CRAIE.blanc);
      if(T>=tSautsA) ecrire(c,'2. je compte les sauts',528,460,70*zoom(T,tSautsA,.4),CRAIE.ok);
      if(T>=tZeroA) ecrire(c,'depuis 0',528,570,70*zoom(T,tZeroA,.4),CRAIE.ok);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : de 100 en 100, trois flèches */
      const x0=40, pas=72, y=430, yl=k=>y+(k%2?112:58); grad12E(c,x0,y,6,pas,{lw:8,h:32});
      ecrire(c,'0',x0,yl(0),56,CRAIE.blanc);
      if(T>=tCentQ2) ecrire(c,'100',x0+pas,yl(1),52*zoom(T,tCentQ2,.4),CRAIE.blanc);
      const lab=[[tCent2,'100',1],[tCents2,'200',2],[tCents2b,'300',3]];
      if(T>=r2) lab.forEach(([t,n,k])=>{ if(T>=t){ arcSautE(c,[x0+(k-1)*pas,y-30],[x0+k*pas,y-30],entreE(T,t-.3,t),60,CRAIE.jaune); if(k>1) ecrire(c,n,x0+k*pas,yl(k),52*zoom(T,t,.4),k===3?CRAIE.ok:CRAIE.blanc); } });
      [[tAq2,2],[tBq2,3],[tCq2,4]].forEach(([t,k],i)=>{ if(T<t) return; const lu=i===1&&T>=r2&&T>=tB2; const x=x0+k*pas, yy=y-40-(i%2?110:30);
        if(lu){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.arc(x,yy-110,64,0,7); c.fill(); }
        flecheBas12E(c,x,y-36,lu?'#69db7c':['#ff8787','#74c0fc','#b197fc'][i],y-36-yy+40);
        rondNombreE(c,'ABC'[i],x,yy-100,48,{z:zoom(T,t,.5),coul:lu?CRAIE.ok:CRAIE.jaune}); });
      if(T>=tRubanQ2) ecrire(c,'de 100 en 100',240,66,60*zoom(T,tRubanQ2,.4),'#74c0fc');
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : de 10 en 10, seuls 0 et 40 ; la flèche juste après 40 */
      const x0=40, pas=60, y=430; grad12E(c,x0,y,7,pas,{lw:8,h:32});
      ecrire(c,'0',x0,y+66,64,CRAIE.blanc);
      if(T>=tQuaranteQ) ecrire(c,'40',x0+4*pas,y+66,64*zoom(T,tQuaranteQ,.4),CRAIE.blanc);
      if(T>=tFlecheQ) flecheBas12E(c,x0+5*pas,y-40,'#e8590c',160);
      if(T<r1&&T>=tFlecheQ) rondNombreE(c,'?',x0+5*pas,y-250,58,{z:zoom(T,tFlecheQ,.5)});
      if(T>=r1&&T>=tDix1r){ arcSautE(c,[x0+4*pas,y-30],[x0+5*pas,y-30],entreE(T,tDix1r,tDix1r+.5),70,CRAIE.jaune); ecrire(c,'+10',x0+4.5*pas,y-135,58*zoom(T,tDix1r,.4),CRAIE.jaune); }
      if(T>=r1&&T>=tCinquante1) rondNombreE(c,'50',x0+5*pas,y+135,50,{z:zoom(T,tCinquante1,.5),coul:CRAIE.ok});
      if(T>=r1&&T>=tDix1r) ecrire(c,'de 10 en 10',240,66,60*zoom(T,tDix1r,.4),'#74c0fc');
      tab.maj(); return; }

    if(T>=pa){ /* le grand ruban : de 100 en 100 ; le 5e trait = 500 */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
      const x0=80, pas=88, y=400; grad12E(c,x0,y,10,pas,{lw:6,h:26});
      if(T>=tZero3) ecrire(c,'0',x0,y+66,58,CRAIE.blanc); else ecrire(c,'0',x0,y+66,58,CRAIE.blanc);
      if(T>=tCent3) ecrire(c,'100',x0+pas,y+66,52*zoom(T,tCent3,.4),CRAIE.blanc);
      if(T>=tCent3b) ecrire(c,'de 100 en 100',528,130,70*zoom(T,tCent3b,.4),'#74c0fc');
      if(T>=tCinquieme3) for(let k=0;k<5;k++) arcSautE(c,[x0+k*pas,y-30],[x0+(k+1)*pas,y-30],entreE(T,tCinquieme3+k*.2,tCinquieme3+k*.2+.3),70,CRAIE.jaune);
      if(T>=tCinquieme3+1.1) flecheBas12E(c,x0+5*pas,y-40,'#e8590c',120);
      if(T>=tCents3) rondNombreE(c,'500',x0+5*pas,y+80,50,{z:zoom(T,tCents3,.5),coul:CRAIE.ok});
      tab.maj(); return; }

    if(T>=gr){ /* la demi-droite graduée de 10 en 10 ; placer 70 */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
      const x0=80, pas=88, y=420; grad12E(c,x0,y,10,pas,{lw:6,h:26});
      if(T>=tDemi1&&T<pl) ecrire(c,'demi-droite graduée',528,120,66*zoom(T,tDemi1,.4),CRAIE.blanc);
      if(T>=tZero1||T>=pl) ecrire(c,'0',x0,y+66,58*(T>=pl?1:zoom(T,tZero1,.4)),CRAIE.blanc);
      if(T<pl&&T>=tDix1) for(let k=0;k<10;k++){ arcSautE(c,[x0+k*pas,y-30],[x0+(k+1)*pas,y-30],entreE(T,tDix1+k*.08,tDix1+k*.08+.3),60,CRAIE.jaune);
        if(T>=tDix1+k*.08+.3) ecrire(c,'+10',x0+(k+.5)*pas,y-100,36,CRAIE.jaune); }
      if(T>=pl){
        if(T>=tSept2) ecrire(c,'7 sauts de 10',528,120,66*zoom(T,tSept2,.4),CRAIE.jaune);
        for(let k=0;k<7;k++){ const t0=tHop2-.6+k*.24; if(T>=t0){ arcSautE(c,[x0+k*pas,y-30],[x0+(k+1)*pas,y-30],entreE(T,t0,t0+.24),70,CRAIE.jaune);
          if(T>=t0+.24) ecrire(c,'+10',x0+(k+.5)*pas,y-110,36,CRAIE.jaune); } }
        if(T>=tSD2b){ flecheBas12E(c,x0+7*pas,y-40,'#e8590c',100); rondNombreE(c,'70',x0+7*pas,y+80,50,{z:zoom(T,tSD2b,.5),coul:CRAIE.ok}); } }
      tab.maj(); return; }

    /* l'atelier : la poutre, le ruban de Bastien */
    atelier(c);
    if(T>=tPoutre0-.2){ c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=5; c.fillRect(240,440,780,90); c.strokeRect(240,440,780,90);
      c.strokeStyle='rgba(166,124,46,.5)'; c.lineWidth=3; for(const y of [465,500]){ c.beginPath(); c.moveTo(250,y); c.bezierCurveTo(500,y-10,700,y+12,1010,y); c.stroke(); } }
    if(T>=tRuban0){ const u=entreE(T,tRuban0,tRuban0+1.2), n=Math.max(1,Math.round(8*u)); grad12E(c,280,400,n,90,{ruban:true,lw:4,h:20}); }
    [[tZero0,'0'],[tDix0,'10'],[tVingt0,'20'],[tTrente0,'30']].forEach(([t,n],k)=>{ if(T>=t) ecrire(c,n,280+k*90,350,52*zoom(T,t,.4),'#212529'); });
    if(T>=tBastien0-.3) charpentierEx12E(c,130,660,1.2,{T,tend:T>=tRuban0?1:0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE('La flèche montre le trait juste après 40.',[mq1('La'),tFlecheQ,mq1('montre'),mq1('le'),mq1('trait'),mq1('juste'),mq1('après'),tQuaranteQ]),phraseE('Quel nombre ?',[mq1('Quel'),mq1('nombre'),mq1('nombre')])];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quelle'); const phrase2=[phraseE('Quelle flèche montre 300 ?',[mq2('Quelle'),mq2('flèche'),mq2('montre'),mq2('cents'),mq2('cents')])];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['41',tqa('A'),tqa('un')],['80',tqa('B'),tqa('quatre-vingts')],['50',tqa('C'),tqa('cinquante')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('De 10 en 10 : après 40, 50 !',[mr1('de'),tDix1r,mr1('en'),mr1('dix',2),mr1('dix',2),mr1('Après'),mr1('quarante'),tCinquante1,tCinquante1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['flèche A',tqb('A'),tqb('A')],['flèche B',tqb('B'),tqb('B')],['flèche C',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('100, 200, 300 :',[tCent2,tCents2,tCents2b,tCents2b]),phraseE('le 3e trait après 0.',[mr2('le'),tTroisieme2,mr2('trait'),mr2('après'),mr2('zéro')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-placer')-.3,'La demi-droite<br>graduée');
  return { clips,FIN,titre:'Le ruban du charpentier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,gr,pl,pa,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=pl&&T>=tSD2b&&T<pa)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
