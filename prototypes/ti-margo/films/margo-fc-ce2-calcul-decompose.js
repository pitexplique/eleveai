/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 41 : « La corde à sauter » (micro ce2_calcul_decompose), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-calcul-decompose-short.json.
   Je fais 36 sauts, puis 27. Combien en tout ? A 53, B 63, C 57 → B.
   Réponse sur la droite des nombres, bonds orange : 36 + 20 = 56 (les dizaines) ; + 7 = 63 (les unités).
   Commentaire : 45 + 38 = ? Dessins propres à l'épisode (suffixe Fc41). Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc41E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc41E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* La cour : ciel, mur, sol */
function courFc41E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe8cc'; c.fillRect(-200,150,1456,240);
  c.fillStyle='#e9ecef'; c.fillRect(-200,330,1456,600); c.strokeStyle='#ced4da'; c.lineWidth=3; for(let x=0;x<1056;x+=120){ c.beginPath(); c.moveTo(x,330); c.lineTo(x-60,900); c.stroke(); } }
/* La sauteuse : Ti Margo en petit, la corde qui tourne (ph = 0..1) */
function sauteurFc41E(c,x,yBas,ph,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const saut=Math.abs(Math.sin(ph*Math.PI))*36;
  c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0,0,60,12,0,0,7); c.fill();
  c.translate(0,-saut);
  const a=ph*Math.PI*2, ry=Math.cos(a), cordeY=-110+ry*120;
  if(ry<0){ c.strokeStyle='#e64980'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,-110); c.quadraticCurveTo(0,cordeY-110*Math.sign(ry)*.0+ry*60,60,-110); c.stroke(); }
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-18,-60,14,60,6); c.roundRect(4,-60,14,60,6); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-36,-150,72,96,24); c.fill();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-100,18,36,0,0,7); c.fill();
  c.strokeStyle='#69db7c'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-130); c.lineTo(-60,-110); c.moveTo(30,-130); c.lineTo(60,-110); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-70,-118,18,26,6); c.roundRect(52,-118,18,26,6); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-182,40,34,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-200,11,0,7); c.arc(15,-200,11,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-15,-199,6,0,7); c.arc(15,-199,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-178,14,.15*Math.PI,.85*Math.PI); c.stroke();
  if(ry>=0){ c.strokeStyle='#e64980'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,-110); c.quadraticCurveTo(0,-110+ry*230,60,-110); c.stroke(); }
  c.restore(); }
/* Le compteur de sauts (un tableau d'école) */
function compteurFc41E(c,x,y,txt){ c.fillStyle='#2b8a3e'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(x-120,y-60,240,120,12); c.fill(); c.stroke(); ecrire(c,txt,x,y+4,70,'#f8f9fa'); }
/* La droite des nombres de a à b : marques = [[v, texte, couleur, instant]] ; renvoie x(v) */
function droiteFc41E(c,X0,X1,Y,a,b,marques,T){ const xv=v=>X0+(X1-X0)*(v-a)/(b-a); c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(let v=a;v<=b;v+=10){ c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-18); c.lineTo(x,Y+18); c.stroke(); ecrire(c,txt,x,Y+52,48*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb (u = 0..1 tracé), étiquette au sommet */
function bondFc41E(c,xv,Y,va,vb,u,txt,h=80){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2;
  c.strokeStyle='#f76707'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, y=Y-8-4*h*s*(1-s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16,Y-28); c.lineTo(xb+6,Y-30); c.closePath(); c.fill(); etiquetteME(c,txt,xm,Y-h-40,46,{coul:'#d9480f'}); } }

FILMS['calcul-decompose']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.05,'01-question':16.275,'01b-reponse':7.265,'02-commentaire':6.315,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tCorde0=m0('corde'), tCompte0=m0('compte'), tSauts0=m0('sauts');
  const mq=(w,k=1)=>mot('01-question',w,k), t36Q=mq('trente-six'), tPuisQ=mq('puis'), t27Q=mq('vingt-sept'), tCombienQ=mq('Combien'), tToutQ=mq('tout');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), t36R=mr('Trente-six'), tPlusR=mr('plus'), t20R=mr('vingt'), t56R=mr('cinquante-six'), tPlusR2=mr('plus',2), t7R=mr('sept'), t63R=mr('soixante-trois'), tSautsR=mr('sauts');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t45C=mc('quarante-cinq'), tPlusC=mc('plus'), t38C=mc('trente-huit'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;
  const X0=110, X1=950, Y=540;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 45 + 38 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc41E(c,T,528,360,[['45',t45C,JA],['+',tPlusC,BL],['38',t38C,JA],['=',t38C+.4,BL],['?',t38C+.4,'#ff8787']],120,900);
      tab.maj(); return; }
    courFc41E(c);
    const enQ=T>=q, enR=T>=r;
    /* le compteur : 36, puis 36 + 27 */
    const n=!enQ?Math.floor(Math.max(0,T-tCompte0)*3):enR?(T>=t63R?63:36):(T>=t27Q?27:36);
    sauteurFc41E(c,enR?880:300,390,(T*1.6)%1,1.3);
    if(T>=tCompte0&&!enR&&!(enQ&&T>=t27Q)) compteurFc41E(c,760,240,String(Math.min(n,36)));
    if(!enQ){ if(T>=tCorde0){ bandeauFc41E(c,528,62,600,96); ligneFc41E(c,T,528,64,[['la corde',tCorde0,BL],['à sauter',tCorde0+.3,JA]],58,560); } tab.maj(); return; }
    /* la droite des nombres, de 30 à 70 */
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(60,410,940,230,26); c.fill();
    const marques=[[36,'36','#1864ab',t36Q]]; if(enR){ if(T>=t56R) marques.push([56,'56','#d9480f',t56R]); if(T>=t63R) marques.push([63,'63','#2b8a3e',t63R]); }
    const xv=droiteFc41E(c,X0,X1,Y,30,70,marques,T);
    if(!enR){ if(T>=t36Q) bandeauFc41E(c,528,62,640,96); ligneFc41E(c,T,528,64,[['36',t36Q,'#74c0fc'],['+',tPuisQ,BL],['27',t27Q,JA],['=',tCombienQ,BL],['?',tCombienQ,'#ff8787']],64,600);
      if(T>=t27Q) etiquetteME(c,'+ 27 sauts',760,240,60,{z:zoom(T,t27Q,.45),coul:'#e67700'}); }
    else { bondFc41E(c,xv,Y,36,56,entreE(T,tPlusR,t20R+.4),'+ 20',80); bondFc41E(c,xv,Y,56,63,entreE(T,tPlusR2,t7R+.3),'+ 7',60);
      if(T>=t36R) bandeauFc41E(c,528,62,760,96);
      ligneFc41E(c,T,528,64,[['36',t36R,'#74c0fc'],['+',tPlusR,'#ffa94d'],['20',t20R,'#ffa94d'],['+',tPlusR2,'#ffa94d'],['7',t7R,'#ffa94d'],['=',t63R,BL],['63',t63R,OK]],64,720);
      if(T>=t20R) etiquetteME(c,'les dizaines',330,230,44,{z:zoom(T,t20R,.45),coul:'#1864ab'});
      if(T>=t7R) etiquetteME(c,'les unités',640,330,44,{z:zoom(T,t7R,.45),coul:'#2b8a3e'});
      if(T>=t63R){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(238,660,580,56,28); c.fill(); ligneFc41E(c,T,528,690,[['36',t63R,BL],['+',t63R,BL],['27',t63R,BL],['=',t63R,BL],['63',t63R,OK],['sauts',tSautsR,BL]],44,540); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Je fais trente-six sauts,'),qd('puis vingt-sept.'),qd('Combien de sauts'),qd(`en tout${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('36 + 20 + 7 = 63',[t36R,tPlusR,t20R,tPlusR2,t7R,t63R,t63R])];

  poserMiniature(outils,tCombienQ+.5,`36 + 27${NBSP}?`,ardoiseMini([['36 sauts','#ffd43b'],['puis 27'],['en tout ?']]));
  return { clips,FIN,titre:'La corde à sauter',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['53',tq('A'),tq('cinquante-trois')],['63',tq('B'),tq('soixante-trois')],['57',tq('C'),tq('cinquante-sept')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=t63R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
