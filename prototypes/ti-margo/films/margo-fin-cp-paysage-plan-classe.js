/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 09 : « Le plan de la classe » (micro cp_reperage_quadrillage), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-plan-classe-paysage.json.
   La classe vue de côté, puis vue d'en haut : le plan (tableau en haut, porte à gauche, fenêtre à droite, 6 tables).
   Ma table : devant, côté fenêtre. L'étoile : au fond, côté porte.
   Questions : la table de Jade, près du tableau et de la porte → A ; la gomme entre les deux tables du milieu → C.
   ⭐ Questions et réponses à gauche (x < 520). ⛔ Aucun nombre ni coordonnée sur le plan. Ceinture blanche.
   Dessins locaux du paquet « repérage » (fille 1) : emojiRpE, flecheRpE, etoileRpE, planClasseRpE.
   ============================================================ */
FILMS['plan-classe']=function(outils){
  const DUR={'00-accroche':6.94,'01-plan':10.89,'02-ma-place':7.405,'03-objet':5.475,'04-question':11.95,'04b-reponse':5.84,
    '05-question':11.565,'05b-reponse':4.925,'06-appris':10.885,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-plan':1,'02-ma-place':1,'03-objet':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pl,mp,ob,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tVoici=m0('Voici'), tHaut0=m0('haut'), tOiseau=m0('oiseau');
  const mp_=(w,n=1)=>mot('01-plan',w,n), tPlan=mp_('plan'), tTableau=mp_('tableau'), tPorte=mp_('porte'), tFenetre=mp_('fenêtre'), tRect=mp_('rectangle'), tTable=mp_('table');
  const mm=(w,n=1)=>mot('02-ma-place',w,n), tDevantM=mm('devant'), tTableauM=mm('tableau'), tFenetreM=mm('fenêtre'), tIci=mm('ici');
  const mo=(w,n=1)=>mot('03-objet',w,n), tEtoile=mo('étoile'), tFond=mo('fond'), tPorteO=mo('porte');
  const mq1=(w,n=1)=>mot('04-question',w,n), tJade=mq1('Jade'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C'), tLaquelle=mq1('laquelle');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tTableauR=mr1('tableau'), tPorteR=mr1('porte');
  const mq2=(w,n=1)=>mot('05-question',w,n), tGomme=mq2('gomme'), tOu2=mq2('Où'), tA2=mq2('A'), tB2=mq2('B'), tC2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2r=mr2('C'), tEntre2=mr2('Entre'), tLa2=mr2('là');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPlanA=mA('plan'), tReperes=mA('repères'), tUtilise=mA("j'utilise");
  const finTitre=tVoici-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }
  function etoileRpE(c,x,y,r,{z=1,coul='#fcc419'}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath();
    for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*.45:r; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* LE PLAN DE LA CLASSE vu d'en haut, dans le rectangle P : tableau en haut, porte sur le mur de gauche (au milieu), fenêtre sur le mur de droite,
     6 tables (2 colonnes × 3 rangées). Renvoie le centre de chaque table : tables[rangée][colonne] (rangée 0 = devant, colonne 0 = côté porte).
     z = apparition ; noms = {tableau, porte, fenetre} : taille des étiquettes (0 = cachée) ; lueurs = {'r,c': u} */
  function planClasseRpE(c,P,{z=1,noms={},lueurs={},tables=1,et=1}={}){ if(z<=0) return null; const k=Math.min(1.06,z), cx=P.x+P.w/2, cy=P.y+P.h/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(P.x+8,P.y+8,P.w,P.h); c.fillStyle='#fff4e6'; c.fillRect(P.x,P.y,P.w,P.h);
    c.strokeStyle='#495057'; c.lineWidth=12; c.strokeRect(P.x,P.y,P.w,P.h);
    c.fillStyle='#1f3b2c'; c.fillRect(P.x+P.w*.25,P.y+8,P.w*.5,P.h*.05); c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.strokeRect(P.x+P.w*.25,P.y+8,P.w*.5,P.h*.05);
    const yp1=P.y+P.h*.45, yp2=P.y+P.h*.62; c.fillStyle='#fff4e6'; c.fillRect(P.x-8,yp1,16,yp2-yp1);
    c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(P.x,yp1); c.lineTo(P.x+(yp2-yp1),yp1); c.stroke();
    c.lineWidth=3; c.setLineDash([8,7]); c.beginPath(); c.arc(P.x,yp1,yp2-yp1,0,Math.PI/2); c.stroke(); c.setLineDash([]);
    c.fillStyle='#a5d8ff'; c.fillRect(P.x+P.w-8,P.y+P.h*.22,16,P.h*.5); c.strokeStyle='#1971c2'; c.lineWidth=3; c.strokeRect(P.x+P.w-8,P.y+P.h*.22,16,P.h*.5);
    const T=[[.32,.32],[.32,.68],[.54,.32],[.54,.68],[.76,.32],[.76,.68]], tw=P.w*.26, th=P.h*.1, centres=[[],[],[]];
    T.forEach(([ry,rx],i)=>{ const x=P.x+P.w*rx, y=P.y+P.h*ry, rg=Math.floor(i/2), co=i%2; centres[rg][co]=[x,y];
      const l=lueurs[rg+','+co]||0; if(l>0) lueurCP(c,x,y,tw*.75,l);
      if(tables>0){ c.globalAlpha=Math.min(1,tables); c.fillStyle=l>0?'#ffd43b':'#c77d3a'; c.fillRect(x-tw/2,y-th/2,tw,th); c.strokeStyle='#6b3e1e'; c.lineWidth=4; c.strokeRect(x-tw/2,y-th/2,tw,th); c.globalAlpha=1; } });
    if(noms.tableau) ecrire(c,'tableau',cx,P.y+P.h*.15,noms.tableau,'#343a40');
    if(noms.porte) ecrire(c,'porte',P.x+P.w*.14,P.y+P.h*.405,noms.porte,'#8a5a2b');
    if(noms.fenetre) ecrire(c,'fenêtre',P.x+P.w*.86-noms.fenetre*1.2,P.y+P.h*.9,noms.fenetre,'#1971c2');
    c.restore(); return centres; }

  /* ---------- la scène ---------- */
  const GP={x:200,y:60,w:660,h:600};             /* le grand plan (histoire) */
  const QP={x:40,y:50,w:470,h:540};              /* le plan des questions (à gauche) */
  /* la classe vue de côté (accroche) */
  function classeCote(c,a){ c.save(); c.globalAlpha=a; c.fillStyle='#fff4e6'; c.fillRect(40,60,976,520); c.fillStyle='#c98b4d'; c.fillRect(40,580,976,100);
    c.fillStyle='#1f3b2c'; c.fillRect(330,110,400,200); c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.strokeRect(330,110,400,200);
    c.fillStyle='#a0522d'; c.fillRect(90,250,130,330); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(195,420,9,0,7); c.fill();
    c.fillStyle='#a5d8ff'; c.fillRect(830,140,150,180); c.strokeStyle='#fff'; c.lineWidth=8; c.strokeRect(830,140,150,180); c.beginPath(); c.moveTo(905,140); c.lineTo(905,320); c.stroke();
    [[330,560],[560,560],[790,560]].forEach(([x,y])=>{ c.fillStyle='#c77d3a'; c.fillRect(x-90,y-95,180,22); c.fillStyle='#6b3e1e'; c.fillRect(x-80,y-73,14,73); c.fillRect(x+66,y-73,14,73); });
    c.fillStyle='#e8590c'; c.fillRect(470,420,130,50); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      /* 3e nombre = taille maxi pendant le zoom : la ligne longue ne grossit pas (elle sortait du tableau, « fen » coupé dans la HD) */
      const L=[[tPlanA,'un plan, c\'est vu d\'en haut',170,66],[tReperes,'des repères : tableau, porte, fenêtre',330,54],[tUtilise,'près, loin, entre',490,66]];
      L.forEach(([t,s,y,mx])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(70,y,12,0,7); c.fill(); ecrire(c,s,100,y,Math.min(54*zoom(T,t,.4),mx),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    const N={tableau:44,porte:40,fenetre:40};
    if(T>=q2){ /* la gomme entre les deux tables du milieu */
      const enR=T>=r2, ce=planClasseRpE(c,QP,{noms:N,lueurs:enR&&T>=tEntre2?{'1,0':.6,'1,1':.6}:{}});
      const pos={A:[(ce[0][0][0]+ce[0][1][0])/2,ce[0][0][1]],B:[(ce[2][0][0]+ce[2][1][0])/2,ce[2][0][1]],C:[(ce[1][0][0]+ce[1][1][0])/2,ce[1][0][1]]};
      const tl={A:tA2,B:tB2,C:tC2};
      ['A','B','C'].forEach(l=>{ const [x,y]=pos[l], bon=enR&&l==='C'; if(enR&&!bon) return; if(T>=tl[l]) rondNombreE(c,l,x,y,36,{z:zoom(T,tl[l],.5),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      /* la gomme : dessinée à côté du plan pendant la question, posée sur C à la réponse */
      const u=enR?douxE(entreE(T,tLa2,tLa2+.6)):0, [gx,gy]=[QP.x+QP.w-60+(pos.C[0]-QP.x-QP.w+60)*u, QP.y+QP.h+20+(pos.C[1]+48-QP.y-QP.h-20)*u];
      if(T>=tGomme){ c.save(); c.translate(gx,gy); const k=zoom(T,tGomme,.4); c.scale(k,k); c.fillStyle='#f783ac'; c.fillRect(-38,-16,50,32); c.fillStyle='#4dabf7'; c.fillRect(12,-16,26,32); c.strokeStyle='#212529'; c.lineWidth=3; c.strokeRect(-38,-16,76,32); c.restore(); }
      tab.maj(); return; }
    if(T>=q1){ /* la table de Jade : près du tableau et près de la porte */
      const enR=T>=r1, ce=planClasseRpE(c,QP,{noms:N,lueurs:enR&&T>=tA1?{'0,0':entreE(T,tA1,tA1+.4)}:{}});
      const pos={A:ce[0][0],B:ce[1][1],C:ce[2][1]}, tl={A:tAQ,B:tBQ,C:tCQ};
      ['A','B','C'].forEach(l=>{ const [x,y]=pos[l], bon=enR&&l==='A'; if(enR&&!bon) return; if(T>=tl[l]) rondNombreE(c,l,x,y,36,{z:zoom(T,tl[l],.5),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      if(enR){ const [x,y]=pos.A;
        if(T>=tTableauR) flecheRpE(c,x+20,y-40,QP.x+QP.w*.32,QP.y+QP.h*.09,entreE(T,tTableauR,tTableauR+.3),'#e8590c',8);
        if(T>=tPorteR) flecheRpE(c,x-40,y+30,QP.x+20,QP.y+QP.h*.5,entreE(T,tPorteR,tPorteR+.3),'#e8590c',8); }
      tab.maj(); return; }

    /* l'histoire : la classe de côté, puis le plan */
    const bascule=entreE(T,tHaut0,tHaut0+.8);
    if(bascule<1) classeCote(c,(1-bascule)*Math.min(1,zoom(T,tVoici,.4)));
    if(bascule>0){
      const N1={tableau:T>=tTableau?44*zoom(T,tTableau,.4):0,porte:T>=tPorte?40*zoom(T,tPorte,.4):0,fenetre:T>=tFenetre?40*zoom(T,tFenetre,.4):0};
      const lt=T>=tRect&&T<mp?entreE(T,tRect,tRect+.4)*(1-entreE(T,tTable+.3,tTable+.8)):0;
      const lu={}; if(lt>0) ['0,0','0,1','1,0','1,1','2,0','2,1'].forEach(k=>lu[k]=lt);
      if(T>=mp&&T<ob&&T>=tFenetreM) lu['0,1']=entreE(T,tFenetreM,tFenetreM+.4);
      const ce=planClasseRpE(c,GP,{z:bascule,noms:N1,lueurs:lu});
      if(T>=mp&&T<ob&&T>=tIci){ const [x,y]=ce[0][1]; emojiRpE(c,'🦎',x,y,110,{z:zoom(T,tIci,.5)}); }
      if(T>=ob&&T>=tEtoile){ const [x,y]=ce[2][0]; etoileRpE(c,x,y+5,44,{z:zoom(T,tEtoile,.5)}); }
      if(T>=ob&&T>=tFond){ const [x,y]=ce[2][0]; ecrire(c,'au fond',x,y+85,38*zoom(T,tFond,.4),'#e8590c'); }
      if(T>=mp&&T<ob&&T>=tDevantM){ const [x,y]=ce[0][1]; ecrire(c,'devant',x,y+70,38*zoom(T,tDevantM,.4),'#e8590c'); }
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('La table de Jade est près du tableau, et près de la porte.')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('La gomme est tombée entre les deux tables du milieu.')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['',tqa('A'),tqa('A')],['',tqa('B'),tqa('B')],['',tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('devant, près du tableau',[mr1('devant'),mr1('près'),mr1('du'),tTableauR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tqb('A'),tqb('A')],['',tqb('B'),tqb('B')],['',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tC2r,'C !']],reponse:[phraseE('entre les deux tables du milieu',[tEntre2,mr2('les'),mr2('deux'),mr2('tables'),mr2('du'),mr2('milieu')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tTable+.5,'Le plan<br>de la classe');
  return { clips,FIN,titre:'Le plan de la classe',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pl,mp,ob,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tIci&&T<ob)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
