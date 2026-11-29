/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 06 : « Les étoiles de mer » (micro ce1_table_5), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-table-5-paysage.json.
   La biologiste marine compte 4 étoiles de mer à 5 bras : de 5 en 5, 5, 10, 15, 20 ; 4 × 5 = 20.
   Dans la table de 5, les résultats finissent par 5 ou par 0.
   Questions : 7 × 5 → A (35) ; lequel est dans la table de 5 ? → B (40 ; 8 × 5 = 40). « × » écrit, la voix dit « fois ». Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

/* Une étoile de mer à 5 bras : (x, y) = le centre ; r = la longueur d'un bras */
function etoileMerE_t5(c,x,y,r,coul,{z=1,lueur=0,a=0}={}){ if(z<=0) return; r*=Math.min(1.12,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.28,0,7); c.fill(); }
  const P=[]; for(let i=0;i<10;i++){ const ang=a-Math.PI/2+i*Math.PI/5, rr=i%2?r*.42:r; P.push([x+rr*Math.cos(ang),y+rr*Math.sin(ang)]); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=Math.max(3,r*.05); c.lineJoin='round';
  c.beginPath(); c.moveTo((P[9][0]+P[0][0])/2,(P[9][1]+P[0][1])/2);
  for(let i=0;i<10;i++){ const p=P[i], n=P[(i+1)%10]; c.quadraticCurveTo(p[0],p[1],(p[0]+n[0])/2,(p[1]+n[1])/2); }
  c.closePath(); c.fill(); c.stroke(); c.lineJoin='miter';
  c.fillStyle='rgba(255,255,255,.55)'; for(let i=0;i<5;i++){ const ang=a-Math.PI/2+i*2*Math.PI/5; for(const d of [.3,.55,.78]){ c.beginPath(); c.arc(x+r*d*Math.cos(ang),y+r*d*Math.sin(ang),r*.055,0,7); c.fill(); } }
  c.beginPath(); c.arc(x,y,r*.09,0,7); c.fill(); }
/* Une carte-nombre de la question : la lettre à gauche, le nombre en grand ; une = l'instant où le chiffre des unités s'allume */
function carteNbE_t5(c,x,y,lettre,n,{z=1,une=null,T=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), w=360*k, h=132*k;
  c.fillStyle='#fff9db'; c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,22); c.fill(); c.stroke();
  ecrire(c,lettre,x-w/2+52*k,y,62*k,'#868e96');
  const s=String(n); if(!s) return; c.font=`800 ${96*k}px "Segoe UI"`; const L=c.measureText(s).width, x0=x+40*k-L/2;
  const wd=c.measureText(s.slice(0,-1)).width, wu=c.measureText(s.slice(-1)).width;
  if(une!=null&&T>=une){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.arc(x0+wd+wu/2,y,58*k*Math.min(1.1,zoom(T,une,.5)),0,7); c.fill(); }
  ecrire(c,s.slice(0,-1),x0+wd/2,y,96*k,'#212529'); ecrire(c,s.slice(-1),x0+wd+wu/2,y,96*k,une!=null&&T>=une?'#c92a2a':'#212529'); }

/* eleveE plafonne son échelle à 1,15 (zk) : ici, un élève à n'importe quelle échelle s */
function eleveGrandE_t5(c,x,yBas,s,coul,o={}){ c.save(); c.translate(x,yBas); c.scale(s,s); eleveE(c,0,0,1,coul,o); c.restore(); }

FILMS['table-5']=function(outils){
  const DUR={'00-accroche':11.66,'01-bonds':4.475,'02-resultat':2.84,'03-finit':5.04,'04-question':11.81,'04b-reponse':7.455,
    '05-question':12.725,'05b-reponse':6.975,'06-appris':8.645,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-bonds':1,'02-resultat':1,'03-finit':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,bd,rs,fi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:66px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLa=m0('La'), tBio=m0('biologiste'), tEtoiles0=m0('étoiles'), tChaque=m0('Chaque'), tCinq0=m0('cinq'), tBras0=m0('bras'),
    tQuatre0=m0('quatre'), tEtoiles0b=m0('étoiles',2), tCombien0=m0('Combien'), tDe0=m0('de',2), tBras0b=m0('bras',2);
  const m1=(w,n=1)=>mot('01-bonds',w,n), tDe1=m1('De'), tC1=m1('cinq'), tEn1=m1('en'), tC1b=m1('cinq',2), tN1=[m1('cinq',3),m1('dix'),m1('quinze'),m1('vingt')];
  const m2=(w,n=1)=>mot('02-resultat',w,n), tQ2=m2('Quatre'), tF2=m2('fois'), tC2=m2('cinq'), tV2=m2('vingt'), tB2=m2('bras');
  const m3=(w,n=1)=>mot('03-finit',w,n), tLa3=m3('la'), tTable3=m3('table'), tDe3=m3('de'), tC3=m3('cinq'), tFinissent=m3('finissent'), tPar3=m3('par'), tC3b=m3('cinq',2), tOu3=m3('ou'), tZero3=m3('zéro');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSeptQ=mq1('Sept'), tFoisQ=mq1('fois'), tCinqQ=mq1('cinq');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tRA=mr1('A'), tN4=[mr1('Cinq'),mr1('dix'),mr1('quinze'),mr1('vingt'),mr1('vingt-cinq'),mr1('trente'),mr1('trente-cinq')];
  const mq2=(w,n=1)=>mot('05-question',w,n), tLequel=mq2('Lequel'), tTableQ=mq2('table'), tCinqQ2=mq2('cinq'), tA2=mq2('A'), t23=mq2('vingt-trois'), tB2q=mq2('B'), t40=mq2('quarante'), tC2q=mq2('C'), t18=mq2('dix-huit');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tRB=mr2('B'), t40r=mr2('Quarante'), tFinit2=mr2('finit'), tPar2=mr2('par'), tZero2=mr2('zéro'), tHuit2=mr2('Huit'), tFois2=mr2('fois'), tCinq2=mr2('cinq'), t40r2=mr2('quarante',2);
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tLa-.08;

  /* le fond marin : eau claire, rayons de lumière, sable, algues ; la biologiste à droite */
  const SX=[140,340,540,740], SYe=430, RS=88, COUL=['#ff922b','#f06595','#fcc419','#e8590c','#cc5de8','#ff6b6b','#fab005','#20c997'];
  function fond(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#1971c2'); c.fillStyle=g; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.12)'; for(const x of [120,420,760]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+60,0); c.lineTo(x+200,560); c.lineTo(x+110,560); c.closePath(); c.fill(); }
    c.fillStyle='#f4d9a6'; c.beginPath(); c.moveTo(0,560); for(let x=0;x<=1056;x+=132) c.quadraticCurveTo(x+66,540,x+132,560); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
    c.strokeStyle='#2b8a3e'; c.lineWidth=10; c.lineCap='round'; for(const x of [40,1010]){ for(const d of [-14,10]){ c.beginPath(); c.moveTo(x+d,600);
      for(let y=600;y>420;y-=30) c.lineTo(x+d+Math.sin(T*1.5+y*.05+d)*10,y); c.stroke(); } } c.lineCap='butt'; }
  function biologiste(c,T){ if(T<tBio) return; const z=zoom(T,tBio,.4), s=2.4, x=950, yB=640;
    eleveGrandE_t5(c,x,yB,s,'#1c7ed6',{k:1,z}); if(z<.9) return;
    const hy=yB-102*s; c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.roundRect(x-40,hy-26,80,38,12); c.fill(); c.stroke();
    c.strokeStyle='#fcc419'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x+44,hy); c.lineTo(x+52,hy-60); c.stroke(); c.lineCap='butt';
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-82,yB-150,56,70,6); c.fill(); c.stroke();
    c.strokeStyle='#adb5bd'; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(x-74,yB-134+i*14); c.lineTo(x-34,yB-134+i*14); c.stroke(); } }
  function etoiles(c,T){ const enB=T>=bd&&T<rs+DUR['02-resultat'];
    for(let k=0;k<4;k++){ const t=tEtoiles0+k*.15; if(T<t) continue; const x=SX[k];
      const lu=enB?(T>=tN1[k]?.85:0):((k===0&&T>=tChaque&&T<tIl())?.85:0);
      etoileMerE_t5(c,x,SYe,RS,COUL[k],{z:zoom(T,t,.4),lueur:lu,a:k*.2});
      if(enB&&T>=tN1[k]) rondNombreE(c,String(5*(k+1)),x,SYe+RS+40,36,{z:zoom(T,tN1[k],.5),coul:CRAIE.ok});
      else if(T>=tCinq0&&(k===0||T>=tQuatre0)) rondNombreE(c,'5',x,SYe+RS+40,34,{z:zoom(T,k?tQuatre0+k*.1:tCinq0,.5)}); } }
  const tIl=()=>m0('Il');

  /* la table de 5 : deux lignes, les chiffres des unités s'allument */
  function table(c,T){
    for(let i=0;i<10;i++){ const v=5*(i+1), x=150+(i%5)*190, y=300+Math.floor(i/5)*190, t=tTable3+i*.08; if(T<t) continue;
      const s=String(v), z=zoom(T,t,.4); c.font=`800 ${100}px "Segoe UI"`; const wd=c.measureText(s.slice(0,-1)).width, wu=c.measureText(s.slice(-1)).width, x0=x-(wd+wu)/2;
      const tu=v%10===5?tC3b:tZero3, lu=T>=tu;
      if(lu){ c.fillStyle=v%10===5?'rgba(255,212,59,.4)':'rgba(140,233,154,.4)'; c.beginPath(); c.arc(x0+wd+wu/2,y,58*Math.min(1.1,zoom(T,tu,.5)),0,7); c.fill(); }
      ecrire(c,s.slice(0,-1),x0+wd/2,y,100*Math.min(1,z),CRAIE.blanc); ecrire(c,s.slice(-1),x0+wd+wu/2,y,100*Math.min(1,z),lu?(v%10===5?CRAIE.jaune:CRAIE.ok):CRAIE.blanc); }
    bandeauE(c,528,90,500,110,entreE(T,tLa3-.2,tLa3+.1));
    formuleM(c,T,528,90,['la','table','de','5'],[tLa3,tTable3,tDe3,tC3],80,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]);
    if(T>=tFinissent){ bandeauE(c,528,640,760,100,entreE(T,tFinissent-.2,tFinissent+.1));
      formuleM(c,T,528,640,['finit','par','5','ou','par','0'],[tFinissent,tPar3,tC3b,tOu3,m3('par',2),tZero3],68,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }

  /* question 1 : 7 étoiles (4 + 3) à gauche ; réponse : comptées de 5 en 5 */
  function question1(c,T){ const rep=T>=r1;
    for(let k=0;k<7;k++){ const x=k<4?72+k*112:128+(k-4)*112, y=k<4?330:540, t=tSeptQ+k*.07; if(T<t) continue;
      etoileMerE_t5(c,x,y,50,COUL[k],{z:zoom(T,t,.4),lueur:rep&&T>=tN4[k]?.8:0,a:k*.3});
      if(rep&&T>=tN4[k]) rondNombreE(c,String(5*(k+1)),x,y+86,30,{z:zoom(T,tN4[k],.5),coul:k===6?CRAIE.ok:CRAIE.jaune}); }
    bandeauE(c,250,80,440,110,rep?1:entreE(T,tSeptQ-.2,tSeptQ+.1));
    formuleM(c,T,250,80,['7','×','5','=',rep&&T>=tN4[6]?'35':'?'],[tSeptQ,tFoisQ,tCinqQ,tCinqQ+.3,rep&&T>=tN4[6]?tN4[6]:tCinqQ+.3],86,
      [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,rep&&T>=tN4[6]?CRAIE.ok:CRAIE.jaune]); }

  /* question 2 : les cartes 23, 40, 18 ; réponse : 40 finit par 0, 8 étoiles = 8 × 5 */
  function question2(c,T){ const rep=T>=r2;
    if(!rep){ bandeauE(c,250,70,440,100,entreE(T,tLequel-.2,tLequel+.1));
      if(T>=tTableQ) formuleM(c,T,250,70,['table','de','5','?'],[tTableQ,tCinqQ2,tCinqQ2,tCinqQ2],66,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]);
      [[tA2,t23,'A',23,240],[tB2q,t40,'B',40,420],[tC2q,t18,'C',18,600]].forEach(([tl,tn,l,n,y])=>{ if(T>=tl) carteNbE_t5(c,240,y-20,l,T>=tn?n:'',{z:zoom(T,tl,.4)}); });
      return; }
    carteNbE_t5(c,240,110,'B',40,{une:tZero2,T});
    if(T>=tHuit2){ bandeauE(c,240,236,420,96,entreE(T,tHuit2-.2,tHuit2+.1));
      formuleM(c,T,240,236,['8','×','5','=','40'],[tHuit2,tFois2,tCinq2,t40r2,t40r2],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      for(let k=0;k<8;k++){ const x=72+(k%4)*112, y=k<4?370:560, t=tHuit2+k*.06; if(T<t) continue;
        etoileMerE_t5(c,x,y,48,COUL[k],{z:zoom(T,t,.4),a:k*.3}); rondNombreE(c,'5',x,y+68,24,{z:zoom(T,tCinq2,.5)}); } } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=mA('Je')){ ecrire(c,'1.',110,210,70*zoom(T,mA('Je'),.4),CRAIE.jaune); formuleM(c,T,330,210,['de','5','en','5'],[mA('de'),mA('cinq'),mA('en'),mA('cinq',2)],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=mA('Les')){ ecrire(c,'2.',110,370,70*zoom(T,mA('Les'),.4),CRAIE.jaune);
        formuleM(c,T,506,370,['finit','par','5','ou','par','0'],[mA('finissent'),mA('par'),mA('cinq',3),mA('ou'),mA('par',2),mA('zéro')],68,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=mA('Quatre')){ ecrire(c,'3.',110,530,70*zoom(T,mA('Quatre'),.4),CRAIE.jaune);
        formuleM(c,T,360,530,['4','×','5','=','20'],[mA('Quatre'),mA('fois'),mA('cinq',4),mA('vingt'),mA('vingt')],74,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=fi){ c.fillStyle='#1864ab'; c.fillRect(0,0,1056,720); table(c,T); tab.maj(); return; }

    fond(c,T); if(T<bd) biologiste(c,T); etoiles(c,T);
    if(T<bd){
      if(T>=tCinq0){ bandeauE(c,250,90,340,110,entreE(T,tCinq0-.2,tCinq0+.1)); ecrire(c,'5 bras',250,90,80*zoom(T,tCinq0,.4),CRAIE.jaune); }
      if(T>=tQuatre0){ bandeauE(c,660,90,400,110,entreE(T,tQuatre0-.2,tQuatre0+.1)); ecrire(c,'4 étoiles',660,90,76*zoom(T,tQuatre0,.4),CRAIE.blanc); }
      if(T>=tCombien0){ bandeauE(c,440,210,680,100,entreE(T,tCombien0-.2,tCombien0+.1));
        formuleM(c,T,440,210,['combien','de','bras','?'],[tCombien0,tDe0,tBras0b,tBras0b],64,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]); }
    } else if(T<rs){
      bandeauE(c,440,90,460,110,entreE(T,tDe1-.2,tDe1+.1));
      formuleM(c,T,440,90,['de','5','en','5'],[tDe1,tC1,tEn1,tC1b],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune]);
    } else {
      bandeauE(c,440,90,560,110,entreE(T,tQ2-.2,tQ2+.1));
      formuleM(c,T,440,90,['4','×','5','=','20'],[tQ2,tF2,tC2,tV2,tV2],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tB2){ bandeauE(c,440,210,340,96,entreE(T,tB2-.2,tB2+.1)); ecrire(c,'20 bras',440,210,70*zoom(T,tB2,.4),CRAIE.ok); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[phraseE('Lequel est dans la table de 5 ?',[tLequel,mq2('est'),mq2('dans'),mq2('la'),tTableQ,mq2('de'),tCinqQ2,tCinqQ2])]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tRA-r1,
      phrase:[phraseE('7 × 5 = ?',[tSeptQ,tFoisQ,tCinqQ,tCinqQ,tCinqQ])],pause:pause1,
      choix:[['35',tqa('A'),tqa('trente-cinq')],['12',tqa('B'),tqa('douze')],['30',tqa('C'),tqa('trente')]],
      tete:[[r1+.1,'Réponse '],[tRA,'A !']],reponse:[phraseE('5, 10, 15, 20, 25, 30, 35',tN4)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tRB-r2,
      phrase:phrase2,pause:pause2,
      choix:[['23',tqb('A'),tqb('vingt-trois')],['40',tqb('B'),tqb('quarante')],['18',tqb('C'),tqb('dix-huit')]],
      tete:[[r2+.1,'Réponse '],[tRB,'B !']],reponse:[phraseE('8 × 5 = 40',[tHuit2,tFois2,tCinq2,t40r2,t40r2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-resultat')-.4,'La table<br>de 5 :<br>4 × 5 ?');
  return { clips,FIN,titre:'Les étoiles de mer',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,bd,rs,fi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tV2&&T<fi)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
