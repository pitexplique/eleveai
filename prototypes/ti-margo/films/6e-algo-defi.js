/* ============================================================
   Série Algorithmique 6e — SHORT 06 : LA BOUCLE OUBLIÉE. Outils : films/6e-commun.js + 6e-algo.js.
   Ti Margo et sa machine de découpe laser : « répéter 3 fois : avancer de 5 cm ; puis avancer de 4 cm ».
   Il compte trop vite : 5 + 4 = 9 cm (barré : les 5 cm sont DANS la boucle, 3 fois). Question (C : 19 cm).
   Puis le programme est EXÉCUTÉ : la tête laser découpe la plaque (fente sombre, lueur orange), 3 tours (compteur sur la
   tête du bloc, le bloc du corps s'allume à chaque tour : 5, 10, 15), puis le bloc d'après, une seule fois : 19.
   Ouf : 19 cm pile. Commentaire : répéter 4 fois avancer de 3 cm, puis avancer de 2 cm.
   Les blocs en GRAND en haut à gauche, la plaque verticale à droite (x 830 → 950), rien d'important sous y ≈ 600 entre x 290 et 760.
   ============================================================ */
const DS_X=890, DS_Y0=660, DS_K=31;            /* la plaque : 0 cm en bas (y 660), 31 px le centimètre, vers le haut */
const dsY=v=>DS_Y0-v*DS_K;
const dsFlash=(T,a,b)=>T<a||T>b+.12?0:T<=b?Math.min(1,(T-a)/.1):1-(T-b)/.12;
/* La plaque de métal (vue de dessus) */
function dsPlaque(c,x,y,w,h){ const g=c.createLinearGradient(x,y,x+w,y+h); g.addColorStop(0,'#adb5bd'); g.addColorStop(.5,'#868e96'); g.addColorStop(1,'#a5adb4');
  c.fillStyle=g; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke();
  c.fillStyle='#495057'; for(const [a,b] of [[x+14,y+14],[x+w-14,y+14],[x+14,y+h-14],[x+w-14,y+h-14]]){ c.beginPath(); c.arc(a,b,5,0,7); c.fill(); } }
/* La tête laser, centrée en (x, y), tournée vers d ; le point rouge du laser au centre quand elle coupe */
function dsTete(c,x,y,d,s=64,on=false){ c.save(); c.translate(x,y); c.rotate(d*Math.PI/180);
  c.fillStyle='#343a40'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.roundRect(-s*.42,-s*.42,s*.84,s*.84,s*.16); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(0,0,s*.22,0,7); c.fill();
  c.fillStyle=CRAIE.jaune; c.strokeStyle='#5c4400'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-s*.8); c.lineTo(s*.26,-s*.46); c.lineTo(-s*.26,-s*.46); c.closePath(); c.fill(); c.stroke();
  if(on){ const g=c.createRadialGradient(0,0,0,0,0,s*.3); g.addColorStop(0,'#ffffff'); g.addColorStop(.3,'#ff4d4d'); g.addColorStop(1,'rgba(255,77,77,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,s*.3,0,7); c.fill(); }
  c.restore(); }
/* La découpe : une fente sombre bordée d'une lueur orange */
function dsCoupe(c,y0,y1){ if(y1>=y0) return; c.lineCap='round'; c.strokeStyle='rgba(255,146,43,.55)'; c.lineWidth=16; c.beginPath(); c.moveTo(DS_X,y0); c.lineTo(DS_X,y1); c.stroke();
  c.strokeStyle='#1a1a1a'; c.lineWidth=6; c.beginPath(); c.moveTo(DS_X,y0); c.lineTo(DS_X,y1); c.stroke(); }
/* Une graduation de la règle (à gauche de la plaque) */
function dsMarque(c,v,z=1,coul=CRAIE.jaune){ if(z<=0) return; const y=dsY(v); c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(812,y); c.lineTo(836,y); c.stroke();
  ecrire(c,String(v),785,y,Math.round(38*z),coul); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':12.515,'01-douter':6.08,'02-question':20.89,'02b-reponse':8.355,'03-ouf':5.46,'04-commentaire':12.645,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':3.3,'02b-reponse':3.2,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,dout,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAg();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tB=mr(1), finTitre=m0(5)-.08, finR=fin('02b-reponse')+.3;
  const tb={r:finTitre,a:m0(5),b:m0(10)}, tCompte=m0(14), tOubli=m1(2), tDans=m1(5);
  const c1=m4(2), c2=m4(5), c3=m4(10), cCombien=m4(15), tCom=m4(19);
  /* l'exécution, juste après la réponse : 3 tours de 5 cm, puis 4 cm une seule fois */
  const tours=[0,1,2].map(k=>[finR+.15+k*.68,.55]), apres=[finR+2.25,.6], tFin=apres[0]+apres[1];
  const PX=40, PW=640, PH=100;

  function dessiner(T){ const c=tab.c; tab.effacer();
    dsPlaque(c,830,30,120,660);
    if(T>=com){ /* le défi : répéter 4 fois avancer de 3 cm, puis avancer de 2 cm */
      agProgramme(c,PX,30,[{t:'répéter 4 fois',k:'ctrl',id:'r',corps:[{t:'avancer de 3 cm',id:'a'}]},{t:'avancer de 2 cm',id:'b'}],{w:PW,h:PH,taille:46,op:id=>T>=({r:c1,a:c2,b:c3})[id]?1:0});
      dsMarque(c,0,1,CRAIE.blanc); dsTete(c,DS_X,dsY(0),0,64);
      if(T>=cCombien) etiqCraie(c,'En tout : ? cm',360,480,64*zoom(T,cCombien,.4),CRAIE.jaune);
      tab.maj(); return; }
    const vieux=T<finR;
    let pos=0,tour=0,la=0,lb=0,on=false;
    if(!vieux){ tours.forEach(([s,d],k)=>{ if(T<s) return; tour=k+1; pos+=5*lisse01((T-s)/d); la=Math.max(la,dsFlash(T,s,s+d)); if(T<s+d) on=true; });
      if(T>=apres[0]){ pos+=4*lisse01((T-apres[0])/apres[1]); lb=dsFlash(T,apres[0],tFin); if(T<tFin) on=true; } }
    const lr=!vieux&&T>=tours[0][0]&&T<tours[2][0]+tours[2][1]?1:0;
    const P=agProgramme(c,PX,30,[{t:'répéter 3 fois',k:'ctrl',id:'r',tour:tour?'tour '+tour:'',corps:[{t:'avancer de 5 cm',id:'a'}]},{t:'avancer de 4 cm',id:'b'}],
      {w:PW,h:PH,taille:46,op:id=>!vieux||T>=tb[id]?Math.min(1,vieux?zoom(T,tb[id],.4):1):0,lum:id=>id==='r'?lr*.6:id==='a'?la:id==='b'?lb:0});
    dsMarque(c,0,1,CRAIE.blanc);
    if(vieux){ /* il compte trop vite : 5 + 4 = 9 cm… puis il doute : les 5 cm sont dans la boucle */
      if(T>=tCompte&&T<dout){ c.strokeStyle=CRAIE.jaune; c.lineWidth=7; for(const id of ['a','b']){ const b=P[id]; c.strokeRect(b.x-8,b.y-6,b.w+16,b.h+12); } }
      if(T>=tCompte){ if(T<tOubli) meProg(c,[[m0(16),'5 +'],[m0(18),'5 + 4'],[m0(19),'5 + 4 = 9 cm']],T,360,470,64,CRAIE.jaune);
        else agTexteBarre(c,T,tOubli,'5 + 4 = 9 cm',360,470,64,CRAIE.jaune); }
      if(T>=tDans){ const b=P.r; c.strokeStyle='#ffa94d'; c.lineWidth=8; c.strokeRect(b.x-10,b.y-8,b.w+20,b.h+b.hc+b.h*.55+2);
        etiqCraie(c,'dans la boucle : 3 fois !',390,560,42*zoom(T,tDans,.4),'#ffa94d'); }   /* (360, 50) : touchait le bord gauche (1 px) en grossissant */
      dsTete(c,DS_X,dsY(0),0,64);
      tab.maj(); return; }
    /* l'exécution : 3 tours (5, 10, 15) puis 4 cm une seule fois (19) */
    dsCoupe(c,dsY(0),dsY(pos));
    [5,10,15].forEach((v,k)=>{ const t=tours[k][0]+tours[k][1]; if(T>=t) dsMarque(c,v,Math.min(1,zoom(T,t,.4))); });
    if(T>=tFin){ dsMarque(c,19,Math.min(1,zoom(T,tFin,.4)),CRAIE.ok); agCoche(c,1000,dsY(19),22); }
    dsTete(c,DS_X,dsY(pos),0,64,on);
    const tL=tours[2][0]+tours[2][1];
    if(T>=tL) ecrire(c,'3 × 5 = 15',360,450,62*zoom(T,tL,.4),CRAIE.jaune);
    if(T>=tFin) ecrire(c,'15 + 4 = 19 cm',360,535,62*zoom(T,tFin,.4),CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mon programme :'),a0('répéter 3 fois :')),
    ...suiteDe(dout,60,62,[a0('avancer de 5 centimètres.')],[a0('Puis avancer de 4 centimètres.')],[a0('Je compte : 5 + 4,'),a0('9 centimètres !')]),
    ...suiteDe(q,60,62,[a1('Hum… j’ai oublié quelque chose.')],[a1('Les 5 centimètres'),a1('sont dans la boucle !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Répéter 3 fois :'),qd('avancer de 5 centimètres.'),qd('Puis avancer de 4 centimètres.'),qd('Combien en tout ?')];
  const tq=k=>mq(k)-q;
  const choix=[['9 cm',tq(16),tq(19)],['27 cm',tq(19),tq(22)],['19 cm',tq(22),tq(25)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('3'); const rep=[dr('3 × 5 = 15.'),dr('Puis 15 + 4 = 19 centimètres.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('Le laser découpe'),a3('19 centimètres pile.')],[a3('Rien de gâché !')]),
    ...suiteDe(f,60,60,[a4('À toi : répéter 4 fois :'),a4('avancer de 3 centimètres.')],[a4('Puis avancer de 2 centimètres.')],[a4('De combien avance-t-on'),a4('en tout ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M30 34 H200 V74 H70 V124 H200 V160 H30 Z" fill="#f08c00" stroke="#7a4500" stroke-width="4"/><text x="45" y="64" font-family="Segoe UI" font-weight="800" font-size="30" fill="#fff">× 3</text>`+
    `<rect x="72" y="80" width="128" height="40" rx="8" fill="#2f7de1"/><text x="136" y="110" font-family="Segoe UI" font-weight="800" font-size="28" fill="#fff" text-anchor="middle">5 cm</text>`+
    `<rect x="30" y="168" width="170" height="44" rx="8" fill="#2f7de1"/><text x="115" y="200" font-family="Segoe UI" font-weight="800" font-size="28" fill="#fff" text-anchor="middle">+ 4 cm</text>`+
    `<text x="270" y="160" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Répéter 3 fois…<br>combien en tout ?'+PARI,mini);
  agSansVide(groupes);
  return { clips,FIN,titre:'La boucle oubliée',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,dout,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAg(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<dout){ T<tCompte?g.montre():g.fier(); }
      else if(T<q){ T<tDans?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com){ T<tFin?g.montre():g.fier(); }
      else if(T<f){ T<tCom?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
