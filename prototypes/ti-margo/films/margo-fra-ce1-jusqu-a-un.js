/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 08 : « La tarte entière » (micro ce1_fraction_inferieure_1), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-jusqu-a-un-short.json.
   Une tarte aux fraises en 5 parts égales, cinq assiettes ; nous mangeons les cinq parts (elles passent dans les assiettes).
   Quelle part avons-nous mangée ? Bonne réponse B (cinq cinquièmes) ; cinq cinquièmes égale un.
   Commentaire : trois tiers, plus petit que un ou égal à un ? Fractions EMPILÉES (fractionE, et dans la carte). Ceinture blanche.
   ============================================================ */

/* Une petite fraise sur la tarte (centre, rayon) */
function fraiseFr8E(c,x,y,r,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x,y+r); c.bezierCurveTo(x-r*1.3,y+r*.2,x-r*.9,y-r*.9,x,y-r*.6); c.bezierCurveTo(x+r*.9,y-r*.9,x+r*1.3,y+r*.2,x,y+r); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x,y-r*.65,r*.55,r*.22,0,0,7); c.fill();
  c.fillStyle='#ffe066'; for(const [u,v] of [[-.3,0],[.3,0],[0,.4],[-.15,-.25],[.18,-.25]]){ c.beginPath(); c.arc(x+u*r,y+v*r,r*.08,0,7); c.fill(); } c.restore(); }
/* Une assiette blanche vue de dessus (centre, rayon) ; part = 0 → 1 : une part de tarte posée dessus */
function assietteFr8E(c,x,y,r,part=0,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.2,0,7); c.fill(); }
  c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#dee2e6'; c.beginPath(); c.arc(x,y,r*.7,0,7); c.stroke();
  if(part>0){ c.save(); c.globalAlpha=Math.min(1,part); const R=r*.85, a0=-Math.PI/2-.63;
    c.beginPath(); c.moveTo(x,y+R*.45); c.arc(x,y+R*.45,R,a0,a0+1.26); c.closePath(); c.fillStyle='#ffd8a8'; c.fill(); c.fillStyle='#ff8787'; c.fill(); c.strokeStyle='#c97a1d'; c.lineWidth=4; c.stroke();
    fraiseFr8E(c,x,y-R*.2,R*.16,1); c.restore(); } }

/* La garniture d'une part, puis on refait le tracé de la part : sans cela, le trait de coupe disparaît (stroke sur le dernier chemin de la garniture) */
function coupeFr8E(g){ return (c,cx,cy,R,a0,da,i)=>{ c.save(); g(c,cx,cy,R,a0,da,i); c.restore(); c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a0+da); c.closePath(); }; }

FILMS['jusqu-a-un']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.785,'01-question':13.99,'01b-reponse':7.09,'02-commentaire':8.12,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTarte0=m0('tarte'), tCinq0=m0('cinq'), tMange0=m0('mangeons'), tCinq0b=m0('cinq',2);
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCinqR=mr('Cinq'), tCinqiR=mr('cinquièmes'), tToute=mr('toute'), tEgale=mr('égale'), tUnR=mr('un');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTroisC=mc('trois'), tTiersC=mc('tiers'), tPetitC=mc('petit'), tUnC=mc('un'), tEgalC=mc('égal'), tUnC2=mc('un',2), tDis=mc('Dis-le');
  const finTitre=tTarte0-.3;

  /* la tarte : TX, TY, rayon TR ; les 5 assiettes en bas */
  const TX=500, TY=300, TR=200, AY=625, AX=i=>220+i*170;
  /* la part i quitte la tarte pendant « nous les mangeons toutes les cinq » */
  const tPart=i=>tMange0+i*.3;
  const mange=(T,i)=>entreE(T,tPart(i),tPart(i)+.35);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois tiers */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,80,80*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tTroisC-.3) disquePartsE(c,330,360,190,3,0,{z:zoom(T,tTroisC-.3,.45),fond:'#ffd8a8',bord:'#c97a1d'});
      if(T>=tTroisC) fractionE(c,3,T>=tTiersC?3:null,770,300,110,{coul:'#212529',z:zoom(T,tTroisC,.45)});
      if(T>=tPetitC){ bandeauE(c,528,620,760,110,entreE(T,tPetitC-.2,tPetitC+.1));
        if(T>=tUnC) ecrire(c,`<${NBSP}1`,360,622,72*zoom(T,tUnC,.4),'#ffd43b');
        if(T>=tEgalC) ecrire(c,'ou',528,622,60*zoom(T,tEgalC,.4),'#ffffff');
        if(T>=tUnC2) ecrire(c,`=${NBSP}1${NBSP}?`,700,622,72*zoom(T,tUnC2,.4),'#ffd43b'); }
      tab.maj(); return; }

    /* la table : la tarte aux fraises, les cinq assiettes */
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,540,1056,180);
    const zT=zoom(T,tTarte0-.2,.45);
    if(zT>0){ c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.arc(TX,TY,(TR+28)*Math.min(1.15,zT),0,7); c.fill(); c.stroke();
      const pris=i=>mange(T,i);
      disquePartsE(c,TX,TY,TR,5,pris,{fond:'#ffd8a8',bord:'#c97a1d',coul:'#e9ecef',z:zT,lueur:(T>=tCinq0&&T<tMange0)?.6:0,
        garniture:coupeFr8E((c,cx,cy,R,a0,da,i)=>{ const am=a0+da/2; fraiseFr8E(c,cx+Math.cos(am)*R*.6,cy+Math.sin(am)*R*.6,R*.13,1-mange(T,i)); })}); }
    for(let i=0;i<5;i++){ const z=zoom(T,tTarte0+.1+i*.08,.4); if(z<=0) continue;
      assietteFr8E(c,AX(i),AY,62*Math.min(1.1,z),mange(T,i),{lueur:T>=r&&T>=tToute&&T<tEgale?1:0}); }
    if(T>=tCinq0&&T<q) ecrire(c,`5${NBSP}parts égales`,TX,48,54*zoom(T,tCinq0,.4),'#c97a1d');
    if(T>=tCinq0b&&T<q) ecrire(c,'5',AX(0)-125,AY,64*zoom(T,tCinq0b,.4),'#e8590c');
    if(T>=q&&T<r&&T>=tQuelle) rondNombreE(c,'?',TX,TY,70,{z:zoom(T,tQuelle,.5),coul:'#e67700'});
    if(T>=r&&T>=tCinqR){ fractionE(c,5,T>=tCinqiR?5:null,790,300,100,{coul:'#212529',z:zoom(T,tCinqR,.45),lueur:T>=tEgale?1:0});
      if(T>=tEgale) ecrire(c,`=${NBSP}1`,945,300,T>=tUnR?120*zoom(T,tUnR,.4):0,'#2b8a3e'); }
    tab.maj();
  }

  /* une fraction EMPILÉE dans la carte */
  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle part de la tarte avons-nous mangée ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE(`Cinq cinquièmes${NBSP}: toute la tarte.`,[tCinqR,tCinqiR,tToute,mr('la'),mr('tarte')]);
  const rep2=phraseE(`Cinq cinquièmes égale${NBSP}un${NBSP}!`,[mr('Cinq',2),mr('cinquièmes',2),tEgale]);

  const miniTarte=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<circle cx="110" cy="125" r="82" fill="#ffd8a8" stroke="#c97a1d" stroke-width="6"/>`+
    [0,1,2,3,4].map(i=>{ const a=-Math.PI/2+i*2*Math.PI/5; return `<line x1="110" y1="125" x2="${(110+82*Math.cos(a)).toFixed(1)}" y2="${(125+82*Math.sin(a)).toFixed(1)}" stroke="#c97a1d" stroke-width="6"/>`; }).join('')+
    `<text x="250" y="112" font-family="Segoe UI" font-weight="800" font-size="72" fill="#f8f9fa" text-anchor="middle">5</text><line x1="220" y1="128" x2="280" y2="128" stroke="#f8f9fa" stroke-width="7" stroke-linecap="round"/><text x="250" y="192" font-family="Segoe UI" font-weight="800" font-size="72" fill="#f8f9fa" text-anchor="middle">5</text></svg>`;
  poserMiniature(outils,q-.3,'Toute la tarte,<br>c\'est combien ?',miniTarte);
  return { clips,FIN,titre:'La tarte entière',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracH(1,5),tq('A'),tq('cinquième')],[fracH(5,5),tq('B'),tq('cinquièmes')],[fracH(4,5),tq('C'),tq('cinquièmes',2)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tUnR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
