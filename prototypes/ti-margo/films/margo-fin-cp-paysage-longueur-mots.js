/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 01 : « Les serpents du jardin » (micro cp_longueur_lexique), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-longueur-mots-paysage.json.
   Deux serpents en jouet : le vert est long, l'orange est court ; le ballon est près de moi, l'arbre est loin.
   Questions : quel crayon est le plus court → B ; qui est le plus loin de la niche → C (le chat). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 520) ; la carte est à droite.
   Dessins locaux du paquet « longueurs » (fille 1) : serpentLgE, crayonLgE, nicheLgE, emojiLgE, repereLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['longueur-mots']=function(outils){
  const DUR={'00-accroche':8.8,'01-long-court':4.79,'02-pres-loin':6.91,'03-dire':5.345,'04-question':8.535,'04b-reponse':6.475,
    '05-question':12.13,'05b-reponse':9.485,'06-appris':8.4,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-long-court':1,'02-pres-loin':1,'03-dire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,lc,pl,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tSerpents=m0('serpents'), tTaille0=m0('taille');
  const ml=(w,n=1)=>mot('01-long-court',w,n), tLong=ml('long'), tCourt=ml('court');
  const mp=(w,n=1)=>mot('02-pres-loin',w,n), tPres1=mp('près'), tLoin1=mp('loin'), tBallon=mp('ballon'), tPres2=mp('près',2), tArbre=mp("L'arbre"), tLoin2=mp('loin',2);
  const md=(w,n=1)=>mot('03-dire',w,n), tLongD=md('Long'), tCourtD=md('court'), tTailleD=md('taille'), tPresD=md('Près'), tLoinD=md('loin'), tPlaceD=md('place');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuel1=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tPremier=mr1('premier'), tCourt1=mr1('court');
  const mq2=(w,n=1)=>mot('05-question',w,n), tNiche2=mq2('niche');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tFond=mr2('fond'), tLoin2r=mr2('loin'), tChien2=mr2('chien'), tPres2r=mr2('près');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLongA=mA('Long'), tTailleA=mA('taille'), tPresA=mA('Près'), tPlaceA=mA('place'), tCompareA=mA('compare');
  const finTitre=tDans-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* un serpent en jouet, bien droit : la queue en xa, la tête en xb, centré sur y */
  function serpentLgE(c,xa,xb,y,coul,{z=1,h=50,fonce='rgba(0,0,0,.25)',lueur=0,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2, R=h*.62;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    if(lueur>0) { c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(xa-14,y-R-14,xb-xa+28,2*R+28,R); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4;
    c.beginPath(); c.moveTo(xa,y); c.quadraticCurveTo(xa+h*1.2,y-h/2,xa+h*2.2,y-h/2); c.lineTo(xb-R,y-h/2); c.lineTo(xb-R,y+h/2); c.lineTo(xa+h*2.2,y+h/2); c.quadraticCurveTo(xa+h*1.2,y+h/2,xa,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=fonce; for(let x=xa+h*2.4;x<xb-R*1.8;x+=h*1.1){ c.beginPath(); c.ellipse(x,y,h*.22,h*.42,0,0,7); c.fill(); }
    c.fillStyle=coul; c.beginPath(); c.ellipse(xb-R,y,R,R*.92,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(xb-R*.85,y-R*.38,R*.26,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(xb-R*.75,y-R*.36,R*.13,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(xb-R*.75,y+R*.1,R*.38,.2,1.4); c.stroke();
    c.restore(); }
  /* le crayon : la gomme à gauche (xa), la mine à droite (xb), couché sur yBas */
  function crayonLgE(c,xa,xb,yBas,{z=1,h=40,coul='#fcc419',a=1}={}){ if(z<=0||a<=0) return; const L=xb-xa, k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.lineWidth=4; c.strokeStyle='#212529'; c.lineJoin='round';
    const g=Math.min(h*.9,L*.12), b=g*.5, p=Math.min(h*1.3,L*.18);
    c.fillStyle='#faa2c1'; c.beginPath(); c.roundRect(xa,y-h/2,g+6,h,[h*.3,0,0,h*.3]); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.rect(xa+g,y-h/2,b,h); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.rect(xa+g+b,y-h/2,L-g-b-p,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(xa+g+b,y); c.lineTo(xb-p,y); c.stroke(); c.strokeStyle='#212529';
    c.fillStyle='#f4d6a0'; c.beginPath(); c.moveTo(xb-p,y-h/2); c.lineTo(xb,y); c.lineTo(xb-p,y+h/2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(xb-p*.35,y-h*.175); c.lineTo(xb,y); c.lineTo(xb-p*.35,y+h*.175); c.closePath(); c.fill();
    c.restore(); }
  /* la niche du chien : (x, yBas) = le milieu du bas */
  function nicheLgE(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.08,z), h=w*.8; c.save(); c.translate(x,yBas); c.scale(k,k);
    c.fillStyle='#e9a23b'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h*.62,w,h*.62); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-w*.62,-h*.6); c.lineTo(0,-h); c.lineTo(w*.62,-h*.6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#3b2410'; c.beginPath(); c.moveTo(-w*.2,0); c.lineTo(-w*.2,-h*.3); c.arc(0,-h*.3,w*.2,Math.PI,0); c.lineTo(w*.2,0); c.closePath(); c.fill(); c.restore(); }
  function emojiLgE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* un trait pointillé vertical (le départ commun, ou le bout d'un objet) */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  function fondLgE(c,s,x,y,taille){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+taille*.7, h=taille*1.25;
    c.fillStyle='rgba(31,59,44,.88)'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h*.3); c.fill(); c.restore(); }
  function etiqLgE(c,s,x,y,T,t,coul=CRAIE.jaune,taille=56){ if(T<t) return; const z=zoom(T,t,.4); fondLgE(c,s,x,y,taille*z); ecrire(c,s,x,y,taille*z,coul); }

  /* ---------- la scène ---------- */
  const VERT='#51cf66', ORANGE='#ff922b';
  function jardin(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,250); c.fillStyle='#8ce99a'; c.fillRect(0,250,1056,470);
    c.fillStyle='#69db7c'; for(let k=0;k<26;k++){ const x=(k*97+30)%1056, y=280+(k*53)%420; c.beginPath(); c.moveTo(x,y); c.lineTo(x+6,y-22); c.lineTo(x+12,y); c.fill(); } }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      serpentLgE(c,100,560,170,VERT,{h:60}); serpentLgE(c,100,330,290,ORANGE,{h:60});
      etiqLgE(c,'long',700,180,T,tLongA,CRAIE.ok,60); etiqLgE(c,'court',700,290,T,mA('court'),CRAIE.r1,60); etiqLgE(c,'la taille',920,235,T,tTailleA,CRAIE.blanc,54);
      emojiLgE(c,'⚽',170,455,120); emojiLgE(c,'🌳',520,445,130);
      etiqLgE(c,'près',170,565,T,tPresA,CRAIE.ok,56); etiqLgE(c,'loin',520,565,T,mA('loin'),CRAIE.r1,56); etiqLgE(c,'la place',820,510,T,tPlaceA,CRAIE.blanc,54);
      if(T>=tCompareA) ecrire(c,'je compare en regardant bien',528,665,54*zoom(T,tCompareA,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q2){ /* qui est le plus loin de la niche ? */
      jardin(c); const enR=T>=r2, Y=450;
      nicheLgE(c,85,Y,150); emojiLgE(c,'🐕',228,Y-48,120,{z:zoom(T,mq2('chien'),.4)});
      c.fillStyle='#8a5a2b'; c.fillRect(322,Y-230,24,230); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(334,Y-262,82,0,7); c.fill();
      c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.moveTo(334,Y-165); c.lineTo(396,Y-198); c.stroke();
      emojiLgE(c,'🐦',398,Y-240,90,{z:zoom(T,mq2("l'oiseau"),.4)});
      emojiLgE(c,'🐈',465,Y-44,110,{z:zoom(T,mq2('chat'),.4)});
      [[mq2('A'),'A',228,Y+72],[mq2('B'),'B',334,Y-110],[mq2('C'),'C',465,Y+72]].forEach(([t,l,x,y],k)=>{ if(T>=t) rondNombreE(c,l,x,y,34,{z:zoom(T,t,.5),coul:enR&&T>=tC2&&k===2?CRAIE.ok:CRAIE.jaune}); });
      if(enR&&T>=tFond){ const u=entreE(T,tFond,tFond+.7); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=9; const xe=150+(445-150)*u;
        c.beginPath(); c.moveTo(150,Y+150); c.lineTo(xe,Y+150); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(472,Y+150); c.lineTo(442,Y+133); c.lineTo(442,Y+167); c.closePath(); c.fill(); } }
      etiqLgE(c,'loin',310,Y+222,T,enR?tLoin2r:1e9,CRAIE.ok,58);
      etiqLgE(c,'près',150,Y-170,T,enR?tPres2r:1e9,CRAIE.r1,54);
      if(!enR&&T>=tNiche2) ecrire(c,'?',480,90,100*zoom(T,tNiche2,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* quel crayon est le plus court ? alignés à gauche */
      const enR=T>=r1, X0=100;
      repereLgE(c,X0,110,600,1,CRAIE.blanc);
      [[mq1('A'),X0+300,200,'#4dabf7'],[mq1('B'),X0+120,360,'#e64980'],[mq1('C'),X0+400,520,'#fcc419']].forEach(([t,xb,y,coul],k)=>{
        const bon=enR&&T>=tB1&&k===1, pale=enR&&T>=tB1&&k!==1;
        if(bon) lueurCP(c,(X0+xb)/2,y-22,90,entreE(T,tB1,tB1+.3));
        crayonLgE(c,X0,xb,y,{h:58,coul,a:pale?.35:1});
        rondNombreE(c,['A','B','C'][k],50,y-29,32,{z:T>=t?zoom(T,t,.5):0,coul:bon?CRAIE.ok:CRAIE.jaune}); });
      if(enR&&T>=tPremier) repereLgE(c,X0+120,290,420,entreE(T,tPremier,tPremier+.3),CRAIE.ok);
      if(enR&&T>=tCourt1) ecrire(c,'le plus court',310,640,56*zoom(T,tCourt1,.4),CRAIE.ok);
      if(!enR&&T>=tQuel1) ecrire(c,'?',470,90,100*zoom(T,tQuel1,.5),CRAIE.jaune);
      tab.maj(); return; }

    jardin(c);
    if(T<pl){ /* les deux serpents : en vrac, puis l'un sous l'autre */
      const u=T>=lc?douxE(entreE(T,lc,lc+.9)):0;
      const ya=380+(300-380)*u, yb=560+(470-560)*u, xa=300+(150-300)*u, xb2=520+(150-520)*u;
      if(u>0) repereLgE(c,150,220,560,u,CRAIE.blanc);
      serpentLgE(c,xa,xa+640,ya,VERT,{z:zoom(T,tSerpents-.2,.4),h:70});
      serpentLgE(c,xb2,xb2+280,yb,ORANGE,{z:zoom(T,tSerpents,.4),h:70});
      etiqLgE(c,'long',150+640+90,300,T,tLong,CRAIE.ok,64); etiqLgE(c,'court',150+280+130,470,T,tCourt,CRAIE.r1,64);
      tab.maj(); return; }
    if(T<di){ /* près et loin : le ballon tout près de moi, l'arbre au fond */
      c.fillStyle='#8ce99a'; c.fillRect(0,250,1056,470);
      c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(860,270,260,60,0,Math.PI,0); c.fill();
      emojiLgE(c,'🌳',860,195,170,{z:zoom(T,tArbre-.2,.4)});
      emojiLgE(c,'⚽',140,545,200,{z:zoom(T,tBallon-.2,.4)});
      if(T<tBallon) etiqLgE(c,'près',330,130,T,tPres1,CRAIE.ok,80);
      if(T<tBallon) etiqLgE(c,'loin',650,130,T,tLoin1,CRAIE.r1,80);
      etiqLgE(c,'près',330,560,T,tPres2,CRAIE.ok,72); etiqLgE(c,'loin',860,370,T,tLoin2,CRAIE.r1,72);
      if(T>=tLoin2){ const u=entreE(T,tLoin2,tLoin2+.8); c.save(); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.moveTo(60,470); c.lineTo(60+(780-60)*u,470-(470-300)*u); c.stroke(); c.restore(); }
      tab.maj(); return; }
    /* le récapitulatif */
    serpentLgE(c,80,520,300,VERT,{h:58}); serpentLgE(c,80,280,420,ORANGE,{h:58});
    etiqLgE(c,'long',620,300,T,tLongD,CRAIE.ok,58); etiqLgE(c,'court',620,420,T,tCourtD,CRAIE.r1,58);
    emojiLgE(c,'⚽',200,570,120); emojiLgE(c,'🌳',560,555,130);
    etiqLgE(c,'près',330,580,T,tPresD,CRAIE.ok,58); etiqLgE(c,'loin',700,580,T,tLoinD,CRAIE.r1,58);
    etiqLgE(c,'la taille',870,360,T,tTailleD,CRAIE.blanc,58); etiqLgE(c,'la place',880,665,T,tPlaceD,CRAIE.blanc,58);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel crayon est le plus court ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Qui est le plus loin de la niche ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['',tqa('A'),tqa('A')],['',tqa('B'),tqa('B')],['',tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE("C'est le plus court",[mr1("C'est"),mr1('le',3),mr1('plus'),tCourt1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le chien',tqb('A'),tqb('chien')],["l'oiseau",tqb('B'),tqb("l'oiseau")],['le chat',tqb('C'),tqb('chat')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('Le chat est tout au fond',[mr2('Le'),mr2('chat'),mr2('est'),mr2('tout'),mr2('au'),tFond])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-long-court')-.4,'Long ou court ?<br>Près ou loin ?');
  return { clips,FIN,titre:'Les serpents du jardin',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,lc,pl,di,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
