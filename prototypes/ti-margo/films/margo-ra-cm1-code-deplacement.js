/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 108 : « La voiture téléguidée » (micro algo_deplacement), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-code-deplacement-short.json.
   Ti Margo pilote sa voiture téléguidée dans le salon ; un caniche abricot à pompons la poursuit. Plan du salon vu de dessus : fenêtre en haut, porte en bas, canapé à gauche.
   La voiture regarde la fenêtre ; demi-tour, puis demi-tour : un tour complet, elle regarde encore la fenêtre → C.
   Commentaire : 4 quarts de tour. Ceinture blanche.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa108(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const lerpRa108=(a,b,f)=>a+(b-a)*f, douxRa108=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
/* La VOITURE vue de dessus : (x, y) le centre, r = la demi-longueur ; ang = où pointe son avant (−π/2 = vers le haut) ; phares jaunes devant */
function voitureDessusRa108(c,x,y,r,ang,{z=1}={}){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.translate(x,y); c.rotate(ang);
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.roundRect(-r+5,-r*.58+6,2*r,r*1.16,r*.3); c.fill();
  c.fillStyle='#212529'; for(const [a,b] of [[-r*.62,-r*.62],[r*.5,-r*.62],[-r*.62,r*.62],[r*.5,r*.62]]){ c.beginPath(); c.roundRect(a-r*.17,b-r*.1,r*.34,r*.2,r*.06); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.roundRect(-r,-r*.55,2*r,r*1.1,r*.3); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(r*.12,-r*.4,r*.34,r*.8,r*.1); c.fill(); c.fillStyle='#f8f9fa'; c.fillRect(-r*.5,-r*.06,r*.55,r*.12);
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=2; for(const sg of [-1,1]){ c.beginPath(); c.arc(r*.9,sg*r*.33,r*.12,0,7); c.fill(); c.stroke(); } c.restore(); }
/* La VOITURE de profil (vers la gauche) : (x, yBas), s ; une antenne */
function voitureProfilRa108(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-110,-30); c.lineTo(-100,-70); c.lineTo(-40,-74); c.lineTo(-20,-110); c.lineTo(60,-110); c.lineTo(90,-70); c.lineTo(110,-66); c.lineTo(110,-30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(-12,-102); c.lineTo(52,-102); c.lineTo(74,-74); c.lineTo(-30,-74); c.closePath(); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-104,-56,9,0,7); c.fill();
  for(const wx of [-62,66]){ c.fillStyle='#212529'; c.beginPath(); c.arc(wx,-28,28,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,-28,11,0,7); c.fill(); }
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(50,-110); c.lineTo(80,-170); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(80,-172,7,0,7); c.fill(); c.restore(); }
/* Le CANICHE abricot à pompons, de profil, qui court vers la gauche : (x, yBas), s ; t = le temps (pattes) */
function canicheRa108(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const AB='#ffc078', AF='#e8590c', bou=(px,py,r)=>{ c.fillStyle=AB; c.strokeStyle=AF; c.lineWidth=3; c.beginPath(); for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.moveTo(px+Math.cos(a)*r*.8+r*.35,py+Math.sin(a)*r*.8); c.arc(px+Math.cos(a)*r*.8,py+Math.sin(a)*r*.8,r*.35,0,7); } c.fill(); c.beginPath(); c.arc(px,py,r*.85,0,7); c.fill(); };
  const p=Math.sin(T*14)*12; c.strokeStyle=AB; c.lineWidth=12; c.lineCap='round'; for(const [lx,ph] of [[-50,p],[-20,-p],[50,-p],[80,p]]){ c.beginPath(); c.moveTo(lx,-80); c.lineTo(lx+ph,-14); c.stroke(); bou(lx+ph,-12,16); }
  c.fillStyle=AB; c.beginPath(); c.ellipse(20,-96,70,30,0,0,7); c.fill(); bou(-40,-110,42); bou(100,-112,26); c.strokeStyle=AB; c.lineWidth=10; c.beginPath(); c.moveTo(88,-110); c.lineTo(110,-150); c.stroke(); bou(114,-160,22);
  bou(-74,-170,40); c.fillStyle=AB; c.beginPath(); c.ellipse(-118,-154,30,16,-.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-146,-160,8,0,7); c.fill(); c.beginPath(); c.arc(-94,-178,5,0,7); c.fill();
  bou(-56,-140,24); c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-126,-148,9,.1*Math.PI,.7*Math.PI); c.stroke(); c.restore(); }
/* La TÉLÉCOMMANDE dans la main de Ti Margo (dessinée par margoRa108 aux mêmes x, yBas, s) */
function telecommandeRa108(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.translate(76,-150); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-16,-24,44,46,8); c.fill(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(6,-2,7,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(20,-24); c.lineTo(30,-70); c.stroke(); c.restore(); }
/* Le PLAN du salon vu de dessus : la pièce (x, y, w, h), la fenêtre au mur du haut, la porte au mur du bas, le canapé contre le mur de gauche ; lueur = [fenêtre, porte, canapé] */
function planRa108(c,x,y,w,h,{lueur=[0,0,0]}={}){ c.fillStyle='#fff4e6'; c.fillRect(x,y,w,h); c.strokeStyle='#d9a066'; c.lineWidth=2; for(let yy=y+40;yy<y+h;yy+=40){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=14; c.strokeRect(x,y,w,h);
  const lu=(l,X,Y,W,H)=>{ if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.fillRect(X-12,Y-12,W+24,H+24); } };
  lu(lueur[0],x+w/2-110,y-10,220,20); c.fillStyle='#74c0fc'; c.fillRect(x+w/2-110,y-10,220,20); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.moveTo(x+w/2,y-10); c.lineTo(x+w/2,y+10); c.stroke();
  lu(lueur[1],x+w/2-70,y+h-10,140,20); c.fillStyle='#fff4e6'; c.fillRect(x+w/2-70,y+h-10,140,20); c.strokeStyle='#8c6239'; c.lineWidth=6; c.beginPath(); c.moveTo(x+w/2-70,y+h); c.lineTo(x+w/2-70,y+h-130); c.stroke(); c.lineWidth=3; c.setLineDash([8,8]); c.beginPath(); c.arc(x+w/2-70,y+h,130,-Math.PI/2,0); c.stroke(); c.setLineDash([]);
  lu(lueur[2],x+20,y+h/2-90,70,220); c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.roundRect(x+20,y+h/2-90,70,220,14); c.fill(); c.stroke(); c.fillStyle='#40c057'; c.beginPath(); c.roundRect(x+36,y+h/2-76,40,92,8); c.roundRect(x+36,y+h/2+24,40,92,8); c.fill(); }
/* Le SALON, en vue de face : mur, fenêtre à gauche, canapé, porte à droite, parquet */
function salonRa108(c){ c.fillStyle='#ffe8cc'; c.fillRect(-50,-50,1160,830); c.fillStyle='#d9a066'; c.fillRect(-50,560,1160,220); c.strokeStyle='#c08a4a'; c.lineWidth=3; for(let x=-40;x<1100;x+=90){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-40,780); c.stroke(); }
  c.fillStyle='#fff'; c.fillRect(40,150,220,240); c.fillStyle='#a5d8ff'; c.fillRect(54,164,92,212); c.fillRect(154,164,92,212); c.fillStyle='#ffe066'; c.beginPath(); c.arc(100,214,26,0,7); c.fill();
  c.fillStyle='#8c6239'; c.fillRect(880,230,150,330); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1005,400,10,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(380,330,380,150,30); c.fill(); c.fillStyle='#40c057'; c.beginPath(); c.roundRect(360,420,420,120,26); c.fill(); c.fillStyle='#1b5e20'; c.fillRect(390,540,20,24); c.fillRect(730,540,20,24); }

FILMS['code-deplacement']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.695, '01-question':20.81, '01b-reponse':12.37, '02-commentaire':7.43, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['code-deplacement'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
{ const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:48px!important;min-height:84px!important;}'; document.head.append(s2); }
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Ma')-.08, tVo=m0('voiture'), tRe=m0('regarde'), tDt=m0('demi-tour'), tCa=m0('caniche');
  const qD1=mq('demi-tour'), qD2=mq('demi-tour',2), qVe=mq('Vers');
  const rDx=mr('Deux'), rTo=mr('tour'), rFe=mr('fenêtre'), rA=lettreT('01b-reponse','A'), rQu=mr("qu'un"), rSe=mr('seul'), rB=lettreT('01b-reponse','B'), rQt=mr('quart'), rTo2=mr('tour',2);
  const cQu=mc('quatre'), cVe=mc('vers');
  const PX=80, PY=170, PW=600, PH=520, CX=PX+PW/2, CY=PY+PH/2+20;
  const lbl=(c,T,t,l=[0,0,0])=>{ et(c,T,t,'fenêtre',CX,PY+50,46,BLEU,l[0]); et(c,T,t,'porte',CX+60,PY+PH-48,46,BLEU,l[1]); et(c,T,t,'canapé',PX+110,PY+PH/2-122,44,BLEU,l[2]); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le salon, la voiture, le caniche */
      salonRa108(c); const xv=T<tDt?560:lerpRa108(560,640,douxRa108((T-tDt)/.8)); voitureProfilRa108(c,xv,660,.9); if(T>=tCa-.6) canicheRa108(c,lerpRa108(1200,900,douxRa108((T-tCa+.6)/1)),690,.75,T);
      margoRa108(c,150,705,.9,{}); telecommandeRa108(c,150,705,.9);
      if(T<tRe) et(c,T,tVo,'ma voiture téléguidée',528,72,62,BLEU); else if(T<tDt) et(c,T,tRe,'elle regarde la fenêtre',528,72,60,VERT); else if(T<tCa) et(c,T,tDt,`attention, demi-tour${NBSP}!`,528,72,60,ORANGE); else et(c,T,tCa,`le caniche arrive${NBSP}!`,528,72,62,RG); }
    else if(T>=com){ /* à toi : 4 quarts de tour */
      ardoise(c); planRa108(c,PX,PY,PW,PH); voitureDessusRa108(c,CX,CY,62,-Math.PI/2); lbl(c,T,com);
      if(T<cVe) et(c,T,com+.2,`À toi${NBSP}!`,528,84,66,ORANGE); else et(c,T,cVe,`vers quoi regarde-t-elle${NBSP}?`,528,84,56,ORANGE);
      for(let i=0;i<4;i++) blocRSA(c,710,200+i*92,330,76,'quart de tour',{taille:38,z:z3(T,cQu+i*.15)}); }
    else if(T>=rA-.12){ /* les deux pièges */
      ardoise(c); et(c,T,rA,'2 demi-tours = 1 tour',528,90,68,VERT,1);
      piegeTA(c,T,'A',110,320,['un seul','demi-tour'],rA,rQu,rSe+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'B',110,560,['un quart','de tour'],rB,rQt,rTo2+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r){ /* demi-tour : la porte ; encore demi-tour : la fenêtre */
      ardoise(c); const a1=douxRa108((T-rDx)/.8), a2=douxRa108((T-rDx-1.3)/.8), ang=-Math.PI/2+Math.PI*(a1+a2);
      planRa108(c,PX,PY,PW,PH,{lueur:[T>=rFe?1:0,T>=rDx+.8&&T<rDx+1.3?1:0,0]}); lbl(c,T,r,[T>=rFe?1:0,0,0]); voitureDessusRa108(c,CX,CY,62,ang);
      if(T>=rDx&&T<rDx+2.2){ c.strokeStyle=J; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.arc(CX,CY,92,-Math.PI/2,ang,false); c.stroke(); }
      blocRSA(c,710,240,330,84,'demi-tour',{taille:44,enCours:T>=rDx&&T<rDx+1.1?1:0}); blocRSA(c,710,350,330,84,'demi-tour',{taille:44,enCours:T>=rDx+1.3&&T<rDx+2.3?1:0});
      if(T<rTo) et(c,T,rDx,'deux demi-tours',528,84,62,ORANGE); else if(T<rFe) et(c,T,rTo,'un tour complet',528,84,62,VERT,1); else et(c,T,rFe,`vers la fenêtre${NBSP}!`,528,84,62,VERT,1); }
    else { /* la voiture face à la fenêtre ; demi-tour, demi-tour */
      ardoise(c); planRa108(c,PX,PY,PW,PH); voitureDessusRa108(c,CX,CY,62,-Math.PI/2); lbl(c,T,q+.2);
      blocRSA(c,710,240,330,84,'demi-tour',{taille:44,z:z3(T,qD1)}); blocRSA(c,710,350,330,84,'demi-tour',{taille:44,z:z3(T,qD2)});
      if(T>=qVe) et(c,T,qVe,`elle regarde${NBSP}: ?`,528,84,62,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`Vers quoi regarde‑t‑elle${NBSP}?`,qVe,mq('quoi'),mq('regarde-t-elle'))],pause:pauseQ,
    choix:[['Vers la porte, à\u00a0l’opposé','porte'],['Vers le canapé, sur\u00a0le\u00a0côté','canapé'],['Vers la fenêtre, comme\u00a0au\u00a0départ','fenêtre']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph('un tour complet',mr('un'),rTo,mr('complet'))],suite:[] };
  poserMiniature(outils,q+6,'Demi-tour,<br>puis demi-tour ?',ardoiseMini([['Demi-tour,','#ffd43b'],['puis demi-tour :'],['elle regarde… ?']],560,310));
  return { clips,FIN,titre:"La voiture téléguidée",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
