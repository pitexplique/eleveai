/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 06 : « Les billes de mon frère » (micro ce2_probleme_comparaison_multiplicative), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-fois-plus-short.json.
   Mon petit frère a 7 billes ; moi, 4 fois plus. Bonne réponse A (28) : 4 × 7 = 28 (la boîte de 7, quatre fois). B (11) = 4 de plus.
   Commentaire : une fourmi porte 2 miettes, un scarabée 3 fois plus : combien ? Ceinture blanche.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe6(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Une boîte de 7 billes (x0, y0 en haut à gauche ; largeur w) */
function boiteBillesDe6(c,x0,y0,w,{z=1,lueur=0}={}){ if(z<=0) return; const h=w/7.4*1.15, k=Math.min(1.12,z); c.save(); c.translate(x0+w/2,y0+h/2); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-8,-h/2-8,w+16,h+16,18); c.fill(); }
  c.fillStyle='rgba(255,255,255,.12)'; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,12); c.fill(); c.stroke();
  const p=w/7.4; for(let i=0;i<7;i++) billeE(c,-w/2+p*(i+.7),0,p*.42,COUL_BILLE[i%5]);
  c.restore(); }
/* Un sac de billes fermé (x, yBas ; largeur w) */
function sacBillesDe6(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*1.1; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#be4bdb'; c.strokeStyle='#862e9c'; c.lineWidth=5; c.beginPath(); c.moveTo(-w*.25,-h); c.quadraticCurveTo(-w*.6,-h*.5,-w/2,-h*.1); c.quadraticCurveTo(0,h*.05,w/2,-h*.1); c.quadraticCurveTo(w*.6,-h*.5,w*.25,-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-w*.28,-h-6,w*.56,14); c.restore(); }
/* Une fourmi qui porte des miettes (x, y ; s) */
function fourmiDe6(c,x,y,s,{T=0,miettes=2}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let i=0;i<3;i++) for(const sx of [-1,1]){ c.beginPath(); c.moveTo(-10+i*18,0); c.lineTo(-18+i*22+Math.sin(T*8+i)*3,sx*34); c.stroke(); }
  c.fillStyle='#343a40'; for(const [u,r] of [[-40,20],[0,16],[38,18]]){ c.beginPath(); c.arc(u,0,r,0,7); c.fill(); }
  c.beginPath(); c.moveTo(48,-12); c.lineTo(66,-34); c.moveTo(52,-8); c.lineTo(76,-20); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(44,-5,5,0,7); c.fill();
  for(let i=0;i<miettes;i++){ c.fillStyle='#f4c27a'; c.strokeStyle='#b8651b'; c.lineWidth=2; c.beginPath(); c.roundRect(-28+i*30-12,-50,26,22,6); c.fill(); c.stroke(); }
  c.restore(); }
/* Un scarabée (x, y ; s) : carapace verte brillante */
function scarabeeDe6(c,x,y,s,{T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#212529'; c.lineWidth=5; for(let i=0;i<3;i++) for(const sx of [-1,1]){ c.beginPath(); c.moveTo(-20+i*22,0); c.lineTo(-34+i*30+Math.sin(T*6+i)*3,sx*62); c.stroke(); }
  c.fillStyle='#2b8a3e'; c.strokeStyle='#0b3d1a'; c.lineWidth=4; c.beginPath(); c.ellipse(-5,0,62,48,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-67,0); c.lineTo(57,0); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(70,0,22,26,0,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-25,-22,18,8,-.3,0,7); c.fill(); c.restore(); }

FILMS['fois-plus']=function(outils){
  const DUR={'00-accroche':6.765,'01-question':11.595,'01b-reponse':8.49,'02-commentaire':12.82,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tMon=m0('Mon'), tFrere=m0('frère'), tSept0=m0('sept'), tMoi=m0('Moi'), tQuatre0=m0('quatre'), tPlus0=m0('plus');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tQuatreR=mr('Quatre'), tQuatre2=mr('quatre',2), tFois2=mr('fois',2), tSept=mr('sept'), t28=mr('vingt-huit'), tB=mr('B');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tFourmi=mc('fourmi'), tDeuxC=mc('deux'), tScarabee=mc('scarabée'), tTroisC=mc('trois'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  const BW=450, BX=i=>48+(i%2)*500, BY=i=>270+Math.floor(i/2)*100;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* la fourmi et le scarabée */
      c.fillStyle='#d8f5a2'; c.fillRect(0,0,1056,720); c.fillStyle='#c0a36e'; c.fillRect(0,360,1056,40); c.fillRect(0,640,1056,40);
      if(T>=tFourmi){ const u=entreE(T,tFourmi-.2,tFourmi+.8); fourmiDe6(c,-100+400*u,290,2.2,{T,miettes:T>=tDeuxC?2:0}); }
      if(T>=tDeuxC) pastilleDe6(c,'2 miettes',780,250,100,{z:zoom(T,tDeuxC,.5)});
      if(T>=tScarabee){ const u=entreE(T,tScarabee-.2,tScarabee+.8); scarabeeDe6(c,-140+440*u,560,1.7,{T}); }
      if(T>=tTroisC) pastilleDe6(c,'3 fois plus',780,470,100,{z:zoom(T,tTroisC,.5),coul:CRAIE.ok});
      if(T>=tCombienC) ecrire(c,'?',780,630,130*zoom(T,tCombienC,.5),'#e67700');
      tab.maj(); return; }
    /* mon frère : une boîte de 7 billes */
    if(T>=tFrere) ecrire(c,'mon frère',48,55,52*zoom(T,tFrere,.4),CRAIE.blanc,'left');
    if(T>=tSept0){ boiteBillesDe6(c,48,95,BW,{z:zoom(T,tSept0,.4),lueur:T>=r&&T>=tSept&&T<t28?.7:0}); pastilleDe6(c,'7 billes',700,130,90,{z:zoom(T,tSept0,.5)}); }
    if(T>=tMoi) ecrire(c,'moi',48,225,52*zoom(T,tMoi,.4),CRAIE.blanc,'left');
    if(T<r){
      if(T>=tMoi){ sacBillesDe6(c,170,520,190,{z:zoom(T,tMoi,.4)}); ecrire(c,'?',170,420,110,CRAIE.jaune); }
      if(T>=tQuatre0) pastilleDe6(c,'4 fois plus',640,420,110,{z:zoom(T,tQuatre0,.5),coul:CRAIE.ok});
      if(T>=q&&T>=tQCombien) ecrire(c,'?',640,600,140*zoom(T,tQCombien,.5),'#e67700');
    } else {
      /* la même boîte, quatre fois */
      for(let i=0;i<4;i++){ const t=tQuatreR+i*.25; if(T>=t) boiteBillesDe6(c,BX(i),BY(i),BW,{z:zoom(T,t,.4),lueur:T>=t28&&T<tB?.7:0}); }
      if(T>=tQuatreR){ c.strokeStyle=CRAIE.ok; c.lineWidth=5; c.beginPath(); c.moveTo(48,470); c.lineTo(998,470); c.stroke();
        ecrire(c,'4 fois plus',528,505,56*zoom(T,tQuatreR,.4),CRAIE.ok); }
      if(T>=tQuatre2){ bandeauE(c,528,605,560,120,entreE(T,tQuatre2-.2,tQuatre2+.1));
        formuleE(c,T,528,605,['4','×','7','=','28'],[tQuatre2,tFois2,tSept,t28,t28],96,[CRAIE.ok,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tB) ecrire(c,'B : 4 de plus, ce n’est pas ça !',528,690,40*zoom(T,tB,.4),CRAIE.gris);
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de billes ai-je ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('4 × 7 = 28',[tQuatre2,tFois2,tSept,t28,t28]);

  poserMiniature(outils,q-.3,'Fois<br>plus',ardoiseMini([['7 billes','#ffd43b'],['4 fois plus'],['?']]));
  return { clips,FIN,titre:'Les billes de mon frère',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['28',tq('A'),tq('vingt-huit')],['11',tq('B'),tq('onze')],['7',tq('C'),tq('sept')]],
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
      else if(T<com){ T>=t28?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
