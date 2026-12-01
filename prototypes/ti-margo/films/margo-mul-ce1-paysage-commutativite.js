/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 03 : « Le potager de la maraîchère » (micro ce1_multiplication_commutativite), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-commutativite-paysage.json.
   Quatre rangées de huit salades : 4 × 8 ; je tourne le potager d'un quart de tour : huit rangées de quatre, 8 × 4 ;
   les mêmes salades : 4 × 8 = 8 × 4 = 32.
   Questions : 3 × 7 (3 rangées de 7 points, qui tournent) → C (7 × 3) ; 2 × 9 = 18, alors 9 × 2 ? → A (18).
   « × » écrit, la voix dit « fois ». Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formulePms3(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)+(s.length>1&&/^[0-9?]+$/.test(s)?taille*.12:0)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* La maraîchère : chapeau de paille, tablier vert, bottes ; (x, yBas) = les pieds ; ≈ 380 px de haut à s = 1 */
function maraicherePms3(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-32,-70,28,70,6); c.roundRect(4,-70,28,70,6); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(-30,-130,26,62); c.fillRect(4,-130,26,62);
  c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill(); c.stroke();
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.roundRect(-38,-220,76,110,12); c.fill(); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-20,-196,40,28,6); c.fill();
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#e03131'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-64,-160); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(-66,-150,13,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),13,0,7); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-308,4.5,0,7); c.arc(12,-308,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-298,14,0,7); c.arc(30,-298,14,0,7); c.fill();
  /* le chapeau de paille */
  c.fillStyle='#ffe066'; c.strokeStyle='#b08900'; c.lineWidth=4;
  c.beginPath(); c.ellipse(0,-330,84,16,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-34,-372,68,44,14); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-34,-344,68,10);
  c.restore(); }

FILMS['commutativite']=function(outils){
  const DUR={'00-accroche':8.345,'01-rangees':3.42,'02-tourner':7.335,'03-pareil':7.54,'04-question':12.01,'04b-reponse':8.085,
    '05-question':15.495,'05b-reponse':6.685,'06-appris':9.005,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-rangees':1,'02-tourner':1,'03-pareil':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,rg,to,pa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tPotager0=m0('potager'), tMara=m0('maraîchère'), tQuatre0=m0('quatre'), tRang0=m0('rangées'), tDe0=m0('de',2), tHuit0=m0('huit'), tSal0=m0('salades'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-rangees',w,n), tQ1=m1('Quatre'), tHuit1=m1('huit'), tQ1b=m1('quatre',2), tF1=m1('fois'), tH1b=m1('huit',2);
  const m2=(w,n=1)=>mot('02-tourner',w,n), tTourne=m2('tourne'), tHuit2=m2('huit'), tRang2=m2('rangées'), tDe2=m2('de'), tQuatre2=m2('quatre'), tSal2=m2('salades'), tH2b=m2('huit',2), tF2=m2('fois'), tQ2b=m2('quatre',2);
  const m3=(w,n=1)=>mot('03-pareil',w,n), tMemes=m3('mêmes'), tQ3=m3('Quatre'), tF3=m3('fois'), tH3=m3('huit'), tEg3=m3('égale'), tH3b=m3('huit',2), tF3b=m3('fois',2), tQ3b=m3('quatre',2), t32=m3('Trente-deux');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTroisQ=mq1('Trois'), tFoisQ=mq1('fois'), tSeptQ=mq1('sept');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tTrois1=mr1('Trois'), tRang1=mr1('rangées'), tDe1=mr1('de'), tSept1=mr1('sept'), tOu=mr1('ou'), tSept1b=mr1('sept',2),
    tRang1b=mr1('rangées',2), tDe1b=mr1('de',2), tTrois1b=mr1('trois',2), tMeme1=mr1('même'), tVingt=mr1('Vingt');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ=mq2('deux'), tFoisQ2=mq2('fois'), tNeufQ=mq2('neuf'), tDHQ=mq2('dix-huit'), tNeufQ2=mq2('neuf',2), tFoisQ2b=mq2('fois',2), tDeuxQ2=mq2('deux',2), tCestQ=mq2("c'est");
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tOrdre=mr2("L'ordre"), tNeuf2=mr2('Neuf'), tFois2=mr2('fois'), tDeux2=mr2('deux'), tDH2=mr2('dix-huit');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tDans-.08;

  /* une grille de points ou de salades (rangs × cols), tournée de ang autour de (cx, cy) ; renvoie les positions [x, y, j, i] */
  function grille(rangs,cols,cx,cy,P,ang){ const res=[], co=Math.cos(ang), si=Math.sin(ang);
    for(let j=0;j<rangs;j++) for(let i=0;i<cols;i++){ const lx=(i-(cols-1)/2)*P, ly=(j-(rangs-1)/2)*P;
      res.push([cx+lx*co-ly*si, cy+lx*si+ly*co, j, i]); } return res; }
  const lisse=u=>u<=0?0:u>=1?1:u*u*(3-2*u);

  /* le potager vu de dessus : 4 rangées de 8 salades, puis un quart de tour */
  const tRot=tTourne, dRot=1.4;
  function etatPotager(T){ const u=lisse((T-tRot)/dRot);
    return { u, ang:-Math.PI/2*u, P:92+(68-92)*u, R:36+(28-36)*u, cx:440+(330-440)*u, cy:420+(410-420)*u }; }
  function potager(c,T){
    c.fillStyle='#5c940d'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.07)'; for(let k=0;k<30;k++){ c.beginPath(); c.arc((k*173)%1056,(k*97)%720,14,0,7); c.fill(); }
    const E=etatPotager(T);
    /* les rangées de terre, dans le sens des rangées d'origine */
    /* les rangées de terre : celles d'avant s'effacent pendant le quart de tour, les 8 nouvelles rangées (horizontales) apparaissent */
    c.save(); c.globalAlpha=1-E.u; c.translate(E.cx,E.cy); c.rotate(E.ang);
    for(let j=0;j<4;j++){ if(T<tQuatre0+j*.15) continue; c.fillStyle='#6b4a2b'; c.beginPath(); c.roundRect(-4*E.P,(j-1.5)*E.P-E.P*.38,8*E.P,E.P*.76,E.P*.3); c.fill(); }
    c.restore();
    if(E.u>0){ c.save(); c.globalAlpha=E.u; c.fillStyle='#6b4a2b';
      for(let i=0;i<8;i++){ c.beginPath(); c.roundRect(E.cx-2*E.P,E.cy+(i-3.5)*E.P-E.P*.38,4*E.P,E.P*.76,E.P*.3); c.fill(); } c.restore(); }
    const glow0=(j)=>T>=rg&&T<to&&T>=tQ1+.05+j*.22&&T<tH1b+.6?.8:0;
    grille(4,8,E.cx,E.cy,E.P,E.ang).forEach(([x,y,j,i])=>{ const t=tQuatre0+j*.15+i*.03; if(T<t) return;
      const lu=Math.max(glow0(j),T>=pa&&T>=tMemes&&T<t32+.8?.6:0);
      saladeE(c,x,y+E.R*.8,E.R,zoom(T,t,.35),lu); });
    return E; }

  /* question 1 : 3 rangées de 7 points ; la réponse fait tourner le dessin */
  function question1(c,T){ const rep=T>=r1, u=rep?lisse((T-tOu)/1.1):0;
    grille(3,7,240,445,60,-Math.PI/2*u).forEach(([x,y,j,i])=>{ const t=tTroisQ+j*.12+i*.03; if(T<t&&!rep) return;
      billeE(c,x,y,23,['#ff6b6b','#4dabf7','#51cf66'][j],rep?1:zoom(T,t,.35)); });
    bandeauE(c,240,72,rep?470:300,96,rep?1:entreE(T,tTroisQ-.2,tTroisQ+.1));
    if(!rep) formulePms3(c,T,240,72,['3','×','7'],[tTroisQ,tFoisQ,tSeptQ],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    else formulePms3(c,T,240,72,['3','×','7','=','7','×','3','=','21'],[r1,r1,r1,tSept1b,tSept1b,tTrois1b,tTrois1b,tVingt,tVingt],50,
      [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(rep&&T>=tTrois1){ const deux=T>=tSept1b; bandeauE(c,240,168,400,76,1);
      formulePms3(c,T,240,168,deux?['7','rangées','de','3']:['3','rangées','de','7'],deux?[tSept1b,tRang1b,tDe1b,tTrois1b]:[tTrois1,tRang1,tDe1,tSept1],48,
        [CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); } }

  /* question 2 : 2 × 9 = 18 ; 9 × 2 = ? ; 2 rangées de 9 points qui tournent */
  function question2(c,T){ const rep=T>=r2, u=rep?lisse((T-tOrdre)/1.1):0;
    grille(2,9,240,458,48,-Math.PI/2*u).forEach(([x,y,j,i])=>{ const t=tDeuxQ+j*.12+i*.03; if(T<t&&!rep) return;
      billeE(c,x,y,19,['#ff922b','#cc5de8'][j],rep?1:zoom(T,t,.35)); });
    bandeauE(c,240,72,420,96,rep?1:entreE(T,tDeuxQ-.2,tDeuxQ+.1));
    formulePms3(c,T,240,72,['2','×','9','=','18'],rep?[r2,r2,r2,r2,r2]:[tDeuxQ,tFoisQ2,tNeufQ,tDHQ,tDHQ],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(rep||T>=tNeufQ2){ bandeauE(c,240,176,420,90,rep?1:entreE(T,tNeufQ2-.2,tNeufQ2+.1));
      const fin=rep&&T>=tDH2?'18':'?';
      formulePms3(c,T,240,176,['9','×','2','=',fin],rep?[r2,r2,r2,r2,T>=tDH2?tDH2:r2]:[tNeufQ2,tFoisQ2b,tDeuxQ2,tCestQ,tCestQ],70,
        [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,fin==='?'?CRAIE.jaune:CRAIE.ok]); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L1=['1.','4','×','8','=','8','×','4'], t1=[mA('Quatre'),mA('Quatre'),mA('fois'),mA('huit'),mA("c'est"),mA('huit',2),mA('fois',2),mA('quatre',2)];
      formulePms3(c,T,528,200,L1,t1,76,L1.map((s,k)=>k===0||s==='×'?CRAIE.jaune:CRAIE.blanc));
      if(T>=mA('Je')){ ecrire(c,'2.',95,330,66*zoom(T,mA('Je'),.4),CRAIE.jaune); ecrire(c,'je peux tourner le dessin',150,330,62*zoom(T,mA('Je'),.12),CRAIE.blanc,'left'); }
      if(T>=mA('Je',2)){ ecrire(c,'3.',95,460,66*zoom(T,mA('Je',2),.4),CRAIE.jaune); ecrire(c,'je choisis le calcul',150,460,62*zoom(T,mA('Je',2),.12),CRAIE.blanc,'left'); }
      if(T>=mA('le',3)) ecrire(c,'le plus facile',150,560,62*zoom(T,mA('le',3),.12),CRAIE.ok,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }

    const E=potager(c,T);
    if(T<to&&T>=tMara) maraicherePms3(c,970,690,1.0,{z:zoom(T,tMara,.4),salut:T<tQuatre0?1:0,T});
    if(T<to){
      /* un « 8 » au bout de chaque rangée */
      if(T>=tHuit0) for(let j=0;j<4;j++){ const vert=T>=rg&&T>=tHuit1; rondNombreE(c,'8',440+4.4*92+8,420+(j-1.5)*92,34,{z:zoom(T,tHuit0+j*.1,.5),coul:vert?CRAIE.ok:CRAIE.jaune}); }
      if(T<rg||T<tQ1b){ if(T>=tQuatre0){ bandeauE(c,440,72,600,100,T<rg?entreE(T,tQuatre0-.2,tQuatre0+.1):1);
          formulePms3(c,T,440,72,['4','rangées','de','8'],[tQuatre0,tRang0,tDe0,tHuit0],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
        if(T>=tCombien0&&T<rg){ bandeauE(c,440,176,380,84,entreE(T,tCombien0-.2,tCombien0+.1)); formulePms3(c,T,440,176,['?','salades'],[tCombien0,m0('salades',2)],60,[CRAIE.jaune,CRAIE.jaune]); } }
      else { bandeauE(c,440,72,380,100,entreE(T,tQ1b-.2,tQ1b+.1)); formulePms3(c,T,440,72,['4','×','8'],[tQ1b,tF1,tH1b],90,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
    } else if(T<pa){
      if(E.u>=1&&T>=tQuatre2) for(let i=0;i<8;i++) rondNombreE(c,'4',E.cx+2.55*E.P,E.cy+(3.5-i)*E.P,28,{z:zoom(T,tQuatre2+i*.06,.5)});
      if(T>=tHuit2){ bandeauE(c,800,300,450,96,entreE(T,tHuit2-.2,tHuit2+.1));
        formulePms3(c,T,800,300,['8','rangées','de','4'],[tHuit2,tRang2,tDe2,tQuatre2],56,[CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]); }
      if(T>=tH2b){ bandeauE(c,800,440,360,110,entreE(T,tH2b-.2,tH2b+.1));
        formulePms3(c,T,800,440,['8','×','4'],[tH2b,tF2,tQ2b],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
    } else {
      if(T>=tQ3){ bandeauE(c,770,300,500,100,entreE(T,tQ3-.2,tQ3+.1));
        formulePms3(c,T,770,300,['4','×','8','=','8','×','4'],[tQ3,tF3,tH3,tEg3,tH3b,tF3b,tQ3b],62,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); }
      if(T>=t32){ bandeauE(c,770,440,300,110,entreE(T,t32-.2,t32+.1)); formulePms3(c,T,770,440,['=','32'],[t32,t32],96,[CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE("3 × 7, c'est pareil que…",[tTroisQ,tFoisQ,tSeptQ,mq1("c'est"),mq1('pareil'),mq1('que')])],pause:pause1,
      choix:[['3 + 7',tqa('A'),tqa('sept',2)],['7 × 7',tqa('B'),tqa('sept',4)],['7 × 3',tqa('C'),tqa('trois',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('3 × 7 = 7 × 3',[r1+.2,r1+.2,r1+.2,tSept1b,tSept1b,tTrois1b,tTrois1b]),phraseE('= 21',[tVingt,tVingt])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('2 × 9 = 18.',[tDeuxQ,tFoisQ2,tNeufQ,tDHQ,tDHQ]),phraseE('Alors 9 × 2 = ?',[mq2('Alors'),tNeufQ2,tFoisQ2b,tDeuxQ2,tCestQ,tCestQ])],pause:pause2,
      choix:[['18',tqb('A'),tqb('dix-huit',2)],['11',tqb('B'),tqb('onze')],['29',tqb('C'),tqb('vingt-neuf')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('9 × 2 = 18',[tNeuf2,tFois2,tDeux2,tDH2,tDH2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-tourner')-.3,'4 × 8<br>ou 8 × 4 ?');
  return { clips,FIN,titre:'Le potager de la maraîchère',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,rg,to,pa,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t32&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
