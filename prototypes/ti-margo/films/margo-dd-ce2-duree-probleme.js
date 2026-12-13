/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 51 : « La course d'orientation » (micro ce2_duree_probleme), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-duree-probleme-short.json.
   Départ 14 h 10 ; 20 min jusqu'à la 1re balise, puis 35 min jusqu'à l'arrivée : A 14 h 65, B 14 h 45, C 15 h 05 → C.
   Réponse en deux bonds : 14 h 10 + 20 min = 14 h 30 ; 14 h 30 + 35 min = 15 h 05 ; 14 h 65 barré (n'existe pas).
   Commentaire : tennis, 16 h 45 et 1 h 30. Dessins propres (suffixe Dd51). Ceinture blanche.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd51E(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd51E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle='#ff6b6b'; c.lineWidth=Math.max(6,taille*.1); c.lineCap='round'; c.beginPath(); c.moveTo(x-8,y+taille*.05); c.lineTo(x+w+8,y-taille*.05); c.stroke(); } }
    x+=w+esp*k; }); }
/* Un panneau sombre OPAQUE (ardoise) */
function panneauDd51E(c,x,y,w,h){ c.fillStyle='#1f3b2c'; c.strokeStyle='#8d5524'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); c.stroke(); }

/* La forêt : ciel, sapins, sol de mousse */
function foretDd51E(c,ySol=520){ c.fillStyle='#d3f9d8'; c.fillRect(-200,-200,1456,1120);
  for(let i=0;i<9;i++){ const x=-120+i*150+(i%2)*40, h=260+(i%3)*60; c.fillStyle='#5c3d1e'; c.fillRect(x-12,ySol-60,24,60);
    c.fillStyle=i%2?'#2b8a3e':'#2f9e44'; c.beginPath(); c.moveTo(x,ySol-60-h); c.lineTo(x-90,ySol-50); c.lineTo(x+90,ySol-50); c.closePath(); c.fill(); }
  c.fillStyle='#8ce99a'; c.fillRect(-200,ySol,1456,900); }
/* Une balise de course d'orientation : prisme orange et blanc sur un piquet */
function baliseDd51E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#5c3d1e'; c.fillRect(-6,-150,12,150);
  c.fillStyle='#f8f9fa'; c.fillRect(-40,-230,80,80); c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-40,-230); c.lineTo(40,-230); c.lineTo(-40,-150); c.closePath(); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(-40,-230,80,80); c.restore(); }
/* Ti Margo coureur (margouillat vert, maillot bleu), boussole et carte à la main */
function margoCourseDd51E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(0,0,64,13,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-22,-80,16,80,6); c.roundRect(6,-80,16,80,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-26,-90,52,30,8); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-40,-180,80,96,24); c.fill();
  c.strokeStyle='#69db7c'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(-34,-160); c.lineTo(-74,-130); c.moveTo(34,-160); c.lineTo(72,-140); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(-140,-170,80,64); c.strokeStyle='#fd7e14'; c.lineWidth=4; c.beginPath(); c.moveTo(-130,-160); c.lineTo(-100,-130); c.lineTo(-74,-150); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(84,-140,24,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(84,-140,17,0,7); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(84,-154); c.lineTo(84,-140); c.stroke();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-214,44,36,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-16,-232,12,0,7); c.arc(16,-232,12,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-16,-231,6,0,7); c.arc(16,-231,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-206,14,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }

FILMS['duree-probleme']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':7.35,'01-question':20.21,'01b-reponse':13.875,'02-commentaire':9.915,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:56px;} #carte .q{font-size:44px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tCourse0=m0('course'), tForet0=m0('forêt'), t14_0=m0('quatorze'), tDix0=m0('dix');
  const mq=(w,k=1)=>mot('01-question',w,k), t20Q=mq('vingt'), tBaliseQ=mq('balise'), t35Q=mq('trente-cinq'), tArriveeQ=mq("l'arrivée"), tQuelleQ=mq('quelle');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), t14R=mr('Quatorze'), tPlusR=mr('plus'), t20R=mr('vingt'), t1430R=mr('trente'), tPlusR2=mr('Plus',2), t35R=mr('trente-cinq'),
    t15R=mr('quinze'), t05R=mr('cinq'), t14R3=mr('Quatorze',3), t65R=mr('soixante-cinq'), tExisteR=mr("n'existe");
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tTennisC=mc('tennis'), t16C=mc('seize'), t45C=mc('quarante-cinq'), tUneC=mc('une'), t30C=mc('trente'), tQuelleC=mc('quelle'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OR='#ffa94d', BLEU='#74c0fc', RG='#ff8787', VE='#8ce99a';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  const X0=170, X1=850, /* droite raccourcie : « 14 h 10 » et « 15 h 05 » (lueur comprise) à ≥ 15 px des bords du panneau (correction HD) */ xm=mn=>X0+(X1-X0)*mn/55;
  const sombre=(c,x,y,w,h)=>{ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x,y,w,h,32); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le tennis, 16 h 45 + 1 h 30 */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zz(T,tToiC),coul:'#e67700'});
      if(T>=tTennisC){ c.fillStyle='#e8590c'; c.fillRect(160,150,740,230); c.strokeStyle='#fff'; c.lineWidth=6; c.strokeRect(190,170,680,190); c.beginPath(); c.moveTo(530,150); c.lineTo(530,380); c.stroke();
        c.fillStyle='#d8f5a2'; c.beginPath(); c.arc(700,230,22,0,7); c.fill(); }
      if(T>=t16C){ sombre(c,120,420,820,130); ligneDd51E(c,T,530,486,[['début',t16C,BL],[H(16),t16C,JA],['45',t45C,JA],['+',tUneC,BL],[H(1,30),t30C,OR]],76,780); }
      if(T>=tQuelleC){ sombre(c,330,580,400,110); ligneDd51E(c,T,530,636,[['fin',tQuelleC,BL],['?',tQuelleC,RG]],80,360); }
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : la forêt, la balise, Ti Margo */
      foretDd51E(c,520);
      baliseDd51E(c,800,600,1.4);
      margoCourseDd51E(c,330,680,1.9);
      if(T>=tCourse0) etiquetteME(c,"course d'orientation",528,90,54,{z:zz(T,tCourse0),coul:'#e8590c'});
      if(T>=t14_0){ sombre(c,560,110+90,440,100); ligneDd51E(c,T,780,252,[['départ',t14_0,BL],[H(14),t14_0,JA],['10',tDix0,JA]],58,410); }
      tab.maj(); return; }
    /* question et réponse : la forêt en haut, la droite du temps sur un panneau blanc OPAQUE */
    foretDd51E(c,320);
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(30,340,1000,350,30); c.fill(); c.stroke();
    const marques=[{x:X0,txt:H(14,10)}];
    if(enR&&T>=t1430R) marques.push({x:xm(20),txt:H(14,30),lueur:T<tPlusR2?1:0,z:zz(T,t1430R)});
    if(enR&&T>=t05R) marques.push({x:X1,txt:H(15,'05'),lueur:1,z:zz(T,t05R)});
    if(!enR) marques.push({x:xm(20),txt:''},{x:X1,txt:''});
    const bonds=[];
    if(!enR){ if(T>=t20Q) bonds.push({a:X0,b:xm(20),txt:`+ ${MIN(20)}`,u:U(T,t20Q,tBaliseQ)}); if(T>=t35Q) bonds.push({a:xm(20),b:X1,txt:`+ ${MIN(35)}`,u:U(T,t35Q-.2,tArriveeQ),coul:'#1c7ed6'}); }
    else { bonds.push({a:X0,b:xm(20),txt:`+ ${MIN(20)}`,u:U(T,tPlusR,t20R+.3)}); if(T>=tPlusR2) bonds.push({a:xm(20),b:X1,txt:`+ ${MIN(35)}`,u:U(T,tPlusR2,t35R+.3),coul:'#1c7ed6'}); }
    friseDO(c,X0-60,X1+60,560,{marques,bonds,taille:50});
    if(!enR){ if(T>=tBaliseQ) baliseDd51E(c,xm(20),300,.6);
      if(T>=tQuelleQ) etiquetteME(c,'?',X1,650,54,{z:zz(T,tQuelleQ),coul:'#c2255c',lueur:1});
      if(T>=tArriveeQ) etiquetteME(c,'arrivée',X1-40,180,50,{z:zz(T,tArriveeQ),coul:'#2b8a3e'});
      if(T>=tBaliseQ) etiquetteME(c,'1re balise',xm(20),110,50,{z:zz(T,tBaliseQ),coul:'#e8590c'}); }
    else {
      sombre(c,60,22,940,92); ligneDd51E(c,T,530,70,[[H(14,10),t14R,JA],['+',tPlusR,BL],[MIN(20),t20R,OR],['=',t1430R,BL],[H(14,30),t1430R,VE]],62,900);
      if(T>=tPlusR2){ sombre(c,60,128,940,92); ligneDd51E(c,T,530,176,[[H(14,30),tPlusR2,JA],['+',tPlusR2,BL],[MIN(35),t35R,BLEU],['=',t15R,BL],[H(15,'05'),t05R,VE]],62,900); }
      if(T>=t14R3){ sombre(c,230,234,600,72); ligneDd51E(c,T,530,272,[[H(14,65),t14R3,RG,tExisteR],['→',tExisteR,BL],["n'existe pas",tExisteR,BL]],48,560); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Je mets vingt minutes'),qd("jusqu'à la première"),qd('balise, puis trente-cinq'),qd("minutes jusqu'à l'arrivée."),qd(`À quelle heure j'arrive${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE(H(15,'05'),[t05R])];

  poserMiniature(outils,tQuelleQ+.5,`À quelle heure<br>j'arrive${NBSP}?`,ardoiseMini([[`départ ${H(14,10)}`,'#ffd43b'],[`+ ${MIN(20)} + ${MIN(35)}`],['arrivée ?']]));
  return { clips,FIN,titre:"La course d'orientation",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[H(14,65),tq('A'),tq('soixante-cinq')],[H(14,45),tq('B'),tq('quarante-cinq')],[H(15,'05'),tq('C'),tq('cinq')]],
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
      else if(T<com){ T>=t05R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
