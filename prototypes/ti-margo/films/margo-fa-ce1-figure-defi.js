/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 10 : « La devinette de Ti Margo » (micro ce1_figure_defi), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-figure-defi-short.json.
   Un grand point d'interrogation peint sur le mur derrière moi ; ma bulle : « Je n'ai ni côté, ni sommet. On me trace au compas. »
   Q : qui suis-je ? A le carré, B le triangle, C le cercle → C. Réponse : pas de côté, pas de sommet ; le compas trace le cercle.
   Commentaire : un triangle coupé par un trait, du sommet du haut jusqu'au côté du bas ; combien de triangles en tout, avec le grand ? (3, pas montré)
   Dessins communs : figureFA, cercleFA, compasFA, marqueFA. Ceinture blanche.
   ============================================================ */

/* Le mur de ma chambre (bleu pâle à rayures), une plinthe, le parquet en bas */
function murFa10E(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(165,216,255,.35)'; for(let x=0;x<1056;x+=88) c.fillRect(x,0,40,600);
  c.fillStyle='#ced4da'; c.fillRect(0,600,1056,14); c.fillStyle='#d9a066'; c.fillRect(0,614,1056,106);
  c.strokeStyle='rgba(120,70,30,.25)'; c.lineWidth=3; for(let y=640;y<720;y+=30){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); } }
/* Le grand point d'interrogation PEINT sur le mur (orange, bord foncé) ; z = apparition */
function grandPointFa10E(c,x,y,taille,z=1){ if(z<=0) return; const k=Math.min(1.08,z);
  c.save(); c.translate(x,y); c.scale(k,k); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  c.lineJoin='round'; c.lineWidth=taille*.05; c.strokeStyle='#a8460a'; c.strokeText('?',0,0); c.fillStyle='#ff922b'; c.fillText('?',0,0);
  c.fillStyle='rgba(255,255,255,.35)'; c.fillText('?',-taille*.02,-taille*.02); c.restore(); }
/* Ma BULLE (fond blanc, bord foncé, la pointe vers moi, à gauche en bas) : x, y = centre, w × h ; lignes = [[texte, instant, couleur]] */
function bulleFa10E(c,x,y,w,h,lignes,T,{taille=50,z=1,qx=null,qy=null}={}){ if(z<=0) return; const k=Math.min(1.06,z);
  c.save(); c.translate(x,y); c.scale(k,k);
  const px=qx===null?-w/2-60:qx-x, py=qy===null?h/2+40:qy-y;
  c.fillStyle='#ffffff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.lineJoin='round';
  c.beginPath(); c.moveTo(-w/2+60,h/2-6); c.lineTo(px,py); c.lineTo(-w/2+150,h/2-6); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,46); c.fill(); c.stroke(); c.fillRect(-w/2+64,h/2-12,82,12);
  const n=lignes.length, pas=taille*1.25;
  lignes.forEach(([s,t,coul],i)=>{ if(T<t) return; ecrire(c,s,0,(i-(n-1)/2)*pas,taille*Math.min(1,zoom(T,t,.35)),coul||'#212529'); });
  c.restore(); }
/* Le fond calme des questions : une grande feuille blanche sur la table */
function feuilleFa10E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3; for(let y=40;y<720;y+=60){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(528,y+10,1056,y); c.stroke(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(34,30,1000,680); c.fillStyle='#fffdf7'; c.fillRect(24,18,1000,680); }

FILMS['figure-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.525,'01-question':11.875,'01b-reponse':6.87,'02-commentaire':11.37,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} body.repFa10 #carte .q{margin-bottom:36px;font-size:44px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDevinette0=m0('devinette'), tJe0=m0('Je'), tCote0=m0('côté'), tNi0=m0('ni',2), tSommet0=m0('sommet'), tOn0=m0('On'), tCompas0=m0('compas');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuiQ=mq('Qui'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tPasR=mr('Pas'), tCoteR=mr('côté'), tPas2R=mr('pas',2), tSommetR=mr('sommet'), tCompasR=mr('compas'), tCercleR=mr('cercle');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTriangleC=mc('triangle'), tTraitC=mc('trait'), tCombienC=mc('Combien'), tGrandC=mc('grand'), tDis=mc('Dis-le'), tReponds=mc('réponds');
  const finTitre=tJe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a', VERT='#2b8a3e';
  /* les trois figures de la question : A le carré, B le triangle, C le cercle (lettres en dessous) */
  const XA=180, XB=525, XC=865, Y=440, S=260, RC=138;
  const ptsA=rectPtsFA(XA-S/2,Y-S/2,S,S,0), ptsB=[[XB-150,Y+128],[XB+150,Y+128],[XB,Y-140]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un grand triangle coupé par un trait (du sommet du haut jusqu'au côté du bas) ; « ? » */
      feuilleFa10E(c); const P=[[200,596],[960,596],[620,132]], Hb=[500,596];
      const zt=zoom(T,com+.1,.45);
      if(T>=com+.1) figureFA(c,P,{coul:'#b2f2bb',trait:'#2b8a3e',lw:10,z:zt,lueurCotes:T>=tGrandC?{0:1,1:1,2:1}:{}});
      if(T>=tTraitC){ const v=entreE(T,tTraitC,tTraitC+.6); c.save(); c.strokeStyle='#c2255c'; c.lineWidth=10; c.lineCap='round';
        c.beginPath(); c.moveTo(...P[2]); c.lineTo(P[2][0]+(Hb[0]-P[2][0])*v,P[2][1]+(Hb[1]-P[2][1])*v); c.stroke(); c.restore();
        if(T<tCombienC) etiquetteME(c,'un trait',380,300,46,{z:zoom(T,tTraitC,.45),coul:ROSE}); }
      if(T>=tCombienC) rondNombreE(c,'?',880,330,70,{z:zoom(T,tCombienC,.5),coul:ORANGE});
      if(T>=tGrandC) etiquetteME(c,'avec le grand',560,664,46,{z:zoom(T,tGrandC,.45),coul:'#2b8a3e'});
      if(T>=tToiC&&T<tCombienC) etiquetteME(c,`À toi${NBSP}!`,200,100,58,{z:zoom(T,tToiC,.45),coul:ROUGE});
      if(T>=tCombienC){ const zq=zoom(T,tCombienC,.45); /* la question dite par la voix, écrite (2 lignes) */
        etiquetteME(c,'Combien de',225,98,50,{z:zq,coul:ROUGE}); etiquetteME(c,`triangles${NBSP}?`,225,180,50,{z:zq,coul:ROUGE}); }
      if(T>=tReponds){ const zr=zoom(T,tReponds,.45); /* « réponds en commentaire » */
        etiquetteME(c,'Réponds en',850,82,40,{z:zr,coul:BLEU}); etiquetteME(c,`commentaire${NBSP}!`,850,144,40,{z:zr,coul:BLEU}); }
      tab.maj(); return; }

    if(T>=q){ /* les trois figures ; à la réponse : le carré et le triangle pâlissent, le compas retrace le cercle */
      feuilleFa10E(c); const enR=T>=r, pale=enR?1-.65*entreE(T,tC,tC+.4):1;
      if(enR||T>=tAQ) figureFA(c,ptsA,{coul:'#74c0fc',trait:'#1864ab',lw:10,z:enR?1:zoom(T,tAQ,.45),alpha:pale});
      if(enR||T>=tBQ) figureFA(c,ptsB,{coul:'#ffc078',trait:'#d9480f',lw:10,z:enR?1:zoom(T,tBQ,.45),alpha:pale});
      if(!enR){ if(T>=tCQ) cercleFA(c,XC,Y,RC,{coul:'#fcc2d7',trait:'#c2255c',lw:10,z:zoom(T,tCQ,.45)}); }
      else { const u=T<tCompasR?1:entreE(T,tCompasR,tCercleR+.2), refait=T>=tCompasR;
        if(refait) cercleFA(c,XC,Y,RC,{coul:'#fcc2d7',trait:'#c2255c',lw:10,u,depart:0,lueur:T>=tCercleR?1:0,centre:T<tCercleR+.6});
        else cercleFA(c,XC,Y,RC,{coul:'#fcc2d7',trait:'#c2255c',lw:10,lueur:T>=tC&&T<tPasR?1:0});
        if(refait){ const al=T<tCercleR+.6?1:1-entreE(T,tCercleR+.6,tCercleR+1.1); if(al>0){ c.save(); c.globalAlpha=al;
          compasFA(c,XC,Y,RC,{a:360*u,h:95,z:zoom(T,tCompasR,.4),lueurMine:T<tCercleR?1:0}); c.restore(); } } }
      [['A',XA,tAQ],['B',XB,tBQ],['C',XC,tCQ]].forEach(([l,x,t])=>{ if(enR||T>=t){ const bon=l==='C';
        c.save(); if(enR&&!bon) c.globalAlpha=pale; rondNombreE(c,l,x,642,40,{z:enR?1:zoom(T,t,.5),coul:enR&&bon?VERT:'#e8590c',fond:'rgba(255,255,255,.95)'}); c.restore(); } });
      if(!enR){ /* la devinette reste en haut, dans ma bulle */
        bulleFa10E(c,560,140,960,190,[[`Je n'ai ni côté, ni sommet.`,q,'#212529'],['On me trace au compas.',q,BLEU]],T,{taille:52,qx:60,qy:220});
        tab.maj(); return; }
      if(T>=tCoteR) etiquetteME(c,'pas de côté',225,110,50,{z:zoom(T,tCoteR,.45),coul:ROUGE});
      if(T>=tSommetR) etiquetteME(c,'pas de sommet',225,200,50,{z:zoom(T,tSommetR,.45),coul:ROUGE});
      if(T>=tCompasR&&T<tCercleR) etiquetteME(c,'un compas',610,110,48,{z:zoom(T,tCompasR,.45),coul:BLEU});
      if(T>=tCercleR) etiquetteME(c,`le cercle${NBSP}!`,610,110,54,{z:zoom(T,tCercleR,.45),coul:VERT});
      void tPas2R; tab.maj(); return; }

    /* l'accroche : le grand « ? » peint derrière moi, ma bulle avec la devinette */
    if(T<finTitre){ tab.maj(); return; }
    murFa10E(c);
    grandPointFa10E(c,170,330,440,zoom(T,finTitre,.5));
    bulleFa10E(c,690,300,660,330,[[`Je n'ai ni côté,`,tJe0],[`ni sommet.`,tNi0],['On me trace',tOn0,BLEU],['au compas.',tCompas0-.15,BLEU]],T,{taille:58,z:zoom(T,tJe0,.4),qx:330,qy:520});
    void tDevinette0; void tCote0; void tSommet0; tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd(`Qui suis-je${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  const rep=[rd('Pas de côté,'),rd('pas de sommet,'),rd(`et un compas${NBSP}:`),rd(`je suis le cercle${NBSP}!`)];

  /* miniature : le carré, le triangle, le cercle, et « ? » */
  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fffdf7"/>`+
    `<rect x="22" y="40" width="100" height="100" fill="#74c0fc" stroke="#1864ab" stroke-width="8"/>`+
    `<polygon points="150,140 260,140 205,40" fill="#ffc078" stroke="#d9480f" stroke-width="8" stroke-linejoin="round"/>`+
    `<circle cx="90" cy="220" r="56" fill="#fcc2d7" stroke="#c2255c" stroke-width="8"/>`+
    `<text x="240" y="265" font-family="Segoe UI" font-weight="900" font-size="110" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Qui<br>suis-je&nbsp;?',miniC);
  return { clips,FIN,titre:'La devinette de Ti Margo',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le carré',tq('A'),tq('carré')],['le triangle',tq('B'),tq('triangle')],['le cercle',tq('C'),tq('cercle')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); document.body?.classList?.toggle('repFa10',T>=r&&T<com); /* carte de réponse : air au choix A */
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tCercleR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
