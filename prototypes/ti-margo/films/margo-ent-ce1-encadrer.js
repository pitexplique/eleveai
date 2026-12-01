/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 10 : « La page qui manque » (micro ce1_entier_encadrer), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-encadrer-short.json.
   Mon livre : page 99, puis page 101 ; une page arrachée au milieu. Bonne réponse B (100) : 99 < 100 < 101.
   Commentaire : « ? < 374 < ? » (entre quelles dizaines ?). Ceinture blanche.
   ============================================================ */

/* Une page de livre (centre, w, h) : numéro en bas ; arrachee : seulement un bord déchiré en pointillés */
function pageEx10E(c,x,y,w,h,num,{z=1,lueur=0,arrachee=false,coulNum='#212529',taille=92}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w/2-16,-h/2-16,w+32,h+32,22); c.fill(); }
  if(arrachee){ c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.stroke(); c.setLineDash([]);
    c.fillStyle='#fff9db'; c.beginPath(); c.moveTo(-w/2,-h/2); c.lineTo(-w/2+26,-h/2);
    for(let v=-h/2;v<=h/2;v+=26) c.lineTo(-w/2+(((v+h/2)/26)%2?14:30),v); c.lineTo(-w/2,h/2); c.closePath(); c.fill(); }
  else { c.fillStyle='#fff9db'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill(); c.stroke();
    c.strokeStyle='rgba(134,142,150,.45)'; c.lineWidth=5; for(let v=-h/2+40;v<h/2-110;v+=32){ c.beginPath(); c.moveTo(-w/2+28,v); c.lineTo(w/2-28,v); c.stroke(); }
    if(num) ecrire(c,num,0,h/2-62,taille,coulNum); }
  c.restore(); }

FILMS['encadrer']=function(outils){
  const DUR={'00-accroche':9.03,'01-question':13.57,'01b-reponse':5.285,'02-commentaire':8.305,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans0=m0('Dans'), tLivre0=m0('livre'), tQVDN0=m0('quatre-vingt-dix-neuf'), tUn0=m0('un'), tManque0=m0('manque');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuel=mq('Quel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tEntreR=mr('Entre'), tQVDNr=mr('quatre-vingt-dix-neuf'), tUnR=mr('un'), tCentR=mr('cent',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDizC=mc('dizaines'), tSQC=mc('soixante-quatorze'), tDis=mc('Dis-le');
  const finTitre=tDans0-.08;

  const PX=[210,528,846], PY=330, PW=290, PH=420;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : ? < 374 < ? */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
      if(T>=tSQC) pageEx10E(c,528,230,250,330,'374',{z:zoom(T,tSQC,.5),taille:84});
      if(T>=tDizC){ bandeauE(c,528,560,720,130,entreE(T,tDizC-.2,tDizC+.1));
        formuleE(c,T,528,560,['?','<','374','<','?'],[tDizC,tDizC,tSQC,tDizC,tDizC],96,[CRAIE.jaune,'#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.jaune]); }
      tab.maj(); return; }

    /* le livre ouvert : la couverture, puis les pages 99, (arrachée), 101 */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
    if(T>=tLivre0-.2){ const u=zoom(T,tLivre0-.2,.4); c.save(); c.translate(528,PY); c.scale(Math.min(1.1,u),Math.min(1.1,u));
      c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-500,-PH/2-30,1000,PH+60,24); c.fill(); c.fillStyle='#1864ab'; c.fillRect(-6,-PH/2-30,12,PH+60); c.restore(); }
    if(T>=tQVDN0) pageEx10E(c,PX[0],PY,PW,PH,'99',{z:zoom(T,tQVDN0,.45)});
    if(T>=tUn0) pageEx10E(c,PX[2],PY,PW,PH,'101',{z:zoom(T,tUn0,.45)});
    const revient=T>=r&&T>=tCentR?douxE(entreE(T,tCentR-.5,tCentR)):0;
    if(T>=tManque0){
      if(revient<1) pageEx10E(c,PX[1],PY,PW,PH,'',{z:zoom(T,tManque0,.45),arrachee:true});
      if(revient<=0&&T>=q&&T>=tQuel) ecrire(c,'?',PX[1],PY,200*zoom(T,tQuel,.5),'#e67700');
      if(revient>0) pageEx10E(c,PX[1],PY-(1-revient)*420,PW,PH,'100',{lueur:revient>=1?.9:0,coulNum:'#2b8a3e'}); }
    if(T>=r&&T>=tEntreR){ bandeauE(c,528,640,700,110,entreE(T,tEntreR-.2,tEntreR+.1));
      formuleE(c,T,528,640,['99','<','100','<','101'],[tQVDNr,tEntreR,tCentR,tCentR,tUnR],84,[CRAIE.blanc,'#ffa94d',CRAIE.ok,'#ffa94d',CRAIE.blanc]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel est le numéro de la page qui manque ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('99 < 100 < 101',[tQVDNr,tEntreR,tCentR,tCentR,tUnR]);

  poserMiniature(outils,q-.3,'La page<br>qui manque',ardoiseMini([['99 … ? … 101','#ffd43b']]));
  return { clips,FIN,titre:'La page qui manque',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['98',tq('A'),tq('quatre-vingt-dix-huit')],['100',tq('B'),tq('cent')],['90',tq('C'),tq('quatre-vingt-dix')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tCentR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
