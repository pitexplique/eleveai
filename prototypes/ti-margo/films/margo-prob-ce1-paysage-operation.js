/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 01 : « Les planches de la menuisière » (micro ce1_probleme_operation), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-operation-paysage.json.
   Rose a 24 planches (2 paquets de 10 + 4), elle en utilise 8 : il en reste MOINS, 24 − 8 = 16.
   Le piège du mot « plus » : Rose a 30 clous, 10 de plus que l'apprenti → 30 − 10 = 20.
   Questions : 15 chaises + 6 → B (une addition, 21) ; 40 vis, 12 de plus que l'apprenti → A (40 − 12 = 28).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Rose, la menuisière : chignon, crayon sur l'oreille, chemise bleue, grand tablier de cuir ; (x, yBas) = les pieds ; ≈ 390 px à s = 1 */
function menuisiereOp1E(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-34,-20,30,20,6); c.roundRect(4,-20,30,20,6); c.fill();
  c.fillStyle='#364fc7'; c.fillRect(-30,-128,26,110); c.fillRect(4,-128,26,110);
  c.fillStyle='#74c0fc'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill(); c.stroke();
  /* le tablier de cuir, sa poche et son mètre plié */
  c.fillStyle='#a0522d'; c.strokeStyle='#5c3a1e'; c.beginPath(); c.roundRect(-40,-236,80,170,12); c.fill(); c.stroke();
  c.fillStyle='#8a4520'; c.beginPath(); c.roundRect(-26,-170,52,34,6); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(8,-186,12,22);
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#74c0fc'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-64,-160); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c68642'; c.beginPath(); c.arc(-66,-150,13,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),13,0,7); c.fill();
  c.fillStyle='#c68642'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-308,4.5,0,7); c.arc(12,-308,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  /* les cheveux et le chignon */
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-314,36,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-350,18,0,7); c.fill();
  /* le crayon sur l'oreille */
  c.save(); c.translate(36,-318); c.rotate(-.5); c.fillStyle='#fab005'; c.fillRect(-4,-26,8,40); c.fillStyle='#f4d58d'; c.beginPath(); c.moveTo(-4,14); c.lineTo(4,14); c.lineTo(0,24); c.closePath(); c.fill(); c.restore();
  c.restore(); }
/* Une planche couchée : (x, y) = le centre, w = la longueur, e = l'épaisseur */
function plancheOp1E(c,x,y,w,e,k=0,lueur=0){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.fillRect(x-w/2-8,y-e/2-4,w+16,e+8); }
  c.fillStyle=['#deb887','#d2a36b','#e3c08d'][k%3]; c.strokeStyle='#8a5a2b'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-w/2,y-e/2,w,e,3); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x-w*.4,y-e*.1); c.quadraticCurveTo(x,y+e*.25,x+w*.35,y-e*.05); c.stroke(); }
/* L'atelier : mur de bois, sol, copeaux */
function atelierOp1E(c){ c.fillStyle='#f1dcc0'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(160,110,60,.25)'; c.lineWidth=3; for(let x=0;x<1056;x+=88){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,600); c.stroke(); }
  c.fillStyle='#c9a77c'; c.fillRect(0,600,1056,120);
  c.fillStyle='#f4d58d'; for(let k=0;k<26;k++){ const x=(k*157)%1056, y=622+(k*37)%84; c.beginPath(); c.ellipse(x,y,12,5,k,0,7); c.fill(); } }
/* L'établi : plateau épais, 4 pieds ; (x0, x1) = les bords, y = le dessus */
function etabliOp1E(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const x of [x0+16,x1-40]) c.fillRect(x,y,24,690-y);
  c.fillStyle='#a0703c'; c.fillRect(x0+16,y+100,x1-x0-32,16);
  c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,34,6); c.fill(); c.stroke(); }
/* Une boîte de clous (ou de vis) ouverte : (x, yBas) = le milieu du bas ; les têtes dépassent ; num = le nombre écrit dessus */
function boiteClousOp1E(c,x,yBas,w,h,{z=1,num='',lueur=0,vis=false,coulNum=CRAIE.jaune,pointille=false}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.1,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-16,-h-40,w+32,h+56,24); c.fill(); }
  if(pointille){ c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.roundRect(-w/2,-h,w,h,10); c.stroke(); c.setLineDash([]); }
  else { /* les clous qui dépassent */
    c.strokeStyle='#868e96'; c.lineWidth=5; for(let i=0;i<7;i++){ const xx=-w/2+w*(i+.5)/7, yy=-h-12-(i%3)*7; c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx+(i%2?6:-6),-h+14); c.stroke();
      c.fillStyle='#adb5bd'; if(vis){ c.beginPath(); c.arc(xx,yy,8,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(xx-5,yy); c.lineTo(xx+5,yy); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=5; }
      else c.fillRect(xx-9,yy-3,18,6); }
    c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,10); c.fill(); c.stroke();
    c.fillStyle='#f4dfa0'; c.beginPath(); c.roundRect(-w/2+10,-h+10,w-20,h*.18,6); c.fill(); }
  if(num) { const t=Math.min(w*.42,h*.5); c.fillStyle='rgba(33,37,41,.78)'; c.beginPath(); c.roundRect(-w*.36,-h*.62-t*.6,w*.72,t*1.2,t*.3); c.fill();
    ecrire(c,num,0,-h*.62+t*.06,t,coulNum); }
  c.restore(); }
/* Une flèche vers le bas (u : 0 → 1, elle pousse) */
function flecheBasOp1E(c,x,y0,y1,u,coul){ if(u<=0) return; const y=y0+(y1-y0)*Math.min(1,u); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=12; c.lineCap='round';
  c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y-20); c.stroke(); c.lineCap='butt'; c.beginPath(); c.moveTo(x,y+10); c.lineTo(x-28,y-26); c.lineTo(x+28,y-26); c.closePath(); c.fill(); }

FILMS['operation']=function(outils){
  const DUR={'00-accroche':12.83,'01-plus-moins':9.975,'02-calcul':7.57,'03-piege':12.19,'04-question':20.625,'04b-reponse':9.81,
    '05-question':20.93,'05b-reponse':12.46,'06-appris':11.205,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-plus-moins':1.2,'02-calcul':1.2,'03-piege':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pm,ca,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tRose0=m0('Rose'), tVingtQ0=m0('vingt-quatre'), tHuit0=m0('huit'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-plus-moins',w,n), tPlus1=m1('plus'), tMoins1=m1('moins'), tUtilise1=m1('utilise'), tMoins1b=m1('moins',2);
  const m2=(w,n=1)=>mot('02-calcul',w,n), tEnleve2=m2("j'enlève"), tVingtQ2=m2('Vingt-quatre'), tMoins2=m2('moins',2), tHuit2=m2('huit'), tSeize2=m2('seize'), tSeize2b=m2('seize',2);
  const m3=(w,n=1)=>mot('03-piege',w,n), tPlus3=m3('plus'), tTrente3=m3('trente'), tDix3=m3('dix'), tPlus3b=m3('plus',2), tApprenti3=m3('apprenti'), tMoins3=m3('moins'),
    tTrente3b=m3('trente',2), tMoins3b=m3('moins',2), tDix3b=m3('dix',2), tVingt3=m3('vingt');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuinzeQ=mq1('quinze'), tEncoreQ=mq1('encore'), tSixQ=mq1('six');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tPlusR1=mr1('plus'), tAjoute1=mr1("J'ajoute"), tQuinze1=mr1('Quinze'), tPlus1r=mr1('plus',2), tSix1=mr1('six'), tVingt1=mr1('vingt');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuaranteQ=mq2('quarante'), tDouzeQ=mq2('douze'), tPlusQ=mq2('plus'), tApprentiQ=mq2('apprenti'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tRose2=mr2('Rose'), tApprenti2=mr2("L'apprenti"), tQuarante2=mr2('Quarante'), tMoins2r=mr2('moins',2), tDouze2=mr2('douze'), tVingtHuit2=mr2('vingt-huit'), tHistoire2=mr2("l'histoire");
  const mA=(w,n=1)=>mot('06-appris',w,n), tMotA=mA('mot'), tPlusA=mA('plus'), tPlusA2=mA('plus',2), tAjouteA=mA("j'ajoute"), tMoinsA2=mA('moins',2), tEnleveA=mA("j'enlève");
  const finTitre=tJe-.08;

  /* la pile : 24 planches (0 = en bas) ; un paquet de 10 = un écart et deux sangles ; les 8 du haut partent sur l'établi */
  const PX=455, PW=270, PE=16, Y0=690;
  const yPl=i=>Y0-(i+.5)*PE-Math.floor(i/10)*8;
  const yEt=j=>520-(j+.5)*PE; /* sur l'établi */
  function pile(c,T){ const part=i=>i>=16&&T>=tUtilise1+(23-i)*.08;
    for(let i=0;i<24;i++){ let x=PX, y=yPl(i);
      if(i>=16&&T>=pm){ const t=tUtilise1+(23-i)*.08, u=entreE(T,t,t+.7); if(u>0){ const j=23-i, xe=895, ye=yEt(7-j); x=PX+(xe-PX)*u; y=y+(ye-y)*u-Math.sin(u*Math.PI)*60; } }
      if(T<tVingtQ0-.4&&T<pm) continue;
      const lu=(T<pm&&T>=tHuit0&&i>=16)?.8:(T>=ca&&T>=tSeize2b&&i<16&&T<pi?.6:0);
      plancheOp1E(c,x,y,PW,PE-1,i,lu); }
    /* les sangles des paquets de 10 complets */
    for(const g of [0,1]){ if(g===1&&T>=pm&&T>=tUtilise1) continue; const yb=yPl(g*10)+PE/2, yh=yPl(g*10+9)-PE/2;
      c.fillStyle='#c92a2a'; for(const dx of [-80,80]) c.fillRect(PX+dx-6,yh-3,12,yb-yh+6); }
  }

  /* question 1 : 15 chaises (3 rangées de 5), 6 autres arrivent (une rangée de 6) */
  const CH=[]; for(let i=0;i<15;i++) CH.push([62+(i%5)*80,290+Math.floor(i/5)*124]);
  const CH6=[]; for(let i=0;i<6;i++) CH6.push([52+i*66,655]);
  function chaises(c,T){
    CH.forEach(([x,y],i)=>{ const t=tQuinzeQ+i*.06; if(T>=t) chaiseE(c,x,y,1.35,{z:T>=r1?1:zoom(T,t,.35),coul:'#4dabf7',lueur:T>=r1&&T>=tQuinze1&&T<tPlus1r?.7:0}); });
    CH6.forEach(([x,y],i)=>{ const t=tEncoreQ+i*.12; if(T<t) return; const u=T>=r1?1:entreE(T,t,t+.8);
      chaiseE(c,x+(600-x)*(1-u),y,1.2,{coul:'#ff922b',lueur:T>=r1&&T>=tSix1&&T<tVingt1?.7:0}); });
    if(T>=tQuinzeQ) rondNombreE(c,'15',450,410,40,{z:zoom(T,tQuinzeQ,.5)});
    if(T>=tSixQ) rondNombreE(c,'6',450,600,40,{z:zoom(T,tSixQ,.5),coul:CRAIE.ok});
    if(T>=r1){ if(T>=tPlusR1) ecrire(c,'plus → j\'ajoute',240,36,48*zoom(T,tPlusR1,.4),CRAIE.ok);
      if(T>=tQuinze1){ bandeauE(c,240,108,440,76,entreE(T,tQuinze1-.2,tQuinze1+.1));
        formuleE(c,T,240,108,['15','+','6','=','21'],[tQuinze1,tPlus1r,tSix1,tVingt1,tVingt1],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); } }
  }
  /* question 2 : la boîte de vis de Rose (40) et celle de l'apprenti (?) ; « 12 de plus » sous celle de Rose */
  function vis(c,T){
    if(T>=tQuaranteQ-.2){ boiteClousOp1E(c,130,430,200,230,{vis:true,num:T>=tQuaranteQ?'40':'',z:T>=r2?1:zoom(T,tQuaranteQ-.2,.4),lueur:T>=r2&&T>=tRose2&&T<tApprenti2?.7:0});
      ecrire(c,'Rose',130,470,44,CRAIE.blanc); }
    if(T>=tPlusQ) ecrire(c,'12 de plus',130,540,50*zoom(T,tPlusQ,.4),'#ffa94d');
    if(T>=tApprentiQ-.2){ const rempli=T>=r2&&T>=tMoins2r;
      boiteClousOp1E(c,360,430,160,165,{vis:true,pointille:!rempli,num:rempli&&T>=tVingtHuit2?'28':(T>=tCombienQ2?'?':''),coulNum:rempli?CRAIE.ok:CRAIE.jaune,z:T>=r2?1:zoom(T,tApprentiQ-.2,.4),lueur:T>=r2&&T>=tApprenti2&&T<tQuarante2?.7:0});
      ecrire(c,'apprenti',360,470,44,CRAIE.blanc); }
    if(T>=r2&&T>=tQuarante2){ bandeauE(c,240,640,440,90,entreE(T,tQuarante2-.2,tQuarante2+.1));
      formuleE(c,T,240,640,['40','−','12','=','28'],[tQuarante2,tMoins2r,tDouze2,tVingtHuit2,tVingtHuit2],64,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
    if(T>=r2&&T>=tHistoire2) ecrire(c,"l'histoire décide !",240,110,52*zoom(T,tHistoire2,.4),CRAIE.jaune);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tMotA) ecrire(c,'un seul mot ne décide pas',528,175,62*zoom(T,tMotA,.4),'#ffa94d');
      if(T>=tPlusA) ecrire(c,'je cherche plus, ou moins ?',528,305,62*zoom(T,tPlusA,.4),CRAIE.blanc);
      if(T>=tPlusA2){ ecrire(c,'plus →',400,450,80*zoom(T,tPlusA2,.4),CRAIE.ok); }
      if(T>=tAjouteA) ecrire(c,"j'ajoute",660,450,80*zoom(T,tAjouteA,.4),CRAIE.ok);
      if(T>=tMoinsA2) ecrire(c,'moins →',400,590,80*zoom(T,tMoinsA2,.4),'#ff8787');
      if(T>=tEnleveA) ecrire(c,"j'enlève",660,590,80*zoom(T,tEnleveA,.4),'#ff8787');
      tab.maj(); return; }
    if(T>=q2){ vis(c,T); tab.maj(); return; }
    if(T>=q1){ chaises(c,T); tab.maj(); return; }

    if(T>=pi){ /* le piège du mot « plus » : les boîtes de clous */
      if(T>=tPlus3) ecrire(c,'Attention au mot « plus » !',528,70,62*zoom(T,tPlus3,.4),'#ffa94d');
      if(T>=tTrente3-.3){ boiteClousOp1E(c,300,450,280,250,{num:T>=tTrente3?'30':'',z:zoom(T,tTrente3-.3,.4)}); ecrire(c,'Rose',300,500,50,CRAIE.blanc); }
      if(T>=tPlus3b) ecrire(c,'10 de plus',300,570,62*zoom(T,tPlus3b,.4),'#ffa94d');
      if(T>=tApprenti3-.2){ const plein=T>=tVingt3;
        boiteClousOp1E(c,760,450,220,185,{pointille:!plein,num:plein?'20':'?',coulNum:plein?CRAIE.ok:CRAIE.jaune,z:zoom(T,tApprenti3-.2,.4)}); ecrire(c,'apprenti',760,500,50,CRAIE.blanc); }
      if(T>=tMoins3) ecrire(c,'moins',760,175,60*zoom(T,tMoins3,.4),'#ff8787');
      if(T>=tTrente3b){ bandeauE(c,528,650,560,100,entreE(T,tTrente3b-.2,tTrente3b+.1));
        formuleE(c,T,528,650,['30','−','10','=','20'],[tTrente3b,tMoins3b,tDix3b,tVingt3,tVingt3],78,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }

    atelierOp1E(c); etabliOp1E(c,770,1040,520);
    menuisiereOp1E(c,150,700,1.25,{z:zoom(T,tRose0-.3,.4),salut:T>=tRose0&&T<tRose0+1.6?1:0,T});
    pile(c,T);
    if(T<pm){ if(T>=tVingtQ0) rondNombreE(c,'24',PX,235,54,{z:zoom(T,tVingtQ0,.5)});
      if(T>=tHuit0) rondNombreE(c,'8',PX+200,yPl(20),46,{z:zoom(T,tHuit0,.5),coul:'#ffa94d'});
      if(T>=tCombien0) rondNombreE(c,'?',PX+230,150,54,{z:zoom(T,tCombien0,.5),coul:'#e8590c'}); }
    else if(T<ca){
      if(T>=tPlus1){ bandeauE(c,528,80,640,100,1); c.font='800 66px "Segoe UI"'; const wa=c.measureText('plus ? ').width, wb=c.measureText('ou moins ?').width, x0=528-(wa+wb)/2;
        ecrire(c,'plus ? ',x0,82,66,CRAIE.ok,'left'); if(T>=tMoins1) ecrire(c,'ou moins ?',x0+wa,82,66,'#ff8787','left'); }
      if(T>=tMoins1b){ flecheBasOp1E(c,PX+190,230,380,entreE(T,tMoins1b-.2,tMoins1b+.4),'#ff8787'); ecrire(c,'moins',PX+330,300,56*zoom(T,tMoins1b,.4),'#ff8787'); } }
    else {
      flecheBasOp1E(c,PX+190,230,380,1,'#ff8787');
      if(T>=tEnleve2) ecrire(c,"j'enlève",PX,240,60*zoom(T,tEnleve2,.4),'#ff8787');
      if(T>=tVingtQ2){ bandeauE(c,528,90,600,120,entreE(T,tVingtQ2-.2,tVingtQ2+.1));
        formuleE(c,T,528,90,['24','−','8','=','16'],[tVingtQ2,tMoins2,tHuit2,tSeize2,tSeize2],88,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
      if(T>=tSeize2b) rondNombreE(c,'16',PX+190,yPl(13),46,{z:zoom(T,tSeize2b,.5),coul:CRAIE.ok}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de chaises en tout ?'),qa('Quelle opération ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb("Combien de vis a l'apprenti ?"),qb('Quel calcul ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['une soustraction',tqa('A',2),tqa('soustraction')],['une addition',tqa('B'),tqa('addition')],['une multiplication',tqa('C'),tqa('multiplication')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('15 + 6 = 21',[tQuinze1,tPlus1r,tSix1,tVingt1,tVingt1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['40 − 12',tqb('A',3),tqb('douze',2)],['40 + 12',tqb('B'),tqb('douze',3)],['12 − 40',tqb('C'),tqb('quarante',4)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('40 − 12 = 28',[tQuarante2,tMoins2r,tDouze2,tVingtHuit2,tVingtHuit2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-calcul')-.6,'Plus,<br>ou moins ?');
  return { clips,FIN,titre:'Les planches de la menuisière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pm,ca,pi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=ca&&T>=tSeize2b&&T<pi)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
