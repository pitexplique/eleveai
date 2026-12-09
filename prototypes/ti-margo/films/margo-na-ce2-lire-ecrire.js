/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 01 : « Les spectateurs du match »
   (micro ce2_entier_lire_ecrire), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-lire-ecrire-short.json.
   Le haut-parleur du stade annonce « trois mille cinquante » spectateurs : A 350, B 3 050, C 3 005 → B.
   Réponse : M C D U 3, 0, 5, 0 ; « 3 050 » sur le grand écran du stade. Commentaire : sept mille huit en chiffres.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Na01).
   ============================================================ */

/* Le stade : ciel, tribunes calmes, pelouse rayée, le grand écran (renvoie son centre) et le haut-parleur sur son mât */
function stadeNa01(c,T,{ecran='',ecranZ=1,ecranLueur=0,ondes=0}={}){
  c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(0,300); c.lineTo(1056,300); c.lineTo(1056,430); c.lineTo(0,430); c.closePath(); c.fill();
  const COUL=['#e03131','#1c7ed6','#fab005','#2f9e44','#f783ac','#ffffff'];
  for(let r=0;r<3;r++) for(let k=0;k<30;k++){ const x=18+k*35.5+(r%2)*17, y=322+r*38; c.fillStyle=COUL[(k*7+r*3)%6]; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(x,y-14,8,0,7); c.fill(); }
  for(let k=0;k<8;k++){ c.fillStyle=k%2?'#69db7c':'#51cf66'; c.fillRect(k*132,430,132,290); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); c.moveTo(0,560); c.lineTo(1056,560); c.stroke(); c.beginPath(); c.ellipse(528,560,150,50,0,0,7); c.stroke();
  /* le grand écran */
  c.fillStyle='#495057'; c.fillRect(740,170,22,130); c.fillRect(930,170,22,130);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(650,30,390,170,16); c.fill();
  if(ecranLueur>0){ c.strokeStyle=`rgba(255,212,59,${ecranLueur})`; c.lineWidth=10; c.beginPath(); c.roundRect(645,25,400,180,18); c.stroke(); }
  c.fillStyle='#0b3d2e'; c.beginPath(); c.roundRect(668,48,354,134,10); c.fill();
  if(ecran&&ecranZ>0) ecrire(c,ecran,845,118,96*ecranZ,'#ffd43b');
  /* le haut-parleur */
  c.fillStyle='#495057'; c.fillRect(70,60,16,250);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(86,80); c.lineTo(150,50); c.lineTo(150,140); c.lineTo(86,110); c.closePath(); c.fill(); c.stroke();
  if(ondes>0) ondesE(c,160,95,T,'#e67700'); }
/* Une feuille et un crayon */
function feuilleNa01(c,x,y,w,h){ c.save(); c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x-w/2+10,y-h/2+10,w,h); c.fillStyle='#fffdf3'; c.fillRect(x-w/2,y-h/2,w,h);
  c.strokeStyle='#a5d8ff'; c.lineWidth=3; for(let yy=y-h/2+60;yy<y+h/2;yy+=56){ c.beginPath(); c.moveTo(x-w/2+20,yy); c.lineTo(x+w/2-20,yy); c.stroke(); }
  c.strokeStyle='#ff8787'; c.beginPath(); c.moveTo(x-w/2+60,y-h/2); c.lineTo(x-w/2+60,y+h/2); c.stroke();
  c.translate(x+w/2-30,y+h/2-40); c.rotate(-.7); c.fillStyle='#fab005'; c.fillRect(-12,-150,24,130); c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(-12,-20); c.lineTo(12,-20); c.lineTo(0,10); c.closePath(); c.fill();
  c.fillStyle='#ff8787'; c.fillRect(-12,-170,24,22); c.restore(); }

FILMS['lire-ecrire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.605,'01-question':18.505,'01b-reponse':8.08,'02-commentaire':7.225,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:90px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tStade0=m0('stade'), tHP0=m0('haut-parleur'), tSpect0=m0('spectateurs');
  const mq=(w,n=1)=>mot('01-question',w,n), tTroisQ=mq('Trois'), tCommentQ=mq('comment');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tTrois=mr('Trois'), tZ1=mr('zéro'), tCinq=mr('cinq'), tZ2=mr('zéro',2), tTrois2=mr('trois',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tSeptC=mc('sept'), tEcris2=mc('Écris-le');
  const finTitre=tJe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : sept mille huit en chiffres */
      stadeNa01(c,T); c.fillStyle='rgba(33,37,41,.35)'; c.fillRect(0,0,1056,720);
      feuilleNa01(c,560,420,760,420);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,230,90,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tSeptC){ ecrire(c,'sept mille huit',560,380,76*zoom(T,tSeptC,.4),'#1864ab'); ecrire(c,`=${NBSP}?`,560,490,84*zoom(T,tSeptC,.4),ROSE); }
      tab.maj(); return; }

    if(T>=q){ /* la question : la bulle du haut-parleur ; la réponse : M C D U 3 0 5 0, puis 3 050 sur le grand écran */
      const enR=T>=r;
      stadeNa01(c,T,{ecran:enR&&T>=tTrois2?'3'+NBSP+'050':(T>=tCommentQ?'?':''),ecranZ:enR?zoom(T,tTrois2,.4):zoom(T,tCommentQ,.5),ecranLueur:enR&&T>=tTrois2?1:0,ondes:!enR&&T<tCommentQ?1:0});
      if(!enR&&T>=tTroisQ) bulleE(c,400,250,640,110,170,120,'trois mille cinquante',54,zoom(T,tTroisQ,.4));
      if(enR){ c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(10,235,740,470,26); c.fill();
        const L=(a,b)=>T>=a&&T<b?.9:0;
        mcduNA(c,T,380,490,172,['3','0','5','0'],{tCh:[tTrois,tZ1,tCinq,tZ2],
          lueurs:{m:L(tTrois,tZ1),c:T>=tZ1?.75:0,d:L(tCinq,tZ2),u:T>=tZ2?.75:0}}); }
      tab.maj(); return; }

    /* l'accroche : le stade ; le haut-parleur annonce le nombre de spectateurs */
    stadeNa01(c,T,{ecran:T>=tSpect0?'?':'',ecranZ:zoom(T,tSpect0,.5),ondes:T>=tHP0?1:0});
    if(T>=tStade0) etiquetteME(c,'le stade de foot',400,250,52,{z:zoom(T,tStade0,.45),coul:'#1c7ed6'});
    if(T>=tSpect0) etiquetteME(c,`spectateurs${NBSP}?`,830,250,50,{z:zoom(T,tSpect0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Trois mille cinquante'),qd(`spectateurs${NBSP}:`),qd(`comment l'écrire`),qd(`en chiffres${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Trois milliers,'),rd('zéro centaine,'),rd('cinq dizaines,'),rd(`zéro unité${NBSP}:`),phraseE('3'+NBSP+'050',[tTrois2])];

  poserMiniature(outils,q-.3,'Comment<br>l’écrire&nbsp;?',ardoiseMini([['trois mille cinquante','#ffd43b'],['350 ? 3 050 ? 3 005 ?']]));
  return { clips,FIN,titre:'Les spectateurs du match',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['350',tq('A'),tq('zéro')],['3'+NBSP+'050',tq('B'),tq('zéro',3)],['3'+NBSP+'005',tq('C'),tq('cinq',3)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tTrois2?g.fier():g.montre(); }
      else if(T<f){ T<tEcris2?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
