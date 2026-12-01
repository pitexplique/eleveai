/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 12 : « La bouteille de jus » (micro ce1_fraction_complement_1), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-complement-short.json.
   Ma bouteille a dix graduations égales ; j'ai bu sept dixièmes (le jus descend de 7 graduations). Combien en reste-t-il ?
   Bonne réponse B (trois dixièmes) : 7 + 3 = 10, il reste 3/10 écrit EMPILÉ.
   Commentaire : un tiers de la tarte est mangé, combien en reste-t-il ? Fractions EMPILÉES (fractionE, et dans la carte). Ceinture blanche.
   ============================================================ */

/* La bouteille de jus : un corps en 10 graduations égales (de bas en haut), un goulot, un bouchon ;
   plein(i) = 0..1 le jus dans la graduation i (0 = en bas) ; lu = halo jaune sur les nb graduations du bas */
function bouteilleFr12E(c,x,y,w,h,plein,{lu=0,nb=3,z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z), W=w*k, H=h*k, yh=y-H/2;
  if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45*lu})`; c.beginPath(); c.roundRect(x-W/2-18,y+H/2-H*nb/10-18,W+36,H*nb/10+36,22); c.fill(); }
  /* le goulot et le bouchon */
  c.fillStyle='#e7f5ff'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x-W*.18,yh-H*.16,W*.36,H*.18,8); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x-W*.23,yh-H*.25,W*.46,H*.1,8); c.fill(); c.strokeStyle='#a61e1e'; c.stroke();
  bandePartsE(c,x,y,W,H,10,plein,{vertical:true,fond:'#e7f5ff',bord:'#495057',coul:'#ff922b',rayon:26});
  /* l'étiquette de reflet */
  c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(x-W/2+12,yh+20,12,H-40); }

FILMS['complement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.725,'01-question':13.3,'01b-reponse':6.53,'02-commentaire':9.04,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBout0=m0('bouteille'), tDix0=m0('dix'), tGrad0=m0('graduations'), tBu0=m0('bu'), tSept0=m0('sept'), tDixi0=m0('dixièmes');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tSeptR=mr('Sept'), tPlusR=mr('plus'), tTroisR=mr('trois'), tDixR=mr('dix'), tResteR=mr('reste'), tTroisR2=mr('trois',2), tDixiR=mr('dixièmes');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tUnC=mc('un'), tTiersC=mc('tiers'), tTarteC=mc('tarte'), tMangeC=mc('mangé'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tBout0-.3;

  const BX=330, BY=390, BW=230, BH=470;
  /* le jus : plein au départ ; je bois 7 graduations, de la plus haute à la 4e, pendant « bu sept dixièmes » */
  const dBu=Math.max(.9,tDixi0+.4-tBu0);
  const plein=T=>i=>{ if(i<3) return 1; const kk=9-i, t0=tBu0+kk*dBu/7; return 1-entreE(T,t0,t0+.25); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un tiers de la tarte est mangé ; combien en reste-t-il ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,70,80*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tTarteC-.2) disquePartsE(c,380,390,230,3,i=>i===0?entreE(T,tMangeC,tMangeC+.4):0,{fond:'#e8a85c',bord:'#8a5a2b',coul:'#e9ecef',z:zoom(T,tTarteC-.2,.45)});
      if(T>=tUnC){ ecrire(c,'mangé',850,170,56*zoom(T,tUnC,.4),'#868e96'); fractionE(c,1,T>=tTiersC?3:null,850,310,84,{coul:'#495057',z:zoom(T,tUnC,.45)}); }
      if(T>=tCombienC){ ecrire(c,'reste',850,480,56*zoom(T,tCombienC,.4),'#e8590c'); rondNombreE(c,'?',850,590,56,{z:zoom(T,tCombienC,.5),coul:'#e67700'}); }
      tab.maj(); return; }

    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,640,1056,80);
    const enR=T>=r;
    if(T>=tBout0-.2) bouteilleFr12E(c,BX,BY,BW,BH,plein(T),{z:zoom(T,tBout0-.2,.45),lu:enR&&T>=tTroisR?1:0});
    if(!enR){
      if(T>=tDix0){ ecrire(c,'10',800,120,90*zoom(T,tDix0,.4),'#1971c2'); if(T>=tGrad0) ecrire(c,'graduations',800,205,56*zoom(T,tGrad0,.4),'#1971c2'); }
      if(T>=tBu0){ ecrire(c,'j\'ai bu',800,330,58*zoom(T,tBu0,.4),'#868e96'); if(T>=tSept0) fractionE(c,7,T>=tDixi0?10:null,800,480,84,{coul:'#495057',z:zoom(T,tSept0,.45)}); }
      if(T>=q&&T>=tCombienQ) rondNombreE(c,'?',BX,BY+BH/2-BH*.15,48,{z:zoom(T,tCombienQ,.5),coul:'#e67700'}); }
    else {
      eqFr12E(c,T,[['s','7',tSeptR],['s','+',tPlusR],['s','3',tTroisR,'#e8590c'],['s','=',tDixR],['s','10',tDixR]],560,170,72);
      if(T>=tResteR){ ecrire(c,'il reste',800,330,52*zoom(T,tResteR,.4),'#e8590c'); if(T>=tTroisR2) fractionE(c,3,T>=tDixiR?10:null,800,480,84,{coul:'#e8590c',z:zoom(T,tTroisR2,.45),lueur:T>=tDixiR?.8:0}); } }
    tab.maj();
  }
  /* Une ligne de calcul : items = ['f', num, den, tNum, tDen] ou ['s', texte, t, coul] ; chaque morceau paraît à son instant */
  function eqFr12E(c,T,items,x0,y,taille,coul='#212529'){ let x=x0;
    items.forEach(it=>{ if(it[0]==='f'){ const [,n,d,tn,td]=it, w=Math.max(String(n).length,String(d).length)*taille*.62+taille*.3;
        if(T>=tn) fractionE(c,n,T>=td?d:null,x+w/2,y,taille,{coul,z:zoom(T,tn,.45)}); x+=w+taille*.35; }
      else { const [,s,t]=it, w=Math.max(1,s.length)*taille*.62; if(T>=t) ecrire(c,s,x+w/2,y+taille*.04,taille*1.1*zoom(T,t,.4),it[3]||coul); x+=w+taille*.45; } });
    return x; }

  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de la bouteille reste-t-il ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep1=rd('Sept plus trois, dix.'), rep2=rd('Il reste trois dixièmes.');

  const miniBout=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="148" y="26" width="34" height="22" rx="5" fill="#e03131"/><rect x="152" y="44" width="26" height="20" fill="#e7f5ff" stroke="#495057" stroke-width="3"/>`+
    `<rect x="120" y="62" width="90" height="170" rx="12" fill="#e7f5ff" stroke="#495057" stroke-width="5"/>`+
    `<rect x="122" y="181" width="86" height="49" rx="8" fill="#ff922b"/>`+
    Array.from({length:9},(_,i)=>`<line x1="120" x2="210" y1="${(62+17*(i+1)).toFixed(1)}" y2="${(62+17*(i+1)).toFixed(1)}" stroke="#495057" stroke-width="3"/>`).join('')+
    `<rect x="120" y="62" width="90" height="170" rx="12" fill="none" stroke="#495057" stroke-width="5"/></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>en reste-t-il ?',miniBout);
  return { clips,FIN,titre:'La bouteille de jus',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracH(7,10),tq('A'),tq('dixièmes')],[fracH(3,10),tq('B'),tq('dixièmes',2)],[fracH(1,10),tq('C'),tq('dixième')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tDixiR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
