/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 02 : « Les voitures du parking » (micro ce2_probleme_une_etape), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-une-etape-short.json.
   80 voitures (8 rangées de 10), 35 rouges, les autres grises : barre « 80 », parts « 35 » et « ? ». Bonne réponse C (45) ; 80 − 35 = 45.
   Commentaire : 60 oiseaux sur deux arbres, 28 sur le premier ; « ? ». Ceinture blanche.
   ============================================================ */

/* Une voiture vue du dessus (centre x, y ; longueur L) */
function voitureDessusS2E(c,x,y,L,coul,{z=1,lueur=0}={}){ if(z<=0) return; zk(c,x,y,z); const w=L*.5;
  lueurE(c,0,0,L*.65,w*.9,lueur);
  c.fillStyle='#212529'; for(const [u,v] of [[-.3,-.5],[.3,-.5],[-.3,.5],[.3,.5]]) c.fillRect(u*L-L*.09,v*w-4,L*.18,8);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2; c.beginPath(); c.roundRect(-L/2,-w/2,L,w,w*.35); c.fill(); c.stroke();
  c.fillStyle='rgba(208,235,255,.9)'; c.beginPath(); c.roundRect(-L*.12,-w*.36,L*.2,w*.72,4); c.fill(); c.beginPath(); c.roundRect(L*.18,-w*.32,L*.12,w*.64,4); c.fill();
  c.restore(); }
/* Une part sous la barre */
function partS2E(c,x0,L,y,h,txt,coul,{taille=70,qLueur=0}={}){ c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=6;
  c.beginPath(); c.roundRect(x0,y,L,h,8); c.fill(); c.stroke();
  if(txt!=null){ const qq=txt==='?'; if(qq&&qLueur>0){ c.fillStyle=`rgba(255,212,59,${.35*qLueur})`; c.beginPath(); c.arc(x0+L/2,y+h/2,h*.6,0,7); c.fill(); }
    ecrire(c,txt,x0+L/2,y+h/2+taille*.05,taille,qq?CRAIE.jaune:CRAIE.blanc); } }
/* Un arbre rond (centre du bas x, yBas ; s) */
function arbreS2E(c,x,yBas,s=1){ c.fillStyle='#8a5a2b'; c.fillRect(x-16*s,yBas-150*s,32*s,150*s);
  c.fillStyle='#2f9e44'; for(const [u,v,r] of [[-70,-190,80],[70,-190,80],[0,-250,95],[0,-170,80]]){ c.beginPath(); c.arc(x+u*s,yBas+v*s,r*s,0,7); c.fill(); } }

FILMS['une-etape']=function(outils){
  const DUR={'00-accroche':8.4,'01-question':13.135,'01b-reponse':9.18,'02-commentaire':12.19,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tSur=m0('Sur'), tQV0=m0('quatre-vingts'), tRouges0=m0('rouges'), tGrises0=m0('grises'), tTC0=m0('Trente-cinq');
  const tGrisesQ=mot('01-question','grises');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tPart=mr('part'), tEnleve=mr("j'enlève"), tQV=mr('Quatre-vingts'), tMoins=mr('moins'), tTC=mr('trente-cinq'), tQC=mr('quarante-cinq');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tSoixanteC=mc('soixante'), tDeuxC=mc('deux'), tVHC=mc('Vingt-huit'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tSur-.08;
  const brille=T=>.6+.4*Math.sin(T*4);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 60 oiseaux sur deux arbres */
      arbreS2E(c,270,432,1.05); arbreS2E(c,790,432,1.05);
      [[200,190],[330,170],[260,110],[220,260],[340,250]].forEach(([x,y],k)=>{ if(T>=tVHC+k*.06) oiseauE(c,x,y,24,{coul:'#fcc419',T,k,z:zoom(T,tVHC+k*.06,.4)}); });
      [[720,190],[850,170],[780,110],[740,260],[860,250]].forEach(([x,y],k)=>{ if(T>=tCombienC+k*.06) oiseauE(c,x,y,24,{coul:'#74c0fc',T,k:k+5,z:zoom(T,tCombienC+k*.06,.4)}); });
      if(T>=tSoixanteC){ barreE(c,128,460,800,100,{tout:'60',parts:[],taille:70});
        partS2E(c,128,800*28/60,578,100,T>=tVHC?'28':null,'rgba(252,196,25,.35)');
        partS2E(c,128+800*28/60,800*32/60,578,100,T>=tCombienC?'?':null,'rgba(116,192,252,.35)',{qLueur:T>=tCombienC?brille(T):0}); }
      if(T>=tDeuxC){ rondNombreE(c,'1',270,40,30,{z:zoom(T,tDeuxC,.5),coul:CRAIE.blanc}); rondNombreE(c,'2',790,40,30,{z:zoom(T,tDeuxC+.1,.5),coul:CRAIE.blanc}); }
      tab.maj(); return; }

    /* le parking vu d'en haut : 8 rangées de 10 ; à la réponse il rapetisse pour laisser la place au calcul */
    const uP=T>=r?douxE(entreE(T,tQV-.5,tQV)):0, sP=1-.3*uP; c.save(); c.translate(528,24+130*uP); c.scale(sP,sP); c.translate(-528,-24);
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(40,24,976,412,20); c.fill();
    c.strokeStyle='rgba(248,249,250,.6)'; c.lineWidth=2; for(let i=0;i<=10;i++){ const x=96+i*86; c.beginPath(); c.moveTo(x,40); c.lineTo(x,420); c.stroke(); }
    const qc=T>=r&&T>=tQC;
    for(let i=0;i<80;i++){ const t=tQV0+i*.012; if(T<t) continue; const rouge=i<35, x=139+(i%10)*86, y=56+Math.floor(i/10)*47;
      voitureDessusS2E(c,x,y,74,rouge?'#e03131':'#adb5bd',{z:T>=q?1:zoom(T,t,.3),lueur:rouge?(T>=tTC0&&T<q?.6:0):((T>=tGrises0-.2&&T<tTC0)||(T>=tGrisesQ&&T<tGrisesQ+1.2&&T<r)||(qc&&T<tQC+1.5)?.6:0)}); }
    c.restore();
    if(T>=tSur+.2){ const u=entreE(T,tTC0-.2,tTC0+.5);
      if(T>=tQV0) barreE(c,128,452,800,110,{tout:'80',parts:[],taille:76});
      if(T>=tTC0){ partS2E(c,128,800*35/80,580,110,'35','rgba(224,49,49,.45)',{taille:76});
        partS2E(c,128+800*35/80,800*45/80,580,110,qc?'45':'?','rgba(173,181,189,.35)',{taille:76,qLueur:(T>=q&&T<r)||(T>=r&&T>=tPart&&!qc)?brille(T):0}); } }
    if(T>=r&&T>=tQV){ bandeauE(c,528,74,600,116,entreE(T,tQV-.2,tQV+.1));
      formuleE(c,T,528,74,['80','−','35','=','45'],[tQV,tMoins,tTC,tQC,tQC],92,[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de voitures grises ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('80 − 35 = 45',[tQV,tMoins,tTC,tQC,tQC]);

  poserMiniature(outils,q-.3,'Le tout<br>et les parts',ardoiseMini([['80 voitures','#ffd43b'],['35 rouges'],['? grises']]));
  return { clips,FIN,titre:'Les voitures du parking',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['115',tq('A'),tq('quinze')],['55',tq('B'),tq('cinquante-cinq')],['45',tq('C'),tq('quarante-cinq')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tQC?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
