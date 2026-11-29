/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 12 : « Les cartons de bouteilles » (micro ce1_calcul_multiplier_10), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-fois-10-paysage.json.
   6 cartons de 10 bouteilles : 6 × 10 = 6 dizaines = 60. Puis 23 × 10 dans le tableau c d u : chaque unité devient une dizaine,
   chaque dizaine devient une centaine : 230. Questions : 8 × 10 → A (80) ; 45 × 10 → C (450). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Le tableau « c d u » : x = le milieu de la colonne d ; cw = la largeur d'une colonne ; yH = la ligne des titres ; h = la hauteur sous les titres */
function tableCduE_10(c,x,yH,cw,h,{lu={}}={}){ const K=['c','d','u'], CO=[CRAIE.r2,CRAIE.r1,CRAIE.r0];
  K.forEach((k,i)=>{ const cx=x+(i-1)*cw, l=lu[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.35*l})`; c.fillRect(cx-cw/2+4,yH-cw*.32,cw-8,h+cw*.32); }
    ecrire(c,k,cx,yH,Math.min(84,cw*.42),CO[i]); });
  c.strokeStyle='rgba(248,249,250,.75)'; c.lineWidth=4; c.beginPath();
  c.moveTo(x-1.5*cw,yH+Math.min(60,cw*.3)); c.lineTo(x+1.5*cw,yH+Math.min(60,cw*.3));
  for(let i=0;i<=3;i++){ c.moveTo(x-1.5*cw+i*cw,yH-Math.min(70,cw*.35)); c.lineTo(x-1.5*cw+i*cw,yH+h); } c.stroke(); }
/* Un chiffre qui saute d'une colonne à la suivante (de x0 à x1) entre t0 et t1 ; visible dès tApp */
function chiffreSautE_10(c,T,ch,x0,x1,y,t0,t1,taille,coul,tApp=-1){ if(T<tApp) return; const u=douxE(entreE(T,t0,t1));
  ecrire(c,ch,x0+(x1-x0)*u,y-taille*.9*Math.sin(Math.PI*u),taille*(tApp>=0?zoom(T,tApp,.4):1),coul); }
/* Une flèche courbe d'une colonne à la voisine (de xa à xb), au-dessus de y ; u (0 → 1) la trace */
function flecheColE_10(c,xa,xb,y,u,coul,h=60){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath();
  for(let s=0;s<=24*u;s++){ const v=s/24; c.lineTo(xa+(xb-xa)*v,y-h*Math.sin(Math.PI*v)); } c.stroke(); c.lineCap='butt';
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(xb,y); c.lineTo(xb+16*Math.sign(xa-xb),y-22); c.lineTo(xb+20*Math.sign(xa-xb),y+8); c.closePath(); c.fill(); } }
/* Un carton ouvert de 10 bouteilles (2 rangées de 5) : (x, yBas) ; w = la largeur */
function cartonE_10(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.55; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-h*.8,w*.75,h*1.2,0,0,7); c.fill(); }
  const bw=w/6.2;
  for(const [rang,dy,col] of [[0,-h-w*.22,'#2b8a3e'],[1,-h-w*.12,'#40c057']]) for(let i=0;i<5;i++){ const bx=-w/2+bw*.75+i*bw*1.12+(rang?bw*.3:0);
    c.fillStyle=col; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.beginPath(); c.roundRect(bx-bw*.4,dy,bw*.8,h,6); c.fill(); c.stroke();
    c.fillRect(bx-bw*.16,dy-bw*.7,bw*.32,bw*.75); c.fillStyle='#e03131'; c.fillRect(bx-bw*.2,dy-bw*.85,bw*.4,bw*.22); }
  c.fillStyle='#c08a4b'; c.strokeStyle='#7a4f22'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  c.fillStyle='#a87439'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(-w/2-w*.12,-h-w*.14); c.lineTo(-w/2+w*.05,-h-w*.12); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(w/2,-h); c.lineTo(w/2+w*.12,-h-w*.14); c.lineTo(w/2-w*.05,-h-w*.12); c.closePath(); c.fill(); c.stroke();
  ecrire(c,'10',0,-h/2,Math.max(h*.55,Math.min(46,h*.72)),'#5c3a14'); c.restore(); }

FILMS['fois-10']=function(outils){
  const DUR={'00-accroche':10.35,'01-six-dizaines':7.165,'02-tableau':8.075,'03-resultat':9.44,'04-question':11.725,'04b-reponse':7.36,
    '05-question':13.69,'05b-reponse':10.34,'06-appris':10.06,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-six-dizaines':1,'02-tableau':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,sd,tb,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAide=m0("J'aide"), tEpicerie=m0("l'épicerie"), tCarton=m0('carton'), tDix0=m0('dix'), tSix0=m0('six'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-six-dizaines',w,n), tSix1=m1('six'), tFois1=m1('fois'), tDix1=m1('dix'), tPaquets=m1('paquets'), tSix1c=m1('six',3), tDizaines1=m1('dizaines'), t60=m1('Soixante');
  const m2=(w,n=1)=>mot('02-tableau',w,n), t23=m2('vingt-trois'), tFois2=m2('fois'), tDix2=m2('dix'), tChaque=m2('chaque'), tUnite=m2('unité'), tDizaine2=m2('dizaine'),
    tChaque2=m2('chaque',2), tDizaine2b=m2('dizaine',2), tCentaine2=m2('centaine');
  const m3=(w,n=1)=>mot('03-resultat',w,n), tDev3=m3('deviennent'), tDeux3=m3('deux',2), tCentaines3=m3('centaines'), tTrois3=m3('Trois'), tDev3b=m3('deviennent',2), tTrois3b=m3('trois',2),
    tDizaines3=m3('dizaines',2), t23r=m3('Vingt-trois'), tFois3=m3('fois'), tDix3=m3('dix'), tCent3=m3('cent'), t30r=m3('trente');
  const mq1=(w,n=1)=>mot('04-question',w,n), t8Q=mq1('Huit'), tFoisQ=mq1('fois'), tDixQ=mq1('dix');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tH1=mr1('Huit'), tDev4=mr1('deviennent'), tH2=mr1('huit',2), tDz4=mr1('dizaines'), tH3=mr1('huit',3), tF4=mr1('fois'), tD4=mr1('dix'), t80=mr1('quatre-vingts');
  const mq2=(w,n=1)=>mot('05-question',w,n), t45Q=mq2('Quarante-cinq'), tFoisQ2=mq2('fois'), tDixQ2=mq2('dix');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tQ4=mr2('quatre'), tDev5=mr2('deviennent'), tQ4b=mr2('quatre',2), tCt5=mr2('centaines'), tC5=mr2('cinq'),
    tDev5b=mr2('deviennent',2), tC5b=mr2('cinq',2), tDz5=mr2('dizaines',2), tQ4c=mr2('quatre',3), tCent5=mr2('cent'), t50r=mr2('cinquante');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAide-.08;

  /* l'épicerie : des étagères, les cartons */
  function epicerie(c){ c.fillStyle='#e9d8a6'; c.fillRect(0,0,1056,720); c.fillStyle='#b08968'; c.fillRect(0,560,1056,160);
    c.fillStyle='#8a5a2b'; for(const y of [150,330]) c.fillRect(0,y,1056,18);
    const C=['#ff6b6b','#ffd43b','#69db7c','#74c0fc','#da77f2'];
    for(const y of [150,330]) for(let k=0;k<22;k++){ c.fillStyle=C[(k*3+y)%5]; c.globalAlpha=.55; c.fillRect(12+k*48,y-70+(k%3)*8,36,70-(k%3)*8); }
    c.globalAlpha=1; }
  const CXY=[[200,470],[528,470],[856,470],[200,700],[528,700],[856,700]];

  /* le tableau c d u, grand (23 × 10) */
  const TX=528, CW=200, TY=250, DY=470;
  function grandTableau(c,T){ const X={c:TX-CW,d:TX,u:TX+CW}, res=T>=rs;
    tableCduE_10(c,TX,TY,CW,330,{lu:{d:(T>=tUnite&&T<tChaque2)||(res&&T>=tDizaines3&&T<t23r)?.8:0,c:(T>=tDizaine2b&&T<rs)||(res&&T>=tCentaines3&&T<tTrois3)?.8:0}});
    if(!res){ ecrire(c,'2',X.d,DY,140*zoom(T,t23,.4),CRAIE.blanc); ecrire(c,'3',X.u,DY,140*zoom(T,t23+.1,.4),CRAIE.blanc);
      flecheColE_10(c,X.u,X.d,DY-130,entreE(T,tUnite,tDizaine2),CRAIE.r1);
      flecheColE_10(c,X.d,X.c,DY-130,entreE(T,tDizaine2b,tCentaine2),CRAIE.r2); }
    else { flecheColE_10(c,X.d,X.c,DY-130,1,CRAIE.r2); flecheColE_10(c,X.u,X.d,DY-130,1,CRAIE.r1);
      chiffreSautE_10(c,T,'2',X.d,X.c,DY,tDev3,tDeux3+.2,140,T>=tDeux3?CRAIE.r2:CRAIE.blanc);
      chiffreSautE_10(c,T,'3',X.u,X.d,DY,tDev3b,tTrois3b+.2,140,T>=tTrois3b?CRAIE.r1:CRAIE.blanc);
      if(T>=t23r) ecrire(c,'0',X.u,DY,140*zoom(T,t23r,.4),CRAIE.ok); }
    bandeauE(c,528,80,660,110,1);
    const fini=res&&T>=t30r;
    formuleM(c,T,528,80,['23','×','10','=',fini?'230':'?'],[t23,tFois2,tDix2,tDix2+.3,fini?t30r:tDix2+.3],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,fini?CRAIE.ok:CRAIE.jaune]); }

  /* question 1 : 8 × 10 ; 8 cubes deviennent 8 barres */
  function question1(c,T){ const rep=T>=r1, barres=rep&&T>=tDev4;
    for(let k=0;k<8;k++){ const x=62+k*50;
      if(!barres){ const t=t8Q+k*.06; if(T>=t) cubeUniteE(c,85+(k%4)*100,k<4?450:560,66,zoom(T,t,.4),rep&&T>=tH1?.8:0); }
      else barreDixE(c,x,560,40,zoom(T,tDev4+k*.06,.4),T>=tDz4&&T<t80+.6?.6:0); }
    if(T>=t8Q&&!barres) rondNombreE(c,'8',235,300,48,{z:zoom(T,t8Q,.5)});
    bandeauE(c,250,80,480,104,rep?1:entreE(T,t8Q-.2,t8Q+.1));
    const fini=rep&&T>=t80;
    formuleM(c,T,250,80,['8','×','10','=',fini?'80':'?'],[t8Q,tFoisQ,tDixQ,tDixQ+.3,fini?t80:tDixQ+.3],64,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,fini?CRAIE.ok:CRAIE.jaune]);
    if(rep&&T>=tH1){ bandeauE(c,250,650,420,90,entreE(T,tH1-.2,tH1+.1)); formuleM(c,T,250,650,['8 u','→','8 d'],[tH1,tDev4,tDz4],62,[CRAIE.r0,CRAIE.blanc,CRAIE.r1]); } }

  /* question 2 : 45 × 10 dans un petit tableau c d u */
  function question2(c,T){ const rep=T>=r2, X={c:120,d:245,u:370}, Y=450;
    if(T>=t45Q){ tableCduE_10(c,245,250,125,300,{lu:{c:rep&&T>=tCt5&&T<tC5?.8:0,d:rep&&T>=tDz5&&T<tQ4c?.8:0}});
      if(!rep){ ecrire(c,'4',X.d,Y,120*zoom(T,t45Q,.4),CRAIE.blanc); ecrire(c,'5',X.u,Y,120*zoom(T,t45Q+.1,.4),CRAIE.blanc); }
      else { flecheColE_10(c,X.d,X.c,Y-110,entreE(T,tQ4,tDev5),CRAIE.r2,50); flecheColE_10(c,X.u,X.d,Y-110,entreE(T,tC5,tDev5b),CRAIE.r1,50);
        chiffreSautE_10(c,T,'4',X.d,X.c,Y,tDev5,tQ4b+.2,120,T>=tQ4b?CRAIE.r2:CRAIE.blanc);
        chiffreSautE_10(c,T,'5',X.u,X.d,Y,tDev5b,tC5b+.2,120,T>=tC5b?CRAIE.r1:CRAIE.blanc);
        if(T>=tQ4c) ecrire(c,'0',X.u,Y,120*zoom(T,tQ4c,.4),CRAIE.ok); } }
    bandeauE(c,252,80,490,104,rep?1:entreE(T,t45Q-.2,t45Q+.1));
    const fini=rep&&T>=t50r;
    formuleM(c,T,252,80,['45','×','10','=',fini?'450':'?'],[t45Q,tFoisQ2,tDixQ2,tDixQ2+.3,fini?t50r:tDixQ2+.3],58,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,fini?CRAIE.ok:CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[['1.','unité → dizaine',mA('chaque'),CRAIE.r1],['2.','dizaine → centaine',mA('chaque',2),CRAIE.r2],['3.','23 × 10 = 230',mA('Vingt-trois'),CRAIE.ok]];
      L.forEach(([n,s,t,col],k)=>{ if(T<t) return; const y=220+k*150; ecrire(c,n,110,y,66*zoom(T,t,.4),CRAIE.jaune); ecrire(c,s,160,y,66*zoom(T,t,.12),col,'left'); });
      tab.maj(); return; }
    if(T>=q2){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720); question2(c,T); tab.maj(); return; }
    if(T>=q1){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720); question1(c,T); tab.maj(); return; }
    if(T>=tb){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720); grandTableau(c,T); tab.maj(); return; }

    epicerie(c);
    if(T<sd){ /* un carton, puis six */
      if(T>=tCarton&&T<tSix0) cartonE_10(c,528,600,260,{z:zoom(T,tCarton,.4),lueur:T>=tDix0?.5:0});
      if(T>=tSix0) CXY.forEach(([x,y],k)=>cartonE_10(c,x,y-10,200,{z:zoom(T,tSix0+k*.08,.4)}));
      if(T>=tDix0){ bandeauE(c,528,80,520,104,entreE(T,tDix0-.2,tDix0+.1)); ecrire(c,'10 bouteilles',528,80,66*zoom(T,tDix0,.4),CRAIE.ok); }
      if(T>=tSix0) rondNombreE(c,'6',80,205,48,{z:zoom(T,tSix0,.5)});
      if(T>=tCombien0) ecrire(c,'?',975,205,120*zoom(T,tCombien0,.5),CRAIE.jaune);
      tab.maj(); return; }
    /* 6 × 10 : six barres de 10 à côté des cartons */
    c.fillStyle='rgba(47,72,88,.92)'; c.fillRect(0,0,1056,720);
    for(let k=0;k<6;k++){ const x=150+k*150; cartonE_10(c,x,700,120,{lueur:T>=tSix1c&&T<t60?.4:0});
      if(T>=tPaquets) barreDixE(c,x,555,30,zoom(T,tPaquets+k*.08,.4),T>=tSix1c&&T<t60+.6?.6:0); }
    bandeauE(c,528,80,560,110,1);
    formuleM(c,T,528,80,['6','×','10','=',T>=t60?'60':'?'],[sd,sd,sd,sd,T>=t60?t60:sd],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,T>=t60?CRAIE.ok:CRAIE.jaune]);
    if(T>=tSix1c){ bandeauE(c,850,190,330,84,entreE(T,tSix1c-.2,tSix1c+.1)); ecrire(c,'6 dizaines',850,190,56*zoom(T,tSix1c,.4),CRAIE.r1); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('8 × 10 = ?',[t8Q,tFoisQ,tDixQ,tDixQ+.2,tDixQ+.2])],pause:pause1,
      choix:[['80',tqa('A'),tqa('quatre-vingts')],['800',tqa('B'),tqa('cents')],['18',tqa('C'),tqa('dix-huit')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('8 × 10 = 80',[tH3,tF4,tD4,t80,t80])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('45 × 10 = ?',[t45Q,tFoisQ2,tDixQ2,tDixQ2+.2,tDixQ2+.2])],pause:pause2,
      choix:[['405',tqb('A'),tqb('cinq')],['55',tqb('B'),tqb('cinquante-cinq')],['450',tqb('C'),tqb('cinquante')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('45 × 10 = 450',[tQ4c,tQ4c,tQ4c,tCent5,t50r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('00-accroche')-.3,'6 cartons<br>de 10 :<br>combien ?');
  return { clips,FIN,titre:'Les cartons de bouteilles',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,sd,tb,rs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t30r&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
