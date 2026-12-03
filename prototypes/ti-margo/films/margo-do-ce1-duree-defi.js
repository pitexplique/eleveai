/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 08 : « Le car de la sortie » (micro ce1_duree_defi), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-duree-defi-short.json.
   Le car part à 6 h 45 (l'horloge de la place), le trajet dure 30 min.
   Bonne réponse B (7 h 15) : la frise passe par l'heure pile, 6 h 45 → 7 h : 15 min, puis 7 h → 7 h 15 : 15 min ;
   « 6 h 75 » est barré : ça n'existe pas. Commentaire : 8 h 30 + 1 h → ? Ceinture blanche.
   ============================================================ */

/* Le petit matin : un ciel rose-orangé, un soleil qui se lève, la route */
function matinDo8E(c,T,{route=true}={}){ const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#fff4e6');
  c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(255,169,77,.85)'; c.beginPath(); c.arc(880,470,90,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(300,520,600,90,0,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,470,1056,90);
  if(!route) return;
  c.fillStyle='#868e96'; c.fillRect(0,560,1056,160); c.fillStyle='#f8f9fa';
  for(let x=-((T*120)%160);x<1056;x+=160) c.fillRect(x,636,90,10); }
/* L'horloge de la place sur son poteau */
function poteauDo8E(c,x,yHaut,yBas){ c.fillStyle='#495057'; c.fillRect(x-12,yHaut,24,yBas-yHaut); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-40,yBas-16,80,20,8); c.fill(); }
/* Le car jaune : (x, yBas) = le milieu du bas, w = longueur ; des têtes d'enfants aux fenêtres ; ro = rotation des roues */
function carDo8E(c,x,yBas,w,{ro=0}={}){ const h=w*.42; c.save(); c.translate(x,yBas);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,0,w*.52,14,0,0,7); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h-18,w,h,[26,40,12,12]); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.fillRect(-w/2,-h*.36-18,w,h*.08);
  const n=5, fw=w*.13; for(let i=0;i<n;i++){ const fx=-w/2+w*.06+i*(fw+w*.04);
    c.fillStyle='#d0ebff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(fx,-h-4,fw,h*.4,8); c.fill(); c.stroke();
    if(i<4){ c.fillStyle=['#e0a370','#8d5524','#f1c27d','#c68642'][i]; c.beginPath(); c.arc(fx+fw/2,-h+h*.26,fw*.24,0,7); c.fill(); } }
  c.fillStyle='#d0ebff'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(w/2-w*.12,-h-4,w*.1,h*.55,[8,30,8,8]); c.fill(); c.stroke();
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(w/2-6,-34,9,0,7); c.fill();
  for(const rx of [-w*.3,w*.3]){ c.save(); c.translate(rx,-14); c.rotate(ro); c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,w*.075,0,7); c.fill();
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(0,0,w*.035,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.035,0); c.lineTo(w*.035,0); c.stroke(); c.restore(); }
  c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo8E(c,parts,x,y,taille,T,coul='#212529'){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['duree-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.93,'01-question':13.92,'01b-reponse':12.91,'02-commentaire':10.515,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} #carte .q{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCar0=m0('car'), tSix0=m0('six'), tQc0=m0('quarante-cinq'), tTrajet0=m0('trajet'), tTrente0=m0('trente');
  const mq=(w,n=1)=>mot('01-question',w,n), tArrQ=mq('arrive-t-on');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tSixR=mr('six'), tSeptR=mr('sept'), tQuinzeR=mr('quinze'), tResteR=mr('reste'), tQuinze2R=mr('quinze',2), tSept2R=mr('sept',2), tSix2R=mr('Six',2), tExisteR=mr('n\'existe');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tVisiteC=mc('visite'), tHuitC=mc('huit'), tDureC=mc('dure'), tUneC=mc('une'), tFinitC=mc('finit-elle'), tDis=mc('Dis-le');
  const finTitre=tCar0-.5;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const h=(H,M)=>M?`${H}${NBSP}h${NBSP}${M}`:`${H}${NBSP}h`, mn=n=>`${n}${NBSP}min`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la visite commence à 8 h 30 et dure 1 h */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,58,66*zoom(T,tToiC,.4),ROSE);
      horlogeDO(c,250,400,180,{h:8,m:30,z:zoom(T,com+.1,.4)});
      if(T>=tVisiteC) etiquetteME(c,`visite${NBSP}: ${T>=tHuitC?h(8,30):'…'}`,750,250,54,{z:zoom(T,tVisiteC,.45),coul:BLEU});
      if(T>=tDureC) etiquetteME(c,`durée${NBSP}: ${T>=tUneC?h(1):'…'}`,750,390,54,{z:zoom(T,tDureC,.45),coul:'#2b8a3e'});
      if(T>=tFinitC) etiquetteME(c,`fin${NBSP}?`,750,530,62,{z:zoom(T,tFinitC,.45),coul:ORANGE,lueur:1});
      tab.maj(); return; }

    if(T>=r){ /* la réponse : la frise passe par 7 h */
      c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
      const bA=entreE(T,tQuinzeR-.6,tQuinzeR), bB=entreE(T,tQuinze2R-.6,tQuinze2R);
      friseDO(c,60,1000,380,{taille:52,
        marques:[{x:150,txt:h(6,45),z:zoom(T,tSixR,.4)},{x:520,txt:h(7),z:zoom(T,tSeptR,.4),lueur:T>=tSeptR&&T<tResteR?1:0},{x:890,txt:h(7,15),z:zoom(T,tSept2R,.4),lueur:T>=tSept2R?1:0}],
        bonds:[{a:150,b:520,txt:mn(15),u:bA},{a:520,b:890,txt:mn(15),u:bB,coul:'#2b8a3e'}]});
      if(T>=tSix2R){ const z=zoom(T,tSix2R,.4); ecrire(c,h(6,75),528,600,80*z,'#868e96');
        if(T>=tExisteR){ const u=entreE(T,tExisteR,tExisteR+.5); c.strokeStyle='#e03131'; c.lineWidth=12; c.lineCap='round';
          c.beginPath(); c.moveTo(370,640); c.lineTo(370+316*u,640-80*u); c.stroke(); } }
      tab.maj(); return; }

    /* le matin : l'horloge de la place, le car */
    matinDo8E(c,T);
    poteauDo8E(c,215,390,590);
    horlogeDO(c,215,225,155,{h:6,m:45,nombres:'tous'});
    if(T>=tQc0) etiquetteME(c,h(6,45),215,455,56,{z:zoom(T,tQc0,.45),coul:BLEU});
    const dx=T>=q?Math.min(1,(T-q)/6)*-80:0;
    if(T>=tCar0-.3) carDo8E(c,730+dx,640,520,{ro:T>=q?T*3:0});
    if(T>=tTrajet0) etiquetteME(c,`trajet${NBSP}: ${T>=tTrente0?mn(30):'…'}`,720,95,54,{z:zoom(T,tTrajet0,.45),coul:'#2b8a3e'});
    if(T>=q&&T>=tArrQ) rondNombreE(c,'?',720,220,56,{z:zoom(T,tArrQ,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('À quelle heure'),qd('arrive-t-on ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const N=NBSP, rep=[phraseE(`De 6${N}h${N}45 à 7${N}h${N}:`,[mr('De'),tSixR,mr('à'),tSeptR]),phraseE(`15${N}min.`,[tQuinzeR]),
    phraseE(`Il en reste 15${N}:`,[mr('Il'),mr('en'),tResteR,tQuinze2R]),phraseE(`7${N}h${N}15${N}!`,[tSept2R]),
    phraseE(`6${N}h${N}75,`,[tSix2R]),phraseE(`ça n'existe pas${N}!`,[mr('ça'),tExisteR,mr('pas')])];

  const miniC=ardoiseMini([[`6 h 45`],[`+ 30 min`,'#ffd43b']]);
  poserMiniature(outils,q-.3,'À quelle heure<br>arrive-t-on&nbsp;?',miniC);
  return { clips,FIN,titre:'Le car de la sortie',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[h(7,45),tq('A'),tq('quarante-cinq')],[h(7,15),tq('B'),tq('quinze')],[h(6,75),tq('C'),tq('soixante-quinze')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tSept2R?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
