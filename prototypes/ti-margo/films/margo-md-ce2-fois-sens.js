/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 16 : « Les plots du terrain » (micro ce2_multiplication_sens), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-sens-short.json.
   Avant l'entraînement, je pose des plots : 5 rangées de 4. Quelle multiplication ? A 5 + 4, B 5 × 4, C 4 × 4 → B.
   Réponse : un « 4 » au bout de chaque rangée, 5 × 4 = 20 plots ; 5 + 4, c'était une addition (barré d'un trait). Commentaire : 6 rangées de 3 plots, 6 × 3 = ?
   Dessins propres à l'épisode (suffixe Md16). Ceinture blanche.
   ============================================================ */

/* Un plot orange : (x, yBas), h ; lueur */
function plotMd16E(c,x,yBas,h,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const w=h*.9;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-h*.45,w*.75,h*.7,0,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0,0,w*.55,h*.12,0,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-w/2,0); c.quadraticCurveTo(-w*.1,-h*1.05,0,-h); c.quadraticCurveTo(w*.1,-h*1.05,w/2,0); c.closePath(); c.fill();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-w*.15,-h*.45,w*.06,h*.25,.2,0,7); c.fill();
  c.restore(); }
/* Le terrain : bandes vertes, lignes blanches, un but au fond */
function terrainMd16E(c){ for(let k=0;k<12;k++){ c.fillStyle=k%2?'#2f9e44':'#37b24d'; c.fillRect(-60+k*100,-60,100,840); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.strokeRect(20,20,1016,680); c.beginPath(); c.arc(528,720,120,Math.PI,2*Math.PI); c.stroke(); }
/* Un trait rouge qui barre un calcul sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreMd16E(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['fois-sens']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.11,'01-question':14.76,'01b-reponse':9.385,'02-commentaire':6.425,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAvant0=m0('Avant'), tPlots0=m0('plots'), tCinq0=m0('cinq'), tQuatre0=m0('quatre'), tPlots0b=m0('plots',2);
  const mq=(w,k=1)=>mot('01-question',w,k), tQuelle=mq('Quelle');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tCinqR=mr('Cinq'), tRangees=mr('rangées'), tQuatreR=mr('quatre'), tCinqR2=mr('cinq',2), tFoisR=mr('fois'), tQuatreR2=mr('quatre',2), t20=mr('vingt'), tPlotsR=mr('plots'),
    tCinqR3=mr('Cinq',3), tPlusR=mr('plus'), tQuatreR3=mr('quatre',3), tAddR=mr('addition');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tSixC=mc('six'), tTroisC=mc('trois'), tCombienC=mc('combien'), tReponds=mc('Réponds');
  const finTitre=tAvant0-.08;

  /* 5 rangées de 4 plots */
  const PL=[]; for(let j=0;j<5;j++) for(let i=0;i<4;i++) PL.push([235+175*i,215+84*j,j]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 6 rangées de 3 plots, 6 × 3 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,80,60,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      for(let j=0;j<6;j++) for(let i=0;i<3;i++){ const t=tSixC+j*.1; if(T>=t) plotMd16E(c,80+95*i,215+82*j,58,{z:zoom(T,t,.4)}); }
      formuleE(c,T,720,400,['6','×','3','=','?'],[tSixC,tTroisC,tTroisC,tCombienC,tCombienC],118,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    terrainMd16E(c);
    const enR=T>=r;
    PL.forEach(([x,y,j],k)=>{ const t=tPlots0+k*.06; if(T<t) return;
      plotMd16E(c,x,y,76,{z:zoom(T,t,.4),lueur:enR&&T>=tRangees+j*.15&&T<tCinqR2?.8:0}); });
    if(enR&&T>=tRangees) for(let j=0;j<5;j++){ const t=tRangees+j*.15; if(T>=t) rondNombreE(c,'4',950,215+84*j-34,38,{z:zoom(T,t,.5)}); }
    if(!enR){
      if(T>=tCinq0){ bandeauE(c,528,85,760,120,entreE(T,tCinq0-.2,tCinq0+.1)); ecrire(c,T>=tQuatre0?'5 rangées de 4 plots':'5 rangées',528,85,68*zoom(T,tCinq0,.4),CRAIE.blanc); }
      if(T>=tQuelle) etiquetteME(c,`quelle multiplication${NBSP}?`,528,652,52,{z:zoom(T,tQuelle,.45),coul:'#c2255c',lueur:1});
    } else {
      bandeauE(c,528,85,760,120,1);
      if(T<tCinqR2) ecrire(c,'5 rangées de 4 plots',528,85,68,CRAIE.blanc);
      else formuleE(c,T,528,85,['5','×','4','=','20'],[tCinqR2,tFoisR,tQuatreR2,t20,t20],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tPlotsR&&T<tCinqR3) etiquetteME(c,'20 plots',528,652,56,{z:zoom(T,tPlotsR,.45),coul:'#2b8a3e',lueur:1});
      if(T>=tCinqR3){ c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(178,600,700,100,24); c.fill();
        formuleE(c,T,330,650,['5','+','4'],[tCinqR3,tPlusR,tQuatreR3],80,[CRAIE.faux,CRAIE.jaune,CRAIE.faux]);
        barreMd16E(c,330,650,250,entreE(T,tQuatreR3+.2,tQuatreR3+.7));
        if(T>=tAddR) etiquetteME(c,'une addition',660,650,50,{z:zoom(T,tAddR,.45),coul:'#e67700'}); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quelle multiplication'),qd('donne le nombre'),qd(`de plots${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`5 × 4 = 20${NBSP}plots`,[tCinqR2,tFoisR,tQuatreR2,t20,tPlotsR])];

  poserMiniature(outils,q-.3,'5 rangées<br>de 4&nbsp;?',ardoiseMini([['5 + 4 ?','#ffd43b'],['5 × 4 ?'],['4 × 4 ?']]));
  return { clips,FIN,titre:'Les plots du terrain',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['5 + 4',tq('A'),tq('quatre')],['5 × 4',tq('B'),tq('quatre',2)],['4 × 4',tq('C'),tq('quatre',4)]],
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
      else if(T<com){ T>=t20&&T<tCinqR3?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
