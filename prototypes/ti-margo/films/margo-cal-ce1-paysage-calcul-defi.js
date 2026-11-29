/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 18 : « Le tir à l'arc » (micro ce1_calcul_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-calcul-defi-paysage.json.
   Trois flèches : 29, 40, le double de 15. 40 + 29 = 40 + 30 − 1 = 69 ; double de 15 = 30 ; 69 + 30 = 99 points.
   Questions : 100 − 45 → B (55, bonds 45 → 50 → 100) ; 6 × 10 − 9 → C (51). Ceinture blanche. « × » écrit, la voix dit « fois ».
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['calcul-defi']=function(outils){
  const DUR={'00-accroche':11.3,'01-astuce1':7.155,'02-astuce2':2.79,'03-resultat':9.48,'04-question':13.46,'04b-reponse':11.52,
    '05-question':13.35,'05b-reponse':9.77,'06-appris':8.055,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-astuce1':1,'02-astuce2':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,a1,a2,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tTrois=m0('trois'), t29=m0('vingt-neuf'), t40=m0('quarante'), tDouble0=m0('double'), t15=m0('quinze'), tCombien0=m0('Combien');
  const ma=(w,n=1)=>mot('01-astuce1',w,n), t40a=ma('quarante'), tPlusA=ma('plus'), t29a=ma('vingt-neuf'), tPlusA2=ma('plus',2), t30a=ma('trente'), tMoinsA=ma('moins'), tUnA=ma('un'), t69a=ma('Soixante-neuf');
  const mb=(w,n=1)=>mot('02-astuce2',w,n), tDoubleB=mb('double'), tDeB=mb('de'), t15b=mb('quinze'), t30b=mb('trente');
  const ms=(w,n=1)=>mot('03-resultat',w,n), t69s=ms('Soixante-neuf'), tPlusS=ms('plus'), t30s=ms('trente'), t99=ms('quatre-vingt-dix-neuf'), t99b=ms('quatre-vingt-dix-neuf',2), tPoints=ms('points');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ100=mq1('Cent'), tQMoins1=mq1('moins'), tQ45=mq1('quarante-cinq');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), t45r=mr1('quarante-cinq'), t50a=mr1('cinquante'), t5=mr1('cinq'), t50b=mr1('cinquante',2), t100=mr1('cent'), t50c=mr1('cinquante',3),
    t5b=mr1('cinq',2), tPlus1=mr1('plus'), t50d=mr1('cinquante',4), t55=mr1('cinquante-cinq');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ6=mq2('Six'), tQF=mq2('fois'), tQ10=mq2('dix'), tQMoins2=mq2('moins'), tQ9=mq2('neuf');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), t6r=mr2('Six'), tF2=mr2('fois'), tD1=mr2('dix'), t60=mr2('soixante'), tMoins2=mr2('Moins'), tD2=mr2('dix',2), t50=mr2('cinquante'), tPlus2=mr2('Plus'), tUn2=mr2('un'), t51=mr2('cinquante',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tLis=mA('lis'), tChaque=mA('chaque'), tVerifie=mA('vérifie');
  const finTitre=tAu-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null,k=1.14){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*k), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,j)=>{ const cx=x+w[j]/2; x+=w[j]; if(T<ts[j]) return; const der=j===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[j],.4):1),cols?cols[j]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  const J=CRAIE.jaune;
  /* la cible : (x, y), r ; et une flèche plantée en (px, py), arrivée à l'instant t */
  function cibleE(c,x,y,r){ c.fillStyle='#8a5a2b'; c.fillRect(x-14,y,28,360);
    for(const [k,col] of [[1,'#f8f9fa'],[.8,'#212529'],[.6,'#1c7ed6'],[.4,'#e03131'],[.2,'#fcc419']]){ c.fillStyle=col; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r*k,0,7); c.fill(); c.stroke(); } }
  function flecheE(c,T,t,px,py,coul){ if(T<t-.5) return; const u=douxE(entreE(T,t-.5,t)), x=-80+(px+80)*u, y=py+(1-u)*60-Math.sin(u*Math.PI)*80;
    c.strokeStyle='#5c3d1e'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-150,y); c.lineTo(x,y); c.stroke();
    c.fillStyle='#495057'; c.beginPath(); c.moveTo(x+14,y); c.lineTo(x-8,y-12); c.lineTo(x-8,y+12); c.closePath(); c.fill();
    c.fillStyle=coul; for(const s of [-1,1]){ c.beginPath(); c.moveTo(x-150,y); c.lineTo(x-170,y+s*16); c.lineTo(x-125,y+s*16); c.lineTo(x-110,y); c.closePath(); c.fill(); } }
  const FL=[[t29,740,250,'#e03131','29'],[t40,790,330,'#1c7ed6','40'],[t15,720,350,'#2f9e44','double de 15']];

  function stand(c,T){
    c.fillStyle='#69db7c'; c.fillRect(0,560,1056,160);
    cibleE(c,770,320,200);
    FL.forEach(([t,px,py,col])=>flecheE(c,T,t,px,py,col));
    if(T>=tTrois) ecrire(c,'3 flèches',220,90,64*zoom(T,tTrois,.4),CRAIE.blanc);
    FL.forEach(([t,,,col,txt],k)=>{ if(T>=(k===2?tDouble0:t)){ c.fillStyle=col; c.beginPath(); c.arc(70,210+k*110,16,0,7); c.fill(); ecrire(c,txt,100,212+k*110,64*zoom(T,k===2?tDouble0:t,.4),k===2?J:CRAIE.blanc,'left'); } });
    if(T>=tCombien0) ecrire(c,'?',200,560,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),J);
  }
  function astuces(c,T){
    formE(c,T,528,130,['40','+','29'],[t40a,tPlusA,t29a],100);
    if(T>=tPlusA2) formE(c,T,528,270,['=','40','+','30','−','1'],[tPlusA2,tPlusA2,tPlusA2,t30a,tMoinsA,tUnA],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.faux]);
    if(T>=t69a) formE(c,T,528,410,['=','69'],[t69a,t69a],100);
    if(T>=a2){ bandeauE(c,528,590,760,120,entreE(T,tDoubleB-.2,tDoubleB+.1)); formE(c,T,528,590,['double','de','15','=','30'],[tDoubleB,tDeB,t15b,t30b,t30b],84,[J,J,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
  }
  function resultat(c,T){
    c.fillStyle='#69db7c'; c.fillRect(0,600,1056,120);
    cibleE(c,830,330,170); FL.forEach(([t,px,py,col])=>flecheE(c,T,0,px+60,py+10,col));
    formE(c,T,330,250,['69','+','30','=','99'],[t69s,tPlusS,t30s,t99,t99],84);
    if(T>=t99b){ bandeauE(c,330,420,520,120,entreE(T,t99b-.2,t99b+.1)); ecrire(c,'99 points',330,422,90*zoom(T,t99b,.4),CRAIE.ok); }
  }

  /* ---- question 1 : une droite vide, 45 → 50 → 100 ---- */
  function q1Dessin(c,T){ const rep=T>=r1, Y=400, P={45:55,50:175,100:430}, X=n=>P[n];
    if(!rep) formE(c,T,240,70,['100','−','45','=','?'],[tQ100,tQ100,tQ100,tQ100,tQ100],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,J]);
    c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.moveTo(25,Y); c.lineTo(470,Y); c.stroke();
    /* 29/11 : nombres grands ; le repère 50 est là dès la question (jaune quand on y arrive) */
    for(const n of [45,50,100]){ c.beginPath(); c.moveTo(X(n),Y-20); c.lineTo(X(n),Y+20); c.stroke(); ecrire(c,String(n),X(n),Y+60,64,n===50&&rep&&T>=t50a?J:CRAIE.blanc); }
    if(!rep) return;
    const b=(a,z,t0,t1,lab,tl,h)=>{ const u=entreE(T,t0,t1); if(u<=0) return; arcSautE(c,[X(a),Y-18],[X(z),Y-18],u,h,CRAIE.ok); if(T>=tl) ecrire(c,lab,(X(a)+X(z))/2,Y-h-56,84*zoom(T,tl,.4),CRAIE.ok); };
    b(45,50,t45r,t50a,'5',t5,80); b(50,100,t50b,t100,'50',t50c,130);
    if(T>=t5b){ bandeauE(c,245,620,470,90,entreE(T,t5b-.2,t5b+.1)); formE(c,T,245,620,['5','+','50','=','55'],[t5b,tPlus1,t50d,t55,t55],60); }
  }
  /* ---- question 2 : 6 barres ; − 10 : une barre s'en va ; + 1 : un cube arrive ---- */
  function q2Dessin(c,T){ const rep=T>=r2, SS=34, YY=455;
    if(!rep) formE(c,T,240,70,['6','×','10','−','9','=','?'],[tQ6,tQF,tQ10,tQMoins2,tQ9,tQ9,tQ9],58,[CRAIE.blanc,J,CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,J]);
    const part=rep?entreE(T,tD2,tD2+.8):0, arr=rep?entreE(T,tUn2,tUn2+.6):0;
    const L=costumeE(c,40,YY,SS,6,1,{zb:i=>i===5&&rep&&T>=tD2?0:(rep?1:zoom(T,tQ6+i*.08,.4)),lb:i=>i===5&&rep&&T>=tMoins2&&T<tD2?.8:0,zu:()=>rep&&T>=tUn2+.6?1:0,lu:()=>rep&&T>=tUn2?.8:0});
    if(rep&&T>=tD2&&part<1) barreDixE(c,L.xb[5]+douxE(part)*400,YY-douxE(part)*120,SS,1,.8);
    if(rep&&T>=tUn2&&arr<1){ const p=sautE([470,140],[L.xu[0],YY],arr,100); cubeUniteE(c,p[0],p[1],SS,1,.8); }
    if(rep){ const F=[[['6','×','10','=','60'],[t6r,tF2,tD1,t60,t60],[CRAIE.blanc,J,CRAIE.blanc,CRAIE.blanc,J]],
                      [['60','−','10','=','50'],[tMoins2,tMoins2,tD2,t50,t50],[J,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,J]],
                      [['50','+','1','=','51'],[tPlus2,tPlus2,tUn2,t51,t51],[J,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]]];
      F.forEach(([tk,ts,cols],k)=>{ if(T<ts[0]) return; const y=545+k*75; bandeauE(c,245,y,470,70,k?1:entreE(T,ts[0]-.2,ts[0]+.1)); formE(c,T,245,y,tk,ts,52,cols); }); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tLis) ecrire(c,'1. je lis tout le défi',80,220,60*zoom(T,tLis,.4),CRAIE.blanc,'left');
      if(T>=tChaque) ecrire(c,'2. une astuce à chaque étape',80,380,60*zoom(T,tChaque,.4),CRAIE.blanc,'left');
      if(T>=tVerifie) ecrire(c,'3. je vérifie',80,540,60*zoom(T,tVerifie,.4),CRAIE.jaune,'left');
      tab.maj(); return; }
    if(T>=q2){ q2Dessin(c,T); tab.maj(); return; }
    if(T>=q1){ q1Dessin(c,T); tab.maj(); return; }
    if(T>=rs) resultat(c,T);
    else if(T>=a1) astuces(c,T);
    else stand(c,T);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('100 − 45 = ?',[tQ100,tQMoins1,tQ45,tQ45,tQ45])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['65',tqa('A'),tqa('soixante-cinq')],['55',tqa('B'),tqa('cinquante-cinq')],['145',tqa('C'),tqa('quarante-cinq',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('45 → 50 : 5',[t45r,t50a,t50a,t5,t5]),phraseE('50 → 100 : 50',[t50b,t100,t100,t50c,t50c]),phraseE('5 + 50 = 55',[t5b,tPlus1,t50d,t55,t55])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('6 × 10 − 9 = ?',[tQ6,tQF,tQ10,tQMoins2,tQ9,tQ9,tQ9])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['52',tqb('A'),tqb('cinquante-deux')],['49',tqb('B'),tqb('quarante-neuf')],['51',tqb('C'),tqb('un')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('6 × 10 = 60',[t6r,tF2,tD1,t60,t60]),phraseE('60 − 10 = 50',[tMoins2,tMoins2,tD2,t50,t50]),phraseE('50 + 1 = 51',[tPlus2,tPlus2,tUn2,t51,t51])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-astuce1')-.3,'40 + 29<br>= 40 + 30 − 1');
  return { clips,FIN,titre:"Le tir à l'arc",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,a1,a2,rs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t99b&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
