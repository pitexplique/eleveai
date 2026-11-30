/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 03 : « Les crayons de la classe » (micro ce1_entier_construire_collection), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-collection-short.json.
   La maîtresse veut 34 crayons ; les crayons sont en boîtes de 10 : 3 boîtes (3 dizaines) et 4 crayons (4 unités). Bonne réponse B.
   Commentaire : 81 crayons, combien de boîtes et de crayons seuls ? Ceinture blanche.
   ============================================================ */

/* Une boîte de 10 crayons (on voit les 10 pointes de couleur), une étiquette « 10 » : (x, yBas) = le milieu du bas */
function boiteCrayonsCoE(c,x,yBas,w,h,{z=1,lueur=0,num=true}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-14,-h-60,w+28,h+74,20); c.fill(); }
  for(let i=0;i<10;i++){ const xx=-w*.42+i*w*.84/9; crayonE(c,xx,-h*.5,h*.62,COUL_CRAYON[i],w*.085); }
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h*.62,w,h*.62,8); c.fill(); c.stroke();
  if(num){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.32,-h*.5,w*.64,h*.36,8); c.fill(); ecrire(c,'10',0,-h*.31,h*.27,'#1864ab'); }
  c.restore(); }
/* Une étiquette accrochée (le nombre de crayons voulu) */
function etiquetteCoE(c,x,y,txt,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); c.rotate(-.06);
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-60,-70); c.lineTo(0,-46); c.lineTo(60,-70); c.stroke();
  c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(-110,-46,220,108,16); c.fill(); c.stroke();
  ecrire(c,txt,0,10,86,'#d9480f'); c.restore(); }
/* La classe : un mur clair, une étagère, le bureau de la maîtresse */
function classeCoE(c){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
  c.fillStyle='#a0703c'; c.fillRect(20,300,770,16);
  c.fillStyle='#8a5a2b'; c.fillRect(0,640,1056,80); c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=4; c.beginPath(); c.roundRect(0,630,1056,24,6); c.fill(); c.stroke(); }
/* Un pot à crayons rempli */
function potCoE(c,x,yBas,n){ for(let i=0;i<n;i++) crayonE(c,x-48+i*96/(n-1||1),yBas-40,150+(i%3)*10,COUL_CRAYON[(i+3)%10],18);
  c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(x-70,yBas-110,140,110,14); c.fill(); c.stroke(); }

FILMS['collection']=function(outils){
  const DUR={'00-accroche':8.28,'01-question':15.055,'01b-reponse':9.27,'02-commentaire':10.175,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:44px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n);
  const tLa=m0('La'), t34_0=m0('trente-quatre'), tCrayons0b=m0('crayons',2), tBoites0=m0('boîtes'), tDix0=m0('dix');
  const mq=w=>mot('01-question',w), tQue=mq('Que');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tTroisD=mr('Trois'), tTroisB=mr('trois',2), tQuatreU=mr('Quatre'), tQuatreC=mr('quatre',2), t34=mr('Trente-quatre');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t81=mc('quatre-vingt-un'), tBoitesC=mc('boîtes'), tDixC=mc('dix'), tSeulsC=mc('seuls'), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tLa-.08;

  /* l'étagère : 5 boîtes (x = 100 → 620) ; le pot de crayons à droite */
  const XE=i=>100+i*150, YE=300, WB=140, HB=200;
  const XD=i=>100+i*155, YD=640, XC=k=>560+k*60;
  function dessiner(T){ const c=tab.c; tab.effacer();
    classeCoE(c);
    if(T>=com){ /* À toi : 81 crayons */
      for(let i=0;i<5;i++) boiteCrayonsCoE(c,XE(i),YE,WB,HB,{z:zoom(T,tBoitesC-.3+i*.08,.4),num:T>=tDixC});
      potCoE(c,880,630,7);
      if(T>=t81) etiquetteCoE(c,920,120,'81',{z:zoom(T,t81,.4)});
      if(T>=tCombienC){ bandeauE(c,345,520,600,110,1); ecrire(c,'? boîtes',195,522,54*zoom(T,tCombienC,.4),CRAIE.jaune); }
      if(T>=tSeulsC) ecrire(c,'? crayons',480,522,54*zoom(T,tSeulsC-.6,.4),CRAIE.jaune);
      tab.maj(); return; }

    const rep=T>=r;
    /* les boîtes : en réponse, 3 descendent sur le bureau */
    for(let i=0;i<5;i++){ const t=tBoites0-.3+i*.08; if(T<t) continue; let x=XE(i), y=YE;
      if(rep&&i<3){ const u=douxE(entreE(T,tTroisB+i*.15,tTroisB+i*.15+.6)); x+=(XD(i)-x)*u; y+=(YD-y)*u-Math.sin(u*Math.PI)*60; }
      const lu=rep&&i<3&&T>=tTroisD&&T<tQuatreU?.8:(rep&&i<3&&T>=t34?.5:0);
      boiteCrayonsCoE(c,x,y,WB,HB,{z:T>=q?1:zoom(T,t,.4),lueur:lu,num:T>=tDix0}); }
    /* le pot ; en réponse, 4 crayons en sortent et se posent sur le bureau */
    potCoE(c,880,630,rep&&T>=tQuatreC?5:9);
    if(rep&&T>=tQuatreC) for(let k=0;k<4;k++){ const u=douxE(entreE(T,tQuatreC+k*.15,tQuatreC+k*.15+.6)), x=880+(XC(k)-880)*u, y=520+(YD-520)*u-Math.sin(u*Math.PI)*80;
      crayonE(c,x,y,170,COUL_CRAYON[k*2],24,1,T>=tQuatreC+1.2&&T<t34+1?.8:0); }
    if(T>=t34_0) etiquetteCoE(c,920,120,'34',{z:zoom(T,t34_0,.4)});
    if(T>=q&&!rep&&T>=tQue) ecrire(c,'?',920,330,150*zoom(T,tQue,.5),'#e67700');
    if(rep){
      if(T>=tTroisD){ bandeauE(c,280,358,540,84,1); motsCoE(c,T,280,360,['3 dizaines','4 unités'],[tTroisD,tQuatreU],42,[CRAIE.r1,CRAIE.r0]); }
      if(T>=tTroisB){ bandeauE(c,265,690,390,56,1); ecrire(c,'3 boîtes de 10',265,692,40,CRAIE.blanc); }
      if(T>=tQuatreC){ bandeauE(c,705,690,250,56,1); ecrire(c,'4 crayons',705,692,40,CRAIE.blanc); }
      if(T>=t34){ bandeauE(c,235,180,440,100,1); formuleE(c,T,235,182,['30','+','4','=','34'],[t34,t34+.15,t34+.3,t34+.45,t34+.6],62,[CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }
  /* une suite de morceaux de texte écrits mot à mot, centrée sur x */
  function motsCoE(c,T,x,y,parts,ts,taille,cols){ c.font=`800 ${taille}px "Segoe UI"`; const w=parts.map(s=>c.measureText(s).width+taille*.6), L=w.reduce((a,b)=>a+b,0);
    let xx=x-L/2; parts.forEach((s,k)=>{ const cx=xx+w[k]/2; xx+=w[k]; if(T>=ts[k]) ecrire(c,s,cx,y,taille,cols[k]); }); }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Que faut-il prendre ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('3 boîtes et 4 crayons',[tTroisB,tTroisB+.3,tQuatreC-.2,tQuatreC,tQuatreC+.3]);

  poserMiniature(outils,q-.3,'34 crayons :<br>combien<br>de boîtes ?',ardoiseMini([['34 crayons','#ffd43b'],['boîtes de 10']]));
  return { clips,FIN,titre:'Les crayons de la classe',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4 boîtes et 3 crayons',tq('A'),tq('crayons')],['3 boîtes et 4 crayons',tq('B'),mot('01-question','crayons',2)-q],['34 boîtes',tq('C'),mot('01-question','boîtes',3)-q]],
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
      else if(T<com){ T>=t34?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
