/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 02 : « Les perles du bracelet » (micro ce1_soustraction_posee), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-sous-posee-short.json.
   Ma boîte a 70 perles, j'en prends 23 pour un bracelet : 70 − 23 posée, 7 barres de dix. Bonne réponse C (47) :
   0 − 3 impossible, je casse une dizaine ; 10 − 3 = 7, 6 − 2 = 4. Commentaire : 90 − 34. Ceinture blanche.
   ============================================================ */
FILMS['sous-posee']=function(outils){
  const DUR={'00-accroche':7.17,'01-question':12.81,'01b-reponse':12.155,'02-commentaire':7.025,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tBoite=m0('boîte'), t70=m0('soixante-dix'), tPrends=m0('prends'), t23=m0('vingt-trois'), tBracelet=m0('bracelet');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tZero=mr('Zéro'), tMoins=mr('moins'), tTrois=mr('trois'), tCasse=mr('casse'), tDix=mr('Dix'), tMoins2=mr('moins',2), tTrois2=mr('trois',2), tSept=mr('sept'),
    tSix=mr('Six'), tMoins3=mr('moins',3), tDeux=mr('deux'), tQuatre=mr('quatre'), tQS=mr('Quarante-sept');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQVD=mc('quatre-vingt-dix'), tTQ=mc('trente-quatre'), tDis=mc('Dis-le');
  const finTitre=tBoite-.08;
  const PERLES=['#e64980','#4dabf7','#fcc419','#51cf66','#be4bdb','#ff922b'];

  /* une boîte ouverte pleine de perles : (x, yBas) ; w = la largeur */
  function boitePerles(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*.42;
    c.fillStyle='#862e9c'; c.beginPath(); c.roundRect(-w/2,-h,w,h,14); c.fill();
    for(let i=0;i<24;i++){ const px=-w*.42+(i%8)*w*.12, py=-h*.78+Math.floor(i/8)*h*.26; perleE(c,px,py,w*.05,PERLES[(i*5)%6]); }
    c.fillStyle='#ae3ec9'; c.beginPath(); c.roundRect(-w/2-6,-h*.3,w+12,h*.3+4,10); c.fill(); c.restore(); }
  /* le bracelet : un fil rond avec ses perles : (x, y) = le centre */
  function bracelet(c,x,y,R,{z=1,n=16}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,R*k,R*.62*k,0,0,7); c.stroke();
    for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; perleE(c,x+Math.cos(a)*R*k,y+Math.sin(a)*R*.62*k,R*.13*k,PERLES[i%6]); } }
  function boite(c,x,y,u){ if(u<=0) return; c.fillStyle=`rgba(33,37,41,${.8*Math.min(1,u)})`; c.beginPath(); c.roundRect(x-165,y-95,330,190,26); c.fill(); }
  /* le matériel : b barres et u cubes ; à tc la dernière barre se casse en 10 cubes */
  function matCasse(c,T,x0,yBas,s,b,u,tc,t0){ const casse=tc!=null&&T>=tc;
    if(!casse){ costumeE(c,x0,yBas,s,b,u,{ligne:5,zb:i=>zoom(T,t0+i*.08,.4)}); return; }
    const rr=costumeE(c,x0,yBas,s,b-1,u+10,{ligne:5,lu:i=>i>=u&&T<tc+1.6?.8:0,zu:i=>i<u?1:zoom(T,tc+.25+(i-u)*.05,.35)});
    const v=1-Math.min(1,(T-tc)/.5); if(v>0){ c.save(); c.globalAlpha=v; barreDixE(c,rr.xb[rr.xb.length-1]+s*1.35,yBas,s,1,1); c.restore(); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 90 − 34, posée */
      if(T>=tQVD) poseeCe1(c,T,620,250,90,34,{taille:140,signe:'−',z:zoom(T,tQVD,.4)});
      if(T>=tTQ+.3) ecrire(c,'?',540,590,150*zoom(T,tTQ+.3,.5),CRAIE.jaune);
      tab.maj(); return; }

    c.fillStyle='#e7c9a9'; c.fillRect(0,0,1056,720); c.strokeStyle='rgba(122,74,42,.25)'; c.lineWidth=4; for(let y=80;y<720;y+=120){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y+10); c.stroke(); }
    const enQ=T>=q, enRep=T>=r;
    if(T>=tBoite){ boitePerles(c,140,330,220,{z:zoom(T,tBoite,.4)}); boite(c,445,250,zoom(T,tBoite,.4)); ecrire(c,'Ma boîte',445,200,56*zoom(T,tBoite,.4),CRAIE.blanc); }
    if(T>=t70) ecrire(c,'70 perles',445,295,70*zoom(T,t70,.4),CRAIE.jaune);
    if(T>=tPrends){ bracelet(c,160,560,110,{z:zoom(T,tBracelet,.4)}); boite(c,445,570,zoom(T,tPrends,.4)); ecrire(c,"J'en prends",445,520,52*zoom(T,tPrends,.4),CRAIE.blanc); }
    if(T>=t23) ecrire(c,'23 perles',445,615,70*zoom(T,t23,.4),CRAIE.ok);
    if(!enQ){ if(T>=tBoite) for(let i=0;i<14;i++) perleE(c,700+(i%5)*70,250+Math.floor(i/5)*80+Math.sin(T*2+i)*6,22,PERLES[i%6]); }
    else { c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(640,20,410,690,26); c.fill();
      const lu=enRep&&T>=tZero&&T<tSix?1:0, ld=enRep&&T>=tSix&&T<tQS+1?1:0;
      poseeCe1(c,T,900,200,70,23,{taille:120,signe:'−',res:enRep?47:null,tRes:[tSept,tQuatre,0],casse:enRep?{col:'d',t:tCasse,nouveau:'6',unites:'10'}:null,lueurs:{u:lu,d:ld},z:zoom(T,q,.4)});
      if(!enRep&&T>=tQCombien) ecrire(c,'?',820,560,120*zoom(T,tQCombien,.5),CRAIE.jaune);
      if(!enRep||T<tDix) matCasse(c,T,668,705,13,7,0,enRep?tCasse:null,q);
      else if(T<tSix) formuleE(c,T,845,640,['10','−','3','=','7'],[tDix,tMoins2,tTrois2,tSept,tSept],56,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      else if(T<tQS) formuleE(c,T,845,640,['6','−','2','=','4'],[tSix,tMoins3,tDeux,tQuatre,tQuatre],56,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      else ecrire(c,'47 perles',845,640,62*zoom(T,tQS,.4),CRAIE.ok);
      if(enRep&&T>=tZero&&T<tCasse+.3) formuleE(c,T,845,500,['0','−','3','?'],[tZero,tMoins,tTrois,tTrois],60,[CRAIE.faux,CRAIE.faux,CRAIE.faux,CRAIE.faux]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de perles restent dans la boîte ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('70 − 23 = 47',[tQS,tQS,tQS,tQS,tQS]);

  poserMiniature(outils,q-.3,'Combien<br>de perles ?',ardoiseMini([['  70','#f8f9fa'],['− 23','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les perles du bracelet',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['53',tq('A'),tq('cinquante-trois')],['57',tq('B'),tq('cinquante-sept')],['47',tq('C'),tq('quarante-sept')]],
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
      else if(T<com){ T>=tQS?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
