/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 07 : « Le drapeau à colorier » (micro ce1_fraction_representer), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-representer-short.json.
   Un drapeau blanc en 6 bandes égales, des feutres ; je veux colorier cinq sixièmes. Combien de bandes ? Bonne réponse A (cinq).
   À la réponse, le 5 du haut s'éclaire et cinq bandes se colorient une à une. Commentaire : trois huitièmes d'une tablette de 8 carrés.
   Fractions EMPILÉES (fractionE). Ceinture blanche.
   ============================================================ */

/* Un feutre couché (centre, longueur, couleur du capuchon) */
function feutreFr7E(c,x,y,L,coul,{a=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-L/2,-16,L*.72,32,10); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-L/2+L*.72-6,-19,L*.28,38,12); c.fill(); c.stroke();
  c.fillStyle=coul; c.fillRect(-L/2+10,-6,L*.4,12); c.restore(); }
/* Le mât du drapeau (x, du haut au bas) */
function matFr7E(c,x,yHaut,yBas){ c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-9,yHaut,18,yBas-yHaut,6); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,yHaut-6,16,0,7); c.fill(); c.stroke(); }

FILMS['representer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.91,'01-question':11.705,'01b-reponse':6.495,'02-commentaire':9.955,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDrapeau0=m0('drapeau'), tSix0=m0('six'), tEgales0=m0('égales'), tColorier0=m0('colorier'), tCinq0=m0('cinq'), tSixiemes0=m0('sixièmes');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tNum=mr('numérateur'), tCinqR=mr('cinq'), tColorieR=mr('colorie'), tSurR=mr('sur'), tSixR=mr('six');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTroisC=mc('trois'), tHuitC=mc('huitièmes'), tTabC=mc('tablette'), tCarresC=mc('carrés'), tDis=mc('Dis-le');
  const finTitre=tDrapeau0-.3;

  /* le drapeau : 6 bandes côte à côte ; DX = le centre */
  const DX=470, DY=300, DW=600, DH=360;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois huitièmes d'une tablette de 8 carrés */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,80,80*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tTabC-.3) grillePartsE(c,430,390,560,280,4,2,0,{z:zoom(T,tTabC-.3,.45)});
      if(T>=tTroisC) fractionE(c,3,T>=tHuitC?8:null,880,370,100,{coul:'#212529',z:zoom(T,tTroisC,.45)});
      if(T>=tCarresC){ bandeauE(c,430,630,620,100,entreE(T,tCarresC-.2,tCarresC+.1)); if(T>=tCarresC+.1) ecrire(c,'combien de carrés ?',430,632,56*zoom(T,tCarresC+.1,.4),'#ffd43b'); }
      tab.maj(); return; }

    /* la table de dessin : le drapeau blanc sur son mât, les feutres */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#d9a066'; c.fillRect(0,600,1056,120); c.fillStyle='#b07a45'; c.fillRect(0,596,1056,8);
    const zD=zoom(T,tDrapeau0-.2,.45);
    if(zD>0){ matFr7E(c,DX-DW/2-24,DY-DH/2-30,640);
      /* les bandes se colorient une à une, pendant « je colorie cinq bandes » */
      const pris=i=>(T>=r&&i<5)?entreE(T,tColorieR+i*.22,tColorieR+i*.22+.25):0;
      bandePartsE(c,DX,DY,DW,DH,6,pris,{fond:'#ffffff',bord:'#343a40',coul:'#4dabf7',z:zD,lueur:(T>=tSix0&&T<tEgales0+.5)?.8:0}); }
    if(T>=tDrapeau0+.2){ feutreFr7E(c,250,660,210,'#4dabf7',{a:-.08,z:zoom(T,tDrapeau0+.2,.4)}); feutreFr7E(c,520,668,210,'#ff6b6b',{a:.05,z:zoom(T,tDrapeau0+.35,.4)}); feutreFr7E(c,790,660,210,'#51cf66',{a:-.04,z:zoom(T,tDrapeau0+.5,.4)}); }
    /* « 6 bandes égales » sous le drapeau, au mot « six » ; puis la fraction à droite */
    if(T>=tSix0&&T<tColorier0) ecrire(c,`6${NBSP}bandes égales`,DX,540,58*zoom(T,tSix0,.4),'#1864ab');
    if(T>=tCinq0){ const lu=T>=r&&T>=tNum&&T<tColorieR?1:0;
      fractionE(c,5,T>=tSixiemes0?6:null,920,300,110,{coul:'#212529',coulNum:T>=r&&T>=tNum?'#1971c2':null,lueur:lu,z:zoom(T,tCinq0,.45)}); }
    if(T>=q&&T<r&&T>=tCombien) rondNombreE(c,'?',920,520,62,{z:zoom(T,tCombien,.5),coul:'#e67700'});
    if(T>=r&&T>=tSurR){ bandeauE(c,DX,558,560,80,entreE(T,tSurR-.1,tSurR+.2)); if(T>=tSurR+.15) ecrire(c,`5${NBSP}bandes sur 6`,DX,560,50*zoom(T,tSurR+.15,.4),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de bandes je colorie ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE(`Le numérateur, 5${NBSP}:`,[mr('Le'),tNum,tCinqR]);
  const rep2=phraseE('je colorie',[mr('je'),tColorieR]), rep3=phraseE(`5${NBSP}bandes sur 6.`,[mr('cinq',2),tSurR,tSixR]);

  const miniDrapeau=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    [0,1,2,3,4,5].map(i=>`<rect x="${30+i*30}" y="55" width="30" height="140" fill="${i<5?'#4dabf7':'#fff'}" stroke="#343a40" stroke-width="4"/>`).join('')+
    `<text x="275" y="112" font-family="Segoe UI" font-weight="800" font-size="72" fill="#f8f9fa" text-anchor="middle">5</text><line x1="245" y1="128" x2="305" y2="128" stroke="#f8f9fa" stroke-width="7" stroke-linecap="round"/><text x="275" y="192" font-family="Segoe UI" font-weight="800" font-size="72" fill="#f8f9fa" text-anchor="middle">6</text></svg>`;
  poserMiniature(outils,q-.3,'Combien de bandes<br>je colorie ?',miniDrapeau);
  return { clips,FIN,titre:'Le drapeau à colorier',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['5',tq('A'),tq('cinq')],['6',tq('B'),tq('six')],['1',tq('C'),tq('une')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1,rep2,rep3],suite:[] },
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
      else if(T<com){ T>=tSurR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
