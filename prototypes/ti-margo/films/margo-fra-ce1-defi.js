/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 13 : « La pizza géante » (micro ce1_fraction_defi), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-defi-short.json.
   Une pizza géante coupée en 10 parts égales ; je veux en manger la moitié : combien de parts ?
   Bonne réponse C (cinq) : 5/10 = 1/2 écrit EMPILÉ. Commentaire : combien de huitièmes font un quart ?
   Fractions EMPILÉES (fractionE). Ceinture blanche.
   ============================================================ */

/* Une grande fourchette (le repas de Ti Margo) */
function fourchetteFr13E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(.25);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-9,0,18,150,8); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-30,-40,60,46,12); c.fill(); c.stroke();
  for(const dx of [-24,-8,8,24]){ c.beginPath(); c.roundRect(dx-5,-110,10,76,5); c.fill(); c.stroke(); }
  c.restore(); }

/* La garniture d'une part, puis on refait le tracé de la part : sans cela, le trait de coupe disparaît (stroke sur le dernier chemin de la garniture) */
function coupeFr13E(g){ return (c,cx,cy,R,a0,da,i)=>{ c.save(); g(c,cx,cy,R,a0,da,i); c.restore(); c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a0+da); c.closePath(); }; }

FILMS['defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.615,'01-question':11.795,'01b-reponse':7.84,'02-commentaire':7.12,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPizza0=m0('pizza'), tDix0=m0('dix'), tParts0=m0('parts'), tManger0=m0('manger'), tMoitie0=m0('moitié');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tMoitieR=mr('moitié'), tCinqR=mr('cinq'), tCinqR2=mr('Cinq',2), tDixiR=mr('dixièmes'), tUnR=mr('un'), tDemiR=mr('demi');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tHuitC=mc('huitièmes'), tFontC=mc('font'), tUnC=mc('un'), tQuartC=mc('quart'), tDis=mc('Dis-le');
  const finTitre=tPizza0-.3;

  const PX=500, PY=300, PR=235, MOI='#ff922b';

  /* Une ligne de calcul : items = ['f', num, den, tNum, tDen, {coulNum,coulDen}] ou ['s', signe, t, coul] */
  function eqFr13E(c,T,items,x0,y,taille,coul='#212529'){ let x=x0;
    items.forEach(it=>{ if(it[0]==='f'){ const [,n,d,tn,td,o={}]=it, w=Math.max(String(n).length,String(d).length)*taille*.62+taille*.3;
        if(T>=tn) fractionE(c,n,T>=td?d:null,x+w/2,y,taille,{coul,z:zoom(T,tn,.45),coulNum:o.coulNum||null,coulDen:o.coulDen||null}); x+=w+taille*.35; }
      else { const [,s,t]=it; if(T>=t) ecrire(c,s,x+taille*.35,y+taille*.04,taille*1.1*zoom(T,t,.4),it[3]||coul); x+=taille*1.05; } });
    return x; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien de huitièmes font un quart ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,62,72*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tUnC) bandePartsE(c,528,200,800,120,4,i=>i===0?entreE(T,tQuartC,tQuartC+.4):0,{coul:'#f783ac',fond:'#fff0f6',bord:'#a61e4d',z:zoom(T,tUnC,.45)});
      if(T>=tHuitC) bandePartsE(c,528,370,800,120,8,0,{coul:'#f783ac',fond:'#fff0f6',bord:'#a61e4d',z:zoom(T,tHuitC,.45)});
      eqFr13E(c,T,[['f',1,4,tUnC,tQuartC],['s','=',tFontC],['f','?',8,tHuitC,tHuitC,{coulNum:'#e67700'}]],390,570,70);
      tab.maj(); return; }

    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,600,1056,120);
    const enR=T>=r;
    /* la pizza en 10 parts ; à la réponse, les 5 parts de la moitié se colorient une à une sur « cinq parts » */
    const prise=i=>enR&&i<5?entreE(T,tCinqR+i*.12,tCinqR+i*.12+.3):0;
    if(T>=tPizza0-.2){ const z=zoom(T,tPizza0-.2,.45);
      disquePartsE(c,PX,PY,PR,10,prise,{fond:'#ffd8a8',bord:'#c97a1d',coul:MOI,z,lueur:enR&&T>=tDemiR?.8:0,
        garniture:coupeFr13E((c,cx,cy,R,a0,da,i)=>{ c.fillStyle='#c92a2a'; const am=a0+da/2; for(const [u,v] of [[.5,0],[.78,-.1],[.78,.1]]){ c.beginPath(); c.arc(cx+Math.cos(am+v)*R*u,cy+Math.sin(am+v)*R*u,R*.05,0,7); c.fill(); } })}); }
    /* la moitié : un trait jaune en pointillé de haut en bas */
    const tTrait=enR?tMoitieR:tMoitie0;
    if(T>=tTrait){ c.save(); c.globalAlpha=entreE(T,tTrait,tTrait+.3); c.setLineDash([22,14]); c.strokeStyle='#f59f00'; c.lineWidth=10; c.beginPath(); c.moveTo(PX,PY-PR-24); c.lineTo(PX,PY+PR+24); c.stroke(); c.restore(); }
    if(T>=tManger0&&!enR) fourchetteFr13E(c,985,458,.95);
    if(!enR){
      if(T>=tDix0) ecrire(c,`10${NBSP}parts`,880,110,58*zoom(T,tDix0,.4),'#c97a1d');
      if(T>=tMoitie0) ecrire(c,'la moitié',880,240,52*zoom(T,tMoitie0,.4),'#e67700');
      if(T>=q&&T>=tCombienQ) rondNombreE(c,'?',880,340,48,{z:zoom(T,tCombienQ,.5),coul:'#e67700'}); }
    else {
      for(let i=0;i<5;i++){ const t=tCinqR+i*.12; if(T>=t){ const a=-Math.PI/2+(i+.5)*Math.PI/5; ecrire(c,String(i+1),PX+Math.cos(a)*PR*.64,PY+Math.sin(a)*PR*.64,54*zoom(T,t,.4),'#ffffff'); } }
      if(T>=tCinqR) ecrire(c,`5${NBSP}parts`,880,140,58*zoom(T,tCinqR,.4),MOI);
      eqFr13E(c,T,[['f',5,10,tCinqR2,tDixiR,{coulNum:MOI}],['s','=',tUnR],['f',1,2,tUnR,tDemiR]],772,400,66); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de parts'),qd('dois-je prendre ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep1=rd('La moitié de dix parts, c\'est cinq parts.'), rep2=rd('Cinq dixièmes,'), rep3=rd('un demi !');

  const miniPizza=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    Array.from({length:10},(_,i)=>{ const a0=-Math.PI/2+i*Math.PI/5, a1=a0+Math.PI/5, P=(a)=>`${(165+100*Math.cos(a)).toFixed(1)} ${(125+100*Math.sin(a)).toFixed(1)}`;
      return `<path d="M165 125 L${P(a0)} A100 100 0 0 1 ${P(a1)} Z" fill="${i<5?'#ff922b':'#ffd8a8'}" stroke="#c97a1d" stroke-width="5"/>`; }).join('')+`</svg>`;
  poserMiniature(outils,q-.3,'La moitié :<br>combien de parts ?',miniPizza);
  return { clips,FIN,titre:'La pizza géante',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['2',tq('A'),tq('deux')],['10',tq('B'),tq('dix')],['5',tq('C'),tq('cinq')]],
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
      else if(T<com){ T>=tCinqR2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
