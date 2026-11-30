/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 04 : « Les passagers du bateau » (micro ce2_probleme_deux_etapes), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-deux-etapes-short.json.
   85 passagers ; à l'arrêt, 30 descendent, 15 montent. Bonne réponse B (70) : 85 − 30 = 55, puis 55 + 15 = 70.
   Commentaire : 100 images (10 paquets de 10), j'en donne 20, j'en reçois 40 : combien ? Ceinture blanche.
   ============================================================ */

/* La mer calme et le ciel ; un quai en bois à gauche */
function merQuaiDe4(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(930,110,60,0,7); c.fill();
  c.fillStyle='#4dabf7'; c.fillRect(0,470,1056,250);
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(let k=0;k<9;k++){ const x=(k*140+T*18)%1200-80, y=520+(k%3)*60;
    c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-10,x+60,y); c.stroke(); }
  c.fillStyle='#a0522d'; c.fillRect(0,440,170,34); c.fillStyle='#8a5a2b'; for(const x of [20,130]) c.fillRect(x,474,22,140);
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; for(let x=0;x<170;x+=42){ c.beginPath(); c.moveTo(x,440); c.lineTo(x,474); c.stroke(); } }
/* Le bateau blanc (coque, cabine, hublots) ; des têtes au bastingage (décor) */
function bateauDe4(c,x,yEau,T){ c.save(); c.translate(x,yEau+Math.sin(T*1.4)*4); c.scale(1.22,1.22);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e','#f3c9a0'], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#d9a066','#495057'];
  for(let k=0;k<12;k++){ const hx=-300+k*55, hy=-150; c.fillStyle=['#ff6b6b','#4dabf7','#51cf66','#fcc419','#cc5de8','#ff922b'][k%6];
    c.beginPath(); c.roundRect(hx-17,hy+10,34,40,10); c.fill();
    c.fillStyle=PEAU[k%6]; c.beginPath(); c.arc(hx,hy,17,0,7); c.fill(); c.fillStyle=CHEV[k%6]; c.beginPath(); c.arc(hx,hy-4,18,Math.PI*1.05,Math.PI*1.95); c.fill(); }
  c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-120,-260,250,120,14); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; for(let k=0;k<3;k++){ c.beginPath(); c.roundRect(-100+k*80,-240,60,44,8); c.fill(); }
  c.fillStyle='#c92a2a'; c.fillRect(70,-320,34,64); c.fillStyle='#212529'; c.fillRect(70,-330,34,12);
  c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(-330,-110); c.lineTo(340,-110); c.stroke();
  for(let k=0;k<14;k++){ c.beginPath(); c.moveTo(-325+k*50,-110); c.lineTo(-325+k*50,-80); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(-360,-80); c.lineTo(380,-80); c.lineTo(300,20); c.lineTo(-310,20); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1864ab'; c.fillRect(-330,-12,650,16);
  c.fillStyle='#74c0fc'; c.strokeStyle='#495057'; c.lineWidth=3; for(let k=0;k<6;k++){ c.beginPath(); c.arc(-250+k*100,-42,15,0,7); c.fill(); c.stroke(); }
  c.restore(); }
/* Un paquet de 10 images : trois cartes décalées, une étoile, une bande « 10 » */
function paquetImagesDe4(c,x,y,w,{z=1,coul='#e64980'}={}){ if(z<=0) return; const k=Math.min(1.15,z), h=w*1.3; c.save(); c.translate(x,y); c.scale(k,k);
  for(let i=2;i>=0;i--){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2+i*7,-h/2-i*7,w,h,10); c.fill(); c.stroke(); }
  c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2+8,-h/2+8,w-16,h*.55,6); c.fill();
  c.fillStyle='#fff3bf'; c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?w*.1:w*.22; c.lineTo(Math.cos(a)*r,-h*.2+Math.sin(a)*r); } c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w/2,h*.14,w,h*.22,6); c.fill();
  ecrire(c,'10',0,h*.25,h*.2,'#fff'); c.restore(); }

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe4(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }

FILMS['deux-etapes']=function(outils){
  const DUR={'00-accroche':8.61,'01-question':13.43,'01b-reponse':13.085,'02-commentaire':11.785,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tSur=m0('Sur'), t85=m0('quatre-vingt-cinq'), tTrente0=m0('trente'), tDesc=m0('descendent'), tQuinze0=m0('quinze'), tMontent=m0('montent');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), t85r=mr('Quatre-vingt-cinq'), tMoins=mr('moins'), tTrente=mr('trente'), t55=mr('cinquante-cinq'), t55b=mr('cinquante-cinq',2), tPlus=mr('plus'), tQuinze=mr('quinze'), t70=mr('soixante-dix'), tA=mr('A');
  const mc=w=>mot('02-commentaire',w), tCent=mc('cent'), tVingt=mc('vingt'), tQuarante=mc('quarante'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tSur-.08;

  /* les passagers qui descendent (3 silhouettes) puis qui montent (2) : décor, les nombres sont dans les ronds */
  function passants(c,T){
    for(let i=0;i<3;i++){ const t=tDesc+i*.35, u=entreE(T,t,t+1.8); if(T<t||u>=1) continue;
      enfantE(c,260-(260-30-i*45)*u,440,.7,{k:i,T}); }
    for(let i=0;i<2;i++){ const t=tMontent+i*.35, u=entreE(T,t,t+1.6); if(T<t||u>=1) continue;
      enfantE(c,40+i*50+(260-40)*u,440,.7,{k:i+3,T}); }
  }
  /* commentaire : 2 rangées de 7 places ; 10 paquets au début, 2 donnés, 4 reçus */
  const PX=k=>110+k*134, PY=[292,492];
  function images(c,T){
    for(let rg=0;rg<2;rg++) for(let k=0;k<7;k++){ const ini=k<5, recu=k>=5;
      const t=ini?tCent+(rg*5+k)*.06:tQuarante+((k-5)+rg*2)*.18; if(T<t) continue;
      let x=PX(k), y=PY[rg], al=1;
      if(ini&&rg===1&&k>=3&&T>=tVingt){ const u=entreE(T,tVingt+(k-3)*.2,tVingt+(k-3)*.2+1); y+=u*260; al=1-u; if(al<=0){ croixE(c,PX(k),PY[rg],110,1); continue; } }
      if(recu){ const u=entreE(T,t,t+.8); x=1160+(PX(k)-1160)*u; }
      c.globalAlpha=al; paquetImagesDe4(c,x,y,112,{z:ini?zoom(T,t,.4):1,coul:recu?'#20c997':'#e64980'}); c.globalAlpha=1; }
    if(T>=tCent) pastilleDe4(c,'100',300,110,114,{z:zoom(T,tCent,.5)});
    if(T>=tVingt) pastilleDe4(c,'−20',560,110,114,{z:zoom(T,tVingt,.5),coul:'#ff8787'});
    if(T>=tQuarante) pastilleDe4(c,'+40',820,110,114,{z:zoom(T,tQuarante,.5),coul:CRAIE.ok});
    if(T>=tCombienC) ecrire(c,'?',528,655,120*zoom(T,tCombienC,.5),CRAIE.jaune);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ images(c,T); tab.maj(); return; }
    merQuaiDe4(c,T); bateauDe4(c,590,505,T); passants(c,T);
    if(T<r){
      if(T>=t85) pastilleDe4(c,'85',150,90,106,{z:zoom(T,t85,.5)});
      if(T>=tTrente0) pastilleDe4(c,'−30',355,90,106,{z:zoom(T,tTrente0,.5),coul:'#ff8787'});
      if(T>=tQuinze0) pastilleDe4(c,'+15',560,90,106,{z:zoom(T,tQuinze0,.5),coul:CRAIE.ok});
      if(T>=q&&T>=tQCombien) ecrire(c,'?',900,95,140*zoom(T,tQCombien,.5),'#e67700');
    } else {
      if(T>=t85r){ bandeauE(c,528,110,700,130,entreE(T,t85r-.2,t85r+.1));
        formuleE(c,T,528,110,['85','−','30','=','55'],[t85r,tMoins,tTrente,t55,t55],88,[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]);
        if(T>=tA){ c.strokeStyle=CRAIE.jaune; c.lineWidth=7; c.beginPath(); c.roundRect(170,40,716,140,70); c.stroke(); } }
      if(T>=t55b){ bandeauE(c,528,255,700,130,entreE(T,t55b-.2,t55b+.1));
        formuleE(c,T,528,255,['55','+','15','=','70'],[t55b,tPlus,tQuinze,t70,t70],88,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de passagers maintenant ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('85 − 30 = 55',[t85r,tMoins,tTrente,t55,t55]), rep2=phraseE('55 + 15 = 70',[t55b,tPlus,tQuinze,t70,t70]);

  poserMiniature(outils,q-.3,'Deux<br>étapes',ardoiseMini([['85 passagers','#ffd43b'],['− 30'],['+ 15']]));
  return { clips,FIN,titre:'Les passagers du bateau',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['55',tq('A'),tq('cinquante-cinq')],['70',tq('B'),tq('soixante-dix')],['130',tq('C'),tq('trente')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=t70?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
