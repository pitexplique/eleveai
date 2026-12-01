/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 05 : « Le mètre de la menuisière » (micro cp_longueur_m_cm), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-metre-cm-paysage.json.
   Ma règle est petite ; la menuisière a un mètre : 1 m = 100 cm. Les petites choses en cm, les grandes en m.
   Questions : la trousse → C (20 cm) ; la porte de la classe → B (2 m). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 520) ; la carte est à droite.
   Dessins locaux du paquet « longueurs » (fille 1) : metreLgE, regleLgE, porteLgE, emojiLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['metre-cm']=function(outils){
  const DUR={'00-accroche':7.93,'01-metre':5.1,'02-cent':6.215,'03-choisir':6.615,'04-question':13.535,'04b-reponse':10.525,
    '05-question':13.095,'05b-reponse':8.19,'06-appris':7.785,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-metre':1,'02-cent':1,'03-choisir':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,me,ce,ch,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa=m0('Ma'), tRegle0=m0('règle'), tPetite=m0('petite'), tPorte0=m0('porte'), tMenuis=m0('menuisière'), tMetre0=m0('mètre');
  const mm=(w,n=1)=>mot('01-metre',w,n), tRuban=mm('ruban'), tMetreM=mm('mètre'), tM=mm('m');
  const mce=(w,n=1)=>mot('02-cent',w,n), tCent1=mce('cent'), tEgale=mce('égale'), tCent2=mce('cent',2);
  const mch=(w,n=1)=>mot('03-choisir',w,n), tPetites=mch('petites'), tCentiCh=mch('centimètres'), tGrandes=mch('grandes'), tMetresCh=mch('mètres');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTrousse=mq1('trousse');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tDeuxR=mr1('Deux'), tGomme=mr1('gomme'), tUnR=mr1('Un'), tTable=mr1('table'), tTrousseR=mr1('trousse'), tVingtR=mr1('vingt');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPorteQ=mq2('porte');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tDeux2=mr2('deux'), tDeux2b=mr2('Deux',2), tRubans=mr2('rubans');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPetitesA=mA('petites'), tCentiA=mA('centimètres'), tGrandesA=mA('grandes'), tMetresA=mA('mètres'), tEgaleA=mA('égale'), tCentA=mA('cent');
  const finTitre=tMa-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* un mètre ruban déroulé : de xa (le 0) à xb (le 100), centré sur y ; un petit trait par centimètre, un grand tous les dix */
  function metreLgE(c,xa,xb,y,{z=1,h=40,coul='#ffd43b',u=1,nombres=null}={}){ if(z<=0||u<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2, L=(xb-xa)*Math.min(1,u);
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(xa,y-h/2,L,h); c.fill(); c.stroke();
    c.strokeStyle='#212529'; for(let i=0;i<=100;i++){ const x=xa+(xb-xa)*i/100; if(x>xa+L+.5) break; c.lineWidth=i%10===0?3:1.5; c.beginPath(); c.moveTo(x,y-h/2); c.lineTo(x,y-h/2+(i%10===0?h*.5:i%5===0?h*.32:h*.2)); c.stroke(); }
    if(nombres) for(let i=10;i<=100;i+=10){ const v=nombres(i); if(v<=0) continue; ecrire(c,String(i),xa+(xb-xa)*i/100-(i===100?h*.5:0),y+h*.2,h*.34*Math.min(1.2,v),'#212529'); }
    c.fillStyle='#868e96'; c.fillRect(xa-8,y-h/2-4,10,h+8); c.restore(); }
  /* LA RÈGLE (version courte, sans lueurs) : x0 = le trait du 0, yH = le bord du haut, pas = 1 cm en pixels, n cm */
  function regleLgE(c,x0,yH,pas,{n=10,z=1,chiffres=1}={}){ if(z<=0) return;
    const h=pas*1.45, m=pas*.6, k=Math.min(1.1,z), cx=x0+n*pas/2, cy=yH+h/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.roundRect(x0-m,yH,n*pas+2*m,h,8); c.fill(); c.stroke();
    c.strokeStyle='#343a40'; for(let i=0;i<=n*2;i++){ const x=x0+i*pas/2; c.lineWidth=i%2===0?2.5:1.5; c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+(i%2===0?pas*.5:pas*.3)); c.stroke(); }
    for(let i=0;i<=n;i+=chiffres) ecrire(c,String(i),x0+i*pas,yH+pas*1.02,Math.max(12,pas*.5),'#212529');
    c.restore(); }
  /* une porte : (x, yBas) = le coin bas-gauche ; w × h */
  function porteLgE(c,x,yBas,w,h,{z=1}={}){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x+w/2,yBas); c.scale(k,k); c.translate(-(x+w/2),-yBas);
    c.fillStyle='#a0522d'; c.strokeStyle='#3b2410'; c.lineWidth=4; c.beginPath(); c.rect(x,yBas-h,w,h); c.fill(); c.stroke();
    c.strokeRect(x+w*.14,yBas-h*.92,w*.72,h*.36); c.strokeRect(x+w*.14,yBas-h*.48,w*.72,h*.4);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+w*.84,yBas-h*.5,Math.max(5,w*.05),0,7); c.fill(); c.restore(); }
  function emojiLgE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* une trousse fermée, vue de côté : de xa à xb, centrée sur y */
  function trousseLgE(c,xa,xb,y,{h=70}={}){ c.fillStyle='#e64980'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(xa,y-h/2,xb-xa,h,h*.4); c.fill(); c.stroke();
    c.strokeStyle='#fcc419'; c.lineWidth=5; c.beginPath(); c.moveTo(xa+18,y-h/2+12); c.lineTo(xb-18,y-h/2+12); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(xb-30,y-h/2+12,9,0,7); c.fill(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tPetitesA,'les petites longueurs :','cm',tCentiA,200],[tGrandesA,'les grandes longueurs :','m',tMetresA,330]].forEach(([t,s,u,t2,y])=>{
        if(T>=t){ c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(90,y,12,0,7); c.fill(); ecrire(c,s,125,y,58*zoom(T,t,.4),CRAIE.blanc,'left'); }
        if(T>=t2) ecrire(c,u,800,y,80*zoom(T,t2,.5),CRAIE.jaune,'left'); });
      if(T>=tEgaleA) ecrire(c,'1 m = 100 cm',528,500,120*zoom(T,tEgaleA,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q2){ /* la porte de la classe */
      const enR=T>=r2, H=560, yB=672;   /* 01/12 : porte agrandie (consigne de la mère) */
      porteLgE(c,50,yB,250,H,{z:zoom(T,tPorteQ-.2,.4)});
      if(enR&&T>=tRubans-.6){ c.save(); c.translate(335,yB); c.rotate(-Math.PI/2); metreLgE(c,0,H/2,0,{h:46,u:entreE(T,tRubans-.6,tRubans)}); metreLgE(c,H/2,H,0,{h:46,coul:'#ffe066',u:entreE(T,tRubans,tRubans+.6)}); c.restore(); }
      if(enR&&T>=tDeux2) ecrire(c,'2 m',452,yB-H/2,72*zoom(T,tDeux2,.5),CRAIE.ok);
      if(enR&&T>=tRubans){ ecrire(c,'1 m',410,yB-H*.25,52,CRAIE.blanc); ecrire(c,'1 m',410,yB-H*.75,52,CRAIE.blanc); }
      if(!enR&&T>=tPorteQ+.4) ecrire(c,'?',440,300,120*zoom(T,tPorteQ+.4,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* la trousse */
      const enR=T>=r1;
      if(!enR){ c.fillStyle='#b07a45'; c.fillRect(15,450,520,34); c.fillStyle='#8a5a2b'; c.fillRect(45,484,28,190); c.fillRect(477,484,28,190);
        if(T>=tTrousse-.2) trousseLgE(c,60,480,392,{h:116}); if(T>=tTrousse+.4) ecrire(c,'?',270,200,110*zoom(T,tTrousse+.4,.5),CRAIE.jaune); }
      else {
        if(T>=tGomme-.3){ c.fillStyle='#4dabf7'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(25,64,96,62,10); c.fill(); c.stroke(); }
        if(T>=tDeuxR) ecrire(c,'2 cm',215,95,56*zoom(T,tDeuxR,.5),CRAIE.blanc);
        if(T>=tGomme) ecrire(c,'une gomme',175,165,44*zoom(T,tGomme,.4),CRAIE.blanc);
        regleLgE(c,70,300,22,{n:20,chiffres:5});
        trousseLgE(c,70,510,250,{h:84});
        if(T>=tVingtR){ ecrire(c,'20 cm',290,400,68*zoom(T,tVingtR,.5),CRAIE.ok); }
        if(T>=tTable-.3){ c.fillStyle='#b07a45'; c.strokeStyle='#3b2410'; c.lineWidth=3; c.beginPath(); c.rect(40,540,230,20); c.fill(); c.stroke(); c.fillRect(52,560,14,90); c.fillRect(244,560,14,90); }
        if(T>=tUnR) ecrire(c,'1 m',400,530,60*zoom(T,tUnR,.5),CRAIE.blanc);
        if(T>=tTable) ecrire(c,'une table',400,605,46*zoom(T,tTable,.4),CRAIE.blanc); }
      tab.maj(); return; }

    if(T<me){ /* ma petite règle ; la grande porte ; le mètre de la menuisière */
      c.fillStyle='#e9c46a'; c.fillRect(0,600,1056,120);
      regleLgE(c,80,180,34,{z:zoom(T,tRegle0-.2,.4),chiffres:1});
      if(T>=tPetite) ecrire(c,'petite',250,320,62*zoom(T,tPetite,.4),CRAIE.blanc);
      porteLgE(c,520,600,170,460,{z:zoom(T,tPorte0-.2,.4)});
      if(T>=tMenuis-.2){ dameE(c,830,600,1.2,{tend:1,T,robe:'#1971c2'}); }
      if(T>=tMetre0-.3){ c.save(); c.translate(720,600); c.rotate(-Math.PI/2); metreLgE(c,0,460,0,{h:30,u:entreE(T,tMetre0-.3,tMetre0+.5)}); c.restore(); }
      tab.maj(); return; }
    if(T<ch){ /* le mètre déroulé : 1 m = 100 cm */
      const nb=T>=ce?(i=>{ const t=tCent1-.9+i/100*.9; return T>=t?zoom(T,t,.4):0; }):null;
      metreLgE(c,60,1000,300,{h:90,u:entreE(T,tRuban-.2,tRuban+.8),nombres:nb});
      if(T>=me) ecrire(c,'0',60,380,48,CRAIE.blanc);
      if(T<ce&&T>=tM) ecrire(c,'1 m',528,520,130*zoom(T,tM,.5),CRAIE.ok);
      if(T<ce&&T>=tMetreM&&T<tM) ecrire(c,'1 mètre',528,520,90*zoom(T,tMetreM,.5),CRAIE.blanc);
      if(T>=ce&&T>=tCent1) ecrire(c,'100 cm',528,480,90*zoom(T,tCent1,.5),CRAIE.jaune);
      if(T>=ce&&T>=tEgale) ecrire(c,'1 m = 100 cm',528,610,100*zoom(T,tEgale,.4),CRAIE.ok);
      tab.maj(); return; }
    /* choisir : petites choses en cm, grandes en m */
    emojiLgE(c,'🐜',230,290,170,{z:zoom(T,tPetites,.4)});
    if(T>=tCentiCh) ecrire(c,'cm',230,470,110*zoom(T,tCentiCh,.5),CRAIE.jaune);
    porteLgE(c,640,560,150,420,{z:zoom(T,tGrandes,.4)});
    if(T>=tMetresCh) ecrire(c,'m',900,380,130*zoom(T,tMetresCh,.5),CRAIE.jaune);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Ma trousse mesure plutôt combien ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Et la porte de la classe ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['2 cm',tqa('A'),tqa('centimètres')],['1 m',tqa('B'),tqa('mètre')],['20 cm',tqa('C'),tqa('centimètres',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('20 cm',[tVingtR,mr1('centimètres',2)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2 cm',tqb('A'),tqb('centimètres')],['2 m',tqb('B'),tqb('mètres')],['20 cm',tqb('C'),tqb('centimètres',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('2 m',[tDeux2,mr2('mètres')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-cent')-.4,'1 m =<br>100 cm');
  return { clips,FIN,titre:'Le mètre de la menuisière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,me,ce,ch,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tEgale&&T<ch)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
