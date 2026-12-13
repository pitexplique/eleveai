/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 49 : « Le grand plongeon » (micro ce2_duree_convertir), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-heures-minutes-short.json.
   En mer, un cachalot plonge 1 h 15. Combien de minutes ? A 115 min, B 16 min, C 75 min → C (1 h 15 = 60 + 15 = 75 min), puis il remonte respirer.
   Commentaire : une chouette dort 3 h ; combien de minutes ? Dessins propres (suffixe Dd49). Ceinture blanche.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd49E(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
  horlogeDO(c,x,y,r,{...o,vis:{...(o.vis||{}),m:0}}); const z=o.z??1; if(z<=0||v<=0) return;
  let nm=o.nm??null; if(o.h!=null) nm=((o.m||0)%60)/5; if(nm==null) return;
  const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); c.lineCap='round';
  const a=(nm%12)/12*2*Math.PI, L=r*.84*Math.min(1,v), lw=r*.045, lu=Math.min(1,(o.lueur&&o.lueur.m)||0);
  if(lu>0){ c.save(); c.globalAlpha=.55*lu; c.strokeStyle='#ffd43b'; c.lineWidth=lw*3; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
  c.strokeStyle='#f76707'; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*r*.12,Math.cos(a)*r*.12); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill();
  const nb=o.nb||{}, nbr=o.nombres||'tous', n0=(Math.round(nm)%12)||12;
  /* le chiffre montré par la grande aiguille repasse DEVANT elle (sinon elle le cache) */
  if(nbr!=='aucun'&&Math.abs(nm-Math.round(nm))<.45&&!(nb[n0]>.05)&&(nbr==='tous'||n0%3===0)){ const t=(n0%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, tl=r*(nbr==='quarts'?.26:.2);
    c.fillStyle=o.fond||'#fffdf5'; c.beginPath(); c.arc(px,py,tl*.62,0,7); c.fill();
    c.fillStyle='#212529'; c.font=`800 ${Math.round(tl)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n0),px,py+r*.01); } for(const n in nb){ const l=Math.min(1,nb[n]||0); if(l<=.05) continue; const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72;
    c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill();
    c.fillStyle='#c92a2a'; c.font=`800 ${Math.round(r*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),px,py+r*.01); }
  c.restore(); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd49E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un panneau sombre OPAQUE (ardoise) */
function panneauDd49E(c,x,y,w,h){ c.fillStyle='#1f3b2c'; c.strokeStyle='#8d5524'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); c.stroke(); }

/* La mer : ciel, vagues, et le fond qui s'assombrit (yMer = la surface) */
function merDd49E(c,yMer=300){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,1120);
  const g=c.createLinearGradient(0,yMer,0,760); g.addColorStop(0,'#339af0'); g.addColorStop(1,'#0b3a66'); c.fillStyle=g; c.fillRect(-200,yMer,1456,800);
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; for(let x=-200;x<1256;x+=90){ c.beginPath(); c.moveTo(x,yMer); c.quadraticCurveTo(x+22,yMer-14,x+45,yMer); c.stroke(); } }
/* Le cachalot (gris bleu) : grosse tête carrée, petit œil, queue en V ; s = taille */
function cachalotDd49E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#5c6f82'; c.beginPath(); c.roundRect(-220,-80,250,160,70); c.fill();
  c.beginPath(); c.moveTo(0,-70); c.quadraticCurveTo(160,-40,230,0); c.quadraticCurveTo(160,40,0,70); c.fill();
  c.beginPath(); c.moveTo(220,0); c.lineTo(290,-60); c.quadraticCurveTo(270,0,290,60); c.closePath(); c.fill();
  c.fillStyle='#8ea0b2'; c.beginPath(); c.ellipse(-110,40,90,26,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-150,-10,9,0,7); c.fill(); c.restore(); }
/* La queue du cachalot hors de l'eau */
function queueDd49E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#5c6f82';
  c.beginPath(); c.moveTo(-26,40); c.quadraticCurveTo(-20,-40,0,-70); c.quadraticCurveTo(20,-40,26,40); c.fill();
  c.beginPath(); c.moveTo(0,-60); c.quadraticCurveTo(-80,-110,-130,-90); c.quadraticCurveTo(-60,-60,0,-40); c.quadraticCurveTo(60,-60,130,-90); c.quadraticCurveTo(80,-110,0,-60); c.fill(); c.restore(); }
/* Le petit bateau avec Ti Margo (margouillat vert, gilet de sauvetage orange) */
function bateauDd49E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-150,40,34,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-166,11,0,7); c.arc(15,-166,11,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-15,-165,6,0,7); c.arc(15,-165,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-142,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-36,-118,72,90,20); c.fill(); c.fillStyle='#ffe066'; c.fillRect(-36,-80,72,10);
  c.strokeStyle='#69db7c'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(32,-100); c.lineTo(70,-150); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-170,-40); c.lineTo(170,-40); c.lineTo(130,30); c.lineTo(-130,30); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.fillRect(-160,-40,320,14); c.restore(); }
/* Une chouette qui dort sur sa branche */
function chouetteDd49E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#5c3d1e'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(-220,80); c.lineTo(220,60); c.stroke();
  c.fillStyle='#8d5524'; c.beginPath(); c.ellipse(0,-20,80,100,0,0,7); c.fill();
  c.beginPath(); c.moveTo(-60,-100); c.lineTo(-70,-150); c.lineTo(-30,-110); c.moveTo(60,-100); c.lineTo(70,-150); c.lineTo(30,-110); c.fill();
  c.fillStyle='#d4a373'; c.beginPath(); c.ellipse(0,20,52,62,0,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.beginPath(); c.arc(-30,-60,26,0,7); c.arc(30,-60,26,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.arc(-30,-62,14,.15*Math.PI,.85*Math.PI); c.moveTo(44,-58); c.arc(30,-62,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(-8,-40); c.lineTo(8,-40); c.lineTo(0,-24); c.closePath(); c.fill(); c.restore(); }

FILMS['heures-minutes']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':7.79,'01-question':16.22,'01b-reponse':8.67,'02-commentaire':8.04,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMer0=m0('mer'), tCachalot0=m0('cachalot'), tPlonger0=m0('plonger'), tFond0=m0('fond');
  const mq=(w,k=1)=>mot('01-question',w,k), tUneQ=mq('une'), t15Q=mq('quinze'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), t60R=mr('Soixante'), tPlusR=mr('plus'), t15R=mr('quinze'), t75R=mr('soixante-quinze'), tRemonteR=mr('remonte'), tRespirerR=mr('respirer');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tChouetteC=mc('chouette'), tTroisC=mc('trois'), tCombienC=mc('Combien'), tReponds=mc('Réponds');
  const finTitre=m0('Je')-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OR='#ffa94d', BLEU='#74c0fc';
  const zz=(T,t)=>zoom(T,t,.45);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la chouette dort 3 h */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zz(T,tToiC),coul:'#e67700'});
      if(T>=tChouetteC-.2) chouetteDd49E(c,300,420,1.3);
      if(T>=tChouetteC){ ecrire(c,'z',430,210,50,BLEU); ecrire(c,'z',470,170,40,BLEU); }
      if(T>=tTroisC){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(640,210,330,150,30); c.fill(); ligneDd49E(c,T,805,287,[[H(3),tTroisC,JA]],96,300); }
      if(T>=tCombienC){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(640,420,330,150,30); c.fill(); ligneDd49E(c,T,805,497,[['?',tCombienC,'#ff8787'],['min',tCombienC+.6,BL]],96,300); }
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : le bateau, la queue du cachalot qui plonge */
      merDd49E(c,360);
      bateauDd49E(c,270,390,1.35);
      const u=douxE(entreE(T,tPlonger0-.3,tFond0+.6));
      c.save(); c.beginPath(); c.rect(-200,-200,1456,560); c.clip(); queueDd49E(c,780,330+260*u,1.5); c.restore();
      if(T>=tPlonger0){ c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; c.beginPath(); c.ellipse(780,362,150,22,0,0,7); c.stroke(); }
      if(T>=tCachalot0) etiquetteME(c,'le cachalot',780,90,58,{z:zz(T,tCachalot0),coul:'#1864ab'});
      tab.maj(); return; }
    if(!enR){ /* la question : le cachalot au fond */
      merDd49E(c,60);
      cachalotDd49E(c,500,430,1.4);
      for(let i=0;i<5;i++){ c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(200+i*30,330-i*50,8+i*2,0,7); c.fill(); }
      if(T>=tUneQ){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(178,105,700,120,36); c.fill(); ligneDd49E(c,T,528,167,[['plongée',tUneQ,BL],[H(1),tUneQ,JA],['15',t15Q,JA]],76,660); }
      if(T>=tCombienQ) etiquetteME(c,'? min',528,640,58,{z:zz(T,tCombienQ),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    /* la réponse : le cachalot remonte à gauche, le panneau OPAQUE à droite */
    merDd49E(c,140);
    const u=douxE(entreE(T,tRemonteR-.3,tRespirerR+.5));
    cachalotDd49E(c,260,560-330*u,.95);
    if(T>=tRespirerR){ c.fillStyle='rgba(255,255,255,.85)'; for(let i=0;i<4;i++){ c.beginPath(); c.arc(70+i*18,120-i*22,10,0,7); c.fill(); } }
    panneauDd49E(c,560,60,470,620);
    ligneDd49E(c,T,795,150,[[H(1,15),r+.1,JA]],80,430);
    ligneDd49E(c,T,795,290,[['=',t60R,BL],['60',t60R,BLEU],['+',tPlusR,BL],['15',t15R,OR]],80,430);
    if(T>=t75R){ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(600,380,390,140,30); c.fill(); ligneDd49E(c,T,795,452,[['=',t75R,'#fff'],[MIN(75),t75R,'#fff']],84,360); }
    if(T>=t60R) ligneDd49E(c,T,795,600,[[`${H(1)} = ${MIN(60)}`,t60R,BLEU]],48,420);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("Il reste sous l'eau"),qd('une heure quinze.'),qd(`Combien de minutes${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE(MIN(75),[t75R])];

  poserMiniature(outils,tCombienQ+.5,`${H(1,15)},<br>combien de minutes${NBSP}?`,ardoiseMini([[H(1,15),'#ffd43b'],['= ? min']]));
  return { clips,FIN,titre:'Le grand plongeon',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[MIN(115),tq('A'),tq('minutes',2)],[MIN(16),tq('B'),tq('minutes',3)],[MIN(75),tq('C'),tq('minutes',4)]],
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
      else if(T<com){ T>=t75R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
