/* MOYENNE SECTION 05 « Le gros dé de la cour » (ms_quantite_voir), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §1.
   Six, c'est trois et trois : je le vois d'un coup, sans compter un par un. Ti Margo lance un gros dé bleu en mousse dans la cour :
   face trois (la ligne penchée brille d'un coup), puis face six (une colonne, l'autre, les deux).
   Question : trois dés, rouge (4) à gauche, JAUNE (6) au milieu, vert (5) à droite → le jaune. 12 s de silence. */
FILMS['voir']=function(){
  const K=kitMS({'00-accroche':9.122,'01-trois':9.847,'02-six':15.968,'03-question':11.882,'03b-reponse':17.655,'04-jeu':11.667},{cour:decorCour,salon:decorSalon},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,trois,six]=K.t;
  const m0=K.m('00-accroche'), tDe0=m0('de'), tLance=m0('lance'), tHop=m0('hop');
  const m1=K.m('01-trois'), tRegarde1=m1('regarde'), tLigne=m1('ligne'), tTrois1=m1('trois',2);
  const m2=K.m('02-six'), tHop2=m2('hop'), tIci=m2('ici'), tLa=m2('la'), tEt=m2('trois',3), tSix=m2('six',1), tSix2=m2('six',2), tOeil=m2('coup');
  const mq=K.m('03-question'), tDes=mq('des'), tMontre=mq('montre');
  const mr=K.m('03b-reponse'), tJaune=mr('jaune'), tT1=mr('trois',1), tT2=mr('encore'), tSixR=mr('six'), tRouge=mr('rouge'), tD1=mr('deux',1), tD2=mr('deux',2), tQuatre=mr('quatre'),
        tVert=mr('vert'), tMilieu=mr('milieu'), tCinq=mr('cinq');
  const mj=K.m('04-jeu'), tLanceJ=mj('lance'), tVois=mj('vois'), tBye=mj('bientot');

  function decorCour(c){ /* le ciel, l'école, la cour au soleil */
    let g=c.createLinearGradient(0,0,0,520); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,600);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(1800,96,62,0,7); c.fill(); nuageMS(c,520,110,.9); nuageMS(c,1240,70,.7);
    /* l'école : façade crème, toit, grandes fenêtres, la porte */
    c.fillStyle='#d9480f'; c.beginPath(); c.moveTo(160,250); c.lineTo(960,150); c.lineTo(1760,250); c.closePath(); c.fill();
    c.fillStyle='#fff3d6'; c.fillRect(200,250,1520,350); c.strokeStyle='#d8c39a'; c.lineWidth=6; c.strokeRect(200,250,1520,350);
    for(const x of [270,520,1180,1430]){ c.fillStyle='#a5d8ff'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(x,300,190,150,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+95,300); c.lineTo(x+95,450); c.moveTo(x,375); c.lineTo(x+190,375); c.stroke(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); c.roundRect(870,380,180,220,[24,24,0,0]); c.fill(); c.stroke();
    /* l'arbre de la cour, au bout à droite */
    c.fillStyle='#8a5a2b'; c.fillRect(1840,330,44,300); c.fillStyle='#51cf66'; for(const [x,y,rr] of [[1862,300,110],[1790,360,80],[1910,380,80]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    /* la cour : un sol clair, des lignes de jeu peintes */
    g=c.createLinearGradient(0,600,0,1080); g.addColorStop(0,'#e9e2d2'); g.addColorStop(1,'#d6cbb4'); c.fillStyle=g; c.fillRect(0,600,1920,480);
    c.fillStyle='#ced4da'; c.fillRect(0,594,1920,14);
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=10; c.beginPath(); c.ellipse(1240,1010,520,70,0,Math.PI*1.02,Math.PI*1.98); c.stroke();
    c.strokeStyle='rgba(250,176,5,.55)'; c.lineWidth=9; c.beginPath(); c.moveTo(0,1050); c.lineTo(1920,1050); c.stroke(); }
  function decorSalon(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,600); c.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,600); plancherMS(c,600); fenetreMS(c,640,70,360,330);
    /* la table : plateau en bois, deux pieds */
    c.fillStyle='#a9744f'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(980,640,760,56,14); c.fill(); c.stroke(); for(const x of [1030,1650]){ c.beginPath(); c.roundRect(x,694,48,300,8); c.fill(); c.stroke(); } }

  /* les dés : où ils sont, quelle face ; le gros dé bleu roule, s'arrête à (1250, 720) */
  const D0=[800,780,250], D1=[1250,700,330], QD=[[800,'rouge',4],[1210,'jaune',6],[1620,'vert',5]], QY=730, QS=290;
  const roule=(u,n)=>u<1?1+Math.floor(u*11)%6:n;

  function dessiner(T){
    if(T>=j){ K.debut('salon'); const u=entreE(T,tLanceJ-.1,tLanceJ+1.1), [x,y]=volMA([1150,505],[1420,505],u,190);
      ombreMS(fond,x+16,640,170*(1-.4*Math.sin(Math.PI*u)),16); deMS(fond,x,y,260,'blanc',roule(u,4),{a:4*Math.PI*douxE(u),L:()=>T>=tVois-.4?luMS(T,tVois-.4,tBye-.4):0}); K.nuit(T); return; }
    K.debut('cour');
    if(T>=q){ const R=T>=r;
      QD.forEach(([x,coul,n],i)=>{ ombreMS(fond,x+20,QY+QS/2+6,QS*.7,22);
        let lu=0, L=()=>0;
        if(R){ if(i===1){ lu=luMS(T,tJaune-.2); L=k=>Math.max(k<3?luMS(T,tT1-.15):luMS(T,tT2-.15),luMS(T,tSixR-.2,tSixR+.8)); }
          if(i===0) L=k=>Math.max(k<2?luMS(T,tD1-.15,tVert-.4):luMS(T,tD2-.15,tVert-.4),luMS(T,tQuatre-.2,tQuatre+.9));
          if(i===2) L=k=>Math.max(k===2?luMS(T,tMilieu-.3,tCinq+.2)*(.6+.4*Math.sin((T-tMilieu)*9)):0,luMS(T,tCinq-.2,tCinq+1));
        } else lu=T<K.finQ?0:0;
        if(!R&&T<tDes+1.2&&T>=tDes-.3) lu=luMS(T,tDes-.3,tDes+.6)*.6;
        deMS(fond,x,QY,QS,coul,n,{L,lueur:lu}); });
      K.nuit(T); return; }
    /* le gros dé bleu : posé, lancé (Hop !), arrêté sur trois, relancé, arrêté sur six */
    let x,y,s,a=0,n;
    if(T<tHop-.1){ [x,y,s]=D0; n=0; }
    else if(T<six){ const u=(T-tHop+.1)/1.4; [x,y]=volMA([D0[0],D0[1]],[D1[0],D1[1]],u,280); s=D0[2]+(D1[2]-D0[2])*douxE(bornMA(u)); a=4*Math.PI*douxE(bornMA(u)); n=roule(u,3); }
    else { const u=(T-tHop2+.1)/1.2; [x,y]=[D1[0],D1[1]-(u>0&&u<1?260*Math.sin(Math.PI*u):0)]; s=D1[2]; a=u>0?2*Math.PI*douxE(bornMA(u)):0; n=u<=0?3:roule(u,6); }
    ombreMS(fond,x+24,Math.max(y,D1[1]*(T<tHop-.1?0:1))+s/2+8,s*.7*(1-.35*Math.max(0,(D1[1]-y)/300)),24);
    let L=()=>0, lu=T<acc+4?luMS(T,tDe0-.2,tDe0+1.1)*.7:0;
    if(T>=trois&&T<six){ const l=luMS(T,tLigne-.25); L=()=>l; lu=l*.5; }
    if(T>=six&&n===6&&T>=tHop2+1){ L=k=>Math.max(k<3?luMS(T,tIci-.25):luMS(T,tLa-.25),luMS(T,tEt-.2,tEt+1.2)); lu=luMS(T,tSix2-.2); }
    deMS(fond,x,y,s,'bleu',n,{a,L,lueur:lu});
    if(T<tHop-.4) ceintureMS(fond,1520,92,1.15);   /* relecture 4 : dans le ciel libre, entre le nuage et le soleil, plus sur le toit ni l'arbre */
    K.nuit(T); }

  miniMS(tOeil+.4,'Six, je le vois<br><span style="color:#1c7ed6">d’un coup d’œil</span> !',{x:560,w:1300,y:24,fs:96,bas:20});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(270); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<trois) T<tLance-.3?(T<tDe0-.2?g.ouvre():g.regarde()):(T<tHop+.4?g.donne():g.regarde());
      else if(T<six) T<tRegarde1-.2?g.oups():(T<tLigne-.3?g.reflechit():(T<tTrois1+.6?g.montre():g.fier()));
      else if(T<q) T<tHop2+.4?g.donne():(T<tSix-.3?g.montre():g.fier());
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tJaune-.2?g.ouvre():(T<tSixR+.6?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.6; } } });
  f.question.rebours=12; return f;
};
