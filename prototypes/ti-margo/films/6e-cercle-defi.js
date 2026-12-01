/* ============================================================
   Série Cercle 6e — ÉPISODE 06 : LA BROUETTE. Outils : films/6e-commun.js + 6e-cercle.js.
   Ti Margo divise 157 m par le DIAMÈTRE (0,5 m) : 314 tours… mais au 100e tour, il est déjà arrivé.
   En un tour, la roue avance de son PÉRIMÈTRE : 3,14 × 50 = 157 cm = 1,57 m ; 1,57 × 100 = 157 : 100 tours (B).
   Commentaire : roue de 1 m de diamètre, de combien avance-t-elle en 10 tours ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La route et la roue à gauche, le texte à droite (x = 860) */
const BR_X=230, BR_SOL=560, BR_R=125, BR_XR=860;

/* La roue de la brouette (angle a), posée sur le sol */
function brRoue(c,x,a,R=BR_R){ const y=BR_SOL-R;
  c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,R,0,7); c.fill();
  c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.arc(x,y,R*.82,0,7); c.stroke();
  c.lineWidth=4; for(let i=0;i<8;i++){ const t=a+i*Math.PI/4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+R*.82*Math.cos(t),y+R*.82*Math.sin(t)); c.stroke(); }
  c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,R*.12,0,7); c.fill(); }
/* La route : le sol et des tirets qui défilent (d = distance parcourue, en px) */
function brRoute(c,d=0){ c.fillStyle='#495057'; c.fillRect(20,BR_SOL,640,70);
  c.fillStyle='#f8f9fa'; const p=90, o=((d%p)+p)%p; for(let x=20-o;x<660;x+=p) if(x>14) c.fillRect(x,BR_SOL+30,Math.min(46,650-x),9); }  /* le tiret s'arrête au bout du bitume */

FILMS['defi']=function(outils){
  const DUR={'00-accroche':12.56,'01-compter':5.88,'02-question':19.02,'02b-reponse':17.30,'03-ouf':6.04,'04-commentaire':8.79,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-compter':.6,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,cpt,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCercle();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-compter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const t50=m0(6), tPour=m0(10), t157=m0(13), tDiv=m0(18), t05=m0(20), t314=m0(23);
  const kUn=m1(0), kDeux=m1(2), kAu=m1(4), kCent=m1(5), kArrive=m1(9);
  const tB=mr(1), r314=mr(15), r50=mr(19), r157=mr(20), r157m=mr(23), rFois=mr(27), r100=mr(28), r157b=mr(29), rTours=mr(32);
  const o214=m3(2), oTournis=m3(13);
  const cRoue=m4(3), c1m=m4(5), c10=m4(13), tRep=m4(15);
  const finTitre=tPour-.08, finR=r314-.08;

  function colRoue(c){ ecrire(c,'Diamètre :',BR_XR,110,62,CRAIE.gris); ecrire(c,'50 cm',BR_XR,200,90,CE_DIAM); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : une roue de 1 m, 10 tours */
      brRoute(c,0); if(T>=cRoue){ const R=150; brRoue(c,BR_X+40,0,R);
        if(T>=c1m){ segCraie(c,BR_X+40-R,BR_SOL-R,BR_X+40+R,BR_SOL-R,(T-c1m)/.4,CE_DIAM,10); ecrire(c,'1 m',BR_X+40,BR_SOL-2*R-50,62*zoom(T,c1m,.4),CE_DIAM);  /* au-dessus de la roue : sur les rayons, il ne se lisait pas (HD du 01/12) */
          ecrire(c,'Diamètre :',BR_XR,130,64,CE_DIAM); ecrire(c,'1 m',BR_XR,220,90,CE_DIAM); } }
      if(T>=c10){ const z=zoom(T,c10,.4); ecrire(c,'10 tours :',BR_XR,350,64*z,CRAIE.jaune); ecrire(c,'? m',BR_XR,470,130*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<cpt){ /* la roue de 50 cm, puis le calcul de Ti Margo : 157 ÷ 0,5 = 314 tours */
      brRoute(c,0); brRoue(c,BR_X,0);
      if(T>=t50){ segCraie(c,BR_X-BR_R,BR_SOL-BR_R,BR_X+BR_R,BR_SOL-BR_R,(T-t50)/.5,CE_DIAM,10); colRoue(c); }
      if(T>=t157){ ecrire(c,'Route : 157 m',BR_XR,320,50*zoom(T,t157,.4),CRAIE.blanc); }
      ceProg(c,[[tDiv,'157 ÷'],[t05,'157 ÷ 0,5']],T,BR_XR,445,68,CRAIE.faux);
      if(T>=t314) ecrire(c,'= 314 tours',BR_XR,550,60*zoom(T,t314,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<q){ /* « Un tour, deux tours… au 100e tour » : la roue tourne, la route défile, le compteur monte */
      const k=T<kDeux?1:T<kAu?2:T<kCent?Math.round(2+98*(T-kAu)/(kCent-kAu)):100;
      const tourne=Math.min(1,(T-kUn)/(kCent+.3-kUn)), a=tourne*14*Math.PI;
      brRoute(c,a*BR_R); brRoue(c,BR_X,a);
      ecrire(c,'Tours :',BR_XR,140,64,CRAIE.gris); ecrire(c,String(k),BR_XR,250,120,CRAIE.jaune);
      if(T>=kArrive){ ecrire(c,'Déjà arrivé ?!',BR_XR,430,48*zoom(T,kArrive,.5),CRAIE.ok);
        c.fillStyle='#f8f9fa'; c.fillRect(560,330,8,230); c.fillStyle='#e03131'; c.fillRect(568,330,80,50); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : un tour = le périmètre ; 157 cm = 1,57 m ; 1,57 × 100 = 157 */
      brRoute(c,0); brRoue(c,BR_X,0);
      if(T>=finR){ c.strokeStyle=CE_BORD; c.lineWidth=12; c.beginPath(); c.arc(BR_X,BR_SOL-BR_R,BR_R+8,0,7); c.stroke(); }
      ceProg(c,[[r314,'3,14'],[r314+.5,'3,14 ×'],[r50,'3,14 × 50']],T,BR_XR,100,70,CRAIE.ok);
      if(T>=r157) ecrire(c,'= 157 cm',BR_XR,190,70*zoom(T,r157,.4),CRAIE.ok);
      if(T>=r157m) ecrire(c,'= 1,57 m',BR_XR,280,70*zoom(T,r157m,.4),CE_BORD);
      ceProg(c,[[rFois,'1,57 ×'],[r100,'1,57 × 100']],T,BR_XR,400,64,CRAIE.jaune);
      if(T>=r157b) ecrire(c,'= 157 m',BR_XR,490,70*zoom(T,r157b,.4),CRAIE.jaune);
      if(T>=rTours) ecrire(c,'100 tours',BR_XR,595,70*zoom(T,rTours,.4),CRAIE.ok);
      tab.maj(); return; }
    /* ouf : 214 tours de trop, le tournis */
    brRoute(c,0); brRoue(c,BR_X,T*3);
    ecrire(c,'314 tours',BR_XR,130,70,CRAIE.faux); c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.beginPath(); c.moveTo(BR_XR-170,140); c.lineTo(BR_XR+170,120); c.stroke();
    ecrire(c,'100 tours',BR_XR,250,76,CRAIE.ok);
    if(T>=o214) ecrire(c,'214 de trop !',BR_XR,400,52*zoom(T,o214,.4),CRAIE.jaune);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-compter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Ma brouette a une roue'),a0('de 50 centimètres de diamètre.')),
    ...suiteDe(cpt,60,62,[a0('Pour avancer de 157 mètres :')],[PH(m0,'157 ÷ 0,5 = 314 tours !',[16,18,20,23,23,25])]),
    ...suiteDe(q,60,62,[a1('Un tour, deux tours…')],[a1('Au 100e tour,'),a1('je suis déjà arrivé ?')]),
    ...suiteDe(ouf,60,62,[PH(mr,'3,14 × 50 = 157 centimètres.',[15,17,19,20,20,22])],[PH(mr,'1,57 mètre × 100',[23,25,27,28])],[PH(mr,'= 157 mètres : 100 tours.',[29,29,31,32,33])]),
    ...suiteDe(com,60,62,[PH(m3,'J’avais compté 214 tours de trop.',[0,1,2,2,6,7])],[(a3.jusque('Pas'),a3('Pas étonnant que')),a3('j’aie le tournis !')]),
    ...suiteDe(f,60,60,[a4('À toi : une roue a'),a4('1 mètre de diamètre.')],[a4('De combien avance-t-elle'),a4('en 10 tours ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('La roue a 50 centimètres'),qd('de diamètre. Combien de tours'),qd('pour avancer de 157 mètres ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('En'); const rep=[dr('En un tour, la roue avance'),dr('de son périmètre,'),dr('pas de son diamètre :')];
  const tq=k=>mq(k)-q;
  const choix=[['314 tours',tq(18),tq(21)],['100 tours',tq(23),tq(24)],['50 tours',tq(26),tq(27)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="24" y="190" width="200" height="26" fill="#495057"/><circle cx="105" cy="130" r="58" fill="#212529"/>`+
    `<circle cx="105" cy="130" r="47" fill="none" stroke="#ced4da" stroke-width="4"/><line x1="58" y1="130" x2="152" y2="130" stroke="#ced4da" stroke-width="3"/>`+
    `<line x1="105" y1="83" x2="105" y2="177" stroke="#ced4da" stroke-width="3"/>`+
    `<text x="268" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'157 m de route :<br>combien de tours ?'+PARI,mini);
  return { clips,FIN,titre:'La brouette',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,cpt,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCercle(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<cpt) g.fier();
      else if(T<q){ T<kArrive?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<o214?g.montre():g.oups(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
