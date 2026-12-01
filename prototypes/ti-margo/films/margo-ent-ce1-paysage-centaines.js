/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 04 : « Les cubes de la fabricante de jouets » (micro ce1_entier_centaines), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-centaines-paysage.json.
   10 cubes collés = 1 barre (10 unités = 1 dizaine) ; 10 barres côte à côte = 1 plaque (10 dizaines = 1 centaine = 100).
   Questions : combien de barres pour une plaque → B (10) ; 3 plaques → A (30 barres, 300 cubes). Matériel du coach.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Aïcha, la fabricante de jouets : foulard, lunettes de protection sur le front, tablier de toile, un pot de colle ; (x, yBas) = les pieds ; ≈ 390 px à s = 1 */
function fabricanteCePE(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-34,-20,30,20,6); c.roundRect(4,-20,30,20,6); c.fill();
  c.fillStyle='#343a40'; c.fillRect(-30,-128,26,110); c.fillRect(4,-128,26,110);
  c.fillStyle='#ffd43b'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill(); c.stroke();
  c.fillStyle='#c5a880'; c.strokeStyle='#8a6d45'; c.beginPath(); c.roundRect(-40,-236,80,180,12); c.fill(); c.stroke();
  c.fillStyle='#b39268'; c.beginPath(); c.roundRect(-26,-166,52,34,6); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(6,-186,14,24); c.fillStyle='#1c7ed6'; c.fillRect(6,-192,14,8);
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#ffd43b'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-64,-160); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#a0663a'; c.beginPath(); c.arc(-66,-150,13,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),13,0,7); c.fill();
  /* le foulard, la tête */
  c.fillStyle='#be4bdb'; c.beginPath(); c.arc(0,-306,42,0,7); c.fill(); c.beginPath(); c.moveTo(-30,-280); c.lineTo(0,-250); c.lineTo(30,-280); c.closePath(); c.fill();
  c.fillStyle='#a0663a'; c.beginPath(); c.arc(0,-300,30,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-11,-300,4.5,0,7); c.arc(11,-300,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-292,11,.3,2.8); c.stroke();
  /* les lunettes sur le front */
  c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-30,-344,26,18,6); c.roundRect(4,-344,26,18,6); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-4,-336); c.lineTo(4,-336); c.stroke();
  c.restore(); }
/* L'atelier : mur de bois, sol avec des copeaux */
function atelierCePE(c){ c.fillStyle='#f1dcc0'; c.fillRect(-120,-40,1300,800);
  c.strokeStyle='rgba(160,110,60,.25)'; c.lineWidth=3; for(let x=-88;x<1160;x+=88){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,600); c.stroke(); }
  c.fillStyle='#c9a77c'; c.fillRect(-120,600,1300,160);
  c.fillStyle='#f4d58d'; for(let k=0;k<26;k++){ const x=(k*157)%1056, y=622+(k*37)%84; c.beginPath(); c.ellipse(x,y,12,5,k,0,7); c.fill(); } }
/* L'établi : plateau épais, pieds ; (x0, x1) = les bords, y = le dessus */
function etabliCePE(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const x of [x0+16,x1-40]) c.fillRect(x,y,24,700-y);
  c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,30,6); c.fill(); c.stroke(); }
/* Une flèche horizontale */
function flecheCePE(c,x0,x1,y,coul=CRAIE.blanc){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=8; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1-18,y); c.stroke();
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1-24,y-16); c.lineTo(x1-24,y+16); c.closePath(); c.fill(); }
/* Une suite de morceaux de texte écrits mot à mot, centrée sur x */
function motsCePE(c,T,x,y,parts,ts,taille,cols,fond=0){ c.font=`800 ${taille}px "Segoe UI"`; const w=parts.map(s=>c.measureText(s).width+taille*.32), L=w.reduce((a,b)=>a+b,0);
  if(fond) bandeauE(c,x,y-2,L+taille*.9,taille*1.6,1);
  let xx=x-L/2; parts.forEach((s,k)=>{ const cx=xx+w[k]/2; xx+=w[k]; if(T>=ts[k]) ecrire(c,s,cx,y,taille,cols?cols[k]:CRAIE.blanc); }); }

FILMS['centaines']=function(outils){
  const DUR={'00-accroche':11.285,'01-dizaine':6.32,'02-centaine':9.105,'03-toujours':6.15,'04-question':12.625,'04b-reponse':7.465,
    '05-question':14.9,'05b-reponse':8.95,'06-appris':8.49,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dizaine':1.2,'02-centaine':1.2,'03-toujours':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dz,cn,tj,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tAicha0=m0("d'Aïcha"), tCubes0=m0('cubes'), tDix0=m0('dix'), tBarres0=m0('barres');
  const m1=(w,n=1)=>mot('01-dizaine',w,n), tDix1=m1('Dix'), tColles1=m1('collés'), tBarre1=m1('barre'), tDixU1=m1('Dix',2), tCest1=m1("c'est"), tDiz1=m1('dizaine');
  const m2=(w,n=1)=>mot('02-centaine',w,n), tDix2=m2('dix'), tCote2=m2('côte'), tPlaque2=m2('plaque'), tDixD2=m2('Dix'), tCest2=m2("c'est"), tCentaine2=m2('centaine'), tCent2=m2('cent');
  const m3=(w,n=1)=>mot('03-toujours',w,n), tUne3=m3('Une'), tDix3=m3('dix'), tOu3=m3('ou'), tCent3=m3('cent'), tToujours3=m3('toujours'), tCent3b=m3('cent',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tCombienQ1=mq1('Combien'), tPlaqueQ1=mq1('plaque');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tUne1=mr1('Une'), tPlaque1=mr1('plaque'), tDix1r=mr1('dix'), tDixD1=mr1('Dix',3), tCentaine1=mr1('centaine');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ2=mq2('trois'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tDix2r=mr2('dix'), tTrois2=mr2('Trois'), t30=mr2('trente'), tTrois2b=mr2('trois',2), tCubes2=mr2('cubes');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDixA=mA('Dix'), tFontA=mA('font'), tDizA=mA('dizaine'), tDixA2=mA('Dix',2), tFontA2=mA('font',2), tCentA=mA('centaine'),
    tUneA=mA('Une',2), tCestA=mA("c'est"), tCentA2=mA('cent');
  const finTitre=tJe-.08;

  /* les petits cubes en vrac sur l'établi (accroche), puis 10 se rangent en colonne et deviennent une barre */
  const VR=[]; for(let k=0;k<14;k++) VR.push([400+((k*5)%14)*45,620]);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : cube → barre → plaque */
      if(T>=tDixA) cubeUniteE(c,170,380,80,zoom(T,tDixA,.4));
      if(T>=tFontA){ flecheCePE(c,250,380,300); barreDixE(c,440,380,30,zoom(T,tFontA,.4)); }
      if(T>=tFontA2){ flecheCePE(c,500,630,300); plaqueCentE(c,820,380,30,zoom(T,tFontA2,.4)); }
      motsCePE(c,T,528,470,['10 unités','=','1 dizaine'],[tDixA,tFontA,tDizA],58,[CRAIE.r0,CRAIE.blanc,CRAIE.r1]);
      motsCePE(c,T,528,560,['10 dizaines','=','1 centaine'],[tDixA2,tFontA2,tCentA],58,[CRAIE.r1,CRAIE.blanc,CRAIE.r2]);
      motsCePE(c,T,528,650,['1 centaine','=','100 unités'],[tUneA,tCestA,tCentA2],58,[CRAIE.r2,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 3 plaques ; réponse : chacune se découpe en 10 barres */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const rep=T>=r2, S=18;
      for(let i=0;i<3;i++){ const x=i*190, t=tTroisQ2-.1+i*.12; if(T<t) continue;
        const coupe=rep&&T>=tDix2r+(i===0?0:(tTrois2-tDix2r)+i*.2);
        if(!coupe) plaqueCentE(c,x,330,S,rep?1:zoom(T,t,.4),rep&&T>=tTrois2&&T<t30?.8:0);
        else for(let b=0;b<10;b++) barreDixE(c,x-4.5*S+b*S,330,S,1,T>=t30&&T<tTrois2b?.7:0); }
      if(T>=tTroisQ2&&!rep) rondNombreE(c,'3',190,78,50,{z:zoom(T,tTroisQ2,.5)});
      if(!rep&&T>=tCombienQ2){ bandeauE(c,205,450,330,100,1); ecrire(c,'? barres',205,452,62*zoom(T,tCombienQ2,.4),CRAIE.jaune); }
      if(rep){ for(let i=0;i<3;i++){ const tc=tDix2r+(i===0?0:(tTrois2-tDix2r)+i*.2); if(T>=tc) ecrire(c,'10',i*190,382,46*zoom(T,tc,.4),CRAIE.r1); }
        if(T>=t30){ bandeauE(c,205,470,380,90,1); ecrire(c,'30 barres',205,472,64*zoom(T,t30,.4),CRAIE.ok); }
        if(T>=tTrois2b){ motsCePE(c,T,205,592,['300','cubes'],[tTrois2b,tCubes2],60,[CRAIE.ok,CRAIE.blanc],1); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : une plaque et des barres en vrac ; réponse : 10 barres se rangent sur la plaque */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const rep=T>=r1, S=22, XP=150, YP=300;
      if(T>=tPlaqueQ1-.2) plaqueCentE(c,XP,YP,S,rep?1:zoom(T,tPlaqueQ1-.2,.4),rep&&T>=tDixD1?.7:0);
      for(let k=0;k<12;k++){ const x0=40+k*36, y0=640-(k%3)*28; let x=x0, y=y0, a=((k*7)%5-2)*.12, al=1;
        if(rep&&k<10){ const t=tB1+.4+k*.12, u=douxE(entreE(T,t,t+.6)); x=x0+(XP-4.5*S+k*S-x0)*u; y=y0+(YP-y0)*u; a*=1-u; }
        if(rep&&k>=10) al=1-entreE(T,tB1,tB1+.6);
        if(al<=0||T<q1+.3) continue; c.save(); c.globalAlpha=al; c.translate(x,y); c.rotate(a); barreDixE(c,0,0,S,1,0); c.restore(); }
      if(!rep&&T>=tCombienQ1){ bandeauE(c,385,190,190,200,1); ecrire(c,'?',385,150,96*zoom(T,tCombienQ1,.4),CRAIE.jaune); ecrire(c,'barres',385,240,46,CRAIE.r1); }
      if(rep&&T>=tDix1r){ motsCePE(c,T,190,422,['1 plaque','=','10 barres'],[tUne1,tDix1r,tDix1r],48,[CRAIE.r2,CRAIE.blanc,CRAIE.r1],1); }
      if(rep&&T>=tDixD1){ motsCePE(c,T,190,532,['10 dizaines','=','1 centaine'],[tDixD1,tCentaine1-.3,tCentaine1],44,[CRAIE.r1,CRAIE.blanc,CRAIE.r2],1); }
      tab.maj(); return; }

    atelierCePE(c);
    if(T>=tj){ /* une plaque = 10 barres = 100 cubes : c'est toujours 100 */
      etabliCePE(c,20,1036,520);
      if(T>=tUne3){ plaqueCentE(c,180,520,20,zoom(T,tUne3,.4)); motsCePE(c,T,180,262,['1 plaque'],[tUne3],46,[CRAIE.r2],1); }
      if(T>=tDix3){ for(let b=0;b<10;b++) barreDixE(c,410+b*26,520,20,zoom(T,tDix3+b*.04,.4)); motsCePE(c,T,527,262,['10 barres'],[tDix3],46,[CRAIE.r1],1); }
      if(T>=tCent3){ for(let k=0;k<100;k++) cubeUniteE(c,760+(k%10)*21,520-Math.floor(k/10)*21,18,zoom(T,tCent3+k*.006,.3)); motsCePE(c,T,855,262,['100 cubes'],[tCent3],46,[CRAIE.r0],1); }
      if(T>=tDix3) ecrire(c,'=',340,420,80,'#5c3a1e'); if(T>=tOu3) ecrire(c,'=',705,420,80,'#5c3a1e');
      if(T>=tCent3b) [180,527,855].forEach((x,i)=>{ const t=tCent3b+i*.2; if(T>=t){ bandeauE(c,x,610,170,80,1); ecrire(c,'100',x,612,62*zoom(T,t,.4),CRAIE.ok); } });
      tab.maj(); return; }
    if(T>=cn){ /* 10 barres côte à côte → une plaque : 10 dizaines = 1 centaine = 100 */
      etabliCePE(c,20,1036,620); const S=30, X=310;
      const fait=T>=tPlaque2;
      if(!fait) for(let b=0;b<10;b++){ const t=b===0?cn:tDix2-.2+b*.1; if(T<t) continue; const u=douxE(entreE(T,tCote2,tCote2+.8)); barreDixE(c,X-4.5*S+b*S*(1+.5*(1-u)),620,S,zoom(T,t,.4)); }
      else plaqueCentE(c,X,620,S,1,T<tPlaque2+1.2||T>=tCent2?.7:0);
      if(T>=tDixD2){ motsCePE(c,T,770,242,['10 dizaines','=','1 centaine'],[tDixD2,tCest2,tCentaine2],54,[CRAIE.r1,CRAIE.blanc,CRAIE.r2],1); }
      if(T>=tCent2){ motsCePE(c,T,770,402,['=','100','cubes'],[tCent2,tCent2,tCent2+.3],80,[CRAIE.blanc,CRAIE.ok,CRAIE.blanc],1); }
      if(T>=tPlaque2&&T<tDixD2){ bandeauE(c,770,240,360,104,1); ecrire(c,'1 plaque',770,242,66,CRAIE.r2); }
      tab.maj(); return; }
    if(T>=dz){ /* 10 cubes collés → une barre : 10 unités = 1 dizaine */
      etabliCePE(c,20,1036,620); const S=40, X=300;
      const fait=T>=tBarre1;
      if(!fait) for(let k=0;k<10;k++){ const [x0]=VR[k]; const u=douxE(entreE(T,tDix1+k*.1,tDix1+k*.1+.6)); cubeUniteE(c,x0+(X-x0)*u,620-k*S*u,S,1,T>=tColles1?.5:0); }
      else barreDixE(c,X,620,S,1,T<tBarre1+1.2?.8:0);
      for(let k=10;k<14;k++) cubeUniteE(c,VR[k][0],620,S);
      if(T>=tDix1){ motsCePE(c,T,700,202,['10 cubes','→','1 barre'],[tDix1,tBarre1,tBarre1],60,[CRAIE.r0,CRAIE.blanc,CRAIE.r1],1); }
      if(T>=tDixU1){ motsCePE(c,T,700,362,['10 unités','=','1 dizaine'],[tDixU1,tCest1,tDiz1],60,[CRAIE.r0,CRAIE.blanc,CRAIE.r1],1); }
      tab.maj(); return; }

    /* l'accroche : l'atelier, Aïcha, des petits cubes sur l'établi */
    etabliCePE(c,330,1036,620);
    fabricanteCePE(c,160,700,1.4,{z:zoom(T,tAicha0-.3,.4),salut:T>=tAicha0&&T<tAicha0+1.6?1:0,T});
    for(let k=0;k<14;k++){ const t=tCubes0-.3+k*.05; if(T>=t) cubeUniteE(c,VR[k][0],620,42,zoom(T,t,.35)); }
    if(T>=tDix0){ motsCePE(c,T,700,222,['par 10','→','des barres'],[tDix0,tBarres0,tBarres0],60,[CRAIE.jaune,CRAIE.blanc,CRAIE.r1],1); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Combien de barres faut-il pour faire une plaque ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de barres de dix cela fait-il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5',tqa('A'),tqa('cinq')],['10',tqa('B'),tqa('dix')],['1',tqa('C'),tqa('une',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('1 plaque = 10 barres',[tUne1,tPlaque1,tDix1r-.2,tDix1r,tDix1r+.15])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['30',tqb('A',2),tqb('trente')],['3',tqb('B'),tqb('trois',2)],['300',tqb('C'),tqb('cents')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('3 plaques : 30 barres',[tTrois2,tTrois2+.3,tTrois2+.6,t30,t30+.3])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-centaine')-.4,'Unités,<br>dizaines,<br>centaines');
  return { clips,FIN,titre:'Les cubes de la fabricante de jouets',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dz,cn,tj,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCent2&&T<tj)||T>=tCent3b?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
