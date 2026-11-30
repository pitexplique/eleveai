/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 09 : « Le manège de la foraine » (micro ce1_entier_expressions), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-expressions-paysage.json.
   Chloé, la foraine, tient le manège des fusées : taille supérieure à 120 cm. Ti Margo mesure 125 cm : 125 > 120.
   Le manège des petits : inférieure à 110 cm. Le petit train : entre 100 et 130 cm.
   Questions : Léo, 118 cm → C (inférieur à 120) ; la taille comprise entre 100 et 130 → A (127).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Chloé, la foraine : (x, yBas) = les pieds ; gilet rayé rouge et blanc, casquette, ticket à la main (≈ 330 px de haut à s = 1) */
function foraineEx9E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642';
  c.fillStyle='#343a40'; c.fillRect(-26,-130,22,120); c.fillRect(4,-130,22,120);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-32,-14,30,14,6); c.roundRect(2,-14,30,14,6); c.fill();
  c.strokeStyle=PEAU; c.lineWidth=16; c.lineCap='round';
  c.beginPath(); c.moveTo(-36,-235); c.lineTo(-52,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(36,-235); c.lineTo(36+80*Math.sin(a),-235+80*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fff'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-250,80,128,16); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.roundRect(-40,-250,80,128,16); c.clip(); c.fillStyle='#e03131'; for(let u=-40;u<40;u+=20) c.fillRect(u,-250,10,128); c.restore();
  c.fillStyle='#fcc419'; c.fillRect(-40,-136,80,12);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-285,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(0,-292,37,Math.PI*1.0,Math.PI*2); c.fill(); c.beginPath(); c.arc(-30,-268,14,0,7); c.arc(30,-268,14,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(0,-300,36,Math.PI,0); c.fill(); c.fillRect(0,-304,54,10);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-284,4.5,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le manège des fusées : un mât, un toit rayé, deux fusées qui tournent (x, yBas) */
function manegeFuseesEx9E(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(0,-6,170,22,0,0,7); c.fill();
  c.fillStyle='#ced4da'; c.fillRect(-8,-400,16,394);
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-190,-380); c.lineTo(0,-470); c.lineTo(190,-380); c.closePath(); c.fill();
  c.fillStyle='#e03131'; for(let k=0;k<6;k+=2){ c.beginPath(); c.moveTo(-190+k*63,-380); c.lineTo(0,-470); c.lineTo(-190+(k+1)*63,-380); c.closePath(); c.fill(); }
  for(let k=0;k<2;k++){ const a=T*1.1+k*Math.PI, fx=Math.sin(a)*140, fy=-220-Math.cos(a)*14, ech=.95+.12*Math.cos(a);
    c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-370); c.lineTo(fx,fy-50); c.stroke();
    fuseeE(c,fx,fy,1.25*ech,T,.6); }
  c.restore(); }
/* Le manège des petits : un toit bleu, trois petites voitures */
function manegePetitsEx9E(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(0,-6,200,24,0,0,7); c.fill();
  for(const u of [-150,0,150]){ c.fillStyle='#fcc419'; c.fillRect(u-5,-260,10,240); }
  c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(-220,-250); c.quadraticCurveTo(0,-380,220,-250); c.closePath(); c.fill();
  c.fillStyle='#fff'; for(let k=0;k<7;k++){ c.beginPath(); c.arc(-198+k*66,-250,18,0,Math.PI); c.fill(); }
  const d=Math.sin(T*1.2)*16; [['#ff8787',-150],['#69db7c',0],['#da77f2',150]].forEach(([col,u],i)=>{ const xx=u+d*(i%2?-1:1);
    c.fillStyle=col; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(xx-52,-90,104,56,18); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(xx-30,-30,12,0,7); c.arc(xx+30,-30,12,0,7); c.fill(); });
  c.restore(); }
/* Une pancarte en bois sur un pied (centre du panneau, largeur, hauteur) */
function pancarteEx9E(c,x,y,w,h,{pied=150,z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#8a5a2b'; c.fillRect(-9,h/2-4,18,pied);
  c.fillStyle='#f4e1c1'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,16); c.fill(); c.stroke();
  c.restore(); }
/* La toise : une planche graduée (sans nombres) ; Y(cm) donne la hauteur. trait = [cm, texte, couleur] tracés en travers. */
function toiseEx9E(c,x,Y,{traits=[],w=56,de=60,a=150}={}){
  c.fillStyle='#ffe8cc'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,Y(a)-10,w,Y(de)-Y(a)+10,8); c.fill(); c.stroke();
  c.strokeStyle='#d9480f'; for(let cm=de;cm<=a;cm+=5){ const l=cm%10?12:24; c.lineWidth=cm%10?2:3; c.beginPath(); c.moveTo(x-w/2,Y(cm)); c.lineTo(x-w/2+l,Y(cm)); c.stroke(); }
  for(const [cm,txt,col,x0,x1] of traits){ c.strokeStyle=col; c.lineWidth=6; c.setLineDash([16,10]); c.beginPath(); c.moveTo(x0??x-w/2-20,Y(cm)); c.lineTo(x1??x+w/2+150,Y(cm)); c.stroke(); c.setLineDash([]);
    if(txt) ecrire(c,txt,x-w/2-12,Y(cm),52,col,'right'); } }

FILMS['expressions']=function(outils){
  const DUR={'00-accroche':10.395,'01-superieur':12.16,'02-inferieur':8.27,'03-entre':9.43,'04-question':16.51,'04b-reponse':11.025,
    '05-question':13.445,'05b-reponse':8.47,'06-appris':10.575,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-superieur':1.2,'02-inferieur':1.2,'03-entre':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,su,inf,en,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tA0=m0('À'), tChloe0=m0('Chloé'), tManege0=m0('manège'), tPancarte0=m0('pancarte'), tSup0=m0('supérieure'), tVingt0=m0('vingt');
  const m1=(w,n=1)=>mot('01-superieur',w,n), tSup1=m1('Supérieur'), tPlus1=m1('plus'), tMoi1=m1('Moi'), tVC1=m1('vingt-cinq'), tCent1b=m1('Cent',2), tSup1b=m1('supérieur',2), tVingt1=m1('vingt'), tMonter1=m1('monter');
  const m2=(w,n=1)=>mot('02-inferieur',w,n), tManege2=m2('manège'), tInfe2=m2('inférieure'), tDix2=m2('dix'), tInf2=m2('Inférieur'), tPlus2=m2('plus'), tPetit2=m2('petit');
  const m3=(w,n=1)=>mot('03-entre',w,n), tTrain3=m3('train'), tEntre3=m3('entre'), tCent3=m3('cent'), tTrente3=m3('trente'), tPlus3=m3('Plus'), tCent3c=m3('cent',3), tPlus3b=m3('plus',2), tTrente3b=m3('trente',2), tEntre3b=m3('Entre',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tLeoQ=mq1('Léo'), tDHQ=mq1('dix-huit'), tVingtQ=mq1('vingt');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCent1r=mr1('Cent'), tPlus1r=mr1('plus'), tVingt1r=mr1('vingt'), tInf1r=mr1('inférieur'), tLeo1r=mr1('Léo');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCentQ2=mq2('cent'), tTrenteQ2=mq2('trente'), tAq2=mq2('A'), tVSq2=mq2('vingt-sept'), tBq2=mq2('B'), tQuaranteQ2=mq2('quarante'), tCq2=mq2('C'), tQVQq2=mq2('quatre-vingt-quinze');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tVS2=mr2('vingt-sept'), tCent2b=mr2('cent',2), tPetit2r=mr2('petit'), tCent2c=mr2('cent',3), tTrente2r=mr2('trente'), tEntre2r=mr2('entre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSupA=mA('Supérieur'), tGrandA=mA('grand'), tInfA=mA('Inférieur'), tPetitA=mA('petit'), tCompA=mA('Compris'), tEntreA=mA('entre');
  const finTitre=tA0-.08;

  const Y=cm=>660-(cm-40)*4.6;          /* la toise : 1 cm = 4,6 px, le sol (y = 660) */
  const Yq=cm=>660-(cm-70)*5.5;
  const Yb=cm=>660-(cm-60)*8;           /* la question 1 : la toise de près */           /* la question 2 : un peu plus serré, pour trois enfants */
  function fondFete(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,660,1056,60); guirlandeE(c,0,1056,26,T,16); }
  const enfantH=(c,x,h,k,o={})=>enfantE(c,x,660,h/221,o);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tSupA) ecrire(c,'supérieur à',500,250,66*zoom(T,tSupA,.4),CRAIE.ok,'right');
      if(T>=tGrandA) ecrire(c,'→ plus grand',530,250,66*zoom(T,tGrandA,.4),CRAIE.ok,'left');
      if(T>=tInfA) ecrire(c,'inférieur à',500,400,66*zoom(T,tInfA,.4),'#ff8787','right');
      if(T>=tPetitA) ecrire(c,'→ plus petit',530,400,66*zoom(T,tPetitA,.4),'#ff8787','left');
      if(T>=tCompA) ecrire(c,'compris entre',500,550,66*zoom(T,tCompA,.4),'#ffa94d','right');
      if(T>=tEntreA) ecrire(c,'→ entre les deux',530,550,66*zoom(T,tEntreA,.4),'#ffa94d','left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois enfants, les bornes 100 et 130 */
      fondFete(c,T);
      const bande=T>=r2&&T>=tCent2b?entreE(T,tCent2b,tCent2b+.4):0;
      if(bande>0){ c.fillStyle=`rgba(105,219,124,${.35*bande})`; c.fillRect(20,Yq(130),455,Yq(100)-Yq(130)); }
      const kids=[[95,127,2,tVSq2,'127',tAq2],[275,140,3,tQuaranteQ2,'140',tBq2],[420,95,4,tQVQq2,'95',tCq2]];
      kids.forEach(([x,cm,k,tn,txt,tl],i)=>{ if(T<tl-.3&&T<r2) return; const gagne=i===0&&T>=r2&&T>=tA2;
        enfantH(c,x,660-Yq(cm),k,{lueur:gagne?.9:0,bras:gagne?.5:0,T});
        if(T>=tn) rondNombreE(c,txt,x,Yq(cm)-52,42,{z:zoom(T,tn,.5),coul:gagne?CRAIE.ok:CRAIE.jaune});
        if(T>=tl) ecrire(c,'ABC'[i],x,692,46,gagne?'#2b8a3e':'#1864ab'); });
      for(const [cm,t] of [[100,tCentQ2],[130,tTrenteQ2]]) if(T>=t){ c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([16,10]); c.beginPath(); c.moveTo(20,Yq(cm)); c.lineTo(475,Yq(cm)); c.stroke(); c.setLineDash([]);
        ecrire(c,String(cm),474,Yq(cm)-26,48*zoom(T,t,.4),'#e8590c','right'); }
      if(T>=r2&&T>=tCent2b){ bandeauE(c,240,100,466,96,entreE(T,tCent2b-.2,tCent2b+.1));
        formuleE(c,T,240,100,['100','<','127','<','130'],[tCent2b,tCent2b,tVS2,tPetit2r,tCent2c],60,[CRAIE.blanc,'#ffa94d',CRAIE.ok,'#ffa94d',CRAIE.blanc]); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Léo sous la toise */
      fondFete(c,T);
      toiseEx9E(c,120,Yb,{traits:T>=tVingtQ?[[120,'120','#e03131',100,450]]:[],w:80,de:60,a:135});
      const lu=T>=r1&&T>=tVingt1r;
      enfantH(c,280,660-Yb(118),1,{lueur:lu?.6:0,T});
      if(T>=tDHQ){ c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(160,Yb(118)); c.lineTo(250,Yb(118)); c.stroke();
        rondNombreE(c,'118',405,Yb(118)+60,48,{z:zoom(T,tDHQ,.5),coul:'#74c0fc'}); }
      if(T>=tVingtQ) pancarteEx9E(c,390,80,170,100,{pied:0,z:zoom(T,tVingtQ,.4)});
      if(T>=tVingtQ) ecrire(c,'120',390,82,66*zoom(T,tVingtQ,.4),'#e03131');
      if(T>=r1&&T>=tCent1r){ bandeauE(c,240,540,420,104,entreE(T,tCent1r-.2,tCent1r+.1));
        formuleE(c,T,240,540,['118','<','120'],[tCent1r,tPlus1r,tVingt1r],80,['#74c0fc','#ffa94d','#e03131']); }
      if(T>=r1&&T>=tInf1r) { bandeauE(c,240,640,300,70,1); ecrire(c,'inférieur',240,642,52*zoom(T,tInf1r,.4),'#ffa94d'); }
      tab.maj(); return; }

    fondFete(c,T);
    if(T>=en){ /* le petit train : entre 100 et 130 */
      railsE(c,650,0,1056); locoE(c,80,650,200,T); wagonE(c,300,650,170,'#ffd43b'); wagonE(c,490,650,170,'#69db7c'); wagonE(c,680,650,170,'#74c0fc');
      if(T>=tTrain3-.2){ pancarteEx9E(c,528,110,720,130,{pied:0,z:zoom(T,tTrain3-.2,.4)}); }
      if(T>=tEntre3) ecrire(c,'entre',290,112,66,'#5c3a1e');
      if(T>=tCent3) ecrire(c,'100',460,112,74*zoom(T,tCent3,.4),'#1864ab');
      if(T>=tCent3) ecrire(c,'et',570,112,66,'#5c3a1e');
      if(T>=tTrente3) ecrire(c,'130 cm',730,112,74*zoom(T,tTrente3,.4),'#1864ab');
      const yb=330, xa=200, xb=860;
      if(T>=tCent3c){ c.fillStyle='#8a5a2b'; c.fillRect(xa-10,yb-60,20,120); rondNombreE(c,'100',xa,yb-96,44,{z:zoom(T,tCent3c,.5)}); }
      if(T>=tPlus3) ecrire(c,'plus grand que 100',xa-30,yb+80,50*zoom(T,tPlus3,.4),'#2b8a3e','left');
      if(T>=tTrente3b){ c.fillStyle='#8a5a2b'; c.fillRect(xb-10,yb-60,20,120); rondNombreE(c,'130',xb,yb-96,44,{z:zoom(T,tTrente3b,.5)}); }
      if(T>=tPlus3b) ecrire(c,'plus petit que 130',xb+30,yb+150,50*zoom(T,tPlus3b,.4),'#c92a2a','right');
      if(T>=tEntre3b){ const u=entreE(T,tEntre3b,tEntre3b+.6), m=(xa+xb)/2, L=(xb-xa-60)/2*u;
        c.strokeStyle='#e8590c'; c.lineWidth=8; c.beginPath(); c.moveTo(m-L,yb); c.lineTo(m+L,yb); c.stroke();
        if(u>=1){ c.fillStyle='#e8590c'; for(const [p,d] of [[m-L,-1],[m+L,1]]){ c.beginPath(); c.moveTo(p+d*18,yb); c.lineTo(p-d*8,yb-16); c.lineTo(p-d*8,yb+16); c.closePath(); c.fill(); } }
        ecrire(c,'entre les deux !',m,yb-44,56*zoom(T,tEntre3b,.4),'#e8590c'); }
      tab.maj(); return; }

    if(T>=inf){ /* le manège des petits : inférieure à 110 */
      manegePetitsEx9E(c,290,660,1.3,T);
      if(T>=tManege2) pancarteEx9E(c,780,170,360,170,{pied:470,z:zoom(T,tManege2,.4)});
      if(T>=tInfe2) ecrire(c,'inférieure à',780,135,50,'#5c3a1e');
      if(T>=tDix2) ecrire(c,'110 cm',780,205,66*zoom(T,tDix2,.4),'#e03131');
      if(T>=tInf2) ecrire(c,'inférieur à',790,370,60*zoom(T,tInf2,.4),'#c92a2a');
      if(T>=tPlus2) ecrire(c,'= plus petit que',790,445,60*zoom(T,tPlus2,.4),'#c92a2a');
      if(T>=tPetit2) ecrire(c,'<',790,570,170*zoom(T,tPetit2,.5),'#d9480f');
      tab.maj(); return; }

    if(T>=su){ /* Ti Margo sous la toise : 125 > 120 */
      toiseEx9E(c,200,Y,{traits:[[120,'120','#e03131',180,560]],w:70});
      copainE(c,'margo',350,660,(660-Y(125))/152,T>=tMonter1?.7:0);
      if(T>=tVC1){ c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(235,Y(125)); c.lineTo(330,Y(125)); c.stroke();
        rondNombreE(c,'125',250,Y(125)-60,50,{z:zoom(T,tVC1,.5),coul:'#74c0fc'}); }
      if(T>=tSup1) ecrire(c,'supérieur à',800,120,68*zoom(T,tSup1,.4),'#2b8a3e');
      if(T>=tPlus1) ecrire(c,'= plus grand que',800,210,62*zoom(T,tPlus1,.4),'#2b8a3e');
      if(T>=tCent1b){ bandeauE(c,800,420,420,110,entreE(T,tCent1b-.2,tCent1b+.1));
        formuleE(c,T,800,420,['125','>','120'],[tCent1b,tSup1b,tVingt1],82,['#74c0fc','#ffa94d','#e03131']); }
      if(T>=tMonter1) fuseeE(c,800,570,1.4,T,.8);
      tab.maj(); return; }

    /* la fête : Chloé, le manège des fusées, la pancarte */
    if(T>=tChloe0-.3) foraineEx9E(c,130,660,1.6,{T,tend:T>=tPancarte0?1:0});
    if(T>=tManege0-.3) manegeFuseesEx9E(c,830,660,1.15,T);
    if(T>=tPancarte0) pancarteEx9E(c,450,230,360,180,{pied:350,z:zoom(T,tPancarte0,.4)});
    if(T>=tSup0) ecrire(c,'supérieure à',450,192,54,'#5c3a1e');
    if(T>=tVingt0) ecrire(c,'120 cm',450,268,74*zoom(T,tVingt0,.4),'#e03131');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE('Léo mesure 118 cm.',[tLeoQ,mq1('mesure'),mq1('cent'),mq1('centimètres')])];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const phrase2=[phraseE('Quelle taille est comprise entre 100 et 130 ?',[mq2('Quelle'),mq2('taille'),mq2('est'),mq2('comprise'),mq2('entre'),tCentQ2,mq2('et'),tTrenteQ2,tTrenteQ2])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['supérieur à 120',tqa('A'),tqa('vingt')],['égal à 120',tqa('B'),tqa('vingt',2)],['inférieur à 120',tqa('C'),tqa('vingt',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('118 < 120',[tCent1r,tPlus1r,tVingt1r]),phraseE('Il est inférieur.',[mr1('il'),mr1('est',2),tInf1r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['127',tqb('A'),tqb('vingt-sept')],['140',tqb('B'),tqb('quarante')],['95',tqb('C'),tqb('quatre-vingt-quinze')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('100 < 127 < 130',[tCent2b,tCent2b,tVS2,tPetit2r,tCent2c]),phraseE('Il est bien entre les deux.',[mr2('Il'),mr2('est',2),mr2('bien'),tEntre2r,mr2('les'),mr2('deux')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-superieur')-.4,'Plus grand<br>ou plus petit ?');
  return { clips,FIN,titre:'Le manège de la foraine',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,su,inf,en,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=su&&T>=tMonter1&&T<inf)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
