/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 05 : « Le saut en longueur » (micro ce1_longueur_comparer), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-comparer-short.json.
   Au bac à sable du stade : Léo a sauté 2 m, moi 150 cm (traces dessinées à la bonne proportion). Qui a sauté le plus loin ?
   A Ti Margo, B Léo (bonne réponse), C pareil. Réponse : « 2 m = 200 cm », « 200 cm > 150 cm ».
   Commentaire : « 3 m » ou « 250 cm » ? Ceinture blanche.
   ⚠ « Léo a sauté », « Qui a sauté » : ce « a » compte pour un « A » ; le choix A est le 2e « A » de la question.
   ============================================================ */

const NBlm5=' ';
/* Le stade : ciel, gradins verts, la piste, le bac à sable (de X0 à 1030) */
function stadeLm5E(c,X0){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,90,1056,80); c.fillStyle='#51cf66'; for(let x=0;x<1056;x+=50) c.fillRect(x,90,24,80);
  c.fillStyle='#e8590c'; c.fillRect(0,170,1056,550); c.fillStyle='#ffd8a8'; c.beginPath(); c.roundRect(X0-10,200,1056-X0,500,30); c.fill();
  c.fillStyle='rgba(230,119,0,.25)'; for(let k=0;k<60;k++){ c.beginPath(); c.arc(X0+(k*137)%(1000-X0),210+(k*71)%480,4,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.fillRect(X0-26,200,20,500); }
/* La trace d'un saut : l'empreinte dans le sable en x, sur la ligne y */
function traceLm5E(c,x,y){ c.fillStyle='rgba(166,107,58,.55)'; c.beginPath(); c.ellipse(x-14,y+10,24,14,0,0,7); c.ellipse(x+18,y+4,24,14,0,0,7); c.fill(); }

FILMS['comparer']=function(outils){
  const DUR={'00-accroche':8.085,'01-question':11.905,'01b-reponse':9.86,'02-commentaire':9.085,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{line-height:1.04!important;margin-bottom:12px!important;} #carte .choix.bon{transform:scale(var(--zbon,1))!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSaut0=m0('saut'), tLeo0=m0('Léo'), tM0=m0('mètres'), tMoi0=m0('Moi'), tCm0=m0('centimètres');
  const mq=(w,n=1)=>mot('01-question',w,n), tLoin=mq('loin');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCents=mr('cents'), tCm=mr('centimètres'), tCents2=mr('cents',2), tPlus=mr('plus'), tCinq=mr('cinquante'), tBravo=mr('Bravo');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tCmC=mc('centimètres'), tLongC=mc('long'), tDis=mc('Dis-le');
  const finTitre=tSaut0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const X0=110, M=400, YL=370, YT=590;   /* le bord du bac, 1 m = 400 px, les deux couloirs */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 3 m ou 250 cm ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tTroisC) etiquetteME(c,`3${NBlm5}m`,190,330,110,{z:zz(T,tTroisC)});
      if(T>=tCmC) etiquetteME(c,`250${NBlm5}cm`,770,330,110,{z:zz(T,tCmC)});
      if(T>=tCmC) ecrire(c,'ou',420,340,84,'#495057');
      if(T>=tLongC){ bandeauE(c,528,560,640,150,1); ecrire(c,'le plus long ?',528,564,72*zz(T,tLongC),'#ffa94d'); }
      tab.maj(); return; }

    stadeLm5E(c,X0);
    const leo=T>=tLeo0, moi=T>=tMoi0, gLeo=T>=r&&T>=tBravo;
    if(leo){ const x=X0+2*M; traceLm5E(c,x,YL+30);
      if(gLeo){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.roundRect(X0-6,YL-50,2*M+60,120,30); c.fill(); }
      c.strokeStyle='#1971c2'; c.lineWidth=7; c.setLineDash([16,12]); c.beginPath(); c.moveTo(X0,YL+30); c.lineTo(X0+2*M*douxE(entreE(T,tLeo0,tLeo0+.8)),YL+30); c.stroke(); c.setLineDash([]);
      if(T>=tLeo0+.6) fanionE(c,x,YL+40,200,'#1971c2',T);
      etiquetteME(c,'Léo',X0+120,YL-50,52,{z:zz(T,tLeo0),fond:'#e7f5ff'});
      if(T>=tM0) etiquetteME(c,`2${NBlm5}m`,x-140,YL-80,64,{z:zz(T,tM0),coul:'#1864ab',lueur:gLeo?1:0}); }
    if(moi){ const x=X0+1.5*M; traceLm5E(c,x,YT+30);
      c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.setLineDash([16,12]); c.beginPath(); c.moveTo(X0,YT+30); c.lineTo(X0+1.5*M*douxE(entreE(T,tMoi0,tMoi0+.8)),YT+30); c.stroke(); c.setLineDash([]);
      if(T>=tMoi0+.6) fanionE(c,x,YT+40,200,'#2b8a3e',T);
      /* « Ti Margo » à droite de la ligne d'appel (ni sur elle, ni sur la bordure) ; « 150 cm » entre lui et le drapeau */
      /* 3e relecture : les deux étiquettes écartées (12 px entre elles avant) */
      etiquetteME(c,'Ti Margo',X0+165,YT-50,46,{z:zz(T,tMoi0),fond:'#ebfbee'});
      if(T>=tCm0) etiquetteME(c,`150${NBlm5}cm`,x-145,YT-80,60,{z:zz(T,tCm0),coul:'#2b8a3e'}); }
    if(T>=q&&T<r&&T>=tLoin) rondNombreE(c,'?',960,490,60,{z:zz(T,tLoin),coul:'#e8590c'});
    if(T>=r&&T>=tCents){ /* 2 m = 200 cm ; 200 cm > 150 cm */
      /* en haut à gauche, sur les gradins : il ne cache ni le drapeau de Léo, ni « 2 m » */
      /* 4e relecture : pastille descendue et moins haute (9 px du cadre du haut, elle mordait sur le sable) */
      c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(130,34,520,154,28); c.fill();
      ecrire(c,`2${NBlm5}m = 200${NBlm5}cm`,390,78,50*zz(T,tCents),'#74c0fc');
      if(T>=tCents2) ecrire(c,`200${NBlm5}cm`,268,150,50*zz(T,tCents2),'#74c0fc');
      if(T>=tPlus) ecrire(c,'>',388,150,56*zz(T,tPlus),CRAIE.ok);
      if(T>=tCinq) ecrire(c,`150${NBlm5}cm`,510,150,50*zz(T,tCinq),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Qui a sauté'),qd(`le plus loin${NBlm5}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBlm5}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBlm5}!`);
  const rep1=[rd("Deux mètres,"),rd("c'est deux cents"),rd('centimètres.'),   /* 3e relecture : « deux cents centimètres. » touchait presque les bords de la carte */
    rd("Deux cents, c'est plus"),rd('que cent cinquante.'),rd(`Bravo Léo${NBlm5}!`)];

  poserMiniature(outils,tCm0+.6,'Qui a sauté<br>le plus loin ?',ardoiseMini([[`2${NBlm5}m ?`,'#74c0fc'],[`150${NBlm5}cm ?`,'#8ce99a']]));
  return { clips,FIN,titre:'Le saut en longueur',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      /* ⚠ « Qui a sauté » : A = le 2e « A » */
      choix:[['Ti Margo',tq('A',2),tq('Margo')],['Léo',tq('B'),tq('Léo')],['pareil',tq('C'),tq('pareil')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep1,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e et 3e relectures : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      /* la bonne réponse grossit un peu (1,04 au plus, au lieu de 1,14) : elle reste dans la carte */
      { const tr=T-r, tb=tB-r; document.documentElement.style.setProperty('--zbon',T>=r&&T<com&&tr>=tb?1+.04*Math.sin(Math.min(1,(tr-tb)/.8)*Math.PI):1); }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tBravo?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
