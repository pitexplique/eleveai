/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 03 : « Les colis de la livreuse » (micro ce2_probleme_comparaison), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-comparaison-paysage.json.
   Lundi 112 colis, mardi 25 de moins : deux piles, celle de lundi la plus haute ; 112 − 25 = 87.
   Le piège : « lundi, c'est 25 de plus que mardi » : mardi en a toujours moins, j'enlève aussi.
   Questions : mercredi 95, 30 de moins que jeudi → B (125) ; Sam 140, son collègue 90 : combien de plus → C (50).
   Questions et réponses à x < 480 (la carte est à droite).
   ============================================================ */

/* La livreuse (centre du bas x, yBas ; ≈ 340 px à s = 1) : polo rouge, casquette, un colis dans les bras */
function livreuseP3E(c,x,yBas,s=1,{T=0,peau='#f1c27d'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-17,-7,21,10,0,0,7); c.ellipse(17,-7,21,10,0,0,7); c.fill();
  c.fillStyle='#343a40'; c.fillRect(-27,-150,23,142); c.fillRect(4,-150,23,142);
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-42,-262,84,124,18); c.fill();
  c.fillStyle='#8a5a2b'; c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-230+3*Math.sin(T*2),92,70,4); c.fill(); c.stroke();
  c.fillStyle='#c08550'; c.fillRect(-8,-230+3*Math.sin(T*2),16,70);
  c.fillStyle=peau; c.beginPath(); c.arc(-48,-190,11,0,7); c.arc(48,-190,11,0,7); c.fill();
  c.fillRect(-9,-280,18,22); c.beginPath(); c.arc(0,-306,35,0,7); c.fill();
  c.fillStyle='#e67700'; c.beginPath(); c.arc(0,-310,37,Math.PI*.9,Math.PI*2.1); c.fill(); c.beginPath(); c.ellipse(-30,-290,10,26,.2,0,7); c.ellipse(30,-290,10,26,-.2,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-304,4.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-294,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.arc(0,-322,36,Math.PI,0); c.fill(); c.fillRect(0,-326,60,10);
  c.restore(); }
/* Un colis (centre x, yBas ; w) */
function colisP3E(c,x,yBas,w,{h=w*.7,z=1,lueur=0}={}){ if(z<=0) return; zk(c,x,yBas,z); lueurE(c,0,-h/2,w*.7,h*.8,lueur);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-w/2,-h,w,h,3); c.fill(); c.stroke();
  c.fillStyle='#c08550'; c.fillRect(-w*.08,-h,w*.16,h); c.restore(); }
/* Une pile de colis (centre x, yBas, largeur w, hauteur H) : des rangées de colis */
function pileP3E(c,x,yBas,w,H,{u=1,lueur=0,tiret=0}={}){ const hh=Math.max(0,H*u);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,yBas-hh-12,w+24,hh+24,14); c.fill(); }
  if(tiret){ c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.setLineDash([12,9]); c.strokeRect(x-w/2,yBas-H,w,H); c.setLineDash([]); return; }
  const r=30, n=Math.floor(hh/r); c.save(); c.beginPath(); c.rect(x-w/2-2,yBas-hh,w+4,hh); c.clip();
  for(let i=0;i<=n;i++) for(let j=0;j<2;j++) colisP3E(c,x-w/4+j*w/2+(i%2)*6-3,yBas-i*r,w/2-4,{h:r-2});
  c.restore(); }
/* Le camion de livraison, porte arrière ouverte (x = gauche, yBas, w) */
function camionP3E(c,x,yBas,w){ const h=w*.55;
  c.fillStyle='#212529'; for(const u of [.2,.78]){ c.beginPath(); c.arc(x+u*w,yBas-16,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+u*w,yBas-16,12,0,7); c.fill(); c.fillStyle='#212529'; }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,yBas-h-20,w*.72,h,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(x+w*.72,yBas-h*.7-20,w*.28,h*.7,[10,30,10,10]); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(x+w*.76,yBas-h*.64-20,w*.18,h*.28,8); c.fill();
  c.fillStyle='#495057'; c.fillRect(x+12,yBas-h-8,w*.72-24,h-24);
  c.fillStyle='#e03131'; c.fillRect(x,yBas-h*.5-20,w*.72,14); }
function barreHP3E(c,x0,L,y,h,txt,coul,{taille=60,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x0-8,y-8,L+16,h+16,12); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y,L,h,8); c.fill(); c.stroke();
  if(txt!=null) ecrire(c,txt,x0+L/2,y+h/2+3,taille,txt==='?'?CRAIE.jaune:CRAIE.blanc); }

FILMS['comparaison']=function(outils){
  /* 30/11 : rond à 3 chiffres (« 150 », « 112 », « 125 ») : le texte débordait du rond → texte plus petit */
  const rondNombreP=(c,txt,x,y,r=38,{z=1,coul=CRAIE.jaune,fond='rgba(33,37,41,.75)'}={})=>{ if(String(txt).length<3) return rondNombreE(c,txt,x,y,r,{z,coul,fond}); if(z<=0) return; const k=Math.min(1.15,z);
    c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle=fond; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    ecrire(c,txt,0,r*.06,r*.92,coul); c.restore(); };
  const DUR={'00-accroche':13.86,'01-qui':7.11,'02-calcul':6.09,'03-piege':12.795,'04-question':19.12,'04b-reponse':11.88,
    '05-question':19.535,'05b-reponse':8.31,'06-appris':13.825,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-qui':1,'02-calcul':1,'03-piege':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,qi,ca,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tSam=m0('Sam'), tLundi0=m0('Lundi'), tCent0=m0('cent'), tMardi0=m0('Mardi'), tVC0=m0('vingt-cinq'), tMoins0=m0('moins'), tCombien0=m0('Combien');
  const mq=(w,n=1)=>mot('01-qui',w,n), tPlusQ=mq('plus'), tLundiQ=mq('lundi'), tMardiQ=mq('Mardi'), tMoinsQ=mq('moins');
  const mc=(w,n=1)=>mot('02-calcul',w,n), tEnleve=mc("j'enlève"), tCentC=mc('Cent'), tMoinsC=mc('moins',2), tVCC=mc('vingt-cinq'), tQSC=mc('quatre-vingt-sept');
  const mp=(w,n=1)=>mot('03-piege',w,n), tPiege=mp('piège'), tLundiP=mp('lundi'), tMardiP=mp('Mardi',2), tEnleveP=mp("J'enlève"), tMotP=mp('mot');
  const mq1=(w,n=1)=>mot('04-question',w,n), tMercrediQ=mq1('Mercredi'), tQQQ=mq1('quatre-vingt-quinze'), tTrenteQ=mq1('trente'), tJeudiQ=mq1('jeudi'), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tMoins1=mr1('moins'), tPlusDit=mr1('plus'), tAjoute=mr1("j'ajoute"), tQQ1=mr1('Quatre-vingt-quinze'), tPlus1=mr1('plus',2), tTrente1=mr1('trente'), tCent1=mr1('cent');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCentQ2=mq2('cent'), tCollegue=mq2('collègue'), tQDQ2=mq2('quatre-vingt-dix'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tEcart=mr2("l'écart"), tCent2=mr2('Cent'), tMoins2=mr2('moins'), tQD2=mr2('quatre-vingt-dix'), tCinquante2=mr2('cinquante');
  const mA=(w,n=1)=>mot('06-appris',w,n), tQuiA=mA('qui'), tGrandA=mA('grand'), tPetitA=mA('petit'), tEcartA=mA("L'écart"), tDiffA=mA('différence');
  const finTitre=tJe-.08;
  const lue=(T,a,b)=>T>=a&&T<b?.7:0;
  const K=2.6, YB=600;

  /* les deux piles : lundi 112 (x 330), mardi 87 (x 700) */
  function piles(c,T,{lueL=0,lueM=0,mardiTxt='?'}={}){ const d=-130*douxE(entreE(T,pi,pi+.8)), xL=330+d, xM=700+d;
    pileP3E(c,xL,YB,220,112*K,{lueur:lueL}); pileP3E(c,xM,YB,220,87*K,{lueur:lueM});
    c.fillStyle='#868e96'; c.fillRect(150+d,YB,760,10);
    ecrire(c,'lundi',xL,YB+50,48,CRAIE.blanc); ecrire(c,'mardi',xM,YB+50,48,CRAIE.blanc);
    rondNombreP(c,'112',xL,YB-112*K-55,46); rondNombreP(c,mardiTxt,xM,YB-87*K-55,46,{coul:mardiTxt==='?'?CRAIE.jaune:CRAIE.ok}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ const L=[[tQuiA,'qui en a le plus ?',CRAIE.jaune,150],[tGrandA,'le plus grand : j\'ajoute',CRAIE.ok,290],[tPetitA,"le plus petit : j'enlève",CRAIE.faux,410],[tEcartA,"l'écart : la différence",'#74c0fc',530]];
      L.forEach(([t,txt,col,y])=>{ if(T>=t) ecrire(c,txt,528,y,64*Math.min(1,zoom(T,t,.4)),col); }); tab.maj(); return; }
    if(T>=q2){ /* Sam 140, son collègue 90 */
      const W=440/140, ecart=T>=r2&&T>=tEcart;
      if(T>=tCentQ2){ ecrire(c,'Sam',30,166,48,CRAIE.blanc,'left'); barreHP3E(c,30,140*W,200,90,'140','rgba(224,49,49,.4)'); }
      if(T>=tCollegue){ ecrire(c,'son collègue',30,326,48,CRAIE.blanc,'left'); barreHP3E(c,30,90*W,360,90,T>=tQDQ2?'90':null,'rgba(116,192,252,.4)');
        c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.setLineDash([12,9]); c.strokeRect(30+90*W,360,50*W,90); c.setLineDash([]); }
      if(T>=tCombienQ2){ c.fillStyle=ecart?'rgba(255,212,59,.35)':'rgba(255,212,59,.18)'; c.fillRect(30+90*W,195,50*W,260);
        ecrire(c,ecart&&T>=tCinquante2?'50':'?',30+115*W,500,60,ecart&&T>=tCinquante2?CRAIE.ok:CRAIE.jaune); }
      if(T>=r2&&T>=tCent2) formuleE(c,T,240,620,['140','−','90','= ','50'],[tCent2,tMoins2,tQD2,tCinquante2,tCinquante2],60,[CRAIE.blanc,CRAIE.blanc,'#74c0fc',CRAIE.blanc,CRAIE.ok]);
      if(T<r2||T<tCent2) for(let k=0;k<3;k++) colisP3E(c,250+k*76,150,66);
      tab.maj(); return; }
    if(T>=q1){ /* mercredi 95, jeudi ? (30 de plus) */
      const k=2.25, yb=470, jeudi=T>=r1&&T>=tAjoute, u=jeudi?douxE(entreE(T,tAjoute,tAjoute+1)):0;
      if(T>=tMercrediQ){ pileP3E(c,120,yb,160,95*k,{u:Math.min(1,zoom(T,tMercrediQ,.6))}); ecrire(c,'mercredi',120,yb+46,46,CRAIE.blanc); }
      if(T>=tQQQ) rondNombreP(c,'95',120,yb-95*k-52,40,{z:zoom(T,tQQQ,.5)});
      c.fillStyle='#868e96'; c.fillRect(20,yb,440,8);
      if(T>=tJeudiQ){ ecrire(c,'jeudi',340,yb+46,46,CRAIE.blanc); if(u>0) pileP3E(c,340,yb,160,125*k,{u});
        rondNombreP(c,T>=r1&&T>=tCent1?'125':'?',340,yb-(u>0?125*k*u:60)-52,40,{coul:T>=r1&&T>=tCent1?CRAIE.ok:CRAIE.jaune}); }
      if(T>=tTrenteQ){ ecrire(c,'30 de moins que jeudi',240,50,40*Math.min(1,zoom(T,tTrenteQ,.4)),'#ffa8a8'); }
      if(jeudi&&u>=1){ c.strokeStyle='#ffa94d'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(60,yb-95*k); c.lineTo(420,yb-95*k); c.stroke(); c.setLineDash([]); }
      if(T>=r1&&T>=tQQ1) formuleE(c,T,240,600,['95','+','30','= ','125'],[tQQ1,tPlus1,tTrente1,tCent1,tCent1],62,[CRAIE.blanc,CRAIE.blanc,'#ffa8a8',CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }

    if(T>=qi){ /* les piles, le calcul, le piège */
      const huit=T>=ca&&T>=tQSC;
      piles(c,T,{lueL:lue(T,tPlusQ-.2,tMardiQ),lueM:lue(T,tMardiQ,ca)||(huit&&T<pi?.6:0)||lue(T,tMardiP,tEnleveP+.6),mardiTxt:huit||T>=pi?'87':'?'});
      if(T<ca&&T>=tPlusQ) ecrire(c,'le plus',330,110,48,CRAIE.jaune);
      if(T>=ca&&T<pi){ bandeauE(c,700,90,620,110,1);
        if(T<tCentC) ecrire(c,"de moins : j'enlève",700,94,58*Math.min(1,zoom(T,tEnleve-.3,.4)),CRAIE.faux);
        else formuleE(c,T,700,94,['112','−','25','= ','87'],[tCentC,tMoinsC,tVCC,tQSC,tQSC],76,[CRAIE.blanc,CRAIE.blanc,'#ffa8a8',CRAIE.blanc,CRAIE.ok]); }
      if(T>=pi){ bandeauE(c,600,80,860,110,1);
        ecrire(c,T>=tLundiP?"lundi, c'est 25 de plus que mardi":'Attention au piège !',600,84,(T>=tLundiP?50:58),T>=tLundiP?CRAIE.blanc:'#ffa94d');
        if(T>=tEnleveP){ const z=Math.min(1,zoom(T,tEnleveP,.4)); ecrire(c,"j'enlève",890,290,60*z,CRAIE.faux); ecrire(c,'aussi !',890,360,60*z,CRAIE.faux); }
        if(T>=tMotP){ const z=Math.min(1,zoom(T,tMotP,.4)); ecrire(c,'le mot',890,460,46*z,CRAIE.jaune); ecrire(c,'ne décide pas',890,516,46*z,CRAIE.jaune); } }
      tab.maj(); return; }

    /* le camion, Sam, les deux piles qui montent */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#868e96'; c.fillRect(0,560,1056,160);
    camionP3E(c,40,600,520); if(T>=tSam-.3) livreuseP3E(c,640,690,1.3,{T});
    if(T>=tLundi0){ pileP3E(c,820,600,150,112*1.7,{u:entreE(T,tLundi0,tLundi0+.8)}); ecrire(c,'lundi',820,640,40,'#212529'); }
    if(T>=tCent0) rondNombreP(c,'112',820,600-112*1.7-44,40,{z:zoom(T,tCent0,.5)});
    if(T>=tMardi0){ pileP3E(c,990,600,130,87*1.7,{tiret:1}); ecrire(c,'mardi',990,640,40,'#212529'); }
    if(T>=tVC0) rondNombreP(c,'?',990,600-87*1.7-44,40,{z:zoom(T,tVC0,.5)});
    if(T>=tMoins0){ bandeauE(c,800,70,420,96,1); ecrire(c,'25 de moins',800,74,56*Math.min(1,zoom(T,tMoins0,.4)),'#ffa8a8'); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de colis jeudi ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien Sam en a-t-elle de plus ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['65',tqa('A'),tqa('soixante-cinq')],['125',tqa('B'),tqa('vingt-cinq')],['30',tqa('C'),tqa('trente',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('95 + 30 = 125',[tQQ1,tPlus1,tTrente1,tCent1,tCent1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['230',tqb('A'),tqb('trente')],['90',tqb('B'),tqb('quatre-vingt-dix',2)],['50',tqb('C'),tqb('cinquante')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('140 − 90 = 50',[tCent2,tMoins2,tQD2,tCinquante2,tCinquante2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQSC+.6,'De plus,<br>de moins');
  return { clips,FIN,titre:'Les colis de la livreuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,qi,ca,pi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tQSC&&T<pi)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
