/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 03 : « Les croissants de la boulangère » (micro ce1_add_sous_complement), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-terme-manquant-short.json.
   La boulangère doit faire 40 croissants, elle en a fait 26 : 26 + ? = 40 (la barre). Bonne réponse B (14) :
   26 → 30 (4), 30 → 40 (10), 4 + 10 = 14. Commentaire : 63 + ? = 100. Ceinture blanche.
   ============================================================ */
FILMS['terme-manquant']=function(outils){
  const DUR={'00-accroche':8.81,'01-question':13.345,'01b-reponse':10.76,'02-commentaire':7.4,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n);
  const tAide=m0("J'aide"), tBoul=m0('boulangère'), tDoit=m0('doit'), t40=m0('quarante'), tDeja=m0('déjà'), t26=m0('vingt-six');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tDe26=mr('vingt-six'), tA30=mr('trente'), tQuatre=mr('quatre'), tDe30=mr('trente',2), tA40=mr('quarante'), tDix=mr('dix'),
    tQuatre2=mr('Quatre',2), tPlus=mr('plus'), tDix2=mr('dix',2), tQuatorze=mr('quatorze');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t63=mc('soixante-trois'), tPlusC=mc('plus'), tCombienC=mc('combien'), tEgaleC=mc('égale'), tCent=mc('cent'), tDis=mc('Dis-le');
  const finTitre=tAide-.08;
  const BLEU='rgba(51,154,240,.55)', ORANGE='rgba(253,126,20,.55)';

  function barreTP(c,x,y,w,h,{tout=null,a=null,b=null,pa=.5,lueurB=0,z=1}={}){ if(z<=0) return; const t=h*.6, y2=y+h+14, wa=w*pa;
    c.save(); c.globalAlpha=Math.min(1,z); c.lineWidth=6; c.strokeStyle=CRAIE.blanc;
    c.fillStyle='rgba(255,255,255,.1)'; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); c.stroke(); if(tout!=null) ecrire(c,tout,x+w/2,y+h/2+2,t,CRAIE.blanc);
    c.fillStyle=BLEU; c.beginPath(); c.roundRect(x,y2,wa,h,10); c.fill(); c.stroke(); if(a!=null) ecrire(c,a,x+wa/2,y2+h/2+2,t,CRAIE.blanc);
    if(lueurB>0){ c.fillStyle=`rgba(255,212,59,${.4*lueurB})`; c.beginPath(); c.roundRect(x+wa-8,y2-8,w-wa+16,h+16,14); c.fill(); }
    c.fillStyle=ORANGE; c.beginPath(); c.roundRect(x+wa,y2,w-wa,h,10); c.fill(); c.stroke(); if(b!=null) ecrire(c,b,x+wa+(w-wa)/2,y2+h/2+2,t,b==='?'?CRAIE.jaune:CRAIE.ok);
    c.restore(); }
  function bond(c,T,xa,xb,y,t0,t1,lab,tLab,h=70){ if(T<t0) return; const u=entreE(T,t0,t1);
    c.strokeStyle=CRAIE.ok; c.lineWidth=6; c.beginPath(); for(let s=0;s<=24*u;s++){ const v=s/24; c.lineTo(xa+(xb-xa)*v,y-12-h*Math.sin(Math.PI*v)); } c.stroke();
    if(T>=tLab) ecrire(c,lab,(xa+xb)/2,y-h-46,60*zoom(T,tLab,.4),CRAIE.ok); }
  /* la plaque du four : des croissants en rangées */
  function plaque(c,x,yBas,w,n,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-w*.5,w,w*.5,12); c.fill(); c.stroke();
    for(let i=0;i<n;i++) croissantE(c,-w*.32+(i%3)*w*.32,-w*.36+Math.floor(i/3)*w*.2,w*.26); c.restore(); }
  function boite(c,x,y,u){ if(u<=0) return; c.fillStyle=`rgba(33,37,41,${.8*Math.min(1,u)})`; c.beginPath(); c.roundRect(x-165,y-95,330,190,26); c.fill(); }

  const X=v=>690+(v-25)*20;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 63 + ? = 100 */
      if(T>=t63) formuleE(c,T,528,110,['63','+','?','=','100'],[t63,tPlusC,tCombienC,tEgaleC,tCent],110,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      if(T>=t63) barreTP(c,130,260,800,120,{tout:T>=tCent?'100':null,a:'63',b:'?',pa:.63,lueurB:T>=tCombienC?.6:0,z:zoom(T,t63,.4)});
      tab.maj(); return; }

    c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,720); c.fillStyle='#d9a066'; c.fillRect(0,600,1056,120);
    const enQ=T>=q, enRep=T>=r;
    if(T>=tDoit){ plaque(c,150,340,260,6,{z:zoom(T,tDoit,.4)}); boite(c,445,250,zoom(T,tDoit,.4)); ecrire(c,'À faire',445,200,56*zoom(T,tDoit,.4),CRAIE.blanc); }
    if(T>=t40) ecrire(c,'40 croissants',445,295,46*zoom(T,t40,.4),CRAIE.jaune);
    if(T>=tDeja){ plaque(c,150,660,260,6,{z:zoom(T,tDeja,.4)}); boite(c,445,570,zoom(T,tDeja,.4)); ecrire(c,'Déjà faits',445,520,56*zoom(T,tDeja,.4),CRAIE.blanc); }
    if(T>=t26) ecrire(c,'26 croissants',445,615,46*zoom(T,t26,.4),CRAIE.ok);
    if(!enQ) dameE(c,880,600,1.6,{tend:T>=tBoul?.6:0,T,robe:'#f8f9fa'});
    else { c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(640,20,410,690,26); c.fill();
      barreTP(c,665,60,360,90,{tout:'40',a:'26',b:enRep&&T>=tQuatorze?'14':'?',pa:.65,lueurB:!enRep?.6:0,z:zoom(T,q,.4)});
      if(T>=tQCombien) formuleE(c,T,845,330,['26','+','?','=','40'],[tQCombien,tQCombien,tQCombien,tQCombien,tQCombien],56,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      if(enRep&&T>=tDe26){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(680,520); c.lineTo(1020,520); c.stroke();
        [[26,CRAIE.r0,tDe26],[30,CRAIE.blanc,tA30-.1],[40,CRAIE.ok,tA40-.1]].forEach(([v,coul,t])=>{ if(T<t) return; c.beginPath(); c.moveTo(X(v),505); c.lineTo(X(v),535); c.stroke(); ecrire(c,String(v),X(v),570,46,coul); });
        bond(c,T,X(26),X(30),520,tDe26,tA30,'4',tQuatre,50); bond(c,T,X(30),X(40),520,tDe30,tA40,'10',tDix,80); }
      if(enRep&&T>=tQuatre2) formuleE(c,T,845,650,['4','+','10','=','14'],[tQuatre2,tPlus,tDix2,tQuatorze,tQuatorze],56,[CRAIE.ok,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien doit-elle encore en faire ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('26 + 14 = 40',[tQuatorze,tQuatorze,tQuatorze,tQuatorze,tQuatorze]);

  poserMiniature(outils,q-.3,'Combien<br>encore ?',ardoiseMini([['26 + ?','#f8f9fa'],['= 40','#ffd43b']]));
  return { clips,FIN,titre:'Les croissants de la boulangère',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['66',tq('A'),tq('soixante-six')],['14',tq('B'),tq('quatorze')],['24',tq('C'),tq('vingt-quatre')]],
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
      else if(T<com){ T>=tQuatorze?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
