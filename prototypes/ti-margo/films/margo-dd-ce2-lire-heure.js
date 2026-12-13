/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 47 : « Le coup de sifflet » (micro ce2_duree_lire_heure), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-lire-heure-short.json.
   Je suis l'arbitre : l'horloge du stade, petite aiguille au milieu entre le 3 et le 4, grande sur le 6. A 3 h 30, B 6 h 15, C 4 h 30 → A.
   Réponse : « pas encore le 4 → 3 h », « 6 × 5 = 30 », « 3 h 30 » : je siffle. Commentaire : grande sur le 11, petite presque sur le 10 (9 h 55).
   Horloge GRANDE (12 chiffres, 60 petits traits), petite aiguille courte BLEUE, grande longue ORANGE. Dessins propres (suffixe Dd47). Ceinture blanche.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd47E(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd47E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Le stade : ciel, tribunes et spectateurs, pelouse rayée, lignes blanches */
function stadeDd47E(c,yPel=470){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#868e96'; c.fillRect(-200,yPel-250,1456,250);
  const couls=['#fa5252','#fab005','#4dabf7','#f8f9fa','#40c057','#be4bdb'];
  for(let rg=0;rg<4;rg++){ c.fillStyle=rg%2?'#adb5bd':'#ced4da'; c.fillRect(-200,yPel-235+rg*58,1456,10);
    for(let i=0;i<22;i++){ c.fillStyle=couls[(i*7+rg*3)%6]; c.beginPath(); c.arc(-10+i*52+(rg%2)*26,yPel-205+rg*58,15,0,7); c.fill(); } }
  for(let i=0;i<8;i++){ c.fillStyle=i%2?'#2f9e44':'#37b24d'; c.fillRect(-200+i*190,yPel,190,800); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=7; c.beginPath(); c.moveTo(-200,yPel+30); c.lineTo(1256,yPel+30); c.moveTo(528,yPel+30); c.lineTo(528,900); c.stroke();
  c.beginPath(); c.arc(528,yPel+190,110,0,7); c.stroke(); }
/* Ti Margo l'arbitre (margouillat vert) : maillot noir, sifflet au cou, bras levé (lev 0..1) */
function margoArbitreDd47E(c,x,yBas,s=1,lev=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(0,0,64,13,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-22,-74,18,46,6); c.roundRect(4,-74,18,46,6); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-20,-30,14,30,6); c.roundRect(6,-30,14,30,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-40,-170,80,104,24); c.fill();
  c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(-40,-150); c.lineTo(40,-150); c.stroke();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-112,16,30,0,0,7); c.fill();
  c.strokeStyle='#69db7c'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(-34,-148); c.lineTo(-56,-106);
  c.moveTo(34,-150); c.lineTo(34+30*(1-lev)+6*lev,-118-80*lev); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(-18,-168); c.lineTo(0,-132); c.lineTo(18,-168); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-16,-138,32,16,6); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-204,44,36,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-16,-222,12,0,7); c.arc(16,-222,12,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-16,-221,6,0,7); c.arc(16,-221,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-196,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un panneau sombre OPAQUE (ardoise) */
function panneauDd47E(c,x,y,w,h){ c.fillStyle='#1f3b2c'; c.strokeStyle='#8d5524'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); c.stroke(); }

FILMS['lire-heure']=function(outils){
  const NBSP=' ', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`;
  const DUR={'00-accroche':7.745,'01-question':15.505,'01b-reponse':12.37,'02-commentaire':9.34,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAuj0=m0("Aujourd'hui"), tArbitre0=m0("l'arbitre"), tSiffler0=m0('siffler'), tPile0=m0('pile');
  const mq=(w,k=1)=>mot('01-question',w,k), tHorlogeQ=mq("l'horloge"), tQuelleQ=mq('Quelle');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tPetiteR=mr('petite'), tQuatreR=mr('quatre'), tTroisR=mr('trois'), tGrandeR=mr('grande'), tSixR=mr('six'),
    tTrenteR=mr('trente'), tTrois2R=mr('trois',2), tTrente2R=mr('trente',2), tSiffleR=mr('siffle');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tGrandeC=mc('grande'), tOnzeC=mc('onze'), tPetiteC=mc('petite'), tDixC=mc('dix'), tQuelleC=mc('Quelle'), tReponds=mc('Réponds');
  const finTitre=tAuj0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BLEU='#74c0fc';
  const zz=(T,t)=>zoom(T,t,.45);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : grande sur le 11, petite presque sur le 10 */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,58,{z:zz(T,tToiC),coul:'#e67700'});
      horlogeDd47E(c,470,410,245,{h:9,m:55,lueur:{m:T>=tGrandeC&&T<tPetiteC?1:0,h:T>=tPetiteC&&T<tQuelleC?1:0},nb:{11:T>=tOnzeC?1:0,10:T>=tDixC?1:0}});
      if(T>=tQuelleC){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(800,330,180,170,30); c.fill(); ecrire(c,'?',890,418,130,'#ff8787'); }
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : le stade, l'horloge au-dessus des tribunes, Ti Margo l'arbitre */
      stadeDd47E(c,470);
      c.fillStyle='#495057'; c.fillRect(700,250,24,170);
      horlogeDd47E(c,712,170,135,{h:3,m:28,coque:'#343a40'});
      margoArbitreDd47E(c,250,700,2,T>=tSiffler0?1:0);
      if(T>=tArbitre0) etiquetteME(c,"l'arbitre",250,110,58,{z:zz(T,tArbitre0),coul:'#212529'});
      if(T>=tPile0) etiquetteME(c,"à l'heure pile",712,400,52,{z:zz(T,tPile0),coul:'#c92a2a',lueur:1});
      tab.maj(); return; }
    if(!enR){ /* la question : la grande horloge du stade */
      stadeDd47E(c,620);
      horlogeDd47E(c,528,360,270,{h:3,m:30,coque:'#343a40',z:zz(T,q+.1)});
      tab.maj(); return; }
    /* la réponse : l'horloge à gauche, le panneau OPAQUE à droite */
    c.fillStyle='#e9ecef'; c.fillRect(-200,-200,1456,1120);
    const lh=T>=tPetiteR&&T<tGrandeR?1:0, lm=T>=tGrandeR&&T<tTrois2R?1:0;
    horlogeDd47E(c,280,370,240,{h:3,m:30,coque:'#343a40',lueur:{h:lh,m:lm},nb:{4:T>=tQuatreR&&T<tGrandeR?1:0,3:T>=tTroisR&&T<tGrandeR?1:0,6:T>=tSixR&&T<tTrois2R?1:0}});
    panneauDd47E(c,560,60,470,620);
    if(T>=tQuatreR) ligneDd47E(c,T,795,140,[['pas encore le 4',tQuatreR,BLEU]],50,430);
    if(T>=tTroisR) ligneDd47E(c,T,795,225,[['→',tTroisR,BL],[H(3),tTroisR,BLEU]],60,430);
    if(T>=tSixR) ligneDd47E(c,T,795,345,[['6',tSixR,OR],['×',tSixR,BL],['5',tSixR,OR],['=',tTrenteR,BL],['30',tTrenteR,OR]],66,430);
    if(T>=tTrois2R){ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(600,450,390,140,30); c.fill();
      ligneDd47E(c,T,795,522,[[H(3,30),tTrois2R,'#fff']],96,360); }
    if(T>=tSiffleR) ecrire(c,`je siffle${NBSP}!`,795,640,46,JA);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("Je regarde l'horloge"),qd('du stade.'),qd(`Quelle heure est-il${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE(H(3,30),[tTrois2R])];

  poserMiniature(outils,tQuelleQ+.5,`Quelle heure<br>est-il${NBSP}?`,ardoiseMini([['petite aiguille','#74c0fc'],['grande aiguille','#ffa94d'],['? h ?']]));
  return { clips,FIN,titre:'Le coup de sifflet',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[H(3,30),tq('A'),tq('trente')],[H(6,15),tq('B'),tq('quinze')],[H(4,30),tq('C'),tq('trente',2)]],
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
      else if(T<com){ T>=tTrois2R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
