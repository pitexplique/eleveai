/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 10 : « Le chocolat partagé » (micro ce1_fraction_comparer_unitaires), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-plus-on-partage-short.json.
   Deux tablettes PAREILLES : l'une pour 4 enfants (4 morceaux égaux), l'autre pour 6 enfants (6 morceaux égaux).
   Dans quel groupe ai-je le plus gros morceau ? Bonne réponse C (avec quatre enfants) : un quart est plus grand qu'un sixième.
   Commentaire : un cinquième ou un dixième, lequel est le plus grand ? Fractions EMPILÉES (fractionE). Ceinture blanche.
   ============================================================ */

FILMS['plus-on-partage']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.115,'01-question':13.92,'01b-reponse':7.73,'02-commentaire':8.12,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTab0=m0('tablette'), tQuatre0=m0('quatre'), tMeme0=m0('même'), tSix0=m0('six');
  const mq=(w,n=1)=>mot('01-question',w,n), tGros=mq('gros');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tUn=mr('Un'), tQuart=mr('quart'), tGrand=mr('grand'), tSixieme=mr('sixième'), tMoins=mr('Moins'), tGrosR=mr('gros');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tUnC=mc('un'), tCinqC=mc('cinquième'), tUnC2=mc('un',2), tDixC=mc('dixième'), tLequel=mc('lequel'), tDis=mc('Dis-le');
  const finTitre=tTab0-.3;

  const L4=255, L6=805, TY=265, TW=360, TH=290;
  const CHOC={fond:'#8d5524',bord:'#3b1f0b',coul:'#ffd8a8'};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un cinquième ou un dixième */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,70,80*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tUnC){ bandePartsE(c,290,280,400,130,5,1,{z:zoom(T,tUnC,.45),coul:'#4dabf7'}); fractionE(c,1,T>=tCinqC?5:null,290,510,90,{coul:'#212529',z:zoom(T,tUnC,.45)}); }
      if(T>=tUnC2){ bandePartsE(c,770,280,400,130,10,1,{z:zoom(T,tUnC2,.45),coul:'#4dabf7'}); fractionE(c,1,T>=tDixC?10:null,770,510,90,{coul:'#212529',z:zoom(T,tUnC2,.45)}); }
      if(T>=tLequel) rondNombreE(c,'?',530,510,56,{z:zoom(T,tLequel,.5),coul:'#e67700'});
      tab.maj(); return; }

    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,620,1056,100);
    const enR=T>=r, lu=enR&&T>=tUn?1:0;
    /* la même tablette, partagée en 4 (2 × 2) et en 6 (3 × 2) ; à la réponse, un morceau de chaque s'éclaire */
    if(T>=tTab0-.2) grillePartsE(c,L4,TY,TW,TH,2,2,enR&&T>=tQuart?1:0,{...CHOC,z:zoom(T,tTab0-.2,.45),jeu:10});
    if(T>=tMeme0-.2) grillePartsE(c,L6,TY,TW,TH,3,2,enR&&T>=tSixieme?1:0,{...CHOC,z:zoom(T,tMeme0-.2,.45),jeu:10});
    if(T>=tQuatre0) ecrire(c,`4${NBSP}enfants`,L4,465,56*zoom(T,tQuatre0,.4),'#d9480f');
    if(T>=tSix0) ecrire(c,`6${NBSP}enfants`,L6,465,56*zoom(T,tSix0,.4),'#1971c2');
    if(T>=tMeme0&&T<q) ecrire(c,'la même tablette',528,70,50*zoom(T,tMeme0,.4),'#495057');
    if(T>=q&&T<r&&T>=tGros) rondNombreE(c,'?',528,TY,66,{z:zoom(T,tGros,.5),coul:'#e67700'});
    if(lu){ fractionE(c,1,T>=tQuart?4:null,380,580,70,{coul:'#d9480f',z:zoom(T,tUn,.45)});
      if(T>=tGrand) ecrire(c,'>',528,582,100*zoom(T,tGrand,.4),'#2b8a3e');
      if(T>=tSixieme) fractionE(c,1,6,680,580,70,{coul:'#1971c2',z:zoom(T,tSixieme,.45)}); }
    if(enR&&T>=tGrosR) ecrire(c,'le plus gros !',L4,80,54*zoom(T,tGrosR,.4),'#2b8a3e');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Dans quel groupe ai-je le plus gros morceau ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep1=rd('Un quart est plus grand qu\'un sixième.'), rep2=rd('Moins on est, plus le morceau est gros !');

  const miniChoc=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    [[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>`<rect x="${28+i*62}" y="${60+j*62}" width="58" height="58" rx="6" fill="${i+j?'#8d5524':'#ffd8a8'}" stroke="#3b1f0b" stroke-width="4"/>`).join('')+
    [0,1,2].flatMap(i=>[0,1].map(j=>`<rect x="${182+i*41}" y="${60+j*62}" width="38" height="58" rx="5" fill="${i+j?'#8d5524':'#ffd8a8'}" stroke="#3b1f0b" stroke-width="4"/>`)).join('')+`</svg>`;
  poserMiniature(outils,q-.3,'Le plus gros<br>morceau ?',miniChoc);
  return { clips,FIN,titre:'Le chocolat partagé',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`avec 6${NBSP}enfants`,tq('A'),tq('six')],['c\'est pareil',tq('B'),tq('pareil')],[`avec 4${NBSP}enfants`,tq('C'),tq('quatre')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tMoins?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
