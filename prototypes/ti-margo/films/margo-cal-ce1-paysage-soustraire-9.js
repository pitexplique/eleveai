/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 14 : « Les salades du jardinier » (micro ce1_calcul_soustraire_9), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-soustraire-9-paysage.json.
   43 salades, un lapin en mange 9 : − 9 = − 10 + 1 ; 43 − 10 = 33, 33 + 1 = 34 ; pourquoi + 1 : la barre de dix = 9 + 1, le cube en trop revient.
   Questions : 61 − 9 → B (52) ; 85 − 9, que fais-je ? → C (− 10, puis + 1). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['soustraire-9']=function(outils){
  const DUR={'00-accroche':9.81,'01-astuce':7.73,'02-calcul':5.935,'03-pourquoi':9.895,'04-question':12.745,'04b-reponse':7.58,
    '05-question':16.695,'05b-reponse':8.28,'06-appris':5.03,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-astuce':1,'02-calcul':1,'03-pourquoi':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,as,ca,pq,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLe=m0('Le'), tJardinier=m0('jardinier'), t43=m0('quarante-trois'), tLapin=m0('lapin'), tNeuf0=m0('neuf'), tCombien0=m0('Combien');
  const ma=(w,n=1)=>mot('01-astuce',w,n), tNeufA=ma('neuf'), tDixA=ma('dix'), tUnA=ma('un');
  const mc=(w,n=1)=>mot('02-calcul',w,n), t43c=mc('Quarante-trois'), tMoinsC=mc('moins'), tDixC=mc('dix'), t33=mc('trente-trois'), tPlusC=mc('Plus'), tUnC=mc('un'), t34=mc('trente-quatre');
  const mp=(w,n=1)=>mot('03-pourquoi',w,n), tPlusP=mp('plus'), tDixP=mp('dix'), tUnP2=mp('un',2), tRends=mp('rends'), t43p=mp('Quarante-trois'), tMoinsP=mp('moins'), tNeufP=mp('neuf'), t34p=mp('trente-quatre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ61=mq1('Soixante'), tQMoins1=mq1('moins'), tQNeuf1=mq1('neuf');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), t61r=mr1('Soixante'), tMoins1=mr1('moins'), tDix1=mr1('dix'), t51=mr1('cinquante'), tPlus1=mr1('Plus'), tUn1=mr1('un',3), t52=mr1('cinquante-deux');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ85=mq2('quatre-vingt-cinq'), tQMoins2=mq2('moins'), tQNeuf2=mq2('neuf'), tQue=mq2('que'), tFais=mq2('fais-je');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), t85r=mr2('Quatre-vingt-cinq'), tMoins2=mr2('moins'), tDix2=mr2('dix'), t75=mr2('soixante-quinze'), tPlus2=mr2('Plus'), tUn2=mr2('un'), t76=mr2('soixante-seize');
  const mA=(w,n=1)=>mot('06-appris',w,n), tNeufAp=mA('neuf'), tJeAp=mA('je'), tDixAp=mA('dix'), tRendsAp=mA('rends'), tUnAp=mA('un');
  const finTitre=tLe-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*1.14), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const der=k===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(der?CRAIE.ok:CRAIE.blanc)); }); }

  /* ---- le potager : 43 salades en rangs de dix ; le lapin en mange 9 (les dernières) ---- */
  const SAL=k=>[240+(k%10)*84,282+Math.floor(k/10)*96];
  function potager(c,T){
    c.fillStyle='#8a5a2b'; c.fillRect(0,230,1056,490);
    for(let r=0;r<5;r++){ c.fillStyle='#6b4423'; c.fillRect(190,SAL(r*10)[1]-6,850,26); }
    const mange=k=>k>=34?tNeuf0+(k-34)*.16:1e9;
    let lx=null, ly=null;
    for(let k=0;k<43;k++){ if(T<t43-.4+k*.025) continue; const [x,y]=SAL(k), tm=mange(k);
      const z=T<tm?zoom(T,t43-.4+k*.025,.4):1-entreE(T,tm,tm+.3); if(z>0) saladeE(c,x,y,39,z);
      if(T>=tm-.2&&T<tm+.3){ lx=x+50; ly=y; } }
    if(T>=tLapin){ let x=1110-douxE(entreE(T,tLapin,tNeuf0))*120, y=480; if(T>=tNeuf0){ x=lx??SAL(42)[0]+50; y=ly??SAL(42)[1]; if(T>=tNeuf0+9*.16){ x=SAL(42)[0]+75; y=SAL(42)[1]; } }
      copainE(c,'lapin',x,y+18,.9); }
    enfantE(c,100,705,1.6,{k:2,T});
    c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(100,705-1.6*218,79,20,0,0,7); c.fill(); c.beginPath(); c.ellipse(100,705-1.6*226,44,28,0,Math.PI,0); c.fill();
    if(T>=t43) rondNombreE(c,'43',100,120,52,{z:zoom(T,t43,.5)});
    if(T>=tNeuf0) rondNombreE(c,'9',SAL(38)[0]+20,150,48,{z:zoom(T,tNeuf0,.5),coul:CRAIE.faux});
    if(T>=tCombien0) ecrire(c,'?',600,130,130*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
  }

  /* ---- l'astuce et le calcul : 43 = 4 barres et 3 cubes ; − 10 : une barre s'en va ; + 1 : un cube revient ---- */
  function calcul(c,T){
    const enCalc=T>=ca, part=enCalc?entreE(T,tDixC,tDixC+.8):0, arr=enCalc?entreE(T,tUnC,tUnC+.6):0;
    const L=costumeE(c,200,665,42,4,4,{zb:i=>i===3&&enCalc&&T>=tDixC?0:1,lb:i=>i===3&&enCalc&&T>=tMoinsC&&T<tDixC?.8:0,
      zu:i=>i<3?1:(enCalc&&T>=tUnC+.6?1:0),lu:i=>i===3&&enCalc&&T>=tUnC&&T<t34+.6?.8:0,ligne:4});
    if(enCalc&&T>=tDixC&&part<1) barreDixE(c,L.xb[3]+douxE(part)*700,665-douxE(part)*150,42,1,.8);
    if(enCalc&&T>=tUnC&&arr<1){ const p=sautE([1000,330],[L.xu[3],665],arr,120); cubeUniteE(c,p[0],p[1],42,1,.8); }
    if(!enCalc){
      if(T>=tNeufA) ecrire(c,'− 9',290,120,110*zoom(T,tNeufA,.4),CRAIE.faux);
      if(T>=tDixA) ecrire(c,'= − 10',590,120,110*zoom(T,tDixA,.4),CRAIE.faux);
      if(T>=tUnA) ecrire(c,'+ 1',870,120,110*zoom(T,tUnA,.4),CRAIE.ok);
    } else {
      formE(c,T,528,80,['43','−','10','=','33'],[t43c,tMoinsC,tDixC,t33,t33],88,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tPlusC) formE(c,T,528,190,['33','+','1','=','34'],[tPlusC,tPlusC,tUnC,t34,t34],88,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
    }
  }

  /* ---- pourquoi + 1 : la barre de dix (9 + 1), le cube en trop revient avec les 33 ---- */
  function pourquoi(c,T){
    const S=46, XB=200, YB=660;
    barreDixE(c,XB,YB,S,1,T>=tDixP&&T<tUnP2?.7:0);
    if(T>=tDixP) ecrire(c,'10',XB-90,YB-5*S,90*zoom(T,tDixP,.4),CRAIE.faux);
    /* le 10e carré : en trop */
    const saute=entreE(T,tRends,tRends+.8);
    if(T>=tUnP2){ c.fillStyle=`rgba(255,212,59,${saute>0?.2:.55})`; c.fillRect(XB-S*.6,YB-10*S-6,S*1.2,S+6);
      if(saute<=0) ecrire(c,'1 de trop',XB+230,YB-9.5*S,72*zoom(T,tUnP2,.4),CRAIE.jaune); }
    if(T>=tNeufP) ecrire(c,'9',XB-90,YB-4.5*S+180,90*zoom(T,tNeufP,.4),CRAIE.blanc);
    /* les 33 qui restent, à droite ; le cube rendu les rejoint : 34 */
    const L=costumeE(c,470,YB,42,3,4,{zu:i=>i<3?1:(T>=tRends+.8?1:0),lu:i=>i===3&&T>=tRends?.8:0,ligne:4});
    if(T>=tRends&&saute<1){ const p=sautE([XB,YB-9*S],[L.xu[3],YB],saute,160); cubeUniteE(c,p[0],p[1],42,1,.8); }
    if(T>=tPlusP&&T<t43p) ecrire(c,'+ 1 ?',640,110,100*zoom(T,tPlusP,.4),CRAIE.ok);
    if(T>=t43p){ bandeauE(c,640,110,640,120,entreE(T,t43p-.2,t43p+.1)); formE(c,T,640,110,['43','−','9','=','34'],[t43p,tMoinsP,tNeufP,t34p,t34p],96,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  /* ---- les questions : le nombre en barres et cubes à gauche ; la réponse : une barre s'en va, un cube revient ---- */
  function qMoins(c,T,{b,u,rep,t0,titre,tD,tU,f1,f2}){
    const S=32, Y=505;
    if(!rep) ecrire(c,titre,240,70,70*zoom(T,t0,.4),CRAIE.blanc);
    const part=rep?entreE(T,tD,tD+.8):0, arr=rep?entreE(T,tU,tU+.6):0;
    const L=costumeE(c,15,Y,S,b,u+1,{zb:i=>i===b-1&&rep&&T>=tD?0:(rep?1:zoom(T,t0+i*.08,.4)),lb:i=>i===b-1&&rep&&T<tD?.8:0,
      zu:i=>i<u?(rep?1:zoom(T,t0+.4+i*.06,.4)):(rep&&T>=tU+.6?1:0),lu:i=>i===u&&rep&&T>=tU?.8:0,ligne:2});
    if(rep&&T>=tD&&part<1) barreDixE(c,L.xb[b-1]+douxE(part)*450,Y-douxE(part)*120,S,1,.8);
    if(rep&&T>=tU&&arr<1){ const p=sautE([470,140],[L.xu[u],Y-Math.floor(u/2)*S*1.25],arr,100); cubeUniteE(c,p[0],p[1],S,1,.8); }
    if(rep){ bandeauE(c,245,590,470,84,entreE(T,f1[1][0]-.2,f1[1][0]+.1)); formE(c,T,245,590,f1[0],f1[1],56,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.jaune]);
      if(T>=f2[1][0]){ bandeauE(c,245,680,470,84,1); formE(c,T,245,680,f2[0],f2[1],56,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tNeufAp) ecrire(c,'− 9',290,200,120*zoom(T,tNeufAp,.4),CRAIE.faux);
      if(T>=tDixAp) ecrire(c,'= − 10',590,200,120*zoom(T,tDixAp,.4),CRAIE.faux);
      if(T>=tUnAp) ecrire(c,'+ 1',870,200,120*zoom(T,tUnAp,.4),CRAIE.ok);
      if(T>=tJeAp) ecrire(c,'1. je retire dix',230,410,84*zoom(T,tJeAp,.4),CRAIE.blanc,'left');
      if(T>=tRendsAp) ecrire(c,'2. je rends un',230,550,84*zoom(T,tRendsAp,.4),CRAIE.blanc,'left');
      tab.maj(); return; }
    if(T>=q2){ qMoins(c,T,{b:8,u:5,rep:T>=r2,t0:tQ85,titre:'85 − 9 = ?',tD:tDix2,tU:tUn2,
      f1:[['85','−','10','=','75'],[t85r,tMoins2,tDix2,t75,t75]],f2:[['75','+','1','=','76'],[tPlus2,tPlus2,tUn2,t76,t76]]}); tab.maj(); return; }
    if(T>=q1){ qMoins(c,T,{b:6,u:1,rep:T>=r1,t0:tQ61,titre:'61 − 9 = ?',tD:tDix1,tU:tUn1,
      f1:[['61','−','10','=','51'],[t61r,tMoins1,tDix1,t51,t51]],f2:[['51','+','1','=','52'],[tPlus1,tPlus1,tUn1,t52,t52]]}); tab.maj(); return; }
    if(T>=pq) pourquoi(c,T);
    else if(T>=as) calcul(c,T);
    else potager(c,T);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('61 − 9 = ?',[tQ61,tQMoins1,tQNeuf1,tQNeuf1,tQNeuf1])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['50',tqa('A'),tqa('cinquante')],['52',tqa('B'),tqa('cinquante-deux')],['51',tqa('C'),tqa('un',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('61 − 10 = 51',[t61r,tMoins1,tDix1,t51,t51]),phraseE('51 + 1 = 52',[tPlus1,tPlus1,tUn1,t52,t52])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('85 − 9 : que fais-je ?',[tQ85,tQMoins2,tQNeuf2,tQNeuf2,tQue,tFais,tFais])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['− 10, puis − 1',tqb('A'),tqb('un')],['+ 10, puis − 1',tqb('B'),tqb('un',2)],['− 10, puis + 1',tqb('C'),tqb('un',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('85 − 10 = 75',[t85r,tMoins2,tDix2,t75,t75]),phraseE('75 + 1 = 76',[tPlus2,tPlus2,tUn2,t76,t76])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-astuce')-.3,'− 9<br>= − 10 + 1');
  return { clips,FIN,titre:'Les salades du jardinier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,as,ca,pq,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t34p&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
