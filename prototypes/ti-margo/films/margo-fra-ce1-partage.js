/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 01 : « Le gâteau des deux frères » (micro ce1_fraction_partage), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-partage-short.json.
   Maman coupe un gâteau pour mon frère et moi. Quelle découpe est juste ? A une grosse part et une petite, B deux moitiés égales,
   C trois parts → bonne réponse B ; chaque moitié glisse dans une assiette.
   Commentaire : une pizza et trois amis : « ? parts égales ». Ceinture blanche.
   ============================================================ */

const NB1=' ';
/* Le dessus d'un gâteau rond (glaçage rose, bord de crème, cerises) : (x, y) = le centre, r = le rayon */
function gateauFr1E(c,x,y,r,{z=1}={}){ if(z<=0) return; const R=r*Math.min(1.15,z);
  c.fillStyle='#ffc9c9'; c.strokeStyle='#c2255c'; c.lineWidth=Math.max(4,R*.045); c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
  c.strokeStyle='#fff'; c.lineWidth=R*.07; c.setLineDash([R*.08,R*.07]); c.beginPath(); c.arc(x,y,R*.86,0,7); c.stroke(); c.setLineDash([]);
  for(const [u,v] of [[-.4,-.3],[.35,-.38],[.05,.05],[-.3,.42],[.42,.3]]){ c.fillStyle='#c92a2a'; c.beginPath(); c.arc(x+u*R,y+v*R,R*.09,0,7); c.fill();
    c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x+u*R-R*.03,y+v*R-R*.03,R*.025,0,7); c.fill(); } }
/* Une part de gâteau (secteur) : de l'angle a0 sur da (radians), (x, y) = le centre du gâteau */
function partGateauFr1E(c,x,y,r,a0,da,{lueur=0}={}){ c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a0,a0+da); c.closePath();
  c.fillStyle='#ffc9c9'; c.fill(); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=Math.max(5,r*.05); c.lineJoin='round'; c.stroke(); }
/* Un gâteau coupé : angles = [degrés] (des parts dans le sens des aiguilles, depuis le haut) ; pâle → les autres choix s'effacent */
function decoupeFr1E(c,x,y,r,angles,{z=1,lueur=0,pale=0}={}){ if(z<=0) return; const R=r*Math.min(1.15,z);
  c.save(); c.globalAlpha=1-.65*pale;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,R*1.2,0,7); c.fill(); }
  let a=-Math.PI/2; for(const d of angles){ const da=d*Math.PI/180; partGateauFr1E(c,x,y,R,a,da); a+=da; }
  c.fillStyle='#c92a2a'; for(const [u,v] of [[-.4,-.3],[.35,-.38],[-.3,.42],[.42,.3]]){ c.beginPath(); c.arc(x+u*R,y+v*R,R*.08,0,7); c.fill(); }
  c.restore(); }
/* La même découpe en petit, pour la carte (SVG) */
function svgDecoupeFr1(angles){ let a=-90, p='';
  for(const d of angles){ const r=34, x0=40+r*Math.cos(a*Math.PI/180), y0=40+r*Math.sin(a*Math.PI/180), b=a+d, x1=40+r*Math.cos(b*Math.PI/180), y1=40+r*Math.sin(b*Math.PI/180);
    p+=`<path d="M40 40 L${x0.toFixed(1)} ${y0.toFixed(1)} A34 34 0 ${d>180?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z"/>`; a=b; }
  return `<svg width="80" height="80" viewBox="0 0 80 80" style="vertical-align:middle"><g fill="#ffc9c9" stroke="#c2255c" stroke-width="4" stroke-linejoin="round">${p}</g></svg>`; }
/* Une pizza entière vue de dessus : (x, y) = le centre */
function pizzaFr1E(c,x,y,r,{z=1}={}){ if(z<=0) return; const R=r*Math.min(1.15,z);
  c.fillStyle='#e8a849'; c.strokeStyle='#a8641c'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y,R*.84,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(x,y,R*.78,0,7); c.fill();
  c.fillStyle='#c92a2a'; for(const [u,v] of [[-.4,-.3],[.35,-.4],[0,0],[-.35,.4],[.45,.25],[.05,-.6],[.1,.6]]){ c.beginPath(); c.arc(x+u*R,y+v*R,R*.1,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; for(const [u,v] of [[-.15,-.25],[.25,.05],[-.5,.1]]){ c.beginPath(); c.ellipse(x+u*R,y+v*R,R*.07,R*.035,u*3,0,7); c.fill(); } }
/* Maman : robe bleue, cheveux bruns en chignon ; (x, yBas) = les pieds (≈ 330 px à s = 1) */
function mamanFr1E(c,x,yBas,s=1,{tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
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

FILMS['partage']=function(outils){
  const DUR={'00-accroche':4.6,'01-question':8.325,'01b-reponse':6.45,'02-commentaire':10.2,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix svg{width:74px;height:74px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaman0=m0('Maman'), tGateau0=m0('gâteau'), tFrere0=m0('frère'), tMoi0=m0('moi');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle'), tAq=mq('A'), tBq=mq('B'), tCq=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDeux=mr('Deux'), tChacun=mr('chacun'), tMiam=mr('Miam');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tPizzaC=mc('pizza'), tTroisC=mc('trois'), tAmisC=mc('amis'), tPartsC=mc('parts'), tDis=mc('Dis-le');
  const finTitre=tMaman0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const COUPES=[[250,110],[180,180],[120,120,120]], CX=[185,528,871];

  function cuisine(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
    c.fillStyle='#ffe8cc'; for(let i=0;i<12;i++) for(let j=0;j<4;j++) if((i+j)%2) c.fillRect(i*90,40+j*80,90,80);
    c.fillStyle='#c08550'; c.fillRect(0,470,1056,250); c.fillStyle='#8a5a2b'; c.fillRect(0,470,1056,16); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* une pizza, trois amis : en combien de parts égales ? */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      pizzaFr1E(c,420,215,170,{z:zz(T,com)});
      if(T>=tTroisC) [[300,0],[528,2],[756,4]].forEach(([x,k],i)=>{ if(T>=tTroisC+i*.15) enfantE(c,x,712,1.3,{k,T}); });
      if(T>=tTroisC) rondNombreE(c,'3',130,560,56,{z:zz(T,tTroisC)});
      if(T>=tPartsC){ bandeauE(c,800,110,470,110,1); ecrire(c,`?${NB1}parts égales`,800,112,54*zz(T,tPartsC),'#ffa94d'); }
      tab.maj(); return; }

    if(T>=r&&T>=tDeux){ /* les deux moitiés glissent chacune dans une assiette */
      cuisine(c); const u=douxE(entreE(T,tChacun-.3,tChacun+.6));
      assietteCraie(c,300,600,330); assietteCraie(c,756,600,330);
      const y=330+220*u;
      partGateauFr1E(c,528-20-208*u,y,170,Math.PI/2,Math.PI,{lueur:T<tChacun?1:0});
      partGateauFr1E(c,528+20+208*u,y,170,-Math.PI/2,Math.PI,{lueur:T<tChacun?1:0});
      bandeauE(c,528,80,560,110,1); ecrire(c,`2${NB1}parts égales`,528,82,66*zz(T,tDeux),CRAIE.ok);
      tab.maj(); return; }

    if(T>=q){ /* trois découpes : A, B, C */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      const lu=T>=r&&T>=tB;
      [tAq,tBq,tCq].forEach((t,i)=>{ if(T<q+.3) return;
        decoupeFr1E(c,CX[i],310,150,COUPES[i],{z:zz(T,q+.3+i*.15),lueur:lu&&i===1?1:0,pale:lu&&i!==1?1:0});
        if(T>=t) rondNombreE(c,'ABC'[i],CX[i],560,52,{z:zz(T,t),coul:lu&&i===1?CRAIE.ok:CRAIE.jaune}); });
      tab.maj(); return; }

    /* la cuisine : maman, le gâteau, mon frère, deux assiettes */
    cuisine(c);
    if(T>=tMaman0-.3) mamanFr1E(c,140,705,1.55,{tend:T>=tGateau0?1:0});
    if(T>=tGateau0) gateauFr1E(c,520,400,150,{z:zz(T,tGateau0)});
    if(T>=tFrere0) enfantE(c,930,712,1.6,{k:2,T});
    if(T>=tMoi0){ assietteCraie(c,350,610,240,zz(T,tMoi0)); assietteCraie(c,730,610,240,zz(T,tMoi0)); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle découpe est juste ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE(`2${NB1}parts égales${NB1}:`,[tDeux,mr('égales')]), rep2=phraseE('chacun la même chose !',[tChacun,mr('la'),mr('même'),mr('chose')]);

  poserMiniature(outils,q-.3,'Quelle découpe<br>est juste ?',
    `<svg width="1010" height="300" viewBox="0 0 1010 300">`+COUPES.map((a,i)=>`<g transform="translate(${30+i*330} 0) scale(3.4)">${svgDecoupeFr1(a).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`).join('')+'</svg>');
  return { clips,FIN,titre:'Le gâteau des deux frères',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,tDeux,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[svgDecoupeFr1(COUPES[0]),tq('A'),tq('A')],[svgDecoupeFr1(COUPES[1]),tq('B'),tq('B')],[svgDecoupeFr1(COUPES[2]),tq('C'),tq('C')]],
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
      else if(T<com){ T>=tMiam?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
