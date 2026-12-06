/* ============================================================
   Série Algorithmique 6e — SHORT 03 : LE ROBOT QUI PLANTE. Outils : films/6e-commun.js + 6e-algo.js.
   Le robot de Ti Margo doit planter 5 graines (5 trous sur la rangée). Ti Margo écrit planter, avancer, planter, avancer…
   les blocs s'empilent : c'est long ! « Et si on disait au robot de répéter ? » Question (C : 5 graines).
   Ouf : « répéter 5 fois : planter une graine, avancer de 10 cm » ; le robot fait 5 TOURS (compteur sur la tête du bloc,
   les deux blocs du corps s'allument à chaque passage), une graine par tour : toute la rangée est plantée.
   Commentaire : répéter 6 fois, avancer de 10 pas → combien de pas ?
   Les blocs en GRAND en haut à gauche, la rangée à droite (x ≈ 880, verticale), rien d'important sous y ≈ 600 entre x 290 et 760.
   ============================================================ */
const RS_PLANT='#2f9e44';
/* La rangée verticale (de bas en haut), centrée en x, de y0 (bas) à y1 (haut) */
function rsRangee(c,x,y0,y1,w=76){ c.fillStyle='#6b4f2a'; c.beginPath(); c.roundRect(x-w/2,y1,w,y0-y1,w/2); c.fill();
  c.strokeStyle='#4a3418'; c.lineWidth=5; c.setLineDash([18,14]); c.beginPath(); c.moveTo(x,y0-20); c.lineTo(x,y1+20); c.stroke(); c.setLineDash([]); }
/* Une graine plantée, en plus gros (s = l'échelle) */
function rsGraine(c,x,y,z,s=1.8){ c.save(); c.translate(x,y); c.scale(s,s); agGraine(c,0,0,z); c.restore(); }
const rsFlash=(T,a,b)=>T<a||T>b+.12?0:T<=b?Math.min(1,(T-a)/.1):1-(T-b)/.12;

FILMS['repetition']=function(outils){
  const DUR={'00-accroche':9.555,'01-idee':3.045,'02-question':17.34,'02b-reponse':6.015,'03-ouf':3.52,'04-commentaire':9.445,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-idee':.6,'02-question':3.3,'02b-reponse':.6,'03-ouf':2.0,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,idee,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAg();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-idee',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tB=mr(1), tPff=m0(11), tLong=m0(12), tRep=m1(7);
  const tb=[m0(7),m0(8),m0(9),m0(10)]; for(let k=4;k<8;k++) tb.push(m0(10)+.55+(k-4)*.22);
  const c1=m4(2), c2=m4(5), cCombien=m4(9), tCom=m4(16);
  const finTitre=m0(6)-.08, finR=fin('02b-reponse')+.3;
  const RX=880, Y0=620, ST=110;     /* la rangée : 5 trous de y 620 à y 180, le robot finit à y 70 */
  const tours=[0,1,2,3,4].map(k=>finR+.25+k*1.05);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : répéter 6 fois, avancer de 10 pas ; le lutin attend sur sa scène */
      agProgramme(c,40,30,[{t:'répéter 6 fois',k:'ctrl',id:'r',corps:[{t:'avancer de 10 pas',id:'a'}]}],{w:640,h:104,taille:48,op:id=>T>=(id==='r'?c1:c2)?1:0});
      c.fillStyle='rgba(231,245,255,.16)'; c.fillRect(40,360,980,220); c.strokeStyle='#dee2e6'; c.lineWidth=4; c.strokeRect(40,360,980,220);
      c.strokeStyle=CRAIE.blanc; c.beginPath(); c.moveTo(60,540); c.lineTo(1000,540); c.stroke(); agLutin(c,130,492,90,40,T);
      if(T>=cCombien) etiqCraie(c,'En tout : ? pas',600,440,60*zoom(T,cCombien,.4),CRAIE.jaune);
      tab.maj(); return; }
    rsRangee(c,RX,Y0+44,36);
    if(T<finR){ /* l'accroche : les trous de la rangée, les blocs qui s'empilent… */
      for(let k=0;k<5;k++){ const y=Y0-k*ST; c.fillStyle='#2b1d0e'; c.beginPath(); c.ellipse(RX,y,18,11,0,0,7); c.fill(); agNumero(c,RX-90,y,k+1,.62,CRAIE.jaune); }
      agPlanteur(c,RX,Y0+10,0,84);
      for(let k=0;k<tb.length;k++){ if(T<tb[k]) continue; const y=24+k*86, op=k<4?1:Math.max(.25,1-(k-4)*.14);
        agBloc(c,40,y,600,80,k%2?'avancer de 10 cm':'planter une graine',k%2?'mvt':RS_PLANT,{taille:42,op:op*Math.min(1,zoom(T,tb[k],.4))*(T>=tRep?.3:1)}); }
      if(T>=tRep) etiqCraie(c,'répéter ?',340,250,96*zoom(T,tRep,.4),'#fff3bf','#7a4500');
      tab.maj(); return; }
    /* ouf : une seule boucle ; 5 tours, une graine à chaque tour */
    let pos=0,g=0,tour=0,lp=0,la=0;
    tours.forEach((s,k)=>{ if(T<s) return; tour=k+1; if(T>=s+.12) g=k+1; pos+=lisse01((T-s-.4)/.55); lp=Math.max(lp,rsFlash(T,s,s+.4)); la=Math.max(la,rsFlash(T,s+.4,s+.95)); });
    agProgramme(c,40,30,[{t:'répéter 5 fois',k:'ctrl',id:'r',tour:tour?'tour '+tour:'',corps:[{t:'planter une graine',k:RS_PLANT,id:'p'},{t:'avancer de 10 cm',id:'a'}]}],
      {w:640,h:100,taille:46,lum:id=>id==='p'?lp:id==='a'?la:0});
    const tFin=tours[4]+1.1;
    for(let k=0;k<5;k++){ const y=Y0-k*ST; if(k>=g){ c.fillStyle='#2b1d0e'; c.beginPath(); c.ellipse(RX,y,18,11,0,0,7); c.fill(); continue; }
      const t0=tours[k]+.12; rsGraine(c,RX,y+6,Math.min(1,(T-t0)/.5)); agNumero(c,RX-90,y,k+1,.62,CRAIE.ok); }
    agPlanteur(c,RX,Y0+10-pos*ST,0,84);
    if(T>=tFin) etiqCraie(c,'5 graines !',340,470,64*zoom(T,tFin,.4),CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-idee'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mon robot doit planter 5 graines.')),
    ...suiteDe(idee,60,62,[a0('J’écris planter, avancer,'),a0('planter, avancer…')],[a0('Pff, c’est long !')]),
    ...suiteDe(q,60,62,[a1('Et si on disait au robot'),a1('de répéter ?')])
  ];
  qd('Question !');
  const phraseQ=[qd('Répéter 5 fois :'),qd('planter une graine,'),qd('avancer de 10 centimètres.'),qd('Combien de graines ?')];
  const tq=k=>mq(k)-q;
  const choix=[['1 graine',tq(14),tq(17)],['10 graines',tq(17),tq(20)],['5 graines',tq(20),tq(23)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Tout'); const rep=[dr('Tout ce qui est dans la boucle'),dr('est fait 5 fois : 5 graines.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('Une seule boucle,'),a3('et toute la rangée est plantée !')]),
    ...suiteDe(f,60,60,[a4('À toi : répéter 6 fois :'),a4('avancer de 10 pas.')],[a4('De combien de pas'),a4('le lutin avance-t-il ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M30 40 H200 V80 H70 V150 H200 V190 H30 Z" fill="#f08c00" stroke="#7a4500" stroke-width="4"/><text x="45" y="70" font-family="Segoe UI" font-weight="800" font-size="30" fill="#fff">× 5</text>`+
    `<rect x="72" y="88" width="128" height="54" rx="8" fill="#2f9e44"/><ellipse cx="136" cy="125" rx="16" ry="10" fill="#8d6e3f"/><path d="M136 120 V100" stroke="#51cf66" stroke-width="6"/><ellipse cx="127" cy="100" rx="10" ry="6" fill="#51cf66"/><ellipse cx="145" cy="100" rx="10" ry="6" fill="#51cf66"/>`+
    `<text x="270" y="160" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Répéter 5 fois :<br>combien<br>de graines ?'+PARI,mini);
  agSansVide(groupes);
  return { clips,FIN,titre:'Le robot qui plante',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,idee,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAg(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<idee){ T<tPff?g.montre():g.oups(); }
      else if(T<q){ T<tRep?g.reflechit():g.fier(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com){ T<tours[4]+1.1?g.montre():g.fier(); }
      else if(T<f){ T<tCom?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
