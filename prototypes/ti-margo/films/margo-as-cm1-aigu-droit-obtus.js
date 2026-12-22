/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 84 : « Le billard » (micro angle_type), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-aigu-droit-obtus-short.json.
   Ti Margo, nœud papillon, vise une boule rouge ; un furet blanc, les pattes sur le bord. Le chemin de la boule rebondit au point R :
   l'angle dépasse le coin de la feuille → B obtus (A : un droit rentrerait pile ; C : un aigu serait caché). Commentaire : une porte à peine ouverte.
   Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As84).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs84(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAs84(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const eaAs84=u=>u<=0?0:u>=1?1:u*u*(3-2*u), radAs84=d=>d*Math.PI/180;
/* Le coin d'une FEUILLE : son coin en S, un bord vers « a » degrés (long de w), l'autre vers a + 90 (long de h) */
function feuilleAs84(c,S,a,w,h,alpha=1){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(S[0],S[1]); c.rotate(-radAs84(a)); c.fillStyle='#fffdf5'; c.strokeStyle='#868e96'; c.lineWidth=3;
  c.beginPath(); c.rect(0,-h,w,h); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let y=-h+34;y<-14;y+=30){ c.beginPath(); c.moveTo(10,y); c.lineTo(w-10,y); c.stroke(); } c.restore(); }
/* Une BOULE de billard : (x, y), r, couleur */
function bouleAs84(c,x,y,r,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(x-r*.35,y-r*.38,r*.3,0,7); c.fill(); c.restore(); }
/* Un CHEMIN en pointillés de P à Q, tracé jusqu'à u (0 → 1) */
function cheminAs84(c,P,Q,u,coul='#fff',lw=8){ if(u<=0) return; u=Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.setLineDash([lw*2.2,lw*1.8]); c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u); c.stroke(); c.restore(); }
/* Le FURET BLANC debout derrière le bord : long corps souple, masque brun, queue touffue autour des yeux, nez rose ; (x, yBord) = là où posent ses pattes, s ; corps() d'abord, pattes() après la table */
function furetCorpsAs84(c,T,x,yB,s){ c.save(); c.translate(x,yB); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const W='#f8f9fa', WS='#adb5bd', ba=.06*Math.sin(T*2.2);
  /* la QUEUE TOUFFUE qui sort sur le côté et se balance */
  const q=u=>{ const a=-.3-1.5*u+ba*4*u; return [40+120*u*Math.cos(.25)+18*Math.sin(u*3), -30-90*u+20*u*u+ba*60*u]; };
  for(let u=0;u<=1.001;u+=.1){ const [qx,qy]=q(u), r=16+10*Math.sin(u*Math.PI*.9); c.fillStyle=WS; c.beginPath(); c.arc(qx,qy,r+3,0,7); c.fill(); }
  for(let u=0;u<=1.001;u+=.1){ const [qx,qy]=q(u), r=16+10*Math.sin(u*Math.PI*.9); c.fillStyle=W; c.beginPath(); c.arc(qx,qy,r,0,7); c.fill(); }
  c.strokeStyle=WS; c.lineWidth=2; for(let u=.3;u<1;u+=.2){ const [qx,qy]=q(u); c.beginPath(); c.moveTo(qx-6,qy-8); c.lineTo(qx+4,qy-16); c.stroke(); }
  /* le LONG CORPS SOUPLE en S, du bord de la table jusqu'au cou */
  const corps=()=>{ c.beginPath(); c.moveTo(6,30); c.bezierCurveTo(46,-36,-44,-80,-4,-142); };
  c.strokeStyle=WS; c.lineWidth=66; corps(); c.stroke(); c.strokeStyle=W; c.lineWidth=60; corps(); c.stroke();
  c.strokeStyle='#f1f3f5'; c.lineWidth=22; c.beginPath(); c.moveTo(-6,10); c.bezierCurveTo(30,-46,-40,-80,-14,-126); c.stroke();
  c.save(); c.translate(-4,-162); c.rotate(-.2+.06*Math.sin(T*1.8));
  /* petites oreilles RONDES */
  for(const sg of [-1,1]){ c.fillStyle=W; c.strokeStyle=WS; c.lineWidth=3; c.beginPath(); c.arc(sg*27,-22,11,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(sg*27,-22,5.5,0,7); c.fill(); }
  /* la tête allongée et le museau */
  c.fillStyle=W; c.strokeStyle=WS; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,36,30,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,28,21,19,0,0,7); c.fill(); c.stroke();
  /* le MASQUE BRUN autour des yeux, comme un loup de bandit */
  c.fillStyle='#6b4423'; c.beginPath(); c.ellipse(-16,-2,17,12,-.25,0,7); c.ellipse(16,-2,17,12,.25,0,7); c.fill(); c.beginPath(); c.roundRect(-14,-9,28,12,5); c.fill();
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*15,-3,6,0,7); c.fill(); } c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*15+2,-5,2,0,7); c.fill(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(0,40,7,5,0,0,7); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=1.5; for(const sg of [-1,1]) for(const d of [-4,4]){ c.beginPath(); c.moveTo(sg*9,36); c.lineTo(sg*40,36+d); c.stroke(); }
  c.restore(); c.restore(); }
/* les PATTES AVANT, posées sur le bord : dessinées après la table, elles passent par-dessus le bois */
function furetPattesAs84(c,x,yB,s){ c.save(); c.translate(x,yB); c.scale(s,s); c.lineCap='round';
  for(const sg of [-1,1]){ const a=[sg*14,-58], b=[sg*24,-6]; c.strokeStyle='#adb5bd'; c.lineWidth=22; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=17; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*26,-4,16,10,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=2; for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(sg*26+d,-8); c.lineTo(sg*26+d,0); c.stroke(); } c.strokeStyle='#adb5bd'; c.lineWidth=3; }
  c.restore(); }
/* Le NŒUD PAPILLON de Ti Margo (dessinée par margoAs84) : (x, yBas), s */
function noeudAs84(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.moveTo(14,-130); c.lineTo(-10,-144); c.lineTo(-10,-116); c.closePath(); c.moveTo(14,-130); c.lineTo(38,-144); c.lineTo(38,-116); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(14,-130,6,0,7); c.fill(); c.stroke(); c.restore(); }
/* La SALLE DE BILLARD de l'accroche : mur, lampe, table en perspective (renvoie rien) */
function salleAs84(c){ c.fillStyle='#5f3dc4'; c.fillRect(-50,-50,1160,830); c.fillStyle='#4c2fa8'; for(let x=-50;x<1110;x+=90) c.fillRect(x,-50,40,830); c.fillStyle='#8a5a2b'; c.fillRect(-50,560,1160,220);
  c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(450,150); c.lineTo(610,150); c.lineTo(580,110); c.lineTo(480,110); c.closePath(); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(530,-50); c.lineTo(530,110); c.stroke(); c.fillStyle='rgba(255,236,153,.18)'; c.beginPath(); c.moveTo(450,150); c.lineTo(610,150); c.lineTo(960,600); c.lineTo(100,600); c.closePath(); c.fill(); }
function tableAs84(c){ c.fillStyle='#5c3418'; for(const x of [150,940]) c.fillRect(x-20,610,40,100); c.fillStyle='#7a4a24'; c.beginPath(); c.moveTo(210,330); c.lineTo(910,330); c.lineTo(1040,620); c.lineTo(80,620); c.closePath(); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(240,352); c.lineTo(880,352); c.lineTo(996,596); c.lineTo(124,596); c.closePath(); c.fill();
  c.fillStyle='#111'; for(const [a,b] of [[244,356],[876,356],[560,352],[128,592],[992,592],[560,598]]){ c.beginPath(); c.ellipse(a,b,16,10,0,0,7); c.fill(); } }

FILMS['aigu-droit-obtus']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.495, '01-question':17.19, '01b-reponse':11.82, '02-commentaire':7.8, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['aigu-droit-obtus'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Au')-.08, tBi=m0('billard'), tRe=m0('rebondit'), tBo=m0('bord'), tCh=m0('chemin'), tAn=m0('angle');
  const tReg=mq('Regarde'), tLa=mq("l'angle"), tMo=mq('morceaux'), tCh2=mq('chemin'), tDe=mq('dépasse'), tQuel=mq('Quel');
  const rOu=mr('ouvert'), rOb=mr('obtus'), rUn=mr('un',2), rDr=mr('droit'), rPile=mr('pile'), rAi=mr('aigu'), rDes=mr('dessous');
  const cPo=mc('porte'), cAi=mc('aigu');
  /* le chemin de la question : R sur la bande du haut ; arrivée en bas à gauche, départ en bas à droite ; l'angle en R est très ouvert */
  const R=[600,264], L=380, P1=[R[0]+L*Math.cos(radAs84(205)),R[1]-L*Math.sin(radAs84(205))], P2=[R[0]+L*Math.cos(radAs84(335)),R[1]-L*Math.sin(radAs84(335))];
  const tableQ=c=>{ c.fillStyle='#5c3418'; c.beginPath(); c.roundRect(40,214,976,500,22); c.fill(); c.fillStyle='#2b8a3e'; c.fillRect(90,264,876,400);
    c.fillStyle='#111'; for(const [a,b] of [[92,266],[964,266],[528,258],[92,662],[964,662],[528,670]]){ c.beginPath(); c.arc(a,b,20,0,7); c.fill(); } };
  /* la boule roule de P1 à R, puis de R à P2 */
  const trajet=(c,T,t0,d=1.1)=>{ const u1=(T-t0)/d, u2=(T-t0-d)/d; cheminAs84(c,P1,R,u1); cheminAs84(c,R,P2,u2);
    const p=u1<1?[P1[0]+(R[0]-P1[0])*Math.max(0,u1),P1[1]+(R[1]-P1[1])*Math.max(0,u1)]:[R[0]+(P2[0]-R[0])*Math.min(1,u2),R[1]+(P2[1]-R[1])*Math.min(1,u2)]; bouleAs84(c,p[0],p[1],24,'#e03131'); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la salle de billard */
      salleAs84(c); furetCorpsAs84(c,T,830,352,1.05); tableAs84(c); furetPattesAs84(c,830,352,1.05);
      const A=[560,470], Bd=[700,356], C2=[830,470], u1=(T-tRe)/.7, u2=(T-tRe-.7)/.7;
      bouleAs84(c,330,540,18,'#fff'); bouleAs84(c,640,540,18,'#fcc419'); bouleAs84(c,430,420,18,'#1c7ed6');
      cheminAs84(c,A,Bd,u1,'#fff',6); cheminAs84(c,Bd,C2,u2,'#fff',6);
      const b=u1<1?[A[0]+(Bd[0]-A[0])*Math.max(0,u1),A[1]+(Bd[1]-A[1])*Math.max(0,u1)]:[Bd[0]+(C2[0]-Bd[0])*Math.min(1,u2),Bd[1]+(C2[1]-Bd[1])*Math.min(1,u2)]; bouleAs84(c,b[0],b[1],18,'#e03131');
      if(T>=tAn){ const a1=Math.atan2(A[1]-Bd[1],A[0]-Bd[0]), a2=Math.atan2(C2[1]-Bd[1],C2[0]-Bd[0]); c.fillStyle='rgba(255,192,120,.6)'; c.strokeStyle='#f08c00'; c.lineWidth=5; c.beginPath(); c.moveTo(...Bd); c.arc(Bd[0],Bd[1],44*Math.min(1,zoom(T,tAn,.35)),a2,a1); c.closePath(); c.fill(); c.stroke(); }
      c.save(); c.strokeStyle='#d9a441'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(110,650); c.lineTo(305,552); c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=9; c.beginPath(); c.moveTo(298,555); c.lineTo(310,549); c.stroke(); c.restore();
      margoAs84(c,140,705,1,{guidon:true}); noeudAs84(c,140,705,1);
      if(T<tRe) et(c,T,tBi,'le billard',528,72,70,ROSE); else if(T<tCh) et(c,T,tRe,'elle rebondit sur le bord',528,72,62,BLEU); else if(T<tAn) et(c,T,tCh,'son chemin',528,72,66,ORANGE); else et(c,T,tAn,'un angle',528,72,70,VERT,1); }
    else if(T>=com){ /* à toi : une porte à peine ouverte */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cPo){ ecrire(c,'une porte à peine ouverte',528,180,64,B);
        c.save(); c.fillStyle='#212529'; c.fillRect(400,250,250,380); c.strokeStyle='#a9713a'; c.lineWidth=18; c.beginPath(); c.rect(400,250,250,380); c.stroke();
        c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.moveTo(409,259); c.lineTo(590,282); c.lineTo(590,602); c.lineTo(409,621); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.rect(440,300,110,120); c.rect(440,460,110,120); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(570,445,10,0,7); c.fill(); c.restore(); }
      if(T>=cAi) ecrire(c,`aigu, droit ou obtus${NBSP}?`,528,680,66,J); }
    else if(T>=rUn-.12){ /* les deux pièges */
      ardoise(c); bandeauAs84(c,T,[['un angle obtus',q,OK]],88);
      piegeTA(c,T,'A',120,330,['un droit',`rentrerait pile${NBSP}!`],rUn,rDr,rPile+.3,{taille:80,r:44,maxW:820}); piegeTA(c,T,'C',120,560,['un aigu serait',`caché dessous${NBSP}!`],rAi-.3,rAi,rDes+.3,{taille:80,r:44,maxW:820}); }
    else { /* la question, puis la réponse : le chemin rebondit en R */
      ardoise(c); tableQ(c);
      const lu=T>=rOu?.6+.4*Math.sin((T-rOu)*6):0;
      if(lu>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${.85*lu})`; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(...R); c.lineTo(...P2); c.stroke(); c.restore(); }
      if(T>=tLa) angleFA(c,R,205,335,{L:1,coul:'rgba(0,0,0,0)',arc:Math.min(1,(T-tLa)/.5),r:70,sommet:false});
      trajet(c,T,tReg); bouleAs84(c,P1[0]-6,P1[1]+40,24,'#fff');
      if(T>=tDe-.8){ const p=eaAs84((T-(tDe-.8))/.8); feuilleAs84(c,[R[0]+260*(1-p),R[1]+300*(1-p)],205,260,200,.95); }
      c.fillStyle='#212529'; c.beginPath(); c.arc(R[0],R[1],9,0,7); c.fill(); ecrire(c,'R',R[0],239,46,'#ffd43b');
      if(T>=tMo&&T<r) et(c,T,tCh2,'2 morceaux du chemin',528,600,50,BLEU);
      if(T<r) bandeauAs84(c,T,[['quel angle',tQuel,'#74c0fc'],['?',tQuel+.1,J]],84); else if(T>=rOb) bandeauAs84(c,T,[['un angle obtus',rOb,OK]],88); else bandeauAs84(c,T,[[`ça dépasse${NBSP}!`,rOu,RG]],84); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Quel est cet angle${NBSP}?`,tQuel,mq('est'),mq('cet'),mq('angle'))],pause:pauseQ,
    choix:[['Droit','droit'],['Obtus','obtus'],['Aigu','aigu']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('un angle obtus',mr('un'),mr('angle'),mr('obtus'))],suite:[] };
  poserMiniature(outils,q-.3,'Le rebond<br>du billard',ardoiseMini([['Le chemin dépasse','#ffd43b'],['de la feuille :'],['quel angle ?']],560,310));
  return { clips,FIN,titre:"Le billard",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
