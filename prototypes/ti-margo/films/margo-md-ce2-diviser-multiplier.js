/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 22 : « Les pétales des fleurs » (micro ce2_division_lien_multiplication), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-diviser-multiplier-short.json.
   Un pré au printemps ; les fleurs ont 5 pétales chacune ; 40 pétales comptés. Combien de fleurs ? A 35, B 45, C 8 → C.
   Réponse : 5 × 8 = 40, donc 40 ÷ 5 = 8 ; les huit fleurs s'éclairent. Commentaire : 63 ÷ 9 = ?
   Dessins propres à l'épisode (suffixe Md22). Ceinture blanche.
   ============================================================ */

/* Une fleur à 5 pétales : (x, yBas), h la hauteur de la tige ; coul les pétales */
function fleurMd22E(c,x,yBas,h,{z=1,coul='#f783ac',lueur=0,a=0}={}){ if(z<=0) return; zk(c,x,yBas,z,a);
  const R=h*.4;
  c.strokeStyle='#2f9e44'; c.lineWidth=Math.max(5,h*.05); c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-h*.08,-h*.5,0,-h); c.stroke();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(-h*.13,-h*.38,h*.13,h*.05,-.6,0,7); c.ellipse(h*.12,-h*.55,h*.12,h*.045,.6,0,7); c.fill();
  lueurE(c,0,-h,R*1.3,R*1.3,lueur);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=2;
  for(let i=0;i<5;i++){ const an=-Math.PI/2+i*2*Math.PI/5; c.beginPath(); c.ellipse(Math.cos(an)*R*.62,-h+Math.sin(an)*R*.62,R*.55,R*.36,an,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-h,R*.32,0,7); c.fill(); c.strokeStyle='#e67700'; c.stroke();
  c.restore(); }
/* Un bandeau OPAQUE (rien du décor ne se voit derrière) : (x, y) le centre */
function bandeauMd22E(c,x,y,w,h=120,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); c.globalAlpha=1; }
/* Le pré au printemps : ciel, soleil, colline, herbe ; rien ne touche les bords */
function preMd22E(c,T=0){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(930,60,44,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(300,330,700,170,0,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.ellipse(900,340,560,150,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-200,320,1456,800);
  c.strokeStyle='rgba(43,138,62,.35)'; c.lineWidth=3; for(let k=0;k<26;k++){ const x=-40+k*44, y=380+(k*97)%300; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-16); c.moveTo(x+6,y); c.lineTo(x+10,y-14); c.stroke(); } }

FILMS['diviser-multiplier']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.83,'01-question':12.855,'01b-reponse':7.94,'02-commentaire':6.52,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tDans0=m0('Dans'), tPre0=m0('pré'), tFleurs0=m0('fleurs'), tCinq0=m0('cinq'), tPetales0=m0('pétales'), t40_0=m0('quarante');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tFleursQ=mq('fleurs');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tCinqR=mr('Cinq'), tFoisR=mr('fois'), tHuitR=mr('huit'), t40R=mr('quarante'), tDonc=mr('donc'),
    t40R2=mr('quarante',2), tDivR=mr('divisé'), tCinqR2=mr('cinq',2), tHuitR2=mr('huit',2), tFleursR=mr('fleurs');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t63C=mc('soixante-trois'), tDivC=mc('divisé'), tNeufC=mc('neuf'), tReponds=mc('Réponds');
  const finTitre=tDans0-.08;

  /* les 8 fleurs : 2 rangées de 4, GRANDES, bien espacées ; couleurs variées */
  const FL=[[150,370],[400,370],[650,370],[900,370],[150,590],[400,590],[650,590],[900,590]], HF=140;
  const COUL=['#f783ac','#ffa94d','#da77f2','#74c0fc','#ffa94d','#da77f2','#74c0fc','#f783ac'];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 63 ÷ 9 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      fleurMd22E(c,130,690,170,{coul:'#f783ac'}); fleurMd22E(c,926,690,170,{coul:'#74c0fc'});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleE(c,T,528,360,['63','÷','9','=','?'],[t63C,tDivC,tNeufC,tNeufC+.3,tNeufC+.3],130,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    preMd22E(c,T);
    if(T<q){ /* l'accroche : trois fleurs, « 5 pétales », « 40 pétales » */
      [[260,560,'#f783ac'],[528,600,'#ffa94d'],[796,560,'#da77f2']].forEach(([x,y,coul],k)=>{ const t=tFleurs0+k*.2; if(T>=t) fleurMd22E(c,x,y,230,{z:zoom(T,t,.4),coul,lueur:T>=tCinq0&&T<t40_0&&k===1?1:0}); });
      if(T>=tCinq0) etiquetteME(c,'5 pétales',528,215,60,{z:zoom(T,tCinq0,.45),coul:'#c2255c'});
      if(T>=t40_0){ bandeauMd22E(c,528,85,600,120,entreE(T,t40_0-.2,t40_0+.1)); ecrire(c,'40 pétales',528,85,76*Math.min(1.04,zoom(T,t40_0,.4)),CRAIE.blanc); }
      tab.maj(); return; }

    const enR=T>=r;
    FL.forEach(([x,y],k)=>{ const t=enR?0:q+.2+k*.1; if(T<t) return;
      fleurMd22E(c,x,y,HF,{z:enR?1:zoom(T,t,.4),coul:COUL[k],lueur:enR&&T>=tHuitR2?.9:0}); });
    /* le bandeau du haut */
    bandeauMd22E(c,528,85,enR&&T>=tCinqR?640:600,120,1);
    if(!enR||T<tCinqR) ecrire(c,'40 pétales',528,85,76,CRAIE.blanc);
    else formuleE(c,T,528,85,['5','×','8','=','40'],[tCinqR,tFoisR,tHuitR,t40R,t40R],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(!enR){ if(T>=tCombienQ) etiquetteME(c,`combien de fleurs${NBSP}?`,528,650,56,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1}); }
    else if(T>=tDonc){ /* le tableau du bas, OPAQUE : 40 ÷ 5 = 8 */
      c.fillStyle='#212529'; c.beginPath(); c.roundRect(238,600,580,104,26); c.fill();
      formuleE(c,T,528,652,['40','÷','5','=','8'],[t40R2,tDivR,tCinqR2,tHuitR2,tHuitR2],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('40 pétales, 5 par fleur.',[q+.1,q+.1,q+.1,q+.1,q+.1]),qd('Combien y a-t-il'),qd(`de fleurs${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`40 ÷ 5 = 8${NBSP}fleurs`,[t40R2,tDivR,tCinqR2,tHuitR2,tFleursR])];

  poserMiniature(outils,q-.3,'Combien<br>de fleurs&nbsp;?',ardoiseMini([['40 pétales','#ffd43b'],['5 par fleur'],['= ?']]));
  return { clips,FIN,titre:'Les pétales des fleurs',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['35',tq('A'),tq('trente-cinq')],['45',tq('B'),tq('quarante-cinq')],['8',tq('C'),tq('huit')]],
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
      else if(T<com){ T>=tHuitR2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
