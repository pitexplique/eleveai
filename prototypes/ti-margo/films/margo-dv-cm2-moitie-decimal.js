/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 40 : « La loutre de mer », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-moitie-decimal-short.json.
   La moitié de 5,6 : A 2,3, B 2,8, C 2,5 → B (5,6 = 4 + 1,6 : 2 + 0,8 = 2,8). À toi : la moitié de 7,8.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DV40).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV40(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV40(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoDV40(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Un nombre coupé en deux morceaux (36 et 1), puis chaque morceau coupé en deux : n = ['36','18','1','0,5'], ts = [le 36, le 1, les 18, les 0,5] */
function coupeDV40(c,T,x,y,w,h,n,ts,lueur=0){ const g=w*.05, wa=w*.67, wb=w-wa-g, x0=x-w/2, x1=x0+wa+g; const morceau=(a,l,t,tm,s,sm,coul,clair)=>{ if(T<t) return; c.lineWidth=5; c.strokeStyle='#f8f9fa'; const m=T>=tm, u=entreE(T,tm,tm+.5)*w*.011; for(const k of m?[0,1]:[0]){ const ll=m?l/2:l, xx=a+k*l/2+(m?(k?u:-u):0); c.fillStyle=m&&k?clair:coul; c.beginPath(); c.roundRect(xx,y-h/2,ll,h,10); c.fill(); c.stroke(); ecrire(c,m?sm:s,xx+ll/2,y+2,Math.min(h*.62,ll*.44),'#17303f'); } };
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.4)'; c.beginPath(); c.roundRect(x0-w*.02-8,y-h/2-10,wa/2+12,h+20,14); c.roundRect(x1-w*.02-4,y-h/2-10,wb/2+12,h+20,14); c.fill(); } morceau(x0,wa,ts[0],ts[2],n[0],n[1],'#74c0fc','#d0ebff'); morceau(x1,wb,ts[1],ts[3],n[2],n[3],'#ffa94d','#ffe8cc'); }
/* Une LOUTRE DE MER sur le dos, (x, y) = la ligne d'eau, ≈ 480 px de long à s = 1 ; la tête à droite ; coq = le coquillage sur le ventre */
function loutreDV40(c,x,y,s,T,{coq=1}={}){ c.save(); c.translate(x,y+Math.sin(T*1.4+x)*5); c.scale(s,s); c.rotate(Math.sin(T*1.1)*.015); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#3d2513'; c.lineWidth=5; c.fillStyle='#6b4423'; c.beginPath(); c.moveTo(-150,10); c.quadraticCurveTo(-230,-8,-268,14); c.quadraticCurveTo(-225,46,-140,42); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#7d5230'; c.beginPath(); c.moveTo(-175,20); c.bezierCurveTo(-150,-62,60,-92,150,-42); c.bezierCurveTo(205,-20,185,40,120,56); c.bezierCurveTo(40,78,-140,72,-175,20); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#b98a5e'; c.beginPath(); c.moveTo(-120,-12); c.bezierCurveTo(-70,-58,60,-74,135,-40); c.quadraticCurveTo(60,-18,-120,-12); c.closePath(); c.fill();
  c.fillStyle='#4e3018'; for(const [a,b,r] of [[-168,-22,-.5],[-128,-46,-.3]]){ c.beginPath(); c.ellipse(a,b,17,32,r,0,7); c.fill(); c.stroke(); } c.fillStyle='#7d5230'; for(const [a,b] of [[150,-112],[222,-104]]){ c.beginPath(); c.arc(a,b,12,0,7); c.fill(); c.stroke(); } c.fillStyle='#c9a077'; c.beginPath(); c.ellipse(186,-58,66,58,.05,0,7); c.fill(); c.stroke(); c.fillStyle='#f1dcc0'; c.beginPath(); c.ellipse(186,-40,38,28,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(186,-56,15,11,0,0,7); c.fill(); for(const a of [156,216]){ c.beginPath(); c.arc(a,-74,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(a+3,-77,3,0,7); c.fill(); c.fillStyle='#212529'; } c.strokeStyle='#3d2513'; c.lineWidth=4; c.beginPath(); c.moveTo(186,-45); c.lineTo(186,-37); c.arc(176,-37,10,0,Math.PI*.8); c.moveTo(186,-37); c.arc(196,-37,10,Math.PI,Math.PI*.2,true); c.stroke(); c.lineWidth=2.5; for(const d of [-1,1]) for(const k of [-1,0,1]){ c.beginPath(); c.moveTo(186+d*26,-42+k*6); c.lineTo(186+d*64,-44+k*14); c.stroke(); }
  if(coq){ c.save(); c.translate(26,-84); c.fillStyle='#ffc9c9'; c.strokeStyle='#a33'; c.lineWidth=4; c.beginPath(); c.moveTo(0,30); c.bezierCurveTo(-62,18,-52,-40,0,-42); c.bezierCurveTo(52,-40,62,18,0,30); c.closePath(); c.fill(); c.stroke(); for(const a of [-30,-15,0,15,30]){ c.beginPath(); c.moveTo(0,28); c.lineTo(a*1.1,-34+Math.abs(a)*.55); c.stroke(); } c.restore(); } c.strokeStyle='#3d2513'; for(const [k,e] of [['#3d2513',30],['#6b4423',22]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(-40,-30); c.quadraticCurveTo(-42,-62,-18,-76); c.moveTo(104,-30); c.quadraticCurveTo(100,-64,70,-76); c.stroke(); } c.restore(); c.fillStyle='rgba(43,138,176,.55)'; c.beginPath(); c.ellipse(x-10*s,y+50*s,230*s,24*s,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=5; c.beginPath(); c.moveTo(x-230*s,y+42*s); c.quadraticCurveTo(x,y+66*s,x+225*s,y+40*s); c.stroke(); }
/* La MER : ciel, côte, eau à yE, algues */
function merDV40(c,T,yE){ c.fillStyle='#bfe9ff'; c.fillRect(0,0,1056,yE+5); c.fillStyle='#7fa88c'; c.beginPath(); c.moveTo(0,yE); c.lineTo(0,yE-60); c.quadraticCurveTo(180,yE-110,380,yE); c.moveTo(640,yE); c.quadraticCurveTo(860,yE-95,1056,yE-40); c.lineTo(1056,yE); c.fill(); const g=c.createLinearGradient(0,yE,0,720); g.addColorStop(0,'#4fb3d9'); g.addColorStop(1,'#14608c'); c.fillStyle=g; c.fillRect(0,yE,1056,720); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<18;k++){ const a=((k*167+T*14)%1200)-80, b=yE+26+(k*61)%Math.max(40,690-yE); c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+26,b-9,a+52,b); c.stroke(); } }
/* Ti Margo dans son KAYAK, (x, y) = la ligne d'eau */
function kayakDV40(c,x,y,s,T){ const h=Math.sin(T*1.4)*5; c.save(); c.translate(0,h); c.save(); c.beginPath(); c.rect(x-300*s,y-400*s,600*s,430*s); c.clip(); margoDV40(c,x,y+62*s,s); c.restore(); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#7a1414'; c.lineWidth=6; c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-205,-34); c.quadraticCurveTo(-120,-14,0,-14); c.quadraticCurveTo(120,-14,205,-34); c.quadraticCurveTo(150,44,60,46); c.lineTo(-60,46); c.quadraticCurveTo(-150,44,-205,-34); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=8; c.beginPath(); c.moveTo(-150,4); c.quadraticCurveTo(0,20,150,4); c.stroke(); const a=Math.sin(T*2)*.12; c.translate(20,-62); c.rotate(-.18+a); c.strokeStyle='#343a40'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-135,0); c.lineTo(135,0); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d0b'; c.lineWidth=4; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*150,0,34,15,0,0,7); c.fill(); c.stroke(); } c.restore(); c.restore(); c.fillStyle='rgba(43,138,176,.55)'; c.beginPath(); c.ellipse(x,y+48*s,170*s,18*s,0,0,7); c.fill(); }
/* Un SEAU de coquillages, (x, yBas), w */
function seauDV40(c,x,yBas,w,txt,coul='#4dabf7'){ const h=w*.8; c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=0;k<5;k++){ c.fillStyle=['#ffc9c9','#ffd8a8','#d0bfff'][k%3]; c.beginPath(); c.arc(x+(k-2)*w*.17,yBas-h-w*.03-(k%2)*w*.07,w*.13,0,7); c.fill(); c.stroke(); } c.fillStyle=coul; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill(); c.stroke(); ecrire(c,txt,x,yBas-h*.48,w*.26,'#17303f'); }

FILMS['moitie-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.995,'01-question':15.765,'01b-reponse':15.425,'02-commentaire':5.935,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['moitie-decimal'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('La')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV40(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV40(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ merDV40(c,T,250); kayakDV40(c,235,375,1.05,T); loutreDV40(c,700,545,1.2,T); et(m0('loutre'),'la loutre de mer',720,70,62,BLEU); if(T>=m0('cinq')) et(m0('cinq'),T>=m0('par')?`5,6${NBSP}kg par jour`:T>=m0('kilos')?`5,6${NBSP}kg`:'5,6',720,185,68,ROSE,{lueur:1}); tab.maj(); return; }
    merDV40(c,T,130);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,75,60,ORANGE); loutreDV40(c,XG,400,1.5,T); if(T>=mc('moitié')) fo([[mc('moitié'),'la moitié de '],[mc('sept'),'7,8 = ?',ROSE]],XG,620,78,{lueur:1}); tab.maj(); return; }
    if(!enR){ et(q,`5,6${NBSP}kg par jour`,XG,70,62,BLEU); loutreDV40(c,400,330,1.2,T); if(T>=mq('moitié')) seauDV40(c,190,650,190,'matin','#ffd43b'); if(T>=mq('matin')) seauDV40(c,425,650,190,'après','#4dabf7'); et(mq('moitié'),T>=mq('matin')?['la moitié','le matin']:'la moitié',860,250,56,ORANGE); et(mq('Combien'),`matin : ?${NBSP}kg`,785,570,62,ROSE,{lueur:1}); tab.maj(); return; }
    const a=mr('quatre'), u=mr('un'), m=mr('deux'), z=mr('zéro'), F=mr('deux',2), tX=mr('oublie')-.2; c.fillStyle='rgba(8,50,84,.6)'; c.fillRect(0,0,1056,720); fo([[mr('Cinq'),'5,6'],[mr("c'est"),' = '],[a,'4',BLEU],[mr('plus'),' + '],[u,'1,6',ORANGE]],XG,85,86);
    coupeDV40(c,T,XG,235,960,130,['4','2','1,6','0,8'],[a,u,m,z],T>=F&&T<tX?1:0); fo([[m,'2',BLEU],[mr('plus',2),' + '],[z,'0,8',ORANGE],[F,` = 2,8${NBSP}kg`,VERT]],XG,400,94,{lueur:T>=F&&T<tX?1:0}); if(T<tX) loutreDV40(c,XG,632,.82,T);
    et(tX,["✗ A : l'unité qui reste",'est oubliée'],275,600,48,ROUGE,{maxW:510}); et(mr('oublie',2)-.2,['✗ C : dixièmes','oubliés'],810,600,43,ROUGE,{maxW:440});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('La moitié le matin.',[mq('la'),mq('moitié'),mq('le'),mq('matin')])]; qd.jusque('Combien'); phraseQ.push(qd(`Combien de kilos${NBSP}?`));
  const rep=[phraseE('2 + 0,8 = 2,8 kg',[mr('deux'),mr('plus',2),mr('zéro'),mr('deux',2),mr('deux',2),mr('kilos')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`5,6 kg par jour${NBSP}:<br>la moitié${NBSP}?`,ardoiseMini([["5,6 ÷ 2","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La loutre de mer",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["2,3","2,8","2,5"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
