/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 03 : « Les vaches de la fermière » (micro ce1_duree_matin_apres_midi), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-matin-soir-paysage.json.
   Nadia, la fermière (bottes vertes, salopette, seau à lait), trait ses vaches le matin à 6 h et l'après-midi à 18 h :
   la petite aiguille a fait un tour de 12 h, 6 + 12 = 18. Le matin s'arrête à midi (12 h), puis 13 h, 14 h, 15 h (frise).
   Questions : 15 h → A (3 h de l'après-midi) ; les œufs le matin → B (8 h). Questions à x < 480. Ceinture blanche.
   ⚠ Dans les deux questions, « à » précède le « A » : mot('A', 2).
   ============================================================ */

/* La ferme : le ciel (couleur selon le moment), le pré, l'étable rouge et son horloge (si horloge) */
function fermeDo3PE(c,{ciel='matin',etable=true,horloge=null}={}){
  const g=c.createLinearGradient(0,-40,0,520); if(ciel==='soir'){ g.addColorStop(0,'#ffa8a8'); g.addColorStop(1,'#ffe8cc'); } else { g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#fff3bf'); }
  c.fillStyle=g; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(-170,520); c.quadraticCurveTo(300,450,700,500); c.quadraticCurveTo(1000,530,1226,480); c.lineTo(1226,760); c.lineTo(-170,760); c.closePath(); c.fill();
  c.fillStyle='#51cf66'; c.fillRect(-170,620,1396,140);
  c.strokeStyle='#a0703f'; c.lineWidth=7; for(let x=-160;x<1230;x+=110){ c.beginPath(); c.moveTo(x,560); c.lineTo(x,640); c.stroke(); }
  c.beginPath(); c.moveTo(-170,580); c.lineTo(1226,580); c.moveTo(-170,615); c.lineTo(1226,615); c.stroke();
  if(!etable) return;
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(700,560); c.lineTo(700,260); c.lineTo(890,150); c.lineTo(1080,260); c.lineTo(1080,560); c.closePath(); c.fill();
  c.strokeStyle='#fff'; c.lineWidth=6; c.stroke(); c.fillStyle='#862e2e'; c.fillRect(820,400,140,160); c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.moveTo(820,400); c.lineTo(960,560); c.moveTo(960,400); c.lineTo(820,560); c.stroke(); c.strokeRect(820,400,140,160);
  if(horloge) horlogeDO(c,890,300,70,{...horloge,nombres:'quarts',traits:false,coque:'#5c3d1e'}); }
/* Une vache : corps blanc à taches noires, tête vers dir ; (x, yBas) = les sabots */
function vacheDo3PE(c,x,yBas,s=1,dir=1){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  c.fillStyle='#343a40'; for(const dx of [-70,-40,40,70]) c.fillRect(dx-9,-80,18,80);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-100,-180,200,110,40); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const [dx,dy,rx,ry] of [[-50,-140,28,20],[20,-110,24,16],[60,-155,18,14]]){ c.beginPath(); c.ellipse(dx,dy,rx,ry,.3,0,7); c.fill(); }
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(10,-72,22,12,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(118,-170,40,46,.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(132,-140,30,20,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(112,-182,5,0,7); c.arc(136,-180,5,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(96,-208); c.lineTo(84,-232); c.lineTo(104,-212); c.moveTo(130,-212); c.lineTo(146,-234); c.lineTo(140,-208); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-100,-160); c.quadraticCurveTo(-126,-120,-118,-80); c.stroke();
  c.restore(); }
/* Nadia, la fermière : cheveux bouclés, chemise à carreaux rouges, salopette, bottes vertes, un seau ; (x, yBas) = les pieds */
function nadiaDo3PE(c,x,yBas,s=1,{T=0,seau=true,panier=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#1864ab'; c.fillRect(-28,-140,24,110); c.fillRect(4,-140,24,110);
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-34,-60,30,60,6); c.roundRect(4,-60,30,60,6); c.fill();
  const hd=[86,-150+5*Math.sin(T*2)];
  c.strokeStyle='#e03131'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-70,-178); c.lineTo(-44,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill();
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; for(let k=-36;k<44;k+=18){ c.beginPath(); c.moveTo(k,-252); c.lineTo(k,-102); c.stroke(); }
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-36,-200,72,70,8); c.fill(); c.fillRect(-36,-140,72,20);
  c.fillStyle='#1864ab'; c.fillRect(-28,-252,10,56); c.fillRect(18,-252,10,56);
  c.fillStyle='#212529'; for(const [dx,dy,r] of [[-30,-300,18],[-12,-318,20],[12,-318,20],[30,-300,18],[-34,-278,15],[34,-278,15]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-284,33,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#3d1e0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-44,-140,12,0,7); c.fill();
  if(seau){ c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.arc(hd[0],hd[1]+30,26,Math.PI,2*Math.PI); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(hd[0]-30,hd[1]+30); c.lineTo(hd[0]+30,hd[1]+30); c.lineTo(hd[0]+24,hd[1]+96); c.lineTo(hd[0]-24,hd[1]+96); c.closePath(); c.fill();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(hd[0],hd[1]+32,28,7,0,0,7); c.fill(); }
  if(panier){ c.fillStyle='#c08552'; c.strokeStyle='#7f4f24'; c.lineWidth=4; c.beginPath(); c.arc(hd[0],hd[1]+30,40,0,Math.PI); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(hd[0],hd[1]+30,36,Math.PI,2*Math.PI); c.stroke();
    for(const dx of [-20,0,20]) oeufE(c,hd[0]+dx,hd[1]+22,30); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo3PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }
/* Une bande colorée au-dessus d'un morceau de frise, avec son nom (« le matin », « l'après-midi ») */
function bandeDo3PE(c,x1,x2,y,txt,coul,u=1,taille=44){ if(u<=0) return; c.globalAlpha=Math.min(1,u);
  c.fillStyle=coul; c.beginPath(); c.roundRect(x1,y-34,x2-x1,68,20); c.fill();
  c.fillStyle='#212529'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,(x1+x2)/2,y+2); c.globalAlpha=1; }

FILMS['matin-soir']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.795,'01-matin':3.39,'02-apres-midi':11.915,'03-midi':9.245,'04-question':16.045,'04b-reponse':8.38,
    '05-question':14.595,'05b-reponse':8.175,'06-appris':7.715,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-matin':1.2,'02-apres-midi':1.4,'03-midi':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ma,am,mi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;line-height:1.05;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tNadia0=m0('Nadia'), tVaches0=m0('vaches'), tDeux0=m0('deux'), tMatin0=m0('matin'), tAm0=m0('l\'après-midi');
  const m1=(w,n=1)=>mot('01-matin',w,n), tMatin1=m1('matin'), tSix1=m1('six');
  const m2=(w,n=1)=>mot('02-apres-midi',w,n), tAm2=m2('L\'après-midi'), tSix2=m2('six'), tPet2=m2('petite'), tTour2=m2('tour'), tDouze2=m2('douze'),
    tSixB2=m2('six',2), tPlus2=m2('plus'), tDouzeB2=m2('douze',2), tDh2=m2('dix-huit'), tDhB2=m2('dix-huit',2);
  const m3=(w,n=1)=>mot('03-midi',w,n), tMatin3=m3('matin'), tMidi3=m3('midi'), tDouze3=m3('douze'), tApres3=m3('Après'), tTreize3=m3('treize'), tQuat3=m3('quatorze'), tQuinze3=m3('quinze');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPoulesQ1=mq1('poules'), tQuinzeQ1=mq1('quinze');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tQuinze1r=mr1('Quinze'), tApres1r=mr1('après'), tTrois1r=mr1('Trois'), tPlus1r=mr1('plus'), tDouze1r=mr1('douze'), tQuinzeB1r=mr1('quinze',2), tAm1r=mr1('l\'après-midi');
  const mq2=(w,n=1)=>mot('05-question',w,n), tOeufsQ2=mq2('œufs'), tMatinQ2=mq2('matin'), tAQ2=mq2('A',2), tBQ2=mq2('B'), tCQ2=mq2('C'), tQuatQ2=mq2('quatorze'), tHuitQ2=mq2('huit'), tVingtQ2=mq2('vingt');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tHuit2r=mr2('Huit'), tDouze2r=mr2('douze'), tMatin2r=mr2('matin'), tQuat2r=mr2('Quatorze'), tVingt2r=mr2('vingt'), tApres2r=mr2('après');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAvantA=mA('Avant'), tMatinA=mA('matin'), tApresA=mA('Après'), tTreizeA=mA('treize'), tQuatA=mA('quatorze');
  const finTitre=tNadia0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529', JAUNE='#ffe066', PECHE='#ffc078';
  const H=(h,m)=>m?`${h}${NBSP}h${NBSP}${m}`:`${h}${NBSP}h`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      ligneDo3PE(c,[['avant midi :',tAvantA,CRAIE.jaune],[' ',tAvantA],['le matin',tMatinA,'#74c0fc']],528,220,74,T);
      ligneDo3PE(c,[['après midi :',tApresA,CRAIE.jaune]],528,370,74,T);
      ligneDo3PE(c,[[H(13),tTreizeA,'#ffa8a8'],[`, ${H(14)}…`,tQuatA,'#ffa8a8']],528,500,84,T);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : les œufs le matin ; réponse sur une frise */
      fermeDo3PE(c,{etable:false}); const enR=T>=r2;
      if(!enR){
        soleilCouchant(c,420,470,80,1);
        if(T>=tOeufsQ2-.3) nadiaDo3PE(c,0,710,1.5,{T,seau:false,panier:true});
        pouleE(c,360,705,1.2,{T,assise:1});
        [[tAQ2,tQuatQ2,'A',14],[tBQ2,tHuitQ2,'B',8],[tCQ2,tVingtQ2,'C',20]].forEach(([tl,tn,L,h],k)=>{ const x=10+k*178; if(T<tl) return;
          ecrire(c,L,x,40,60*zoom(T,tl,.4),FONCE); if(T>=tn) etiquetteME(c,H(h),x,130,64,{z:zoom(T,tn,.45),coul:ROSE}); });
        if(T>=tMatinQ2) etiquetteME(c,'le matin',330,280,52,{z:zoom(T,tMatinQ2,.45),coul:BLEU}); }
      else {
        const cases=(x1,x2,coul)=>{ c.fillStyle=coul; c.beginPath(); c.roundRect(x1,190,x2-x1,400,26); c.fill(); };
        cases(-100,165,'rgba(255,224,102,.9)'); cases(195,470,'rgba(255,192,120,.9)');
        if(T>=tDouze2r){ c.strokeStyle='#c2255c'; c.lineWidth=8; c.setLineDash([16,12]); c.beginPath(); c.moveTo(180,170); c.lineTo(180,610); c.stroke(); c.setLineDash([]);
          etiquetteME(c,H(12),180,110,60,{z:zoom(T,tDouze2r,.45),coul:ROSE}); }
        if(T>=tMatin2r) ecrire(c,'le matin',32,240,46*zoom(T,tMatin2r,.4),FONCE);
        if(T>=tApres2r) ecrire(c,'après midi',332,240,46*zoom(T,tApres2r,.4),FONCE);
        etiquetteME(c,H(8),32,400,84,{coul:ROSE,lueur:T>=tB2?1:0,z:T>=tB2?1:0});
        if(T>=tQuat2r) etiquetteME(c,H(14),332,360,72,{z:zoom(T,tQuat2r,.45),coul:BLEU});
        if(T>=tVingt2r) etiquetteME(c,H(20),332,490,72,{z:zoom(T,tVingt2r,.45),coul:BLEU}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Nadia nourrit les poules à 15 h */
      fermeDo3PE(c,{etable:false,ciel:'soir'}); const enR=T>=r1;
      if(!enR){
        { nadiaDo3PE(c,-20,710,1.55,{T,seau:false});
          c.fillStyle='#ffd43b'; for(let k=0;k<14;k++){ const u=((T*1.3+k*.37)%1); c.beginPath(); c.arc(130+u*130+(k%3)*12,470+u*u*220,7,0,7); c.fill(); }
          pouleE(c,230,710,1.15,{T,dir:-1}); pouleE(c,355,690,.95,{T:T+.7,dir:-1}); }
        if(T>=tQuinzeQ1) etiquetteME(c,H(15),300,90,96,{z:zoom(T,tQuinzeQ1,.45),coul:ROSE}); }
      else {
        etiquetteME(c,H(15),195,70,84,{coul:ROSE});
        if(T>=tApres1r) etiquetteME(c,'après midi',195,190,56,{z:zoom(T,tApres1r,.45),coul:ORANGE});
        ligneDo3PE(c,[['3',tTrois1r,ROSE],[' + ',tPlus1r],['12',tDouze1r,BLEU],[' = ',tQuinzeB1r],['15',tQuinzeB1r,ROSE]],195,335,88,T,FONCE);
        if(T>=tAm1r) etiquetteME(c,`${H(3)} de l'après-midi`,195,475,50,{z:zoom(T,tAm1r,.45),coul:ROSE,lueur:1});
        pouleE(c,40,705,.7,{T,dir:1}); pouleE(c,300,705,.7,{T:T+.5,dir:-1}); }
      tab.maj(); return; }

    if(T>=mi){ /* la frise de la journée : le matin jusqu'à midi, puis 13 h, 14 h, 15 h */
      fermeDo3PE(c,{etable:false});
      c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.roundRect(-80,150,1210,420,30); c.fill();
      friseDO(c,-60,1110,430,{taille:62,marques:[{x:420,txt:H(12),z:T>=tDouze3?zoom(T,tDouze3,.45):0,lueur:T>=tDouze3&&T<tApres3?1:0},
        {x:640,txt:H(13),z:T>=tTreize3?zoom(T,tTreize3,.45):0},{x:830,txt:H(14),z:T>=tQuat3?zoom(T,tQuat3,.45):0},{x:1020,txt:H(15),z:T>=tQuinze3?zoom(T,tQuinze3,.45):0}]});
      if(T>=tMatin3) bandeDo3PE(c,-60,405,290,'le matin',JAUNE,entreE(T,tMatin3,tMatin3+.4),60);
      if(T>=tMidi3) ecrire(c,'midi',420,195,72*zoom(T,tMidi3,.4),ROSE);
      if(T>=tApres3) bandeDo3PE(c,435,1110,290,'après midi',PECHE,entreE(T,tApres3,tApres3+.4),60);
      tab.maj(); return; }

    if(T>=am){ /* l'après-midi : encore 6 h ; un tour de 12 h ; 6 + 12 = 18 */
      fermeDo3PE(c,{etable:false,ciel:'soir'});
      soleilCouchant(c,1120,470,80,1);
      const u=douxE(entreE(T,tPet2+.2,tTour2+.4));
      horlogeDO(c,260,330,215,{nh:6+12*u,nm:12,lueur:{h:T>=tPet2?1:0},nb:{6:T>=tSix2&&T<tPet2?1:0}});
      if(T>=tAm2) etiquetteME(c,'l\'après-midi',790,60,58,{z:zoom(T,tAm2,.45),coul:ORANGE});
      if(T>=tSix2) etiquetteME(c,H(6),790,170,64,{z:zoom(T,tSix2,.45),coul:ROSE});
      if(T>=tDouze2) etiquetteME(c,`1 tour = ${H(12)}`,790,285,58,{z:zoom(T,tDouze2,.45),coul:BLEU});
      c.fillStyle='rgba(255,255,255,.8)'; if(T>=tSixB2){ c.beginPath(); c.roundRect(560,350,460,110,24); c.fill(); }
      ligneDo3PE(c,[['6',tSixB2,ROSE],[' + ',tPlus2],['12',tDouzeB2,BLEU],[' = ',tDh2],['18',tDh2,ROSE]],790,405,80,T,FONCE);
      if(T>=tDhB2) etiquetteME(c,H(18),790,560,100,{z:zoom(T,tDhB2,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=ma){ /* le matin : 6 h */
      fermeDo3PE(c,{etable:false});
      soleilCouchant(c,1050,500,80,1);
      horlogeDO(c,260,330,215,{h:6,m:0,nb:{6:T>=tSix1?1:0}});
      if(T>=tMatin1) etiquetteME(c,'le matin',780,150,70,{z:zoom(T,tMatin1,.45),coul:BLEU});
      if(T>=tSix1) etiquetteME(c,H(6),780,320,110,{z:zoom(T,tSix1,.45),coul:ROSE});
      vacheDo3PE(c,700,700,.8,1);
      tab.maj(); return; }

    /* la ferme de Nadia : le pré, les vaches, l'étable et son horloge */
    fermeDo3PE(c,{horloge:{h:6,m:0}});
    if(T>=tVaches0-.3){ vacheDo3PE(c,420,690,.9,1); vacheDo3PE(c,620,640,.7,-1); }
    if(T>=tDeux0) etiquetteME(c,'2 fois par jour',450,70,56,{z:zoom(T,tDeux0,.45),coul:ROSE});
    if(T>=tMatin0) etiquetteME(c,'le matin',330,190,48,{z:zoom(T,tMatin0,.45),coul:BLEU});
    if(T>=tAm0) etiquetteME(c,'l\'après-midi',620,190,48,{z:zoom(T,tAm0,.45),coul:ORANGE});
    nadiaDo3PE(c,90,700,1.75,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Nadia nourrit'),qa('les poules'),qa('à quinze heures.'),qa('C\'est :')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Nadia ramasse'),qb('les œufs le matin.'),qb('À quelle heure ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse B !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`${H(3)} de<br>l'après-midi`,tqa('A',2),tqa('l\'après-midi')],[`${H(3)} du matin`,tqa('B'),tqa('matin')],[`${H(5)} de<br>l'après-midi`,tqa('C'),tqa('l\'après-midi',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Quinze,'),ra('c\'est après midi.'),ra('Trois plus douze,'),ra('quinze : trois heures'),ra('de l\'après-midi.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(14),tqb('A',2),tqb('quatorze')],[H(8),tqb('B'),tqb('huit')],[H(20),tqb('C'),tqb('vingt')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Huit,'),rb('c\'est avant douze :'),rb('c\'est le matin.'),rb('Quatorze et vingt,'),rb('c\'est après midi.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-apres-midi')-.3,'6&nbsp;h + 12&nbsp;h<br>=<br>18&nbsp;h');
  return { clips,FIN,titre:'Les vaches de la fermière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ma,am,mi,q1,r1,q2,r2,ap,f],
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
