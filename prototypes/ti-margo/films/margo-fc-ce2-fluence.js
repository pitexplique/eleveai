/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 45 : « Les équipes du tournoi » (micro ce2_calcul_fluence), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fluence-short.json.
   8 équipes de 7 joueurs. Combien de joueurs ? A 56, B 48, C 54 → A.
   Réponse : « 5, 6, 7, 8 » ; 56 = 7 × 8 ; 56 joueurs.
   Commentaire : 9 × 7 = ? Dessins propres à l'épisode (suffixe Fc45). Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, barré], …], centrée en cx, réduite si plus large que maxW */
function ligneFc45E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc45E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* La droite des nombres de a à b graduée de 10 en 10 : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc45E(c,X0,X1,Y,a,b,marques,T,taille=50){ const xv=v=>X0+(X1-X0)*(v-a)/(b-a); c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(let v=Math.ceil(a/10)*10;v<=b;v+=10){ c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-18); c.lineTo(x,Y+18); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+20); c.lineTo(x,Y+20+dy); c.stroke(); }
    ecrire(c,txt,x,Y+50+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
function bondFc45E(c,xv,Y,va,vb,u,txt,h=80){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1;
  c.strokeStyle='#f76707'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, y=Y-8-4*h*s*(1-s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-26); c.lineTo(xb+4*sg,Y-28); c.closePath(); c.fill(); etiquetteME(c,txt,xm,Y-h-38,46,{coul:'#d9480f'}); } }

/* Le gymnase : mur clair, gradins, parquet, but de handball (hSol = haut du parquet) */
function gymnaseFc45E(c,hSol=330){ c.fillStyle='#e7f5ff'; c.fillRect(-200,-200,1456,hSol+200);
  c.fillStyle='#a5d8ff'; for(let x=-200;x<1300;x+=160) c.fillRect(x,hSol-230,120,70);
  c.fillStyle='#e9c46a'; c.fillRect(-200,hSol,1456,1000); c.strokeStyle='#d4a373'; c.lineWidth=3; for(let x=-200;x<1300;x+=90){ c.beginPath(); c.moveTo(x,hSol); c.lineTo(x,hSol+1000); c.stroke(); }
  c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.beginPath(); c.arc(528,hSol+260,200,Math.PI*1.1,Math.PI*1.9); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=12; c.beginPath(); c.moveTo(900,hSol+20); c.lineTo(900,hSol-110); c.lineTo(1100,hSol-110); c.stroke();
  c.strokeStyle='rgba(73,80,87,.35)'; c.lineWidth=2; for(let y=hSol-100;y<hSol+20;y+=20){ c.beginPath(); c.moveTo(906,y); c.lineTo(1100,y); c.stroke(); } }
/* Un maillot d'équipe (couleur), sans numéro */
function maillotFc45E(c,x,y,s=1,coul='#1c7ed6'){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul;
  c.beginPath(); c.moveTo(-40,-60); c.lineTo(-14,-70); c.quadraticCurveTo(0,-56,14,-70); c.lineTo(40,-60); c.lineTo(70,-30); c.lineTo(48,-6); c.lineTo(36,-20); c.lineTo(36,60); c.lineTo(-36,60); c.lineTo(-36,-20); c.lineTo(-48,-6); c.lineTo(-70,-30); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=6; c.beginPath(); c.moveTo(-36,30); c.lineTo(36,30); c.stroke(); c.restore(); }
const COULS_FC45=['#e03131','#1c7ed6','#f59f00','#2b8a3e','#ae3ec9','#0ca678','#f76707','#495057'];
/* Ti Margo en petit (margouillat vert), sifflet au cou */
function margoFc45E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0,0,60,12,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-18,-60,14,60,6); c.roundRect(4,-60,14,60,6); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-36,-150,72,96,24); c.fill();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-100,18,36,0,0,7); c.fill();
  c.strokeStyle='#69db7c'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-130); c.lineTo(-50,-92); c.moveTo(30,-130); c.lineTo(56,-160); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(-20,-150); c.lineTo(0,-112); c.lineTo(20,-150); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-14,-118,28,16,6); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-182,40,34,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-200,11,0,7); c.arc(15,-200,11,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-15,-199,6,0,7); c.arc(15,-199,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-178,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['fluence']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.885,'01-question':14.96,'01b-reponse':9.635,'02-commentaire':5.51,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAu0=m0('Au'), tTournoi0=m0('tournoi'), t8_0=m0('huit'), t7_0=m0('sept'), tJoueurs0=m0('joueurs'), tVite0=m0('Vite');
  const mq=(w,k=1)=>mot('01-question',w,k), t8Q=mq('Huit'), t7Q=mq('sept'), tCombienQ=mq('combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), t5R=mr('Cinq'), t6R=mr('six'), t7R=mr('sept'), t8R=mr('huit'), t56R=mr('cinquante-six'), tEgaleR=mr('égale'), t7R2=mr('sept',2), tFoisR=mr('fois'), t8R2=mr('huit',2), t56R2=mr('cinquante-six',2), tJoueursR=mr('joueurs');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t9C=mc('neuf'), tFoisC=mc('fois'), t7C=mc('sept'), tReponds=mc('Réponds');
  const finTitre=tAu0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 9 × 7 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc45E(c,T,528,360,[['9',t9C,JA],['×',tFoisC,BL],['7',t7C,JA],['=',t7C+.4,BL],['?',t7C+.4,'#ff8787']],120,900);
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : le gymnase, Ti Margo au sifflet, les 8 maillots */
      gymnaseFc45E(c,330);
      margoFc45E(c,110,560,1.3);
      if(T>=t8_0) for(let i=0;i<8;i++) maillotFc45E(c,330+(i%4)*175,i<4?420:580,1.05,COULS_FC45[i]);
      if(T>=tTournoi0){ bandeauFc45E(c,528,62,520,96); ligneFc45E(c,T,528,64,[['le tournoi',tTournoi0,BL]],58,480); }
      if(T>=t8_0) etiquetteME(c,'8 équipes',380,200,62,{z:zoom(T,t8_0,.45),coul:'#e67700'});
      if(T>=t7_0) etiquetteME(c,'7 joueurs par équipe',700,290,50,{z:zoom(T,t7_0,.45),coul:'#1864ab'});
      tab.maj(); return; }
    /* question et réponse : le haut = les 8 maillots, le bas = le calcul */
    gymnaseFc45E(c,250);
    for(let i=0;i<8;i++) maillotFc45E(c,200+i*95,240,.62,COULS_FC45[i]);
    margoFc45E(c,90,330,.8);
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(60,340,940,350,26); c.fill();
    if(!enR){ if(T>=t8Q){ bandeauFc45E(c,528,62,560,96); ligneFc45E(c,T,528,64,[['8',t8Q,'#74c0fc'],['×',t7Q,BL],['7',t7Q,JA],['=',tCombienQ,BL],['?',tCombienQ,'#ff8787']],64,520); }
      ligneFc45E(c,T,528,440,[['8 équipes',t8Q,'#e67700']],72,800); ligneFc45E(c,T,528,560,[['7 joueurs',t7Q,'#1864ab'],['par équipe',t7Q,'#495057']],64,860); }
    else {
      bandeauFc45E(c,528,62,620,96); ligneFc45E(c,T,528,64,[['8',r,'#74c0fc'],['×',r,BL],['7',r,JA],['=',t56R,BL],['56',t56R,OK]],64,580);
      ligneFc45E(c,T,528,430,[['5,',t5R,'#495057'],['6,',t6R,'#495057'],['7,',t7R,'#1864ab'],['8',t8R,'#e67700']],100,860);
      ligneFc45E(c,T,528,560,[['56',t56R,'#2b8a3e'],['=',tEgaleR,'#212529'],['7',t7R2,'#1864ab'],['×',tFoisR,'#212529'],['8',t8R2,'#e67700']],96,860);
      if(T>=tJoueursR){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(318,632,420,48,24); c.fill(); ligneFc45E(c,T,528,656,[['56 joueurs',tJoueursR,OK]],42,380); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Huit équipes'),qd(`de sept joueurs${NBSP}:`),qd('combien de joueurs'),qd(`en tout${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('56 = 7 × 8',[t56R,tEgaleR,t7R2,tFoisR,t8R2])];

  poserMiniature(outils,tCombienQ+.5,`8 × 7${NBSP}?`,ardoiseMini([['8 équipes','#ffd43b'],['7 joueurs'],['en tout ?']]));
  return { clips,FIN,titre:'Les équipes du tournoi',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['56',tq('A'),tq('cinquante-six')],['48',tq('B'),tq('quarante-huit')],['54',tq('C'),tq('cinquante-quatre')]],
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
      else if(T<com){ T>=t56R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
