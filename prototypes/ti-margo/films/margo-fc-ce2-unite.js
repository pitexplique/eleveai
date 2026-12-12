/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 30 : « Les quartiers d'orange » (micro ce2_fraction_unite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-unite-short.json.
   Mi-temps : je coupe une orange en 4 quartiers égaux ; un quartier part. Combien de quarts pour refaire l'orange entière ? A 3, B 1, C 4 → C.
   Réponse : les quartiers se recollent, « 4 quarts = 1 orange » ; « 4 − 1 = 3 » : les quartiers qui restent. Commentaire : un gâteau en 6 parts égales, « ? sixièmes = 1 gâteau ».
   Dessins propres à l'épisode (suffixe Fc30). Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc30E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un panneau sombre OPAQUE (aucun décor au travers) */
function panneauFc30E(c,x,y,w,h){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* Un quartier d'orange (secteur de a0 sur da) : (x, y) = la pointe, r = le rayon ; écorce, peau blanche, pulpe et fils des tranches */
function quartierFc30E(c,x,y,r,a0,da,{lueur=0}={}){
  const sect=(rr)=>{ c.beginPath(); c.moveTo(x,y); c.arc(x,y,rr,a0,a0+da); c.closePath(); };
  if(lueur>0){ sect(r); c.strokeStyle=`rgba(255,212,59,${.9*lueur})`; c.lineWidth=r*.16; c.lineJoin='round'; c.stroke(); }
  sect(r); c.fillStyle='#f08c00'; c.fill();
  sect(r*.9); c.fillStyle='#fff4e6'; c.fill();
  sect(r*.84); c.fillStyle='#ffa94d'; c.fill();
  c.strokeStyle='rgba(255,244,230,.85)'; c.lineWidth=Math.max(3,r*.02);
  for(let k=1;k<3;k++){ const a=a0+da*k/3; c.beginPath(); c.moveTo(x+Math.cos(a)*r*.08,y+Math.sin(a)*r*.08); c.lineTo(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.55)'; for(let k=0;k<3;k++){ const a=a0+da*(k+.5)/3; c.beginPath(); c.ellipse(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.05,r*.02,a,0,7); c.fill(); }
  sect(r); c.strokeStyle='#d9480f'; c.lineWidth=Math.max(5,r*.035); c.lineJoin='round'; c.stroke(); }
/* L'orange entière, vue de dessus, avec sa feuille */
function orangeFc30E(c,x,y,r,z=1){ if(z<=0) return; const R=r*Math.min(1.12,z);
  c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,R,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(x-R*.35,y-R*.35,R*.28,R*.16,-.7,0,7); c.fill();
  c.fillStyle='rgba(217,72,15,.35)'; for(let i=0;i<26;i++){ const a=i*2.4, d=R*(.2+.7*((i*37)%10)/10); c.beginPath(); c.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,R*.018,0,7); c.fill(); }
  c.strokeStyle='#d9480f'; c.lineWidth=Math.max(5,R*.035); c.beginPath(); c.arc(x,y,R,0,7); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(x+R*.18,y-R*.98,R*.22,R*.09,-.5,0,7); c.fill(); }
/* Le bord du terrain à la mi-temps : ciel, tribune, pelouse rayée, glacière */
function terrainFc30E(c){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#868e96'; c.fillRect(-200,150,1456,70);
  for(let i=0;i<26;i++){ c.fillStyle=['#e03131','#1c7ed6','#fab005','#2b8a3e'][i%4]; c.beginPath(); c.arc(20+i*42,185,11,0,7); c.fill(); }
  for(let k=0;k<8;k++){ c.fillStyle=k%2?'#51cf66':'#40c057'; c.fillRect(-200+k*190,220,190,900); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,250); c.lineTo(1256,250); c.stroke();
  /* la glacière : bleue, couvercle blanc, poignée */
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(258,575,540,170,18); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(240,555,576,44,14); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(480,640); c.lineTo(576,640); c.stroke(); }
/* Un gâteau au chocolat, vu de dessus, en n parts égales (crème sur chaque part) */
function gateauFc30E(c,x,y,r,n,z=1){ if(z<=0) return;
  disquePartsE(c,x,y,r,n,0,{fond:'#a0622d',bord:'#fff4e6',z,garniture:(c,cx,cy,R,a0,da)=>{ const am=a0+da/2;
    c.fillStyle='#fff4e6'; c.beginPath(); c.arc(cx+Math.cos(am)*R*.7,cy+Math.sin(am)*R*.7,R*.07,0,7); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(cx+Math.cos(am)*R*.7,cy+Math.sin(am)*R*.7-R*.05,R*.04,0,7); c.fill(); }});
  if(n>1){ const R=r*Math.min(1.15,z); c.strokeStyle='#fff4e6'; c.lineWidth=Math.max(8,R*.06); c.lineCap='round'; c.beginPath();
    for(let i=0;i<n;i++){ const a=-Math.PI/2+i*2*Math.PI/n; c.moveTo(x,y); c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R); } c.stroke(); } }

FILMS['unite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.955,'01-question':15.66,'01b-reponse':9.08,'02-commentaire':9.205,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:90px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tC0=m0("C'est"), tCoupe0=m0('coupe'), tOrange0=m0('orange');
  const mq=(w,k=1)=>mot('01-question',w,k), tMonQ=mq('Mon'), tCoupeeQ=mq('coupée'), tQuartsQ=mq('quarts'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tQuatreR=mr('Quatre'), tQuartsR=mr('quarts'), tCestR=mr("c'est"), tEntiereR=mr('entière'),
    tTroisR=mr('Trois'), tRestentR=mr('restent'), tMangeR=mr('mange'), tUnR=mr('un');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tGateauC=mc('gâteau'), tSixC=mc('six'), tPartsC=mc('parts'), tEgalesC=mc('égales'),
    tCombienC=mc('Combien'), tSixiemesC=mc('sixièmes'), tGateauC2=mc('gâteau',2), tReponds=mc('Réponds');
  const finTitre=tC0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787';
  const X=528, Y=385, R=198, Q=Math.PI/2;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un gâteau en 6 parts égales */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,58,56,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=tGateauC) gateauFc30E(c,528,318,195,T>=tSixC?6:1,zoom(T,tGateauC,.4));
      ligneFc30E(c,T,528,580,[['6',tSixC,BL],['parts',tPartsC,BL],['égales',tEgalesC,OK]],60);
      ligneFc30E(c,T,528,668,[['?',tCombienC,JA],['sixièmes',tSixiemesC,BL],['=',tGateauC2,BL],[`1${NBSP}gâteau`,tGateauC2,BL]],66);
      tab.maj(); return; }

    terrainFc30E(c);
    const coupe=T>=q&&T>=tCoupeeQ;
    if(!coupe){ if(T>=tOrange0||T>=q) orangeFc30E(c,X,Y,R,T>=q?1:zoom(T,tOrange0,.4)); }
    else {
      const e=14*douxE(entreE(T,tCoupeeQ,tCoupeeQ+.4));
      /* le quartier n° 0 (en haut à droite) part avec un joueur, revient à la réponse, repart quand « on en mange un » */
      let u=douxE(entreE(T,tQuartsQ+.4,tQuartsQ+1.3));
      if(T>=r) u=1-douxE(entreE(T,tQuatreR-.2,tQuatreR+.5));
      if(T>=tMangeR) u=douxE(entreE(T,tMangeR-.1,tMangeR+.6));
      for(let i=0;i<4;i++){ const am=-Q+(i+.5)*Q; let x=X+Math.cos(am)*e, y=Y+Math.sin(am)*e;
        if(i===0){ x+=265*u; y+=25*u; }
        const lu=T>=r&&T>=tQuartsR&&T<tTroisR?1:(T>=tRestentR&&i>0?1:0);
        quartierFc30E(c,x,y,R,-Q+i*Q,Q,{lueur:lu}); } }

    /* le haut : « 1 orange », puis « 4 quarts = 1 orange » */
    if(T<r||T<tQuatreR){ if(T>=tOrange0){ panneauFc30E(c,528,82,420,104); ecrire(c,`1${NBSP}orange`,528,84,66*(T>=q?1:Math.min(1.06,zoom(T,tOrange0,.4))),BL); } }
    else { panneauFc30E(c,528,82,760,108);
      ligneFc30E(c,T,528,84,[[`4${NBSP}quarts`,tQuatreR,OK],['=',tCestR,BL],[`1${NBSP}orange`,tCestR,BL]],70,700); }
    /* le bas, sur la glacière : 4 − 1 = 3 */
    if(T>=tTroisR){ panneauFc30E(c,528,655,520,110); ligneFc30E(c,T,528,657,[['4',tTroisR,BL],['−',tTroisR,BL],['1',tTroisR,BL],['=',tTroisR,BL],['3',tTroisR,RG]],76); }
    else if(T>=q&&T<r&&T>=tCombienQ){ panneauFc30E(c,528,655,520,110); ligneFc30E(c,T,528,657,[['?',tCombienQ,JA],['quarts',tCombienQ,BL]],72); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Mon orange est'),qd('coupée en quarts.'),qd('Combien de quarts'),qd('faut-il pour refaire'),qd(`l'orange entière${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`4${NBSP}quarts = 1${NBSP}orange`,[tQuatreR,tCestR,tEntiereR])];

  poserMiniature(outils,tCombienQ+.3,'Combien<br>de quarts&nbsp;?',ardoiseMini([['1 orange','#ffd43b'],['= ? quarts']]));
  return { clips,FIN,titre:"Les quartiers d'orange",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['3',tq('A'),tq('trois')],['1',tq('B'),tq('un')],['4',tq('C'),tq('quatre')]],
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
      else if(T<com){ T>=tQuatreR&&T<tTroisR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
