/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 11 : « Le petit train de cubes » (micro cp_reperage_assemblage), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-assemblage-short.json.
   Un petit train : 5 cubes côte à côte, plus 1 cube posé sur le premier (la cheminée). Bonne réponse C (six).
   Commentaire : une tour de 3 cubes, avec un cube posé à côté, en bas à gauche. Ceinture blanche.
   ⭐ Un CUBE a l'air d'un cube : face avant carrée, dessus et côté en perspective.
   Dessins locaux du paquet « repérage » (fille 1) : cubeRpE, assemblageRpE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['assemblage']=function(outils){
  const DUR={'00-accroche':5.33,'01-question':10.87,'01b-reponse':6.7,'02-commentaire':7.475,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai=m0("J'ai"), tTrain=m0('train'), tCheminee=m0('cheminée');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tCinq=mr('Cinq'), tUn=mr('un'), tChem=mr('cheminée'), tSix=mr('Six');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  const fonce=(h,k)=>{ const n=parseInt(h.slice(1),16), f=v=>Math.round(v*k); return `rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`; };
  /* UN CUBE en perspective : face avant carrée (côté s) posée en (x, yBas) à gauche ; dessus et côté droit en fuite (d = 0,32·s) */
  function cubeRpE(c,x,yBas,s,coul,{lueur=0,a=1,w=1}={}){ if(a<=0) return; const d=s*.32, L=s*w; c.save(); c.globalAlpha=Math.min(1,a);
    if(lueur>0) lueurCP(c,x+L/2,yBas-s/2,Math.max(L,s)*.75,lueur);
    c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.55)'; c.lineJoin='round';
    c.fillStyle=fonce(coul,.72); c.beginPath(); c.moveTo(x+L,yBas); c.lineTo(x+L+d,yBas-d); c.lineTo(x+L+d,yBas-s-d); c.lineTo(x+L,yBas-s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(x,yBas-s); c.lineTo(x+d,yBas-s-d); c.lineTo(x+L+d,yBas-s-d); c.lineTo(x+L,yBas-s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fill();
    c.fillStyle=coul; c.fillRect(x,yBas-s,L,s); c.strokeRect(x,yBas-s,L,s); c.restore(); }
  /* un assemblage : cubes = [[colonne, rangée, couleur], …] (rangée 0 = en bas) ; dessiné de bas en haut, de gauche à droite */
  function assemblageRpE(c,x0,yBas,s,cubes,{lueurs=[],a=1,z=1}={}){ if(z<=0) return; const k=Math.min(1.06,z);
    c.save(); c.translate(x0,yBas); c.scale(k,k);
    cubes.map((q,i)=>[q,i]).sort(([p],[q])=>p[1]-q[1]||p[0]-q[0]).forEach(([[co,rg,coul],i])=>cubeRpE(c,co*s,-rg*s,s,coul,{lueur:lueurs[i]||0,a}));
    c.restore(); }
  const xc=(x0,s,co)=>x0+co*s+s/2;

  /* ---------- la scène ---------- */
  const S=140, X0=150, Y0=560, ROUGE='#e03131', BLEU='#1c7ed6', JAUNE='#fcc419', VERT='#37b24d';
  const train=[[0,0,ROUGE],[1,0,BLEU],[2,0,JAUNE],[3,0,VERT],[4,0,'#f76707'],[0,1,'#495057']];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : une tour de 3 cubes et un cube à côté, en bas à gauche */
      c.fillStyle='#a0522d'; c.fillRect(60,610,936,24);
      assemblageRpE(c,330,610,150,[[0,0,BLEU],[1,0,ROUGE],[1,1,ROUGE],[1,2,ROUGE]],{z:zoom(T,com+.1,.4)});
      if(T>=tCombienC) ecrire(c,'?',820,250,120*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    c.fillStyle='#868e96'; c.fillRect(60,Y0+52,936,12); c.fillStyle='#495057'; for(let x=80;x<990;x+=70) c.fillRect(x,Y0+64,30,10);
    const lu=train.map((_,i)=>enRep?(i<5?(T>=tCinq?entreE(T,tCinq,tCinq+.4):0):(T>=tUn?entreE(T,tUn,tUn+.4):0)):0);
    /* les roues, sous le train */
    [0,1.5,3,4.5].forEach(k=>{ const x=X0+S*.5+k*S*.9; c.fillStyle='#212529'; c.beginPath(); c.arc(x,Y0+18,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x,Y0+18,10,0,7); c.fill(); });
    assemblageRpE(c,X0,Y0,S,train,{lueurs:lu,z:zoom(T,tJai,.4)});
    if(!enRep&&T>=tCheminee&&T<q) for(let k=0;k<3;k++){ const u=((T-tCheminee)*.7+k/3)%1; c.fillStyle=`rgba(255,255,255,${.6*(1-u)})`; c.beginPath(); c.arc(X0+S*.6+u*40,Y0-2*S-S*.4-u*120,22+u*20,0,7); c.fill(); }
    if(T>=q&&!enRep&&T>=tCombien) ecrire(c,'?',850,150,110*zoom(T,tCombien,.5),CRAIE.jaune);
    if(enRep&&T>=tCinq) rondNombreE(c,'5',X0+S*2.5,Y0-S-S*.32-50,40,{z:zoom(T,tCinq,.5)});
    if(enRep&&T>=tUn) rondNombreE(c,'1',X0+S+70,Y0-2*S,40,{z:zoom(T,tUn,.5)});
    if(enRep&&T>=tSix) ecrire(c,'6 cubes',800,180,80*zoom(T,tSix,.4),CRAIE.ok);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de cubes pour mon train ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 cubes',[tSix,mr('cubes',2)]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    ['#e03131','#1c7ed6','#fcc419','#37b24d','#f76707'].map((co,i)=>`<rect x="${40+i*46}" y="110" width="46" height="46" fill="${co}" stroke="#000" stroke-opacity=".5" stroke-width="2"/>`).join('')+
    `<rect x="40" y="64" width="46" height="46" fill="#495057" stroke="#000" stroke-opacity=".5" stroke-width="2"/>`+
    `<circle cx="70" cy="166" r="12" fill="#212529"/><circle cx="160" cy="166" r="12" fill="#212529"/><circle cx="250" cy="166" r="12" fill="#212529"/>`+
    `<text x="250" y="84" font-family="Segoe UI" font-weight="800" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de cubes ?',svg);
  return { clips,FIN,titre:'Le petit train de cubes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['5',tq('A'),tq('cinq')],['7',tq('B'),tq('sept')],['6',tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tSix?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
