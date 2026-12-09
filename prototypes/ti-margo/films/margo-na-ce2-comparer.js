/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 04 : « Les deux stades »
   (micro ce2_entier_comparer), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-comparer-short.json.
   Le stade rouge : 7 980 places ; le bleu : 8 012. Le plus de places : A le stade bleu, B le stade rouge, C autant → A.
   Réponse : en colonnes, 8 et 7 aux milliers ; le 8 s'éclaire ; « 8 012 > 7 980 » ; le stade bleu s'éclaire.
   Commentaire : quel signe entre 3 000 et 2 999 ? Ceinture blanche. Dessins propres à l'épisode (suffixe Na04).
   ============================================================ */

/* Un stade vu de trois quarts : (x, yBas), w ; coul = ses tribunes ; panneau (txt) au-dessus ; lueur */
function stadeNa04(c,x,yBas,w,coul,{txt='',tz=1,lueur=0,tt=52}={}){ c.save(); c.translate(x,yBas); const h=w*.42;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-h/2,w*.62,h*.8,0,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.ellipse(0,-h/2,w/2,h/2,0,0,7); c.fill(); c.fillRect(-w/2,-h/2,w,h*.35); c.beginPath(); c.ellipse(0,-h/2+h*.35,w/2,h/2,0,0,Math.PI); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,-h/2+h*.35,w/2,h/2,0,0,Math.PI); c.fill();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(0,-h/2,w*.36,h*.3,0,0,7); c.fill();
  c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-h/2-h*.3); c.lineTo(0,-h/2+h*.3); c.stroke(); c.beginPath(); c.arc(0,-h/2,h*.1,0,7); c.stroke();
  /* le panneau */
  c.fillStyle='#495057'; c.fillRect(-6,-h-90,12,90);
  if(txt&&tz>0){ c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=7; c.beginPath(); c.roundRect(-w*.44,-h-210,w*.88,130,16); c.fill(); c.stroke();
    ecrire(c,txt,0,-h-168,tt*tz,'#212529'); ecrire(c,'places',0,-h-112,36*tz,'#495057'); }
  c.restore(); }
function paysageNa04(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,420,1056,300);
  c.fillStyle='#ced4da'; c.fillRect(0,560,1056,40); }

FILMS['comparer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.15,'01-question':13.33,'01b-reponse':9.005,'02-commentaire':7.69,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:90px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tIl0=m0('Il'), tStades0=m0('stades'), tRouge0=m0('rouge'), tSept0=m0('sept'), tBleu0=m0('bleu'), tHuit0=m0('huit');
  const mq=(w,n=1)=>mot('01-question',w,n), tPlacesQ=mq('places');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tHuit=mr('Huit'), tHuit2=mr('huit',2), tSept=mr('sept'), tSept2=mr('sept',2), tGagne=mr('gagne'), tBleu=mr('bleu');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tSigneC=mc('signe'), tTroisC=mc('trois'), tDeuxC=mc('deux');
  const finTitre=tIl0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', ROUGE='#e03131', BLEU='#1c7ed6';
  const N1='7'+NBSP+'980', N2='8'+NBSP+'012';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 3 000 … 2 999 */
      paysageNa04(c); c.fillStyle='rgba(31,59,44,.95)'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,110,70*zoom(T,tToiC,.4),CRAIE.jaune);
      if(T>=tTroisC) ecrire(c,'3'+NBSP+'000',250,380,130*zoom(T,tTroisC,.4),CRAIE.blanc);
      if(T>=tSigneC){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.setLineDash([12,10]); c.strokeRect(470,310,120,140); c.setLineDash([]); ecrire(c,'?',530,382,110*zoom(T,tSigneC,.4),CRAIE.jaune); }
      if(T>=tDeuxC) ecrire(c,'2'+NBSP+'999',810,380,130*zoom(T,tDeuxC,.4),CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q){ /* la question : les deux stades et leurs panneaux ; la réponse : en colonnes, 8 milliers contre 7 */
      const enR=T>=r; paysageNa04(c);
      if(!enR){ stadeNa04(c,280,640,440,ROUGE,{txt:N1}); stadeNa04(c,780,640,440,BLEU,{txt:N2});
        if(T>=tPlacesQ) etiquetteME(c,`le plus de places${NBSP}?`,528,70,52,{z:zoom(T,tPlacesQ,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(20,20,1016,440,26); c.fill();
      const X=[350,500,615,730], lig=[[N2.replace(NBSP,''),135,BLEU,tHuit],[N1.replace(NBSP,''),268,ROUGE,tSept]];
      ecrire(c,'M',X[0],52,40,CRAIE.r3);
      lig.forEach(([s,y,col,t],i)=>{ if(T<t) return; c.fillStyle=col; c.beginPath(); c.arc(130,y,34,0,7); c.fill();
        const lm=i===0?(T>=tHuit2?1:0):(T>=tSept2?.5:0);
        if(lm>0){ c.fillStyle=`rgba(255,212,59,${.55*lm})`; c.beginPath(); c.roundRect(X[0]-50,y-68,100,136,14); c.fill(); }
        for(let k=0;k<4;k++) ecrire(c,s[k],X[k],y+4,120*zoom(T,t,.4),k===0?(i===0&&T>=tHuit2?CRAIE.ok:CRAIE.blanc):CRAIE.blanc); });
      if(T>=tHuit2) ecrire(c,'8 milliers',905,135,48,CRAIE.ok);
      if(T>=tSept2) ecrire(c,'7 milliers',905,268,48,CRAIE.faux);
      if(T>=tGagne){ etiquetteME(c,N2+' > '+N1,528,392,62,{z:zoom(T,tGagne,.45),coul:'#212529',lueur:1}); }
      stadeNa04(c,280,700,300,ROUGE,{}); stadeNa04(c,780,700,300,BLEU,{lueur:T>=tBleu?1:0});
      tab.maj(); return; }

    /* l'accroche : deux stades, le rouge et le bleu, et leurs panneaux */
    paysageNa04(c);
    if(T>=tStades0){ stadeNa04(c,280,640,440,ROUGE,{txt:T>=tSept0?N1:'',tz:zoom(T,tSept0,.4),lueur:T>=tRouge0&&T<tBleu0?.6:0});
      stadeNa04(c,780,640,440,BLEU,{txt:T>=tHuit0?N2:'',tz:zoom(T,tHuit0,.4),lueur:T>=tBleu0?.6:0}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel stade a'),qd(`le plus de places${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[phraseE(N2,[tHuit]),rd.saute(3)&&rd('a huit milliers${NBSP};'.replace('${NBSP}',NBSP)),phraseE(N1,[tSept]),rd.saute(5)&&rd(`n'en a que sept.`),rd(`Le stade bleu gagne${NBSP}!`)];

  poserMiniature(outils,q-.3,'Quel stade<br>gagne&nbsp;?',ardoiseMini([['7 980','#ffd43b'],['ou 8 012 ?','#ffd43b']]));
  return { clips,FIN,titre:'Les deux stades',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le stade bleu',tq('A'),tq('bleu')],['le stade rouge',tq('B'),tq('rouge')],['autant',tq('C'),tq('autant')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tGagne?g.fier():g.montre(); }
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
