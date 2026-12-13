/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 50 : « La sortie en kayak » (micro ce2_duree_calculer), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-duree-ecoulee-short.json.
   Départ 10 h 20, arrivée 11 h 05 : combien de temps ? A 45 min, B 85 min, C 1 h 15 → A.
   Réponse par bonds sur la droite du temps : 10 h 20 → 11 h : 40 min ; 11 h → 11 h 05 : 5 min ; 40 + 5 = 45 min.
   Commentaire : natation de 17 h 30 à 18 h 15. Dessins propres (suffixe Dd50). Ceinture blanche.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd50E(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd50E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un panneau sombre OPAQUE (ardoise) */
function panneauDd50E(c,x,y,w,h){ c.fillStyle='#1f3b2c'; c.strokeStyle='#8d5524'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); c.stroke(); }

/* La rivière : ciel, berges vertes, eau */
function riviereDd50E(c,yEau=330){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#69db7c'; c.fillRect(-200,yEau-80,1456,90); c.fillStyle='#2f9e44'; for(let x=-160;x<1256;x+=140){ c.beginPath(); c.arc(x,yEau-90,60,Math.PI,2*Math.PI); c.fill(); }
  c.fillStyle='#4dabf7'; c.fillRect(-200,yEau,1456,900);
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let i=0;i<10;i++){ const x=-100+i*130, y=yEau+40+(i%3)*80; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+25,y-10,x+50,y); c.stroke(); } }
/* Ti Margo dans son kayak orange, gilet rouge, pagaie (ph = mouvement) */
function kayakDd50E(c,x,y,s=1,ph=0){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-210,0); c.quadraticCurveTo(0,-40,210,0); c.quadraticCurveTo(0,44,-210,0); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,-8,50,14,0,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-32,-104,64,90,20); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-140,38,32,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-14,-156,10,0,7); c.arc(14,-156,10,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-14,-155,5,0,7); c.arc(14,-155,5,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-132,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.save(); c.translate(0,-70); c.rotate(.5*Math.sin(ph)); c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(-150,0); c.lineTo(150,0); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.ellipse(-160,0,30,14,0,0,7); c.ellipse(160,0,30,14,0,0,7); c.fill(); c.restore();
  c.strokeStyle='#69db7c'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(-26,-84); c.lineTo(-60,-70); c.moveTo(26,-84); c.lineTo(60,-70); c.stroke(); c.restore(); }

FILMS['duree-ecoulee']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':5.055,'01-question':16.485,'01b-reponse':10.645,'02-commentaire':9.85,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tKayak0=m0('kayak'), tDix0=m0('dix'), tVingt0=m0('vingt');
  const mq=(w,k=1)=>mot('01-question',w,k), tOnzeQ=mq('onze'), tCinqQ=mq('cinq'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tJusqueR=mr("Jusqu'à"), tOnzeR=mr('onze'), t40R=mr('quarante'), tPuisR=mr('Puis'), t5R=mr('cinq'), t40Rb=mr('Quarante',2), tPlusR=mr('plus'),
    t5Rb=mr('cinq',2), t45R=mr('quarante-cinq');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tNatationC=mc('natation'), t17C=mc('dix-sept'), t30C=mc('trente'), t18C=mc('dix-huit'), t15C=mc('quinze'), tCombienC=mc('Combien'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OR='#ffa94d', BLEU='#74c0fc';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  /* la droite du temps : 10 h 20 → x 140, 11 h → x 700, 11 h 05 → x 920 (minutes depuis 10 h 20) ;
     le petit bond 11 h → 11 h 05 élargi à 220 px (correction HD : « 11 h » et « 11 h 05 » se touchaient) */
  const X0=180, X11=660, X1=880, xm=mn=>mn<=40?X0+(X11-X0)*mn/40:X11+(X1-X11)*(mn-40)/5;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la piscine, 17 h 30 → 18 h 15 */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zz(T,tToiC),coul:'#e67700'});
      if(T>=tNatationC){ c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(110,170,840,200,24); c.fill();
        for(const y of [235,305]){ for(let x=120;x<940;x+=26){ c.fillStyle=(Math.floor(x/26)%2)?'#fa5252':'#f8f9fa'; c.beginPath(); c.arc(x+13,y,8,0,7); c.fill(); } } }
      if(T>=t17C){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(110,420,840,140,30); c.fill();
        ligneDd50E(c,T,530,492,[[H(17),t17C,JA],['30',t30C,JA],['→',t18C,BL],[H(18),t18C,JA],['15',t15C,JA]],84,800); }
      if(T>=tCombienC) ecrire(c,'?',530,640,96,'#ff8787');
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : Ti Margo part en kayak */
      riviereDd50E(c,330);
      kayakDd50E(c,520,500,1.5,T*3);
      if(T>=tKayak0) etiquetteME(c,'kayak',520,160,58,{z:zz(T,tKayak0),coul:'#e8590c'});
      if(T>=tDix0){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(240,600,580,100,40); c.fill(); ligneDd50E(c,T,530,652,[['départ',tDix0,BL],[H(10),tDix0,JA],['20',tVingt0,JA]],64,540); }
      tab.maj(); return; }
    /* question et réponse : la rivière en haut, la droite du temps sur un panneau blanc OPAQUE */
    riviereDd50E(c,150);
    if(!enR){ c.fillStyle='#8d5524'; c.fillRect(760,170,280,36); for(const x of [790,1000]) c.fillRect(x,206,20,90);
      kayakDd50E(c,700,250,.75,T*3); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(30,330,1000,360,30); c.fill(); c.stroke(); /* droite raccourcie (180 → 880) : ≥ 50 px entre les heures et les bords du panneau (correction HD) */
    const marques=[{x:X0,txt:H(10,20)}];
    if(T>=tOnzeQ||enR) marques.push({x:X1,txt:H(11,'05'),z:enR?1:zz(T,tOnzeQ)});
    if(enR&&T>=tOnzeR) marques.push({x:xm(40),txt:'',lueur:T<t40R+.6?1:0,z:zz(T,tOnzeR)});
    const bonds=[];
    if(enR){ bonds.push({a:X0,b:xm(40),txt:MIN(40),u:U(T,tJusqueR,t40R+.3)}); bonds.push({a:xm(40),b:X1,txt:MIN(5),u:U(T,tPuisR,t5R+.3),coul:'#1c7ed6'}); }
    friseDO(c,X0-60,X1+60,560,{marques,bonds,taille:52});
    if(enR&&T>=tOnzeR){ const k=Math.min(1.15,zz(T,tOnzeR)); c.save(); c.translate(xm(40),590+26); c.scale(k,k); ecrire(c,H(11),0,0,52,'#1c7ed6'); c.restore(); } /* « 11 h » centré sous SON trait, à la hauteur de « 11 h 05 » */
    if(!enR&&T>=tCombienQ){ c.strokeStyle='rgba(194,37,92,.7)'; c.lineWidth=14; c.beginPath(); c.moveTo(X0,560); c.lineTo(X1,560); c.stroke();
      etiquetteME(c,'? min',530,445,56,{z:zz(T,tCombienQ),coul:'#c2255c',lueur:1}); }
    if(enR&&T>=t40Rb){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(170,30,720,110,36); c.fill();
      ligneDd50E(c,T,530,87,[['40',t40Rb,OR],['+',tPlusR,BL],['5',t5Rb,BLEU],['=',t45R,BL],[MIN(45),t45R,'#8ce99a']],74,680); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("J'arrive à onze"),qd('heures cinq.'),qd('Combien de temps'),qd(`ai-je pagayé${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE(MIN(45),[t45R])];

  poserMiniature(outils,tCombienQ+.5,`Combien de temps<br>en kayak${NBSP}?`,ardoiseMini([[`${H(10,20)} → ${H(11,'05')}`,'#ffd43b'],['? min']]));
  return { clips,FIN,titre:'La sortie en kayak',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[MIN(45),tq('A'),tq('minutes')],[MIN(85),tq('B'),tq('minutes',2)],[H(1,15),tq('C'),tq('quinze')]],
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
      else if(T<com){ T>=t45R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
