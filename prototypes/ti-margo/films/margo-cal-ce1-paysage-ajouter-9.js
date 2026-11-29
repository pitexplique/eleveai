/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 13 : « Les visiteurs du musée » (micro ce1_calcul_ajouter_9_19_29_39), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-ajouter-9-paysage.json.
   46 visiteurs, un groupe de 19 arrive : + 19 = + 20 − 1 ; 46 + 20 = 66, 66 − 1 = 65 (barres de dix et cubes). Même astuce pour + 9 et + 29.
   Questions : 53 + 29 → C (82) ; 34 + 19, que fais-je ? → A (+ 20, puis − 1). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['ajouter-9']=function(outils){
  const DUR={'00-accroche':12.315,'01-astuce':7.6,'02-calcul':8.765,'03-autres':7.85,'04-question':13.755,'04b-reponse':8.345,
    '05-question':16.73,'05b-reponse':7.455,'06-appris':6.995,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-astuce':1,'02-calcul':1,'03-autres':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,as,ca,au,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tGuide=m0('guide'), t46=m0('Quarante-six'), tGroupe=m0('groupe'), t19=m0('dix-neuf'), tCombien0=m0('Combien');
  const ma=(w,n=1)=>mot('01-astuce',w,n), t19a=ma('dix-neuf'), tVingtA=ma('vingt'), tUnA=ma('un');
  const mc=(w,n=1)=>mot('02-calcul',w,n), t46c=mc('Quarante-six'), tPlusC=mc('plus'), tVingtC=mc('vingt'), t66=mc('soixante-six'), tMoinsC=mc('Moins'), tUnC=mc('un'), t65=mc('soixante-cinq'), t65b=mc('soixante-cinq',2);
  const mu=(w,n=1)=>mot('03-autres',w,n), tNeufU=mu('neuf'), tDixU=mu('dix'), tUnU=mu('un'), t29U=mu('vingt-neuf'), tTrenteU=mu('trente'), tUnU2=mu('un',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ53=mq1('Cinquante-trois'), tQPlus1=mq1('plus'), tQ29=mq1('vingt-neuf');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), t53r=mr1('Cinquante-trois'), tPlus1=mr1('plus'), t30=mr1('trente'), t83=mr1('quatre-vingt-trois'), tMoins1=mr1('moins'), tUn1=mr1('un'), t82=mr1('quatre-vingt-deux');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ34=mq2('trente-quatre'), tQPlus2=mq2('plus'), tQ19=mq2('dix-neuf'), tQue=mq2('que'), tFais=mq2('fais-je');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), t34r=mr2('Trente-quatre'), tPlus2=mr2('plus'), tVingt2=mr2('vingt'), t54=mr2('cinquante-quatre'), tMoins2=mr2('Moins'), tUn2=mr2('un'), t53=mr2('cinquante-trois');
  const mA=(w,n=1)=>mot('06-appris',w,n), tNeufAp=mA('neuf'), t19Ap=mA('dix-neuf'), t29Ap=mA('vingt-neuf'), tRond=mA('rond'), tUnAp=mA('un');
  const finTitre=tAu-.08;

  /* formuleE un peu plus aérée */
  function formE(c,T,x0,y,toks,ts,taille=90,cols=null){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*1.14), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const der=k===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  /* le squelette de dinosaure du musée : (x, yBas) = le milieu du socle ; s = l'échelle */
  function dinoE(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-230,-26,460,26,8); c.fill();
    c.strokeStyle='#f1f3f5'; c.lineCap='round'; c.lineJoin='round';
    c.lineWidth=14; c.beginPath(); c.moveTo(-260,-150); c.quadraticCurveTo(-150,-230,-20,-240); c.quadraticCurveTo(120,-250,190,-330); c.stroke();
    c.lineWidth=8; for(let k=0;k<7;k++){ const u=k/6, px=-150+u*220, py=-228-u*14; c.beginPath(); c.moveTo(px,py); c.quadraticCurveTo(px+14,py+60,px+4,py+95-Math.abs(u-.5)*40); c.stroke(); }
    c.lineWidth=12; for(const [hx,hy,fx] of [[-120,-215,-140],[60,-245,80]]){ c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+20,hy+100); c.lineTo(fx,-28); c.stroke(); }
    c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(220,-345,50,30,-.35,0,7); c.fill();
    c.fillStyle='#343a40'; c.beginPath(); c.arc(232,-356,8,0,7); c.fill();
    c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(186,-330); c.lineTo(262,-352); c.stroke();
    c.restore(); }
  /* le compteur de la guide : un petit écran vert */
  function compteurE(c,x,y,txt,z=1){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-120,-72,240,144,22); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.stroke();
    c.fillStyle='#0b3d0b'; c.beginPath(); c.roundRect(-98,-52,196,104,12); c.fill(); ecrire(c,txt,0,5,90,'#8ce99a'); c.restore(); }

  /* la grande scène du musée */
  function musee(c,T){
    c.fillStyle='#adb5bd'; c.fillRect(0,640,1056,80); c.strokeStyle='#868e96'; c.lineWidth=3; for(let x=0;x<1056;x+=110){ c.beginPath(); c.moveTo(x,640); c.lineTo(x-30,720); c.stroke(); }
    dinoE(c,520,640,1.25);
    if(T>=tGuide-.3) dameE(c,130,660,1.55,{tend:T>=t46?1:0,T});
    if(T>=t46) compteurE(c,150,120,'46',zoom(T,t46,.4));
    if(T>=tGroupe){ const u=douxE(entreE(T,tGroupe,tGroupe+1.4));
      for(let k=0;k<5;k++) enfantE(c,770+k*62+(1-u)*400,670,.95,{k:k+1,T}); }
    if(T>=t19) rondNombreE(c,'19',968,150,58,{z:zoom(T,t19,.5),coul:CRAIE.ok});
    if(T>=tCombien0) ecrire(c,'?',660,110,130*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
  }

  /* l'astuce et le calcul : 46 en 4 barres et 6 cubes ; + 20 : deux barres arrivent ; − 1 : un cube s'en va */
  function calcul(c,T){
    const enCalc=T>=ca, arr=enCalc?entreE(T,tVingtC,tVingtC+.6):0, part=enCalc?entreE(T,tUnC,tUnC+.7):0;
    const L=costumeE(c,150,665,40,6,6,{zb:i=>i<4?1:(enCalc&&T>=tVingtC+.6?1:0),lb:i=>i>=4&&enCalc&&T>=tVingtC&&T<tMoinsC?.8:0,
      zu:i=>i===5&&enCalc&&T>=tUnC?0:1,lu:i=>(i===5&&enCalc&&T>=tMoinsC&&T<tUnC?.8:0)||(T>=t65b?.5:0),ligne:6});
    if(enCalc&&T>=tVingtC&&arr<1) for(const i of [4,5]) barreDixE(c,L.xb[i]+(1-douxE(arr))*(700+(i-4)*120),665,40,1,.8);
    if(enCalc&&T>=tUnC&&part<1){ const p=sautE([L.xu[5],665],[1000,330],part,-120); cubeUniteE(c,p[0],p[1],40,1-part); }
    if(!enCalc){
      if(T>=t19a) ecrire(c,'+ 19',220,120,100*zoom(T,t19a,.4),CRAIE.jaune);
      if(T>=tVingtA) ecrire(c,'= + 20',540,120,100*zoom(T,tVingtA,.4),CRAIE.ok);
      if(T>=tUnA) ecrire(c,'− 1',850,120,100*zoom(T,tUnA,.4),CRAIE.faux);
    } else {
      formE(c,T,528,80,['46','+','20','=','66'],[t46c,tPlusC,tVingtC,t66,t66],88,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tMoinsC) formE(c,T,528,190,['66','−','1','=','65'],[tMoinsC,tMoinsC,tUnC,t65,t65],88,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
    }
  }

  /* deux petites ardoises : « + 9 = + 10 − 1 », « + 29 = + 30 − 1 » */
  function ardoiseE(c,x,y,w,h){ c.fillStyle='#2b4a38'; c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,20); c.fill(); c.stroke(); }
  function autres(c,T){
    for(const [y,parts] of [[220,[['+ 9',tNeufU,CRAIE.jaune],['= + 10',tDixU,CRAIE.ok],['− 1',tUnU,CRAIE.faux]]],
                             [500,[['+ 29',t29U,CRAIE.jaune],['= + 30',tTrenteU,CRAIE.ok],['− 1',tUnU2,CRAIE.faux]]]]){
      if(T<parts[0][1]-.4) continue; ardoiseE(c,528,y,940,200);
      parts.forEach(([s,t,coul],k)=>{ if(T>=t) ecrire(c,s,[200,520,850][k],y+4,100*zoom(T,t,.4),coul); }); }
  }

  /* les questions : le nombre en barres et cubes à gauche, « + 29 » à côté ; la réponse : des barres arrivent, un cube s'en va */
  function qBarres(c,T,{b,u,plus,rep,t0,tP,titre,ajout,tD,tU,f1,f2}){
    const S=32, Y=505;
    if(!rep) ecrire(c,titre,240,70,70*zoom(T,t0,.4),CRAIE.blanc);
    const arr=rep?entreE(T,tD,tD+.6):0, part=rep?entreE(T,tU,tU+.7):0;
    const L=costumeE(c,15,Y,S,b+ajout,u,{zb:i=>i<b?(rep?1:zoom(T,t0+i*.08,.4)):(rep&&T>=tD+.6?1:0),zu:i=>i===u-1&&rep&&T>=tU?0:(rep?1:zoom(T,t0+.3+i*.06,.4)),ligne:2,
      lb:i=>i>=b&&rep&&T<f2[1][0]?.8:0});
    if(rep&&T>=tD&&arr<1) for(let i=b;i<b+ajout;i++) barreDixE(c,L.xb[i]+(1-douxE(arr))*(500+(i-b)*90),Y,S,1,.8);
    if(rep&&part>0&&part<1){ const p=sautE([L.xu[u-1],Y],[470,140],part,-100); cubeUniteE(c,p[0],p[1],S,1-part); }
    if(!rep&&T>=tP) ecrire(c,plus,395,300,72*zoom(T,tP,.4),CRAIE.jaune);
    if(rep){ bandeauE(c,245,590,470,84,entreE(T,f1[1][0]-.2,f1[1][0]+.1)); formE(c,T,245,590,f1[0],f1[1],56,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=f2[1][0]){ bandeauE(c,245,680,470,84,1); formE(c,T,245,680,f2[0],f2[1],56,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      [['+ 9',tNeufAp,'+ 10'],['+ 19',t19Ap,'+ 20'],['+ 29',t29Ap,'+ 30']].forEach(([a,t,b],k)=>{ const y=230+k*170;
        if(T>=t) ecrire(c,a,250,y,110*zoom(T,t,.4),CRAIE.jaune);
        if(T>=tRond) ecrire(c,'= '+b,560,y,110*zoom(T,tRond,.4),CRAIE.ok);
        if(T>=tUnAp) ecrire(c,'− 1',850,y,110*zoom(T,tUnAp,.4),CRAIE.faux); });
      tab.maj(); return; }
    if(T>=q2){ qBarres(c,T,{b:3,u:4,plus:'+ 19',rep:T>=r2,t0:tQ34,tP:tQ19,titre:'34 + 19',ajout:2,tD:tVingt2,tU:tUn2,
      f1:[['34','+','20','=','54'],[t34r,tPlus2,tVingt2,t54,t54]],f2:[['54','−','1','=','53'],[tMoins2,tMoins2,tUn2,t53,t53]]}); tab.maj(); return; }
    if(T>=q1){ qBarres(c,T,{b:5,u:3,plus:'+ 29',rep:T>=r1,t0:tQ53,tP:tQ29,titre:'53 + 29 = ?',ajout:3,tD:t30,tU:tUn1,
      f1:[['53','+','30','=','83'],[t53r,tPlus1,t30,t83,t83]],f2:[['83','−','1','=','82'],[tMoins1,tMoins1,tUn1,t82,t82]]}); tab.maj(); return; }
    if(T>=au) autres(c,T);
    else if(T>=as) calcul(c,T);
    else musee(c,T);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('53 + 29 = ?',[tQ53,tQPlus1,tQ29,tQ29,tQ29])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['83',tqa('A'),tqa('quatre-vingt-trois')],['84',tqa('B'),tqa('quatre-vingt-quatre')],['82',tqa('C'),tqa('quatre-vingt-deux')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('53 + 30 = 83',[t53r,tPlus1,t30,t83,t83]),phraseE('83 − 1 = 82',[tMoins1,tMoins1,tUn1,t82,t82])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('34 + 19 :',[tQ34,tQPlus2,tQ19,tQ19]),phraseE('que fais-je ?',[tQue,tFais,tFais])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['+ 20, puis − 1',tqb('A'),tqb('un')],['+ 20, puis + 1',tqb('B'),tqb('un',2)],['+ 10, puis − 9',tqb('C'),tqb('neuf')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('34 + 20 = 54',[t34r,tPlus2,tVingt2,t54,t54]),phraseE('54 − 1 = 53',[tMoins2,tMoins2,tUn2,t53,t53])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-astuce')-.3,'+ 19<br>= + 20 − 1');
  return { clips,FIN,titre:'Les visiteurs du musée',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,as,ca,au,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t65b&&T<au)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
