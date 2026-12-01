/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 02 : « La baguette du boulanger » (micro ce1_fraction_demi), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-demi-paysage.json.
   Samir, le boulanger, coupe une baguette en deux parts égales : chaque part est un demi ; il s'écrit 1 en haut, 2 en bas ;
   deux demis font la baguette entière.
   Questions : le pain dont la part coloriée est un demi → B ; la moitié de 10 croissants → C (cinq).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ⚠ Question 2 : « Samir a dix croissants » : ce « a » compte pour un « A » ; le choix A est le 2e « A ».
   ============================================================ */

const NBp2=' ';
/* Samir, le boulanger : veste blanche, tablier fariné, toque ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function boulangerFp2E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#e9d8a6'; c.beginPath(); c.roundRect(-38,-165,76,120,[4,4,18,18]); c.fill();
  c.fillStyle='rgba(255,255,255,.8)'; for(const [u,v] of [[-18,-140],[12,-120],[-6,-90],[20,-70],[-22,-62]]){ c.beginPath(); c.arc(u,v,6,0,7); c.fill(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-292,37,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-345,64,38,6); c.fill(); c.stroke();
  for(const u of [-22,0,22]){ c.beginPath(); c.arc(u,-352,22,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-268,14,6,0,0,Math.PI); c.fill();
  c.restore(); }
/* Un morceau de baguette couché : (x, y) = le centre, w × h ; lueur ; pris (0 → 1) = la part coloriée */
function morceauFp2(c,x,y,w,h,{lueur=0,pris=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,h/2+14); c.fill(); }
  c.fillStyle='#e8a849'; c.strokeStyle='#7a3e0e'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill();
  if(pris>0){ c.globalAlpha=pris; c.fillStyle='#ff8787'; c.fill(); c.globalAlpha=1; } c.stroke();
  c.strokeStyle='#fff3bf'; c.lineWidth=7; c.lineCap='round'; const n=Math.max(1,Math.round(w/90));
  for(let k=0;k<n;k++){ const xx=x-w/2+(k+.5)*w/n; c.beginPath(); c.moveTo(xx-18,y-h*.18); c.lineTo(xx+18,y+h*.12); c.stroke(); } c.lineCap='butt'; }
/* Un pain debout partagé en bandes (proportions P, de bas en haut), une part coloriée (la 1re, en bas) : (x, y) = le centre */
function painDeboutFp2(c,x,y,w,h,P,{z=1,lueur=0,pale=0}={}){ if(z<=0) return; c.save(); c.globalAlpha=1-.65*pale;
  bandePartsE(c,x,y,w,h,P.length,1,{fond:'#e8a849',bord:'#7a3e0e',coul:'#ff8787',vertical:true,inegal:P,z,lueur,rayon:w/2}); c.restore(); }
function svgPainFp2(P){ const s=P.reduce((a,b)=>a+b,0), h0=72*P[0]/s; let y=0, r='';
  P.forEach((p,i)=>{ const h=72*p/s; if(i) r+=`<line x1="4" y1="${(76-y).toFixed(1)}" x2="40" y2="${(76-y).toFixed(1)}"/>`; y+=h; });
  return `<svg width="44" height="80" viewBox="0 0 44 80" style="vertical-align:middle"><defs><clipPath id="cp${P.join('')}"><rect x="4" y="4" width="36" height="72" rx="18"/></clipPath></defs>`+
    `<g stroke="#7a3e0e" stroke-width="4"><rect x="4" y="4" width="36" height="72" rx="18" fill="#e8a849"/><rect x="4" y="${(76-h0).toFixed(1)}" width="36" height="${h0.toFixed(1)}" fill="#ff8787" stroke="none" clip-path="url(#cp${P.join('')})"/>${r}<rect x="4" y="4" width="36" height="72" rx="18" fill="none"/></g></svg>`; }

FILMS['demi']=function(outils){
  const DUR={'00-accroche':6.46,'01-moitie':5.915,'02-ecrire':6.965,'03-deux-demis':3.165,'04-question':9.48,'04b-reponse':7.985,
    '05-question':15.545,'05b-reponse':7.285,'06-appris':5.775,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moitie':1.2,'02-ecrire':1.2,'03-deux-demis':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mo,ec,dd,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .choix svg{width:50px;height:92px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSamir0=m0('Samir'), tClient0=m0('client'), tMoitie0=m0('moitié'), tBaguette0=m0('baguette');
  const m1=(w,n=1)=>mot('01-moitie',w,n), tCoupe1=m1('coupe'), tDeux1=m1('deux'), tEgales1=m1('égales'), tChaque1=m1('Chaque'), tDemi1=m1('demi');
  const m2=(w,n=1)=>mot('02-ecrire',w,n), tUn2=m2('un',2), tDeux2=m2('deux'), tUne2=m2('Une'), tDeux2b=m2('deux',2);
  const m3=(w,n=1)=>mot('03-deux-demis',w,n), tDeux3=m3('Deux'), tEntiere3=m3('entière');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPainQ1=mq1('pain'), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDemi1r=mr1('demi'), tLeA1=mr1('Le'), tPas1=mr1('pas');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDixQ2=mq2('dix'), tMoitieQ2=mq2('moitié'), tVitrineQ2=mq2('vitrine');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDix2=mr2('dix'), tCinq2=mr2('cinq'), tCinq2b=mr2('cinq',2), tEt2=mr2('et'), tCinq2c=mr2('cinq',3), tDix2b=mr2('dix',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tDemiA=mA('demi'), tDeuxA=mA('Deux'), tToutA=mA('tout');
  const finTitre=tSamir0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const PAINS=[[3,1],[1,1],[1,1,1]], PX=[90,240,390], PW=100, PH=340, PY=380;

  function boulangerie(c){ c.fillStyle='#fff4e6'; c.fillRect(-170,0,1396,720);
    c.fillStyle='#d9a066'; c.fillRect(-170,600,1396,120); c.fillStyle='#8a5a2b'; c.fillRect(-170,600,1396,12); }
  function paniersPains(c){ for(const [x,y] of [[640,250],[860,250]]){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5;
      for(let k=0;k<4;k++) painE(c,x-60+k*40,y-30,200);
      c.beginPath(); c.moveTo(x-120,y-20); c.lineTo(x+120,y-20); c.lineTo(x+95,y+70); c.lineTo(x-95,y+70); c.closePath(); c.fill(); c.stroke(); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      morceauFp2(c,330,300,330,110); morceauFp2(c,700,300,330,110);
      if(T>=tDemiA){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(240,410,180,230,26); c.fill(); fractionE(c,1,2,330,525,80,{coul:CRAIE.ok,z:zz(T,tDemiA)}); }
      if(T>=tDeuxA) ecrire(c,'2 demis',710,480,76*zz(T,tDeuxA),'#ffa94d');
      if(T>=tToutA) ecrire(c,'= 1',710,580,76*zz(T,tToutA),'#ffa94d');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 10 croissants, la moitié en vitrine */
      boulangerie(c);
      c.fillStyle='rgba(165,216,255,.35)'; c.strokeStyle='#4dabf7'; c.lineWidth=6; c.beginPath(); c.roundRect(30,450,420,150,16); c.fill(); c.stroke();
      const g=r2&&T>=r2?douxE(entreE(T,tCinq2-.5,tCinq2+.4)):0;
      for(let j=0;j<2;j++) for(let i=0;i<5;i++){ const t=q2+.2+(j*5+i)*.06; if(T<t) continue;
        const x=70+i*85, y0=j?300:170, y=j===1?y0+(525-y0)*g:y0;
        croissantE(c,x,y,86,{z:zz(T,t),lueur:j===1&&T>=tMoitieQ2&&T<r2?.8:0}); }
      if(T>=tDixQ2&&T<r2) rondNombreE(c,'10',420,90,50,{z:zz(T,tDixQ2)});
      if(T>=r2&&T>=tCinq2) rondNombreE(c,'5',420,380,50,{z:zz(T,tCinq2),coul:CRAIE.ok});
      if(T>=r2&&T>=tCinq2b){ bandeauE(c,240,60,440,90,1);
        ecrire(c,'5',110,62,62,CRAIE.blanc); if(T>=tEt2) ecrire(c,'+',175,62,62,CRAIE.blanc); if(T>=tCinq2c) ecrire(c,'5',240,62,62,CRAIE.blanc);
        if(T>=tDix2b) ecrire(c,'= 10',340,62,62*zz(T,tDix2b),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois pains, une part coloriée sur chacun */
      boulangerie(c); const lu=T>=r1&&T>=tB1, revA=T>=r1&&T>=tLeA1;
      [tAq1,tBq1,tCq1].forEach((t,i)=>{ const tp=q1+.3+i*.15; if(T<tp) return;
        painDeboutFp2(c,PX[i],PY,PW,PH,PAINS[i],{z:zz(T,tp),lueur:lu&&i===1?1:0,pale:lu&&i!==1&&!(i===0&&revA)?1:0});
        if(T>=t) rondNombreE(c,'ABC'[i],PX[i],620,48,{z:zz(T,t),coul:lu&&i===1?CRAIE.ok:CRAIE.jaune}); });
      if(T>=r1&&T>=tDemi1r){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(165,0,150,196,22); c.fill(); fractionE(c,1,2,240,98,64,{coul:CRAIE.ok,z:zz(T,tDemi1r)}); }
      if(revA&&T>=tPas1){ { const u=entreE(T,tPas1,tPas1+.5), a=75; c.lineCap='round'; for(const [w,col] of [[24,'#fff'],[13,'#c92a2a']]){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(PX[0]-a,PY-a); c.lineTo(PX[0]-a+2*a*Math.min(1,u*2),PY-a+2*a*Math.min(1,u*2)); if(u>.5){ const v=(u-.5)*2; c.moveTo(PX[0]+a,PY-a); c.lineTo(PX[0]+a-2*a*v,PY-a+2*a*v); } c.stroke(); } c.lineCap='butt'; } }
      tab.maj(); return; }

    if(T>=dd){ /* deux demis : la baguette entière */
      boulangerie(c); const u=douxE(entreE(T,tDeux3+.2,tEntiere3));
      morceauFp2(c,330+70*u,320,340,110,{lueur:1-u}); morceauFp2(c,730-70*u,320,340,110,{lueur:1-u});
      if(T>=tDeux3) ecrire(c,'2 demis',528,470,76*zz(T,tDeux3),'#c92a2a');
      if(T>=tEntiere3) ecrire(c,'= 1 baguette',528,565,76*zz(T,tEntiere3),'#2b8a3e');
      tab.maj(); return; }

    if(T>=ec){ /* un demi s'écrit : un en haut, deux en bas */
      boulangerie(c);
      morceauFp2(c,240,260,340,110,{lueur:T>=tUne2?1:0,pris:T>=tUne2?.8:0}); morceauFp2(c,240,460,340,110,{lueur:T>=tDeux2b?1:0});
      c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(520,140,340,440,34); c.fill();
      fractionE(c,T>=tUn2?1:null,T>=tDeux2?2:null,690,360,130,{coul:CRAIE.blanc,coulNum:CRAIE.jaune,coulDen:'#74c0fc'});
      if(T>=tUn2) ecrire(c,'en haut',995,282,52*zz(T,tUn2),'#e67700');
      if(T>=tDeux2) ecrire(c,'en bas',995,446,52*zz(T,tDeux2),'#1864ab');
      tab.maj(); return; }

    if(T>=mo){ /* Samir coupe la baguette en deux parts égales */
      boulangerie(c); const e=douxE(entreE(T,tDeux1,tDeux1+.6))*60;
      if(T<tDeux1){ morceauFp2(c,528,320,760,110);
        if(T>=tCoupe1){ c.strokeStyle='#868e96'; c.lineWidth=10; c.beginPath(); c.moveTo(528,180-60*Math.sin(T*6)); c.lineTo(528,250); c.stroke(); } }
      else { morceauFp2(c,338-e,320,380,110,{lueur:T>=tChaque1?1:0}); morceauFp2(c,718+e,320,380,110,{lueur:T>=tChaque1?1:0}); }
      if(T>=tEgales1){ bandeauE(c,528,110,560,100,1); ecrire(c,`2${NBp2}parts égales`,528,112,62*zz(T,tEgales1),CRAIE.ok); }
      if(T>=tDemi1){ ecrire(c,'un demi',278,470,64*zz(T,tDemi1),'#c92a2a'); ecrire(c,'un demi',778,470,64*zz(T,tDemi1),'#c92a2a'); }
      tab.maj(); return; }

    /* la boulangerie : Samir, les paniers de pains, un client */
    boulangerie(c); paniersPains(c);
    if(T>=tSamir0-.3) boulangerFp2E(c,150,700,1.5,{T,tend:T>=tBaguette0?1:0});
    if(T>=tClient0) dameE(c,930,712,1.2,{tend:T>=tBaguette0?1:0,T,robe:'#7950f2'});
    if(T>=tBaguette0) morceauFp2(c,560,470,440,90,{z:1});
    if(T>=tMoitie0) ecrire(c,'la moitié ?',560,580,58*zz(T,tMoitie0),'#c2255c');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Sur quel pain la part coloriée'),qa('est-elle un demi ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[phraseE(`Samir a 10${NBp2}croissants.`,[mq2('Samir'),mq2('a'),tDixQ2]),qb.jusque('Il')('Il en met la moitié en vitrine.'),qb('Combien ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  ra('Réponse B !'); const rep1=[ra(`Deux parts égales${NBp2}:`),ra('chaque part est un demi.')];
  rb('Réponse C !'); const rep2=[phraseE(`La moitié de 10, c'est 5.`,[mr2('La'),mr2('moitié'),mr2('de'),tDix2,mr2("c'est"),tCinq2])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[svgPainFp2(PAINS[0]),tqa('A'),tqa('A')],[svgPainFp2(PAINS[1]),tqa('B'),tqa('B')],[svgPainFp2(PAINS[2]),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      /* ⚠ « Samir a dix » : ce « a » compte pour A ; le choix A est le 2e « A » */
      choix:[['2',tqb('A',2),tqb('deux')],['10',tqb('B'),tqb('dix',2)],['5',tqb('C'),tqb('cinq')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-moitie')-.3,'Un demi');
  return { clips,FIN,titre:'La baguette du boulanger',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mo,ec,dd,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=dd&&T>=tEntiere3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
