/* ============================================================
   Série Ti Margo, calcul CP — SHORT 01 : « Les ballons de la fête » (micro cp_add_sens), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-sens-short.json.
   J'ai 3 ballons, mon ami m'en apporte 5 : combien en tout ? Bonne réponse B (8) ; 3 + 5 = 8.
   Commentaire : 4 escargots sur une feuille, 4 autres arrivent. Ceinture blanche.
   ============================================================ */
FILMS['add-sens']=function(outils){
  const DUR={'00-accroche':6.915,'01-question':11.41,'01b-reponse':7.41,'02-commentaire':11.28,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tPour=m0('Pour'), tFete=m0('fête'), tTrois0=m0('trois'), tAmi=m0('ami'), tCinq0=m0('cinq');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tAjoute=mr("J'ajoute"), tReunis=mr('réunis'), tTrois=mr('Trois'), tPlus=mr('plus'), tCinq=mr('cinq'), tHuit=mr('huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuatreC=mc('quatre'), tFeuille=mc('feuille'), tQuatre2=mc('quatre',2), tArrivent=mc('arrivent'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tPour-.08;

  /* mes 3 ballons (nœud à gauche), les 5 de mon ami (nœud dans sa main, à droite) ; à la réponse, les 5 rejoignent les 3 */
  const COUL=['#ff6b6b','#4dabf7','#fcc419','#51cf66','#cc5de8','#ff922b','#f783ac','#22b8cf'];
  const MOI=[[180,250],[300,210],[420,250]], NOEUD_MOI=[290,560];
  const AMI=[[600,235],[710,200],[820,235],[650,345],[770,345]], NOEUD_AMI=[900+75*1.3,700-129*1.3];
  /* après la réunion : 8 ballons en deux rangées au-dessus de mon nœud */
  const TOUS=[[120,215],[235,190],[350,190],[465,215],[150,345],[265,330],[380,330],[495,345]];
  const R=56;
  function ficelle(c,[x,y],[hx,hy]){ c.strokeStyle='#dee2e6'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+R*1.3); c.quadraticCurveTo((x+hx)/2-20,(y+hy)/2+30,hx,hy); c.stroke(); }
  function noeud(c,[x,y]){ c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }

  function decor(c,T){ c.fillStyle='#3b2f63'; c.fillRect(0,0,1056,720); guirlandeE(c,20,1036,40,T,16);
    c.fillStyle='#5f3dc4'; c.fillRect(0,640,1056,80); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* une grande feuille, 4 escargots ; 4 autres arrivent */
      c.fillStyle='#2b8a3e'; c.strokeStyle='#8ce99a'; c.lineWidth=6; c.beginPath(); c.ellipse(528,480,500,190,-.04,0,7); c.fill(); c.stroke();
      c.strokeStyle='#8ce99a'; c.lineWidth=4; c.beginPath(); c.moveTo(50,500); c.lineTo(1006,460); c.stroke();
      const POS=[[170,440],[380,430],[170,590],[380,580],[640,430],[860,420],[640,580],[860,570]];
      POS.forEach(([x,y],k)=>{ const arrive=k>=4, t=arrive?tQuatre2+(k-4)*.25:tQuatreC+k*.15; if(T<t-(arrive?1.2:0)) return;
        let px=x; if(arrive){ const u=douxE(entreE(T,t-1.2,t+.6)); px=1150+(x-1150)*u; }
        escargotCraie(c,px,y,1.15,'#e8590c',T+k); });
      if(T>=tQuatreC) rondNombreE(c,'4',275,230,64,{z:zoom(T,tQuatreC,.5)});
      if(T>=tQuatre2) rondNombreE(c,'4',750,230,64,{z:zoom(T,tQuatre2,.5),coul:CRAIE.ok});
      if(T>=tCombienC) ecrire(c,'?',528,170,190*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }

    decor(c,T);
    const enRep=T>=r;
    /* l'ami, à droite, qui tient ses 5 ballons */
    const amiX=enRep?1010:900;
    if(T>=tAmi-.6){ const u=douxE(entreE(T,tAmi-.6,tAmi+.4)); enfantE(c,1150+(amiX-1150)*u,700,1.3,{k:1,bras:.55,T}); }
    /* mes 3 ballons */
    if(T>=tTrois0-.1){
      const cible=k=>enRep?TOUS[k]:MOI[k];
      MOI.forEach((p,k)=>{ const z=enRep?1:zoom(T,tTrois0+k*.12,.4); const pos=enRep?sautE(p,TOUS[k],entreE(T,tReunis-.2,tReunis+.6),20):p;
        ficelle(c,pos,NOEUD_MOI); ballonAir(c,pos[0],pos[1],R,COUL[k],z,enRep&&T>=tTrois&&T<tPlus+.3?.7:0); });
      noeud(c,NOEUD_MOI);
      if(!enRep) rondNombreE(c,'3',290,640,52,{z:zoom(T,tTrois0,.5)}); }
    /* ses 5 ballons : ils arrivent avec lui, puis rejoignent les miens */
    if(T>=tAmi-.6){ const u0=douxE(entreE(T,tAmi-.6,tAmi+.4)), dx=(1150-900)*(1-u0);
      AMI.forEach((p,k)=>{ let pos=[p[0]+dx,p[1]], hx=NOEUD_AMI[0]+dx, hy=NOEUD_AMI[1];
        if(enRep){ const u=entreE(T,tAjoute+k*.15,tAjoute+k*.15+.9); pos=sautE(p,TOUS[3+k],u,60); hx=NOEUD_AMI[0]+(NOEUD_MOI[0]-NOEUD_AMI[0])*douxE(u); hy=NOEUD_AMI[1]+(NOEUD_MOI[1]-NOEUD_AMI[1])*douxE(u); }
        ficelle(c,pos,[hx,hy]); ballonAir(c,pos[0],pos[1],R,COUL[3+k],T>=tCinq0||enRep?1:.85,enRep&&T>=tCinq&&T<tHuit+.3?.7:0); });
      if(!enRep&&T>=tCinq0) rondNombreE(c,'5',640,560,52,{z:zoom(T,tCinq0,.5),coul:CRAIE.ok}); }
    if(T>=q&&!enRep&&T>=tQCombien) ecrire(c,'?',470,560,150*zoom(T,tQCombien,.5),CRAIE.jaune);
    if(enRep){
      if(T>=tTrois){ bandeauE(c,528,95,520,140,entreE(T,tTrois-.2,tTrois+.1)); formuleE(c,T,528,95,['3','+','5','=','8'],[tTrois,tPlus,tCinq,tHuit,tHuit],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tHuit) rondNombreE(c,'8',290,640,56,{z:zoom(T,tHuit,.5),coul:CRAIE.ok}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de ballons en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('3 + 5 = 8',[tTrois,tPlus,tCinq,tHuit,tHuit]);

  poserMiniature(outils,q-.3,'Combien<br>de ballons ?',ardoiseMini([['3 + 5','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les ballons de la fête',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['2',tq('A'),tq('deux')],['8',tq('B'),tq('huit')],['5',tq('C'),tq('cinq')]],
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
      else if(T<com){ T>=tHuit?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
