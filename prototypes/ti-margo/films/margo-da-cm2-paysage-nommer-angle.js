/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 82 : « Les virages du pilote d'avion » (micro angle_notation), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-nommer-angle-paysage.json.
   Hugo, pilote d'avion (casque sur les oreilles), suit sa carte : il décolle de R, tourne en S, atterrit en T. Le virage = l'angle RST (trois lettres
   et un chapeau, le sommet au milieu) ; ses côtés [SR) et [ST). Q1 : E, F, G → C EFG. Q2 : un autre nom de KLN → A NLK (le même angle, lu dans
   l'autre sens). Chapeau = pointe au-dessus de la lettre du milieu, il couvre les trois lettres. Questions et réponses à x < 512. Ceinture blanche.
   Suffixe DA82P.
   ============================================================ */

const radDA82P=d=>d*Math.PI/180;
function etiqDA82P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
function ligneDA82P(c,T,t,s,x,y,taille,coul){ if(T<t) return; c.save(); c.globalAlpha=Math.min(1,(T-t)/.3); c.font=`800 ${taille}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,x,y); c.restore(); }
/* Le NOM D'UN ANGLE (dessin partagé du lot 9) : trois lettres + un chapeau qui couvre les trois lettres, pointe au-dessus de la lettre du milieu */
function nomAngleDA82P(c,txt,x,y,taille,{coul='#212529',milieu=null,u=1,lueur=0,chap=null}={}){ if(!(u>0)) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  const L=[...txt], ws=L.map(s=>c.measureText(s).width), esp=taille*.06, W=ws.reduce((a,b)=>a+b,0)+esp*(L.length-1); let xx=x-W/2; const xs=[];
  L.forEach((s,i)=>{ xs.push(xx+ws[i]/2); if(u*4>i){ if(i===1&&lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(xx+ws[i]/2,y,taille*.62,0,7); c.fill(); }
    c.fillStyle=i===1&&milieu?milieu:coul; c.fillText(s,xx,y+taille*.04); } xx+=ws[i]+esp; });
  const h=chap===null?Math.max(0,Math.min(1,u*4-3)):chap;
  if(h>0&&L.length===3){ const yb=y-taille*.47, ya=y-taille*.80, xg=x-W/2+ws[0]*.15, xd=x+W/2-ws[2]*.15;
    c.strokeStyle=coul; c.lineWidth=Math.max(3,taille*.075); c.lineCap='round'; c.lineJoin='round'; c.globalAlpha=Math.min(1,h);
    c.beginPath(); c.moveTo(xg,yb); c.lineTo(xs[1],ya); c.lineTo(xd,yb); c.stroke(); }
  c.restore(); return [x-W/2,x+W/2]; }
/* Un nom d'angle dans un carton clair (x, y = centre) */
function cartonNomDA82P(c,T,t,txt,x,y,taille,o={}){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*1.1, h=taille*1.95; c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h*.62,w,h,taille*.3); c.fill(); c.stroke(); c.restore(); nomAngleDA82P(c,txt,x,y,taille,o); }
/* La carte du pilote : papier beige quadrillé, collines vertes ; (x0, y0, w, h) */
function carteDA82P(c,x0,y0,w,h){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x0+12,y0+12,w,h); c.fillStyle='#fff3d6'; c.fillRect(x0,y0,w,h);
  c.fillStyle='rgba(140,233,154,.45)'; for(const [a,b,r] of [[.2,.3,.16],[.7,.75,.2],[.85,.2,.12],[.35,.85,.12]]){ c.beginPath(); c.ellipse(x0+a*w,y0+b*h,r*w,r*h*.8,0,0,7); c.fill(); }
  c.strokeStyle='rgba(116,192,252,.55)'; c.lineWidth=6; c.beginPath(); c.moveTo(x0,y0+h*.55); c.bezierCurveTo(x0+w*.3,y0+h*.4,x0+w*.5,y0+h*.7,x0+w,y0+h*.6); c.stroke();
  c.strokeStyle='rgba(73,80,87,.18)'; c.lineWidth=2; for(let x=x0+60;x<x0+w;x+=60){ c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+h); c.stroke(); } for(let y=y0+60;y<y0+h;y+=60){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+w,y); c.stroke(); }
  c.strokeStyle='#b08968'; c.lineWidth=5; c.strokeRect(x0,y0,w,h); }
/* Une ROUTE P1 → P2 → P3 (la ligne brisée du vol) : u (0 → 2) = tracée ; un point à chaque lettre */
function routeDA82P(c,P,{u=2,coul='#c2255c',lw=9}={}){ c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...P[0]);
  if(u<1) c.lineTo(P[0][0]+(P[1][0]-P[0][0])*u,P[0][1]+(P[1][1]-P[0][1])*u); else { c.lineTo(...P[1]); const v=Math.min(1,u-1); c.lineTo(P[1][0]+(P[2][0]-P[1][0])*v,P[1][1]+(P[2][1]-P[1][1])*v); } c.stroke();
  c.fillStyle='#212529'; for(const Q of P){ c.beginPath(); c.arc(...Q,10,0,7); c.fill(); } c.restore(); }
/* La position de l'avion sur la route au temps u (0 → 2) et sa direction */
function surRouteDA82P(P,u){ u=Math.max(0,Math.min(2,u)); const k=u<1?0:1, v=u-k, A=P[k], B=P[k+1]; return [[A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v],Math.atan2(B[1]-A[1],B[0]-A[0])]; }
/* L'avion vu de dessus, nez vers l'angle t (radians, sens de l'écran) */
function avionDA82P(c,x,y,t,s=1){ c.save(); c.translate(x,y); c.rotate(t); c.scale(s,s); c.fillStyle='#f8f9fa'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); c.moveTo(46,0); c.quadraticCurveTo(40,-9,20,-9); c.lineTo(6,-9); c.lineTo(-10,-50); c.lineTo(-24,-50); c.lineTo(-16,-9); c.lineTo(-36,-9); c.lineTo(-46,-24); c.lineTo(-54,-24); c.lineTo(-50,0);
  c.lineTo(-54,24); c.lineTo(-46,24); c.lineTo(-36,9); c.lineTo(-16,9); c.lineTo(-24,50); c.lineTo(-10,50); c.lineTo(6,9); c.lineTo(20,9); c.quadraticCurveTo(40,9,46,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une LETTRE de point (≥ 30 px), posée hors des traits */
function lettreDA82P(c,L,x,y,{taille=54,coul='#212529',lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,taille*.7,0,7); c.fill(); } c.save(); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=coul; c.fillText(L,x,y+taille*.04); c.restore(); }
/* L'arc du virage au sommet S, entre les directions vers P et vers Q */
function arcDA82P(c,S,P,Q,r,{lueur=0}={}){ let t1=Math.atan2(P[1]-S[1],P[0]-S[0]), t2=Math.atan2(Q[1]-S[1],Q[0]-S[0]); let d=t2-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.moveTo(...S); c.arc(...S,r*1.6,t1,t1+d,d<0); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,192,120,.55)'; c.beginPath(); c.moveTo(...S); c.arc(...S,r,t1,t1+d,d<0); c.closePath(); c.fill(); c.strokeStyle='#f08c00'; c.lineWidth=6; c.beginPath(); c.arc(...S,r,t1,t1+d,d<0); c.stroke(); }
/* Le point du sommet qui clignote */
function sommetDA82P(c,S,T,t){ if(T<t) return; const cl=T<t+1.5?.5+.5*Math.sin((T-t)*10):1; c.fillStyle=`rgba(255,212,59,${.65*cl})`; c.beginPath(); c.arc(...S,34,0,7); c.fill(); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(...S,13,0,7); c.fill(); c.stroke(); }
/* HUGO, pilote d'avion (buste) : chemise blanche, cravate, galons, casque sur les oreilles ; (x, y) = le bas du buste */
function hugoDA82P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const PEAU='#e0ac69';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-80,-200,160,210,34); c.fill(); c.stroke();
  c.fillStyle='#1b2a41'; c.beginPath(); c.moveTo(-8,-196); c.lineTo(8,-196); c.lineTo(12,-110); c.lineTo(0,-96); c.lineTo(-12,-110); c.closePath(); c.fill();
  c.fillStyle='#1b2a41'; for(const d of [-1,1]){ c.beginPath(); c.roundRect(d>0?46:-76,-196,30,14,4); c.fill(); c.fillStyle='#fab005'; c.fillRect(d>0?50:-72,-192,22,3); c.fillRect(d>0?50:-72,-187,22,3); c.fillStyle='#1b2a41'; }
  c.fillStyle=PEAU; c.fillRect(-14,-226,28,32); c.beginPath(); c.arc(0,-262,46,0,7); c.fill();
  c.fillStyle='#6b3e1f'; c.beginPath(); c.arc(0,-268,48,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.arc(0,-262,54,Math.PI*1.05,Math.PI*1.95); c.stroke();
  c.fillStyle='#343a40'; for(const d of [-1,1]){ c.beginPath(); c.roundRect(d*50-12,-284,24,42,10); c.fill(); }
  c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(-50,-246); c.quadraticCurveTo(-40,-214,-14,-222); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.arc(-14,-222,6,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-264,5,0,7); c.arc(15,-264,5,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(4,-246,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Le poste de pilotage : ciel par les vitres, montants, tableau de bord */
function cockpitDA82P(c,T){ const g=c.createLinearGradient(0,0,0,460); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-120,0,1300,720);
  c.fillStyle='#fff'; for(const [x,y] of [[100,140],[700,90],[980,190]]){ const dx=(T*20)%1400; for(const [a,b,r] of [[0,0,30],[34,-10,38],[70,0,28]]){ c.beginPath(); c.arc(((x-dx+a+1400)%1400)-120,y+b,r,0,7); c.fill(); } }
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-120,0); c.lineTo(80,0); c.lineTo(20,460); c.lineTo(-120,460); c.closePath(); c.fill(); c.beginPath(); c.moveTo(1180,0); c.lineTo(980,0); c.lineTo(1040,460); c.lineTo(1180,460); c.closePath(); c.fill(); c.fillRect(500,0,40,440); c.fillRect(-120,0,1300,24); }
function tableauBordDA82P(c){ c.fillStyle='#495057'; c.beginPath(); c.moveTo(-120,470); c.quadraticCurveTo(530,400,1180,470); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill();
  for(let k=0;k<8;k++){ const x=-40+k*160, y=560; c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,44,0,7); c.fill(); c.strokeStyle='#8ce99a'; c.lineWidth=4; c.beginPath(); c.arc(x,y,32,0,7); c.stroke(); c.beginPath(); c.moveTo(x,y); c.lineTo(x+24*Math.cos(k),y+24*Math.sin(k)); c.stroke(); } }

FILMS['nommer-angle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.995,'01-sommet':6.5,'02-ecrire':8.855,'03-cotes':6.62,'04-question':17.225,'04b-reponse':11.695,'05-question':14.675,'05b-reponse':13.74,'06-appris':8.265,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-sommet':1.2,'02-ecrire':1.2,'03-cotes':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['nommer-angle'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  /* la n-ième lettre « L » dite dans un clip (les lettres de points : jamais « a » ni « à ») */
  const lettreN=(clip,L,n=1)=>{ let k=0; for(const [t,w] of CL[clip]) if(w===L&&++k===n) return A[clip]+t; throw new Error(clip+' : lettre '+L+' n° '+n); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .q{font-size:44px!important;line-height:1.1;} #carte .choix{font-size:60px!important;min-height:104px;}
    #carte .chap{display:inline-block;position:relative;padding-top:.3em;line-height:1;}
    #carte .chap::before{content:'';position:absolute;left:5%;right:5%;top:.04em;height:.32em;background:center/100% 100% no-repeat url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 30' preserveAspectRatio='none'><path d='M4 27 L50 4 L96 27' fill='none' stroke='%23212529' stroke-width='6' stroke-linejoin='round' stroke-linecap='round'/></svg>");}`; document.head.append(css);
  const chap=s=>`<span class="chap">${s}</span>`;

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-sommet'), m2=M('02-ecrire'), m3=M('03-cotes'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Hugo')-.08;
  /* la route R → S → T (sommet S) sur la grande carte ; dans l'accroche, la petite carte à droite */
  const RST=[[140,600],[520,170],[960,560]], petite=P=>P.map(([x,y])=>[600+(x-60)*.46,160+y*.46]);   /* la petite carte, loin du cadre droit */
  const EFG=[[-40,560],[200,160],[440,540]], KLN=[[-40,250],[230,560],[460,270]];

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA82P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA82P(c,T,mA('trois'),'3 lettres et un chapeau',-70,110,58,CRAIE.jaune);
      ligneDA82P(c,T,mA('milieu'),'le sommet au milieu',-70,250,58,CRAIE.blanc);
      ligneDA82P(c,T,mA('sens'),'deux sens : le même angle',-70,390,58,CRAIE.ok);
      if(T>=mA('chapeau')) nomAngleDA82P(c,'RST',850,110,72,{coul:CRAIE.jaune});
      if(T>=mA('milieu')) nomAngleDA82P(c,'RST',850,250,72,{coul:CRAIE.blanc,milieu:CRAIE.jaune});
      if(T>=mA('sens')){ nomAngleDA82P(c,'RST',730,560,72,{coul:CRAIE.ok}); ecrire(c,'=',850,566,72,CRAIE.ok); nomAngleDA82P(c,'TSR',970,560,72,{coul:CRAIE.ok}); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T,et); tab.maj(); return; }
    if(T>=q1){ question1(c,T,et); tab.maj(); return; }
    if(T>=l1){ /* 01 à 03 : la grande carte, la route R S T */
      carteDA82P(c,-80,24,1205,660); const [R,S,Tt]=RST, en2=T>=l2, en3=T>=l3;
      if(en3){ /* les côtés : deux demi-droites qui partent de S, vers R et vers T (et continuent) */
        for(const [P,t] of [[R,m3('R')],[Tt,m3('T')]]){ if(T<m3('côtés')) continue; const on=T>=t, Q=[S[0]+(P[0]-S[0])*1.12,S[1]+(P[1]-S[1])*1.12]; c.strokeStyle=on?'#ffd43b':'rgba(255,212,59,.0)'; c.lineWidth=22; c.lineCap='round'; if(on){ c.beginPath(); c.moveTo(...S); c.lineTo(...Q); c.stroke(); } } }
      routeDA82P(c,RST); arcDA82P(c,S,R,Tt,70,{lueur:!en2&&T>=m1('angle')&&T<m1("L'avion")?1:0});
      if(en3){ for(const [P,t] of [[R,m3('R')],[Tt,m3('T')]]){ if(T<t) continue; const Q=[S[0]+(P[0]-S[0])*1.12,S[1]+(P[1]-S[1])*1.12]; c.strokeStyle='#c2255c'; c.lineWidth=9; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.stroke(); } }
      sommetDA82P(c,S,T,en2?m2('milieu'):m1('S'));
      lettreDA82P(c,'R',R[0]-60,R[1]-30); lettreDA82P(c,'S',S[0],S[1]-78,{lueur:en2&&T>=m2('milieu')?1:0}); lettreDA82P(c,'T',Tt[0]+50,Tt[1]-40);
      if(!en2){ const [p,t]=surRouteDA82P(RST,.4+entreE(T,l1,m1('S'))); avionDA82P(c,...p,t,.9); et(m1('sommet'),'le sommet : S',830,110,54,VERT,{lueur:1}); }
      else if(!en3){ const tR=lettreN('02-ecrire','R'), u=entreE(T,tR-.1,lettreN('02-ecrire','T')+.4); cartonNomDA82P(c,T,m2('lettres')-.2,'RST',850,150,90,{u,milieu:T>=m2('milieu')?'#e8590c':null,lueur:T>=m2('milieu')?1:0});
        et(m2('sommet'),'au milieu : le sommet',550,470,36,'#e8590c');   /* loin des deux traits de la route */ }
      else { et(m3('R'),'[SR)',200,330,54,ROSE); et(m3('T'),'[ST)',860,300,54,ROSE); et(m3('sommet'),'ils partent du sommet',520,630,46,BLEU); }
      tab.maj(); return; }
    /* l'accroche : le poste de pilotage, Hugo, sa carte */
    cockpitDA82P(c,T); hugoDA82P(c,250,520,1.15); tableauBordDA82P(c);
    if(T>=m0('carte')){ carteDA82P(c,590,130,520,350); const P=petite(RST); const u=T<m0('décolle')?0:T<m0('tourne')?entreE(T,m0('décolle'),m0('tourne')+.2):1+entreE(T,m0('tourne')+.2,m0('T')+.3);
      if(T>=m0('décolle')) routeDA82P(c,P,{u,lw:7}); const [p,t]=surRouteDA82P(P,u); if(T>=m0('décolle')) avionDA82P(c,...p,t,.6);
      if(T>=m0('R')) lettreDA82P(c,'R',P[0][0]-6,P[0][1]-36,{taille:42}); if(T>=m0('S')) lettreDA82P(c,'S',P[1][0],P[1][1]-40,{taille:42}); if(T>=m0('T')) lettreDA82P(c,'T',P[2][0]+36,P[2][1]+10,{taille:42}); }
    et(m0('Hugo'),'Hugo',250,72,56,BLEU); et(m0('pilote'),"pilote d'avion",765,72,44,ORANGE);   /* loin du haut, entre les montants */
    tab.maj();
  }
  /* Q1 : E, F, G ; l'arc au point F → C EFG */
  function question1(c,T,et){ const enR=T>=r1; carteDA82P(c,-80,24,590,660); const [E,F,G]=EFG;
    const u=enR?2:T<n1('décolle')?0:T<n1('tourne')?entreE(T,n1('décolle'),n1('tourne')+.2):1+entreE(T,n1('tourne')+.2,n1('G')+.3);
    routeDA82P(c,EFG,{u}); if(T>=n1('F')) arcDA82P(c,F,E,G,60); const [p,t]=surRouteDA82P(EFG,u); if(!enR&&T>=n1('décolle')) avionDA82P(c,...p,t,.7);
    lettreDA82P(c,'E',E[0]+10,E[1]+64); lettreDA82P(c,'F',F[0],F[1]-62,{lueur:enR&&T>=p1('F')?.6+.4*Math.sin(T*8):0}); lettreDA82P(c,'G',G[0]-6,G[1]+64);
    if(!enR){ et(n1('virage'),`le nom du virage${NBSP}?`,201,640,34,ROSE);   /* à égale distance de E et de G */ return; }
    sommetDA82P(c,F,T,p1('F'));
    cartonNomDA82P(c,T,p1('sommet'),'EFG',30,165,70,{milieu:'#e8590c',lueur:1});
    et(lettre('04b-reponse','A')+.1,'✗ A : sommet G',200,552,42,ROUGE);
    et(lettre('04b-reponse','B')+.1,'✗ B : sommet E',200,630,42,ROUGE);   /* loin du bas de la carte */
  }
  /* Q2 : l'angle KLN (sommet L) ; un autre nom → A NLK (l'avion refait la route dans l'autre sens) */
  function question2(c,T,et){ const enR=T>=r2; carteDA82P(c,-80,24,590,660); const [K,L,N]=KLN;
    routeDA82P(c,KLN,{coul:'#1c7ed6'}); arcDA82P(c,L,K,N,60);
    lettreDA82P(c,'K',K[0]-8,K[1]+66); lettreDA82P(c,'L',L[0]+62,L[1]-8,{lueur:enR&&T>=p2('L',2)?.6+.4*Math.sin(T*8):0}); lettreDA82P(c,'N',N[0]+8,N[1]+66);
    if(!enR){ cartonNomDA82P(c,T,lettreN('05-question','K'),'KLN',230,130,70); return; }
    const inv=[N,L,K], u=entreE(T,p2('route'),lettreN('05b-reponse','K')+.3), [p,t]=surRouteDA82P(inv,2*u); if(u<1) { routeDA82P(c,inv,{u:2*u,coul:'#c2255c',lw:7}); avionDA82P(c,...p,t,.7); }
    sommetDA82P(c,L,T,p2('L',2));
    if(T<p2('même')) cartonNomDA82P(c,T,lettreN('05b-reponse','N'),'NLK',230,130,70,{u:entreE(T,lettreN('05b-reponse','N')-.1,lettreN('05b-reponse','K')+.4)});
    else { c.save(); c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-40,70,500,130,22); c.fill(); c.stroke(); c.restore();
      nomAngleDA82P(c,'KLN',90,148,66,{milieu:'#e8590c'}); ecrire(c,'=',210,150,66,'#212529'); nomAngleDA82P(c,'NLK',330,148,66,{milieu:'#e8590c'}); }
    et(p2('changé'),'✗ B, C : le sommet a changé',215,636,34,ROUGE);   /* dans la carte, même en grossissant */
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Hugo'); const phr1=[qa('Hugo décolle de E,'),qa('il tourne en F,'),qa('et il atterrit en G.'),qa("Comment s'écrit l'angle"),qa(`de son virage${NBSP}?`)];
  const phr2=[phraseE("Voici l'angle KL̂N.",[n2('Voici'),n2("l'angle"),lettreN('05-question','K')])]; qb.jusque('Quel'); phr2.push(qb('Quel autre nom'),qb(`peut-on lui donner${NBSP}?`));
  const ra=dit('04b-reponse'); ra.jusque("L'avion"); const rep1=[ra("L'avion tourne en F :"),ra('le sommet F'),ra('doit être au milieu.')];
  const rb=dit('05b-reponse'); rb.jusque("L'avion"); const rep2=[rb("L'avion fait la route"),rb("dans l'autre sens.")];
  const questions=[
    question('04-question','04b-reponse','C',phr1,[chap('EGF'),chap('FEG'),chap('EFG')],rep1),
    question('05-question','05b-reponse','A',phr2,[chap('NLK'),chap('LKN'),chap('KNL')],rep2)
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-ecrire')-.3,`Nommer<br>un angle`);
  return { clips,FIN,titre:"Les virages du pilote d'avion",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* « KL̂N » de la question : même chapeau sur les 3 lettres que les choix et le panneau */
      try{ for(const sp of document.querySelectorAll('#cq .mot')) if(sp.textContent==="KL̂N. ") sp.innerHTML='<span class="chap">KLN</span>. '; }catch(e){}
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
