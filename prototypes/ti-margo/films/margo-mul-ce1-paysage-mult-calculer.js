/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 08 : « Les fourmis » (micro ce1_multiplication_calculer), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-mult-calculer-paysage.json.
   Avec l'entomologiste (sa loupe), 3 grosses fourmis de 6 pattes : 3 × 6 ; « la table de 6 ? » barrée doucement ;
   deux chemins : 6 × 3 ou 6 + 6 + 6 ; 6, 12, 18 : 3 × 6 = 18.
   Questions : 4 × 5 → B (20, 4 feuilles de 5 coccinelles) ; 3 × 9 → C (27, 3 feuilles de 9 coccinelles). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleM08p(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Une grosse fourmi de profil, ses 6 pattes bien séparées (3 de chaque côté du thorax) : (x, y) = le centre ; s = l'échelle */
function fourmiE08(c,x,y,s,{z=1,lueur=0,luPattes=0,T=0,k=0}={}){ if(z<=0) return; const q=s*Math.min(1.12,z);
  c.save(); c.translate(x,y); c.scale(q,q);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,0,140,90,0,0,7); c.fill(); }
  const P=[[-22,-40,-30],[0,-44,0],[22,-40,30]], bouge=Math.sin(T*6+k)*4;
  c.lineCap='round'; c.lineJoin='round';
  for(const [hx,,ex] of P) for(const d of [-1,1]){ c.strokeStyle=luPattes>0?'#f08c00':'#3b2314'; c.lineWidth=luPattes>0?9:7;
    c.beginPath(); c.moveTo(hx*.5,0); c.lineTo(hx+ex*.5,d*34); c.lineTo(hx+ex+d*bouge*.3,d*62); c.stroke(); }
  c.fillStyle='#5c2e12'; c.strokeStyle='#2b1408'; c.lineWidth=4;
  c.beginPath(); c.ellipse(-78,0,46,34,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,34,22,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(62,-6,28,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(74,-14,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(77,-14,4,0,7); c.fill();
  c.strokeStyle='#3b2314'; c.lineWidth=5; c.beginPath(); c.moveTo(70,-30); c.quadraticCurveTo(90,-70,112,-62); c.moveTo(60,-32); c.quadraticCurveTo(70,-78,92,-80); c.stroke();
  c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-88,-12,16,9,-.4,0,7); c.fill();
  c.lineCap='butt'; c.lineJoin='miter'; c.restore(); }
/* Une coccinelle vue de dessus : (x, y) ; r */
function coccinelleE08(c,x,y,r,{z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  c.fillStyle='#212529'; c.beginPath(); c.arc(x+r*.95,y,r*.45,0,7); c.fill();
  c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x+r,y); c.lineTo(x-r,y); c.stroke();
  c.fillStyle='#212529'; for(const [u,v] of [[.3,-.5],[-.35,-.45],[.3,.5],[-.35,.45]]){ c.beginPath(); c.arc(x+u*r,y+v*r,r*.18,0,7); c.fill(); } }
/* Une feuille allongée (support d'une rangée) : (x0, y) = le bout gauche ; L la longueur */
function feuilleE08(c,x0,y,L,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(x0+L/2,y,L/2+22,46,0,0,7); c.fill(); }
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0+L/2,y-58,x0+L,y); c.quadraticCurveTo(x0+L/2,y+58,x0,y); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+L,y); c.stroke(); }

FILMS['mult-calculer']=function(outils){
  const DUR={'00-accroche':9.665,'01-table':5.36,'02-astuces':7.135,'03-resultat':5.89,'04-question':11.135,'04b-reponse':5.9,
    '05-question':11.915,'05b-reponse':7.145,'06-appris':8.525,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-table':1,'02-astuces':1.2,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tb,as,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAvec=m0('Avec'), tEnto=m0("l'entomologiste"), tTrois0=m0('trois'), tFourmi0=m0('fourmi'), tSix0=m0('six'), tPattes0=m0('pattes'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-table',w,n), tT1=m1('Trois'), tF1=m1('fois'), tS1=m1('six'), tLa=m1('la'), tTable=m1('table'), tDe1=m1('de'), tS1b=m1('six',2);
  const m2=(w,n=1)=>mot('02-astuces',w,n), tRet=m2('retourne'), tS2=m2('six'), tF2=m2('fois'), tT2=m2('trois'), tOu=m2('Ou'), tAj=m2("j'ajoute"),
    tA6=[m2('six',2),m2('plus'),m2('six',3),m2('plus',2),m2('six',4)];
  const m3=(w,n=1)=>mot('03-resultat',w,n), tN3=[m3('Six'),m3('douze'),m3('dix-huit')], tT3=m3('Trois'), tF3=m3('fois'), tS3=m3('six',2), t18=m3('dix-huit',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ1=mq1('Quatre'), tFQ1=mq1('fois'), tCQ1=mq1('cinq');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tN1=[mr1('Cinq'),mr1('dix'),mr1('quinze'),mr1('vingt')], t20=mr1('Vingt',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tTQ2=mq2('Trois'), tFQ2=mq2('fois'), tNQ2=mq2('neuf');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tN9a=mr2('Neuf'), tP9a=mr2('plus'), tN9b=mr2('neuf',2), t18r=mr2('dix-huit'), tP9b=mr2('Plus',2), tN9c=mr2('neuf',3), t27=mr2('vingt-sept');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAvec-.08;

  /* le jardin vu de près : herbe, une fourmilière (dôme de terre) ; l'entomologiste et sa loupe à gauche, 3 fourmis */
  const FX=[335,620,905], FY=450;
  function jardin(c){ c.fillStyle='#b2f2bb'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,300,1056,420);
    c.fillStyle='#a47148'; c.beginPath(); c.ellipse(950,300,140,70,0,Math.PI,0); c.fill(); c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(950,268,18,10,0,0,7); c.fill();
    c.strokeStyle='#51cf66'; c.lineWidth=4; for(let k=0;k<44;k++){ const x=(k*127)%1056, y=320+(k*67)%390; c.beginPath(); c.moveTo(x,y); c.lineTo(x-5,y-16); c.moveTo(x+6,y); c.lineTo(x+10,y-14); c.stroke(); } }
  function fourmis(c,T,{lu=()=>0,nb=()=>null}={}){
    for(let k=0;k<3;k++){ const t=tTrois0+k*.18; if(T<t) continue;
      const lp=(T>=tPattes0&&T<tCombien0+.6&&k===0)?1:0;
      fourmiE08(c,FX[k],FY,1.2,{z:T>=tFourmi0?1:zoom(T,t,.4),lueur:lu(k),luPattes:lp,T,k});
      const n=nb(k); if(n) rondNombreE(c,n[0],FX[k],FY+128,42,{z:n[1],coul:n[2]}); } }

  /* question 1 : 4 feuilles de 5 coccinelles ; question 2 : 3 feuilles de 9 coccinelles */
  function rangsCocci(c,T,nR,nC,y0,dy,pas,r,tApp,tLu,nums){
    for(let j=0;j<nR;j++){ const t=tApp+j*.14; if(T<t) continue; const y=y0+j*dy, L=nC*pas+30;
      feuilleE08(c,78,y,L,{lueur:tLu[j]!=null&&T>=tLu[j]?.7:0});
      for(let i=0;i<nC;i++) coccinelleE08(c,93+pas*(i+.5),y,r,{z:zoom(T,t+i*.03,.4)});
      if(nums&&nums[j]) rondNombreE(c,nums[j][0],38,y,32,{z:nums[j][1],coul:nums[j][2]}); } }

  function question1(c,T){ const rep=T>=r1;
    bandeauE(c,250,80,440,110,rep?1:entreE(T,tQ1-.2,tQ1+.1));
    formuleM08p(c,T,250,80,['4','×','5','=',rep&&T>=tN1[3]?'20':'?'],[tQ1,tFQ1,tCQ1,tCQ1+.3,rep&&T>=tN1[3]?tN1[3]:tCQ1+.3],88,
      [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,rep&&T>=tN1[3]?CRAIE.ok:CRAIE.jaune]);
    rangsCocci(c,T,4,5,240,122,74,30,tQ1,rep?tN1:[null,null,null,null],
      [0,1,2,3].map(j=>rep?(T>=tN1[j]?[['5','10','15','20'][j],zoom(T,tN1[j],.5),CRAIE.ok]:null):(T>=tCQ1?['5',zoom(T,tCQ1+j*.1,.5),CRAIE.jaune]:null))); }

  function question2(c,T){ const rep=T>=r2;
    bandeauE(c,250,80,440,110,rep?1:entreE(T,tTQ2-.2,tTQ2+.1));
    formuleM08p(c,T,250,80,['3','×','9','=',rep&&T>=t27?'27':'?'],[tTQ2,tFQ2,tNQ2,tNQ2+.3,rep&&T>=t27?t27:tNQ2+.3],88,
      [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,rep&&T>=t27?CRAIE.ok:CRAIE.jaune]);
    const lus=rep?[tN9a,tN9b,tN9c]:[null,null,null];
    rangsCocci(c,T,3,9,230,108,41,19,tTQ2,lus,[0,1,2].map(j=>(T>=(rep?lus[j]:tNQ2))?['9',zoom(T,rep?lus[j]:tNQ2+j*.1,.5),rep?CRAIE.ok:CRAIE.jaune]:null));
    if(rep){
      if(T>=tN9a){ bandeauE(c,240,560,430,90,entreE(T,tN9a-.2,tN9a+.1));
        formuleM08p(c,T,240,560,['9','+','9','=','18'],[tN9a,tP9a,tN9b,t18r,t18r],64,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tP9b){ bandeauE(c,240,660,430,90,entreE(T,tP9b-.2,tP9b+.1));
        formuleM08p(c,T,240,660,['18','+','9','=','27'],[tP9b,tP9b,tN9c,t27,t27],64,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } } }

  /* les deux chemins : « 6 × 3 » à gauche, « 6 + 6 + 6 » à droite */
  function astuces(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    bandeauE(c,528,90,420,110,1); formuleM08p(c,T,528,90,['3','×','6'],[as,as,as],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    const fl=(x0,y0,x1,y1,u)=>{ if(u<=0) return; const x=x0+(x1-x0)*u, y=y0+(y1-y0)*u; c.strokeStyle=CRAIE.jaune; c.lineWidth=10; c.lineCap='round';
      c.beginPath(); c.moveTo(x0,y0); c.lineTo(x,y); c.stroke(); const a=Math.atan2(y1-y0,x1-x0);
      if(u>=1){ c.beginPath(); c.moveTo(x,y); c.lineTo(x-30*Math.cos(a-.5),y-30*Math.sin(a-.5)); c.moveTo(x,y); c.lineTo(x-30*Math.cos(a+.5),y-30*Math.sin(a+.5)); c.stroke(); } c.lineCap='butt'; };
    fl(440,160,270,330,Math.min(1,Math.max(0,(T-tRet)/.6)));
    fl(616,160,786,330,Math.min(1,Math.max(0,(T-tAj)/.6)));
    if(T>=tS2){ bandeauE(c,250,420,400,140,entreE(T,tS2-.2,tS2+.1)); formuleM08p(c,T,250,420,['6','×','3'],[tS2,tF2,tT2],120,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      ecrire(c,'je retourne',250,560,66*zoom(T,tRet,.2),CRAIE.r0); }
    if(T>=tA6[0]){ bandeauE(c,790,420,500,140,entreE(T,tA6[0]-.2,tA6[0]+.1)); formuleM08p(c,T,790,420,['6','+','6','+','6'],tA6,104,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
    if(T>=tAj) ecrire(c,"j'ajoute",790,560,66*zoom(T,tAj,.3),CRAIE.r1); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[['1.','une table que je connais',mA("J'utilise"),mA('table')],['2.','ou je retourne le calcul',mA('Ou'),mA('retourne')],['3.',"ou j'ajoute le même nombre",mA('Ou',2),mA("j'ajoute")]];
      L.forEach(([n,s,t0,t1],k)=>{ const y=200+k*150; if(T<t0) return; ecrire(c,n,110,y,78*zoom(T,t0,.4),CRAIE.jaune); if(T>=t1){ c.font='800 70px "Segoe UI"'; const ta=Math.min(70,70*860/c.measureText(s).width); ecrire(c,s,160,y,ta*Math.min(1,zoom(T,t1,.15)),CRAIE.blanc,'left'); } });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=as&&T<rs){ astuces(c,T); tab.maj(); return; }

    jardin(c);
    if(T>=tEnto){ const z=zoom(T,tEnto,.4); if(z>0){ c.save(); c.globalAlpha=Math.min(1,z); dameE(c,110,670,.9,{robe:'#f8f9fa'}); loupeE(c,150,470,34); c.restore(); } }
    if(T<tb){ fourmis(c,T,{nb:k=>T>=tSix0?['6',zoom(T,tSix0+k*.12,.5),CRAIE.jaune]:null});
      if(T>=tTrois0){ bandeauE(c,420,90,420,110,entreE(T,tTrois0-.2,tTrois0+.1)); ecrire(c,'3 fourmis',420,90,74*zoom(T,tTrois0,.4),CRAIE.blanc); }
      if(T>=tSix0){ bandeauE(c,830,90,380,110,entreE(T,tSix0-.2,tSix0+.1)); ecrire(c,'6 pattes',830,90,74*zoom(T,tSix0,.4),CRAIE.jaune); }
      if(T>=tCombien0) ecrire(c,'?',620,205,120*zoom(T,tCombien0,.5),CRAIE.jaune);
    } else if(T<as){ /* 3 × 6 = ? ; « la table de 6 ? » barrée doucement */
      fourmis(c,T,{nb:()=>['6',1,CRAIE.jaune]});
      bandeauE(c,528,90,480,110,entreE(T,tT1-.2,tT1+.1));
      formuleM08p(c,T,528,90,['3','×','6','=','?'],[tT1,tF1,tS1,tS1+.3,tS1+.3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tLa){ const z=zoom(T,tLa,.4); bulleE(c,600,235,620,124,380,340,'',50,z);
        formuleM08p(c,T,600,237,['la','table','de','6','?'],[tLa,tTable,tDe1,tS1b,tS1b],66,['#343a40','#343a40','#343a40','#343a40','#343a40']);
        const u=Math.max(0,Math.min(1,(T-tS1b-.35)/.6)); if(u>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(360,280); c.lineTo(360+480*u,280-90*u); c.stroke(); c.lineCap='butt'; } }
    } else { /* 6, 12, 18 ; 3 × 6 = 18 */
      fourmis(c,T,{lu:k=>T>=tN3[k]&&T<t18+.8?.8:0,nb:k=>T>=tN3[k]?[['6','12','18'][k],zoom(T,tN3[k],.5),CRAIE.ok]:['6',1,CRAIE.jaune]});
      if(T>=tT3){ bandeauE(c,528,90,560,110,entreE(T,tT3-.2,tT3+.1));
        formuleM08p(c,T,528,90,['3','×','6','=','18'],[tT3,tF3,tS3,t18,t18],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('4 × 5 = ?',[tQ1,tFQ1,tCQ1,tCQ1,tCQ1])],pause:pause1,
      choix:[['9',tqa('A'),tqa('neuf')],['20',tqa('B'),tqa('vingt')],['15',tqa('C'),tqa('quinze')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('5, 10, 15, 20',tN1)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('3 × 9 = ?',[tTQ2,tFQ2,tNQ2,tNQ2,tNQ2])],pause:pause2,
      choix:[['12',tqb('A'),tqb('douze')],['39',tqb('B'),tqb('trente-neuf')],['27',tqb('C'),tqb('vingt-sept')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('9 + 9 + 9 = 27',[tN9a,tP9a,tN9b,tP9b,tN9c,t27,t27])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-resultat')-.4,'3 fourmis,<br>6 pattes :<br>3 × 6 ?');
  return { clips,FIN,titre:'Les fourmis',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tb,as,rs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<as) T>=tLa?g.reflechit():g.montre();
      else if(T<q1) (T>=t18&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
