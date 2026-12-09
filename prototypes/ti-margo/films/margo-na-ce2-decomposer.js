/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 03 : « Le chemin de la cascade »
   (micro ce2_entier_decomposer), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-decomposer-short.json.
   Le panneau : cascade à 2 075 m. Quelle décomposition est juste ? A 2 000 + 700 + 5, B 2 000 + 70 + 5, C 200 + 70 + 5 → B.
   Réponse : M C D U 2, 0, 7, 5 ; 2 000 + 70 + 5 ; la cascade apparaît au bout du sentier. Commentaire : décompose 8 601.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Na03).
   ============================================================ */

/* La montagne : ciel, sommets, sentier qui serpente ; la cascade au bout (cascade 0 → 1) ; le panneau en bois (txt) */
function montagneNa03(c,T,{cascade=0,txt='',tz=1,panneau=true}={}){
  c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(0,380); c.lineTo(240,110); c.lineTo(430,330); c.lineTo(640,70); c.lineTo(860,300); c.lineTo(1056,150); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(640,70); c.lineTo(700,140); c.lineTo(670,130); c.lineTo(640,150); c.lineTo(610,125); c.lineTo(585,135); c.closePath(); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,420); c.quadraticCurveTo(500,330,1056,400); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  /* la cascade, en haut à droite */
  if(cascade>0){ c.save(); c.globalAlpha=Math.min(1,cascade); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(860,190,150,240,20); c.fill();
    c.fillStyle='#74c0fc'; c.fillRect(895,190,80,240); c.fillStyle='rgba(255,255,255,.75)'; for(let k=0;k<6;k++){ const y=190+((T*160+k*40)%240); c.fillRect(905+(k%3)*22,y,8,30); }
    c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(935,440,110,26,0,0,7); c.fill(); c.restore(); }
  /* le sentier */
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(380,720); c.bezierCurveTo(520,600,380,520,640,470); c.bezierCurveTo(760,450,820,440,900,440); c.lineTo(930,452); c.bezierCurveTo(800,470,700,500,690,520); c.bezierCurveTo(520,560,640,640,560,720); c.closePath(); c.fill();
  for(const [x,y] of [[120,560],[200,640],[960,620],[860,690]]){ c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(x,y-110); c.lineTo(x-50,y); c.lineTo(x+50,y); c.closePath(); c.fill(); }
  /* le panneau */ if(!panneau) return;
  c.fillStyle='#8a5a2b'; c.fillRect(230,330,22,240);
  c.fillStyle='#e9b872'; c.strokeStyle='#7a4a1e'; c.lineWidth=6; c.beginPath(); c.moveTo(60,220); c.lineTo(400,220); c.lineTo(450,285); c.lineTo(400,350); c.lineTo(60,350); c.closePath(); c.fill(); c.stroke();
  if(txt&&tz>0){ ecrire(c,'Cascade',240,255,42*tz,'#5c2d12'); ecrire(c,txt,240,315,62*tz,'#5c2d12'); } }

FILMS['decomposer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.825,'01-question':21.585,'01b-reponse':9.965,'02-commentaire':6.345,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:46px!important;min-height:84px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tRando0=m0('randonnée'), tPanneau0=m0('panneau'), tCascade0=m0('cascade'), tDeux0=m0('deux');
  const mq=(w,n=1)=>mot('01-question',w,n), tDeuxQ=mq('Deux'), tQuelleQ=mq('quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDeux=mr('Deux'), tZero=mr('zéro'), tSept=mr('sept'), tCinq=mr('cinq'), tDeux2=mr('deux',2), tPlus=mr('plus'), t70=mr('soixante-dix'), tPlus2=mr('plus',2), tCinq2=mr('cinq',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tHuitC=mc('huit'), tEcris=mc('Écris-le');
  const finTitre=tJe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';
  const N='2'+NBSP+'075';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : décompose 8 601 */
      montagneNa03(c,T,{cascade:1,panneau:false}); c.fillStyle='rgba(33,37,41,.45)'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,90,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tHuitC){ etiquetteME(c,'8'+NBSP+'601 = …',528,330,96,{z:zoom(T,tHuitC,.45),coul:'#5f3dc4',lueur:1}); }
      tab.maj(); return; }

    if(T>=q){ /* la question : 2 075 en grand ; la réponse : M C D U 2 0 7 5 ; 2 000 + 70 + 5 ; la cascade */
      const enR=T>=r; montagneNa03(c,T,{cascade:enR?entreE(T,tDeux2,tDeux2+.8):0,panneau:false});
      if(!enR){ c.fillStyle='rgba(33,37,41,.35)'; c.fillRect(0,0,1056,720);
        if(T>=tDeuxQ){ c.fillStyle='rgba(255,255,255,.94)'; c.beginPath(); c.roundRect(258,140,540,230,30); c.fill(); ecrire(c,N,528,260,170*zoom(T,tDeuxQ,.4),'#212529'); }
        if(T>=tQuelleQ) etiquetteME(c,`quelle décomposition${NBSP}?`,528,470,54,{z:zoom(T,tQuelleQ,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(40,40,790,640,28); c.fill();
      const L=(a,b)=>T>=a&&T<b?.9:0;
      mcduNA(c,T,435,235,180,['2','0','7','5'],{tCh:[tDeux,tZero,tSept,tCinq],lueurs:{m:L(tDeux,tZero),c:T>=tZero?.8:0,d:L(tSept,tCinq),u:L(tCinq,tDeux2)}});
      if(T>=tDeux2) ecrire(c,'2'+NBSP+'000',220,520,80*zoom(T,tDeux2,.4),CRAIE.r3);
      if(T>=tPlus) ecrire(c,'+ 70',480,520,80*zoom(T,tPlus,.4),CRAIE.r1);
      if(T>=tPlus2) ecrire(c,'+ 5',690,520,80*zoom(T,tPlus2,.4),CRAIE.r0);
      tab.maj(); return; }

    /* l'accroche : le sentier ; le panneau : cascade à 2 075 m */
    montagneNa03(c,T,{txt:T>=tDeux0?N+' m':'',tz:zoom(T,tDeux0,.4)});
    if(T>=tRando0) etiquetteME(c,'en randonnée',760,560,52,{z:zoom(T,tRando0,.45),coul:'#2b8a3e'});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE(N+NBSP+':',[tDeuxQ])]; qd.jusque('quelle'); phraseQ.push(qd('quelle décomposition'),qd(`est juste${NBSP}?`));
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Deux milliers,'),rd('zéro centaine,'),rd('sept dizaines,'),rd(`cinq unités${NBSP}:`),phraseE('2'+NBSP+'000 + 70 + 5',[tDeux2,tPlus,t70,tPlus2,tCinq2])];

  poserMiniature(outils,q-.3,'Décompose<br>2&nbsp;075&nbsp;!',ardoiseMini([['2 075 = ?','#ffd43b'],['2 000 + …']]));
  return { clips,FIN,titre:'Le chemin de la cascade',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['2'+NBSP+'000 + 700 + 5',tq('A'),tq('cinq')],['2'+NBSP+'000 + 70 + 5',tq('B'),tq('cinq',2)],['200 + 70 + 5',tq('C'),tq('cinq',3)]],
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
      else if(T<com){ T>=tCinq2?g.fier():g.montre(); }
      else if(T<f){ T<tEcris?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
