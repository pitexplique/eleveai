/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 04 : « Les coquillages du seau » (micro cp_add_calculer), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-calculer-paysage.json.
   6 coquillages dans mon seau, j'en trouve 3 : je garde le grand nombre dans ma tête (6), j'avance de 3 : 7, 8, 9 ; 6 + 3 = 9.
   Questions : le chat, 2 pelotes + 7 → B (9) ; 5 voitures rouges + 4 bleues → C (9). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['add-calculer']=function(outils){
  const DUR={'00-accroche':10.3,'01-grand':5.655,'02-avance':4.06,'03-resultat':4.65,'04-question':16.19,'04b-reponse':9.59,
    '05-question':14.53,'05b-reponse':10.345,'06-appris':7.715,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-grand':1,'02-avance':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,gr,av,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tSix0=m0('six'), tTrouve=m0('trouve'), tTrois0=m0('trois'), tCombien0=m0('Combien');
  const mg=(w,n=1)=>mot('01-grand',w,n), tSixG=mg('six'), tPlusG=mg('plus'), tTroisG=mg('trois'), tTete=mg('tête');
  const ma=(w,n=1)=>mot('02-avance',w,n), tSept=ma('sept'), tHuit=ma('huit'), tNeuf=ma('neuf');
  const mR=(w,n=1)=>mot('03-resultat',w,n), tSixR=mR('Six'), tPlusR=mR('plus'), tTroisR=mR('trois'), tNeufR=mR('neuf'), tNeufR2=mR('neuf',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tChat=mq1('chat'), tDeuxQ=mq1('deux'), tSeptQ=mq1('sept'), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tGrand1=mr1('grand'), tSept1=mr1('sept'), tAvance1=mr1("J'avance"), tHuit1=mr1('huit'), tNeuf1=mr1('neuf'), tNeuf1b=mr1('neuf',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tCinqQ=mq2('Cinq'), tQuatreQ=mq2('quatre'), tCombien2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCinq2=mr2('cinq'), tAvance2=mr2("J'avance"), tSix2=mr2('six'), tSept2=mr2('sept'), tHuit2=mr2('huit'), tNeuf2=mr2('neuf'), tNeuf2b=mr2('neuf',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tGrandA=mA('grand'), tAvanceA=mA("J'avance"), tDisA=mA('dis');
  const finTitre=tJe-.08;

  /* ---- la plage : le seau (6 coquillages), 3 coquillages dans le sable qui sautent dedans ---- */
  const SX=330, SY=650, SW=310;
  const DEDANS=[[265,412],[395,412],[330,392],[205,440],[330,446],[455,440]];
  const EN_PLUS=[[240,378],[420,378],[330,350]];
  const SABLE=[[640,610],[790,630],[940,610]];
  const COQ=['#ffc9c9','#ffe8cc','#d0bfff','#ffd8a8','#c5f6fa','#fcc2d7','#fff3bf','#b2f2bb','#ffc9c9'];
  function plage(c,T){
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,250); soleilMatinE(c,960,90,55,1); merE(c,T,240); sableE(c,330);
    const lueSeau=T>=tNeufR2&&T<q1?.6:0;
    if(lueSeau>0) lueurCP(c,SX,SY-170,175,lueSeau*.7);
    DEDANS.forEach(([x,y],k)=>{ const t=tSix0-.2+k*.07; if(T>=t) coquillageE(c,x,y,46,COQ[k],zoom(T,t,.4)); });
    EN_PLUS.forEach((p,j)=>{ const tj=[tSept,tHuit,tNeuf][j], t0=tTrouve+j*.12; if(T<t0) return;
      const u=entreE(T,tj-.5,tj), [x,y]=u>0?sautE(SABLE[j],p,u,160):SABLE[j];
      coquillageE(c,x,y,u>0?46:54,COQ[6+j],zoom(T,t0,.4),T>=tj&&T<tj+.8?.8:0);
      if(T>=tj&&T<q1) rondNombreE(c,String(7+j),SABLE[j][0],SABLE[j][1]-40,46,{z:zoom(T,tj,.5),coul:CRAIE.ok}); });
    seauE(c,SX,SY,SW);
    if(T>=tSix0&&T<re) rondNombreE(c,'6',SX,250,56,{z:zoom(T,tSix0,.5)});
    if(T>=tTrois0&&T<gr) rondNombreE(c,'3',790,470,56,{z:zoom(T,tTrois0,.5),coul:CRAIE.ok});
    if(T>=tCombien0&&T<gr) ecrire(c,'?',620,420,150*zoom(T,tCombien0,.5),CRAIE.jaune);
  }
  /* la bulle « dans ma tête » : le nombre que je garde, puis il avance */
  function bulleTete(c,T){ if(T<tTete-.2) return; let n='6';
    if(T>=tSept) n='7'; if(T>=tHuit) n='8'; if(T>=tNeuf) n='9';
    bulleE(c,140,130,210,160,20,280,'',46,zoom(T,tTete-.2,.4));
    const t=[tTete,tSept,tHuit,tNeuf][+n-6]; ecrire(c,n,140,130,125*zoom(T,t,.4),n==='6'?'#1971c2':'#2b8a3e'); }

  /* ---- question 1 : le chat, 2 pelotes ; on lui en donne 7 ---- */
  function pelote(c,x,y,r,coul,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.2,z); if(lueur>0) lueurCP(c,x,y,r*1.45,lueur);
    c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=4;
    for(let k=0;k<3;k++){ c.beginPath(); c.ellipse(x,y,r*(.85-k*.25),r*.92,.5+k*.6,0,7); c.stroke(); }
    c.beginPath(); c.moveTo(x+r*.7,y+r*.6); c.quadraticCurveTo(x+r*1.3,y+r*1.1,x+r*1.5,y+r*.8); c.stroke(); }
  const GROUPE=[[70,270],[165,270],[260,270],[355,270],[450,270],[70,370],[165,370]], VIDES=[[260,370],[355,370]];
  const PRES=[[335,645],[430,645]];
  function chat(c,T){
    c.fillStyle='#5c3d2e'; c.fillRect(0,690,1056,30);
    chatE(c,150,690,1.3,{T});
    GROUPE.forEach(([x,y],k)=>{ const t=tSeptQ-.6+k*.09; if(T<t) return; const u=entreE(T,t,t+.5);
      pelote(c,x,y-90*(1-douxE(u)),43,'#4dabf7',{lueur:T>=r1&&T>=tGrand1&&T<tAvance1+.3?.7:0}); });
    PRES.forEach((p,j)=>{ if(T<tDeuxQ-.1+j*.1) return; let pos=p, lu=0;
      if(T>=r1){ const tj=j?tNeuf1:tHuit1, u=entreE(T,tj-.5,tj); pos=sautE(p,VIDES[j],u,120); lu=T>=tj&&T<tj+.8?.8:0; }
      pelote(c,pos[0],pos[1],43,'#e64980',{z:T>=r1?1:zoom(T,tDeuxQ-.1+j*.1,.4),lueur:lu});
      if(T>=r1){ const tj=j?tNeuf1:tHuit1; if(T>=tj) rondNombreE(c,j?'9':'8',pos[0],pos[1],28,{coul:CRAIE.ok,z:zoom(T,tj,.5)}); } });
    if(T>=tSeptQ) rondNombreE(c,'7',260,160,48,{z:zoom(T,tSeptQ,.5),coul:T>=r1&&T>=tGrand1?CRAIE.ok:CRAIE.jaune});
    if(T<r1){ if(T>=tDeuxQ) rondNombreE(c,'2',382,548,44,{z:zoom(T,tDeuxQ,.5)});
      if(T>=tCombien1) ecrire(c,'?',310,375,110*zoom(T,tCombien1,.5),CRAIE.jaune); }
    else if(T>=tSept1) formuleE(c,T,240,62,['2','+','7','=','9'],[tSept1,tSept1,tSept1,tNeuf1b,tNeuf1b],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
  }

  /* ---- question 2 : le parking, 5 voitures rouges et 4 bleues ---- */
  function voiture(c,x,yBas,w,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,-w*.28,w*.55,lueur);
    const h=w*.34; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-w*.3,-h*1.75,w*.6,h*.9,h*.3); c.fill(); c.stroke();
    c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(-w*.24,-h*1.6,w*.21,h*.62,6); c.fill(); c.beginPath(); c.roundRect(w*.03,-h*1.6,w*.21,h*.62,6); c.fill();
    c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2,-h*1.05,w,h*.8,h*.25); c.fill(); c.stroke();
    c.fillStyle='#343a40'; for(const xx of [-w*.28,w*.28]){ c.beginPath(); c.arc(xx,-h*.22,w*.11,0,7); c.fill(); }
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(w*.45,-h*.75,w*.04,0,7); c.fill(); c.restore(); }
  const COLX=[90,240,390], RANGY=[230,360,490,620];
  const ROUGES=[[0,0],[1,0],[2,0],[0,1],[1,1]], BLEUES=[[0,2],[1,2],[2,2],[0,3]];
  function parking(c,T){
    c.fillStyle='#495057'; c.fillRect(0,0,1056,720);
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5; RANGY.forEach(y=>{ [15,165,315,465].forEach(x=>{ c.beginPath(); c.moveTo(x,y-100); c.lineTo(x,y+8); c.stroke(); }); });
    ROUGES.forEach(([i,j],k)=>{ const t=tCinqQ-.2+k*.08; if(T>=t) voiture(c,COLX[i],RANGY[j],140,'#e03131',{z:T>=r2?1:zoom(T,t,.4),lueur:T>=r2&&T>=tCinq2&&T<tAvance2+.3?.6:0}); });
    BLEUES.forEach(([i,j],k)=>{ const t=tQuatreQ-.2+k*.08; if(T<t) return; const tk=[tSix2,tSept2,tHuit2,tNeuf2][k];
      voiture(c,COLX[i],RANGY[j],140,'#1c7ed6',{z:T>=r2?1:zoom(T,t,.4),lueur:T>=r2&&T>=tk&&T<tk+.8?.8:0});
      if(T>=r2&&T>=tk) rondNombreE(c,String(6+k),COLX[i],RANGY[j]-48,30,{coul:CRAIE.ok,z:zoom(T,tk,.5)}); });
    if(T>=tCinqQ) rondNombreE(c,'5',COLX[2],RANGY[1]-45,48,{z:zoom(T,tCinqQ,.5),coul:T>=r2&&T>=tCinq2?CRAIE.ok:CRAIE.jaune});
    if(T>=tQuatreQ) rondNombreE(c,'4',COLX[1],RANGY[3]-45,48,{z:zoom(T,tQuatreQ,.5)});
    if(T<r2){ if(T>=tCombien2) ecrire(c,'?',COLX[2],RANGY[3]-45,110*zoom(T,tCombien2,.5),CRAIE.jaune); }
    else if(T>=tCinq2) formuleE(c,T,240,62,['5','+','4','=','9'],[tCinq2,tAvance2,tAvance2,tNeuf2b,tNeuf2b],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      [[tGrandA-.3,'1. je pars du grand nombre',220],[tAvanceA,'2. j’avance un par un',350],[tDisA,'3. je dis le dernier nombre',480]].forEach(([t,s,y],k)=>{
        if(T>=t) ecrire(c,s,528,y,66*zoom(T,t,.4),k===2?CRAIE.ok:CRAIE.blanc); });
      tab.maj(); return; }
    if(T>=q2){ parking(c,T); tab.maj(); return; }
    if(T>=q1){ chat(c,T); tab.maj(); return; }
    plage(c,T); bulleTete(c,T);
    if(T>=gr&&T<re&&T>=tSixG) formuleE(c,T,640,90,['6','+','3'],[tSixG,tPlusG,tTroisG],90,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    if(T>=re){ bandeauE(c,640,90,480,130,entreE(T,re-.2,re+.1)); formuleE(c,T,640,90,['6','+','3','=','9'],[tSixR,tPlusR,tTroisR,tNeufR,tNeufR],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de pelotes ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de voitures ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5',tqa('A',2),tqa('cinq')],['9',tqa('B'),tqa('neuf')],['8',tqa('C'),tqa('huit')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('2 + 7 = 9',[tSept1,tSept1,tSept1,tNeuf1b,tNeuf1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['8',tqb('A'),tqb('huit')],['1',tqb('B'),tqb('un')],['9',tqb('C'),tqb('neuf')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('5 + 4 = 9',[tCinq2,tAvance2,tAvance2,tNeuf2b,tNeuf2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-avance')-.3,'Calculer<br>6 + 3');
  return { clips,FIN,titre:'Les coquillages du seau',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,gr,av,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tNeufR2&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
