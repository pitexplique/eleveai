/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 13 : « Les autocollants partagés » (micro cp_calcul_moitie), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-moitie-paysage.json.
   10 autocollants étoiles partagés « un pour moi, un pour toi » : 5 chacun ; la moitié de 10, c'est 5 ; 5 + 5 = 10.
   Questions : 8 poissons dans deux bocaux → A (4) ; la moitié de 40 → B (20). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un autocollant étoile : (x, y) = le centre, r = le rayon */
function etoileE_moi(c,x,y,r,coul='#fcc419',{z=1,lueur=0,a=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  c.save(); c.translate(x,y); c.rotate(a);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,0,r*1.45,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,r*1.08,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=Math.max(2,r*.07); c.beginPath();
  for(let k=0;k<10;k++){ const rr=k%2?r*.45:r*.95, t=-Math.PI/2+k*Math.PI/5; c.lineTo(Math.cos(t)*rr,Math.sin(t)*rr); }
  c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(-r*.18,-r*.22,r*.12,0,7); c.fill(); c.restore(); }
/* Un bocal de verre vide (avec de l'eau) : (x, yBas) = le milieu du bas ; w, h = la taille */
function bocalEauE_moi(c,x,yBas,w,h,{lueur=0}={}){ const y0=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x-w/2-18,y0-18,w+36,h+36,40); c.fill(); }
  c.fillStyle='rgba(116,192,252,.45)'; c.beginPath(); c.roundRect(x-w/2+6,y0+h*.18,w-12,h*.82-6,24); c.fill();
  c.strokeStyle='#e7f5ff'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y0,w,h,30); c.stroke();
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2+18,y0+30); c.lineTo(x-w/2+18,yBas-30); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(x-w/2-10,yBas,w+20,14); }

FILMS['moitie']=function(outils){
  const DUR={'00-accroche':9.43,'01-partage':4.89,'02-moitie':5.245,'03-double':5.33,'04-question':16.84,'04b-reponse':7.05,
    '05-question':11.675,'05b-reponse':10.025,'06-appris':6.91,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-partage':.6,'02-moitie':1,'03-double':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pa,mo,db,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai=m0("J'ai"), tDix0=m0('dix'), tPartage=m0('partage'), tAmie=m0('amie'), tPareil=m0('pareil'), tCombien0=m0('Combien');
  const mp=(w,n=1)=>mot('01-partage',w,n), tMoi1=mp('moi'), tToi1=mp('toi'), tMoi2=mp('moi',2), tToi2=mp('toi',2);
  const mm=(w,n=1)=>mot('02-moitie',w,n), tCinqM=mm('cinq'), tMoitie=mm('moitié'), tDixM=mm('dix'), tCinqM2=mm('cinq',2);
  const md=(w,n=1)=>mot('03-double',w,n), tDoubles=md('doubles'), tC1=md('Cinq'), tPl=md('plus'), tC2=md('cinq',2), tDixD=md('dix');
  const mq1=(w,n=1)=>mot('04-question',w,n), tHuitQ=mq1('Huit'), tBocaux=mq1('bocaux'), tPareilQ=mq1('pareil'), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tQ4=mr1('Quatre'), tP4=mr1('plus'), tQ4b=mr1('quatre',2), tH8=mr1('huit'), tMo1=mr1('moitié'), tQ4c=mr1('quatre',3);
  const mq2=(w,n=1)=>mot('05-question',w,n), tMoitieQ=mq2('moitié'), tQuaranteQ=mq2('quarante');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tQd=mr2('Quatre'), tDeux=mr2('deux'), tV1=mr2('Vingt'), tPl2=mr2('plus'), tV2=mr2('vingt',2), tQr=mr2('quarante'), tMo2=mr2('moitié'), tV3=mr2('vingt',3);
  const mA=(w,n=1)=>mot('06-appris',w,n), tPartager=mA('partager'), tCherche=mA('cherche');
  const finTitre=tJai-.08;

  /* ---- les autocollants : 10 en ligne, puis un pour moi (à gauche), un pour toi (à droite) ---- */
  const COULS=['#fcc419','#ff8787','#74c0fc','#8ce99a','#e599f7'];
  const LIGNE=[...Array(10)].map((_,i)=>[528+(i-4.5)*96,410]);
  /* les instants des 10 passages : les 4 dits, puis les 6 autres plus vite */
  const TP=[tMoi1,tToi1,tMoi2,tToi2]; for(let k=4;k<10;k++) TP.push(tToi2+(k-3)*.3);
  const TAS=[[250,0],[806,0]], placeTas=rang=>{ const lig=rang<3?0:1, col=lig?rang-3:rang; return [lig?(col-.5)*104:(col-1)*104, lig?96:0]; };
  const DEST=LIGNE.map((_,i)=>{ const k=i%2, rang=Math.floor(i/2), [dx,dy]=placeTas(rang); return [TAS[k][0]+dx,518+dy]; });
  const mel=(a,b,p)=>a+(b-a)*p;

  function piece(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
    c.fillStyle='#ffd8a8'; c.fillRect(0,0,1056,24);
    /* la table */
    /* l'amie, de l'autre côté de la table (on la voit jusqu'à la taille) */
    enfantE(c,960,500,1.8,{k:1,lueur:0});
    c.fillStyle='#c08552'; c.fillRect(0,340,1056,380); c.fillStyle='#a0693c'; c.fillRect(0,340,1056,16); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=ap+.2) ecrire(c,'la moitié',528,130,80*zoom(T,ap+.2,.4),CRAIE.jaune);
      if(T>=tPartager-.3) ecrire(c,'1. deux parts pareilles',528,300,68*zoom(T,tPartager-.3,.4),CRAIE.blanc);
      if(T>=tCherche-.3) ecrire(c,'2. je cherche le double',528,450,68*zoom(T,tCherche-.3,.4),CRAIE.blanc);
      if(T>=tCherche+.6) formuleE(c,T,528,590,['5','+','5','=','10'],[tCherche+.6,tCherche+.6,tCherche+.6,tCherche+.9,tCherche+.9],76,[CRAIE.r0,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T>=q2){ /* 4 barres de dix ; la moitié de 40 ? puis 2 et 2 */
      const p=T>=r2?douxE(Math.min(1,Math.max(0,(T-tDeux+.2)/.9))):0;
      const X0=[140,200,260,320], X1=[70,130,330,390];
      for(let i=0;i<4;i++){ const lu=T>=r2&&((i<2&&T>=tV1&&T<tV1+.7)||(i>=2&&T>=tV2&&T<tV2+.7)||(T>=tMo2&&T<tV3+.7&&i<2))?.6:0;
        barreDixE(c,mel(X0[i],X1[i],p),560,44,zoom(T,q2+.3+i*.12,.4),lu); }
      if(T<r2){ if(T>=q2+.6) rondNombreE(c,'40',230,615,44,{z:zoom(T,q2+.6,.5)});
        if(T>=tMoitieQ){ bandeauE(c,240,72,440,96,1); ecrire(c,'moitié de 40 ?',240,74,60*zoom(T,tQuaranteQ,.4),CRAIE.jaune); } }
      else {
        if(T>=tDeux){ rondNombreE(c,'20',100,598,36,{z:zoom(T,tDeux+.6,.5)}); rondNombreE(c,'20',360,598,36,{z:zoom(T,tDeux+.8,.5)}); }
        if(T>=tV1){ bandeauE(c,240,682,440,76,entreE(T,tV1-.25,tV1)); formuleE(c,T,240,682,['20','+','20','=','40'],[tV1,tPl2,tV2,tQr,tQr],70); }
        if(T>=tMo2){ bandeauE(c,240,72,480,100,entreE(T,tMo2-.25,tMo2)); formuleE(c,T,240,74,['moitié de 40','=','20'],[tMo2,tV3,tV3],60,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
      }
      tab.maj(); return; }
    if(T>=q1){ /* 8 poissons rouges, deux bocaux vides */
      c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#c08552'; c.fillRect(0,600,1056,120);
      const p=T>=r1?douxE(Math.min(1,Math.max(0,(T-r1-.2)/1.1))):0;
      const luG=T>=r1&&T>=tQ4&&T<tP4+.4?.6:(T>=tMo1&&T<tQ4c+.7?.5:0), luD=T>=r1&&T>=tQ4b&&T<tH8+.5?.6:(T>=tMo1&&T<tQ4c+.7?.5:0);
      bocalEauE_moi(c,120,600,210,270,{lueur:luG}); bocalEauE_moi(c,350,600,210,270,{lueur:luD});
      for(let i=0;i<8;i++){ const k=i<4?0:1, j=i%4;
        const x0=60+(i%4)*110+(i>=4?30:0), y0=i<4?130:225;
        const x1=(k?350:120)+(j%2?48:-48), y1=420+Math.floor(j/2)*95;
        const x=mel(x0,x1,p), y=mel(y0,y1,p)+Math.sin(T*2+i)*4;
        poissonE(c,x,y,96,'#ff6b3d',{dir:j%2?-1:1,z:zoom(T,q1+.3+i*.08,.4),T,k:i}); }
      if(T<r1){ if(T>=tHuitQ) rondNombreE(c,'8',240,50,38,{z:zoom(T,tHuitQ,.5)});
        if(T>=tCombien1){ rondNombreE(c,'?',120,300,40,{z:zoom(T,tCombien1,.5)}); rondNombreE(c,'?',350,300,40,{z:zoom(T,tCombien1+.15,.5)}); } }
      else {
        if(T>=tQ4){ rondNombreE(c,'4',120,290,40,{z:zoom(T,tQ4,.5)}); }
        if(T>=tQ4b){ rondNombreE(c,'4',350,290,40,{z:zoom(T,tQ4b,.5)}); }
        if(T>=tQ4){ bandeauE(c,240,672,420,86,entreE(T,tQ4-.25,tQ4)); formuleE(c,T,240,672,['4','+','4','=','8'],[tQ4,tP4,tQ4b,tH8,tH8],70); }
        if(T>=tMo1){ bandeauE(c,240,80,440,96,entreE(T,tMo1-.25,tMo1)); formuleE(c,T,240,82,['moitié de 8','=','4'],[tMo1,tQ4c,tQ4c],56,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
      }
      tab.maj(); return; }

    /* la chambre, la table, les 10 autocollants */
    piece(c);
    if(T>=pa){ ecrire(c,'moi',TAS[0][0],698,46,'#5c3a1e'); ecrire(c,'toi',TAS[1][0],698,46,'#5c3a1e'); }
    const luG=(T>=tCinqM&&T<tCinqM+.9)||(T>=tC1&&T<tPl)?.6:0, luD=(T>=tCinqM&&T<tCinqM+.9)||(T>=tC2&&T<tDixD)?.6:0;
    LIGNE.forEach(([x0,y0],i)=>{ const t0=tDix0-.5+i*.07; if(T<t0) return;
      const p=douxE(Math.min(1,Math.max(0,(T-TP[i]+.15)/.45))), [x1,y1]=DEST[i];
      const saut=Math.sin(Math.PI*p)*70;
      etoileE_moi(c,mel(x0,x1,p),mel(y0,y1,p)-saut,45,COULS[i%5],{z:zoom(T,t0,.4),lueur:i%2?luD:luG,a:.2*Math.sin(i)}); });
    if(T<pa){
      if(T>=tDix0) rondNombreE(c,'10',528,250,50,{z:zoom(T,tDix0,.5)});
      if(T>=tCombien0){ rondNombreE(c,'?',TAS[0][0],580,50,{z:zoom(T,tCombien0,.5)}); rondNombreE(c,'?',TAS[1][0],580,50,{z:zoom(T,tCombien0+.15,.5)}); }
    }
    if(T>=tCinqM){ rondNombreE(c,'5',TAS[0][0]-195,580,46,{z:zoom(T,tCinqM,.5)}); rondNombreE(c,'5',TAS[1][0]+190,580,46,{z:zoom(T,tCinqM+.15,.5)}); }
    if(T>=tMoitie&&T<db){ bandeauE(c,528,100,640,110,entreE(T,tMoitie-.25,tMoitie)); formuleE(c,T,528,100,['moitié de 10','=','5'],[tMoitie,tCinqM2,tCinqM2],74,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
    if(T>=db){ bandeauE(c,528,100,640,110,entreE(T,tDoubles-.25,tDoubles));
      if(T>=tDoubles&&T<tC1) ecrire(c,'les doubles',528,100,74*zoom(T,tDoubles,.4),CRAIE.jaune);
      if(T>=tC1) formuleE(c,T,528,100,['5','+','5','=','10'],[tC1,tPl,tC2,tDixD,tDixD],88); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de poissons dans chaque bocal ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('La moitié de quarante ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['4',tqa('A'),tqa('quatre')],['6',tqa('B'),tqa('six')],['8',tqa('C'),tqa('huit',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('4 + 4 = 8',[tQ4,tP4,tQ4b,tH8,tH8])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['42',tqb('A'),tqb('quarante-deux')],['20',tqb('B'),tqb('vingt')],['10',tqb('C'),tqb('dix')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('20 + 20 = 40',[tV1,tPl2,tV2,tQr,tQr])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-moitie')-.4,'La moitié<br>de 10 ?');
  return { clips,FIN,titre:'Les autocollants partagés',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pa,mo,db,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tDixD&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
