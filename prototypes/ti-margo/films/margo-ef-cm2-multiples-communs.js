/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 05 : « Les tours de piste » (micro entier_multiples_communs), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-multiples-communs-short.json.
   Ti Margo : 1 tour en 4 min ; Lina : 1 tour en 6 min ; départ ensemble. Q : de nouveau ensemble sur la ligne ? A 24, B 12, C 18 → B.
   Réponse sur une droite du temps : sauts jaunes de 6 (6 ? non ; 12 ? oui), sauts bleus de 4 (12 = 4 × 3) ; 12 entouré des deux couleurs ;
   ✗ A 4 × 6 : pas le premier ; ✗ C 18 n'est pas dans la table de 4. À toi : et le rendez-vous d'après ? Dessins propres (suffixe EF05). Ceinture blanche.
   ============================================================ */

/* La piste d'athlétisme vue de haut : anneau orange, couloirs, ligne de départ blanche ; renvoie le point de la ligne */
function pisteEF05(c){ c.fillStyle='#8ce99a'; c.fillRect(-200,-200,1456,900);
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(60,150,936,440,220); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(200,270,656,200,100); c.fill();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; c.beginPath(); c.roundRect(130,210,796,320,160); c.stroke();
  c.fillStyle='#fff'; c.fillRect(520,470,14,120); }
/* Un coureur vu de haut, rond coloré avec un point de tête, sur l'anneau ; u = fraction de tour (0 = la ligne) */
function surPisteEF05(c,u,rayon,coul,lettre){ const cx=528, cy=370, a=Math.PI/2-u*2*Math.PI, x=cx+Math.cos(a)*(398+rayon), y=cy+Math.sin(a)*(160+rayon);
  c.save(); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y,26,0,7); c.fill(); c.stroke();
  ecrire(c,lettre,x,y+2,30,'#fff'); c.restore(); }
/* La DROITE DU TEMPS : de 0 à n minutes, de x0 à x1 ; renvoie x(m) */
function tempsEF05(c,x0,x1,y,n){ const X=m=>x0+(x1-x0)*m/n; c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(x0-16,y); c.lineTo(x1+20,y); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x1+34,y); c.lineTo(x1+16,y-10); c.lineTo(x1+16,y+10); c.closePath(); c.fill();
  c.lineWidth=3; for(let m=0;m<=n;m++){ c.beginPath(); c.moveTo(X(m),y-(m%2?8:12)); c.lineTo(X(m),y+(m%2?8:12)); c.stroke(); } c.restore(); return X; }
/* Un SAUT en arc de a à b (abscisses), hauteur h (vers le haut si h > 0), u de 0 à 1 */
function sautEF05(c,a,b,y,h,coul,u=1){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let k=0;k<=24*Math.min(1,u);k++){ const s=k/24, x=a+(b-a)*s, yy=y-h*4*s*(1-s); k?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke();
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(b,y-4); c.lineTo(b-14,y-18); c.lineTo(b+4,y-20); c.closePath(); c.fill(); } c.restore(); }

FILMS['multiples-communs']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.16,'01-question':14.34,'01b-reponse':15.12,'02-commentaire':7.8,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), t40=m0('quatre'), tLina0=m0('Lina'), t60=m0('six'), tPart0=m0('part');
  const mq=(w,k=1)=>mot('01-question',w,k), tEnsQ=mq('ensemble'), tApresQ=mq('Après');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTable=mr('table'), tSix=mr('six',2), tPas=mr('pas'), tQuatre=mr('quatre'), tDouze=mr('douze'), tOui=mr('oui'),
    tQ=mr('Quatre',2), tF=mr('fois'), tT=mr('trois'), tDouze2=mr('douze',2), tA=mr('A'), tDixHuit=mr('dix-huit');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tEncoreC=mc('encore'), tRepondsC=mc('Réponds');
  const finTitre=tJe0-.08;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a', JAUNE='#fcc419', BLEUV='#4dabf7';
  const XG=528;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<r){ /* l'accroche et la question : la piste, Ti Margo (M, bleu) et Lina (L, jaune) */
      pisteEF05(c);
      const cours=T>=tPart0&&T<q, uM=cours?(T-tPart0)/4*1.2:0, uL=cours?(T-tPart0)/6*1.2:0;
      surPisteEF05(c,uM%1,-30,BLEU,'M'); surPisteEF05(c,uL%1,30,'#f08c00','L');
      if(T>=t40) etiquetteME(c,'Ti Margo : 1 tour en 4 min',XG,70,44,{z:zoom(T,t40,.45),coul:BLEU});
      if(T>=t60) etiquetteME(c,'Lina : 1 tour en 6 min',XG,650,44,{z:zoom(T,t60,.45),coul:'#e8590c'});
      if(T>=q&&T>=tEnsQ) etiquetteME(c,`de nouveau ensemble${NBSP}?`,XG,370,46,{z:zoom(T,tEnsQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,900);
    const N=T>=com?24:16, X=tempsEF05(c,60,T>=com?960:1000,380,N), y0=380;
    if(T>=com){ /* à toi : le rendez-vous d'après ? */
      sautEF05(c,X(0),X(6),y0,120,JAUNE); sautEF05(c,X(6),X(12),y0,120,JAUNE);
      for(let k=0;k<3;k++) sautEF05(c,X(k*4),X(k*4+4),y0,70,BLEUV);
      ecrire(c,'12',X(12),y0+50,48,CRAIE.blanc); c.save(); c.lineWidth=6; c.strokeStyle=JAUNE; c.beginPath(); c.arc(X(12),y0+50,40,0,7); c.stroke(); c.strokeStyle=BLEUV; c.beginPath(); c.arc(X(12),y0+50,50,0,7); c.stroke(); c.restore();
      ecrire(c,'?',X(18),y0-100,90,CRAIE.jaune);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,80,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tEncoreC) etiquetteME(c,`et le rendez-vous d'après${NBSP}?`,XG,620,48,{z:zoom(T,tEncoreC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* la réponse : dans la table de 6 (sauts jaunes), 6 ? non, 12 ? oui ; puis 4 × 3 (sauts bleus) */
    sautEF05(c,X(0),X(6),y0,120,JAUNE,entreE(T,tSix-.3,tSix+.3)); if(T>=tSix) ecrire(c,'6',X(6),y0+50,48,JAUNE);
    sautEF05(c,X(6),X(12),y0,120,JAUNE,entreE(T,tDouze-.3,tDouze+.3)); if(T>=tDouze) ecrire(c,'12',X(12),y0+50,48,CRAIE.blanc);
    for(let k=0;k<3;k++) sautEF05(c,X(k*4),X(k*4+4),y0,70,BLEUV,entreE(T,tQ+k*.35,tQ+k*.35+.35));
    if(T>=tDouze2){ c.save(); c.lineWidth=6; c.strokeStyle=JAUNE; c.beginPath(); c.arc(X(12),y0+50,40,0,7); c.stroke(); c.strokeStyle=BLEUV; c.beginPath(); c.arc(X(12),y0+50,50,0,7); c.stroke(); c.restore(); }
    if(T>=tTable) etiquetteME(c,'table de 6',820,250,40,{z:zoom(T,tTable,.45),coul:'#e8590c'});
    if(T>=tSix) etiquetteME(c,'6 ? non',250,90,50,{z:zoom(T,tSix,.45),coul:ROUGE});
    if(T>=tDouze) etiquetteME(c,'12 ? oui',700,90,50,{z:zoom(T,tDouze,.45),coul:VERT,lueur:T>=tOui&&T<tQ?1:0});
    if(T>=tQ) etiquetteME(c,'12 = 4 × 3',XG,180,54,{z:zoom(T,tQ,.45),coul:BLEU,lueur:T>=tDouze2&&T<tA?1:0});
    if(T>=tA) etiquetteME(c,'✗ A : 4 × 6, pas le premier',XG,560,40,{z:zoom(T,tA,.45),coul:ROUGE});
    if(T>=tDixHuit) etiquetteME(c,"✗ C : 18 n'est pas dans la table de 4",XG,640,36,{z:zoom(T,tDixHuit,.45),coul:ROUGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Après combien'),qd('de minutes'),qd('repasserons-nous'),qd('ensemble sur'),qd(`la ligne${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('12 = 4 × 3',[tDouze2,tDouze2,tQ,tF,tT]),phraseE(`12${NBSP}minutes${NBSP}!`,[tDouze2])];

  poserMiniature(outils,q-.3,`Encore<br>ensemble${NBSP}?`,ardoiseMini([['4 min et 6 min','#ffd43b'],['quand ?']]));
  return { clips,FIN,titre:'Les tours de piste',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['24',tq('A'),tq('vingt-quatre')],['12',tq('B'),tq('douze')],['18',tq('C'),tq('dix-huit')]],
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
      else if(T<com){ (T>=tDouze2&&T<tA)?g.fier():g.montre(); }
      else if(T<f){ T<tRepondsC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
