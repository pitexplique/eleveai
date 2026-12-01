/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 20 : « Les stands de la kermesse » (micro cp_calcul_defi), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-calcul-defi-paysage.json.
   Une kermesse, des fanions, quatre stands, un ticket « Défis ». Stand des doubles : 8 canards + 8 canards = 16 ;
   stand des dizaines : 36 (3 barres, 6 cubes) + une barre = 46 ; trois pancartes : double, ami de dix, dizaine.
   Questions : 7 anneaux sur le piquet, combien pour 10 → B (3) ; 16 canards dans deux bassins pareils → C (8). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['calcul-defi']=function(outils){
  const DUR={'00-accroche':8.73,'01-stand1':6.465,'02-stand2':7.375,'03-astuce':6.715,'04-question':13.725,'04b-reponse':5.88,
    '05-question':16.44,'05b-reponse':7.16,'06-appris':6.85,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-stand1':1,'02-stand2':1,'03-astuce':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,s1,s2,as,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #titre{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tKermesse=m0('kermesse'), tStands=m0('stands'), tCalcule=m0('calcule'), tTete=m0('tête');
  const m1=(w,n=1)=>mot('01-stand1',w,n), tHuitA=m1('Huit'), tPlusA=m1('plus'), tHuitA2=m1('huit',2), tDoubleA=m1('double'), tSeizeA=m1('seize');
  const m2=(w,n=1)=>mot('02-stand2',w,n), t36=m2('Trente-six'), tPlusB=m2('plus'), tDixB=m2('dix'), tDizB=m2('dizaine'), t46=m2('quarante-six');
  const m3=(w,n=1)=>mot('03-astuce',w,n), tAstuce=m3('astuce'), tDouble3=m3('double'), tAmi3=m3('ami'), tDiz3=m3('dizaine');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQSept=mq1('Sept'), tQPiquet=mq1('piquet'), tQDix=mq1('dix');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tSept1=mr1('Sept'), tEt1=mr1('et'), tTrois1=mr1('trois'), tAmis1=mr1('amis'), tDix1=mr1('dix'), tTrois1b=mr1('trois',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ16=mq2('seize'), tQDeux=mq2('deux'), tQBassins=mq2('bassins'), tQCombien=mq2('Combien'), tQChaque=mq2('chaque');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tHuit2=mr2('Huit'), tPlus2=mr2('plus'), tHuit2b=mr2('huit',2), tSeize2=mr2('seize'), tMoitie2=mr2('moitié'), tHuit2c=mr2('huit',3);
  const mA=(w,n=1)=>mot('06-appris',w,n), tDoublesA=mA('doubles'), tAmisA=mA('amis'), tDizA=mA('dizaines');
  const finTitre=tKermesse-.08;

  /* un canard jaune : (x, y) = le milieu du corps ; w = la largeur */
  function canardE(c,x,y,w,{z=1,lueur=0,dir=1}={}){ if(z<=0) return; w*=Math.min(1.15,z);
    if(lueur>0) lueurCP(c,x,y-w*.1,w*.72,lueur);
    c.save(); c.translate(x,y); c.scale(dir,1);
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=Math.max(2,w*.04);
    c.beginPath(); c.ellipse(-w*.06,w*.08,w*.42,w*.27,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-w*.42,w*.02); c.lineTo(-w*.55,-w*.14); c.lineTo(-w*.34,-w*.06); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(w*.24,-w*.2,w*.19,0,7); c.fill(); c.stroke();
    c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(w*.4,-w*.22); c.lineTo(w*.56,-w*.16); c.lineTo(w*.4,-w*.1); c.closePath(); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(w*.29,-w*.25,w*.04,0,7); c.fill();
    c.fillStyle='rgba(230,119,0,.35)'; c.beginPath(); c.ellipse(-w*.1,w*.04,w*.2,w*.1,-.2,0,7); c.fill();
    c.restore(); }
  /* un stand : un comptoir et un auvent rayé ; (x, yBas) = le milieu du bas */
  function standE(c,x,yBas,w,coul,z=1){ if(z<=0) return; const k=Math.min(1.1,z); w*=k; const h=w*1.55;
    c.fillStyle='#8a5a2b'; c.fillRect(x-w/2+8,yBas-h,12,h); c.fillRect(x+w/2-20,yBas-h,12,h);
    c.fillStyle='#e9c46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h*.42,w,h*.42,6); c.fill(); c.stroke();
    const n=6; for(let i=0;i<n;i++){ c.fillStyle=i%2?'#f8f9fa':coul; c.beginPath(); c.moveTo(x-w/2-10+i*(w+20)/n,yBas-h); c.lineTo(x-w/2-10+(i+1)*(w+20)/n,yBas-h);
      c.lineTo(x-w/2-10+(i+1)*(w+20)/n,yBas-h+h*.18); c.arc(x-w/2-10+(i+.5)*(w+20)/n,yBas-h+h*.18,(w+20)/n/2,0,Math.PI); c.closePath(); c.fill(); } }
  /* une guirlande de fanions */
  function fanionsK(c,x1,x2,y,n,z=1){ if(z<=0) return; const C=['#e03131','#ffd43b','#4dabf7','#69db7c','#f783ac','#ff922b'];
    c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo((x1+x2)/2,y+50,x2,y); c.stroke();
    for(let i=0;i<n;i++){ const t=(i+.5)/n, x=x1+(x2-x1)*t, yy=y+100*t*(1-t), h=46*Math.min(1,z*1.3-t*.3); if(h<=0) continue;
      c.fillStyle=C[i%C.length]; c.beginPath(); c.moveTo(x-20,yy); c.lineTo(x+20,yy); c.lineTo(x,yy+h); c.closePath(); c.fill(); } }
  /* une pancarte sur son piquet : titre + exemple */
  function pancarteE(c,x,y,titre,ex,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), w=320*k, h=240*k;
    c.fillStyle='#8a5a2b'; c.fillRect(x-9,y+h/2-6,18,170*k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,24); c.fill(); }
    c.fillStyle='#fff3bf'; c.strokeStyle=coul; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,18); c.fill(); c.stroke();
    ecrire(c,titre,x,y-h*.2,50*k,coul); ecrire(c,ex,x,y+h*.24,62*k,'#343a40'); }
  const PANC=[['double','8 + 8','#e8590c'],['ami de dix','7 + 3','#2b8a3e'],['dizaine','36 + 10','#1864ab']];
  function pancartes(c,T,ts,y){ PANC.forEach(([t,e,col],i)=>{ if(T<ts[i]) return; const x=190+i*338;
    pancarteE(c,x,y,t,e,col,{z:zoom(T,ts[i],.4),lueur:T>=ts[i]&&T<ts[i]+1.2?.8:0}); }); }

  /* les 16 canards : rangée r, colonne k (en 2 × 8 pour le stand des doubles) */
  function grande(c,T){
    if(T<s1){ /* la kermesse */
      fanionsK(c,30,1026,30,14,zoom(T,tKermesse,.6));
      const CS=['#e03131','#1c7ed6','#2f9e44','#f08c00'];
      for(let i=0;i<4;i++) standE(c,140+i*258,700,230,CS[i],zoom(T,tStands+i*.12,.4));
      if(T>=tCalcule){ const z=zoom(T,tCalcule,.4); ticketE(c,528,190,400,170,z); ecrire(c,'Défis',528,190,100*Math.min(1.1,z),'#e8590c'); }
      return; }
    if(T<s2){ /* stand des doubles : 8 canards + 8 canards */
      if(T<tHuitA){ standE(c,528,700,300,'#e03131',zoom(T,s1+.1,.4)); ecrire(c,'le stand des doubles',528,90,76*zoom(T,s1+.1,.4),CRAIE.jaune); return; }
      formuleE(c,T,528,75,['8','+','8','=','16'],[tHuitA,tPlusA,tHuitA2,tSeizeA,tSeizeA],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      const L=T>=tDoubleA&&T<tSeizeA+.6?.7:0;
      for(let i=0;i<8;i++){ const x=85+(i%4)*118, y=300+Math.floor(i/4)*165;
        canardE(c,x,y,118,{z:zoom(T,tHuitA+i*.06,.4),lueur:L});
        canardE(c,x+532,y,118,{z:zoom(T,tHuitA2+i*.06,.4),lueur:L,dir:-1}); }
      if(T>=tPlusA) ecrire(c,'+',528,400,110*zoom(T,tPlusA,.4),CRAIE.jaune);
      if(T>=tHuitA) rondNombreE(c,'8',262,590,46,{z:zoom(T,tHuitA,.5)});
      if(T>=tHuitA2) rondNombreE(c,'8',794,590,46,{z:zoom(T,tHuitA2,.5)});
      return; }
    if(T<as){ /* stand des dizaines : 36 + une barre */
      if(T<t36){ standE(c,528,700,300,'#1c7ed6',zoom(T,s2+.1,.4)); ecrire(c,'le stand des dizaines',528,90,76*zoom(T,s2+.1,.4),CRAIE.jaune); return; }
      formuleE(c,T,528,75,['36','+','10','=','46'],[t36,tPlusB,tDixB,t46,t46],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      const LD=T>=tDizB&&T<t46+.6?.8:0;
      costumeE(c,100,690,48,3,6,{zb:i=>zoom(T,t36+i*.1,.4),zu:i=>zoom(T,t36+.35+i*.06,.4)});
      if(T>=tPlusB){ const u=entreE(T,tPlusB,tDixB+.1); barreDixE(c,820+(1-douxE(u))*320,690,48,1,LD);
        rondNombreE(c,'10',900,170,44,{z:zoom(T,tDixB,.5),coul:CRAIE.ok}); }
      return; }
    /* les trois pancartes */
    pancartes(c,T,[tDouble3,tAmi3,tDiz3],330);
    if(T>=tAstuce&&T<tDouble3) ecrire(c,'mon astuce ?',528,330,90*zoom(T,tAstuce,.4),CRAIE.jaune);
  }

  /* question 1 : le stand des anneaux ; 7 anneaux sur le piquet, 10 marqué en haut */
  const XA=240, YA0=640, PA=44, CA=['#e03131','#f08c00','#ffd43b','#2f9e44','#1c7ed6','#7048e8','#d6336c','#12b886','#f76707','#4dabf7'];
  function anneauE(c,x,y,coul,{z=1,lueur=0,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.15,z); c.globalAlpha=a;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(x,y,118*k,36*k,0,0,7); c.fill(); }
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=22*k; c.beginPath(); c.ellipse(x,y+3,92*k,22*k,0,0,7); c.stroke();
    c.strokeStyle=coul; c.lineWidth=18*k; c.beginPath(); c.ellipse(x,y,92*k,22*k,0,0,7); c.stroke(); c.globalAlpha=1; }
  function question1(c,T){ const rep=T>=r1, yk=k=>YA0-k*PA;
    if(!rep) ecrire(c,'7 + ? = 10',XA,55,64*zoom(T,tQSept,.4),CRAIE.blanc);
    else { bandeauE(c,XA,55,440,84,entreE(T,tSept1-.2,tSept1+.1));
      formuleE(c,T,XA,55,['7','+','3','=','10'],[tSept1,tEt1,tTrois1,tAmis1,tDix1],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
    const zp=rep?1:zoom(T,tQPiquet,.4);
    if(zp>0){ c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(XA-11,yk(10)-30,22,YA0-yk(10)+40,8); c.fill();
      c.fillStyle='#5c3d0a'; c.beginPath(); c.ellipse(XA,YA0+22,130,24,0,0,7); c.fill(); }
    /* le haut : 10 */
    if(rep||T>=tQDix){ const y=yk(9); c.strokeStyle=CRAIE.jaune; c.lineWidth=4; c.setLineDash([12,9]); c.beginPath(); c.moveTo(XA-130,y); c.lineTo(XA+130,y); c.stroke(); c.setLineDash([]);
      rondNombreE(c,'10',XA+180,y,40,{z:rep?1:zoom(T,tQDix,.5)}); }
    /* le fond de chaque anneau d'abord (derrière le piquet), puis le devant */
    for(let k=0;k<7;k++) anneauE(c,XA,yk(k),CA[k],{z:rep?1:zoom(T,tQSept+k*.08,.4),lueur:rep&&T>=tSept1&&T<tEt1+.4?.6:0});
    if(rep||T>=tQSept) rondNombreE(c,'7',XA-180,yk(3),40,{z:rep?1:zoom(T,tQSept,.5)});
    if(rep) for(let k=7;k<10;k++){ const u=entreE(T,tTrois1+(k-7)*.25,tTrois1+(k-7)*.25+.7); if(u<=0) continue;
      const p=sautE([XA+200,yk(12)],[XA,yk(k)],u,60); anneauE(c,p[0],p[1],CA[k],{lueur:T>=tTrois1b?.7:0}); }
    if(rep&&T>=tTrois1b) rondNombreE(c,'3',XA-180,yk(8),40,{z:zoom(T,tTrois1b,.5),coul:CRAIE.ok});
    if(zp>0){ c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(XA-11,yk(10)-30,22,26,8); c.fill(); }
  }

  /* question 2 : 16 canards, deux bassins pareils */
  const BX=[127,353], BY=420, BH=280;
  function question2(c,T){ const rep=T>=r2;
    if(!rep) ecrire(c,'16 canards',XA,48,58*zoom(T,tQ16,.4),CRAIE.blanc);
    for(let b=0;b<2;b++){ const z=rep?1:zoom(T,q2+.2+b*.12,.4); if(z<=0) continue;
      c.fillStyle='#868e96'; c.beginPath(); c.roundRect(BX[b]-112,BY-10,224,BH+20,30); c.fill();
      c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(BX[b]-100,BY,200,BH,24); c.fill();
      c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; for(let j=0;j<3;j++){ c.beginPath(); c.moveTo(BX[b]-60,BY+60+j*80); c.quadraticCurveTo(BX[b]-30,BY+48+j*80,BX[b],BY+60+j*80); c.stroke(); } }
    if(!rep&&T>=tQCombien){ for(let b=0;b<2;b++) ecrire(c,'?',BX[b],BY+BH/2,110*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien+b*.15,.5),CRAIE.jaune); }
    /* les canards : en 4 × 4 au-dessus ; à la réponse, colonnes 0-1 → bassin gauche, 2-3 → bassin droit */
    for(let i=0;i<16;i++){ const r=Math.floor(i/4), k=i%4, a=[62+k*112,128+r*68];
      const b=k<2?0:1, j=r*2+k%2, d=[BX[b]-45+(j%2)*90,BY+38+Math.floor(j/2)*68];
      const u=rep?entreE(T,(b?tHuit2b:tHuit2)+j*.05-.3,(b?tHuit2b:tHuit2)+j*.05+.4):0;
      const p=u>0?sautE(a,d,u,50):a;
      canardE(c,p[0],p[1],82,{z:rep?1:zoom(T,tQ16+i*.04,.4),dir:b?-1:1,lueur:rep&&T>=tMoitie2&&(b===0)?.6:0}); }
    if(rep){
      if(T>=tHuit2){ bandeauE(c,XA,48,440,80,entreE(T,tHuit2-.2,tHuit2+.1));
        formuleE(c,T,XA,48,['8','+','8','=','16'],[tHuit2,tPlus2,tHuit2b,tSeize2,tSeize2],62,[CRAIE.ok,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.blanc]); }
      if(T>=tMoitie2){ bandeauE(c,XA,150,440,80,entreE(T,tMoitie2-.2,tMoitie2+.1));
        ecrire(c,'moitié de 16 : 8',XA,150,52*zoom(T,tMoitie2,.4),CRAIE.jaune); }
    }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ ecrire(c,'mon astuce',528,95,80*zoom(T,ap+.2,.4),CRAIE.jaune);
      pancartes(c,T,[tDoublesA,tAmisA,tDizA],360); tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    grande(c,T); tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('7 + ? = 10',[tQSept,tQPiquet,tQDix,tQDix,tQDix])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['17',tqa('A'),tqa('dix-sept')],['3',tqa('B'),tqa('trois')],['4',tqa('C'),tqa('quatre')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('7 + 3 = 10',[tSept1,tEt1,tTrois1,tAmis1,tDix1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('16 = ? + ?',[tQ16,tQDeux,tQBassins,tQCombien,tQChaque])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['32',tqb('A'),tqb('trente-deux')],['6',tqb('B'),tqb('six')],['8',tqb('C'),tqb('huit')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('16 = 8 + 8',[tSeize2,tSeize2,tHuit2,tPlus2,tHuit2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-stand2')-.3,'36 + 10<br>= 46');
  return { clips,FIN,titre:'Les stands de la kermesse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,s1,s2,as,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) ((T>=tSeizeA&&T<s2)||(T>=t46&&T<as))?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
