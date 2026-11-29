/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 08 : « Les arbres du forestier » (micro ce1_calcul_faits_multiplicatifs), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-faits-mult-short.json.
   Deux cents arbres de chaque côté du chemin. Combien en tout ? Bonne réponse A (400) : le double de 200, 2 centaines + 2 centaines = 4 centaines.
   Les centaines en PLAQUES de cent. Commentaire : la moitié de 80 (8 barres de dix). Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un arbre (tronc et houppier ronds) : (x, yBas) ; s = l'échelle */
function arbreE_fm(c,x,yBas,s,{teinte=0}={}){ c.fillStyle='#7a4a2a'; c.fillRect(x-9*s,yBas-56*s,18*s,56*s);
  const V=['#2f9e44','#37b24d','#2b8a3e'][teinte%3]; c.fillStyle=V; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3;
  [[0,-96,42],[-28,-70,32],[28,-70,32]].forEach(([dx,dy,r])=>{ c.beginPath(); c.arc(x+dx*s,yBas+dy*s,r*s,0,7); c.fill(); c.stroke(); });
  c.fillStyle='rgba(255,255,255,.12)'; c.beginPath(); c.arc(x-12*s,yBas-108*s,14*s,0,7); c.fill(); }

FILMS['faits-mult']=function(outils){
  const DUR={'00-accroche':5.975,'01-question':12.19,'01b-reponse':9.68,'02-commentaire':6.53,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLe=m0('Le'), tForestier=m0('forestier'), tDeux0=m0('deux'), tChaque=m0('chaque'), tCote=m0('côté'), tChemin=m0('chemin');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDouble=mr('double'), tDe=mr('de'), tDeuxR=mr('deux'),
    tD1=mr('Deux',2), tPlus=mr('plus'), tD2=mr('deux',3), tQuatre=mr('quatre'), tQuatreC=mr('Quatre',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tMoitie=mc('moitié'), tDeC=mc('de'), t80=mc('quatre-vingts'), tDis=mc('Dis-le');
  const finTitre=tLe-.08;
  /* pastille à 3 chiffres : le nombre tient dans le rond */
  function rond3(c,txt,x,y,r,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z);
    c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='rgba(33,37,41,.75)'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    ecrire(c,txt,0,r*.06,r*.88,coul); c.restore(); }

  /* le chemin de forêt, des arbres de chaque côté */
  function foret(c,T){ c.fillStyle='#1b4332'; c.fillRect(0,0,1056,720); c.fillStyle='#74c0fc'; c.fillRect(0,0,1056,150);
    c.fillStyle='#2d6a4f'; c.fillRect(0,150,1056,570);
    c.fillStyle='#d4a373'; c.beginPath(); c.moveTo(488,150); c.lineTo(568,150); c.lineTo(700,720); c.lineTo(356,720); c.closePath(); c.fill();
    const L=[[105,330,1],[265,320,1.05],[115,480,1.25],[300,490,1.3],[105,690,1.55],[300,700,1.6]];
    L.forEach(([x,y,s],k)=>{ const t=tDeux0+k*.08; if(T<t) return; arbreE_fm(c,x,y,s*Math.min(1.1,zoom(T,t,.4)),{teinte:k}); });
    L.forEach(([x,y,s],k)=>{ const t=tCote+k*.08; if(T<t) return; arbreE_fm(c,1056-x,y,s*Math.min(1.1,zoom(T,t,.4)),{teinte:k+1}); });
    if(T>=tDeux0) rond3(c,'200',190,82,60,{z:zoom(T,tDeux0,.5)});
    if(T>=tCote) rond3(c,'200',866,82,60,{z:zoom(T,tCote,.5)}); }

  /* deux plaques de cent, deux fois ; dans la réponse, elles se réunissent : 4 plaques */
  const S=20;
  function plaques(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720); const rep=T>=r;
    const u=rep?douxE(entreE(T,tQuatre-.1,tQuatre+.5)):0;
    const x1=40+(92-40)*u, x2=592+(540-592)*u;
    [[x1,0],[x2,1]].forEach(([x0,g])=>{ const t=q+.2+g*.3;
      materielE(c,x0,520,S,2,0,0,{zp:i=>rep?1:zoom(T,t+i*.12,.4),lp:()=>rep&&T>=[tD1,tD2][g]&&T<tQuatre?.8:(rep&&T>=tQuatre&&T<tQuatreC+.8?.6:0)}); });
    if(u<1){ const a=1-u; c.globalAlpha=a;
      rond3(c,'200',252,250,52,{coul:CRAIE.jaune}); rond3(c,'200',804,250,52,{coul:CRAIE.jaune}); c.globalAlpha=1;
      if(!rep) ecrire(c,'+',528,420,90,CRAIE.blanc); }
    if(rep&&T>=tQuatreC) rond3(c,'400',528,250,56,{z:zoom(T,tQuatreC,.5),coul:CRAIE.ok});
    if(!rep){ if(T>=tQCombien){ bandeauE(c,528,80,200,110,entreE(T,tQCombien-.2,tQCombien+.1)); ecrire(c,'?',528,80,100*zoom(T,tQCombien,.5),CRAIE.jaune); } }
    else {
      if(T>=tDouble){ bandeauE(c,528,80,920,110,entreE(T,tDouble-.2,tDouble+.1));
        formuleM(c,T,528,80,['double','de','200','=','400'],[tDouble,tDe,tDeuxR,tQuatreC,tQuatreC],80,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tD1&&T<tQuatreC){ bandeauE(c,528,672,700,90,entreE(T,tD1-.2,tD1+.1));
        formuleM(c,T,528,672,['2 c','+','2 c','=','4 c'],[tD1,tPlus,tD2,tQuatre,tQuatre],66,[CRAIE.r2,CRAIE.blanc,CRAIE.r2,CRAIE.blanc,CRAIE.ok]); } } }

  /* commentaire : 80 = 8 barres de dix, coupées en deux parts égales */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    if(T>=t80){ costumeE(c,262,600,36,4,0,{zb:i=>zoom(T,t80+i*.08,.4)}); costumeE(c,600,600,36,4,0,{zb:i=>zoom(T,t80+.32+i*.08,.4)});
      rondNombreE(c,'80',528,200,48,{z:zoom(T,t80,.5)}); }
    if(T>=t80+.8){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(528,250); c.lineTo(528,640); c.stroke(); c.setLineDash([]); }
    bandeauE(c,528,80,700,110,entreE(T,tMoitie-.2,tMoitie+.1));
    formuleM(c,T,528,80,['moitié','de','80','=','?'],[tMoitie,tDeC,t80,t80+.4,t80+.4],84,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com) commentaire(c,T); else if(T>=q) plaques(c,T); else foret(c,T);
    tab.maj(); }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'arbres en tout ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];

  poserMiniature(outils,q+1.6,'200 + 200 :<br>combien<br>d\'arbres ?',ardoiseMini([['double','#ffd43b'],['de 200 = ?']]));
  return { clips,FIN,titre:'Les arbres du forestier',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['400',tq('A'),tq('cents')],['202',tq('B'),tq('deux',2)],['40',tq('C'),tq('quarante')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[phraseE('double de 200 = 400',[tDouble,tDe,tDeuxR,tQuatreC,tQuatreC])],suite:[] },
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
      else if(T<com){ T>=tQuatreC?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
