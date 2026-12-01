/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 04 : « Le ruban des cadeaux » (micro ce1_fraction_tiers), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-tiers-short.json.
   Je coupe un ruban en trois morceaux égaux pour mes trois cadeaux. Chaque morceau : A un tiers (bonne réponse), B un demi, C un quart.
   Réponse : chaque morceau noue un cadeau ; la fraction empilée « 1 sur 3 ». Commentaire : le ruban entier, « ? tiers ». Ceinture blanche.
   ============================================================ */

const NB4=' ';
/* Un paquet cadeau : (x, yBas) = le milieu du bas, w × h ; coul = le papier ; noeud (0 → 1) : le ruban rouge noué dessus */
function cadeauFr4E(c,x,yBas,w,h,coul,{noeud=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); w*=k; h*=k; const y0=yBas-h;
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y0,w,h,10); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; for(let i=0;i<4;i++) for(let j=0;j<3;j++){ c.beginPath(); c.arc(x-w/2+w*(i+.5)/4,y0+h*(j+.5)/3,6,0,7); c.fill(); }
  if(noeud>0){ c.save(); c.globalAlpha=Math.min(1,noeud); c.fillStyle='#e03131'; c.fillRect(x-14,y0,28,h); c.fillRect(x-w/2,y0+h*.4,w,24);
    c.strokeStyle='#a61e1e'; c.lineWidth=4; for(const s of [-1,1]){ c.beginPath(); c.ellipse(x+s*30,y0-16,32,18,s*.4,0,7); c.fillStyle='#e03131'; c.fill(); c.stroke(); }
    c.beginPath(); c.arc(x,y0-8,12,0,7); c.fill(); c.restore(); } }
/* Un morceau de ruban rouge : (x, y) = le centre, w × h */
function rubanFr4(c,x,y,w,h,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,14); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#7a1414'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2+8,y-h*.22); c.lineTo(x+w/2-8,y-h*.22); c.stroke(); }
/* Des ciseaux ouverts (ouvre 0 → 1) : (x, y) = le pivot, la pointe vers le bas */
function ciseauxFr4(c,x,y,s=1,ouvre=0){ c.save(); c.translate(x,y); c.scale(s,s); const a=.12+.3*ouvre;
  for(const sg of [-1,1]){ c.save(); c.rotate(sg*a); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-6,0); c.lineTo(0,90); c.lineTo(6,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#1c7ed6'; c.lineWidth=9; c.beginPath(); c.ellipse(0,-42,16,24,0,0,7); c.stroke(); c.restore(); }
  c.fillStyle='#495057'; c.beginPath(); c.arc(0,0,6,0,7); c.fill(); c.restore(); }

FILMS['tiers']=function(outils){
  const DUR={'00-accroche':5.775,'01-question':11.94,'01b-reponse':5.07,'02-commentaire':7.285,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tCoupe0=m0('coupe'), tRuban0=m0('ruban'), tTrois0=m0('trois'), tEgaux0=m0('égaux'), tTrois0b=m0('trois',2), tCadeaux0=m0('cadeaux');
  const mq=(w,n=1)=>mot('01-question',w,n), tChaqueQ=mq('Chaque');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tTroisR=mr('Trois'), tChacune=mr('chacune'), tTiersR=mr('tiers');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTiersC=mc('tiers'), tRubanC=mc('ruban'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const GX=[220,528,836], GC=['#4dabf7','#69db7c','#fcc419'], RW=280, RH=56, RY=170;

  function salon(c){ c.fillStyle='#f3f0ff'; c.fillRect(0,0,1056,720); c.fillStyle='#c08550'; c.fillRect(0,600,1056,120); c.fillStyle='#8a5a2b'; c.fillRect(0,600,1056,12); }

  function dessiner(T){ const c=tab.c; tab.effacer(); salon(c);
    if(T>=com){ /* le ruban entier : combien de tiers ? */
      rubanFr4(c,528,300,900*Math.min(1,zz(T,com)),RH);
      if(T>=tTiersC){ bandeauE(c,528,520,420,130,1); ecrire(c,`?${NB4}tiers`,528,522,84*zz(T,tTiersC),'#ffa94d'); }
      tab.maj(); return; }

    const coupe=T>=tTrois0, e=coupe?douxE(entreE(T,tTrois0,tTrois0+.6)):0;
    const noue=T>=r?douxE(entreE(T,tChacune-.5,tChacune+.5)):0;
    /* les cadeaux */
    if(T>=tTrois0b) GX.forEach((x,i)=>cadeauFr4E(c,x,590,220,190,GC[i],{noeud:noue,z:zz(T,tTrois0b+i*.12)}));
    /* le ruban : entier, puis 3 morceaux égaux qui s'écartent ; à la réponse, chacun va nouer un cadeau */
    if(T>=tRuban0-.3){
      if(!coupe){ rubanFr4(c,528,RY,3*RW,RH);
        c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4; c.setLineDash([10,8]); for(const s of [-1,1]){ c.beginPath(); c.moveTo(528+s*RW/2,RY-RH); c.lineTo(528+s*RW/2,RY+RH); c.stroke(); } c.setLineDash([]); }
      else if(noue<1) [0,1,2].forEach(i=>{ const x0=528+(i-1)*RW*(1+.12*e), y=RY+(400-RY)*noue; c.save(); c.globalAlpha=1-noue;
        rubanFr4(c,x0+(GX[i]-x0)*noue,y,RW*(1-.3*noue),RH,{lueur:T>=r&&T>=tTroisR&&T<tChacune?1:0}); c.restore(); }); }
    if(T>=tCoupe0&&T<tEgaux0+.6) ciseauxFr4(c,528+RW/2*(T<tTrois0?1:-1),RY-60,1,.5+.5*Math.sin(T*12));
    if(T>=tEgaux0&&T<q){ bandeauE(c,528,330,720,100,1); ecrire(c,`3${NB4}morceaux égaux`,528,332,56*Math.min(1,zz(T,tEgaux0)),CRAIE.ok); }
    if(T>=q&&T<r&&T>=tChaqueQ) rondNombreE(c,'?',528,330,58,{z:zz(T,tChaqueQ),coul:'#e8590c'});
    if(T>=r&&T>=tTiersR){ c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(438,60,180,230,26); c.fill();
      fractionE(c,1,3,528,175,76,{coul:CRAIE.ok,z:zz(T,tTiersR)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Chaque morceau, c'est…")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !'); const rep1=[phraseE(`3${NB4}parts égales${NB4}:`,[tTroisR,mr('égales')]),rd.jusque('chacune')('chacune est un tiers.')];

  poserMiniature(outils,tCadeaux0+.8,'Chaque<br>morceau ?',ardoiseMini([['un tiers ?','#ffd43b'],['un demi ?','#ffd43b']]));
  return { clips,FIN,titre:'Le ruban des cadeaux',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un tiers',tq('A'),tq('tiers')],['un demi',tq('B'),tq('demi')],['un quart',tq('C'),tq('quart')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep1,suite:[] },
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
      else if(T<com){ T>=tTiersR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
