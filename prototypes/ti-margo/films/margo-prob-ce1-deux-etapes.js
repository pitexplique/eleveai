/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 04 : « Les lapins de l'enclos » (micro ce1_probleme_deux_etapes), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-deux-etapes-short.json.
   26 lapins (rangées de 10), 8 arrivent, puis 12 vont dormir dans le terrier.
   Bonne réponse A (22) : 26 + 8 = 34, puis 34 − 12 = 22 ; B (34) = seulement la première étape.
   Commentaire : un livre de 50 pages, 20 lues lundi, 15 mardi : combien me reste-t-il ? (schéma en barre). Ceinture blanche.
   ============================================================ */

/* Un lapin assis, de profil (centre du corps x, y ; s) */
function lapinOp4E(c,x,y,s=1,{z=1,lueur=0,T=0,k=0,dir=1,coul='#dee2e6'}={}){ if(z<=0) return; c.save(); c.translate(x,y); const e=s*Math.min(1.12,z); c.scale(dir*e,e);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-6,50,46,0,0,7); c.fill(); }
  const b=Math.max(0,Math.sin(T*3+k*1.7))*2;
  c.fillStyle=coul; c.strokeStyle='#868e96'; c.lineWidth=2.5;
  c.beginPath(); c.ellipse(-4,8-b,30,24,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(-34,4-b,9,0,7); c.fillStyle='#fff'; c.fill(); c.stroke(); c.fillStyle=coul;
  for(const [dx,a] of [[14,-.15],[24,.2]]){ c.beginPath(); c.ellipse(16+dx*.3,-34-b,7,20,a,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(22,-14-b,16,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffa8a8'; c.beginPath(); c.arc(37,-12-b,3.5,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(27,-18-b,3.5,0,7); c.fill(); c.restore(); }
/* Le terrier : un trou dans une butte d'herbe */
function terrierOp4E(c,x,yBas,w){ c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(x,yBas,w*.6,w*.32,0,Math.PI,0); c.fill();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(x,yBas-w*.06,w*.25,w*.16,0,Math.PI,0); c.fill(); }
/* Un livre ouvert (centre x, y ; w) */
function livreOp4E(c,x,y,w){ const h=w*.62; c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(x-w/2-8,y-h/2-6,w+16,h+16,10); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; for(const s of [-1,1]){ c.beginPath(); c.roundRect(s<0?x-w/2:x,y-h/2,w/2,h,6); c.fill(); c.stroke(); }
  c.strokeStyle='#ced4da'; for(const s of [-1,1]) for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(x+s*w*.08,y-h/2+k*h/6.5); c.lineTo(x+s*w*.44,y-h/2+k*h/6.5); c.stroke(); } }

FILMS['deux-etapes']=function(outils){
  const DUR={'00-accroche':8.95,'01-question':13.39,'01b-reponse':11.915,'02-commentaire':12.69,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tVingtSix0=m0('vingt-six'), tHuit0=m0('Huit'), tArrivent0=m0('arrivent'), tDouze0=m0('douze'), tDormir0=m0('dormir'), tTerrier0=m0('terrier');
  const mq=w=>mot('01-question',w), tQRestent=mq('restent');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tVingtSix=mr('Vingt-six'), tPlus=mr('plus'), tHuit=mr('huit'), tTrenteQ=mr('trente-quatre'), tTrenteQ2=mr('trente-quatre',2), tMoins=mr('moins'), tDouze=mr('douze'), tVingtD=mr('vingt-deux'), tB=mr('B'), tEtape=mr('étape');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tLivre=mc('livre'), tCinquanteC=mc('cinquante'), tVingtC=mc('vingt'), tLundi=mc('lundi'), tQuinzeC=mc('quinze'), tMardi=mc('mardi'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  /* 34 places en rangées de 10 ; les 26 du début, les 8 qui arrivent (26 à 33) ; les 12 derniers (22 à 33) partent au terrier */
  const X0=80, PAS=99, RY=[215,305,395,485], TX=150, TY=665;
  const place=k=>[X0+(k%10)*PAS,RY[Math.floor(k/10)]];
  const COUL_L=['#dee2e6','#f1f3f5','#e9c46a','#ced4da','#fff'];
  function lapins(c,T){
    for(let k=0;k<34;k++){ const arrive=k>=26, t=arrive?tArrivent0+(k-26)*.12:tVingtSix0+k*.04; if(T<t-(arrive?.9:0)) continue;
      let [x,y]=place(k), al=1, dir=1;
      if(arrive){ const u=entreE(T,t-.9,t+.2); if(u<1){ x=1180+(x-1180)*u; y=y-Math.sin(u*Math.PI)*50; dir=-1; } }
      if(k>=22){ const td=tDormir0+(33-k)*.1, u=entreE(T,td,td+1.1); if(u>0){ if(u>=1) continue; x=x+(TX-x)*u; y=y+(TY-30-y)*u-Math.sin(u*Math.PI)*60; al=1-u*u; dir=-1; } }
      c.globalAlpha=al;
      lapinOp4E(c,x,y,1,{z:arrive?1:(T>=q?1:zoom(T,t,.35)),T,k,dir,coul:COUL_L[k%5],
        lueur:(T>=r&&T>=tVingtD&&k<22?.7:0)}); c.globalAlpha=1; }
  }
  function barreLivre(c,T){ const u=entreE(T,tCinquanteC,tCinquanteC+.6);
    barreE(c,190,250,820,90,{tout:u>=1?'50':null,parts:[[T>=tVingtC?'20':null,20,'rgba(116,192,252,.45)'],[T>=tQuinzeC?'15':null,15,'rgba(177,151,252,.45)'],[T>=tCombienC?'?':null,15,'rgba(255,255,255,.08)']],u,taille:60,qLueur:T>=tCombienC?1:0});
    if(T>=tLundi) ecrire(c,'lundi',190+820*10/50,480,46*zoom(T,tLundi,.4),'#74c0fc');
    if(T>=tMardi) ecrire(c,'mardi',190+820*27.5/50,480,46*zoom(T,tMardi,.4),'#b197fc'); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le livre de 50 pages */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      if(T>=tLivre) livreOp4E(c,400,115,200);
      if(T>=tCinquanteC) barreLivre(c,T);
      if(T>=tCinquanteC) ecrire(c,'50 pages',690,115,64*zoom(T,tCinquanteC,.4),CRAIE.blanc);
      if(T>=tCombienC) ecrire(c,'reste ?',190+820*42.5/50,560,56*zoom(T,tCombienC,.4),CRAIE.jaune);
      tab.maj(); return; }

    /* l'enclos dans l'herbe */
    c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,150,1056,570);
    c.strokeStyle='#a0703c'; c.lineWidth=7; c.beginPath(); c.moveTo(0,160); c.lineTo(1056,160); c.moveTo(0,190); c.lineTo(1056,190); c.stroke();
    c.fillStyle='#8a5a2b'; for(let x=20;x<1056;x+=120) c.fillRect(x-6,140,12,64);
    terrierOp4E(c,TX,TY+40,240);
    lapins(c,T);
    if(T<r){
      if(T>=tVingtSix0) rondNombreE(c,'26',260,72,50,{z:zoom(T,tVingtSix0,.5)});
      if(T>=tHuit0) rondNombreE(c,'+8',528,72,50,{z:zoom(T,tHuit0,.5),coul:CRAIE.ok});
      if(T>=tDouze0){ const zd=zoom(T,tDouze0,.5); rondNombreE(c,'',796,72,50,{z:zd,coul:'#ff8787'}); ecrire(c,'−12',796,76,48*Math.min(1.15,zd),'#ff8787'); }
      if(T>=q&&T>=tQRestent) ecrire(c,'?',620,600,150*zoom(T,tQRestent,.5),'#e67700'); }
    else {
      if(T>=tVingtSix){ bandeauE(c,528,72,640,118,entreE(T,tVingtSix-.2,tVingtSix+.1));
        formuleE(c,T,528,72,['26','+','8','=','34'],[tVingtSix,tPlus,tHuit,tTrenteQ,tTrenteQ],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
        ecrire(c,'1',178,72,52,CRAIE.gris); }
      if(T>=tTrenteQ2){ bandeauE(c,620,612,640,118,entreE(T,tTrenteQ2-.2,tTrenteQ2+.1));
        formuleE(c,T,620,612,['34','−','12','=','22'],[tTrenteQ2,tMoins,tDouze,tVingtD,tVingtD],86,[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]);
        ecrire(c,'2',270,612,52,CRAIE.gris); }
      if(T>=tB) ecrire(c,'B : la 1re étape seulement',620,522,44*zoom(T,tB,.4),'#495057'); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien de lapins restent dans l'enclos ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('26 + 8 = 34',[tVingtSix,tPlus,tHuit,tTrenteQ,tTrenteQ]), rep2=phraseE('34 − 12 = 22',[tTrenteQ2,tMoins,tDouze,tVingtD,tVingtD]);

  poserMiniature(outils,q-.3,'Deux<br>étapes',ardoiseMini([['26 lapins','#ffd43b'],['+ 8'],['− 12']]));
  return { clips,FIN,titre:"Les lapins de l'enclos",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['22',tq('A'),tq('vingt-deux')],['34',tq('B'),tq('trente-quatre')],['46',tq('C'),tq('quarante-six')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1,rep2],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tVingtD?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
