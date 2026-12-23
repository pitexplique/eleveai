/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 05 : « Le fil du cerf-volant » (aire_longueur_probleme), ceinture JAUNE, 23/12/2026.
   Voix : manim/voix/6e-longueur-probleme-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Le fil fait 3 m ; Ti Margo ajoute 75 cm et écrit « 3 + 75 = 78 cm » (faux). Mais 78 cm, c'est moins que le fil du début !
   Question → B (300 cm + 75 cm = 375 cm = 3,75 m). Ouf : le cerf-volant monte au-dessus des mouettes.
   Commentaire : une corde d'escalade de 12 m, on en coupe 150 cm (dessinée enroulée : pas d'indice).
   ⛔ Longueurs JUSTES : 2 px/cm (300 cm → 600 px, 75 cm → 150 px, 78 cm → 156 px).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* Un cerf-volant losange en (x, y) (centre), taille s, avec sa queue à nœuds ; renvoie le point d'attache du fil */
function smACerf(c,x,y,s,coul='#ff922b',coul2='#ffd43b'){ const h=70*s, w=48*s;
  c.save(); c.lineJoin='round';
  c.fillStyle=coul; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x+w,y-h*.2); c.lineTo(x,y); c.closePath(); c.fill();
  c.fillStyle=coul2; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x-w,y-h*.2); c.lineTo(x,y); c.closePath(); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x+w,y-h*.2); c.lineTo(x,y); c.lineTo(x-w,y-h*.2); c.closePath(); c.moveTo(x,y-h); c.lineTo(x,y); c.moveTo(x-w,y-h*.2); c.lineTo(x+w,y-h*.2); c.stroke();
  c.strokeStyle='#e9ecef'; c.lineWidth=2.5*s; c.beginPath(); c.moveTo(x,y); for(let k=1;k<=12;k++) c.lineTo(x-k*6*s+Math.sin(k)*2*s,y+k*8*s+Math.sin(k*1.3)*7*s); c.stroke();
  for(const k of [4,8,12]){ c.fillStyle=k===8?coul2:coul; c.beginPath(); c.ellipse(x-k*6*s,y+k*8*s+Math.sin(k*1.3)*7*s,8*s,4*s,.6,0,7); c.fill(); }
  c.restore(); return [x,y]; }
/* Une mouette en vol, vue de côté (corps blanc, ailes grises à bout noir, bec orange), tournée vers la droite : centre (x, y), taille s (1 → ≈ 90 px d'envergure) */
function smAMouette(c,x,y,s=1,T=0){ c.save(); c.translate(x,y); c.scale(s,s); const b=Math.sin(T*3+x*.01)*5;
  c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=2.5;
  for(const k of [-1,1]){ c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-6,-2); c.quadraticCurveTo(k*8-10,-26-b,k*40-4,-22-b); c.lineTo(k*20-2,-4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(k*40-4,-22-b); c.lineTo(k*31-4,-19-b); c.lineTo(k*33-3,-12-b*.7); c.closePath(); c.fill(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,0,26,10,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-24,-2); c.lineTo(-38,-8); c.lineTo(-36,6); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(24,-6,9,0,7); c.fill(); c.stroke();
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(31,-8); c.lineTo(44,-5); c.lineTo(31,-2); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(26,-8,2,0,7); c.fill(); c.restore(); }
/* Un coin de ciel sur l'ardoise : ciel bleu, un nuage, une colline d'herbe en bas ; rectangle (x, y, w, h) */
function smACiel(c,x,y,w,h){ c.save(); c.beginPath(); c.roundRect(x,y,w,h,24); c.clip();
  const gr=c.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,'#74c0fc'); gr.addColorStop(1,'#d0ebff'); c.fillStyle=gr; c.fillRect(x,y,w,h);
  c.fillStyle='#f8f9fa'; for(const [dx,dy,r] of [[.22,.16,26],[.3,.13,34],[.38,.17,24]]){ c.beginPath(); c.arc(x+w*dx,y+h*dy,r,0,7); c.fill(); }
  c.fillStyle='#51cf66'; c.beginPath(); c.moveTo(x,y+h); c.lineTo(x,y+h-70); c.quadraticCurveTo(x+w*.5,y+h-120,x+w,y+h-60); c.lineTo(x+w,y+h); c.closePath(); c.fill();
  c.restore(); c.strokeStyle='#e9ecef'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,24); c.stroke(); }
/* Un dévidoir de cerf-volant planté dans l'herbe (piquet + bobine en bois) : piquet planté en (x, yBas) ; renvoie le point de départ du fil */
function smADevidoir(c,x,yBas){ c.strokeStyle='#7c4a03'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-60); c.stroke();
  c.fillStyle='#d9a066'; c.strokeStyle='#7c4a03'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-66,22,22,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(x,yBas-66,12,12,0,0,7); c.fill(); return [x+8,yBas-76]; }
/* Une corde d'escalade enroulée (anneaux), centre (x, y) */
function smACorde(c,x,y){ for(let k=0;k<7;k++){ c.strokeStyle=k%2?'#e64980':'#ffd43b'; c.lineWidth=12; c.beginPath(); c.ellipse(x+k*7-21,y+k*3,120,58,-.08,0,7); c.stroke(); }
  c.strokeStyle='#e64980'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x+110,y+20); c.quadraticCurveTo(x+170,y+70,x+150,y+120); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(x+150,y+128,16,22,0,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=5; c.stroke(); }

/* rsLigne avec un peu plus d'air entre les morceaux, et un « pop » plus doux : le « = » ne touche jamais le résultat qui grossit */
function smALigne(c,T,items,x,y,taille,coul=AL_BLANC){
  c.font=`800 ${taille}px "Segoe UI"`; const g=taille*.42;
  const ws=items.map(it=>(c.font=`800 ${taille}px "Segoe UI"`,c.measureText(it.s).width));
  const W=ws.reduce((a,b)=>a+b,0)+g*(items.length-1); let xx=x-W/2;
  items.forEach((it,i)=>{ const w=ws[i], cx=xx+w/2; xx+=w+g; if(it.t!=null&&T<it.t) return;
    const z=it.t!=null?Math.min(1.06,alZ(T,it.t)):1; ecrire(c,it.s,cx,y,taille*z,it.coul||coul); });
  return W; }

FILMS['longueur-probleme']=function(outils){
  const DUR={'00-accroche':13.43,'01-rater':9.36,'02-question':16.095,'02b-reponse':13.155,'03-ouf':5.72,'04-commentaire':11.195,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici) : le bureau et la plante étaient coupés par les bords ; réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);   /* plante petite, posée au pied du mur, à droite de la queue (relecture : la queue passait devant) */
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, FIL='#ff922b', BOUT='#4dabf7';
  const K=2;
  alVerifier(K,[[600,300,'fil 3 m'],[150,75,'bout'],[156,78,'78 cm']],'cerf-volant');

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : une corde de 12 m, on en coupe 150 cm (enroulée, pas à l'échelle) */
      if(T>=m4(3)) smACorde(c,250,250);
      if(T>=m4(6)) etiqCraie(c,'corde : 12 m',740,170,66*alZ(T,m4(6)),JA);
      if(T>=m4(11)) etiqCraie(c,'on coupe 150 cm',740,300,54*alZ(T,m4(11)),RO);
      if(T>=m4(13)) etiqCraie(c,'il reste ? m',740,450,66*alZ(T,m4(13)),OK);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* le fil de 3 m, le bout de 75 cm ; « 3 + 75 = 78 cm » ; puis, à l'échelle, 78 cm est plus court que 3 m */
      const enDoute=T>=rat;
      etiqCraie(c,'mon fil : 3 m',300,80,56,FIL);
      if(T>=m0(13)) etiqCraie(c,'+ un bout : 75 cm',300,180,56*alZ(T,m0(13)),BOUT);
      const W=smALigne(c,T,[{s:'3',t:m0(15),coul:FIL},{s:'+',t:m0(16)},{s:'75',t:m0(17),coul:BOUT},{s:'=',t:m0(18)},{s:'78 cm',t:m0(18),coul:enDoute?RO:JA}],345,310,72);
      if(enDoute) alBarreTrait(c,T,rat+.1,345,310,W+30);
      if(!enDoute){ /* le cerf-volant dans un coin de ciel, à droite ; le fil part du dévidoir planté dans l'herbe */
        smACiel(c,700,20,340,660); const [dx,dy]=smADevidoir(c,770,650);
        const [ax,ay]=smACerf(c,900,200,1.3); c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(ax,ay); c.quadraticCurveTo(870,420,dx,dy); c.stroke(); }
      else { const x0=80;
        if(T>=m1(2)){ alBarre(c,x0,430,300*K,56,{coul:FIL,txt:'fil du début : 3 m',taille:38}); }
        if(T>=m1(3)){ const u=alAp(T,m1(3),.5); c.save(); c.globalAlpha=u; alBarre(c,x0,500,78*K,56,{coul:RO,txt:'78 cm',taille:36}); c.restore();
          etiqCraie(c,'plus court ?!',x0+78*K+150,528,48*alZ(T,m1(4)),RO); }
        if(T>=m1(10)){ /* un tout petit cerf-volant, au ras du sol (à droite, loin de Ti Margo) */
          c.fillStyle='#2b8a3e'; c.fillRect(760,640,250,14); smACerf(c,880,500,1.05); etiqCraie(c,'à hauteur',880,250,44*alZ(T,m1(10)),JA); etiqCraie(c,'des genoux ?',880,300,44*alZ(T,m1(10)),JA); } } }
    if(T>=finR&&T<com){ if(T<ouf){ /* la réponse au tableau : 3 m = 300 cm ; 300 + 75 = 375 cm = 3,75 m, à l'échelle */
        rsLigne(c,T,[{s:'3 m',t:finR,coul:FIL},{s:'=',t:finR},{s:'300 cm',t:finR,coul:FIL}],528,80,80);
        /* 23/12 (relecture HD) : smALigne au lieu de rsLigne, sinon « =375 cm » collé pendant que le résultat grossit */
        smALigne(c,T,[{s:'300',t:mr(7),coul:FIL},{s:'+',t:mr(8)},{s:'75',t:mr(9),coul:BOUT},{s:'=',t:mr(10)},{s:'375 cm',t:mr(10),coul:OK}],528,200,80);
        const x0=153; alBarre(c,x0,300,300*K,64,{coul:FIL,txt:'300 cm',taille:44});
        if(T>=mr(9)) alBarre(c,x0+300*K,300,75*K,64,{coul:BOUT,txt:'75 cm',taille:36});
        if(T>=mr(10)) rsCote(c,x0,x0+375*K,398,'',{dir:1});
        if(T>=mr(13)) etiqCraie(c,'375 cm = 3,75 m',528,470,62*alZ(T,mr(13)),OK); }
      else { /* ouf : le cerf-volant monte au-dessus des mouettes */
        const u=alAp(T,ouf,1.6), y=440-270*u, x=800+40*u;
        smACiel(c,580,20,460,680); const [dx,dy]=smADevidoir(c,640,668);
        for(const [mx,my] of [[690,330],[950,300],[960,450]]) smAMouette(c,mx,my,1.3,T);
        const [ax,ay]=smACerf(c,x,y,1.3); c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(ax,ay); c.quadraticCurveTo(x-10,(ay+dy)/2+60,dx,dy); c.stroke();
        if(T>=m3(5)) etiqCraie(c,'plus haut que',300,150,56*alZ(T,m3(5)),JA);
        if(T>=m3(8)) etiqCraie(c,'les mouettes !',300,220,56*alZ(T,m3(8)),JA);
        if(T>=m3(10)) etiqCraie(c,'✓ 3,75 m de fil',300,380,56*alZ(T,m3(10)),OK); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Salut !'),a0('Mon cerf-volant a un fil'),a0('de 3 mètres.')),
    ...suiteDe(rat,60,62,[a0('J’ajoute un bout'),a0('de 75 centimètres.')],[a0('3 plus 75 :'),a0('78 centimètres de fil !')]),
    ...suiteDe(q,60,62,[a1('Hum… 78 centimètres,'),a1('c’est moins que mon fil du début !')],[a1('Mon cerf-volant va voler'),a1('à hauteur de mes genoux ?')])];
  qd('Question !');
  const phraseQ=[qd('Combien mesure le fil en tout ?')];
  const tq=k=>mq(k)-q;
  const choix=[['78 cm',tq(7),tq(8)],['3,75 m',tq(10),tq(11)],['10,5 m',tq(13),tq(14)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('3'); const rep=[dr('3 mètres,'),dr('c’est 300 centimètres.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('300 plus 75 :'),dr('375 centimètres,')],[dr('soit 3,75 mètres.')]),
    ...suiteDe(com,60,62,[a3('Et hop ! Mon cerf-volant'),a3('monte plus haut que les mouettes.')],[a3('Ouf !')]),
    ...suiteDe(f,60,60,[a4('À toi : une corde d’escalade'),a4('mesure 12 mètres.')],[a4('On en coupe 150 centimètres.')],[a4('Combien reste-t-il ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['3 m + 75 cm'],['= 78 cm ?','#ffd43b']]);
  poserMiniature(outils,acc+1,'3 m + 75 cm<br>= 78 cm ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le fil du cerf-volant',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) — la propriété CSS scale compense */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][1]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<rat){ T<m0(18)?g.montre():g.fier(); }
      else if(T<q){ T<m1(10)?g.oups():g.reflechit(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<m3(10)?g.montre():g.fier(); }
      else if(T<f){ T<m4(15)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
