/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 48 : « Le match de rugby » (micro ce2_duree_positionner_aiguilles), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-placer-aiguilles-short.json.
   Mon match commence à 6 h pile ; je règle l'horloge du club. Petite aiguille sur le 6 : où va la grande ? A sur le 6, B sur le 12, C sur le 1 → B.
   Réponse : la grande monte sur le 12 (« pile → 0 min »), la petite est sur le 6. Commentaire : 10 h 30, un cadran vide.
   Horloge GRANDE, petite aiguille courte BLEUE, grande longue ORANGE. Dessins propres (suffixe Dd48). Ceinture blanche.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd48E(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd48E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un panneau sombre OPAQUE (ardoise) */
function panneauDd48E(c,x,y,w,h){ c.fillStyle='#1f3b2c'; c.strokeStyle='#8d5524'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); c.stroke(); }

/* Le terrain de rugby : ciel, tribune basse, pelouse, poteaux en H */
function rugbyDd48E(c,yPel=470,poteaux=true){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#ced4da'; c.fillRect(-200,yPel-70,1456,70); c.fillStyle='#adb5bd'; for(let x=-200;x<1256;x+=60) c.fillRect(x,yPel-70,30,70);
  for(let i=0;i<8;i++){ c.fillStyle=i%2?'#2f9e44':'#37b24d'; c.fillRect(-200,yPel+i*60,1456,60); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,yPel+40); c.lineTo(1256,yPel+40); c.stroke();
  if(poteaux){ c.strokeStyle='#f8f9fa'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(470,yPel+60); c.lineTo(470,yPel-330); c.moveTo(640,yPel+60); c.lineTo(640,yPel-330); c.moveTo(470,yPel-120); c.lineTo(640,yPel-120); c.stroke(); } }
/* Ti Margo au rugby (margouillat vert) : maillot rayé rouge et blanc, ballon ovale sous le bras */
function margoRugbyDd48E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(0,0,64,13,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-24,-80,48,40,10); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-20,-42,14,42,6); c.roundRect(6,-42,14,42,6); c.fill();
  c.save(); c.beginPath(); c.roundRect(-40,-176,80,104,24); c.clip(); for(let i=0;i<6;i++){ c.fillStyle=i%2?'#f8f9fa':'#e03131'; c.fillRect(-40,-176+i*18,80,18); } c.restore();
  c.strokeStyle='#69db7c'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(-34,-154); c.lineTo(-60,-110); c.moveTo(34,-154); c.lineTo(58,-120); c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.ellipse(72,-118,34,22,-.5,0,7); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(60,-110); c.lineTo(84,-126); c.stroke();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-210,44,36,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-16,-228,12,0,7); c.arc(16,-228,12,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-16,-227,6,0,7); c.arc(16,-227,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-202,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['placer-aiguilles']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':7.4,'01-question':13.58,'01b-reponse':9.615,'02-commentaire':6.425,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMatch0=m0('match'), tRugby0=m0('rugby'), tSix0=m0('six'), tPile0=m0('pile'), tRegle0=m0('règle'), tHorloge0=m0("l'horloge");
  const mq=(w,k=1)=>mot('01-question',w,k), tSixQ=mq('six'), tPileQ=mq('pile'), tGrandeQ=mq('grande');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tPileR=mr('pile'), tZeroR=mr('zéro'), tMinuteR=mr('minute'), tGrandeR=mr('grande'), tHautR=mr('haut'), tDouzeR=mr('douze'),
    tPetiteR=mr('petite'), tSixR=mr('six');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tDixC=mc('dix'), tTrenteC=mc('trente'), tDeuxC=mc('deux'), tReponds=mc('Réponds');
  const finTitre=tMatch0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OR='#ffa94d', BLEU='#74c0fc';
  const zz=(T,t)=>zoom(T,t,.45);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 10 h 30, un cadran vide */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zz(T,tToiC),coul:'#e67700'});
      horlogeDd48E(c,400,410,240,{nh:0,nm:0,vis:{h:0,m:0},nb:{}});
      if(T>=tDixC){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(700,230,320,150,30); c.fill(); ligneDd48E(c,T,860,307,[[H(10),tDixC,JA],['30',tTrenteC,JA]],84,290); }
      if(T>=tDeuxC){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(780,450,160,150,30); c.fill(); ecrire(c,'?',860,528,120,'#ff8787'); }
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : le terrain, les poteaux, l'horloge du club, Ti Margo */
      rugbyDd48E(c,470);
      c.fillStyle='#e9ecef'; c.fillRect(760,40,280,330); c.fillStyle='#c92a2a'; c.fillRect(760,40,280,40);
      horlogeDd48E(c,900,215,115,{h:6,m:0,coque:'#343a40',lueur:{m:T>=tHorloge0?1:0,h:T>=tHorloge0?1:0}});
      margoRugbyDd48E(c,230,700,2);
      if(T>=tRugby0) etiquetteME(c,'rugby',230,110,58,{z:zz(T,tRugby0),coul:'#c92a2a'});
      if(T>=tSix0) etiquetteME(c,T>=tPile0?`${H(6)} pile`:H(6),620,560,64,{z:zz(T,tSix0),coul:'#1864ab',lueur:1});
      tab.maj(); return; }
    if(!enR){ /* la question : le cadran, la petite aiguille sur le 6 */
      rugbyDd48E(c,620,false);
      horlogeDd48E(c,528,350,265,{nh:6,nm:0,vis:{m:0},coque:'#343a40',z:zz(T,q+.1),nb:{6:T>=tSixQ&&T<tGrandeQ?1:0}});
      if(T>=tSixQ) etiquetteME(c,T>=tPileQ?`${H(6)} pile`:H(6),150,90,60,{z:zz(T,tSixQ),coul:'#1864ab'});
      if(T>=tGrandeQ){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(860,60,150,140,28); c.fill(); ecrire(c,'?',935,132,110,'#ffa94d'); }
      tab.maj(); return; }
    /* la réponse : la grande aiguille monte sur le 12 ; panneau OPAQUE à droite */
    c.fillStyle='#e9ecef'; c.fillRect(-200,-200,1456,1120);
    const v=douxE(entreE(T,tZeroR-.2,tDouzeR));
    horlogeDd48E(c,280,370,240,{nh:6,nm:0,vis:{m:Math.max(.02,v)},coque:'#343a40',lueur:{m:T>=tGrandeR&&T<tPetiteR?1:0,h:T>=tPetiteR?1:0},nb:{12:T>=tDouzeR&&T<tPetiteR?1:0,6:T>=tSixR?1:0}});
    panneauDd48E(c,560,60,470,620);
    if(T>=tPileR) ligneDd48E(c,T,795,150,[['pile',tPileR,BL],['→',tZeroR,BL],[MIN(0),tZeroR,OR]],66,430);
    if(T>=tDouzeR) ligneDd48E(c,T,795,290,[['grande',tGrandeR,OR],['sur le 12',tDouzeR,OR]],56,430);
    if(T>=tSixR) ligneDd48E(c,T,795,400,[['petite',tPetiteR,BLEU],['sur le 6',tSixR,BLEU]],56,430);
    if(T>=tSixR){ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(640,480,310,140,30); c.fill(); ligneDd48E(c,T,795,552,[[H(6),tSixR,'#fff']],100,280); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('À six heures pile,'),qd(`où va la grande aiguille${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('sur le 12',[tDouzeR-.4,tDouzeR-.2,tDouzeR])];

  poserMiniature(outils,tGrandeQ+.5,`Où va la grande<br>aiguille${NBSP}?`,ardoiseMini([[`${H(6)} pile`,'#ffd43b'],['petite : sur le 6','#74c0fc'],['grande : ?','#ffa94d']]));
  return { clips,FIN,titre:'Le match de rugby',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['sur le 6',tq('A'),tq('six',2)],['sur le 12',tq('B'),tq('douze')],['sur le 1',tq('C'),tq('un')]],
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
      else if(T<com){ T>=tDouzeR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
