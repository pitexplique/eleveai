/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 13 : « Le carrelage du carreleur » (micro ce1_ordinal_suite_symboles), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-motif-paysage.json.
   Nathan, le carreleur (genouillères, truelle), pose une frise bleu, blanc le long du mur d'une salle de bains en travaux.
   Le motif (bleu, blanc) est entouré ; les carreaux sont numérotés (1, 3, 5, 7 bleus ; 2, 4, 6, 8 blancs) ; le 10ᵉ est blanc.
   Questions (frises en deux rangées de six, lues comme une ligne d'écriture) : le 12ᵉ → A blanc ; rouge, vert, jaune → le 7ᵉ → C rouge.
   Zone visible du tableau ≈ x 0 → 1056 ; questions et réponses entre x 8 et 515 (la carte commence vers 530). Ceinture blanche.
   ============================================================ */

const COUL_DO13={bleu:'#1c7ed6',blanc:'#ffffff',rouge:'#e03131',vert:'#2f9e44',jaune:'#fcc419'};
/* La salle de bains en travaux : le mur, la bande de la frise, le sol */
function salleDo13PE(c){ c.fillStyle='#f3e6cc'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='rgba(0,0,0,.04)'; for(let x=-170;x<1226;x+=70) c.fillRect(x,0,3,560);
  c.fillStyle='#ced4da'; c.fillRect(-170,560,1396,200);
  c.strokeStyle='rgba(0,0,0,.1)'; c.lineWidth=3; for(let x=-170;x<1226;x+=100){ c.beginPath(); c.moveTo(x,560); c.lineTo(x,760); c.stroke(); } }
/* Un carreau carré de côté a centré en (x, y) ; coul = 'bleu' | 'blanc' | … ; '?' = case vide en pointillés ; z = apparition ; lueur = halo */
function carreauDo13E(c,x,y,a,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), b=a*k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-b/2-14,y-b/2-14,b+28,b+28,14); c.fill(); }
  if(coul==='?'){ c.save(); c.setLineDash([10,8]); c.strokeStyle='#495057'; c.lineWidth=5; c.strokeRect(x-b/2,y-b/2,b,b); c.restore(); ecrire(c,'?',x,y+2,Math.round(b*.7),'#e67700'); return; }
  c.fillStyle=COUL_DO13[coul]; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(x-b/2,y-b/2,b,b,6); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(x-b/2+8,y-b/2+8); c.lineTo(x-b/2+b*.45,y-b/2+8); c.lineTo(x-b/2+8,y-b/2+b*.45); c.closePath(); c.fill(); }
/* Le cadre d'un motif : du centre x1 au centre x2, à la hauteur y, pour des carreaux de côté a ; u = le tracé */
function entoureDo13E(c,x1,x2,y,a,coul='#e67700',u=1){ if(u<=0) return; const m=a/2+14, L=x2-x1+2*m, H=a+28, P=2*(L+H);
  c.save(); c.strokeStyle=coul; c.lineWidth=8; c.setLineDash([P*Math.min(1,u),P]); c.beginPath(); c.roundRect(x1-m,y-H/2,L,H,18); c.stroke(); c.restore(); }
/* Nathan, le carreleur : casquette, salopette, genouillères, une truelle dans la main ; (x, y) = les pieds */
function nathanDo13PE(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); const peau='#8d5524';
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-30,-124,27,118,6); c.roundRect(3,-124,27,118,6); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-34,-72,34,30,8); c.roundRect(0,-72,34,30,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-16,-4,22,8,0,0,7); c.ellipse(16,-4,22,8,0,0,7); c.fill();
  c.strokeStyle=peau; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(34,-200); c.lineTo(46,-120); c.moveTo(-34,-200); c.lineTo(-70,-160+6*Math.sin(T*1.8)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#ffd43b'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-38,-216,76,100,16); c.fill(); c.stroke();
  c.fillStyle='#1971c2'; c.fillRect(-28,-176,56,56); c.fillRect(-28,-206,8,32); c.fillRect(20,-206,8,32);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; const hy=-160+6*Math.sin(T*1.8);
  c.beginPath(); c.moveTo(-70,hy); c.lineTo(-110,hy-16); c.lineTo(-104,hy+14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(-74,hy-5,14,10);
  c.fillStyle=peau; c.fillRect(-8,-228,16,14); c.beginPath(); c.arc(0,-250,30,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-258,31,Math.PI,0); c.fill(); c.fillRect(0,-262,46,9);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*10,-248,4,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-238,8,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le seau de colle */
function seauDo13PE(c,x,y){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-46,y-90); c.lineTo(x+46,y-90); c.lineTo(x+36,y); c.lineTo(x-36,y); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(x,y-90,46,10,0,0,7); c.fill(); c.stroke(); }

FILMS['motif']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.375,'01-motif':6.59,'02-rangs':9.23,'03-dixieme':7.68,'04-question':11.3,'04b-reponse':9.02,
    '05-question':17.23,'05b-reponse':9.745,'06-appris':6.68,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-motif':1.2,'02-rangs':1.2,'03-dixieme':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mo,rg,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tNathan0=m0('Nathan'), tFrise0=m0('frise'), tC0=[m0('bleu'),m0('blanc'),m0('bleu',2),m0('blanc',2)];
  const m1=(w,n=1)=>mot('01-motif',w,n), tMotif1=m1('motif'), tRepete1=m1('répète'), tBleu1=m1('bleu'), tBlanc1=m1('blanc'), tDeux1=m1('deux');
  const m2=(w,n=1)=>mot('02-rangs',w,n), tNum2=m2('numérote'), tImp2=[m2('Un'),m2('trois'),m2('cinq'),m2('sept')], tBleus2=m2('bleus'),
    tPair2=[m2('Deux'),m2('quatre'),m2('six'),m2('huit')], tBlancs2=m2('blancs');
  const m3=(w,n=1)=>mot('03-dixieme',w,n), tDix3=m3('dixième'), tNeuf3=m3('Neuf'), tDixN3=m3('Dix'), tDixB3=m3('dixième',2), tBlancB3=m3('blanc',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tDouzeQ1=mq1('douzième');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tPair1=[mr1('Deux'),mr1('quatre'),mr1('six'),mr1('huit'),mr1('dix'),mr1('douze')], tBlancs1=mr1('blancs'), tDouzB1=mr1('douzième');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCoulQ2=[mq2('rouge'),mq2('vert'),mq2('jaune'),mq2('rouge',2),mq2('vert',2),mq2('jaune',2)], tSeptQ2=mq2('septième');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tMotif2=mr2('motif'), tTrois2=mr2('trois'), tSix2=mr2('six'), tRecom2=mr2('recommence'), tSept2=mr2('septième'), tRouge2=mr2('rouge'), tPrem2=mr2('premier');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMotifA=mA('motif'), tCompteA=mA('compte'), tRangA=mA('rang');
  const finTitre=tNathan0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const BB=i=>i%2?'blanc':'bleu', RVJ=i=>['rouge','vert','jaune'][i%3];

  /* le grand décor : la frise en haut du mur, carreaux de 98 px, centres 55 → 955 (pas de 100) */
  const FX=i=>55+i*100, FY=170, FA=98;
  /* question 1 : rangées de 4 (carreaux de 106, pas de 120) ; question 2 : rangées de 3 (carreaux de 116, pas de 135) */
  const X1=i=>70+(i%4)*120, Y1=i=>190+Math.floor(i/4)*172, A1=106;
  const X2=i=>100+(i%3)*135, Y2=i=>180+Math.floor(i/3)*178, A2=116;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      for(let i=0;i<8;i++) carreauDo13E(c,125+i*115,280,104,BB(i));
      entoureDo13E(c,125,240,280,104,CRAIE.jaune,entreE(T,tMotifA,tMotifA+.8));
      if(T>=tMotifA) ecrire(c,'je trouve le motif',528,450,64*zoom(T,tMotifA,.4),CRAIE.jaune);
      if(T>=tCompteA) ecrire(c,"je compte jusqu'au rang",528,580,64*zoom(T,tCompteA,.4),CRAIE.blanc);
      tab.maj(); return; }

    salleDo13PE(c);
    if(T>=q2){ /* question 2 : rouge, vert, jaune… le 7ᵉ ? (rangées de trois) */
      const enR=T>=r2;
      for(let i=0;i<6;i++) if(T>=tCoulQ2[i]) carreauDo13E(c,X2(i),Y2(i),A2,RVJ(i),{z:zoom(T,tCoulQ2[i],.4),lueur:enR&&i===0&&T>=tPrem2?1:0});
      if(T>=tSeptQ2){ carreauDo13E(c,X2(6),Y2(6),A2,enR&&T>=tRouge2?'rouge':'?',{z:enR&&T>=tRouge2?zoom(T,tRouge2,.4):zoom(T,tSeptQ2,.4),lueur:enR&&T>=tSept2?1:0});
        rangDO(c,7,X2(6)+170,Y2(6),60,{carton:true,z:zoom(T,tSeptQ2,.45)}); }
      if(enR){ if(T>=tTrois2) entoureDo13E(c,X2(0),X2(2),Y2(0),A2,ORANGE,entreE(T,tTrois2,tTrois2+.7));
        if(T>=tSix2) entoureDo13E(c,X2(3),X2(5),Y2(3),A2,ORANGE,entreE(T,tSix2,tSix2+.7));
        if(T>=tTrois2) etiquetteME(c,'le motif : 3',X2(1),62,52,{z:zoom(T,tTrois2,.45),coul:ORANGE});
        for(let i=0;i<6;i++) if(T>=tSix2) ecrire(c,String(i+1),X2(i),Y2(i)+94,50*zoom(T,tSix2+i*.08,.4),'#495057');
        if(T>=tSept2) ecrire(c,'7',X2(6),Y2(6)+94,50*zoom(T,tSept2,.4),'#e03131'); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : bleu, blanc… le 12ᵉ ? (rangées de quatre) */
      const enR=T>=r1, n=enR?12:8;
      for(let i=0;i<n;i++){ const k=i%2?(i-1)/2:-1, lu=enR&&i%2===1&&T>=tPair1[k];
        const z=i<8?1:zoom(T,r1+.4+(i-8)*.12,.4);
        carreauDo13E(c,X1(i),Y1(i),A1,i===11&&!(T>=tPair1[5])?'?':BB(i),{z,lueur:lu?(i===11?1:.6):0});
        if(lu) ecrire(c,String(i+1),X1(i),Y1(i)+80,46*zoom(T,tPair1[k],.4),BLEU); }
      if(!enR){ if(T>=tDouzeQ1){ rangDO(c,12,220,Y1(8),72,{carton:true,z:zoom(T,tDouzeQ1,.45)}); rondNombreE(c,'?',380,Y1(8),40,{z:zoom(T,tDouzeQ1+.4,.5),coul:ORANGE}); } }
      else if(T>=tDouzB1) rangDO(c,12,260,62,54,{suite:': blanc',carton:true,z:zoom(T,tDouzB1,.45),lueur:1});
      tab.maj(); return; }

    /* le grand décor : Nathan pose la frise */
    seauDo13PE(c,770,680); nathanDo13PE(c,935,690,1.45,T);
    if(T<mo&&T>=tNathan0) etiquetteME(c,'Nathan',935,300,50,{z:zoom(T,tNathan0,.45),coul:ROSE});
    let n; if(T<mo) n=tC0.filter(t=>T>=t).length; else if(T<rg) n=T>=tRepete1?Math.min(8,5+Math.floor((T-tRepete1)/.25)):4; else if(T<di) n=8; else n=8+(T>=tNeuf3?1:0)+(T>=tDixN3?1:0);
    for(let i=0;i<n;i++){ let z=1;
      if(T<mo) z=zoom(T,tC0[i],.4); else if(T>=di&&i>=8) z=zoom(T,i===8?tNeuf3:tDixN3,.4);
      let lu=0;
      if(T>=mo&&T<rg){ if(i===0&&T>=tBleu1&&T<tBlanc1) lu=1; if(i===1&&T>=tBlanc1&&T<tDeux1) lu=1; if(i<2&&T>=tDeux1) lu=.6; }
      if(T>=rg&&T<di){ if(i%2===0&&T>=tImp2[i/2]&&T<tPair2[0]) lu=.6; if(i%2===1&&T>=tPair2[(i-1)/2]) lu=.6; }
      if(T>=di){ if(i===8&&T>=tNeuf3&&T<tDixN3) lu=.8; if(i===9&&T>=tDixN3) lu=1; }
      carreauDo13E(c,FX(i),FY,FA,BB(i),{z,lueur:lu}); }
    if(T>=mo&&T<rg){ entoureDo13E(c,FX(0),FX(1),FY,FA,ORANGE,entreE(T,tMotif1,tMotif1+.8));
      if(T>=tMotif1) etiquetteME(c,'le motif',(FX(0)+FX(1))/2,50,46,{z:zoom(T,tMotif1,.45),coul:ORANGE});
      if(T>=tDeux1) etiquetteME(c,'2 carreaux',(FX(0)+FX(1))/2,330,50,{z:zoom(T,tDeux1,.45),coul:BLEU}); }
    if(T>=rg){ /* les numéros sous les carreaux */
      tImp2.forEach((t,k)=>{ if(T>=t) ecrire(c,String(2*k+1),FX(2*k),FY+86,62*zoom(T,t,.4),BLEU); });
      tPair2.forEach((t,k)=>{ if(T>=t) ecrire(c,String(2*k+2),FX(2*k+1),FY+86,62*zoom(T,t,.4),'#495057'); });
      if(T<di){ if(T>=tBleus2) etiquetteME(c,'1, 3, 5, 7 : bleus',300,380,52,{z:zoom(T,tBleus2,.45),coul:BLEU});
        if(T>=tBlancs2) etiquetteME(c,'2, 4, 6, 8 : blancs',300,480,52,{z:zoom(T,tBlancs2,.45),coul:'#495057'}); } }
    if(T>=di){ if(T>=tNeuf3) ecrire(c,'9',FX(8),FY+86,62*zoom(T,tNeuf3,.4),BLEU);
      if(T>=tDixN3) ecrire(c,'10',FX(9),FY+86,62*zoom(T,tDixN3,.4),'#495057');
      if(T>=tDix3) rangDO(c,10,300,420,80,{suite:T>=tBlancB3?': blanc':'?',carton:true,z:zoom(T,tDix3,.45),lueur:T>=tDixB3?1:0}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel est le'),qa(`douzième carreau${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb(`Nouvelle frise${NBSP}:`),qb('rouge, vert, jaune,'),qb('rouge, vert, jaune…'),qb('Quel est le'),qb(`septième carreau${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const chiffre=(p,t)=>phraseE(t,p[3]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['blanc',tqa('A'),tqa('blanc')],['bleu',tqa('B'),tqa('bleu')],['jaune',tqa('C'),tqa('jaune')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[chiffre(ra('Deux, quatre, six,'),'2, 4, 6,'),chiffre(ra(`huit, dix, douze${NBSP}:`),`8, 10, 12${NBSP}:`),ra('ce sont les blancs.'),ra('Le douzième'),ra('est blanc.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['vert',tqb('A'),tqb('vert',3)],['jaune',tqb('B'),tqb('jaune',3)],['rouge',tqb('C'),tqb('rouge',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[chiffre(rb('Le motif a trois'),'Le motif a 3'),rb('carreaux.'),chiffre(rb('Après six carreaux,'),'Après 6 carreaux,'),rb(`il recommence${NBSP}:`),rb('le septième est'),rb('rouge, comme'),rb('le premier.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-dixieme')-.3,'Le motif se répète&nbsp;:<br>le 10<sup>e</sup> est blanc&nbsp;!');
  return { clips,FIN,titre:'Le carrelage du carreleur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mo,rg,di,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
