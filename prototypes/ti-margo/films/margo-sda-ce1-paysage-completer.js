/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 11 : « Les bottes de foin de l'agricultrice » (micro ce1_donnees_completer_tableau), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-completer-paysage.json.
   Margaux, agricultrice, ramasse des bottes de foin sur son tracteur ; son tableau a une case vide.
   01-03 : lundi 8, mardi ?, total 12 ; 12 − 8 = 4 ; je vérifie 8 + 4 = 12.
   Q1 : lundi 8, mardi ?, mercredi 5, total 20 : A 13, B 7, C 20 → B (8 + 5 = 13 ; 20 − 13 = 7 ; 8 + 7 + 5 = 20).
   Q2 : lundi 8, mardi 7, mercredi 5, jeudi 4, total ? : A 20, B 4, C 24 → C (20 + 4 = 24).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sda11P).
   ============================================================ */

/* Un tableau (recopié du 07) : x, y ; lc = largeurs des colonnes ; lh = hauteurs des lignes ; cell(c,r,k,cx,cy,w,h) dessine une case ;
   lueurL[r] éclaire une ligne ; lueurK['r,k'] une case (orange) ; trait = ligne r au-dessus de laquelle le trait est épais (le total) */
function tableauSda11PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurK={},trait=-1,z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,lc[0],H); if(trait>=0){ c.fillStyle='#fff3bf'; c.fillRect(x,Y(trait),W,H-(Y(trait)-y)); c.fillStyle='#ffe8a1'; c.fillRect(x,Y(trait),lc[0],H-(Y(trait)-y)); }
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.75*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.lineWidth=r===trait?9:4; c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+4,Y(r)+4,lc[k]-8,lh[r]-8); } }
  c.restore(); return R; }
function encreSda11P(c,txt,x,y,t=46,coul='#212529',al='center'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign=al; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une botte de foin ronde (centre x, y ; r = le rayon) */
function botteSda11PE(c,x,y,r,lueur=0){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(x,y,r+14,0,7); c.fill(); }
  c.fillStyle='#f2c14e'; c.strokeStyle='#b8860b'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(184,134,11,.7)'; c.lineWidth=2.5; for(const k of [.75,.5,.25]){ c.beginPath(); c.arc(x+r*.04,y-r*.03,r*k,0,6); c.stroke(); } }
/* Le tracteur (les roues sur yBas, x = le milieu) */
function tracteurSda11PE(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-150,-170,200,90,12); c.fill(); c.beginPath(); c.roundRect(10,-280,120,200,10); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(26,-266,88,80); c.fillStyle='#495057'; c.fillRect(-120,-220,16,50);
  for(const [wx,r] of [[-100,52],[80,82]]){ c.save(); c.translate(wx,-r); c.rotate(T*2); c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,r*.45,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-r*.45,0); c.lineTo(r*.45,0); c.stroke(); c.restore(); }
  c.restore(); }
/* MARGAUX, l'agricultrice : chapeau de paille, chemise à carreaux, salopette, bottes ; elle porte une fourche */
function margauxSda11PE(c,x,yBas,s=1,{T=0,leve=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-46,-220,42,200,12); c.roundRect(4,-220,42,200,12); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-54,-56,52,56,10); c.roundRect(2,-56,52,56,10); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-60,-410,120,200,28); c.fill();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=4; for(let k=-40;k<=40;k+=20){ c.beginPath(); c.moveTo(k,-404); c.lineTo(k,-214); c.stroke(); } for(let k=-390;k<=-230;k+=26){ c.beginPath(); c.moveTo(-58,k); c.lineTo(58,k); c.stroke(); }
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-46,-310,92,100,[10,10,0,0]); c.fill(); c.fillRect(-40,-410,12,110); c.fillRect(28,-410,12,110);
  /* la fourche, tenue à droite */
  const a=-.25*leve*(.5+.5*Math.sin(T*4)); c.save(); c.translate(110,-250); c.rotate(a);
  c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(0,200); c.lineTo(0,-200); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(-24,-200); c.lineTo(24,-200); for(const d of [-24,0,24]){ c.moveTo(d,-200); c.lineTo(d,-260); } c.stroke(); c.restore();
  c.strokeStyle='#e03131'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(54,-390); c.lineTo(96,-300); c.stroke(); c.beginPath(); c.moveTo(-54,-390); c.lineTo(-80,-290); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=20; c.beginPath(); c.moveTo(96,-300); c.lineTo(108,-262); c.stroke(); c.beginPath(); c.moveTo(-80,-290); c.lineTo(-84,-240); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-15,-444,30,34); c.beginPath(); c.arc(0,-480,46,0,7); c.fill();
  c.fillStyle='#7a3e1d'; c.beginPath(); c.ellipse(-36,-450,16,34,.2,0,7); c.ellipse(36,-450,16,34,-.2,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-484,6,0,7); c.arc(16,-484,6,0,7); c.fill();
  c.strokeStyle='#c2255c'; c.lineWidth=4; c.beginPath(); c.arc(0,-466,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#f2c14e'; c.strokeStyle='#b8860b'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-512,86,18,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-530,46,30,0,Math.PI,2*Math.PI); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-46,-522,92,8);
  c.restore(); }
/* Le champ en été : ciel, soleil, collines, chaume doré, bottes de foin */
function champSda11PE(c,{T=0,lueurBottes=0}={}){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,520); c.fillStyle='#ffe066'; c.beginPath(); c.arc(1050,40,46,0,7); c.fill();
  c.fillStyle='#a9e34b'; c.beginPath(); c.moveTo(-170,330); c.quadraticCurveTo(300,250,700,320); c.quadraticCurveTo(1000,270,1226,320); c.lineTo(1226,480); c.lineTo(-170,480); c.fill();
  c.fillStyle='#ffd766'; c.fillRect(-170,400,1396,400); c.strokeStyle='rgba(184,134,11,.35)'; c.lineWidth=3; for(let k=0;k<30;k++){ c.beginPath(); c.moveTo(-160+k*48,420+(k%3)*60); c.lineTo(-150+k*48,404+(k%3)*60); c.stroke(); }
  [[-60,540,58],[90,600,62],[230,520,52],[360,610,60]].forEach(([x,y,r])=>botteSda11PE(c,x,y,r,lueurBottes)); }

FILMS['completer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.885,'01-total':5.82,'02-enlever':6.635,'03-verifier':5.34,'04-question':16.66,'04b-reponse':11.775,
    '05-question':15.355,'05b-reponse':5.725,'06-appris':9.895,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-total':1.2,'02-enlever':1.2,'03-verifier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,to,en,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMargaux0=m0('Margaux'), tAgri0=m0('agricultrice'), tBottes0=m0('bottes'), tCase0=m0('case'), tVide0=m0('vide');
  const m1=(w,n=1)=>mot('01-total',w,n), tTotal1=m1('total'), tEns1=m1('ensemble'), tDouze1=m1('douze');
  const m2=(w,n=1)=>mot('02-enlever',w,n), tConnu2=m2('connu'), tEcrit2=m2('écrit'), tDouze2=m2('Douze'), tMoins2=m2('moins'), tHuit2=m2('huit'), tQuatre2=m2('quatre');
  const m3=(w,n=1)=>mot('03-verifier',w,n), tVerifie3=m3('vérifie'), tHuit3=m3('huit'), tPlus3=m3('plus'), tQuatre3=m3('quatre'), tDouze3=m3('douze'), tJuste3=m3('juste');
  const mq1=(w,n=1)=>mot('04-question',w,n), tLundiQ=mq1('Lundi'), tMercrediQ=mq1('Mercredi'), tToutQ=mq1('tout'), tMardiQ=mq1('mardi');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tHuitR=mr1('Huit'), tPlusR=mr1('plus'), tCinqR=mr1('cinq'), tTreizeR=mr1('treize'), tVingtR=mr1('Vingt'), tMoinsR=mr1('moins'), tTreizeR2=mr1('treize',2), tSeptR=mr1('sept'),
    tVerifieR=mr1('vérifie'), tHuitR2=mr1('huit',2), tPlusR2=mr1('plus',2), tSeptR2=mr1('sept',2), tPlusR3=mr1('plus',3), tCinqR2=mr1('cinq',2), tVingtR2=mr1('vingt',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tJeudiQ=mq2('Jeudi'), tQuatreQ=mq2('quatre'), tTotalQ=mq2('total');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tVingt5=mr2('Vingt'), tPlus5=mr2('plus'), tQuatre5=mr2('quatre'), tVingtQuatre5=mr2('vingt-quatre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tTotalA=mA('total'), tEnsA=mA('ensemble'), tConnuA=mA('connu'), tEnleveA=mA("j'enlève"), tVerifieA=mA('vérifie');
  const finTitre=tMargaux0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';

  /* lignes = [[jour, valeur (null = case vide), instant où la valeur s'écrit (pour la case vide)], …] ; la dernière = le total */
  function tableauJours(c,G,lignes,{lL={},lK={},gros={}}={},T=0){ const t=G.t||1;
    return tableauSda11PE(c,{...G,trait:lignes.length-1,lueurL:lL,lueurK:lK,cell:(c,ri,k,x,y,w,h)=>{
      const [jour,v,tv]=lignes[ri];
      if(k===0){ encreSda11P(c,jour,x,y,52*t,ri===lignes.length-1?'#c2255c':'#1864ab'); return; }
      if(v===null||(tv!=null&&T<tv)){ encreSda11P(c,'?',x,y,66*t,ORANGE); return; }
      const z=tv!=null?Math.min(1.15,zoom(T,tv,.4)):1; encreSda11P(c,String(v),x,y,66*t*z*(gros[ri]||1),tv!=null?VERT:'#212529'); }}); }
  /* une égalité écrite au mot : parts = [[texte, instant], …] */
  function egalite(c,T,parts,x,y,t,{coul=BLEU,lueur=0}={}){ let txt=''; for(const [p,ti] of parts) if(T>=ti) txt+=p; if(!txt) return; etiquetteME(c,txt,x,y,t,{coul,lueur}); }
  const TE={x:170,y:120,lc:[260,200],lh:[120,120,130]}, TQ1={x:76,y:80,lc:[260,165],lh:[100,100,100,108],t:.95}, TQ2={x:76,y:70,lc:[260,165],lh:[88,88,88,88,96],t:.9};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc)=>{ if(T>=t) ecrire(c,txt,x,y,50*zoom(T,t,.4),coul,'left'); };
      L(tTotalA,`le total${NBSP}:`,180,220); L(tEnsA,'tout ensemble',430,220,CRAIE.jaune);
      L(tConnuA,`total connu${NBSP}:`,180,330); L(tEnleveA,`j'enlève ce qui est écrit`,180,410,CRAIE.jaune);
      L(tVerifieA,'je vérifie',180,530); L(tVerifieA+.4,'en additionnant',430,530,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : jeudi 4 de plus ; le nouveau total ? réponse : 20 + 4 = 24 */
      champSda11PE(c,{T}); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      const lignes=[['lundi',8],['mardi',7],['mercredi',5],['jeudi',4],['total',24,enR?tVingtQuatre5:1e9]];
      tableauJours(c,TQ2,lignes,{lL:T>=tJeudiQ&&!(enR&&T>=tVingtQuatre5)?{3:.6}:{},lK:(!enR&&T>=tTotalQ)||(enR&&T>=tVingtQuatre5)?{'4,1':1}:{}},T);
      if(enR) egalite(c,T,[['20',tVingt5],[' + 4',tQuatre5],[' = 24',tVingtQuatre5]],290,612,56,{coul:T>=tVingtQuatre5?VERT:BLEU,lueur:T>=tVingtQuatre5?1:0});
      else if(T>=tTotalQ) etiquetteME(c,'le nouveau total',290,612,48,{z:zoom(T,tTotalQ,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : combien mardi ? réponse : 8 + 5 = 13 ; 20 − 13 = 7 ; je vérifie 8 + 7 + 5 = 20 */
      champSda11PE(c,{T}); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const lignes=[['lundi',8],['mardi',7,enR?tSeptR:1e9],['mercredi',5],['total',20]];
      const lL={}; if(!enR){ if(T>=tLundiQ&&T<tMercrediQ) lL[0]=.6; if(T>=tMercrediQ&&T<tToutQ) lL[2]=.6; if(T>=tToutQ&&T<tMardiQ) lL[3]=.6; if(T>=tMardiQ) lL[1]=.6; }
      else { if(T>=tHuitR&&T<tVingtR){ lL[0]=.6; lL[2]=.6; } if(T>=tVingtR&&T<tSeptR) lL[3]=.6; }
      tableauJours(c,TQ1,lignes,{lL,lK:enR&&T>=tSeptR?{'1,1':1}:{}},T);
      if(enR){ if(T<tVerifieR){ egalite(c,T,[['8',tHuitR],[' + 5',tCinqR],[' = 13',tTreizeR]],290,540,50);
          egalite(c,T,[['20',tVingtR],[' − 13',tTreizeR2],[' = 7',tSeptR]],290,615,50,{coul:T>=tSeptR?VERT:BLEU,lueur:T>=tSeptR?1:0}); }
        else { if(T>=tVerifieR) etiquetteME(c,'je vérifie',290,540,44,{z:zoom(T,tVerifieR,.45),coul:ROSE});
          egalite(c,T,[['8',tHuitR2],[' + 7',tSeptR2],[' + 5',tCinqR2],[' = 20',tVingtR2],[' ✓',tVingtR2+.3]],290,615,50,{coul:T>=tVingtR2?VERT:BLEU,lueur:T>=tVingtR2?1:0}); } }
      else if(T>=tMardiQ) etiquetteME(c,'mardi ?'.replace(' ',NBSP),290,580,54,{z:zoom(T,tMardiQ,.45),coul:ORANGE});
      tab.maj(); return; }

    if(T>=to){ /* 01 à 03 : lundi 8, mardi ?, total 12 */
      champSda11PE(c,{T}); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-170,-40,1396,800);
      const lignes=[['lundi',8],['mardi',4,T>=en?tQuatre2:1e9],['total',12]];
      if(T<en){ tableauJours(c,TE,lignes,{lL:T>=tTotal1?{2:1}:{},gros:T>=tDouze1?{2:1+.25*douxE(entreE(T,tDouze1,tDouze1+.3))}:{}},T);
        if(T>=tTotal1) etiquetteME(c,'le total',890,170,52,{z:zoom(T,tTotal1,.45),coul:ROSE});
        if(T>=tEns1) etiquetteME(c,'tout ensemble',890,270,44,{z:zoom(T,tEns1,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      if(T<ve){ tableauJours(c,TE,lignes,{lL:T>=tEcrit2&&T<tDouze2?{0:.6}:{},lK:T>=tQuatre2?{'1,1':1}:{}},T);
        if(T>=tConnu2) etiquetteME(c,`8 + ? = 12`,890,170,50,{z:zoom(T,tConnu2,.45),coul:BLEU});
        egalite(c,T,[['12',tDouze2],[' − 8',tHuit2],[' = 4',tQuatre2]],890,290,52,{coul:T>=tQuatre2?VERT:BLEU,lueur:T>=tQuatre2?1:0});
        tab.maj(); return; }
      tableauJours(c,TE,lignes,{lL:T>=tVerifie3?{0:.5,1:.5}:{},lK:T>=tDouze3?{'2,1':1}:{}},T);
      if(T>=tVerifie3) etiquetteME(c,'je vérifie',890,170,48,{z:zoom(T,tVerifie3,.45),coul:ROSE});
      egalite(c,T,[['8',tHuit3],[' + 4',tQuatre3],[' = 12',tDouze3],[' ✓',tJuste3]],890,290,52,{coul:T>=tDouze3?VERT:BLEU,lueur:T>=tJuste3?1:0});
      if(T>=tJuste3) etiquetteME(c,`c'est juste${NBSP}!`,890,400,48,{z:zoom(T,tJuste3,.45),coul:VERT});
      tab.maj(); return; }

    /* l'accroche : le champ, le tracteur, Margaux et ses bottes ; son tableau, une case vide */
    champSda11PE(c,{T,lueurBottes:T>=tBottes0&&T<tCase0?1:0});
    tracteurSda11PE(c,640,640,1,T<tBottes0?T*.3:0);
    margauxSda11PE(c,900,650,.95,{T,leve:T>=tAgri0&&T<tCase0?1:0});
    if(T>=tMargaux0) etiquetteME(c,'Margaux',560,90,56,{z:zoom(T,tMargaux0,.45),coul:BLEU});
    if(T>=tAgri0) etiquetteME(c,'agricultrice',560,180,46,{z:zoom(T,tAgri0,.45),coul:VERT});
    if(T>=tBottes0) etiquetteME(c,'des bottes de foin',200,400,44,{z:zoom(T,tBottes0,.45),coul:ORANGE});
    if(T>=tCase0){ c.fillStyle=`rgba(255,255,255,${.5*Math.min(1,entreE(T,tCase0,tCase0+.3))})`; c.fillRect(-170,-40,1396,800);
      const z=Math.min(1,zoom(T,tCase0,.45)); c.save(); c.translate(400,320); c.scale(z,z); c.translate(-400,-320);
      tableauJours(c,TE,[['lundi',8],['mardi',null],['total',12]],{lK:T>=tVide0?{'1,1':1}:{}},T); c.restore();
      if(T>=tVide0) etiquetteME(c,'une case vide',890,300,46,{z:zoom(T,tVide0,.45),coul:ORANGE,lueur:1}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Lundi, huit bottes.'),qa('Mercredi, cinq.'),qa('En tout, vingt.'),qa('Combien de'),qa(`bottes mardi${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Jeudi, Margaux'),qb('ramasse encore'),qb('quatre bottes.'),qb('Quel est'),qb(`le nouveau total${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['13',tqa('A'),tqa('treize')],['7',tqa('B'),tqa('sept')],['20',tqa('C'),tqa('vingt',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Huit plus cinq, treize.'),ra('Vingt moins'),ra(`treize${NBSP}: sept.`),ra(`Je vérifie${NBSP}:`),ra('huit, plus sept,'),ra(`plus cinq, vingt${NBSP}!`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['20',tqb('A'),tqb('vingt')],['4',tqb('B'),tqb('quatre',2)],['24',tqb('C'),tqb('vingt-quatre')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Vingt, plus'),rb('les quatre bottes'),rb(`de jeudi${NBSP}: vingt-quatre.`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuatre2+.6,`Compléter<br>un tableau`);
  return { clips,FIN,titre:`Les bottes de foin de l'agricultrice`,ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,to,en,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
