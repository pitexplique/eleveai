/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 68 : « La rampe de skate » (micro ce2_figure_triangle_rectangle), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-triangle-rectangle-short.json.
   Le skatepark ; la rampe vue de côté : un triangle, le petit carré entre le sol et le fond.
   Ma rampe, c'est : A un triangle à 3 angles droits, B un triangle rectangle, C un rectangle → B (3 côtés, 1 angle droit ; un rectangle a 4 côtés).
   À toi : cherche un triangle rectangle autour de toi. Dessins propres à l'épisode (suffixe Gp68). Ceinture blanche.
   ============================================================ */

/* Le skatepark : ciel, muret tagué de couleurs calmes, sol en béton */
function skateparkGp68E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#fff'; for(const [x,y] of [[160,90],[760,70]]){ c.beginPath(); c.ellipse(x,y,90,30,0,0,7); c.ellipse(x+60,y-14,60,26,0,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; c.fillRect(-200,330,1456,250); c.fillStyle='#ced4da'; for(let i=0;i<9;i++) c.fillRect(-160+i*160,330,8,250);
  c.fillStyle='#868e96'; c.fillRect(-200,580,1456,340); c.strokeStyle='#6c757d'; c.lineWidth=3; for(let i=0;i<10;i++){ c.beginPath(); c.moveTo(-200+i*170,580); c.lineTo(-260+i*190,920); c.stroke(); } }
/* La rampe vue de côté : triangle (pied à gauche, angle droit en bas à droite), bois clair ; lueur = halo du tour */
const RAMPE_GP68=[[120,580],[880,580],[880,180]];
function rampeGp68E(c,{lueur=0,code=1,alpha=1}={}){
  if(lueur>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=36; c.lineJoin='round'; c.beginPath(); RAMPE_GP68.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.stroke(); c.restore(); }
  figureFA(c,RAMPE_GP68,{coul:'#e8b87a',trait:'#7a4a1e',lw:12,alpha});
  c.strokeStyle='rgba(122,74,30,.45)'; c.lineWidth=4; for(let k=1;k<6;k++){ const x=880-k*120; c.beginPath(); c.moveTo(x,580); c.lineTo(x,580-400*(x-120)/760); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(870,170,24,14);
  if(code>0) codeFA(c,RAMPE_GP68[1],RAMPE_GP68[0],RAMPE_GP68[2],{t:56,u:code,lw:7}); }
/* Une planche de skate posée sur la pente (au point u de la pente, de 0 = pied à 1 = haut) */
function skateGp68E(c,u){ const [a,b]=[RAMPE_GP68[0],RAMPE_GP68[2]], x=a[0]+(b[0]-a[0])*u, y=a[1]+(b[1]-a[1])*u, ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
  c.save(); c.translate(x,y); c.rotate(ang); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-80,-34,160,18,9); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-50,-10,11,0,7); c.arc(50,-10,11,0,7); c.fill(); c.restore(); }
/* Une chambre : un mur, une étagère d'angle (triangle rectangle), une fenêtre */
function chambreGp68E(c){ c.fillStyle='#fff3bf'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#e9c46a'; c.fillRect(-200,560,1456,360);
  c.fillStyle='#a5d8ff'; c.fillRect(620,80,330,260); c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.strokeRect(620,80,330,260); c.beginPath(); c.moveTo(785,80); c.lineTo(785,340); c.stroke();
  c.fillStyle='#b5835a'; c.fillRect(60,230,300,22); c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(80,252); c.lineTo(200,252); c.lineTo(80,372); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.fillRect(90,170,40,60); c.fillStyle='#1c7ed6'; c.fillRect(140,184,34,46); c.fillStyle='#2b8a3e'; c.fillRect(184,160,30,70);
  c.fillStyle='#d6336c'; c.beginPath(); c.roundRect(80,430,420,130,20); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(96,410,120,50,16); c.fill(); }

FILMS['triangle-rectangle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.92,'01-question':14.28,'01b-reponse':9.65,'02-commentaire':7.755,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;} #carte .choix{min-height:96px;line-height:1.08;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRampe0=m0('rampe'), tCote0=m0('côté'), tSol0=m0('sol'), tFond0=m0('fond'), tDroit0=m0('droit');
  const mq=(w,k=1)=>mot('01-question',w,k), tRampeQ=mq('rampe');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTroisR=mr('Trois'), tCotesR=mr('côtés'), tUnR=mr('un'), tDroitR=mr('droit'), tRectR=mr('rectangle'), tNestR=mr("n'est"), tTroisR2=mr('trois');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tCherche=mc('cherche'), tOuC=mc('Où'), tReponds=mc('Réponds');
  const finTitre=tRampe0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un triangle rectangle autour de toi */
      chambreGp68E(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tOuC) etiquetteME(c,'?',300,330,80,{z:zoom(T,tOuC,.45),coul:ROSE,lueur:1});
      if(T>=tOuC) etiquetteME(c,'?',960,450,80,{z:zoom(T,tOuC+.25,.45),coul:ROSE,lueur:1});
      if(T>=tCherche) etiquetteME(c,'un triangle rectangle',528,640,56,{z:zoom(T,tCherche,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; skateparkGp68E(c);
      rampeGp68E(c,{lueur:T>=tRampeQ&&!(enR&&T>=tDroitR)?.55+.45*Math.sin(T*5):0});
      if(enR&&T>=tTroisR&&T<tUnR){ const l={}; for(let i=0;i<3;i++) if(T>=tTroisR+i*.2) l[i]=1; figureFA(c,RAMPE_GP68,{coul:null,trait:'#7a4a1e',lw:12,lueurCotes:l,numCotes:l,ecart:56,taille:48}); }
      if(enR&&T>=tDroitR) codeFA(c,RAMPE_GP68[1],RAMPE_GP68[0],RAMPE_GP68[2],{t:56,lw:7,lueur:1});
      if(!enR&&T>=tRampeQ) etiquetteME(c,'vue de côté',300,90,54,{z:zoom(T,tRampeQ,.45),coul:BLEU});
      if(enR&&T>=tTroisR&&T<tUnR) etiquetteME(c,'3 côtés',380,90,56,{z:zoom(T,tTroisR,.45),coul:BLEU});
      if(enR&&T>=tUnR&&T<tNestR) etiquetteME(c,T>=tDroitR?'3 côtés, 1 angle droit':'3 côtés',380,660,56,{coul:BLEU});
      if(enR&&T>=tRectR&&T<tNestR) etiquetteME(c,'un triangle rectangle',380,90,56,{z:zoom(T,tRectR,.45),coul:'#2b8a3e',lueur:1});
      if(enR&&T>=tNestR) etiquetteME(c,`✗ un rectangle a 4 côtés`,400,660,54,{z:zoom(T,tNestR,.45),coul:ROUGE});
      tab.maj(); return; }

    /* l'accroche : le skatepark, la rampe vue de côté ; le sol et le fond s'éclairent, puis le petit carré */
    skateparkGp68E(c);
    rampeGp68E(c,{code:T>=tDroit0?entreE(T,tDroit0,tDroit0+.5):0});
    skateGp68E(c,.25+.08*Math.sin(T*1.5));
    if(T>=tSol0){ c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(130,580); c.lineTo(880,580); c.stroke(); }
    if(T>=tFond0){ c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=26; c.beginPath(); c.moveTo(880,580); c.lineTo(880,190); c.stroke(); rampeGp68E(c,{code:T>=tDroit0?entreE(T,tDroit0,tDroit0+.5):0}); }
    if(T>=tCote0&&T<tSol0) etiquetteME(c,'vue de côté',300,90,54,{z:zoom(T,tCote0,.45),coul:BLEU});
    if(T>=tSol0) etiquetteME(c,'le sol',420,660,54,{z:zoom(T,tSol0,.45),coul:ORANGE});
    if(T>=tFond0) etiquetteME(c,'le fond',870,110,54,{z:zoom(T,tFond0,.45),coul:ORANGE});
    if(T>=tDroit0) etiquetteME(c,'angle droit',300,90,54,{z:zoom(T,tDroit0,.45),coul:ROUGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Vue de côté,'),qd(`ma rampe, c'est${NBSP}:`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('un triangle rectangle',[mr('un',2),mr('triangle'),tRectR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d0ebff"/>`+
    `<polygon points="40,250 290,250 290,60" fill="#e8b87a" stroke="#7a4a1e" stroke-width="10" stroke-linejoin="round"/><polyline points="262,250 262,222 290,222" fill="none" stroke="#e03131" stroke-width="7"/>`+
    `<text x="150" y="120" font-family="Segoe UI" font-weight="800" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Ma rampe${NBSP}:<br>quel triangle${NBSP}?`,miniC);
  return { clips,FIN,titre:'La rampe de skate',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un triangle à<br>3 angles droits',tq('A'),tq('droits')],['un triangle<br>rectangle',tq('B'),tq('rectangle')],['un rectangle',tq('C'),tq('rectangle',2)]],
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
      else if(T<com){ T>=tRectR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
