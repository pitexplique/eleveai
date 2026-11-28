/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 06 : « La boîte de petits gâteaux » (micro cp_add_sous_ligne), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-egalite-trou-paysage.json.
   Ma boîte a 10 places, 6 petits gâteaux dedans : 6 + … = 10 ; le piège 16 ; je compte les places vides : 4.
   Questions : … + 3 = 8 (billes dans ma poche) → C (5) ; 9 − … = 7 (ballons emportés par le vent) → A (2). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['egalite-trou']=function(outils){
  const DUR={'00-accroche':9.765,'01-trou':6.705,'02-piege':6.17,'03-calcul':5.58,'04-question':16.68,'04b-reponse':6.695,
    '05-question':17.88,'05b-reponse':6.69,'06-appris':10.53,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-trou':1,'02-piege':1,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tr,pi,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa=m0('Ma'), tDix0=m0('dix'), tSix0=m0('six'), tCombien0=m0('Combien');
  const mt=(w,n=1)=>mot('01-trou',w,n), tSixT=mt('six'), tPlusT=mt('plus'), tQuoiT=mt('quoi'), tEgaleT=mt('égale'), tDixT=mt('dix'), tTrou=mt('trou');
  const mp=(w,n=1)=>mot('02-piege',w,n), tAttention=mp('Attention'), tSeize=mp('Seize'), tFaux=mp('faux');
  const mk=(w,n=1)=>mot('03-calcul',w,n), tVides=mk('vides'), tQuatreK=mk('quatre'), tSixK=mk('Six'), tPlusK=mk('plus'), tQuatreK2=mk('quatre',2), tEgaleK=mk('égale'), tDixK=mk('dix');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBilles=mq1('billes'), tPoche=mq1('poche'), tTroisQ=mq1('trois'), tMain=mq1('main'), tHuitQ=mq1('huit'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCinq1=mr1('Cinq'), tPlus1=mr1('plus'), tTrois1=mr1('trois'), tEgale1=mr1('égale'), tHuit1=mr1('huit'), tCinq1b=mr1('Cinq',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tNeufQ=mq2('Neuf'), tEmporte=mq2('emporte'), tSeptQ=mq2('sept'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tNeuf2=mr2('Neuf'), tMoins2=mr2('moins'), tDeux2=mr2('deux'), tEgale2=mr2('égale'), tSept2=mr2('sept'), tVent2=mr2('vent');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCherche=mA('cherche'), tAjouteA=mA("n'ajoute"), tVerifie=mA('vérifie');
  const finTitre=tMa-.08;

  /* une ligne de calcul avec une case à trou : items = [texte, instant, couleur] ou {trou:true, t, txt, tTxt} */
  function ligneTrou(c,T,x,y,taille,items){ const w=items.map(it=>it.trou?taille*1.25:(it[0].length>1?taille*(.42+.5*it[0].length):taille*.9));
    let x0=x-w.reduce((a,b)=>a+b,0)/2;
    items.forEach((it,k)=>{ const cx=x0+w[k]/2; x0+=w[k];
      if(it.trou){ if(T<it.t) return; trouCal(c,cx,y,w[k]*.92,taille*1.08,{T,txt:T>=it.tTxt?it.txt:'',z:zoom(T,it.t,.4),coul:CRAIE.ok,taille}); return; }
      if(T<it[1]) return; ecrire(c,it[0],cx,y,taille*zoom(T,it[1],.4),it[2]||CRAIE.blanc); }); }

  /* la boîte de 10 places (2 rangées de 5) : n petits gâteaux */
  const BS=128, BX0=528-BS*2.5, BY0=330;
  const PLACE=k=>[BX0+(k%5+.5)*BS,BY0+(Math.floor(k/5)+.5)*BS];
  function boite(c,T,n,{z=1,lueVides=0}={}){
    c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=6; c.beginPath(); c.roundRect(BX0-22,BY0-22,BS*5+44,BS*2+44,22); c.fill(); c.stroke();
    for(let k=0;k<10;k++){ const [x,y]=PLACE(k); c.fillStyle=k>=n&&lueVides>0?`rgba(255,212,59,${.25+.35*lueVides})`:'#8a5a2b';
      c.beginPath(); c.roundRect(x-BS*.44,y-BS*.44,BS*.88,BS*.88,16); c.fill(); }
    for(let k=0;k<n;k++){ const [x,y]=PLACE(k); biscuitE(c,x,y,BS*.36,{z:typeof z==='function'?z(k):z}); } }
  function cuisine(c){ c.fillStyle='#2b3a55'; c.fillRect(0,0,1056,720);
    c.strokeStyle='rgba(255,255,255,.08)'; c.lineWidth=3; c.beginPath(); for(let x=0;x<=1056;x+=88){ c.moveTo(x,0); c.lineTo(x,600); } for(let y=0;y<=600;y+=88){ c.moveTo(0,y); c.lineTo(1056,y); } c.stroke();
    c.fillStyle='#8a5a2b'; c.fillRect(0,600,1056,120); c.fillStyle='#a0522d'; c.fillRect(0,600,1056,16); }

  /* question 1 : la poche fermée, 3 billes dans ma main */
  function poche(c,x,y,ouvre){ const w=270, h=310;
    c.fillStyle='#1c5fa8'; c.strokeStyle='#0b3d6b'; c.lineWidth=6; c.beginPath();
    c.moveTo(x-w/2,y-h/2); c.lineTo(x+w/2,y-h/2); c.lineTo(x+w/2,y+h*.25); c.quadraticCurveTo(x,y+h*.62,x-w/2,y+h*.25); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#ffd43b'; c.setLineDash([12,10]); c.lineWidth=4; c.beginPath();
    c.moveTo(x-w/2+14,y-h/2+14); c.lineTo(x+w/2-14,y-h/2+14); c.lineTo(x+w/2-14,y+h*.2); c.quadraticCurveTo(x,y+h*.5,x-w/2+14,y+h*.2); c.closePath(); c.stroke(); c.setLineDash([]);
    /* le rabat : fermé, il couvre le haut ; ouvert, il se relève */
    c.save(); c.translate(x,y-h/2); c.scale(1,1-1.9*ouvre);
    c.fillStyle='#1971c2'; c.strokeStyle='#0b3d6b'; c.lineWidth=6; c.beginPath(); c.moveTo(-w/2-8,0); c.lineTo(w/2+8,0); c.lineTo(w/2+8,80); c.lineTo(0,130); c.lineTo(-w/2-8,80); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.arc(0,94,16,0,7); c.fill(); c.restore(); }
  function main(c,x,y){ c.save(); c.translate(x,y); c.scale(1.05,1.05); c.translate(-x,-y); c.fillStyle='#f3c79b'; c.strokeStyle='#a0663b'; c.lineWidth=5;
    [[-64,-20],[-30,-44],[6,-48],[40,-40]].forEach(([dx,dy],k)=>{ c.beginPath(); c.ellipse(x+dx,y+dy,18,38,-.15+k*.12,0,7); c.fill(); c.stroke(); });
    c.beginPath(); c.ellipse(x+82,y+10,18,40,1.1,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x,y+28,96,62,0,0,7); c.fill(); c.stroke(); c.restore(); }
  const COUL_B=['#4dabf7','#ff6b6b','#51cf66','#fcc419','#cc5de8','#ff922b','#20c997','#f783ac'];
  function billes(c,T){
    const PX=148, PY=420, MX=350, MY=545, ouvre=T>=r1?entreE(T,tC1,tCinq1):0;
    if(T>=tPoche) poche(c,PX,PY,ouvre);
    /* les 5 billes cachées, qui sortent de la poche */
    if(ouvre>0) [[-76,0],[0,-8],[76,0],[-38,-68],[38,-68]].forEach(([dx,dy],k)=>{ const u=entreE(T,tC1+.1+k*.12,tC1+.6+k*.12);
      if(u>0) billeE(c,PX+dx,PY-150+dy-110*douxE(u),36,COUL_B[k]); if(u>=1&&T>=tCinq1b&&T<tCinq1b+1.6){ lueurCP(c,PX+dx,PY-260+dy,46,.6); billeE(c,PX+dx,PY-260+dy,36,COUL_B[k]); } });
    if(T>=tPoche&&T<r1) ecrire(c,'?',PX,PY+30,140*zoom(T,tPoche,.5),CRAIE.jaune);
    if(T>=tTroisQ-.3){ main(c,MX,MY); [[-52,12],[0,0],[52,12]].forEach(([dx,dy],k)=>billeE(c,MX+dx,MY+dy,33,COUL_B[5+k],zoom(T,tTroisQ+k*.12,.4))); }
    if(T>=tTroisQ) rondNombreE(c,'3',430,390,46,{z:zoom(T,tTroisQ,.5),coul:CRAIE.blanc});
    if(T>=r1&&T>=tCinq1) rondNombreE(c,'5',330,150,46,{z:zoom(T,tCinq1,.5),coul:CRAIE.ok});
    if(T>=tHuitQ) ligneTrou(c,T,240,672,84,T>=r1
      ?[{trou:true,t:tHuitQ,txt:'5',tTxt:tCinq1},['+',tHuitQ,CRAIE.jaune],['3',tHuitQ],['=',tHuitQ],['8',tHuitQ]]
      :[{trou:true,t:tHuitQ,txt:'',tTxt:1e9},['+',tHuitQ+.1,CRAIE.jaune],['3',tHuitQ+.2],['=',tHuitQ+.3],['8',tHuitQ+.4]]);
  }

  /* question 2 : 9 ballons ; le vent en emporte 2, il en reste 7 */
  const BAL=[[80,150],[200,135],[320,150],[80,290],[200,275],[320,290],[80,430],[200,415],[320,430]];
  const PARTENT=[2,5], LOIN=[[415,70],[455,175]], NOEUD=[200,600];
  function ballons(c,T){
    if(T<tNeufQ) return;
    const u=k=>entreE(T,tEmporte+k*.3,tEmporte+1.6+k*.3);
    /* le vent */
    if(T>=tEmporte-.3&&T<r2){ c.strokeStyle='rgba(248,249,250,.55)'; c.lineWidth=5; c.lineCap='round';
      for(let k=0;k<4;k++){ const d=((T*260+k*90)%380); c.beginPath(); c.moveTo(40+d,120+k*80); c.lineTo(110+d,120+k*80); c.stroke(); } c.lineCap='butt'; }
    c.strokeStyle='#dee2e6'; c.lineWidth=3;
    BAL.forEach((p,k)=>{ if(PARTENT.includes(k)) return; c.beginPath(); c.moveTo(p[0],p[1]+46*1.3); c.lineTo(...NOEUD); c.stroke(); });
    BAL.forEach((p,k)=>{ const z=zoom(T,tNeufQ+k*.06,.4); const j=PARTENT.indexOf(k);
      if(j>=0){ const v=douxE(u(j)); const x=p[0]+(LOIN[j][0]-p[0])*v, y=p[1]+(LOIN[j][1]-p[1])*v, rr=46-16*v;
        const lu=T>=r2&&T>=tDeux2?.9:0; ballonAir(c,x,y,rr,COUL_B[k%8],z,lu);
        if(v<.4){ c.strokeStyle='#dee2e6'; c.beginPath(); c.moveTo(x,y+rr*1.3); c.lineTo(...NOEUD); c.stroke(); } return; }
      ballonAir(c,p[0],p[1],46,COUL_B[k%8],z,T>=r2&&T>=tSept2&&T<tVent2?.6:0); });
    c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(...NOEUD,8,0,7); c.fill();
    rondNombreE(c,'9',435,340,44,{z:zoom(T,tNeufQ,.5)});
    if(T>=tSeptQ) rondNombreE(c,'7',435,450,44,{z:zoom(T,tSeptQ,.5),coul:CRAIE.ok});
    if(T>=tSeptQ) ligneTrou(c,T,230,672,80,T>=r2
      ?[['9',tSeptQ],['−',tSeptQ,CRAIE.jaune],{trou:true,t:tSeptQ,txt:'2',tTxt:tDeux2},['=',tSeptQ],['7',tSeptQ]]
      :[['9',tSeptQ],['−',tSeptQ+.1,CRAIE.jaune],{trou:true,t:tSeptQ+.2,txt:'',tTxt:1e9},['=',tSeptQ+.3],['7',tSeptQ+.4]]);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneTrou(c,T,528,200,110,[['6',ap+.05],['+',ap+.05,CRAIE.jaune],{trou:true,t:ap+.05,txt:'4',tTxt:tVerifie},['=',ap+.05],['10',ap+.05]]);
      [[tCherche,'1. je cherche le nombre qui manque',360],[tVerifie,'2. je vérifie',470]].forEach(([t,s,y],k)=>{
        if(T>=t) ecrire(c,s,528,y,64*zoom(T,t,.4),k===1?CRAIE.ok:CRAIE.blanc); });
      if(T>=tAjouteA){ ecrire(c,'16',528,590,90*zoom(T,tAjouteA,.4),CRAIE.faux); croixE(c,528,590,120,entreE(T,tAjouteA+.3,tAjouteA+.9)); }
      tab.maj(); return; }
    if(T>=q2){ ballons(c,T); tab.maj(); return; }
    if(T>=q1){ billes(c,T); tab.maj(); return; }

    cuisine(c);
    const n=6;
    boite(c,T,T>=tSix0?n:0,{z:k=>T>=tr?1:zoom(T,tSix0+k*.1,.4),lueVides:T>=ca&&T<tSixK?.8:0});
    if(T>=tDix0&&T<tr) rondNombreE(c,'10',BX0-120,BY0+BS,54,{z:zoom(T,tDix0,.5)});
    if(T>=tSix0&&T<tr) rondNombreE(c,'6',BX0+BS*5+120,BY0+BS,54,{z:zoom(T,tSix0,.5),coul:CRAIE.ok});
    if(T>=tCombien0&&T<tr) ecrire(c,'?',528,160,170*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
    if(T>=tr){
      const enCalcul=T>=ca;
      ligneTrou(c,T,528,140,120,enCalcul
        ?[['6',tr],['+',tr,CRAIE.jaune],{trou:true,t:tr,txt:'4',tTxt:tQuatreK2},['=',tr],['10',tr]]
        :[['6',tSixT],['+',tPlusT,CRAIE.jaune],{trou:true,t:tQuoiT,txt:'',tTxt:1e9},['=',tEgaleT],['10',tDixT]]);
      if(T>=tTrou&&T<pi) ecrire(c,'je cherche',497,235,54*zoom(T,tTrou,.4),CRAIE.jaune);
      if(T>=tSeize&&T<ca){ ecrire(c,'16',960,140,96*zoom(T,tSeize,.4),CRAIE.faux); croixE(c,960,140,120,entreE(T,tFaux-.2,tFaux+.4)); }
      if(enCalcul){
        for(let k=n;k<10;k++){ const t=tVides+.1+(k-n)*.15; if(T>=t){ const [x,y]=PLACE(k); rondNombreE(c,String(k-n+1),x,y,40,{z:zoom(T,t,.5),coul:CRAIE.ok}); } }
        if(T>=tDixK) coche(c,880,560,.55); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien dans ma poche ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien le vent en a-t-il emporté ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['11',tqa('A'),tqa('onze')],['3',tqa('B'),tqa('trois',2)],['5',tqa('C'),tqa('cinq')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('5 + 3 = 8',[tCinq1,tPlus1,tTrois1,tEgale1,tHuit1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['16',tqb('B'),tqb('seize')],['7',tqb('C'),tqb('sept',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('9 − 2 = 7',[tNeuf2,tMoins2,tDeux2,tEgale2,tSept2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-trou')-.4,'6 + … = 10');
  return { clips,FIN,titre:'La boîte de petits gâteaux',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tr,pi,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T>=pi&&T<ca) (T>=tSeize?g.oups():g.montre());
      else if(T<q1) (T>=tDixK&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
