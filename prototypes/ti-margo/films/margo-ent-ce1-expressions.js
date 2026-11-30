/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 09 : « Le nombre mystère » (micro ce1_entier_expressions), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-expressions-short.json.
   Trois ballons cachent des nombres ; trois indices : « > 50 », « < 60 », « finit par 2 ». Bonne réponse B (52).
   Les ballons se découvrent (58, 52, 62) ; à la réponse, 50 < 52 < 60, le ballon B s'envole.
   Commentaire : « 310 < ? < 320 ». Ceinture blanche.
   ============================================================ */

/* Un indice dans une pastille (centre, largeur) ; ok : coche verte à droite */
function indiceEx9E(c,txt,x,y,w,{z=1,ok=0,taille=58}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-44,w,88,44); c.fill(); c.stroke();
  ecrire(c,txt,ok>0?-24:0,3,taille,CRAIE.jaune);
  if(ok>0){ c.save(); c.globalAlpha=Math.min(1,ok); ecrire(c,'✓',w/2-34,2,58,CRAIE.ok); c.restore(); }
  c.restore(); }

FILMS['expressions']=function(outils){
  const DUR={'00-accroche':10.035,'01-question':12.185,'01b-reponse':6.51,'02-commentaire':8.33,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tNombre0=m0('nombre'), tSup0=m0('supérieur'), tCinquante0=m0('cinquante'), tInf0=m0('inférieur'), tSoixante0=m0('soixante'), tFinit0=m0('finit'), tDeux0=m0('deux');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuel=mq('Quel'), tA=mq('A'), tCH=mq('cinquante-huit'), tBq=mq('B'), tCD=mq('cinquante-deux'), tCq=mq('C'), tSD=mq('soixante-deux');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCDr=mr('Cinquante-deux'), tEntreR=mr('entre'), tCinquanteR=mr('cinquante'), tSoixanteR=mr('soixante'), tFinitR=mr('finit'), tDeuxR=mr('deux');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tNombreC=mc('nombre'), tEntreC=mc('entre'), tDixC=mc('dix'), tVingtC=mc('vingt'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;

  const BX=[200,528,856], BY=320, BR=116, COUL=['#ff8787','#74c0fc','#b197fc'], NB=['58','52','62'], TN=[tCH,tCD,tSD], TL=[tA,tBq,tCq];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 310 < ? < 320 */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
      { const u=zoom(T,com,.5); ballonAir(c,528,230,130,'#ffd43b',u); if(u>0) ecrire(c,'?',528,232,150*Math.min(1.15,u),'#5c3d0a'); }
      if(T>=tEntreC){ bandeauE(c,528,560,760,130,entreE(T,tEntreC-.2,tEntreC+.1));
        formuleE(c,T,528,560,['310','<','?','<','320'],[tDixC,tEntreC,tNombreC,tEntreC,tVingtC],96,[CRAIE.blanc,'#ffa94d',CRAIE.jaune,'#ffa94d',CRAIE.blanc]); }
      tab.maj(); return; }

    /* le ciel de la fête, trois ballons */
    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,640,1056,80);
    if(T>=tSup0&&T>=tCinquante0) indiceEx9E(c,'> 50',150,72,280,{z:zoom(T,tCinquante0,.45),ok:T>=r&&T>=tCinquanteR?entreE(T,tCinquanteR,tCinquanteR+.3):0});
    if(T>=tSoixante0) indiceEx9E(c,'< 60',450,72,280,{z:zoom(T,tSoixante0,.45),ok:T>=r&&T>=tSoixanteR?entreE(T,tSoixanteR,tSoixanteR+.3):0});
    if(T>=tDeux0) indiceEx9E(c,'finit par 2',810,72,420,{z:zoom(T,tDeux0,.45),ok:T>=r&&T>=tDeuxR?entreE(T,tDeuxR,tDeuxR+.3):0});
    for(let k=0;k<3;k++){ const t=tNombre0+k*.2; if(T<t) continue;
      const vole=k===1&&T>=r&&T>=tCDr?douxE(entreE(T,tCDr,tCDr+1.2)):0, y=BY-vole*40, u=zoom(T,t,.5);
      ballonAir(c,BX[k],y,BR,COUL[k],u,vole>0?.9:0);
      const vu=T>=q&&T>=TN[k];
      ecrire(c,vu?NB[k]:'?',BX[k],y+4,(vu?120:140)*Math.min(1.15,u),vu?'#212529':'rgba(33,37,41,.55)');
      if(T>=q&&T>=TL[k]){ const lu=k===1&&T>=r&&T>=tB; rondNombreE(c,'ABC'[k],BX[k]+BR+4,y+BR+60,36,{z:zoom(T,TL[k],.5),coul:lu?CRAIE.ok:CRAIE.jaune}); }
      if(T>=r&&k!==1&&T>=tCDr){ c.save(); c.globalAlpha=.55; c.fillStyle='#d0ebff'; c.beginPath(); c.arc(BX[k],y,BR*1.3,0,7); c.fill(); c.restore(); } }
    if(T>=r&&T>=tEntreR){ bandeauE(c,528,640,640,110,entreE(T,tEntreR-.2,tEntreR+.1));
      formuleE(c,T,528,640,['50','<','52','<','60'],[tCinquanteR,tEntreR,tCDr,tEntreR,tSoixanteR],84,[CRAIE.blanc,'#ffa94d',CRAIE.ok,'#ffa94d',CRAIE.blanc]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel est mon nombre ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('50 < 52 < 60',[tCinquanteR,tEntreR,tCDr,tEntreR,tSoixanteR]);
  const rep2=phraseE('et il finit par 2.',[mr('et',2),mr('il'),tFinitR,mr('par'),tDeuxR]);

  poserMiniature(outils,q-.3,'Le nombre<br>mystère',ardoiseMini([['> 50','#ffd43b'],['< 60','#ffd43b'],['finit par 2']]));
  return { clips,FIN,titre:'Le nombre mystère',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['58',tq('A'),tq('cinquante-huit')],['52',tq('B'),tq('cinquante-deux')],['62',tq('C'),tq('soixante-deux')]],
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
      else if(T<com){ T>=tCDr?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
