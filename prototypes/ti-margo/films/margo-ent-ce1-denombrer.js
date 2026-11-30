/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 01 : « Les billes en sachets » (micro ce1_entier_denombrer), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-denombrer-short.json.
   Six sachets de 10 et sept billes seules : 60 + 7 = 67. Bonne réponse A (67). Le piège : compter un sachet comme une bille (13).
   Commentaire : 3 sachets de 10 et 15 billes seules. Ceinture blanche.
   ============================================================ */

/* Un sachet transparent de 10 billes (2 colonnes de 5), fermé par une pince rouge, une étiquette « 10 » : (x, yBas) = le milieu du bas ; w = la largeur */
function sachetBillesDe1E(c,x,yBas,w,{z=1,lueur=0,num=true}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*2.15; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-16,-h-70,w+32,h+86,26); c.fill(); }
  c.fillStyle='rgba(231,245,255,.55)'; c.strokeStyle='#a5d8ff'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,w*.2); c.fill(); c.stroke();
  const r=w*.2; for(let j=0;j<5;j++) for(let i=0;i<2;i++) billeE(c,(i-.5)*w*.46,-h*.12-j*(h*.83/5)+(i?0:4)-r*.2,r,COUL_BILLE[(j*2+i)%5]);
  c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-w*.38,-h*.92,w*.1,h*.7);
  c.fillStyle='#e03131'; c.strokeStyle='#862e1c'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.42,-h-18,w*.84,24,8); c.fill(); c.stroke();
  if(num){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.36,-h-74,w*.72,52,14); c.fill(); c.stroke();
    ecrire(c,'10',0,-h-47,42,'#212529'); }
  c.restore(); }
/* La chambre : mur, plancher, un grand tapis rond */
function chambreDe1E(c){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,720);
  c.fillStyle='#d9a066'; c.fillRect(0,470,1056,250); c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let x=-40;x<1056;x+=120){ c.beginPath(); c.moveTo(x,470); c.lineTo(x-60,720); c.stroke(); }
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(528,600,520,118,0,0,7); c.fill(); c.strokeStyle='#d0ebff'; c.lineWidth=8; c.beginPath(); c.ellipse(528,600,450,92,0,0,7); c.stroke(); }

FILMS['denombrer']=function(outils){
  const DUR={'00-accroche':6.195,'01-question':11.34,'01b-reponse':9.12,'02-commentaire':9.715,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tJai=m0("J'ai"), tSix0=m0('six'), tDix0=m0('dix'), tSept0=m0('sept');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tSoixante=mr('Soixante'), tEt=mr('et'), tSept=mr('sept'), t67=mr('soixante-sept'), tSixS=mr('Six'), tPas=mr('pas'), tSixB=mr('six',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tDixC=mc('dix'), tQuinzeC=mc('quinze'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* les 6 sachets (x = 105 → 805) et les 7 billes seules (y = 590) */
  const XS=i=>95+i*146, YS=505, WS=124, XB=k=>105+k*96, YB=598;
  function decor(c,T){
    const rep=T>=r;
    for(let i=0;i<6;i++){ const t=tSix0-.1+i*.12; if(T<t) continue;
      const lu=rep&&T>=r+.8&&T<tSept?(T>=r+.8+i*.15?.8:0):0;
      sachetBillesDe1E(c,XS(i),YS,WS,{z:T>=q?1:zoom(T,t,.35),lueur:lu,num:T>=tDix0}); }
    for(let k=0;k<7;k++){ const t=tSept0+k*.08; if(T<t) continue;
      if(rep&&T>=tSept&&T<t67+.8){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.arc(XB(k),YB,46,0,7); c.fill(); }
      billeE(c,XB(k),YB,37,COUL_BILLE[(k+1)%5],T>=q?1:zoom(T,t,.35)); }
    if(T>=tSix0) rondNombreE(c,'6',960,330,50,{z:zoom(T,tSix0,.5),coul:rep&&T>=tSixS?'#ff8787':CRAIE.jaune});
    if(T>=tSept0) rondNombreE(c,'7',800,YB,46,{z:zoom(T,tSept0,.5)});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* À toi : 3 sachets de 10 et 15 billes seules (8 + 7) */
      chambreDe1E(c);
      for(let i=0;i<3;i++){ const t=tTroisC-.1+i*.12; if(T>=t) sachetBillesDe1E(c,125+i*165,420,124,{z:zoom(T,t,.35),num:T>=tDixC}); }
      if(T>=tTroisC) rondNombreE(c,'3',600,250,50,{z:zoom(T,tTroisC,.5)});
      for(let k=0;k<15;k++){ const t=tQuinzeC+k*.05; if(T<t) continue; const x=90+(k%8)*84, y=k<8?520:625;
        billeE(c,x+(k<8?0:42),y,32,COUL_BILLE[k%5],zoom(T,t,.35)); }
      if(T>=tQuinzeC) rondNombreE(c,'15',800,575,52,{z:zoom(T,tQuinzeC,.5)});
      if(T>=tCombienC) ecrire(c,'?',850,270,190*zoom(T,tCombienC,.5),'#e67700');
      tab.maj(); return; }

    chambreDe1E(c); decor(c,T);
    if(T>=q&&T<r&&T>=tQCombien) ecrire(c,'?',960,150,150*zoom(T,tQCombien,.5),'#e67700');
    if(T>=r){
      if(T>=tSoixante){ bandeauE(c,528,72,560,112,entreE(T,tSoixante-.2,tSoixante+.1));
        formuleE(c,T,528,72,['60','+','7','=','67'],[tSoixante,tEt,tSept,t67,t67],88,[CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tSixS){ bandeauE(c,528,668,760,84,entreE(T,tSixS-.2,tSixS+.1)); c.font='800 54px "Segoe UI"';
        const wa=c.measureText('6 sachets ').width, wb=c.measureText('≠ 6 billes').width, x0=528-(wa+wb)/2;
        ecrire(c,'6 sachets ',x0,670,54,CRAIE.jaune,'left'); if(T>=tPas) ecrire(c,'≠ 6 billes',x0+wa,670,54,'#ff8787','left'); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de billes ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('60 + 7 = 67',[tSoixante,tEt,tSept,t67,t67]);

  poserMiniature(outils,q-.3,'Combien<br>de billes ?',ardoiseMini([['6 sachets de 10','#ffd43b'],['7 billes seules'],['?']]));
  return { clips,FIN,titre:'Les billes en sachets',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['67',tq('A'),tq('soixante-sept')],['13',tq('B'),tq('treize')],['76',tq('C'),tq('soixante-seize')]],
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
      else if(T<com){ T>=t67?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
