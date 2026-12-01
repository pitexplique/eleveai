/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 02 : « Les numéros du peintre » (micro ce1_entier_lire_ecrire), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-lire-ecrire-paysage.json.
   « six cent trente-cinq » → C D U : 6, 3, 5 → 635 peint ; « quatre cent sept » → 4, 0, 7 : le zéro garde la place.
   Questions : deux cent huit → A (208) ; 570 se lit → B (cinq cent soixante-dix).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Hugo, le peintre : salopette blanche tachée, tee-shirt bleu, casquette, pinceau dans la main droite ; (x, yBas) = les pieds ; ≈ 380 px à s = 1 */
function peintreLe2PE(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-36,-20,32,20,6); c.roundRect(4,-20,32,20,6); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.fillRect(-30,-130,26,112); c.fillRect(4,-130,26,112);
  c.fillStyle='#339af0'; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-40,-210,80,100,10); c.fill(); c.stroke(); c.fillRect(-34,-264,10,56); c.fillRect(24,-264,10,56);
  for(const [dx,dy,r,k] of [[-18,-180,7,'#e03131'],[14,-150,6,'#fcc419'],[-6,-128,5,'#2f9e44'],[-20,-70,6,'#1971c2'],[18,-96,5,'#e03131'],[10,-40,6,'#fcc419']]){ c.fillStyle=k; c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#339af0'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-66,-168); c.stroke();
  const mx=44+32*Math.cos(-.9*a+1.2), my=-246+96*Math.sin(1.2-1.9*a);
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.save(); c.translate(mx,my); c.rotate(-.5); c.fillStyle='#a0703c'; c.fillRect(-5,-60,10,58); c.fillStyle='#adb5bd'; c.fillRect(-8,-74,16,16);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-9,-98,18,26,5); c.fill(); c.restore();
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(-68,-158,13,0,7); c.arc(mx,my,13,0,7); c.fill();
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(0,-302,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-304,4.5,0,7); c.arc(12,-304,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-294,12,.3,2.8); c.stroke();
  c.fillStyle='#7a4a2a'; c.beginPath(); c.arc(0,-310,35,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-318,33,Math.PI,0); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(0,-322,52,10,4); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-8,-334,5,0,7); c.fill();
  c.restore(); }
/* Une porte de couleur avec sa plaque blanche en haut ; renvoie le centre de la plaque {px, py} */
function porteLe2PE(c,x,yBas,w,h,coul,{z=1,lueur=0,plaque=true}={}){ if(z<=0) return {px:x,py:yBas-h*.82}; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#868e96'; c.fillRect(-w/2-16,-h-16,w+32,h+16);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=4; c.beginPath(); c.roundRect(-w*.36,-h*.62,w*.72,h*.24,8); c.roundRect(-w*.36,-h*.32,w*.72,h*.26,8); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(w*.36,-h*.45,w*.05,0,7); c.fill();
  if(plaque){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w*.47,-h*.95,w*.94,h*.26,12); c.fill(); }
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.42,-h*.92,w*.84,h*.2,10); c.fill(); c.stroke(); }
  c.restore(); return {px:x,py:yBas-h*.82}; }
/* Des chiffres peints l'un après l'autre (chacun se dévoile de gauche à droite) : chiffres = [[c, t, coul?], …] ; centre (x, y) */
function peindreLe2PE(c,T,x,y,taille,chiffres,coul='#1864ab'){ const pas=taille*.62, x0=x-pas*(chiffres.length-1)/2;
  chiffres.forEach(([ch,t,k],i)=>{ if(T<t) return; const u=Math.min(1,(T-t)/.35), cx=x0+i*pas;
    c.save(); c.beginPath(); c.rect(cx-pas*.6,y-taille*.7,pas*1.2*u,taille*1.4); c.clip(); ecrire(c,ch,cx,y,taille,k||coul); c.restore(); }); }
/* Le tableau C D U : trois cases ; chiffres = {c:[v,t,coul?], …} ; lu = {c,d,u} lueurs ; (x, y) = le centre de la case D ; noms = les têtes de colonnes */
function cduLe2PE(c,T,x,y,col,{chiffres={},lu={},taille=110,z=1,noms=['C','D','U'],tNoms=[0,0,0]}={}){ if(z<=0) return; const K=['c','d','u'], COL=[CRAIE.r2,CRAIE.r1,CRAIE.r0];
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=lu[k]||0;
    c.fillStyle=l>0?`rgba(255,212,59,${.35*l})`:'rgba(255,255,255,.07)'; c.strokeStyle=COL[i]; c.lineWidth=5; c.beginPath(); c.roundRect(cx-col*.46,y-taille*.75,col*.92,taille*1.5,14); c.fill(); c.stroke();
    if(T>=tNoms[i]) ecrire(c,noms[i],cx,y-taille*1.15,noms[i].length>1?Math.min(taille*.36,col*.2):taille*.45,COL[i]);
    const ch=chiffres[k]; if(ch&&T>=ch[1]) ecrire(c,ch[0],cx,y+taille*.04,taille*Math.min(1.1,zoom(T,ch[1],.4)),ch[2]||CRAIE.blanc); }); }
/* La rue : un mur clair, le trottoir */
function rueLe2PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-40,1300,160); c.fillStyle='#f3d9b1'; c.fillRect(-120,120,1300,570);
  c.strokeStyle='rgba(160,110,60,.18)'; c.lineWidth=3; for(let y=160;y<690;y+=60){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
  c.fillStyle='#adb5bd'; c.fillRect(-120,690,1300,70); c.fillStyle='#868e96'; c.fillRect(-120,690,1300,6); }
/* Une suite de morceaux de texte écrits mot à mot, centrée sur x */
function motsLe2PE(c,T,x,y,parts,ts,taille,cols){ c.font=`800 ${taille}px "Segoe UI"`; const w=parts.map(s=>c.measureText(s).width+taille*.32), L=w.reduce((a,b)=>a+b,0);
  let xx=x-L/2; parts.forEach((s,k)=>{ const cx=xx+w[k]/2; xx+=w[k]; if(T>=ts[k]) ecrire(c,s,cx,y,taille,cols?cols[k]:CRAIE.blanc); }); }

FILMS['lire-ecrire']=function(outils){
  const DUR={'00-accroche':10.265,'01-ecouter':9.41,'02-ecrire':6.385,'03-zero':12.99,'04-question':15.915,'04b-reponse':10.2,
    '05-question':16.865,'05b-reponse':8.21,'06-appris':9.895,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ecouter':1.2,'02-ecrire':1.2,'03-zero':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ec,cr,ze,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;} #carte .choix small{display:block;font-size:34px;opacity:.75;line-height:1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJaide=m0("J'aide"), tHugo0=m0('Hugo'), tSix0=m0('six'), tPorte0=m0('porte'), tComment0=m0('Comment');
  const m1=(w,n=1)=>mot('01-ecouter',w,n), tSix1=m1('Six'), tSix1b=m1('six',2), tTrente1=m1('Trente'), tTrois1=m1('trois'), tCinq1=m1('Cinq'), tCinq1b=m1('cinq',2);
  const m2=(w,n=1)=>mot('02-ecrire',w,n), tSix2=m2('six'), tTrois2=m2('trois'), tCinq2=m2('cinq'), tSix2b=m2('Six',2);
  const m3=(w,n=1)=>mot('03-zero',w,n), tQuatre3=m3('quatre'), tQuatre3b=m3('Quatre',2), tAucune3=m3('aucune'), tSept3b=m3('sept',2), tPas3=m3('Pas'), tZero3=m3('zéro'),
    tPlace3=m3('place'), tQ3c=m3('Quatre',3), tZ3c=m3('zéro',2), tS3c=m3('sept',3);
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ=mq1('deux'), tQuelQ=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tDeux1=mr1('Deux'), tZero1=mr1('zéro'), tHuit1=mr1('huit'), tDeux1b=mr1('deux',2), tZero1b=mr1('zéro',2), tHuit1b=mr1('huit',2),
    tSans1=mr1('Sans'), tZero1c=mr1('zéro',3), t28=mr1('vingt-huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPorteQ2=mq2('porte'), tCinqQ2=mq2('cinq'), tSeptQ2=mq2('sept'), tZeroQ2=mq2('zéro'), tCommentQ2=mq2('Comment');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tCinq2r=mr2('Cinq'), tSept2r=mr2('sept'), tZero2r=mr2('zéro'), tCinq2b=mr2('Cinq',2), t70=mr2('soixante-dix');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCentA=mA('centaines'), tDizA=mA('dizaines'), tUnA=mA('unités'), tVideA=mA('vide'), tPlaceA=mA('place'), tZeroA=mA('zéro');
  const finTitre=tJaide-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : le tableau C D U, une place vide → 0 */
      cduLe2PE(c,T,528,400,280,{taille:150,noms:['centaines','dizaines','unités'],tNoms:[tCentA,tDizA,tUnA],
        chiffres:{d:['0',tZeroA,CRAIE.jaune]},lu:{c:T>=tCentA&&T<tDizA?.8:0,d:(T>=tDizA&&T<tUnA)||(T>=tVideA)?.8:0,u:T>=tUnA&&T<tVideA?.8:0}});
      if(T>=tPlaceA-.3) motsLe2PE(c,T,528,640,['une place vide','→ 0'],[tPlaceA-.3,tZeroA],60,[CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la porte verte où c'est déjà peint, 5 7 0 ; réponse : C D U */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const rep=T>=r2;
      const {px,py}=porteLe2PE(c,240,rep?518:712,250,rep?300:560,'#2f9e44',{z:zoom(T,tPorteQ2-.3,.4),lueur:rep&&T>=tCinq2b?.7:0});
      peindreLe2PE(c,T,px,py,rep?66:100,[['5',tCinqQ2],['7',tSeptQ2],['0',tZeroQ2]]);
      if(!rep&&T>=tCommentQ2) ecrire(c,'?',240,560,150*zoom(T,tCommentQ2,.5),CRAIE.jaune);
      if(rep){ cduLe2PE(c,T,240,122,135,{taille:76,chiffres:{c:['5',tCinq2r],d:['7',tSept2r],u:['0',tZero2r,CRAIE.jaune]},
          lu:{c:T>=tCinq2r&&T<tSept2r?.9:0,d:T>=tSept2r&&T<tZero2r?.9:0,u:T>=tZero2r&&T<tCinq2b?.9:0}});
        if(T>=tCinq2b){ bandeauE(c,240,602,440,150,1); motsLe2PE(c,T,240,565,['cinq cent'],[tCinq2b],56,[CRAIE.ok]); motsLe2PE(c,T,240,637,['soixante-dix'],[t70],56,[CRAIE.ok]); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la porte bleue, « deux cent huit » ; réponse : C D U et 208 peint */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const rep=T>=r1;
      const {px,py}=porteLe2PE(c,240,rep?518:712,250,rep?300:520,'#1c7ed6',{z:zoom(T,q1+.2,.4),lueur:rep&&T>=tDeux1b&&T<tSans1?.7:0});
      if(!rep&&T>=tDeuxQ) bulleE(c,240,80,420,96,240,150,'deux cent huit',46,zoom(T,tDeuxQ,.4));
      if(!rep&&T>=tQuelQ) ecrire(c,'?',px,py,100*zoom(T,tQuelQ,.5),'#e67700');
      if(rep){ cduLe2PE(c,T,240,122,135,{taille:76,chiffres:{c:['2',tDeux1],d:['0',tZero1,CRAIE.jaune],u:['8',tHuit1]},
          lu:{c:T>=tDeux1&&T<tZero1?.9:0,d:T>=tZero1&&T<tHuit1?.9:0,u:T>=tHuit1&&T<tDeux1b?.9:0}});
        peindreLe2PE(c,T,px,py,66,[['2',tDeux1b],['0',tZero1b],['8',tHuit1b]]);
        if(T>=tSans1){ bandeauE(c,240,590,440,96,1); motsLe2PE(c,T,240,592,['sans le 0','→','28 !'],[tSans1,t28,t28],50,[CRAIE.blanc,CRAIE.blanc,'#ff8787']); } }
      tab.maj(); return; }

    rueLe2PE(c);
    if(T>=ze){ /* quatre cent sept : la case des dizaines est vide → 0 */
      peintreLe2PE(c,990,690,.8,{T});
      const {px,py}=porteLe2PE(c,770,690,260,440,'#f08c00',{z:zoom(T,ze,.4),lueur:T>=tQ3c?.6:0});
      bulleE(c,300,72,440,92,300,140,'quatre cent sept',46,zoom(T,tQuatre3,.4));
      c.fillStyle='rgba(31,59,44,.94)'; c.beginPath(); c.roundRect(300-150*1.55,380-180,150*3.1,282,24); c.fill();
      cduLe2PE(c,T,300,380,150,{taille:120,chiffres:{c:['4',tQuatre3b],d:['0',tZero3,CRAIE.jaune],u:['7',tSept3b]},
        lu:{c:T>=tQuatre3b&&T<tAucune3?.8:0,d:(T>=tAucune3&&T<tSept3b)||(T>=tPas3&&T<tQ3c)?(T>=tZero3?.5+.4*Math.sin(T*6):.9):0,u:T>=tSept3b&&T<tPas3?.8:0}});
      if(T>=tPlace3){ bandeauE(c,300,600,520,84,1); motsLe2PE(c,T,300,602,['0','garde la place'],[tZero3,tPlace3],52,[CRAIE.jaune,CRAIE.blanc]); }
      peindreLe2PE(c,T,px,py,88,[['4',tQ3c],['0',tZ3c],['7',tS3c]]);
      tab.maj(); return; }
    if(T>=ec){ /* j'écoute : six cents → 6 dans C ; trente → 3 dans D ; cinq → 5 dans U ; puis je peins 6 3 5 */
      const peint=T>=cr;
      if(!peint){ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); }
      if(peint){ peintreLe2PE(c,990,690,.8,{T}); }
      const {px,py}=peint?porteLe2PE(c,760,690,280,470,'#e64980',{lueur:T>=tSix2b?.7:0}):{px:0,py:0};
      const X=peint?300:528, col=peint?150:250, ty=peint?380:420, tl=peint?120:150;
      [['six cents',tSix1],['trente',tTrente1],['cinq',tCinq1]].forEach(([s,t],i)=>{ if(!peint&&T>=t) ecrire(c,s,X+(i-1)*col,140,60*zoom(T,t,.4),CRAIE.jaune); });
      if(peint){ c.fillStyle='rgba(31,59,44,.94)'; c.beginPath(); c.roundRect(X-col*1.55,ty-tl*1.5,col*3.1,tl*2.35,24); c.fill(); }
      cduLe2PE(c,T,X,ty,col,{taille:tl,chiffres:{c:['6',tSix1b],d:['3',tTrois1],u:['5',tCinq1b]},
        lu:peint?{c:T>=tSix2&&T<tTrois2?.9:0,d:T>=tTrois2&&T<tCinq2?.9:0,u:T>=tCinq2&&T<tSix2b?.9:0}:{c:T>=tSix1&&T<tTrente1?.8:0,d:T>=tTrente1&&T<tCinq1?.8:0,u:T>=tCinq1?.8:0}});
      if(peint){ peindreLe2PE(c,T,px,py,96,[['6',tSix2],['3',tTrois2],['5',tCinq2]]);
        if(T>=tSix2b){ bandeauE(c,300,620,540,84,1); ecrire(c,'six cent trente-cinq',300,622,50*zoom(T,tSix2b,.4),CRAIE.ok); } }
      tab.maj(); return; }

    /* l'accroche : la rue, des portes de couleur, Hugo et la porte sans numéro */
    porteLe2PE(c,1000,690,150,330,'#74c0fc',{plaque:false}); porteLe2PE(c,830,690,150,330,'#ffd43b',{plaque:false});
    const {px,py}=porteLe2PE(c,560,690,280,470,'#e64980',{z:zoom(T,tPorte0-.4,.4)});
    peintreLe2PE(c,170,690,1.05,{z:zoom(T,tHugo0-.3,.4),salut:T>=tHugo0&&T<tHugo0+1.6?1:0,T});
    if(T>=tSix0) bulleE(c,300,80,520,100,220,250,'six cent trente-cinq',46,zoom(T,tSix0,.4));
    if(T>=tComment0) ecrire(c,'?',px,py,110*zoom(T,tComment0,.5),'#e67700');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Quel'); const phrase1=[qa('Quel numéro ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Comment'); const phrase2=[qb('Comment le lire ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['208',tqa('A'),tqa('huit',2)],['28',tqa('B'),tqa('huit',3)],['280',tqa('C'),tqa('zéro',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('2 0 8',[tDeux1b,tZero1b,tHuit1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['cinq cent sept<small>507</small>',tqb('A'),tqb('sept',2)],['cinq cent soixante-dix<small>570</small>',tqb('B'),tqb('soixante-dix')],['cinquante-sept<small>57</small>',tqb('C'),tqb('cinquante-sept')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('cinq cent soixante-dix',[tCinq2b,tCinq2b+.3,t70])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-zero')-.4,'Lire et<br>écrire<br>les nombres');
  return { clips,FIN,titre:'Les numéros du peintre',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ec,cr,ze,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tSix2b&&T<ze)||T>=tS3c?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
