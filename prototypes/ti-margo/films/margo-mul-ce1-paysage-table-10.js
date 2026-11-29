/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 07 : « Les tomates de la serre » (micro ce1_table_10), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-table-10-paysage.json.
   Dans la serre de l'agricultrice, 7 plants de 10 tomates : de 10 en 10 jusqu'à 70 ; 7 × 10 = 70 = 7 dizaines (7 barres de dix) ;
   le tableau d | u : le 7 glisse aux dizaines, un 0 arrive aux unités.
   Questions : 4 × 10 → C (40) ; 10 × ? = 90 → A (9). « × » écrit, la voix dit « fois ». Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleM07p(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Une tomate : (x, y) = le centre ; r = le rayon */
function tomateE07(c,x,y,r){ c.fillStyle='#e03131'; c.strokeStyle='#8a1c1c'; c.lineWidth=Math.max(2,r*.12); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-r*.35,y-r*.35,r*.22,r*.3,-.5,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); for(let k=0;k<5;k++){ const a=-Math.PI/2+k*1.257; c.moveTo(x,y-r*.8); c.lineTo(x+Math.cos(a)*r*.45,y-r*.8+Math.sin(a)*r*.3+r*.12); } c.lineWidth=Math.max(2,r*.16); c.strokeStyle='#2f9e44'; c.stroke(); }
/* Un plant de tomates contre son tuteur : 10 tomates en 2 colonnes de 5, bien séparées ; (x, yBas) = le pied ; s = l'échelle */
function plantE07(c,x,yBas,s,{z=1,lueur=0}={}){ if(z<=0) return; const k=s*Math.min(1.12,z);
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-170,72,170,0,0,7); c.fill(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-4,-330,8,330);
  c.strokeStyle='#2f9e44'; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.bezierCurveTo(-14,-110,14,-220,0,-320); c.stroke();
  c.fillStyle='#40c057'; for(let j=0;j<6;j++){ const y=-40-j*52, d=j%2?1:-1; c.beginPath(); c.ellipse(d*28,y,26,11,d*.5,0,7); c.fill(); }
  c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(-40,-8,80,24,6); c.fill();
  for(let j=0;j<5;j++) for(const d of [-1,1]) tomateE07(c,d*24,-62-j*55,20);
  c.restore(); }
/* Le chapeau de paille de l'agricultrice, posé sur la tête de dameE */
function chapeauPailleE07(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f2d27a'; c.strokeStyle='#a07d2a'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,0,70,16,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-14,38,26,0,Math.PI,0); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-38,-10,76,8); c.restore(); }

FILMS['table-10']=function(outils){
  const DUR={'00-accroche':10.16,'01-bonds':7.69,'02-resultat':4.99,'03-colonne':4.91,'04-question':12.015,'04b-reponse':4.52,
    '05-question':12.98,'05b-reponse':6.57,'06-appris':6.85,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-bonds':1,'02-resultat':1,'03-colonne':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.8});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,bd,rs,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tAgri=m0("l'agricultrice"), tPlant0=m0('plant'), tDix0=m0('dix'), tTomates0=m0('tomates'), tSept0=m0('sept'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-bonds',w,n), tDe1=m1('De'), tN1=[m1('dix',3),m1('vingt'),m1('trente'),m1('quarante'),m1('cinquante'),m1('soixante'),m1('soixante-dix')];
  const m2=(w,n=1)=>mot('02-resultat',w,n), tS2=m2('Sept'), tF2=m2('fois'), tD2=m2('dix'), t70=m2('soixante-dix'), tS2b=m2('Sept',2), tDiz2=m2('dizaines');
  const m3=(w,n=1)=>mot('03-colonne',w,n), tS3=m3('sept'), tS3b=m3('sept',2), tDiz3=m3('dizaines'), tGlisse=m3('glisse'), tDiz3b=m3('dizaines',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ1=mq1('Quatre'), tFQ1=mq1('fois'), tDQ1=mq1('dix');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tQ1r=mr1('Quatre'), tDiz1r=mr1('dizaines'), t40=mr1('quarante');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDQ2=mq2('Dix'), tFQ2=mq2('fois'), tCbQ2=mq2('combien'), tEgQ2=mq2('égale'), t90Q=mq2('quatre-vingt-dix');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), t90r=mr2('quatre-vingt-dix'), tN9=mr2('neuf'), tDiz9=mr2('dizaines'), tD2r=mr2('Dix'), tF2r=mr2('fois'), tN2r=mr2('neuf',2);
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tDans-.08;

  /* la serre : vitres, armature blanche, terre ; l'agricultrice à gauche, 7 plants de 10 tomates */
  const PX=k=>262+k*118, SOL=640;
  function serre(c){ c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.35)'; for(let x=0;x<1056;x+=132) c.fillRect(x+10,0,112,SOL);
    c.strokeStyle='#f8f9fa'; c.lineWidth=8; for(let x=0;x<=1056;x+=132){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,SOL); c.stroke(); }
    c.beginPath(); c.moveTo(0,40); c.lineTo(1056,40); c.stroke();
    c.fillStyle='#7a5230'; c.fillRect(0,SOL,1056,720-SOL); c.fillStyle='#5c3d1e'; for(let x=20;x<1056;x+=70) c.fillRect(x,SOL+24+(x%3)*10,26,8); }
  function plants(c,T){ const enBd=T>=bd&&T<rs;
    if(T>=tAgri){ const z=zoom(T,tAgri,.4); if(z>0){ c.save(); c.globalAlpha=Math.min(1,z); dameE(c,100,SOL+20,.95,{robe:'#2f9e44'}); chapeauPailleE07(c,100,SOL+20-.95*300,.95); c.restore(); } }
    for(let k=0;k<7;k++){ const t=k?tSept0+k*.16:tPlant0; if(T<t) continue;
      const lu=enBd?(T>=tN1[k]?.8:0):((T>=tDix0&&T<tSept0&&k===0)?.7:0);
      plantE07(c,PX(k),SOL,1.1,{z:T>=bd?1:zoom(T,t,.4),lueur:lu});
      if(enBd&&T>=tN1[k]) rondNombreE(c,['10','20','30','40','50','60','70'][k],PX(k),SOL+42,40,{z:zoom(T,tN1[k],.5),coul:CRAIE.ok});
      else if(!enBd&&T>=tDix0&&(k===0||T>=t)) rondNombreE(c,'10',PX(k),SOL+42,38,{z:zoom(T,k?t:tDix0,.5)}); } }

  /* le tableau d | u : le 7 glisse des unités aux dizaines, un 0 arrive aux unités */
  function tableauDU(c,T){ const x0=330, y0=300, w=200, h=260;
    c.fillStyle='rgba(33,37,41,.82)'; c.beginPath(); c.roundRect(x0-20,y0-90,2*w+40,h+110,24); c.fill();
    c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.strokeRect(x0,y0,2*w,h); c.beginPath(); c.moveTo(x0+w,y0-70); c.lineTo(x0+w,y0+h); c.stroke();
    ecrire(c,'d',x0+w/2,y0-38,64,CRAIE.r1); ecrire(c,'u',x0+1.5*w,y0-38,64,CRAIE.r0);
    if(T>=tS3){ const u=lisse(Math.max(0,Math.min(1,(T-tGlisse)/.9))), x=x0+1.5*w-u*w;
      ecrire(c,'7',x,y0+h/2+6,190*Math.min(1.08,zoom(T,tS3,.4)),u>.5?CRAIE.r1:CRAIE.blanc); }
    if(T>=tDiz3b) ecrire(c,'0',x0+1.5*w,y0+h/2+6,190*Math.min(1.08,zoom(T,tDiz3b,.4)),CRAIE.r0);
    if(T>=tS3b&&T<tGlisse+1){ bandeauE(c,528,655,340,96,entreE(T,tS3b-.2,tS3b+.1)); ecrire(c,'7 dizaines',528,655,60*zoom(T,tS3b,.4),CRAIE.r1); } }

  function question1(c,T){ const rep=T>=r1;
    bandeauE(c,250,80,440,110,rep?1:entreE(T,tQ1-.2,tQ1+.1));
    formuleM07p(c,T,250,80,['4','×','10','=',rep&&T>=t40?'40':'?'],[tQ1,tFQ1,tDQ1,tDQ1+.3,rep&&T>=t40?t40:tDQ1+.3],88,
      [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,rep&&T>=t40?CRAIE.ok:CRAIE.jaune]);
    for(let k=0;k<4;k++){ const t=tQ1+k*.14; if(T<t) continue;
      barreDixE(c,90+k*100,640,46,zoom(T,t,.4),rep&&T>=tQ1r+k*.12&&T<t40+1?.8:0); }
    if(rep&&T>=tQ1r){ bandeauE(c,250,190,420,96,entreE(T,tQ1r-.2,tQ1r+.1));
      formuleM07p(c,T,250,190,['4','dizaines','=','40'],[tQ1r,tDiz1r,t40,t40],62,[CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); } }

  function question2(c,T){ const rep=T>=r2;
    bandeauE(c,250,80,460,110,rep?1:entreE(T,tDQ2-.2,tDQ2+.1));
    if(!rep) formuleM07p(c,T,250,80,['10','×','?','=','90'],[tDQ2,tFQ2,tCbQ2,tEgQ2,t90Q],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    else formuleM07p(c,T,250,80,['10','×',T>=tN2r?'9':'?','=','90'],[r2,r2,r2,r2,r2],86,[CRAIE.blanc,CRAIE.jaune,T>=tN2r?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    if(!rep){ /* un plant de 10 tomates, « combien de fois ? » */
      if(T>=tDQ2){ plantE07(c,130,640,1.02,{z:zoom(T,tDQ2,.4)}); rondNombreE(c,'10',130,676,36,{z:zoom(T,tDQ2,.5)}); }
      if(T>=tCbQ2) ecrire(c,'× ?',340,400,110*zoom(T,tCbQ2,.5),CRAIE.jaune);
      return; }
    /* 90 = 9 barres de dix */
    if(T>=t90r){ bandeauE(c,250,190,440,96,entreE(T,t90r-.2,t90r+.1));
      formuleM07p(c,T,250,190,['90','=','9','dizaines'],[t90r,tN9,tN9,tDiz9],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.r1]); }
    for(let k=0;k<9;k++){ const t=tN9+k*.1; if(T<t) continue; barreDixE(c,52+k*49,672,36,zoom(T,t,.4),T>=tDiz9&&T<tD2r?.6:0); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      formuleM07p(c,T,528,210,['1.','de','10','en','10'],[mA('Je'),mA('de'),mA('dix'),mA('en'),mA('dix',2)],78,[CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
      const L2=['2.','7','×','10','=','7','dizaines','=','70'], t2=[mA('Sept'),mA('Sept'),mA('fois'),mA('dix',3),mA("c'est"),mA('sept',2),mA('dizaines'),mA('soixante-dix'),mA('soixante-dix')];
      formuleM07p(c,T,528,370,L2,t2,64,L2.map((s,k)=>k===0||s==='×'?CRAIE.jaune:(s==='dizaines'?CRAIE.r1:CRAIE.blanc)));
      const t3=mA('soixante-dix')+.9;
      formuleM07p(c,T,528,530,['3.','10','×','9','=','90'],[t3,t3,t3,t3,t3,t3],74,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }

    if(T<rs){ serre(c); plants(c,T);
      if(T<bd){
        if(T>=tDix0){ bandeauE(c,600,90,700,110,entreE(T,tDix0-.2,tDix0+.1)); ecrire(c,'10 tomates par plant',600,90,62*zoom(T,tDix0,.4),CRAIE.blanc); }
        if(T>=tSept0){ bandeauE(c,520,200,340,96,entreE(T,tSept0-.2,tSept0+.1)); ecrire(c,'7 plants',520,200,66*zoom(T,tSept0,.4),CRAIE.jaune); }
        if(T>=tCombien0) ecrire(c,'?',760,200,120*zoom(T,tCombien0,.5),CRAIE.jaune);
      } else { bandeauE(c,600,90,480,110,entreE(T,tDe1-.2,tDe1+.1)); formuleM07p(c,T,600,90,['de','10','en','10'],[tDe1,m1('dix'),m1('en'),m1('dix',2)],74,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
    } else { c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      bandeauE(c,528,80,560,110,1);
      formuleM07p(c,T,528,80,['7','×','10','=','70'],[T<co?tS2:rs,T<co?tF2:rs,T<co?tD2:rs,T<co?t70:rs,T<co?t70:rs],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T<co){ /* 7 barres de dix, « 7 dizaines » */
        for(let k=0;k<7;k++){ const t=tS2+k*.12; if(T<t) continue; barreDixE(c,228+k*100,650,44,zoom(T,t,.4),T>=tS2b&&T<co?.6:0); }
        if(T>=tS2b){ bandeauE(c,528,190,380,96,entreE(T,tS2b-.2,tS2b+.1)); formuleM07p(c,T,528,190,['7','dizaines'],[tS2b,tDiz2],68,[CRAIE.blanc,CRAIE.r1]); }
      } else tableauDU(c,T); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('4 × 10 = ?',[tQ1,tFQ1,tDQ1,tDQ1,tDQ1])],pause:pause1,
      choix:[['14',tqa('A'),tqa('quatorze')],['400',tqa('B'),tqa('cents')],['40',tqa('C'),tqa('quarante')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('4 dizaines = 40',[tQ1r,tDiz1r,t40,t40])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('10 × ? = 90',[tDQ2,tFQ2,tCbQ2,tEgQ2,t90Q])],pause:pause2,
      choix:[['9',tqb('A'),tqb('neuf')],['80',tqb('B'),tqb('quatre-vingts')],['19',tqb('C'),tqb('dix-neuf')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('10 × 9 = 90',[tD2r,tF2r,tN2r,tN2r,tN2r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-resultat')-.4,'La table<br>de 10 :<br>7 × 10 ?');
  return { clips,FIN,titre:'Les tomates de la serre',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,bd,rs,co,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t70&&T<co)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
