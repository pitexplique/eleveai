/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 11 : « Les points du jeu » (micro ce1_calcul_dizaines_centaines), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-dizaines-centaines-paysage.json.
   243 points + une étoile de 30 : 3 dizaines, seul le chiffre des dizaines change (4 d + 3 d = 7 d) : 273. Un piège − 100 : 173.
   Questions : 528 + 200 → B (728) ; 670 − 40 → A (630). Les centaines en PLAQUES. Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un nombre à trois chiffres sous ses colonnes « c d u » : (x, y) = le chiffre des dizaines ; lu = {c,d,u} lueurs ; gris = {c,d,u} chiffres grisés */
function cduE_dc(c,x,y,n,{taille=110,lu={},gris={},coul={},z=1}={}){ if(z<=0) return; const s=String(n).padStart(3,' '), K=['c','d','u'], col=taille*.82;
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=lu[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.roundRect(cx-col*.45,y-taille*1.2,col*.9,taille*1.8,16); c.fill(); }
    ecrire(c,k,cx,y-taille*.85,taille*.4,[CRAIE.r2,CRAIE.r1,CRAIE.r0][i]);
    if(s[i]!==' ') ecrire(c,s[i],cx,y,taille*Math.min(1.1,z),gris[k]?CRAIE.gris:(coul[k]||CRAIE.blanc)); }); }
/* Une étoile dorée : (x, y) = le centre ; r */
function etoileE_dc(c,x,y,r,{z=1,a=0}={}){ if(z<=0) return; r*=Math.min(1.15,z); c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath();
  for(let i=0;i<10;i++){ const rr=i%2?r*.45:r, an=-Math.PI/2+i*Math.PI/5; c.lineTo(Math.cos(an)*rr,Math.sin(an)*rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['dizaines-centaines']=function(outils){
  const DUR={'00-accroche':8.335,'01-dizaines':9.99,'02-resultat':7.775,'03-centaines':9.105,'04-question':14.525,'04b-reponse':10.09,
    '05-question':15.22,'05b-reponse':10.21,'06-appris':10.845,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dizaines':1,'02-resultat':1,'03-centaines':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dz,rs,ce,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tJeu=m0('jeu'), t243=m0('quarante-trois'), tEtoile=m0('étoile'), t30_0=m0('trente');
  const m1=(w,n=1)=>mot('01-dizaines',w,n), t30a=m1('trente'), tTroisD=m1('trois'), tChiffre=m1('chiffre'), tDiz1=m1('dizaines',2), tQd=m1('Quatre'), tPd=m1('plus'), tTd=m1('trois',2), tSd=m1('sept');
  const m2=(w,n=1)=>mot('02-resultat',w,n), t243b=m2('quarante-trois'), tP2=m2('plus'), t30b=m2('trente'), t273=m2('soixante-treize'), tCentaines2=m2('centaines'), tUnites2=m2('unités');
  const m3=(w,n=1)=>mot('03-centaines',w,n), tPerds=m3('perds'), tCent3=m3('cent'), tChiffre3=m3('chiffre'), tCentaines3=m3('centaines'), t273c=m3('soixante-treize'), tMoins3=m3('moins'), tCent3b=m3('cent',3), t173=m3('soixante-treize',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), t528Q=mq1('vingt-huit'), tPlusQ=mq1('plus'), t200Q=mq1('cents');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDeuxC=mr1('deux'), tC5=mr1('Cinq'), tP1=mr1('plus'), tD1=mr1('deux',2), tS1=mr1('sept'), t728=mr1('vingt-huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), t670Q=mq2('soixante-dix'), tMoinsQ=mq2('moins'), t40Q=mq2('quarante');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tRetire=mr2('retire'), tQ4=mr2('quatre'), tS7=mr2('Sept'), tM2=mr2('moins'), tQ4b=mr2('quatre',2), tT3=mr2('trois'), t630=mr2('trente');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tDans-.08;

  /* l'écran du jeu : nuit, plateformes, un petit sauteur */
  function ecranJeu(c,T){ c.fillStyle='#1b2a4a'; c.fillRect(0,0,1056,720);
    for(let k=0;k<22;k++){ const x=(k*173+40)%1056, y=30+(k*97)%420; c.fillStyle=`rgba(255,255,255,${.3+.3*Math.sin(T*2+k)})`; c.fillRect(x,y,4,4); }
    [[120,600,260],[480,500,220],[800,600,240],[640,380,160]].forEach(([x,y,w])=>{ c.fillStyle='#2f9e44'; c.fillRect(x-w/2,y,w,26); c.fillStyle='#8a5a2b'; c.fillRect(x-w/2,y+26,w,30); });
    const u=((T-tJeu)*.6)%1, sx=480+40*Math.sin(T*1.3), sy=500-120*Math.abs(Math.sin(Math.PI*u));
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(sx,sy-30,26,30,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sx+10,sy-42,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sx+12,sy-42,4,0,7); c.fill(); }

  /* le nombre en matériel, et le chiffre au-dessus */
  const S=17;
  function sceneMat(c,T){ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    const enCe=T>=ce, plaqueOut=enCe?douxE(entreE(T,tCent3,tCent3+.8)):0;
    const nb=T>=t30a?7:4;
    const r=materielE(c,60,660,S,2,nb,3,{zp:i=>i===1&&plaqueOut>0?Math.max(.01,1-plaqueOut):1,zb:i=>i<4?1:zoom(T,tTroisD+(i-4)*.12,.4),
      lb:i=>(T<rs&&T>=tQd&&T<tPd&&i<4)||(T<rs&&T>=tTd&&T<tSd&&i>=4)||(T<rs&&T>=tSd&&T<rs)?.8:0,lp:i=>enCe&&i===1&&T>=tPerds&&T<tCent3+.8?.9:0});
    if(enCe&&plaqueOut>0&&plaqueOut<1){ c.globalAlpha=1-plaqueOut; plaqueCentE(c,r.xp[1],660-260*plaqueOut,S,1); c.globalAlpha=1; }
    /* le nombre : 243, puis 273, puis 173 */
    const n=T<rs?(T>=tSd?273:243):(enCe&&T>=t173?173:273);
    const lu=T<rs?{d:T>=tChiffre?.9:0}:(enCe?{c:T>=tChiffre3?.9:0}:{});
    const gris=(T>=rs&&!enCe)?{c:T>=tCentaines2,u:T>=tUnites2}:{};
    cduE_dc(c,528,300,n,{taille:120,lu,gris,coul:T<rs&&T>=tSd?{d:CRAIE.ok}:(enCe&&T>=t173?{c:CRAIE.ok}:{})});
    if(T<rs){ bandeauE(c,528,80,540,104,entreE(T,t30a-.2,t30a+.1)); formuleM(c,T,528,80,['+','30','=','3 d'],[t30a,t30a,tTroisD,tTroisD],80,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.r1]);
      if(T>=tQd){ bandeauE(c,528,425,600,90,entreE(T,tQd-.2,tQd+.1)); formuleM(c,T,528,425,['4 d','+','3 d','=','7 d'],[tQd,tPd,tTd,tSd,tSd],64,[CRAIE.r1,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); } }
    else if(!enCe){ bandeauE(c,528,80,640,104,entreE(T,t243b-.2,t243b+.1)); formuleM(c,T,528,80,['243','+','30','=','273'],[t243b,tP2,t30b,t273,t273],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }
    else { bandeauE(c,528,80,640,104,entreE(T,t273c-.2,t273c+.1));
      formuleM(c,T,528,80,['273','−','100','=','173'],[tCent3,tCent3,tCent3,t173,t173].map((t,k)=>k<3?(k===0?t273c:(k===1?tMoins3:tCent3b)):t),80,[CRAIE.blanc,CRAIE.faux,CRAIE.r2,CRAIE.blanc,CRAIE.ok]);
      if(T>=tCent3&&T<t273c){ bandeauE(c,860,300,240,96,1); ecrire(c,'− 100',860,300,70*zoom(T,tCent3,.4),CRAIE.faux); } } }

  /* question 1 : 528 + 200 */
  function question1(c,T){ const rep=T>=r1, s=9;
    materielE(c,12,262,s,5,0,0,{zp:i=>rep?1:zoom(T,t528Q-.4+i*.08,.4),lp:()=>rep&&T>=tC5&&T<tP1?.8:(rep&&T>=tS1&&T<t728+.6?.6:0)});
    costumeE(c,16,490,16,2,8,{ligne:4,zb:i=>rep?1:zoom(T,t528Q+i*.08,.4),zu:i=>rep?1:zoom(T,t528Q+.2+i*.05,.4)});
    if(rep&&T>=tDeuxC){ [300,410].forEach((x,i)=>plaqueCentE(c,x,490,s,zoom(T,tDeuxC+i*.15,.4),T<tC5||(T>=tD1&&T<tS1)||(T>=tS1&&T<t728+.6)?.8:0)); }
    if(!rep&&T>=t200Q) ecrire(c,'+ ?',340,420,120*zoom(T,t200Q,.4),CRAIE.jaune);
    bandeauE(c,252,80,490,104,rep?1:entreE(T,t528Q-.2,t528Q+.1));
    formuleM(c,T,252,80,['528','+','200','=',rep&&T>=t728?'728':'?'],[t528Q,tPlusQ,t200Q,t200Q+.3,rep?r1:t200Q+.3],52,[CRAIE.blanc,CRAIE.jaune,CRAIE.r2,CRAIE.blanc,rep&&T>=t728?CRAIE.ok:CRAIE.jaune]);
    if(rep&&T>=tC5){ bandeauE(c,255,615,490,96,entreE(T,tC5-.2,tC5+.1)); formuleM(c,T,255,615,['5 c','+','2 c','=','7 c'],[tC5,tP1,tD1,tS1,tS1],58,[CRAIE.r2,CRAIE.blanc,CRAIE.r2,CRAIE.blanc,CRAIE.ok]); } }

  /* question 2 : 670 − 40 ; 4 barres s'en vont */
  function question2(c,T){ const rep=T>=r2, s=10, out=rep?douxE(entreE(T,tQ4,tQ4+.8)):0;
    materielE(c,20,250,s,3,0,0,{zp:i=>rep?1:zoom(T,t670Q-.5+i*.08,.4)}); materielE(c,20,380,s,3,0,0,{zp:i=>rep?1:zoom(T,t670Q-.26+i*.08,.4)});
    const xb=costumeE(c,20,570,15,7,0,{zb:i=>rep?(i>=3?(out>=1?0:1):1):zoom(T,t670Q+i*.06,.4),lb:i=>(!rep&&T>=t40Q&&i>=3)||(rep&&T>=tRetire&&T<tQ4&&i>=3)?.8:(rep&&T>=tT3&&i<3&&T<t630+.6?.8:0)}).xb;
    if(rep&&out>0&&out<1){ c.globalAlpha=1-out; for(let i=3;i<7;i++) barreDixE(c,xb[i]+60*out,570-140*out,15,1); c.globalAlpha=1; }
    if(T>=t670Q){ const z=zoom(T,t670Q,.5); bandeauE(c,390,500,180*Math.min(1,z),104,Math.min(1,z)); const fin=rep&&T>=t630; ecrire(c,fin?'630':'670',390,502,76*Math.min(1.1,fin?zoom(T,t630,.4):z),fin?CRAIE.ok:CRAIE.jaune); }
    bandeauE(c,252,80,490,104,rep?1:entreE(T,t670Q-.2,t670Q+.1));
    formuleM(c,T,252,80,['670','−','40','=',rep&&T>=t630?'630':'?'],[t670Q,tMoinsQ,t40Q,t40Q+.3,rep?r2:t40Q+.3],52,[CRAIE.blanc,CRAIE.faux,CRAIE.r1,CRAIE.blanc,rep&&T>=t630?CRAIE.ok:CRAIE.jaune]);
    if(rep&&T>=tS7){ bandeauE(c,255,650,490,96,entreE(T,tS7-.2,tS7+.1)); formuleM(c,T,255,650,['7 d','−','4 d','=','3 d'],[tS7,tM2,tQ4b,tT3,tT3],58,[CRAIE.r1,CRAIE.faux,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[['1.','des dizaines :','seul le chiffre des dizaines change',mA('Pour'),mA('seul')],['2.','des centaines :','le chiffre des centaines change',mA('Pour',2),mA('le',2)],
        ['3.','les autres chiffres','ne bougent pas',mA('Les'),mA('ne')]];
      L.forEach(([n,a,b,t,t2],k)=>{ if(T<t) return; const y=160+k*182; ecrire(c,n,84,y,66*zoom(T,t,.4),CRAIE.jaune); ecrire(c,a,128,y,64*zoom(T,t,.12),CRAIE.jaune,'left');
        if(T>=t2) ecrire(c,b,128,y+76,58*zoom(T,t2,.12),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=dz){ sceneMat(c,T); tab.maj(); return; }

    ecranJeu(c,T);
    if(T>=t243){ bandeauE(c,820,80,420,110,entreE(T,t243-.2,t243+.1)); ecrire(c,'243 points',820,80,76*zoom(T,t243,.4),CRAIE.jaune); }
    if(T>=tEtoile) etoileE_dc(c,640,300,60,{z:zoom(T,tEtoile,.4),a:.3*Math.sin(T*2)});
    if(T>=t30_0) ecrire(c,'+ 30',640,190,80*zoom(T,t30_0,.4),CRAIE.ok);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('528 + 200 ?',[t528Q,tPlusQ,t200Q,t200Q])],pause:pause1,
      choix:[['548',tqa('A'),tqa('quarante-huit')],['728',tqa('B'),tqa('vingt-huit',2)],['530',tqa('C'),tqa('trente')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('528 + 200 = 728',[r1,r1,r1,t728,t728])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('670 − 40 ?',[t670Q,tMoinsQ,t40Q,t40Q])],pause:pause2,
      choix:[['630',tqb('A'),tqb('trente')],['270',tqb('B'),tqb('soixante-dix',2)],['666',tqb('C'),tqb('soixante-six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('670 − 40 = 630',[r2,r2,r2,t630,t630])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,rs+.2,'243 + 30<br>= ?');
  return { clips,FIN,titre:'Les points du jeu',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dz,rs,ce,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t273&&T<ce)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
