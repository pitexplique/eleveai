/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 39 : « Les balles de tennis » (micro ce2_fraction_defi), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fraction-defi-short.json.
   J'ai un panier de 24 balles ; j'en perds 1/4 dans les buissons. Combien m'en reste-t-il ? A 18, B 6, C 20 → A.
   Réponse : 4 tas égaux de 6 (une rangée = un tas) : 24 ÷ 4 = 6 ; un tas part dans les buissons ; 24 − 6 = 18 ; 6, ce sont les balles perdues : relis la question.
   Commentaire : 1/3 de 15 billes = ?
   Dessins propres à l'épisode (suffixe Fc39). Fractions EMPILÉES. Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc39E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc39E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* Une balle de tennis */
function balleFc39E(c,x,y,r){ c.fillStyle='#d8f54a'; c.strokeStyle='#8fa31e'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#f8f9fa'; c.lineWidth=Math.max(3,r*.14); c.beginPath(); c.arc(x-r*1.05,y,r*.75,-.9,.9); c.stroke(); c.beginPath(); c.arc(x+r*1.05,y,r*.75,Math.PI-.9,Math.PI+.9); c.stroke(); }
/* Une bille */
function billeFc39E(c,x,y,r,coul){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.3,0,7); c.fill(); }
/* Le buisson */
function buissonFc39E(c,x,y,s=1){ c.fillStyle='#2b8a3e'; for(const [dx,dy,r] of [[-60,10,58],[0,-26,70],[62,8,58],[0,30,64]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); }
  c.fillStyle='#37b24d'; for(const [dx,dy,r] of [[-30,-20,26],[34,-36,22],[20,20,24]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } }
/* Le court : bord vert, surface bleue, lignes blanches */
function courtFc39E(c){ c.fillStyle='#51cf66'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#1971c2'; c.fillRect(40,150,980,560);
  c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.strokeRect(80,190,900,480); c.beginPath(); c.moveTo(80,430); c.lineTo(980,430); c.stroke(); }

FILMS['fraction-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':4.73,'01-question':15.365,'01b-reponse':14.415,'02-commentaire':5.91,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJai0=m0("J'ai"), tPanier0=m0('panier'), t24_0=m0('vingt-quatre'), tBalles0=m0('balles');
  const mq=(w,k=1)=>mot('01-question',w,k), tPerduQ=mq('perdu'), tQuartQ=mq('quart'), tBuissonsQ=mq('buissons'), tCombienQ=mq('Combien'), tResteQ=mq('reste-t-il');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tUnR=mr('Un'), tQuartR=mr('quart'), t24R=mr('vingt-quatre'), t24R2=mr('vingt-quatre',2), tDiviseR=mr('divisé'), tQuatreR=mr('quatre'),
    tSixR=mr('six'), tPerduesR=mr('perdues'), t24R3=mr('Vingt-quatre',3), tMoinsR=mr('moins'), tSixR2=mr('six',2), t18R=mr('dix-huit'), tSixR3=mr('Six',3), tPerduesR2=mr('perdues',2), tRelisR=mr('relis');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tTiersC=mc('tiers'), t15C=mc('quinze'), tBillesC=mc('billes'), tReponds=mc('Réponds');
  const finTitre=tJai0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787';
  /* la grille du panier : 6 colonnes × 4 rangées ; à la réponse, la rangée k devient le tas k (3 × 2) */
  const G=i=>[260+(i%6)*64, 280+Math.floor(i/6)*64];
  const TAS=[130,320,510,700], BX=920, BY=420;
  const Ttas=(i,perdu)=>{ const k=Math.floor(i/6), j=i%6; const x0=perdu&&k===3?BX:TAS[k]; return [x0-52+(j%3)*52, (perdu&&k===3?BY:400)-26+Math.floor(j/3)*52]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 1/3 de 15 billes */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=tTiersC) fractionE(c,1,3,240,270,96,{coulNum:'#ffa94d',coulDen:'#74c0fc',z:zoom(T,tTiersC,.4)});
      ligneFc39E(c,T,600,270,[['de',t15C,BL],['15',t15C,JA],['billes',tBillesC,BL],['=',tBillesC+.3,BL],['?',tBillesC+.3,JA]],76,620);
      if(T>=t15C) for(let i=0;i<15;i++){ const t=t15C+i*.04; if(T>=t) billeFc39E(c,288+(i%5)*120,480+Math.floor(i/5)*90,30,['#e03131','#1c7ed6','#f59f00','#7048e8','#2f9e44'][i%5]); }
      tab.maj(); return; }

    courtFc39E(c);
    const enR=T>=r, enQ=T>=q;
    if(enQ) buissonFc39E(c,BX,BY,1.05*Math.min(1,zoom(T,tBuissonsQ,.4)));
    /* le panier (grille de fil) derrière les balles */
    const uT=enR?douxE(entreE(T,tQuartR,t24R+.6)):0, uP=enR?douxE(entreE(T,tPerduesR-.2,tPerduesR+.6)):0;
    if(T>=tPanier0&&uT<1){ c.globalAlpha=1-uT; c.fillStyle='rgba(73,80,87,.35)'; c.beginPath(); c.roundRect(212,232,416,288,24); c.fill(); c.globalAlpha=1; }
    if(T>=t24_0) for(let i=0;i<24;i++){ const [gx,gy]=G(i), [tx,ty]=Ttas(i,false), [px,py]=Ttas(i,true);
      let x=gx+(tx-gx)*uT, y=gy+(ty-gy)*uT; if(Math.floor(i/6)===3){ x+=(px-tx)*uP; y+=(py-ty)*uP; }
      balleFc39E(c,x,y,24); }
    if(T>=tPanier0&&uT<1){ c.globalAlpha=1-uT; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(212,232,416,288,24); c.stroke();
      c.lineWidth=2; for(let x=262;x<628;x+=64){ c.beginPath(); c.moveTo(x,232); c.lineTo(x,520); c.stroke(); } c.globalAlpha=1; }
    /* les tas : « 6 » sous chacun */
    if(enR&&T>=tSixR) TAS.forEach((x,k)=>{ const xx=k===3?x+(BX-x)*uP:x, yy=k===3?400+(BY-400)*uP:400; etiquetteME(c,'6',xx,yy+100,48,{z:zoom(T,tSixR,.45),coul:'#1864ab'}); });
    /* le haut */
    if(!enQ){ if(T>=t24_0){ bandeauFc39E(c,528,75,560,100); ligneFc39E(c,T,528,77,[['24',t24_0,JA],['balles',tBalles0,BL]],64,520); } }
    else if(!enR){ bandeauFc39E(c,528,75,560,100); ligneFc39E(c,T,528,77,[['24',q,JA],['balles',q,BL]],64,520);
      if(T>=tQuartQ){ const z=Math.min(1,zoom(T,tQuartQ,.4)); c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(BX-62*z,240-88*z,124*z,176*z,16); c.fill(); c.stroke();
        fractionE(c,1,4,BX,240,78,{coul:'#212529',coulNum:'#c92a2a',z:zoom(T,tQuartQ,.4)}); }
      if(T>=tBuissonsQ) etiquetteME(c,'perdu',BX,560,48,{z:zoom(T,tBuissonsQ,.45),coul:'#c92a2a'});
      if(T>=tCombienQ) etiquetteME(c,'? balles restent',420,620,50,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1}); }
    else { if(T>=t24R2) bandeauFc39E(c,528,75,620,100);
      if(T<tRelisR) ligneFc39E(c,T,528,77,[['24',t24R2,JA],['÷',tDiviseR,BL],['4',tQuatreR,BL],['=',tSixR,BL],['6',tSixR,'#74c0fc']],70,560);
      else ligneFc39E(c,T,528,77,[['relis la question',tRelisR,JA],['!',tRelisR,BL]],58,560);
      if(T>=tPerduesR) etiquetteME(c,'perdues',BX,300,46,{z:zoom(T,tPerduesR,.45),coul:'#c92a2a',lueur:T>=tSixR3&&T<tRelisR?1:0});
      if(T>=t24R3){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(110,560,560,120,40); c.fill();
        ligneFc39E(c,T,390,622,[['24',t24R3,BL],['−',tMoinsR,JA],['6',tSixR2,'#74c0fc'],['=',t18R,BL],['18',t18R,OK]],76,520); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("J'ai perdu un quart"),qd('de mes balles'),qd('dans les buissons.'),qd('Combien de balles'),qd(`me reste-t-il${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('24 − 6 = 18',[t24R3,tMoinsR,tSixR2,t18R,t18R])];

  poserMiniature(outils,tCombienQ+.5,'Combien<br>de balles&nbsp;?',ardoiseMini([['24 balles','#ffd43b'],['un quart perdu'],['reste ?']]));
  return { clips,FIN,titre:'Les balles de tennis',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['18',tq('A'),tq('dix-huit')],['6',tq('B'),tq('six')],['20',tq('C'),tq('vingt')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=t18R&&T<tSixR3?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
