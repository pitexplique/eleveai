/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 09 : « Les deux murs peints » (micro ce1_fraction_comparer_meme_denominateur), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-comparer-short.json.
   Deux murs pareils en 10 bandes : sur le mien, sept dixièmes sont peints ; sur celui de ma sœur, neuf dixièmes.
   Qui a peint le plus ? Bonne réponse C (ma sœur) : neuf dixièmes est plus grand que sept dixièmes.
   Commentaire : trois quarts ou un quart, lequel est le plus grand ? Fractions EMPILÉES (fractionE). Ceinture blanche.
   ============================================================ */

FILMS['comparer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.83,'01-question':11.67,'01b-reponse':7.38,'02-commentaire':7.855,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDeux0=m0('Deux'), tDix0=m0('dix'), tMien0=m0('mien'), tSept0=m0('sept'), tDixi0=m0('dixièmes'), tPeints0=m0('peints'), tSoeur0=m0('sœur',3), tNeuf0=m0('neuf'), tDixi0b=m0('dixièmes',2);
  const mq=(w,n=1)=>mot('01-question',w,n), tQui=mq('Qui');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tNeufR=mr('Neuf'), tGrandR=mr('grand'), tSeptR=mr('sept'), tDixiR2=mr('dixièmes',2), tNeufR2=mr('neuf',2), tSeptR2=mr('sept',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTroisC=mc('trois'), tQuartsC=mc('quarts'), tUnC=mc('un'), tQuartC=mc('quart'), tLequel=mc('lequel'), tDis=mc('Dis-le');
  const finTitre=tDeux0-.3;

  const WX=420, WW=640, WH=140, Y1=225, Y2=455;
  /* une bande se peint pendant que la voix dit la fraction */
  const peint=(T,t0,t1,n)=>i=>i<n?entreE(T,t0+(t1-t0)*i/n,t0+(t1-t0)*(i+1)/n):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois quarts ou un quart */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,70,80*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tTroisC){ bandePartsE(c,300,270,400,130,4,3,{z:zoom(T,tTroisC,.45),coul:'#4dabf7'}); fractionE(c,3,T>=tQuartsC?4:null,300,500,90,{coul:'#212529',z:zoom(T,tTroisC,.45)}); }
      if(T>=tUnC){ bandePartsE(c,780,270,400,130,4,1,{z:zoom(T,tUnC,.45),coul:'#4dabf7'}); fractionE(c,1,T>=tQuartC?4:null,780,500,90,{coul:'#212529',z:zoom(T,tUnC,.45)}); }
      if(T>=tLequel) rondNombreE(c,'?',540,500,56,{z:zoom(T,tLequel,.5),coul:'#e67700'});
      tab.maj(); return; }

    /* deux murs pareils en 10 bandes, l'un sous l'autre */
    c.fillStyle='#f8f0e3'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,640,1056,80);
    if(T>=tDeux0) ecrire(c,T>=tDix0?`2${NBSP}murs pareils, en 10${NBSP}bandes`:`2${NBSP}murs pareils`,528,48,50*zoom(T,tDeux0,.4),'#495057');
    const z=zoom(T,tDeux0+.1,.45), sur2=T>=r&&T>=tNeufR&&T<com?1:0;
    if(z>0){ bandePartsE(c,WX,Y1,WW,WH,10,peint(T,tSept0,tPeints0,7),{fond:'#ffffff',bord:'#868e96',coul:'#ff922b',z,rayon:4});
      bandePartsE(c,WX,Y2,WW,WH,10,peint(T,tNeuf0,tDixi0b+.5,9),{fond:'#ffffff',bord:'#868e96',coul:'#4dabf7',z,rayon:4,lueur:sur2}); }
    if(T>=tMien0) ecrire(c,'le mien',WX-WW/2+100,Y1-WH/2-34,50*zoom(T,tMien0,.4),'#d9480f');
    if(T>=tSoeur0) ecrire(c,'ma sœur',WX-WW/2+110,Y2-WH/2-34,50*zoom(T,tSoeur0,.4),'#1971c2');
    if(T>=tSept0) fractionE(c,7,T>=tDixi0?10:null,900,Y1,72,{coul:'#212529',z:zoom(T,tSept0,.45)});
    if(T>=tNeuf0) fractionE(c,9,T>=tDixi0b?10:null,900,Y2,72,{coul:'#212529',z:zoom(T,tNeuf0,.45),lueur:sur2});
    if(T>=q&&T<r&&T>=tQui) rondNombreE(c,'?',900,600,46,{z:zoom(T,tQui,.5),coul:'#e67700'});
    if(T>=r&&T>=tNeufR){ fractionE(c,9,10,320,600,64,{coul:'#1971c2',z:zoom(T,tNeufR,.45)});
      if(T>=tGrandR) ecrire(c,'>',470,602,96*zoom(T,tGrandR,.4),'#2b8a3e');
      if(T>=tSeptR) fractionE(c,7,10,620,600,64,{coul:'#d9480f',z:zoom(T,tSeptR,.45)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Qui a peint le plus ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep1=rd('Neuf dixièmes est plus grand que sept dixièmes :');
  const rep2=phraseE(`9${NBSP}bandes,`,[tNeufR2]), rep3=phraseE(`c'est plus que 7${NBSP}!`,[mr('c\'est'),mr('plus',2),mr('que',2),tSeptR2]);

  const miniMurs=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    [0,1].map(k=>Array.from({length:10},(_,i)=>`<rect x="${30+i*27}" y="${45+k*95}" width="27" height="70" fill="${i<(k?9:7)?(k?'#4dabf7':'#ff922b'):'#fff'}" stroke="#495057" stroke-width="3"/>`).join('')).join('')+`</svg>`;
  poserMiniature(outils,q-.3,'Qui a peint<br>le plus ?',miniMurs);
  return { clips,FIN,titre:'Les deux murs peints',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['moi',tq('A',2),tq('moi')],['c\'est pareil',tq('B'),tq('pareil')],['ma sœur',tq('C'),tq('sœur')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1,rep2,rep3],suite:[] },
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
      else if(T<com){ T>=tNeufR2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
