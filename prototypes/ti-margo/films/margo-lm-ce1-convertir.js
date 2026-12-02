/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 04 : « Ma taille sur la porte » (micro ce1_longueur_convertir_simple), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-convertir-short.json.
   Maman me mesure contre la porte : un trait au crayon, « 1 m 20 cm ». Combien de centimètres ?
   A 120 m, B 12 cm, C 120 cm (bonne réponse). Réponse : « 1 m = 100 cm », « 100 cm + 20 cm = 120 cm ».
   Commentaire : « 4 m = ? cm ». Ceinture blanche.
   ============================================================ */

const NBlm4=' ';
/* La porte de bois, (x0, y0) le haut gauche, w × h ; le trait au crayon à la hauteur yT (si trait > 0) */
function porteLm4E(c,x0,y0,w,h,{trait=0,yT=0}={}){ c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y0,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='rgba(166,124,46,.6)'; c.lineWidth=4; c.strokeRect(x0+w*.12,y0+h*.06,w*.76,h*.38); c.strokeRect(x0+w*.12,y0+h*.52,w*.76,h*.42);
  c.fillStyle='#868e96'; c.beginPath(); c.arc(x0+w*.86,y0+h*.5,12,0,7); c.fill();
  if(trait>0){ c.strokeStyle='#343a40'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0+w*.2,yT); c.lineTo(x0+w*.2+w*.6*Math.min(1,trait),yT); c.stroke(); c.lineCap='butt'; } }
/* Une flèche double verticale, du sol (yb) au trait (yt) : la taille */
function toiseLm4E(c,x,yt,yb,u=1,coul='#e8590c'){ if(u<=0) return; const y1=yb-(yb-yt)*Math.min(1,u); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=7;
  c.beginPath(); c.moveTo(x,yb-10); c.lineTo(x,y1+10); c.stroke();
  for(const [y,s] of [[yb,1],[y1,-1]]){ c.beginPath(); c.moveTo(x-18,y-s*26); c.lineTo(x+18,y-s*26); c.lineTo(x,y); c.closePath(); c.fill(); } }

/* Une MAMAN (jeune : cheveux bruns en chignon, robe bleue) ; sens = -1 : tournée vers la gauche ; tend 0 à 1,5 : le bras levé */
function mamanLm4E(c,x,yBas,s=1,{tend=0,sens=1}={}){ c.save(); c.translate(x,yBas); c.scale(s*sens,s); const PEAU='#c68642';
  c.fillStyle=PEAU; c.fillRect(-22,-60,14,52); c.fillRect(8,-60,14,52);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-28,-12,24,12,5); c.roundRect(4,-12,24,12,5); c.fill();
  c.strokeStyle=PEAU; c.lineWidth=14; c.lineCap='round';
  c.beginPath(); c.moveTo(-30,-200); c.lineTo(-38,-130); c.stroke(); c.beginPath(); c.moveTo(30,-200); c.lineTo(30+75*tend+10,-150-30*tend); c.stroke(); c.lineCap='butt';
  c.fillStyle='#4dabf7'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(-30,-215); c.lineTo(30,-215); c.lineTo(62,-56); c.lineTo(-62,-56); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-30,-175,60,110,10); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-250,34,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-258,35,Math.PI*1.02,-.02); c.fill(); c.beginPath(); c.arc(0,-296,17,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-11,-250,4,0,7); c.arc(11,-250,4,0,7); c.fill();
  c.strokeStyle='#862e2e'; c.lineWidth=3.5; c.beginPath(); c.arc(0,-240,10,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* La main levée de la maman (même calcul que dans mamanLm4E) */
const mainMamanLm4=(x,yBas,s,tend,sens)=>[x+sens*s*(40+75*tend), yBas-s*(150+30*tend)];
/* Ti Margo dessiné (petit margouillat vert, de face), debout dos à la porte : (x, yBas), s ; sens = -1 : la queue à droite */
function margouLm4E(c,x,yBas,s=1,{sens=1}={}){ c.save(); c.translate(x,yBas); c.scale(s*sens,s);
  c.strokeStyle='#2f9e44'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-8); c.quadraticCurveTo(-90,0,-80,-50); c.stroke();
  c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  c.beginPath(); c.ellipse(0,-50,38,52,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(8,-46,20,36,0,0,7); c.fill();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(14,-125,40,32,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; for(const dx of [2,30]){ c.beginPath(); c.arc(dx,-142,13,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; for(const dx of [5,33]){ c.beginPath(); c.arc(dx,-141,6,0,7); c.fill(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(18,-118,16,.2*Math.PI,.8*Math.PI); c.stroke();
  c.strokeStyle='#51cf66'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(20,-70); c.lineTo(52,-30); c.stroke(); c.lineCap='butt';
  c.restore(); }

FILMS['convertir']=function(outils){
  const DUR={'00-accroche':6.1,'01-question':13.765,'01b-reponse':9.105,'02-commentaire':7.82,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{line-height:1.04!important;margin-bottom:12px!important;} #carte .choix.bon{transform:scale(var(--zbon,1))!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaman0=m0('Maman'), tPorte0=m0('porte'), tMetre0=m0('mètre'), tVingt0=m0('vingt'), tCm0=m0('centimètres');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tMetreR=mr('mètre'), tCentR=mr('cent'), tPlusR=mr('Plus'), tVingtR=mr('vingt'), tCent2R=mr('cent',2), tCmR2=mr('centimètres',2), tGrandi=mr('grandi');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuatreC=mc('quatre'), tCmC=mc('centimètres'), tDis=mc('Dis-le');
  const finTitre=tMaman0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const YD=160, YB=640, YT=YB-(YB-YD)*.6;   /* le haut de la porte, le sol ; le trait 1 m 20 cm à 60 % de la porte (une porte fait environ 2 m) */

  function chambreLm4(c){ c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720); c.fillStyle='#fcc2d7'; for(let x=0;x<1056;x+=60) c.fillRect(x,0,30,YB);
    c.fillStyle='#c08550'; c.fillRect(0,YB,1056,80); c.fillStyle='#8a5a2b'; c.fillRect(0,YB,1056,10); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 4 m = ? cm */
      chambreLm4(c);
      bandeauE(c,528,330,880,200,1);
      if(T>=tQuatreC) ecrire(c,`4${NBlm4}m`,330,336,120*zz(T,tQuatreC),CRAIE.blanc);
      if(T>=tCmC) ecrire(c,`=${NBlm4}?${NBlm4}cm`,640,336,120*zz(T,tCmC),'#ffa94d');
      tab.maj(); return; }

    chambreLm4(c);
    if(T>=r){ /* réponse : 1 m = 100 cm, puis 100 cm + 20 cm = 120 cm */
      porteLm4E(c,40,YD,260,YB-YD,{trait:1,yT:YT}); toiseLm4E(c,100,YT,YB,1);
      c.fillStyle='rgba(33,37,41,.86)'; c.beginPath(); c.roundRect(340,YD,690,YB-YD-10,36); c.fill();
      if(T>=tMetreR) ecrire(c,`1${NBlm4}m`,470,250,76*zz(T,tMetreR),CRAIE.blanc);
      if(T>=tCentR) ecrire(c,`=${NBlm4}100${NBlm4}cm`,560,250,76*zz(T,tCentR),CRAIE.jaune,'left');
      if(T>=tPlusR){ ecrire(c,`100${NBlm4}cm`,480,385,72,CRAIE.jaune); ecrire(c,'+',640,385,72*zz(T,tPlusR),CRAIE.blanc); }
      if(T>=tVingtR) ecrire(c,`20${NBlm4}cm`,790,385,72*zz(T,tVingtR),'#74c0fc');
      if(T>=tCent2R){ ecrire(c,`=${NBlm4}120${NBlm4}cm`,685,525,92*zz(T,tCent2R),CRAIE.ok); }
      if(T>=tCmR2){ c.strokeStyle=CRAIE.ok; c.lineWidth=6; c.beginPath(); c.roundRect(470,465,430,120,24); c.stroke(); }
      if(T>=tGrandi) etiquetteME(c,"J'ai grandi !",600,82,56,{z:zz(T,tGrandi),coul:'#2b8a3e'});
      tab.maj(); return; }

    /* la porte ; maman trace un trait au crayon ; 1 m 20 cm */
    const x0=300, w=330;
    porteLm4E(c,x0,YD,w,YB-YD,{trait:T>=tPorte0?entreE(T,tPorte0,tPorte0+.6):0,yT:YT});
    if(T>=tMetre0) toiseLm4E(c,x0+w*.12,YT,YB,entreE(T,tMetre0-.2,tMetre0+.4));
    /* Ti Margo, dos à la porte ; le trait juste au-dessus de sa tête */
    if(T>=finTitre) margouLm4E(c,x0+w*.52,YB,(YB-YT-6)/157,{sens:-1});
    /* maman (tournée vers la porte) trace le trait ; son crayon part de sa main, la mine au bout du trait */
    const sM=1.32, tM=T>=tPorte0?1.3:0;
    if(T>=finTitre) mamanLm4E(c,800,YB+6,sM,{tend:tM,sens:-1});
    if(T>=tPorte0){ const [xm,ym]=mainMamanLm4(800,YB+6,sM,tM,-1), xp=x0+w*.8, yp=YT, L=Math.hypot(xm-xp,ym-yp), ux=(xm-xp)/L, uy=(ym-yp)/L;
      c.save(); c.translate(xp+ux*100,yp+uy*100); c.rotate(Math.atan2(-ux,uy)); crayonE(c,0,0,100,'#fcc419',16); c.restore(); }
    if(T>=tMetre0){ bandeauE(c,470,84,560,124,1);
      ecrire(c,`1${NBlm4}m`,330,88,90,CRAIE.blanc);
      if(T>=tVingt0) ecrire(c,`20${NBlm4}cm`,560,88,90*zz(T,tVingt0),'#74c0fc'); }
    if(T>=q&&T<r&&T>=tCombien) rondNombreE(c,'?',190,470,60,{z:zz(T,tCombien),coul:'#e8590c'});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd(`Combien de centimètres${NBlm4}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBlm4}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBlm4}!`);
  const rep1=[rd('Un mètre,'),rd('cent centimètres.'),rd(`Plus vingt${NBlm4}:`),rd('cent vingt centimètres.'),rd(`J'ai grandi${NBlm4}!`)];

  poserMiniature(outils,tCm0+.5,'1 m 20 cm,<br>combien de cm ?',ardoiseMini([[`120${NBlm4}cm ?`,'#ffd43b'],[`12${NBlm4}cm ?`,'#ffd43b']]));
  return { clips,FIN,titre:'Ma taille sur la porte',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      /* ⚠ « Combien de centimètres » : le 1er « centimètres » est dans la question ; B = le 2e, C = le 3e */
      choix:[[`120${NBlm4}m`,tq('A'),tq('mètres')],[`12${NBlm4}cm`,tq('B'),tq('centimètres',2)],[`120${NBlm4}cm`,tq('C'),tq('centimètres',3)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep1,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e relecture : un peu d'air entre la réponse écrite et la case A */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.rc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      /* la bonne réponse grossit un peu (1,04 au plus, au lieu de 1,14) : elle reste dans la carte */
      { const tr=T-r, tb=tC-r; document.documentElement.style.setProperty('--zbon',T>=r&&T<com&&tr>=tb?1+.04*Math.sin(Math.min(1,(tr-tb)/.8)*Math.PI):1); }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.fier();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tGrandi?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
