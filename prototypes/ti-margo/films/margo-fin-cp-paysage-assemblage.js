/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 11 : « La tour de cubes » (micro cp_reperage_assemblage), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-assemblage-paysage.json.
   Le modèle (une seule épaisseur) : rouge, bleu, rouge en bas, jaune sur le bleu. Je compte (4), je pose le bas, puis le haut : pareil.
   Questions : 4 cubes verts en carré → B (quatre) ; le pavé bleu et le cube rouge à droite dessus → A. Ceinture blanche.
   ⭐ Un CUBE a l'air d'un cube, le PAVÉ est nettement plus long. Questions et réponses à gauche (x < 520).
   Dessins locaux du paquet « repérage » (fille 1) : cubeRpE, assemblageRpE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['assemblage']=function(outils){
  const DUR={'00-accroche':6.36,'01-regarder':5.95,'02-bas':4.045,'03-haut':6.525,'04-question':12.045,'04b-reponse':5.495,
    '05-question':8.745,'05b-reponse':7.15,'06-appris':8.6,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-regarder':1,'02-bas':1,'03-haut':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,ba,ha,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tModele=m0('modèle'), tMeme=m0('même');
  const mre=(w,n=1)=>mot('01-regarder',w,n), tRegarde=mre('regarde'), tCompte=[mre('un'),mre('deux'),mre('trois'),mre('quatre')];
  const mb=(w,n=1)=>mot('02-bas',w,n), tBas=[mb('rouge'),mb('bleu'),mb('rouge',2)];
  const mh=(w,n=1)=>mot('03-haut',w,n), tJaune=mh('jaune'), tPareil=mh('pareil');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCombien=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDeuxB=mr1('Deux'), tDeuxH=mr1('deux',2), tQuatre=mr1('Quatre');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuelle=mq2('Quelle'), tA2=mq2('A'), tB2=mq2('B'), tC2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2r=mr2('A'), tSurR=mr2('sur'), tDroit=mr2('droit'), tComme=mr2('Comme');
  const mA=(w,n=1)=>mot('06-appris',w,n), tRegA=mA('regarde'), tCompA=mA('compte'), tConsA=mA('construis');
  const finTitre=tMon-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  const fonce=(h,k)=>{ const n=parseInt(h.slice(1),16), f=v=>Math.round(v*k); return `rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`; };
  /* UN CUBE en perspective : face avant carrée (côté s) posée en (x, yBas) à gauche ; dessus et côté droit en fuite (d = 0,32·s).
     w > 1 : un PAVÉ (face avant w fois plus longue). */
  function cubeRpE(c,x,yBas,s,coul,{lueur=0,a=1,w=1}={}){ if(a<=0) return; const d=s*.32, L=s*w; c.save(); c.globalAlpha=Math.min(1,a);
    if(lueur>0) lueurCP(c,x+L/2,yBas-s/2,Math.max(L,s)*.75,lueur);
    c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.55)'; c.lineJoin='round';
    c.fillStyle=fonce(coul,.72); c.beginPath(); c.moveTo(x+L,yBas); c.lineTo(x+L+d,yBas-d); c.lineTo(x+L+d,yBas-s-d); c.lineTo(x+L,yBas-s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(x,yBas-s); c.lineTo(x+d,yBas-s-d); c.lineTo(x+L+d,yBas-s-d); c.lineTo(x+L,yBas-s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fill();
    c.fillStyle=coul; c.fillRect(x,yBas-s,L,s); c.strokeRect(x,yBas-s,L,s); c.restore(); }
  /* un assemblage : cubes = [[colonne, rangée, couleur, (largeur)], …] (rangée 0 = en bas) ; dessiné de bas en haut, de gauche à droite */
  function assemblageRpE(c,x0,yBas,s,cubes,{lueurs=[],a=1,z=1,chute=[]}={}){ if(z<=0) return; const k=Math.min(1.06,z);
    c.save(); c.translate(x0,yBas); c.scale(k,k);
    cubes.map((q,i)=>[q,i]).sort(([p],[q])=>p[1]-q[1]||p[0]-q[0]).forEach(([[co,rg,coul,w],i])=>{ const ch=chute[i]; if(ch===null) return;
      cubeRpE(c,co*s,-rg*s-(ch||0)*s*1.6,s,coul,{lueur:lueurs[i]||0,a,w:w||1}); });
    c.restore(); }

  /* ---------- la scène ---------- */
  const ROUGE='#e03131', BLEU='#1c7ed6', JAUNE='#fcc419', VERT='#37b24d';
  const MOD=[[0,0,ROUGE],[1,0,BLEU],[2,0,ROUGE],[1,1,JAUNE]];
  const S=120, XM=110, XC=600, Y0=560;
  const tPose=[...tBas,tJaune];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tRegA,'je regarde le modèle',170],[tCompA,'je compte les cubes',330],[tConsA,'du bas vers le haut',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(140,y,12,0,7); c.fill(); ecrire(c,s,175,y,60*zoom(T,t,.4),CRAIE.blanc,'left'); });
      if(T>=tConsA) flecheRpE(c,900,560,900,200,entreE(T,tConsA,tConsA+.5),CRAIE.jaune,12);
      tab.maj(); return; }
    if(T>=q2){ /* le modèle et ses trois copies */
      /* 01/12 : copies en COLONNE à droite, le modèle à gauche (dessins agrandis, consigne de la mère) */
      const enR=T>=r2, s1=86, s2=74, XC2=325, yC=k=>205+k*220;
      c.fillStyle='#a0522d'; c.fillRect(8,450,250,14); [0,1,2].forEach(k=>c.fillRect(XC2-10,yC(k),215,12));
      ecrire(c,'modèle',130,505,56,CRAIE.blanc);
      assemblageRpE(c,15,450,s1,[[0,0,BLEU,2.4],[1.4,1,ROUGE]],{z:zoom(T,q2+.1,.4)});
      const copies=[[[0,0,BLEU,2.4],[1.4,1,ROUGE]],[[0,0,BLEU,2.4],[0,1,ROUGE]],[[0,1,BLEU,2.4],[0,0,ROUGE]]], tl=[tA2,tB2,tC2];
      copies.forEach((cp,k)=>{ const x=XC2, pale=enR&&T>=tA2r&&k!==0, bon=enR&&T>=tA2r&&k===0;
        assemblageRpE(c,x,yC(k),s2,cp,{a:pale?.3:1,lueurs:bon?[entreE(T,tA2r,tA2r+.4),entreE(T,tA2r,tA2r+.4)]:[],z:zoom(T,q2+.3+k*.15,.4)});
        if(T>=tl[k]) rondNombreE(c,'ABC'[k],x-36,yC(k)-60,34,{z:zoom(T,tl[k],.5)*(pale?.8:1),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      if(enR&&T>=tDroit) flecheRpE(c,110,212,250,212,entreE(T,tDroit,tDroit+.3),'#ff922b',10);
      if(enR&&T>=tComme) ecrire(c,'pareil',130,110,64*zoom(T,tComme,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q1){ /* combien de cubes ? un carré de quatre cubes verts */
      const enR=T>=r1, s=170;
      c.fillStyle='#a0522d'; c.fillRect(30,560,480,18);
      const lu=[0,1,2,3].map(i=>enR?(i<2?(T>=tDeuxB?entreE(T,tDeuxB,tDeuxB+.4):0):(T>=tDeuxH?entreE(T,tDeuxH,tDeuxH+.4):0)):0);
      assemblageRpE(c,60,560,s,[[0,0,VERT],[1,0,VERT],[0,1,VERT],[1,1,VERT]],{lueurs:lu});
      if(!enR&&T>=tCombien) ecrire(c,'?',490,130,110*zoom(T,tCombien,.5),CRAIE.jaune);
      if(enR&&T>=tDeuxB) rondNombreE(c,'2',502,560-s/2,38,{z:zoom(T,tDeuxB,.5)});
      if(enR&&T>=tDeuxH) rondNombreE(c,'2',502,560-s*1.5,38,{z:zoom(T,tDeuxH,.5)});
      if(enR&&T>=tQuatre) ecrire(c,'4 cubes',250,95,64*zoom(T,tQuatre,.4),CRAIE.ok);
      tab.maj(); return; }

    /* l'histoire : le modèle à gauche ; le tas de cubes, puis ma copie, à droite */
    c.fillStyle='#a0522d'; c.fillRect(40,Y0,976,22); c.fillStyle='#6b3e1e'; c.fillRect(70,Y0+22,24,120); c.fillRect(962,Y0+22,24,120);
    const z=zoom(T,tMon,.4);
    const luM=MOD.map((_,i)=>T>=re&&T<ba&&T>=tCompte[i]?entreE(T,tCompte[i],tCompte[i]+.4):0);
    if(T>=ha&&T>=tPareil) luM.fill(entreE(T,tPareil,tPareil+.4));
    assemblageRpE(c,XM,Y0,S,MOD,{lueurs:luM,z});
    if(T>=re&&T<ba) tCompte.forEach((t,i)=>{ if(T<t) return; const [co,rg]=MOD[i]; rondNombreE(c,String(i+1),XM+co*S+S/2,Y0-rg*S-S/2,34,{z:zoom(T,t,.5)}); });
    if(T>=re&&T<ba&&T>=tCompte[3]) ecrire(c,'4 cubes',XM+S*1.6,140,60*zoom(T,tCompte[3],.4),CRAIE.ok);
    if(T<ba){ /* le tas de cubes */
      [[0,0,'#e03131'],[.8,0,'#fcc419'],[1.6,0,'#1c7ed6'],[2.4,0,'#e03131'],[.4,.8,'#1c7ed6'],[1.3,.8,'#37b24d'],[2,.8,'#e03131']].forEach(([dx,dy,co])=>cubeRpE(c,XC+60+dx*90,Y0-dy*90,90,co));
    } else {
      const ch=MOD.map((_,i)=>{ const t=tPose[i]; if(T<t-.35) return null; return 1-douxE(entreE(T,t-.35,t+.1)); });
      assemblageRpE(c,XC,Y0,S,MOD,{chute:ch,lueurs:T>=tPareil?MOD.map(()=>entreE(T,tPareil,tPareil+.4)):[]});
      if(T>=tPareil) ecrire(c,'pareil',528,110,70*zoom(T,tPareil,.4),CRAIE.ok);
    }
    if(T<re&&T>=tModele) ecrire(c,'modèle',XM+S*1.6,140,56*zoom(T,tModele,.4),CRAIE.blanc);
    tab.maj();
  }
  /* une flèche (pour « du côté droit » et « vers le haut ») */
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Combien de cubes dans ce modèle ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quelle copie est pareille au modèle ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois')],['4',tqa('B'),tqa('quatre')],['5',tqa('C'),tqa('cinq')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('4 cubes',[tQuatre,mr1('cubes')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tqb('A'),tqb('A')],['',tqb('B'),tqb('B')],['',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tA2r,'A !']],reponse:[phraseE('sur le pavé, du côté droit',[tSurR,mr2('le',2),mr2('pavé'),mr2('du'),mr2('côté'),tDroit])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tPareil+.6,'La tour<br>de cubes');
  return { clips,FIN,titre:'La tour de cubes',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,ba,ha,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tPareil&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
