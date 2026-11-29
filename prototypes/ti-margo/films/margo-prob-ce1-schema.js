/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 07 : « Les moutons du berger » (micro ce1_probleme_schema), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-schema-short.json.
   50 moutons, 34 dans le pré, les autres dans la bergerie : barre « 50 », parts « 34 » et « ? ». Bonne réponse B (16) ; 50 − 34 = 16.
   Commentaire : 18 voitures rouges et 21 bleues, une barre vide, « ? » sur le tout. Ceinture blanche.
   ============================================================ */

/* Un mouton de profil (centre x, y = bas des pattes ; L = longueur ≈ 110 px) */
function moutonS7E(c,x,yBas,L=110,{dir=1,z=1,lueur=0,T=0,k=0,saute=0}={}){ if(z<=0) return; const q=Math.min(1.15,z);
  c.save(); c.translate(x,yBas-saute); c.scale(dir*q*L/110,q*L/110);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-45,78,52,0,0,7); c.fill(); }
  c.fillStyle='#343a40'; for(const px of [-30,-14,14,30]) c.fillRect(px-4,-26,8,26);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=2.5;
  for(const [u,v,r] of [[-30,-46,22],[-10,-56,24],[12,-56,23],[30,-46,21],[-20,-32,20],[0,-34,22],[22,-32,20]]){ c.beginPath(); c.arc(u,v,r,0,7); c.fill(); c.stroke(); }
  const b=Math.sin(T*2+k)*3; c.fillStyle='#343a40'; c.beginPath(); c.ellipse(50,-58+b,16,21,.5,0,7); c.fill();
  c.beginPath(); c.ellipse(40,-70+b,9,5,-.5,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(55,-63+b,3.5,0,7); c.fill();
  c.restore(); }
/* La bergerie en pierre (x0 = gauche, yBas, w), porte sombre ouverte */
function bergerieS7E(c,x0,yBas,w,lueur=0){ const h=w*.62;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x0-16,yBas-h-w*.36-16,w+32,h+w*.36+32,20); c.fill(); }
  c.fillStyle='#adb5bd'; c.fillRect(x0,yBas-h,w,h);
  c.strokeStyle='#868e96'; c.lineWidth=3; for(let r=0;r<5;r++) for(let i=0;i<5;i++){ const xx=x0+(i+(r%2)*.5)*w/5, yy=yBas-h+r*h/5;
    c.beginPath(); c.roundRect(Math.max(x0,xx-w/10),yy+3,Math.min(w/5-6,x0+w-xx+w/10),h/5-6,6); c.stroke(); }
  c.fillStyle='#c0392b'; c.beginPath(); c.moveTo(x0-22,yBas-h); c.lineTo(x0+w/2,yBas-h-w*.36); c.lineTo(x0+w+22,yBas-h); c.closePath(); c.fill();
  c.fillStyle='#3b2a1a'; c.beginPath(); c.roundRect(x0+w*.3,yBas-h*.72,w*.4,h*.72,[w*.2,w*.2,0,0]); c.fill(); }
/* Le berger : bâton, chapeau, gilet (centre du bas x, yBas ; ≈ 300 px à s = 1) */
function bergerS7E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(62,0); c.lineTo(62,-270); c.arc(48,-270,14,0,Math.PI,true); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-16,-6,20,9,0,0,7); c.ellipse(16,-6,20,9,0,0,7); c.fill();
  c.fillStyle='#5c4033'; c.fillRect(-26,-140,22,134); c.fillRect(4,-140,22,134);
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-40,-255,80,125,16); c.fill();
  c.fillStyle='#a47148'; c.beginPath(); c.roundRect(-40,-255,24,125,[16,0,0,16]); c.roundRect(16,-255,24,125,[0,16,16,0]); c.fill();
  c.strokeStyle='#c68642'; c.lineWidth=15; c.beginPath(); c.moveTo(-38,-240); c.lineTo(-52,-150); c.moveTo(38,-240); c.lineTo(60,-175); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c68642'; c.fillRect(-9,-272,18,20); c.beginPath(); c.arc(0,-300,34,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-302,4.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-292,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#6b4a2b'; c.beginPath(); c.ellipse(0,-326,58,12,0,0,7); c.fill(); c.beginPath(); c.roundRect(-30,-362,60,40,[14,14,0,0]); c.fill();
  c.restore(); }
/* Le chien de berger, assis de profil (≈ 110 px) */
function chienS7E(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-40,34,40,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(10,-38,16,28,0,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-14); c.quadraticCurveTo(-62,-20,-58+6*Math.sin(T*6),-48); c.stroke(); c.lineCap='butt';
  c.fillStyle='#212529'; c.beginPath(); c.arc(10,-92,26,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(28,-84,14,10,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(40,-86,5,0,7); c.fill(); c.beginPath(); c.moveTo(-6,-110); c.lineTo(-2,-132); c.lineTo(10,-114); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(18,-98,4,0,7); c.fill(); c.restore(); }

FILMS['schema']=function(outils){
  const DUR={'00-accroche':11.055,'01-question':13.16,'01b-reponse':9.735,'02-commentaire':12.06,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tLe=m0('Le'), tCinquante0=m0('cinquante'), tTrente0=m0('Trente-quatre'), tAutres=m0('autres'), tDessin=m0('dessin');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tPoint=mr('point'), tCinquante=mr('Cinquante'), tMoins=mr('moins'), tTrente=mr('trente-quatre'), tSeize=mr('seize'), tBee=mr('Bêê');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tFais=mc('fais'), tDixHuit=mc('Dix-huit'), tVingt=mc('vingt'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tLe-.08;

  /* le pré : 9 moutons qui broutent ; la bergerie : 3 têtes à la porte */
  const PRE=[[345,322],[490,316],[635,326],[770,318],[300,404],[445,410],[590,404],[735,408]];
  function decor(c,T){
    c.save(); c.beginPath(); c.roundRect(40,24,976,400,22); c.clip();
    const g=c.createLinearGradient(0,24,0,250); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(40,24,976,400);
    c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(40,260); c.quadraticCurveTo(400,170,1016,240); c.lineTo(1016,424); c.lineTo(40,424); c.fill();
    c.fillStyle='#51cf66'; c.beginPath(); c.moveTo(40,330); c.quadraticCurveTo(500,270,1016,320); c.lineTo(1016,424); c.lineTo(40,424); c.fill();
    const lueP=(T>=tTrente0&&T<tAutres)?.7:0, lueB=(T>=tAutres&&T<tDessin)||(T>=r&&T>=tSeize&&T<tBee+1)?.7:0;
    bergerieS7E(c,820,330,170,lueB);
    const saut=T>=r&&T>=tBee?Math.abs(Math.sin((T-tBee)*7))*14*(1-entreE(T,tBee+.8,tBee+1.4)):0;
    [[862,322],[905,326],[948,322]].forEach(([x,y],k)=>{ c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x,y-28-saut*(k===1?1:.5),15,19,0,0,7); c.fill();
      c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x,y-50-saut*(k===1?1:.5),13,Math.PI,0); c.fill(); });
    bergerS7E(c,120,410,.95); chienS7E(c,215,410,.9,T);
    PRE.forEach(([x,y],k)=>{ const t=tCinquante0+k*.07; if(T<t) return;
      moutonS7E(c,x,y,128,{dir:k%3?1:-1,z:T>=q?1:zoom(T,t,.4),lueur:lueP,T,k}); });
    c.restore(); }


  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 18 voitures rouges, 21 bleues ; la barre vide, « ? » sur le tout */
      c.save(); c.beginPath(); c.roundRect(40,24,976,400,22); c.clip(); c.fillStyle='#495057'; c.fillRect(40,24,976,400);
      c.fillStyle='#f8f9fa'; for(const x of [100,520,940]) c.fillRect(x-4,60,8,330); c.restore();
      if(T>=tDixHuit){ voitureE(c,310,340,330,'#e03131',{z:zoom(T,tDixHuit,.4)}); rondNombreE(c,'18',310,110,56,{z:zoom(T,tDixHuit,.5),coul:'#ff8787'}); }
      if(T>=tVingt){ voitureE(c,740,340,330,'#1c7ed6',{z:zoom(T,tVingt,.4)}); rondNombreE(c,'21',740,110,56,{z:zoom(T,tVingt,.5),coul:'#74c0fc'}); }
      if(T>=tFais){ const u=entreE(T,tFais,tFais+.8);
        barreE(c,108,450,840,110,{tout:T>=tCombienC?'?':null,parts:[[null,18,'rgba(224,49,49,.45)'],[null,21,'rgba(28,126,214,.45)']],u,qLueur:T>=tCombienC?.6+.4*Math.sin(T*4):0,taille:80}); }
      tab.maj(); return; }

    decor(c,T);
    if(T>=tCinquante0&&T<tDessin) rondNombreE(c,'50',528,80,56,{z:zoom(T,tCinquante0,.5)});
    if(T>=tTrente0&&T<tDessin) rondNombreE(c,'34',300,200,52,{z:zoom(T,tTrente0,.5),coul:'#8ce99a'});
    if(T>=tAutres&&T<tDessin) rondNombreE(c,'?',905,150,52,{z:zoom(T,tAutres,.5)});
    if(T>=tDessin-.3){ const u=entreE(T,tDessin-.3,tDessin+.5), seize=T>=r&&T>=tSeize;
      barreE(c,128,450,800,110,{tout:'50',parts:[['34',34,'rgba(81,207,102,.45)'],[seize?'16':'?',16,'rgba(173,181,189,.4)']],u,
        qLueur:(T>=q&&T<r)||(T>=r&&T>=tPoint&&T<tSeize)?.6+.4*Math.sin(T*4):0,taille:76}); }
    if(T>=r&&T>=tCinquante){ bandeauE(c,528,90,640,130,entreE(T,tCinquante-.2,tCinquante+.1));
      formuleE(c,T,528,90,['50','−','34','=','16'],[tCinquante,tMoins,tTrente,tSeize,tSeize],96,[CRAIE.blanc,CRAIE.blanc,'#8ce99a',CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de moutons dans la bergerie ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('50 − 34 = 16',[tCinquante,tMoins,tTrente,tSeize,tSeize]);

  poserMiniature(outils,q-.3,'Un dessin<br>pour comprendre',ardoiseMini([['50 moutons','#ffd43b'],['34 dans le pré'],['? dans la bergerie']]));
  return { clips,FIN,titre:'Les moutons du berger',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['84',tq('A'),tq('quatre-vingt-quatre')],['16',tq('B'),tq('seize')],['24',tq('C'),tq('vingt-quatre')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tSeize?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
