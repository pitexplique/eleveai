/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 09 : « Le miroir magique » (micro ce1_calcul_doubles_moities), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-doubles-moities-paysage.json.
   Sept bonbons devant le miroir, sept dans le reflet : 7 + 7 = 14, le double de 7. Quatorze bonbons en deux parts égales : 7, la moitié de 14.
   Questions : le double de 12 → C (24 : 10 + 10, 2 + 2) ; 30 cartes partagées entre deux amis → A (15). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un bonbon emballé (papillote) : (x, y) = le centre ; r = le rayon */
function bonbonE_dm(c,x,y,r,coul,{z=1,lueur=0,reflet=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(x,y,r*2.2,r*1.4,0,0,7); c.fill(); }
  c.globalAlpha=reflet?.78:1; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2.5;
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(x+sx*r*.8,y); c.lineTo(x+sx*r*1.75,y-r*.7); c.lineTo(x+sx*r*1.75,y+r*.7); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(x,y,r,r*.82,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-r*.3,y-r*.3,r*.3,r*.18,-.5,0,7); c.fill(); c.globalAlpha=1; }
const BONBONS_DM=['#e03131','#f08c00','#2f9e44','#1c7ed6','#ae3ec9','#e64980','#fab005'];

FILMS['doubles-moities']=function(outils){
  const DUR={'00-accroche':10.015,'01-double':6.2,'02-moitie':10.38,'03-lien':9.11,'04-question':12.01,'04b-reponse':10.05,
    '05-question':16.805,'05b-reponse':8.19,'06-appris':10.085,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-double':1,'02-moitie':1,'03-lien':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,db,mo,li,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDevant=m0('Devant'), tMiroir0=m0('miroir'), t7a=m0('sept'), tDans0=m0('Dans'), t7b=m0('sept',2), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-double',w,n), tS1=m1('Sept'), tP1=m1('plus'), tS1b=m1('sept',2), t14a=m1('quatorze'), tLe1=m1('Le'), tDb1=m1('double'), tDe1=m1('de'), tS1c=m1('sept',3), t14b=m1('quatorze',2);
  const m2=(w,n=1)=>mot('02-moitie',w,n), t14m=m2('quatorze'), tDeux2=m2('deux'), tParts2=m2('parts'), tEgales2=m2('égales'), tS2=m2('sept'),
    tLa2=m2('La'), tMo2=m2('moitié'), tDe2=m2('de'), t14m2=m2('quatorze',2), tS2b=m2('sept',2);
  const m3=(w,n=1)=>mot('03-lien',w,n), tDb3=m3('double'), tMo3=m3('moitié'), tDb3b=m3('double',2), tS3=m3('sept'), t14c=m3('quatorze'), tMo3b=m3('moitié',2), t14d=m3('quatorze',2), tS3b=m3('sept',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tDbQ=mq1('double'), tDeQ=mq1('de'), t12Q=mq1('douze');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), t12a=mr1('Douze'), tP1r=mr1('plus'), t12b=mr1('douze',2),
    tDix=mr1('Dix'), tP2r=mr1('plus',2), tDix2=mr1('dix',2), t20=mr1('vingt'), tDeux=mr1('Deux'), tP3r=mr1('plus',3), tDeux2b=mr1('deux',2), t4=mr1('quatre'), t24=mr1('Vingt-quatre');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ=mq2('Deux'), tAmis=mq2('amis'), t30Q=mq2('trente'), tCartes=mq2('cartes'), tEnQ=mq2('en'), tDeuxQ2=mq2('deux',2), tPartsQ=mq2('parts'), tEgalesQ=mq2('égales'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tMoR=mr2('moitié'), tDeR=mr2('de'), t30r=mr2('trente'), t15r=mr2('quinze'), t15b=mr2('Quinze',2), tPlusR=mr2('plus'), t15c=mr2('quinze',3), t30b=mr2('trente',2);
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tDevant-.08;

  /* le miroir : un grand cadre doré ovale à droite ; la table devant */
  const BY=500, FR=k=>k<4?[120+k*80,470]:[160+(k-4)*80,550], MR=k=>k<4?[660+k*80,380]:[700+(k-4)*80,455];
  function salle(c,T){ c.fillStyle='#3d3355'; c.fillRect(0,0,1056,720);
    c.fillStyle='#7a5230'; c.fillRect(0,BY+30,1056,190); c.fillStyle='#5e3d22'; c.fillRect(0,BY+30,1056,12);
    const u=T>=tMiroir0?Math.min(1,zoom(T,tMiroir0,.4)):0; if(u<=0) return;
    c.save(); c.translate(780,330); c.scale(u,u);
    c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(0,0,250,300,0,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=8; c.stroke();
    const g=c.createLinearGradient(-230,-280,230,280); g.addColorStop(0,'#d0ebff'); g.addColorStop(1,'#74c0fc');
    c.fillStyle=g; c.beginPath(); c.ellipse(0,0,222,272,0,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=10; c.beginPath(); c.moveTo(-150,-120); c.lineTo(-80,-200); c.moveTo(-160,-40); c.lineTo(-40,-190); c.stroke(); c.restore(); }
  /* 7 bonbons devant (à gauche), 7 dans le reflet (dans le miroir) */
  function bonbons7(c,T,{lu=0,luR=0}={}){
    for(let k=0;k<7;k++){ const t=t7a+k*.1, [x,y]=FR(k); if(T>=t) bonbonE_dm(c,x,y,30,BONBONS_DM[k],{z:zoom(T,t,.4),lueur:lu}); }
    for(let k=0;k<7;k++){ const t=t7b+k*.1, [x,y]=MR(k); if(T>=t) bonbonE_dm(c,x,y,28,BONBONS_DM[k],{z:zoom(T,t,.4),lueur:luR,reflet:1}); } }

  /* les 14 bonbons partagés dans deux assiettes */
  function partage(c,T){ const tP=tDeux2, uAss=T>=tP?Math.min(1,zoom(T,tP,.4)):0;
    if(uAss>0){ assietteCraie(c,300,560,370*Math.min(1,uAss)); assietteCraie(c,760,560,370*Math.min(1,uAss)); }
    for(let k=0;k<14;k++){ const x0=528+((k%7)-3)*72, y0=300+Math.floor(k/7)*76;
      const g=k%2, j=Math.floor(k/2), x1=(g?760:300)+(j<4?(j-1.5):(j-5))*70, y1=j<4?530:480;
      const td=tP+.4+k*.1, u=douxE(entreE(T,td,td+.45));
      if(T<t14m) continue;
      bonbonE_dm(c,x0+(x1-x0)*u,y0+(y1-y0)*u-60*Math.sin(Math.PI*u),29,BONBONS_DM[k%7],{z:zoom(T,t14m+(k%7)*.04,.4),lueur:T>=tS2&&T<tLa2?.6:0}); }
    if(T>=t14m&&T<tP+.4) rondNombreE(c,'14',528,180,46,{z:zoom(T,t14m,.5)});
    if(T>=tS2){ rondNombreE(c,'7',300,650,40,{z:zoom(T,tS2,.5),coul:CRAIE.ok}); rondNombreE(c,'7',760,650,40,{z:zoom(T,tS2+.15,.5),coul:CRAIE.ok}); } }

  /* question 1 : 12 bonbons (un dix et deux), puis le reflet */
  function douze(c,T,y,{z0,lDix=0,lDeux=0}){ for(let k=0;k<12;k++){ const t=z0+k*.05; if(T<t) continue;
      const x=k<10?52+(k%5)*64:376+(k-10)*62, yy=k<10?y+Math.floor(k/5)*64:y;
      bonbonE_dm(c,x,yy,25,k<10?'#f08c00':'#1c7ed6',{z:zoom(T,t,.4),lueur:k<10?lDix:lDeux}); } }
  function question1(c,T){ const rep=T>=r1;
    douze(c,T,200,{z0:tDbQ+.1,lDix:rep&&T>=tDix&&T<tDeux?.7:0,lDeux:rep&&T>=tDeux&&T<t24?.7:0});
    if(T>=t12Q) rondNombreE(c,'12',428,274,40,{z:zoom(T,t12Q,.5)});
    if(rep&&T>=t12b){ douze(c,T,370,{z0:t12b,lDix:T>=tDix&&T<tDeux?.7:0,lDeux:T>=tDeux&&T<t24?.7:0}); rondNombreE(c,'12',428,444,40,{z:zoom(T,t12b,.5)}); }
    bandeauE(c,260,80,520,104,rep?1:entreE(T,tDbQ-.2,tDbQ+.1));
    if(!rep||T<t12a) formuleM(c,T,250,80,['double','de','12','=','?'],[tDbQ,tDeQ,t12Q,t12Q+.4,t12Q+.4],54,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    else formuleM(c,T,250,80,['12','+','12','=',T>=t24?'24':'?'],[t12a,tP1r,t12b,t12b,t12b],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,T>=t24?CRAIE.ok:CRAIE.jaune]);
    if(rep&&T>=tDix){ bandeauE(c,250,560,400,84,entreE(T,tDix-.2,tDix+.1)); formuleM(c,T,250,560,['10','+','10','=','20'],[tDix,tP2r,tDix2,t20,t20],58,[CRAIE.r1,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }
    if(rep&&T>=tDeux){ bandeauE(c,250,660,400,84,entreE(T,tDeux-.2,tDeux+.1)); formuleM(c,T,250,660,['2','+','2','=','4'],[tDeux,tP3r,tDeux2b,t4,t4],58,[CRAIE.r0,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); } }

  /* question 2 : deux amis, 30 cartes ; en réponse, deux tas de 15 */
  function tasCartes(c,x,yBas,n,{lueur=0}={}){ for(let k=0;k<n;k++) carteJeuE(c,x+(k%2?3:-3),yBas-k*5,100,{coul:k%2?'#1c7ed6':'#e03131',lueur:k===n-1?lueur:0}); }
  function question2(c,T){ const rep=T>=r2;
    if(T>=tAmis){ enfantE(c,55,640,1.3,{k:1}); enfantE(c,430,640,1.3,{k:2}); }
    if(!rep){ if(T>=t30Q){ tasCartes(c,245,580,Math.min(30,Math.floor((T-t30Q)/.03)+1)); rondNombreE(c,'30',245,290,46,{z:zoom(T,t30Q,.5)}); } }
    else { const u=douxE(entreE(T,tMoR,tMoR+.6));
      tasCartes(c,245+(-70)*u,580,15,{lueur:T>=t15b&&T<t30b+.6?.8:0}); tasCartes(c,245+(70)*u,580,15,{lueur:T>=t15c&&T<t30b+.6?.8:0});
      if(T>=t15r){ rondNombreE(c,'15',175,350,44,{z:zoom(T,t15r,.5),coul:CRAIE.ok}); rondNombreE(c,'15',315,350,44,{z:zoom(T,t15r+.15,.5),coul:CRAIE.ok}); } }
    bandeauE(c,260,80,520,104,rep?1:entreE(T,t30Q-.2,t30Q+.1));
    if(!rep||T<tMoR){ if(T>=t30Q) formuleM(c,T,250,80,['30','en','2','parts','égales'],[t30Q,tEnQ,tDeuxQ2,tPartsQ,tEgalesQ],48,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]); }
    else if(T<t15b) formuleM(c,T,250,80,['moitié','de','30','=','15'],[tMoR,tDeR,t30r,t15r,t15r],52,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    else formuleM(c,T,250,80,['15','+','15','=','30'],[t15b,tPlusR,t15c,t30b,t30b],66,[CRAIE.ok,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.blanc]); }

  /* le lien : double →, ← moitié */
  function lien(c,T){ const fl=(y,sens,u,coul)=>{ if(u<=0) return; const xa=sens>0?300:760, xb=sens>0?760:300, x=xa+(xb-xa)*u;
      c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(xa,y); c.quadraticCurveTo((xa+x)/2,y-sens*90*u,x,y); c.stroke();
      if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(xb,y); c.lineTo(xb-sens*36,y-24); c.lineTo(xb-sens*30,y+20); c.closePath(); c.fill(); } c.lineCap='butt'; };
    fl(300,1,entreE(T,tDb3b,tDb3b+.6),CRAIE.r1); fl(470,-1,entreE(T,tMo3b,tMo3b+.6),CRAIE.r0);
    if(T>=tDb3) ecrire(c,'double',528,170,74*zoom(T,tDb3,.4),CRAIE.r1);
    if(T>=tMo3) ecrire(c,'moitié',528,620,74*zoom(T,tMo3,.4),CRAIE.r0);
    if(T>=tS3) rondNombreE(c,'7',230,385,64,{z:zoom(T,tS3,.5)});
    if(T>=t14c) rondNombreE(c,'14',830,385,64,{z:zoom(T,t14c,.5)});
    if(T>=tS3b) rondNombreE(c,'7',230,385,64,{z:pop(T,tS3b,.6),coul:CRAIE.ok}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[['1.','le double :','un nombre plus lui-même',mA('Le'),mA('un')],['2.','la moitié :','2 parts égales',mA('La'),mA('deux')],['3.','le double et la moitié','vont ensemble',mA('Le',2),mA('vont')]];
      L.forEach(([n,a,b,t,t2],k)=>{ if(T<t) return; const y=160+k*182; ecrire(c,n,84,y,66*zoom(T,t,.4),CRAIE.jaune); ecrire(c,a,128,y,64*zoom(T,t,.12),CRAIE.jaune,'left');
        if(T>=t2) ecrire(c,b,128,y+76,58*zoom(T,t2,.12),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=li){ lien(c,T); tab.maj(); return; }
    if(T>=mo){ c.fillStyle='#3d3355'; c.fillRect(0,0,1056,720); partage(c,T);
      if(T>=tDeux2&&T<tMo2){ bandeauE(c,528,80,600,104,entreE(T,tDeux2-.2,tDeux2+.1)); formuleM(c,T,528,80,['2','parts','égales'],[tDeux2,tParts2,tEgales2],78,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]); }
      if(T>=tMo2){ bandeauE(c,528,80,700,104,1); formuleM(c,T,528,80,['moitié','de','14','=','7'],[tMo2,tDe2,t14m2,tS2b,tS2b],80,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }

    salle(c,T); bonbons7(c,T,{lu:T>=tS1&&T<tP1+.3?.7:0,luR:T>=tS1b&&T<t14a?.7:0});
    if(T>=t7a) rondNombreE(c,'7',240,645,44,{z:zoom(T,t7a,.5)});
    if(T>=t7b) rondNombreE(c,'7',780,645,44,{z:zoom(T,t7b,.5),coul:CRAIE.r0});
    if(T<db){ if(T>=tCombien0) ecrire(c,'?',240,250,130*zoom(T,tCombien0,.5),CRAIE.jaune); }
    else { bandeauE(c,270,80,440,104,entreE(T,tS1-.05,tS1+.1));
      formuleM(c,T,270,80,['7','+','7','=','14'],[tS1,tP1,tS1b,t14a,t14a],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      if(T>=tDb1){ bandeauE(c,270,200,520,96,entreE(T,tDb1-.2,tDb1+.1)); formuleM(c,T,265,200,['double','de','7','=','14'],[tDb1,tDe1,tS1c,t14b,t14b],52,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('Le double de 12 ?',[mq1('Le'),tDbQ,tDeQ,t12Q,t12Q])],pause:pause1,
      choix:[['22',tqa('A'),tqa('vingt-deux')],['14',tqa('B'),tqa('quatorze')],['24',tqa('C'),tqa('vingt-quatre')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('12 + 12 = 24',[t12a,tP1r,t12b,t24,t24])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('30 cartes en 2 parts égales. Combien chacun ?',[t30Q,tCartes,tEnQ,tDeuxQ2,tPartsQ,tEgalesQ,tCombienQ2,mq2('chacun'),mq2('chacun')])],pause:pause2,
      choix:[['15',tqb('A'),tqb('quinze')],['60',tqb('B'),tqb('soixante')],['14',tqb('C'),tqb('quatorze')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('moitié de 30 = 15',[tMoR,tDeR,t30r,t15r,t15r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-double')-.4,'Double<br>et moitié');
  return { clips,FIN,titre:'Le miroir magique',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,db,mo,li,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t14b&&T<mo)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
