/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 11 : « La pizza du soir » (micro ce1_fraction_additionner), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-ajouter-short.json.
   Une pizza en 6 parts égales : j'en mange deux sixièmes (orange), papa trois sixièmes (vert). Quelle part avons-nous mangée ?
   Bonne réponse A (cinq sixièmes) : 2/6 + 3/6 = 5/6 écrit EMPILÉ, le dénominateur ne change pas.
   Commentaire : sept dixièmes moins deux dixièmes ? Fractions EMPILÉES (fractionE, et dans la carte). Ceinture blanche.
   ============================================================ */

/* Une ligne de calcul de fractions EMPILÉES : items = ['f', num, den, tNum, tDen, {coulNum,coulDen}] ou ['s', signe, t] ;
   x0 = le bord gauche, y = la barre ; chaque morceau paraît à son instant */
function eqFr11E(c,T,items,x0,y,taille,coul='#212529'){ let x=x0;
  items.forEach(it=>{ if(it[0]==='f'){ const [,n,d,tn,td,o={}]=it, w=Math.max(String(n).length,String(d).length)*taille*.62+taille*.3;
      if(T>=tn) fractionE(c,n,T>=td?d:null,x+w/2,y,taille,{coul,z:zoom(T,tn,.45),coulNum:o.coulNum||null,coulDen:o.coulDen||null}); x+=w+taille*.35; }
    else { const [,s,t]=it; if(T>=t) ecrire(c,s,x+taille*.35,y+taille*.04,taille*1.1*zoom(T,t,.4),it[3]||coul); x+=taille*1.05; } });
  return x; }

/* La garniture d'une part, puis on refait le tracé de la part : sans cela, le trait de coupe disparaît (stroke sur le dernier chemin de la garniture) */
function coupeFr11E(g){ return (c,cx,cy,R,a0,da,i)=>{ c.save(); g(c,cx,cy,R,a0,da,i); c.restore(); c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a0+da); c.closePath(); }; }

FILMS['ajouter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.97,'01-question':13.715,'01b-reponse':8.51,'02-commentaire':8.23,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMange0=m0('mangé'), tDeux0=m0('deux'), tSixi0=m0('sixièmes'), tPizza0=m0('pizza'), tPapa0=m0('papa'), tTrois0=m0('trois'), tSixi0b=m0('sixièmes',2);
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDeuxR=mr('Deux'), tSixiR=mr('sixièmes'), tPlusR=mr('plus'), tTroisR=mr('trois'), tSixiR2=mr('sixièmes',2), tCinqR=mr('cinq'), tSixiR3=mr('sixièmes',3), tDenR=mr('dénominateur'), tPas=mr('pas');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tSeptC=mc('sept'), tDixC=mc('dixièmes'), tMoinsC=mc('moins'), tDeuxC=mc('deux'), tDixC2=mc('dixièmes',2), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tMange0-.3;

  const PX=528, PY=290, PR=205, MOI='#ff922b', PAPA='#51cf66';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 7/10 − 2/10 */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,70,80*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tSeptC) bandePartsE(c,528,250,800,140,10,7,{z:zoom(T,tSeptC,.45),coul:'#4dabf7'});
      eqFr11E(c,T,[['f',7,10,tSeptC,tDixC],['s','−',tMoinsC],['f',2,10,tDeuxC,tDixC2],['s','=',tCombienC],['s','?',tCombienC,'#e67700']],190,520,96);
      tab.maj(); return; }

    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,560,1056,160);
    /* la pizza : mes 2 parts (orange) puis les 3 de papa (vert), colorées au moment où la voix les dit */
    const moi=i=>i<2?entreE(T,tDeux0+i*.2,tDeux0+i*.2+.3):0, papa=i=>(i>=2&&i<5)?entreE(T,tTrois0+(i-2)*.15,tTrois0+(i-2)*.15+.3):0;
    if(T>=tMange0-.2){ const z=zoom(T,tMange0-.2,.45);
      disquePartsE(c,T>=r&&T<com?255:PX,PY,T>=r&&T<com?190:PR,6,moi,{fond:'#ffd8a8',bord:'#c97a1d',coul:MOI,z,lueur:T>=r&&T>=tCinqR&&T<com?.8:0,
        garniture:coupeFr11E((c,cx,cy,R,a0,da,i)=>{ const p=papa(i); if(p>0){ c.save(); c.globalAlpha=p; c.fillStyle=PAPA; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a0+da); c.closePath(); c.fill(); c.restore(); }
          c.fillStyle='#c92a2a'; const am=a0+da/2; for(const [u,v] of [[.45,0],[.75,-.12],[.72,.14]]){ c.beginPath(); c.arc(cx+Math.cos(am+v)*R*u,cy+Math.sin(am+v)*R*u,R*.07,0,7); c.fill(); } })}); }
    if(T>=tDeux0&&T<r){ ecrire(c,'moi',130,120,48*zoom(T,tDeux0,.4),'#d9480f'); fractionE(c,2,T>=tSixi0?6:null,130,260,84,{coul:'#d9480f',z:zoom(T,tDeux0,.45)}); }
    if(T>=tPapa0&&T<r){ ecrire(c,'papa',926,120,48*zoom(T,tPapa0,.4),'#2b8a3e'); if(T>=tTrois0) fractionE(c,3,T>=tSixi0b?6:null,926,260,84,{coul:'#2b8a3e',z:zoom(T,tTrois0,.45)}); }
    if(T>=q&&T<r&&T>=tQuelle) rondNombreE(c,'?',926,450,52,{z:zoom(T,tQuelle,.5),coul:'#e67700'});
    if(T>=r){ const dl=T>=tDenR?{coulDen:'#e67700'}:{};
      eqFr11E(c,T,[['f',2,6,tDeuxR,tSixiR,{coulNum:'#d9480f',...dl}],['s','+',tPlusR],['f',3,6,tTroisR,tSixiR2,{coulNum:'#2b8a3e',...dl}],['s','=',tCinqR],['f',5,6,tCinqR,tSixiR3,dl]],530,300,84); }
    tab.maj();
  }

  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle part de la pizza avons-nous mangée ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep1=rd('Deux sixièmes plus trois sixièmes : cinq sixièmes.'), rep2=rd('Le dénominateur ne change pas !');

  const miniPizza=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    [0,1,2,3,4,5].map(i=>{ const a0=-Math.PI/2+i*Math.PI/3, a1=a0+Math.PI/3, P=(a)=>`${(165+95*Math.cos(a)).toFixed(1)} ${(125+95*Math.sin(a)).toFixed(1)}`;
      return `<path d="M165 125 L${P(a0)} A95 95 0 0 1 ${P(a1)} Z" fill="${i<2?'#ff922b':i<5?'#51cf66':'#ffd8a8'}" stroke="#c97a1d" stroke-width="5"/>`; }).join('')+`</svg>`;
  poserMiniature(outils,q-.3,'Quelle part<br>avons-nous mangée ?',miniPizza);
  return { clips,FIN,titre:'La pizza du soir',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracH(5,6),tq('A'),tq('sixièmes')],[fracH(5,12),tq('B'),tq('douzièmes')],[fracH(1,6),tq('C'),tq('sixième')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tCinqR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
