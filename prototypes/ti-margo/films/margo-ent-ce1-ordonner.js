/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 11 : « L'âge des tortues » (micro ce1_entier_ordonner), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-ordonner-short.json.
   Trois tortues géantes : 80 ans, 108 ans, 99 ans. De la plus jeune à la plus vieille → C (80, 99, 108).
   À la réponse, les tortues avancent en file : 80 < 99 < 108. Commentaire : 507, 570, 517 dans l'ordre décroissant. Ceinture blanche.
   ⚠ Dans la question, « à » (« de la plus jeune à la plus vieille ») compte comme un « A » : le choix A est le 2e « A ».
   ============================================================ */

/* Une tortue géante (x = milieu, yBas), tête à droite ; txt : l'étiquette sur la carapace */
function tortueEx11E(c,x,yBas,s=1,{T=0,lueur=0,txt='',zt=1,coulTxt='#212529',marche=0,k=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-80,170,110,0,0,7); c.fill(); }
  const p=marche*Math.sin(T*9)*8;
  c.fillStyle='#8ce99a'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  for(const [u,d] of [[-80,p],[-30,-p],[40,p],[85,-p]]){ c.beginPath(); c.roundRect(u-17+d,-44,34,44,12); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(150,-70+Math.sin(T*1.5+k)*3,40,30,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(166,-78+Math.sin(T*1.5+k)*3,5,0,7); c.fill();
  c.fillStyle=['#a9772c','#8f5b20','#b5813a'][k%3]; c.strokeStyle='#5c3a1e'; c.lineWidth=5;
  c.beginPath(); c.moveTo(-130,-34); c.quadraticCurveTo(-125,-190,0,-196); c.quadraticCurveTo(125,-190,130,-34); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(92,58,30,.6)'; c.lineWidth=4; for(const [a,b] of [[-70,-150],[0,-165],[70,-150],[-90,-80],[90,-80]]){ c.beginPath(); c.arc(a,b,30,0,7); c.stroke(); }
  if(txt&&zt>0){ const kz=Math.min(1.12,zt); c.save(); c.translate(0,-112); c.scale(kz,kz); c.fillStyle='#fff'; c.strokeStyle='#5c3a1e'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-118,-44,236,88,20); c.fill(); c.stroke(); ecrire(c,txt,0,3,66,coulTxt); c.restore(); }
  c.restore(); }

FILMS['ordonner']=function(outils){
  const DUR={'00-accroche':8.65,'01-question':20.035,'01b-reponse':7.02,'02-commentaire':10.74,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tVoici0=m0('Voici'), tTortues0=m0('tortues'), tQV0=m0('quatre-vingts'), tHuit0=m0('huit'), tQVDN0=m0('quatre-vingt-dix-neuf');
  const mq=(w,n=1)=>mot('01-question',w,n), tJeune=mq('jeune'), tVieille=mq('vieille');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tQVr=mr('Quatre-vingts'), tQVDNr=mr('quatre-vingt-dix-neuf'), tHuitR=mr('huit'), tCroissant=mr('croissant');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDecC=mc('décroissant'), tSeptC=mc('sept'), tSDC=mc('soixante-dix'), tDSC=mc('dix-sept'), tDis=mc('Dis-le');
  const finTitre=tVoici0-.08;

  const SX=[170,528,886], YB=560;
  /* les tortues : [âge, place au début, place à la fin, instant dit] */
  const TO=[['80 ans',0,0,tQV0],['108 ans',1,2,tHuit0],['99 ans',2,1,tQVDN0]];
  const TR=[tQVr,tHuitR,tQVDNr];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 507, 570, 517, dans l'ordre décroissant */
      c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,560,1056,160);
      [['507',tSeptC],['570',tSDC],['517',tDSC]].forEach(([n,t],i)=>{ if(T<t-.4) return; tortueEx11E(c,SX[i]-30,560,1.02,{T,txt:T>=t?n:'',zt:zoom(T,t,.45),k:i}); });
      if(T>=tDecC){ bandeauE(c,528,120,720,120,entreE(T,tDecC-.2,tDecC+.1)); ecrire(c,'ordre décroissant ?',528,122,58*zoom(T,tDecC,.4),'#ffa94d'); }
      tab.maj(); return; }

    c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,YB-10,1056,170);
    c.fillStyle='#69db7c'; for(let k=0;k<16;k++){ const x=(k*131)%1056, y=YB+30+(k*41)%90; c.beginPath(); c.ellipse(x,y,22,7,0,0,7); c.fill(); }
    const u=T>=r?douxE(entreE(T,r+.2,tQVr-.1)):0;
    TO.forEach(([txt,p0,p1,t],i)=>{ if(T<tTortues0+i*.15) return;
      const x=SX[p0]+(SX[p1]-SX[p0])*u-30, lu=T>=r&&T>=TR[i]?.9:0;
      tortueEx11E(c,x,YB,1.02,{T,txt:T>=t?txt:'',zt:zoom(T,t,.45),lueur:lu,marche:u>0&&u<1?1:0,k:i,coulTxt:lu?'#2b8a3e':'#212529'}); });
    if(T>=q&&T<r){ if(T>=tJeune) ecrire(c,'la plus jeune',205,150,54*zoom(T,tJeune,.4),'#1864ab'); if(T>=tVieille) ecrire(c,'la plus vieille',845,150,54*zoom(T,tVieille,.4),'#e8590c');
      if(T>=tVieille){ c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(420,150); c.lineTo(600,150); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.moveTo(620,150); c.lineTo(594,134); c.lineTo(594,166); c.closePath(); c.fill(); } }
    if(T>=r&&T>=tQVr){ bandeauE(c,528,650,720,110,entreE(T,tQVr-.2,tQVr+.1));
      formuleE(c,T,528,650,['80','<','99','<','108'],[tQVr,tQVDNr,tQVDNr,tHuitR,tHuitR],80,[CRAIE.blanc,'#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.blanc]); }
    if(T>=r&&T>=tCroissant) ecrire(c,'ordre croissant',528,120,72*zoom(T,tCroissant,.4),'#2b8a3e');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Range-les de la plus jeune à la plus vieille.')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('80 < 99 < 108',[tQVr,tQVDNr,tQVDNr,tHuitR,tHuitR]);
  const rep2=phraseE("C'est l'ordre croissant.",[mr("c'est"),mr("l'ordre"),tCroissant]);

  poserMiniature(outils,q-.3,"L'âge des<br>tortues",ardoiseMini([['80 · 108 · 99','#ffd43b'],['la plus jeune ?']]));
  return { clips,FIN,titre:"L'âge des tortues",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['108, 99, 80',tq('A',2),tq('quatre-vingts')],['99, 80, 108',tq('B'),tq('huit',2)],['80, 99, 108',tq('C'),tq('huit',3)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tCroissant?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
