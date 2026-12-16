/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 01 : « Les papillons du jardin » (notion « Voir et compter jusqu'à 10 »,
   micros gs_quantite_denombrer / enumerer), 15/12/2026. Voix (« go » du 15/12) : manim/voix/margo-gs-compter-short.json.
   Sept papillons, deux gros et cinq petits, en vrac sur un buisson. Q : combien ? A 8, B 7, C 9 → B.
   Réponse : je touche chaque papillon, il s'envole ; « un, et encore un, ça fait deux… » ; le nombre dans UNE bulle.
   Parents : une main et un doigt, combien ? GRANDS DESSINS (16/12 au soir). Compte à rebours 10 s (plan GS). Ceinture blanche. Rien à lire sauf les chiffres.
   ============================================================ */

FILMS['compter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.125,'01-question':13.935,'01b-reponse':26.85,'02-commentaire':7.635,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBuisson0=m0('buisson'), tPap0=m0('papillons'), tPetits0=m0('petits');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tPapQ=mq('papillons'), tMontreQ=mq('Montre-le');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tGros=mr('gros'), tPetit=mr('petit');
  const NB=['un','deux','trois','quatre','cinq','six','sept'];
  const dits=NB.map((w,k)=>k===0?mr('un'):mr(w)), toucher=dits.map((t,k)=>k===0?t-.55:mr('encore',k));
  const tSeptF=mr('sept',2);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tMainC=mc('main'), tDoigtC=mc('doigt'), tCombienC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tBuisson0-.3;

  /* les papillons, comptés de gauche à droite (un bord, puis on avance) ; deux gros */
  const PAP=[[200,452,80,'#ff922b'],[240,222,122,'#4dabf7'],[388,500,80,'#f06595'],[432,318,80,'#ffd43b'],[566,205,80,'#cc5de8'],[636,452,122,'#ff6b6b'],[826,366,80,'#51cf66']];
  const ZOOMB=c=>{ c.translate(528,430); c.scale(1.3,1.3); c.translate(-528,-430); };
  const XB=528, YB=400, BUL=[950,110];
  const arrivee=k=>tPap0-.4+k*(tPetits0+.3-(tPap0-.4))/6;

  function dessiner(T){ const c=tab.c; tab.effacer(); jardinGS(c,T); if(!window.MINI){ c.fillStyle='#d0ebff'; c.fillRect(895,25,130,130); } /* pas de soleil : il dépassait derrière la bulle et le « ? » */
    if(T>=com){ /* les parents : une main et un doigt — combien ? (la réponse n'est pas montrée) */
      mainLeveeE(c,270,630,3,5,'#e64980');
      if(T>=tDoigtC) mainLeveeE(c,610,630,3,1,'#e64980',{droite:false});
      if(T>=tCombienC) etiquetteME(c,'?',900,230,150,{z:zoom(T,tCombienC,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    c.save(); ZOOMB(c); buissonGS(c,XB,YB);
    if(T>=r){ /* la réponse : je touche, il s'envole, la bulle grandit */
      PAP.forEach(([x,y,s,k],i)=>{ const {u,main}=trajetGS(T,i,toucher,dits);
        if(u>=1) return;
        const px=x+260*u, py=y-(y+160)*u;
        papillonGS(c,px,py,s,k,{bat:u>0?.5+.5*Math.sin(T*22):.2+.2*Math.sin(T*3+i),a:u*.4});
        if(main&&u<.2) mainToucheGS(c,x,y+36,.78); });
      if(T>=tGros){ papillonGS(c,360,350,170,'#4dabf7',{bat:.2+.2*Math.sin(T*3),lueur:1}); }
      if(T>=tPetit){ papillonGS(c,690,370,92,'#ffd43b',{bat:.2+.2*Math.sin(T*3+1),lueur:1}); }
      c.restore();
      const n=nbDitGS(T,dits);
      if(n) bulleNbGS(c,...BUL,n,{r:78,z:zoom(T,dits[n-1],.45),lueur:T>=tSeptF?1:0});
      tab.maj(); return; }
    /* l'accroche et la question : ils arrivent un à un, puis restent posés */
    PAP.forEach(([x,y,s,k],i)=>{ const ta=arrivee(i), u=douxE(entreE(T,ta-1.1,ta));
      if(T<ta-1.1) return;
      const px=x+(1-u)*420, py=y-(1-u)*(y+120);
      papillonGS(c,px,py,s,k,{bat:u<1?.5+.5*Math.sin(T*22):.2+.2*Math.sin(T*3+i)}); });
    c.restore(); tab.maj();
  }

  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const phraseQ=[phraseE('🦋 ?',[tCombienQ,tPapQ])];
  const pauseQ=[phraseE('✋',[tMontreQ])];
  const groupes=[];

  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d0ebff"/><rect y="210" width="330" height="90" fill="#8ce99a"/>`+
    `<circle cx="165" cy="215" r="110" fill="#2f9e44"/>`+
    [[95,150,'#ff922b',30],[180,110,'#4dabf7',48],[245,190,'#ff6b6b',50],[140,225,'#f06595',28]].map(([x,y,k,s])=>`<g transform="translate(${x} ${y})"><ellipse cx="${-s*.45}" cy="${-s*.3}" rx="${s*.5}" ry="${s*.4}" fill="${k}" stroke="#343a40" stroke-width="3"/><ellipse cx="${s*.45}" cy="${-s*.3}" rx="${s*.5}" ry="${s*.4}" fill="${k}" stroke="#343a40" stroke-width="3"/><ellipse cx="${-s*.35}" cy="${s*.3}" rx="${s*.34}" ry="${s*.28}" fill="${k}" stroke="#343a40" stroke-width="3"/><ellipse cx="${s*.35}" cy="${s*.3}" rx="${s*.34}" ry="${s*.28}" fill="${k}" stroke="#343a40" stroke-width="3"/><ellipse rx="${s*.09}" ry="${s*.42}" fill="#343a40"/></g>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Combien de<br>papillons${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les papillons du jardin',ceinture:0,finTitre,groupes,finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[mainsSvgGS(8,92),tq('A'),tq('huit')],[mainsSvgGS(7,92),tq('B'),tq('sept')],[mainsSvgGS(9,92),tq('C'),tq('neuf')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseE('7 🦋',[tSeptF,tSeptF])],suite:[] },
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
      else if(T<com){ T>=tSeptF?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
