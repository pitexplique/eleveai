/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 100 : « Le tangram » (micro figure_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-figures-defi-short.json.
   Sur un tapis, Ti Margo assemble les pièces de bois de son tangram : un dromadaire (il manque la pièce du corps, un carré) ; un vrai dromadaire (une bosse, longs cils) se penche, étonné.
   Q : deux triangles rectangles isocèles pareils, collés par leur plus grand côté (en orange) → A (un carré) ; B oublie les angles droits, C : 4 côtés, pas 3. Commentaire : deux carrés pareils côte à côte ?
   Les triangles : côtés de l'angle droit 300 px, collés ils font un carré de 300 px, ses 4 angles droits codés. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi100).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi100(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauFi100(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const lisseFi100=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
const sUFi100=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
/* LES PETITS TRAITS de codage au milieu de [AB] */
function traitsFi100(c,A,B,n=1,u=1){ if(!(u>0)) return; const m=sUFi100(A,B,.5), dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), nx=-dy/L, ny=dx/L, k=Math.min(1,u)*20; c.save(); c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, px=m[0]+dx/L*o, py=m[1]+dy/L*o; c.beginPath(); c.moveTo(px-nx*k,py-ny*k); c.lineTo(px+nx*k,py+ny*k); c.stroke(); } c.restore(); }
/* Une PIÈCE DE BOIS du tangram : polygone pts, couleur */
function pieceBFi100(c,pts,coul){ c.save(); c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]+6,p[1]+7)); c.closePath(); c.fill(); c.fillStyle=coul; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p)); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le DROMADAIRE en tangram sur le tapis ; plein = la pièce du corps (un carré) est posée */
function dromaTangramFi100(c,plein){ pieceBFi100(c,[[350,360],[470,360],[410,290]],'#f08c00'); /* la bosse */
  pieceBFi100(c,[[480,360],[480,420],[560,310],[560,250]],'#e64980'); pieceBFi100(c,[[540,250],[630,250],[560,310]],'#7048e8'); /* le cou, la tête */
  pieceBFi100(c,[[340,500],[385,500],[340,600]],'#1c7ed6'); pieceBFi100(c,[[435,500],[480,500],[480,600]],'#2f9e44'); /* les pattes */
  pieceBFi100(c,[[340,390],[290,450],[340,450]],'#fab005'); /* la queue */
  if(plein) pieceBFi100(c,[[340,360],[480,360],[480,500],[340,500]],'#e8590c'); else { c.save(); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(340,360,140,140); c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.setLineDash([14,10]); c.strokeRect(340,360,140,140); c.restore(); } }
/* Le TAPIS à motifs */
function tapisFi100(c){ c.fillStyle='#fff4e6'; c.fillRect(-50,-50,1160,830); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(165,230,530,450,20); c.fill(); c.fillStyle='#ffd8a8'; c.beginPath(); c.roundRect(195,260,470,390,14); c.fill();
  c.strokeStyle='#c92a2a'; c.lineWidth=4; for(let x=215;x<650;x+=40){ c.beginPath(); c.moveTo(x,270); c.lineTo(x+20,250); c.stroke(); c.beginPath(); c.moveTo(x,640); c.lineTo(x+20,660); c.stroke(); } }
/* Le vrai DROMADAIRE, qui se penche (tête vers la gauche) : une bosse, longs cils ; (x, yBas), s */
function dromadaireFi100(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const S='#d9a066', SF='#8a5a2b';
  c.strokeStyle=SF; c.lineWidth=22; for(const k of [-50,-20,60,90]){ c.beginPath(); c.moveTo(k,-200); c.lineTo(k,-8); c.stroke(); } c.strokeStyle=S; c.lineWidth=15; for(const k of [-50,-20,60,90]){ c.beginPath(); c.moveTo(k,-200); c.lineTo(k,-8); c.stroke(); }
  c.fillStyle=S; c.strokeStyle=SF; c.lineWidth=4; c.beginPath(); c.ellipse(20,-230,110,52,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-270); c.quadraticCurveTo(20,-370,70,-270); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=SF; c.lineWidth=6; c.beginPath(); c.moveTo(128,-236); c.quadraticCurveTo(150,-200,140,-170); c.stroke();
  const b=Math.sin(T*1.5)*6; c.fillStyle=S; c.strokeStyle=SF; c.lineWidth=4; c.beginPath(); c.moveTo(-70,-250); c.quadraticCurveTo(-120,-260,-150,-330+b); c.lineTo(-120,-344+b); c.quadraticCurveTo(-90,-280,-40,-270); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-170,-336+b,52,30,-.3,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-150,-372+b,12,18,-.6,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-168,-350+b,7,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=2.5; for(const k of [-10,-4,2]){ c.beginPath(); c.moveTo(-168+k*1.4,-357+b); c.lineTo(-171+k*2.2,-366+b); c.stroke(); }
  c.fillStyle='#a87a3e'; c.beginPath(); c.ellipse(-214,-324+b,6,4,0,0,7); c.fill(); c.strokeStyle=SF; c.lineWidth=3; c.beginPath(); c.moveTo(-218,-312+b); c.quadraticCurveTo(-200,-306+b,-186,-314+b); c.stroke(); c.restore(); }
/* Les deux TRIANGLES de la question : côtés de l'angle droit L ; le carré (x0, y0, L) ; g = écart (0 = collés) */
const X0Fi100=170, Y0Fi100=200, LFi100=300;
/* u = 0 : posés côte à côte, même sens (angle droit en bas à gauche) ; u = 1 : collés en carré. B se retourne (demi-tour) en glissant. */
const A0Fi100=[[40,200],[340,500],[40,500]], B0Fi100=[[680,500],[380,500],[380,200]];
const triAFi100=u=>A0Fi100.map(([x,y])=>[x+130*u,y]);
const triBFi100=u=>{ const cg=P=>[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3], c0=cg(B0Fi100), c1=[X0Fi100+2*LFi100/3,Y0Fi100+LFi100/3], a=Math.PI*u, cx=c0[0]+(c1[0]-c0[0])*u, cy=c0[1]+(c1[1]-c0[1])*u;
  return B0Fi100.map(([x,y])=>{ const dx=x-c0[0], dy=y-c0[1]; return [cx+dx*Math.cos(a)-dy*Math.sin(a), cy+dx*Math.sin(a)+dy*Math.cos(a)]; }); };
function trianglesFi100(c,T,u,{codes=1,hyp=0,trait=0}={}){ const A=triAFi100(u), B=triBFi100(u);
  figureFA(c,A,{coul:'rgba(116,192,252,.6)',trait:'#f8f9fa',lw:7,ombre:false}); figureFA(c,B,{coul:'rgba(140,233,154,.6)',trait:'#f8f9fa',lw:7,ombre:false});
  if(hyp>0) for(const [P0,P1] of [[A[0],A[1]],[B[0],B[2]]]){ c.save(); c.strokeStyle=`rgba(255,146,43,${Math.min(1,hyp)})`; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(...P0); c.lineTo(...P1); c.stroke(); c.restore(); }
  if(codes>0){ codeFA(c,A[2],A[0],A[1],{t:30,u:codes}); codeFA(c,B[1],B[0],B[2],{t:30,u:codes}); }
  if(trait>0){ traitsFi100(c,A[2],A[0],1,trait); traitsFi100(c,A[2],A[1],1,trait); traitsFi100(c,B[1],B[0],1,trait); traitsFi100(c,B[1],B[2],1,trait); } }

FILMS['figures-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.685, '01-question':21.09, '01b-reponse':14.375, '02-commentaire':8.46, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['figures-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:50px!important;line-height:1.08;min-height:100px;}'; document.head.append(s2); }
  const finTitre=m0('Avec')-.08, tTa=m0('tangram'), tDr=m0('dromadaire'), tMa=m0('manque');
  const qPa=mq('pareils'), qDr=mq('droit'), qEg=mq('égaux'), qCo=mq('colle'), qGr=mq('grand'), qQu=mq('Quelle');
  const rEg=mr('égaux'), rAn=mr('angles'), rCa=mr('carré'), rB=mr('B'), rDr=mr('droits',2), rC=mr('C'), rCo=mr('côtés',2), rTr=mr('trois'), rFi=mr('fini');
  const cCa=mc('carrés'), cCo=mc('côte'), cQu=mc('Quelle');
  const ecart=T=>T<r+.2?0:lisseFi100((T-r-.2)/1.1);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le tapis, le tangram, le vrai dromadaire */
      tapisFi100(c); dromaTangramFi100(c,false); dromadaireFi100(c,T,925,700,.95); margoFi100(c,108,700,.8,{});
      if(T<tMa) et(c,T,tTa,'mon tangram',450,120,62,BLEU); else et(c,T,tMa,`il manque une pièce${NBSP}!`,450,120,58,ROSE,1); }
    else if(T>=com){ /* à toi : deux carrés pareils */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cCa){ const z=Math.min(1,zoom(T,cCa,.35)); for(const x of [220,520]){ figureFA(c,[[x,250],[x+200,250],[x+200,450],[x,450]],{coul:'rgba(255,192,120,.6)',trait:'#f8f9fa',lw:7,ombre:false,z}); } }
      if(T>=cCo) ecrire(c,'côte à côte',420,530,64*Math.min(1,zoom(T,cCo,.35)),'#ffd43b'); if(T>=cQu) ecrire(c,`quelle figure${NBSP}?`,420,620,64*Math.min(1,zoom(T,cQu,.35)),'#ff8787');
      margoFi100(c,900,705,.75,{}); }
    else { ardoise(c); const rep=T>=r;
      if(!rep){ /* deux triangles pareils, leurs grands côtés face à face */
        trianglesFi100(c,T,0,{codes:(T-qDr)/.4,trait:(T-qEg)/.3,hyp:T>=qGr?(T-qGr)/.4:0});
        if(T>=qPa) et(c,T,qPa,'2 triangles pareils',320,610,52,BLEU);
        margoFi100(c,860,690,1.15,{}); bandeauFi100(c,T,[['collés',qCo],[':',qQu],['?',qQu+.1,J]],88); }
      else { const g=ecart(T), ferme=g>.995; trianglesFi100(c,T,g,{codes:ferme?0:1,trait:ferme?0:1,hyp:ferme?Math.max(0,1-(T-r-1.3)/.4):1});
        if(ferme){ const Q=[[X0Fi100,Y0Fi100],[X0Fi100+LFi100,Y0Fi100],[X0Fi100+LFi100,Y0Fi100+LFi100],[X0Fi100,Y0Fi100+LFi100]];
          for(let i=0;i<4;i++) traitsFi100(c,Q[i],Q[(i+1)%4],1,(T-Math.max(rEg,r+1.3))/.3);
          for(let i=0;i<4;i++) codeFA(c,Q[i],Q[(i+1)%4],Q[(i+3)%4],{t:30,u:(T-Math.max(rAn,r+1.3))/.4}); }
        piegeTA(c,T,'B',80,578,['les angles sont droits'],rB,mr('angles',2),rDr+.3,{taille:80,r:40,maxW:900});
        piegeTA(c,T,'C',80,664,['4 côtés, pas 3'],rC,rCo,rTr+.3,{taille:80,r:40,maxW:900});
        if(T>=rFi){ c.save(); c.translate(700,330); c.scale(.55,.55); c.translate(-460,-425); dromaTangramFi100(c,true); c.restore(); }
        margoFi100(c,950,515,.8,{}); bandeauFi100(c,T,[['collés',r],[':',r],['un carré',rCa,OK]],88); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Quelle figure',qQu,mq('figure')),ph(`obtient-on${NBSP}?`,mq('figure')+.3)],pause:pauseQ,
    choix:[['Un carré','carré'],['Un losange sans angle droit','losange'],['Un triangle','triangle']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('un carré',mr('un'),rCa)],suite:[] };
  poserMiniature(outils,q+9.5,'Le tangram',ardoiseMini([['2 triangles pareils','#ffd43b'],[`collés${NBSP}: quelle figure${NBSP}?`]],560,310));
  return { clips,FIN,titre:"Le tangram",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
