/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 04 : « La règle de l'écolier » (micro cp_longueur_regle), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-regle-paysage.json.
   La règle de 0 à 10 ; je pose le bout du crayon sur le 0 (pas sur le bord) ; il finit au 7 : 7 cm ; « cm ».
   Questions : la clé du 0 au 4 → B (4 cm) ; le piège du ruban du 1 au 6 → A (5 cm). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, la règle reste à gauche ; la carte, rétrécie, est tout à droite.
   Dessins locaux du paquet « longueurs » (fille 1) : regleLgE, crayonLgE, cleLgE, rubanLgE, repereLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['regle']=function(outils){
  const DUR={'00-accroche':10.01,'01-zero':7.59,'02-lire':6.655,'03-cm':4.5,'04-question':15.965,'04b-reponse':6.8,
    '05-question':19.325,'05b-reponse':12.66,'06-appris':8.695,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-zero':1,'02-lire':1,'03-cm':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ze,li,cm,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte{left:1440px!important;} #carte .tete{font-size:46px!important;padding:4px 16px!important;} #carte .choix{font-size:60px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tVoici=m0('Voici'), tRegle0=m0('règle'), tTraits=m0('traits'), tZero0=m0('zéro'), tUn0=m0('un'), tDeux0=m0('deux'), tCompte=m0('compte');
  const mz=(w,n=1)=>mot('01-zero',w,n), tPose=mz('pose'), tZeroZ=mz('zéro'), tBord=mz('bord'), tZeroZ2=mz('zéro',2);
  const ml=(w,n=1)=>mot('02-lire',w,n), tFinit=ml('finit'), tSeptL=ml('sept'), tSeptL2=ml('sept',2);
  const mcm=(w,n=1)=>mot('03-cm',w,n), tCentiC=mcm('Centimètres'), tCc=mcm('c'), tMc=mcm('m'), tSeptC=mcm('Sept');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCle=mq1('clé'), tZeroQ1=mq1('zéro');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tFinit1=mr1('finit'), tQuatre1=mr1('quatre'), tQuatre1b=mr1('quatre',2), tCm1=mr1('centimètres');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRuban=mq2('ruban'), tPas2=mq2('pas'), tZeroQ2=mq2('zéro'), tUnQ2=mq2('un'), tSixQ2=mq2('six');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tRamene=mr2('ramène'), tZeroR2=mr2('zéro'), tCinqR2=mr2('cinq'), tOu=mr2('Ou'), tEspaces=mr2('espaces'),
    tCompte2=[mr2('un'),mr2('deux'),mr2('trois'),mr2('quatre'),mr2('cinq',2)], tCinqR3=mr2('cinq',3), tCm2=mr2('centimètres');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPoseA=mA('pose'), tZeroA=mA('zéro'), tLisA=mA('lis'), tEcrisA=mA("J'écris"), tCA=mA('c');
  const finTitre=tVoici-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* LA RÈGLE : x0 = le trait du 0, yH = le bord du haut (celui qui mesure), pas = 1 cm en pixels, n cm.
     Une marge avant le 0 : le 0 n'est pas le bord. lueurs = {k: 0→1} fait briller le nombre k ; nombres(k) = son zoom. */
  function regleLgE(c,x0,yH,pas,{n=10,z=1,lueurs={},nombres=null,bord=0}={}){ if(z<=0) return;
    const h=pas*1.45, m=pas*.6, k=Math.min(1.1,z), cx=x0+n*pas/2, cy=yH+h/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*pas+2*m,h,12); c.fill();
    c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*pas+2*m,h,12); c.fill(); c.stroke();
    if(bord>0){ c.strokeStyle=`rgba(224,49,49,${Math.min(1,bord)})`; c.lineWidth=9; c.beginPath(); c.moveTo(x0-m,yH-6); c.lineTo(x0-m,yH+h+6); c.stroke(); }
    c.strokeStyle='#343a40'; c.lineCap='butt';
    for(let i=0;i<=n*10;i++){ const x=x0+i*pas/10, L=i%10===0?pas*.5:(i%5===0?pas*.33:pas*.2);
      c.lineWidth=i%10===0?4:(i%5===0?3:2); c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+L); c.stroke(); }
    for(let i=0;i<=n;i++){ const vis=nombres?nombres(i):1; if(vis<=0) continue; const x=x0+i*pas, y=yH+pas*.98, l=Math.min(1,lueurs[i]||0);
      if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,pas*.42,0,7); c.fill(); }
      c.save(); c.translate(x,y); const s=Math.min(1.2,vis)*(1+.22*l); c.scale(s,s);
      c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(pas*.5)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),0,2); c.restore(); }
    c.restore(); }
  /* un trait pointillé du bout de l'objet jusqu'au trait de la règle */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  /* le crayon : la gomme à gauche (xa), la mine à droite (xb), couché sur yBas */
  function crayonLgE(c,xa,xb,yBas,{z=1,h=40}={}){ if(z<=0) return; const L=xb-xa, k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.lineWidth=4; c.strokeStyle='#212529'; c.lineJoin='round';
    const g=Math.min(h*.9,L*.12), b=g*.5, p=Math.min(h*1.3,L*.18);
    c.fillStyle='#faa2c1'; c.beginPath(); c.roundRect(xa,y-h/2,g+6,h,[h*.3,0,0,h*.3]); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.rect(xa+g,y-h/2,b,h); c.fill(); c.stroke();
    c.fillStyle='#fcc419'; c.beginPath(); c.rect(xa+g+b,y-h/2,L-g-b-p,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(xa+g+b,y); c.lineTo(xb-p,y); c.stroke(); c.strokeStyle='#212529';
    c.fillStyle='#f4d6a0'; c.beginPath(); c.moveTo(xb-p,y-h/2); c.lineTo(xb,y); c.lineTo(xb-p,y+h/2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(xb-p*.35,y-h*.175); c.lineTo(xb,y); c.lineTo(xb-p*.35,y+h*.175); c.closePath(); c.fill();
    c.restore(); }
  /* la clé : l'anneau à gauche (xa), les dents à droite (xb) */
  function cleLgE(c,xa,xb,yBas,{z=1,h=56}={}){ if(z<=0) return; const L=xb-xa, k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2, R=h/2;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.lineWidth=4; c.strokeStyle='#5f3d00'; c.fillStyle='#fab005';
    c.beginPath(); c.arc(xa+R,y,R,0,7); c.fill(); c.stroke(); c.fillStyle='#1f3b2c'; c.beginPath(); c.arc(xa+R,y,R*.42,0,7); c.fill(); c.stroke();
    c.fillStyle='#fab005'; c.beginPath(); c.rect(xa+2*R-2,y-h*.13,L-2*R+2,h*.26); c.fill(); c.stroke();
    c.beginPath(); c.rect(xb-L*.22,y+h*.13-2,L*.07,h*.3); c.rect(xb-L*.1,y+h*.13-2,L*.1-2,h*.38); c.fill(); c.stroke();
    c.restore(); }
  /* le ruban, de xa à xb */
  function rubanLgE(c,xa,xb,yBas,{z=1,h=30,coul='#e64980'}={}){ if(z<=0) return; const k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    c.fillStyle=coul; c.strokeStyle='#862e9c'; c.lineWidth=3; c.beginPath(); c.rect(xa,y-h/2,xb-xa,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; c.beginPath(); c.moveTo(xa+4,y); c.lineTo(xb-4,y); c.stroke();
    c.restore(); }
  /* un saut entre deux traits, numéroté (compter les espaces) */
  function sautLgE(c,xa,xb,y,u,txt){ if(u<=0) return; const cx=(xa+xb)/2, rx=(xb-xa)/2;
    c.save(); c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.beginPath(); c.ellipse(cx,y,rx-3,rx*.8,0,Math.PI,Math.PI+Math.PI*Math.min(1,u)); c.stroke(); c.restore();
    if(u>=.6) ecrire(c,txt,cx,y-rx*.8-26,46*zoom(u,.6,.5),CRAIE.jaune); }

  /* ---------- la scène ---------- */
  const X0=95, PAS=86, YH=330, X=i=>X0+i*PAS;          /* la grande règle (histoire) */
  const QX0=57, QPAS=94, QYH=350, QN=6, QX=i=>QX0+i*QPAS;   /* la règle des questions, à gauche : 01/12, agrandie (1 cm = 94 au lieu de 62), 6 cm, elle remplit la zone avant la carte */
  function bureau(c){ c.fillStyle='#6b4423'; c.fillRect(0,560,1056,160); c.fillStyle='#8a5a2b'; c.fillRect(0,560,1056,14); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      regleLgE(c,180,250,60,{lueurs:{0:T>=tZeroA&&T<tLisA?1:0,7:T>=tLisA&&T<tEcrisA?1:0}}); crayonLgE(c,180,180+7*60,248,{h:34});
      [[tZeroA,'je pose le bout sur le 0',430],[tLisA,'je lis où il finit',520],[tCA,"j'écris cm",610]].forEach(([t,s,y],k)=>{
        if(T<t) return; const z=zoom(t+(T-t),t,.4); c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(150,y,12,0,7); c.fill();
        ecrire(c,s,185,y,58*z,k===2?CRAIE.jaune:CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* le piège : le ruban du 1 au 6 */
      bureau(c); const enR=T>=r2;
      let xa=1; if(enR&&T>=tRamene&&T<tOu) xa=1-douxE(entreE(T,tRamene,tRamene+.9)); else if(enR&&T>=tOu) xa=douxE(entreE(T,tOu,tOu+.7)); if(enR&&T<tRamene) xa=1;
      const l={}; if(!enR){ if(T>=tUnQ2) l[1]=entreE(T,tUnQ2,tUnQ2+.3); if(T>=tSixQ2) l[6]=entreE(T,tSixQ2,tSixQ2+.3); }
      else if(T>=tCinqR2&&T<tOu) l[5]=entreE(T,tCinqR2,tCinqR2+.3);
      regleLgE(c,QX0,QYH,QPAS,{n:QN,lueurs:l});
      if(!enR&&T>=tZeroQ2&&T<tUnQ2+.2){ c.strokeStyle=CRAIE.faux; c.lineWidth=6; c.beginPath(); c.arc(QX(0),QYH+QPAS*.98,QPAS*.45,0,7); c.stroke(); }
      rubanLgE(c,QX(xa),QX(xa+5),QYH-2,{z:zoom(T,tRuban,.4),h:46});
      if(enR&&T>=tCinqR2&&T<tOu) repereLgE(c,QX(5),QYH-60,QYH+16,entreE(T,tCinqR2,tCinqR2+.4),CRAIE.ok);
      if(enR&&T>=tEspaces) tCompte2.forEach((t,k)=>sautLgE(c,QX(1+k),QX(2+k),QYH-40,entreE(T,t-.15,t+.25),String(k+1)));
      if(!enR&&T>=mq2('Combien')) ecrire(c,'?',QX(3.5),190,120*zoom(T,mq2('Combien'),.5),CRAIE.jaune);
      if(enR&&T>=tCinqR3) ecrire(c,'5 cm',QX(5),640,96*zoom(T,tCinqR3,.5),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q1){ /* la clé du 0 au 4 */
      bureau(c); const enR=T>=r1;
      const l={}; if(!enR&&T>=tZeroQ1) l[0]=entreE(T,tZeroQ1,tZeroQ1+.3); if(enR&&T>=tQuatre1) l[4]=entreE(T,tQuatre1,tQuatre1+.3);
      regleLgE(c,QX0,QYH,QPAS,{n:QN,lueurs:l});
      cleLgE(c,QX(0),QX(4),QYH-2,{z:zoom(T,tCle,.4),h:86});
      if(enR&&T>=tFinit1) repereLgE(c,QX(4),QYH-70,QYH+16,entreE(T,tFinit1,tFinit1+.4),CRAIE.ok);
      if(!enR&&T>=mq1('Combien')) ecrire(c,'?',QX(5.3),220,120*zoom(T,mq1('Combien'),.5),CRAIE.jaune);
      if(enR&&T>=tQuatre1b) ecrire(c,'4 cm',QX(4),640,96*zoom(T,tQuatre1b,.5),CRAIE.ok);
      tab.maj(); return; }

    bureau(c);
    if(T>=cm&&T<q1){ /* « cm » : centimètres */
      ecrire(c,'7 cm',528,250,190*zoom(T,cm,.3),CRAIE.ok);
      if(T>=tCentiC) ecrire(c,'centimètres',528,470,84*zoom(T,tCentiC,.4),CRAIE.blanc);
      c.strokeStyle=CRAIE.jaune; c.lineWidth=10; c.lineCap='round';
      /* « 7 cm » centré en 528 : « c » et « m » soulignés tour à tour */
      c.font='800 190px "Segoe UI"'; const wT=c.measureText('7 cm').width, w7=c.measureText('7 ').width, wc=c.measureText('c').width, wm=c.measureText('m').width, x7=528-wT/2;
      if(T>=tCc){ c.beginPath(); c.moveTo(x7+w7+4,345); c.lineTo(x7+w7+wc*entreE(T,tCc,tCc+.25)-4,345); c.stroke(); }
      if(T>=tMc){ c.beginPath(); c.moveTo(x7+w7+wc+4,345); c.lineTo(x7+w7+wc+wm*entreE(T,tMc,tMc+.25)-4,345); c.stroke(); }
      tab.maj(); return; }

    /* l'histoire : la grande règle et le crayon */
    const nb=i=>{ if(i===0) return T>=tZero0?zoom(T,tZero0,.5):0; if(i===1) return T>=tUn0?zoom(T,tUn0,.5):0; if(i===2) return T>=tDeux0?zoom(T,tDeux0,.5):0;
      const t=tDeux0+.35+(i-3)*.11; return T>=t?zoom(T,t,.4):0; };
    const l={};
    if(T>=ze&&T<li){ /* le 0 grossit et clignote */
      if(T>=tZeroZ&&T<tBord) l[0]=.55+.45*Math.sin((T-tZeroZ)*9); if(T>=tZeroZ2) l[0]=.55+.45*Math.sin((T-tZeroZ2)*9); }
    if(T>=li&&T>=tSeptL) l[7]=entreE(T,tSeptL,tSeptL+.3);
    const bord=T>=tBord&&T<tZeroZ2&&T<li?entreE(T,tBord,tBord+.25):0;
    regleLgE(c,X0,YH,PAS,{z:zoom(T,tRegle0-.1,.4),nombres:nb,lueurs:l,bord});
    /* le crayon : posé à côté, puis glissé sur la règle, le bout sur le 0 */
    const u=T<ze?0:douxE(entreE(T,tPose,tPose+1));
    const xa=X(2.6)+(X(0)-X(2.6))*u, yb=180+(YH-2-180)*u;
    crayonLgE(c,xa,xa+7*PAS,yb,{z:zoom(T,tRegle0+.3,.4),h:44});
    if(bord>0){ croixE(c,X0-PAS*.6-34,YH-110,68,entreE(T,tBord,tBord+.4)); }
    if(T>=tZeroZ2&&T<li) repereLgE(c,X(0),YH-80,YH+20,entreE(T,tZeroZ2,tZeroZ2+.4),CRAIE.ok);
    if(T>=li){ repereLgE(c,X(0),YH-80,YH+20,1,CRAIE.ok); if(T>=tFinit) repereLgE(c,X(7),YH-80,YH+20,entreE(T,tFinit,tFinit+.5),CRAIE.ok);
      if(T>=tSeptL2) ecrire(c,'7 cm',X(7),620,96*zoom(T,tSeptL2,.5),CRAIE.ok); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien mesure-t-elle ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien mesure-t-il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5 cm',tqa('A'),tqa('centimètres')],['4 cm',tqa('B'),tqa('centimètres',2)],['3 cm',tqa('C'),tqa('centimètres',3)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('4 cm',[tQuatre1b,tCm1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5 cm',tqb('A'),tqb('centimètres')],['6 cm',tqb('B'),tqb('centimètres',2)],['7 cm',tqb('C'),tqb('centimètres',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('5 cm',[tCinqR3,tCm2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-lire')-.4,'Mesurer<br>avec la règle');
  return { clips,FIN,titre:"La règle de l'écolier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ze,li,cm,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tSeptL2&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
