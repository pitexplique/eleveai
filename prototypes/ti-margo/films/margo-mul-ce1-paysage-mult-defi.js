/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 09 : « Le pique-nique » (micro ce1_multiplication_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-mult-defi-paysage.json.
   3 paquets de 6 yaourts pour 20 enfants : 3 × 6 = 18 ; 18 < 20, il en manque 2 ; un paquet de plus : 4 × 6 = 24, assez !
   Questions : 2 boîtes de 5 gâteaux + 1 boîte de 10 → A (20) ; 6 enfants × 2 ballons, 3 s'envolent → C (9). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleM09p(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un pot de yaourt : (x, yBas) = le milieu du bas ; w la largeur */
function yaourtE09(c,x,yBas,w,{z=1,k=0}={}){ if(z<=0) return; const q=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(q,q);
  const h=w*1.15; c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.42,0); c.lineTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.42,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=['#f06595','#ffd43b','#74c0fc','#8ce99a'][k%4]; c.fillRect(-w*.45,-h*.68,w*.9,h*.34);
  c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(-w*.56,-h-6,w*1.12,10,4); c.fill(); c.stroke(); c.restore(); }
/* Un paquet de 6 yaourts (2 rangées de 3) dans son carton : (x, yBas) ; lueur */
function paquetYaourtsE09(c,x,yBas,{z=1,lueur=0}={}){ if(z<=0) return; const q=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(q,q);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-96,-150,192,170,24); c.fill(); }
  for(let i=0;i<3;i++) yaourtE09(c,-56+i*56,-70,46,{k:i});
  for(let i=0;i<3;i++) yaourtE09(c,-56+i*56,-4,46,{k:i+1});
  c.strokeStyle='#a67c2e'; c.lineWidth=5; c.fillStyle='rgba(233,196,106,.35)'; c.beginPath(); c.roundRect(-88,-136,176,140,12); c.fill(); c.stroke(); c.restore(); }
/* Une boîte de gâteaux ouverte, n gâteaux en ligne (ou 2 rangées de 5 pour 10) : (x0, y) = le haut gauche */
function boiteGateauxE09(c,x0,y,n,{z=1,lueur=0}={}){ if(z<=0) return; const rangs=n>5?2:1, pas=66, w=5*pas+20, h=rangs*72+16;
  c.save(); c.translate(x0+w/2,y+h/2); c.scale(Math.min(1.1,z),Math.min(1.1,z)); c.translate(-(x0+w/2),-(y+h/2));
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x0-12,y-12,w+24,h+24,20); c.fill(); }
  c.fillStyle='#ffc9c9'; c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y,w,h,12); c.fill(); c.stroke();
  for(let i=0;i<n;i++) cookieE(c,x0+10+pas*(i%5+.5),y+8+36+72*Math.floor(i/5),30);
  c.restore(); return w; }

FILMS['mult-defi']=function(outils){
  const DUR={'00-accroche':9.43,'01-calcul':3.295,'02-comparer':4.41,'03-solution':7.19,'04-question':15.385,'04b-reponse':6.655,
    '05-question':16.425,'05b-reponse':6.89,'06-appris':8.975,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-calcul':1,'02-comparer':1,'03-solution':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,cp,so,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPour=m0('Pour'), tTrois0=m0('trois'), tPaquets0=m0('paquets'), tDe0=m0('de'), tSix0=m0('six'), tYaourts0=m0('yaourts'),
    tVingt0=m0('vingt'), tEnfants0=m0('enfants'), tEst=m0('Est-ce'), tAssez0=m0('assez');
  const m1=(w,n=1)=>mot('01-calcul',w,n), tT1=m1('Trois'), tF1=m1('fois'), tS1=m1('six'), t18=m1('dix-huit');
  const m2=(w,n=1)=>mot('02-comparer',w,n), t18b=m2('Dix-huit'), tMoins2=m2('moins'), t20b=m2('vingt'), tIl=m2('Il'), tManque=m2('manque'), tDeux2=m2('deux');
  const m3=(w,n=1)=>mot('03-solution',w,n), tPaquet3=m3('paquet'), tQ3=m3('quatre'), tF3=m3('fois'), tS3=m3('six'), t24=m3('vingt-quatre'), tCette=m3('Cette'), tAssez3=m3('assez');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ=mq1('Deux'), tBoitesQ=mq1('boîtes'), tCinqQ=mq1('cinq'), tUneQ=mq1('une'), tDixQ=mq1('dix'), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tD1=mr1('Deux'), tF1r=mr1('fois'), tC1r=mr1('cinq'), t10r=mr1('dix'), tP1=mr1('Plus'), t10b=mr1('dix',2), t20r=mr1('vingt');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSixQ=mq2('Six'), tDeuxQ2=mq2('deux'), tBallonsQ=mq2('ballons'), tTroisQ=mq2('Trois'), tEnvol=mq2("s'envolent"), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tS2r=mr2('Six'), tF2r=mr2('fois'), tD2r=mr2('deux'), t12=mr2('douze'), t12b=mr2('Douze',2), tM2r=mr2('moins'), tT2r=mr2('trois'), t9=mr2('neuf');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tPour-.08;

  /* l'herbe, la nappe ; 20 enfants en 2 rangées de 10 ; les paquets de yaourts sur la nappe */
  const EX=i=>84+i*92, EY=[350,470], PKX=[200,420,640,860], PKY=660;
  function pre(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,220,1056,500);
    c.strokeStyle='#51cf66'; c.lineWidth=3; for(let k=0;k<40;k++){ const x=(k*131)%1056, y=240+(k*59)%460; c.beginPath(); c.moveTo(x,y); c.lineTo(x-4,y-13); c.moveTo(x+6,y); c.lineTo(x+9,y-12); c.stroke(); }
    nappeE(c,528,610,1000,200); }
  function enfants(c,T,{servis=0,manque=0}){ for(let i=0;i<20;i++){ const j=Math.floor(i/10), x=EX(i%10), y=EY[j], t=tVingt0+j*.2+(i%10)*.03; if(T<t) continue;
      const sansYaourt=i>=servis, lu=manque>0&&i>=18&&sansYaourt?manque:0;
      eleveE(c,x,y,.82,['#ff6b6b','#4dabf7','#51cf66','#fcc419','#cc5de8'][i%5],{z:zoom(T,t,.4),k:i,lueur:lu});
      if(!sansYaourt) yaourtE09(c,x+26,y-36,26,{k:i}); } }
  function paquets(c,T,n,{lu=()=>0}={}){ for(let p=0;p<n;p++){ const t=p<3?tTrois0+p*.18:tPaquet3; if(T<t) continue; paquetYaourtsE09(c,PKX[p],PKY,{z:zoom(T,t,.4),lueur:lu(p)}); } }

  /* question 1 : 2 boîtes de 5 gâteaux, 1 boîte de 10 */
  function question1(c,T){ const rep=T>=r1;
    const B=[[40,250,5,tDeuxQ],[40,360,5,tDeuxQ+.2],[40,480,10,tUneQ]];
    B.forEach(([x,y,n,t],k)=>{ if(T<t) return; const lu=rep?((k<2&&T>=tD1&&T<t10r+.8)||(k===2&&T>=tP1&&T<t20r+.8)?.7:0):0;
      boiteGateauxE09(c,x,y,n,{z:zoom(T,t,.4),lueur:lu});
      const tn=k<2?tCinqQ+k*.12:tDixQ; if(T>=tn) rondNombreE(c,k<2?'5':'10',435,y+(n>5?80:44),34,{z:zoom(T,tn,.5)}); });
    if(!rep){ if(T>=tCombienQ){ bandeauE(c,240,120,300,110,entreE(T,tCombienQ-.2,tCombienQ+.1)); ecrire(c,'?',240,120,110*zoom(T,tCombienQ,.5),CRAIE.jaune); } return; }
    if(T>=tD1){ bandeauE(c,240,70,420,90,entreE(T,tD1-.2,tD1+.1)); formuleM09p(c,T,240,70,['2','×','5','=','10'],[tD1,tF1r,tC1r,t10r,t10r],68,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(T>=tP1){ bandeauE(c,240,170,420,90,entreE(T,tP1-.2,tP1+.1)); formuleM09p(c,T,240,170,['10','+','10','=','20'],[tP1,tP1,t10b,t20r,t20r],68,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }

  /* question 2 : 6 enfants, 2 ballons chacun ; 3 ballons s'envolent (il reste leur fil en pointillés) */
  const BX=[95,240,385], BY=[440,700], BCOUL=['#e03131','#1c7ed6','#f08c00','#2f9e44','#ae3ec9','#e64980'], ENVOL=[[3,1],[4,1],[5,1]];
  function question2(c,T){ const rep=T>=r2;
    for(let k=0;k<6;k++){ const x=BX[k%3], y=BY[Math.floor(k/3)], t=tSixQ+k*.12; if(T<t) continue; const z=zoom(T,t,.4);
      eleveE(c,x,y,.95,BCOUL[k],{z,k:k+2});
      if(T<tDeuxQ2) continue;
      for(let b=0;b<2;b++){ const bx=x-30+b*60, by=y-190, env=ENVOL.some(([kk,bb])=>kk===k&&bb===b);
        const u=env&&T>=tTroisQ?Math.min(1,(T-tTroisQ-ENVOL.findIndex(([kk,bb])=>kk===k&&bb===b)*.25)/1.6):0;
        if(env&&u>0){ c.save(); c.setLineDash([8,8]); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.beginPath(); c.arc(bx,by,28,0,7); c.stroke(); c.restore(); }
        if(u<1){ c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(x+(b?8:-8),y-88); c.lineTo(bx,by-u*500+30); c.stroke();
          ballonAir(c,bx,by-u*500,28,BCOUL[(k+b+2)%6],zoom(T,tDeuxQ2+k*.08,.4),rep&&!env&&T>=tS2r&&T<t9+.8?.8:0); } } }
    if(T>=tDeuxQ2&&T<r2) for(let k=0;k<6;k++) rondNombreE(c,'2',BX[k%3]+48,BY[Math.floor(k/3)]-70,26,{z:zoom(T,tDeuxQ2+k*.08,.5)});
    if(!rep&&T>=tSixQ&&T<tTroisQ){ bandeauE(c,240,60,380,90,entreE(T,tSixQ-.2,tSixQ+.1)); ecrire(c,'6 enfants',240,60,58*zoom(T,tSixQ,.4),CRAIE.jaune); }
    if(T>=tTroisQ&&!rep){ bandeauE(c,240,60,420,90,entreE(T,tTroisQ-.2,tTroisQ+.1)); formuleM09p(c,T,240,60,['3',"s'envolent"],[tTroisQ,tEnvol],54,[CRAIE.faux,CRAIE.faux]); }
    if(rep){
      bandeauE(c,240,60,420,90,entreE(T,tS2r-.2,tS2r+.1)); formuleM09p(c,T,240,60,['6','×','2','=','12'],[tS2r,tF2r,tD2r,t12,t12],66,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=t12b){ bandeauE(c,240,158,420,90,entreE(T,t12b-.2,t12b+.1)); formuleM09p(c,T,240,158,['12','−','3','=','9'],[t12b,tM2r,tT2r,t9,t9],66,[CRAIE.blanc,CRAIE.faux,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); } } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[['1.','des groupes pareils : je multiplie',mA('Quand'),mA('groupes')],['2.',"puis j'ajoute ou je retire",mA('Puis'),mA("j'ajoute")],['3.',"je vérifie avec l'histoire",mA('Je',2),mA('vérifie')]];
      L.forEach(([n,s,t0,t1],k)=>{ const y=200+k*150; if(T<t0) return; ecrire(c,n,80,y,70*zoom(T,t0,.4),CRAIE.jaune); if(T>=t1){ c.font='800 64px "Segoe UI"'; const ta=Math.min(64,64*900/c.measureText(s).width); ecrire(c,s,125,y,ta*Math.min(1,zoom(T,t1,.15)),CRAIE.blanc,'left'); } });
      tab.maj(); return; }
    if(T>=q2){ c.fillStyle='#4dabf7'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,560,1056,160); question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }

    pre(c);
    if(T<ca){ paquets(c,T,3); enfants(c,T,{});
      if(T>=tTrois0){ bandeauE(c,528,70,800,104,entreE(T,tTrois0-.2,tTrois0+.1));
        formuleM09p(c,T,528,70,['3','paquets','de','6','yaourts'],[tTrois0,tPaquets0,tDe0,tSix0,tYaourts0],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
      if(T>=tVingt0){ bandeauE(c,300,170,380,92,entreE(T,tVingt0-.2,tVingt0+.1)); formuleM09p(c,T,300,170,['20','enfants'],[tVingt0,tEnfants0],58,[CRAIE.jaune,CRAIE.blanc]); }
      if(T>=tAssez0){ bandeauE(c,760,170,320,92,entreE(T,tAssez0-.2,tAssez0+.1)); ecrire(c,'assez ?',760,170,60*zoom(T,tAssez0,.4),CRAIE.jaune); }
    } else if(T<cp){ paquets(c,T,3,{lu:()=>T>=tT1?.6:0}); enfants(c,T,{});
      bandeauE(c,528,70,520,104,entreE(T,tT1-.2,tT1+.1)); formuleM09p(c,T,528,70,['3','×','6','=','18'],[tT1,tF1,tS1,t18,t18],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    } else if(T<so){ paquets(c,T,3); enfants(c,T,{servis:T>=t18b?18:0,manque:T>=tManque?.9:0});
      bandeauE(c,528,70,420,104,entreE(T,t18b-.2,t18b+.1)); formuleM09p(c,T,528,70,['18','<','20'],[t18b,tMoins2,t20b],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      if(T>=tIl){ bandeauE(c,528,170,460,92,entreE(T,tIl-.2,tIl+.1)); formuleM09p(c,T,528,170,['il','en','manque','2'],[tIl,tIl,tManque,tDeux2],58,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.faux]); }
    } else { paquets(c,T,4,{lu:p=>p===3&&T<tQ3+1?.8:0}); enfants(c,T,{servis:T>=tCette?20:18,manque:T<tPaquet3?.9:0});
      if(T>=tQ3){ bandeauE(c,528,70,520,104,entreE(T,tQ3-.2,tQ3+.1)); formuleM09p(c,T,528,70,['4','×','6','=','24'],[tQ3,tF3,tS3,t24,t24],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tAssez3){ bandeauE(c,528,170,300,92,entreE(T,tAssez3-.2,tAssez3+.1)); ecrire(c,'assez !',528,170,62*zoom(T,tAssez3,.4),CRAIE.ok); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de gâteaux ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien'),qb('en reste-t-il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['20',tqa('A'),tqa('vingt')],['15',tqa('B'),tqa('quinze')],['17',tqa('C'),tqa('dix-sept')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('2 × 5 = 10',[tD1,tF1r,tC1r,t10r,t10r]),phraseE('10 + 10 = 20',[tP1,tP1,t10b,t20r,t20r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['11',tqb('A'),tqb('onze')],['15',tqb('B'),tqb('quinze')],['9',tqb('C'),tqb('neuf')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('6 × 2 = 12',[tS2r,tF2r,tD2r,t12,t12]),phraseE('12 − 3 = 9',[t12b,tM2r,tT2r,t9,t9])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-comparer')-.4,'3 paquets<br>de 6 :<br>assez ?');
  return { clips,FIN,titre:'Le pique-nique',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,cp,so,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<so) g.montre();
      else if(T<q1) T>=tCette?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
