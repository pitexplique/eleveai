/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 03 : « Les spectateurs du stade » (micro entier_encadrer), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-encadrer-short.json.
   Je suis au stade pour la finale ; le tableau d'affichage : « spectateurs : 8 463 ».
   Q : à la centaine ? A « 8 460 < 8 463 < 8 470 », B « 8 500 < 8 463 < 8 600 », C « 8 400 < 8 463 < 8 500 » → C.
   Réponse : « 8 463 → 8 400 » ; « 8 400 + 100 = 8 500 » ; A barré « à la dizaine » ; B barré « trop haut ». À toi : au millier ?
   Tableau OPAQUE. Ceinture blanche. Dessins propres à l'épisode (suffixe Nd03).
   ============================================================ */

/* Le STADE : ciel, tribunes pleines (petites têtes de toutes les couleurs), pelouse */
function stadeNd03(c){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,260);
  c.fillStyle='#495057'; c.fillRect(-200,40,1456,400);
  const T=['#f03e3e','#1c7ed6','#f59f00','#f8f9fa','#ae3ec9','#2b8a3e','#ffd43b'], P=['#c68642','#f1c27d','#8d5524','#e0ac69'];
  for(let j=0;j<9;j++){ c.fillStyle=j%2?'#5c636a':'#6c757d'; c.fillRect(-200,48+j*42,1456,40);
    for(let i=0;i<34;i++){ const x=-10+i*32+(j%2)*16, y=72+j*42, k=(i*7+j*13)%7;
      c.fillStyle=T[k]; c.beginPath(); c.roundRect(x-10,y-2,20,16,5); c.fill();
      c.fillStyle=P[(i+j)%4]; c.beginPath(); c.arc(x,y-9,8,0,7); c.fill(); } }
  for(let k=0,x=-200;x<1260;k++,x+=110){ c.fillStyle=k%2?'#69db7c':'#8ce99a'; c.fillRect(x,430,110,600); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,470); c.lineTo(1256,470); c.stroke(); }
/* Le TABLEAU D'AFFICHAGE : (x, y) = le centre, w ; nb = le nombre (texte) ; z = zoom d'apparition, tz = zoom du nombre */
function tableauAffNd03(c,x,y,w,nb,{z=1,tz=1,titre=true}={}){ if(z<=0) return; const k=Math.min(1.08,z), W=w*k, H=W*.46; c.save();
  c.fillStyle='#868e96'; c.fillRect(x-W*.36,y+H/2,W*.06,H*.5); c.fillRect(x+W*.30,y+H/2,W*.06,H*.5);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-W/2,y-H/2,W,H,W*.05); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.stroke();
  if(titre) ecrire(c,'spectateurs :',x,y-H*.25,W*.095,'#ffd43b');
  if(nb&&tz>0) ecrire(c,nb,x,y+H*.16,W*.17*Math.min(1.06,tz),'#ff922b');
  c.restore(); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd03(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd03(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd03(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un calcul en morceaux, centré en cx : morceaux = [[texte, instant, couleur]] ; espacé ; réduit si plus large que maxW */
function calculNd03(c,T,cx,y,morceaux,taille,maxW=980){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=morceaux.map(m=>c.measureText(m[0]).width), esp=taille*.3, W=ws.reduce((a,b)=>a+b,0)+esp*(morceaux.length-1); c.restore();
  const k=Math.min(1,maxW/W); taille*=k; ws=ws.map(w=>w*k); esp*=k; W*=k; let x=cx-W/2;
  morceaux.forEach((m,i)=>{ if(T>=m[1]) ecrire(c,m[0],x+ws[i]/2,y,taille*Math.min(1.06,zoom(T,m[1],.4)),m[2]||CRAIE.blanc); x+=ws[i]+esp; }); return W; }

FILMS['encadrer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.07,'01-question':20.92,'01b-reponse':11.19,'02-commentaire':6.69,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const N=s=>s.replace(/(\d) (\d)/g,'$1'+NBSP+'$2');

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:90px;}
    .encNd03{display:inline-block;font-size:41px;white-space:nowrap;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSuis0=m0('suis'), tStade0=m0('stade'), tFinale0=m0('finale'), tTableau0=m0('tableau'), tHuit0=m0('huit');
  const mq=(w,k=1)=>mot('01-question',w,k), tCentaineQ=mq('centaine');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tGarde=mr('garde'), tHuitR=mr('huit'), tAjoute=mr("j'ajoute"), tCentR=mr('cent'), tHuit2R=mr('huit',2),
    tAR=mr('A'), tDizaine=mr('dizaine'), tBR=mr('B'), tTrop=mr('trop'), tHaut=mr('haut');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tMillierC=mc('millier'), tEntreC=mc('entre'), tReponds=mc('Réponds');
  const finTitre=tSuis0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e', J=CRAIE.jaune, B=CRAIE.blanc, OK=CRAIE.ok, RG='#ff8787';
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer(); stadeNd03(c);
    if(T<q){ /* l'accroche : le stade plein, le grand tableau d'affichage */
      tableauAffNd03(c,528,250,620,T>=tHuit0?N('8 463'):'',{z:zoom(T,tTableau0-.2,.45),tz:zoom(T,tHuit0,.4)});
      if(T>=tFinale0) etiquetteME(c,'la finale',528,620,60,{z:zoom(T,tFinale0,.45),coul:BLEU});
      tab.maj(); return; }

    const aToi=T>=com, enR=T>=r&&!aToi;
    tableauAffNd03(c,528,150,400,N('8 463'));
    if(aToi){ /* à toi : au millier ? */
      panneau(330,370);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,410,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tMillierC) ecrire(c,`au millier${NBSP}:`,528,520,70*Math.min(1.05,zoom(T,tMillierC,.4)),J);
      if(T>=tEntreC) ecrire(c,`entre … et …${NBSP}?`,528,625,70*Math.min(1.05,zoom(T,tEntreC,.4)),B);
      tab.maj(); return; }
    if(!enR){ /* la question */
      panneau(400,300);
      ecrire(c,N('8 463'),528,500,110*Math.min(1.05,zoom(T,q+.3,.4)),'#ff922b');
      if(T>=tCentaineQ) ecrire(c,`à la centaine${NBSP}?`,528,630,66*Math.min(1.05,zoom(T,tCentaineQ,.4)),RG);
      tab.maj(); return; }
    /* la réponse : 8 463 → 8 400 ; 8 400 + 100 = 8 500 ; A et B barrés */
    panneau(300,410);
    calculNd03(c,T,528,365,[[N('8 463'),tGarde,'#ff922b'],['→',tHuitR,B],[N('8 400'),tHuitR,OK]],70);
    calculNd03(c,T,528,465,[[N('8 400'),tAjoute,OK],['+',tAjoute,B],['100',tCentR,J],['=',tHuit2R,B],[N('8 500'),tHuit2R,OK]],70);
    const piege=(L,txt,y,t,tTxt,tBar,barrer=true)=>{ if(T<t) return; lettreNd03(c,L,150,y,{barre:(T-tBar)/.4,z:zoom(T,t,.4)});
      if(T>=tTxt){ ecrire(c,txt,200,y+2,52*Math.min(1.04,zoom(T,tTxt,.4)),RG,'left');
        c.save(); c.font='800 52px "Segoe UI"'; const w=c.measureText(txt).width; c.restore(); if(barrer) barreNd03(c,196,y+4,200+w+6,y+4,(T-tBar)/.5); } };
    piege('A','à la dizaine',570,tAR,tDizaine,tDizaine+.7);
    piege('B','trop haut',655,tBR,tTrop,tHaut+.4,false);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('À la centaine,'),qd('entre quels nombres'),qd(`sont les spectateurs${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE(N('8 400')+' et '+N('8 500')+NBSP+'!',[tHuitR,mr('et'),tHuit2R])];
  const ch=s=>`<span class="encNd03">${N(s)}</span>`;

  poserMiniature(outils,tCentaineQ+.6,`À la centaine${NBSP}?`,ardoiseMini([[N('8 463'),'#ffd43b'],[`entre … et …${NBSP}?`,'#ff8787']]));
  return { clips,FIN,titre:'Les spectateurs du stade',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[ch('8 460 < 8 463 < 8 470'),tq('A',2),tq('soixante-dix')],[ch('8 500 < 8 463 < 8 600'),tq('B'),tq('cents',2)],[ch('8 400 < 8 463 < 8 500'),tq('C'),tq('cents',4)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tHuit2R&&T<tAR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
