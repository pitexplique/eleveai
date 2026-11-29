/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 05 : « Les roues des tricycles » (micro ce1_probleme_multiplicatif), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-multiplicatif-short.json.
   6 tricycles, 3 roues chacun. Bonne réponse A (18) : 6 groupes de 3, 6 × 3 = 18 ; B (9) = on a ajouté 6 et 3.
   Commentaire : 4 araignées, 8 pattes chacune : combien de pattes ? Ceinture blanche.
   ============================================================ */

/* Un tricycle vu de côté : grande roue avant, deux roues arrière (l'une derrière l'autre) ; (x, yBas) ; w = longueur */
function tricycleOp5E(c,x,yBas,w,coul,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.1,z); c.scale(k,k);
  const R=w*.2, r=w*.13, xa=w*.3, xr=-w*.3;
  const roue=(cx,cy,rr)=>{ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(cx,cy,rr*1.35,0,7); c.fill(); }
    c.fillStyle='#343a40'; c.beginPath(); c.arc(cx,cy,rr,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(cx,cy,rr*.6,0,7); c.fill();
    c.fillStyle='#495057'; c.beginPath(); c.arc(cx,cy,rr*.18,0,7); c.fill(); };
  roue(xr-w*.08,-r-w*.03,r);
  c.strokeStyle=coul; c.lineWidth=w*.05; c.lineCap='round';
  c.beginPath(); c.moveTo(xr,-r); c.lineTo(xa-w*.08,-R*2.1); c.moveTo(xa,-R); c.lineTo(xa-w*.08,-R*2.3); c.lineTo(xa-w*.18,-R*2.5); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(xr-w*.02,-r-w*.2,w*.24,w*.07,8); c.fill();
  c.lineCap='butt'; roue(xr+w*.06,-r,r); roue(xa,-R,R); c.restore(); }
/* Une araignée gentille (centre, taille) ; ses 8 pattes */
function araigneeOp5E(c,x,y,s,{z=1,lueur=0,T=0,k=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const e=s*Math.min(1.1,z); c.scale(e,e);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,0,92,0,7); c.fill(); }
  c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round';
  for(const sx of [-1,1]) for(let i=0;i<4;i++){ const a=-.75+i*.5, b=Math.sin(T*3+i+k)*.05; c.beginPath(); c.moveTo(sx*18,-4+i*6);
    c.quadraticCurveTo(sx*55,-36+i*20+b*40,sx*(78-i*2),12+i*14); c.stroke(); }
  c.lineCap='butt'; c.fillStyle='#5f3dc4'; c.beginPath(); c.ellipse(0,8,34,30,0,0,7); c.fill(); c.beginPath(); c.arc(0,-26,22,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-8,-30,7,0,7); c.arc(8,-30,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-7,-29,3.5,0,7); c.arc(9,-29,3.5,0,7); c.fill();
  c.restore(); }

FILMS['multiplicatif']=function(outils){
  const DUR={'00-accroche':7.425,'01-question':12.04,'01b-reponse':9.25,'02-commentaire':10.55,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tSix0=m0('six'), tTrois0=m0('trois'), tRoues0=m0('roues');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tSixG=mr('Six'), tGroupes=mr('groupes'), tTroisG=mr('trois'), tSix=mr('six',2), tFois=mr('fois'), tTrois=mr('trois',2), tDixHuit=mr('dix-huit'), tB=mr('B'), tSixB=mr('six',3), tTroisB=mr('trois',3);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuatreC=mc('quatre'), tHuitC=mc('huit'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  const TRI=[[190,360],[528,360],[866,360],[190,610],[528,610],[866,610]], COUL=['#e64980','#4dabf7','#51cf66','#fab005','#cc5de8','#ff922b'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 4 araignées, 8 pattes chacune */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      [[160,330],[405,330],[650,330],[895,330]].forEach(([x,y],i)=>{ const t=tQuatreC+i*.15; if(T>=t) araigneeOp5E(c,x,y,1.25,{z:zoom(T,t,.4),T,k:i,lueur:T>=tHuitC&&T<tHuitC+1.4?.6:0}); });
      if(T>=tQuatreC) rondNombreE(c,'4',528,110,52,{z:zoom(T,tQuatreC,.5)});
      if(T>=tHuitC) ecrire(c,'8 pattes chacune',528,540,62*zoom(T,tHuitC,.4),'#b197fc');
      if(T>=tCombienC) ecrire(c,'?',528,650,120*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }

    /* la cour de la crèche */
    c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#ffe8cc'; c.fillRect(0,420,1056,300);
    c.fillStyle='#ffd8a8'; for(let x=0;x<1056;x+=132) c.fillRect(x,180,6,240);
    TRI.forEach(([x,y],i)=>{ const t=tSix0+i*.15; if(T<t-.2) return;
      const lu=T>=r&&((T>=tGroupes+i*.25&&T<tGroupes+i*.25+.6)||(T>=tDixHuit&&T<tB))?.8:0;
      tricycleOp5E(c,x,y,250,COUL[i],{z:T>=q?1:zoom(T,t-.2,.4),lueur:lu}); });
    if(T<r){
      if(T>=tSix0) rondNombreE(c,'6',260,80,50,{z:zoom(T,tSix0,.5)});
      if(T>=tTrois0) ecrire(c,'3 roues chacun',640,80,62*zoom(T,tTrois0,.4),'#e8590c');
      if(T>=q&&T>=tQCombien) ecrire(c,'?',528,470,120*zoom(T,tQCombien,.5),'#e67700'); }
    else {
      if(T>=tSixG&&T<tSix) ecrire(c,'6 groupes de 3',528,80,64*zoom(T,tSixG,.4),CRAIE.jaune);
      if(T>=tSix){ bandeauE(c,528,80,600,124,entreE(T,tSix-.2,tSix+.1));
        formuleE(c,T,528,80,['6','×','3','=','18'],[tSix,tFois,tTrois,tDixHuit,tDixHuit],92,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
      if(T>=tB){ bandeauE(c,528,486,560,80,1); ecrire(c,'B : on a ajouté 6 + 3',528,486,52*zoom(T,tB,.4),'#ced4da'); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de roues en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 × 3 = 18',[tSix,tFois,tTrois,tDixHuit,tDixHuit]);

  poserMiniature(outils,q-.3,'Des groupes<br>pareils',ardoiseMini([['6 tricycles','#ffd43b'],['3 roues chacun'],['× ?']]));
  return { clips,FIN,titre:'Les roues des tricycles',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['18',tq('A'),tq('dix-huit')],['9',tq('B'),tq('neuf')],['36',tq('C'),tq('trente-six')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tDixHuit?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
