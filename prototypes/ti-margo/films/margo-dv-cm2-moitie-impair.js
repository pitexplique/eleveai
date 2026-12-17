/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 39 : « Le curling », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-moitie-impair-short.json.
   La moitié de 45 : A 22,5, B 22, C 23 → A (45 = 44 + 1 : 22 + 0,5 = 22,5). À toi : la moitié de 29.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DV39).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV39(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV39(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoDV39(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function coupeDV39(c,T,x,y,w,h,n,ts,lueur=0){ const g=w*.05, wa=w*.67, wb=w-wa-g, x0=x-w/2, x1=x0+wa+g; const morceau=(a,l,t,tm,s,sm,coul,clair)=>{ if(T<t) return; c.lineWidth=5; c.strokeStyle='#f8f9fa'; const m=T>=tm, u=entreE(T,tm,tm+.5)*w*.011; for(const k of m?[0,1]:[0]){ const ll=m?l/2:l, xx=a+k*l/2+(m?(k?u:-u):0); c.fillStyle=m&&k?clair:coul; c.beginPath(); c.roundRect(xx,y-h/2,ll,h,10); c.fill(); c.stroke(); ecrire(c,m?sm:s,xx+ll/2,y+2,Math.min(h*.62,ll*.44),'#17303f'); } };
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.4)'; c.beginPath(); c.roundRect(x0-w*.02-8,y-h/2-10,wa/2+12,h+20,14); c.roundRect(x1-w*.02-4,y-h/2-10,wb/2+12,h+20,14); c.fill(); } morceau(x0,wa,ts[0],ts[2],n[0],n[1],'#74c0fc','#d0ebff'); morceau(x1,wb,ts[1],ts[3],n[2],n[3],'#ffa94d','#ffe8cc'); }
/* Une PIERRE de curling de profil, (x, yBas), w */
function pierreDV39(c,x,yBas,w,coul='#e03131'){ const h=w*.36; c.fillStyle='rgba(60,110,150,.3)'; c.beginPath(); c.ellipse(x,yBas+w*.02,w*.52,w*.07,0,0,7); c.fill(); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,w*.025); c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,h*.48); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.fillRect(x-w*.49,yBas-h*.58,w*.98,h*.16); c.fillStyle='rgba(255,255,255,.4)'; for(let k=0;k<9;k++){ c.beginPath(); c.arc(x-w*.36+k*w*.09,yBas-h*(k%2?.82:.22),w*.012,0,7); c.fill(); } c.fillStyle=coul; c.beginPath(); c.roundRect(x-w*.3,yBas-h*1.22,w*.6,h*.26,w*.04); c.fill(); c.stroke(); c.lineCap='round'; for(const [k,e] of [['#343a40',w*.11],[coul,w*.065]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(x-w*.16,yBas-h*1.22); c.lineTo(x-w*.16,yBas-h*1.72); c.lineTo(x+w*.2,yBas-h*1.8); c.stroke(); } }
/* La PISTE vue de dessus, de x0 à x1, y = le milieu, h ; la cible au bout */
function pisteDV39(c,x0,x1,y,h){ c.fillStyle='#e7f5ff'; c.strokeStyle='#4dabf7'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,14); c.fill(); c.stroke(); const cx=x1-h*.5; for(const [r,k] of [[.42,'#1c7ed6'],[.29,'#fff'],[.17,'#e03131'],[.06,'#fff']]){ c.fillStyle=k; c.beginPath(); c.arc(cx,y,h*r,0,7); c.fill(); } }
/* Une PIERRE vue de dessus */
function dessusDV39(c,x,y,r){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y,r*.6,0,7); c.fill(); c.strokeStyle='#7a1414'; c.lineWidth=r*.22; c.lineCap='round'; c.beginPath(); c.moveTo(x-r*.3,y); c.lineTo(x+r*.3,y); c.stroke(); }
/* Une COTE double flèche */
function coteDV39(c,x0,x1,y,coul='#1b2a41'){ c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); for(const [a,s] of [[x0,1],[x1,-1]]){ c.moveTo(a+s*20,y-14); c.lineTo(a,y); c.lineTo(a+s*20,y+14); } c.stroke(); }
/* La PATINOIRE de curling : mur, public, glace */
function salleDV39(c,yG){ c.fillStyle='#d0dbe6'; c.fillRect(0,0,1056,yG); c.fillStyle='#b5c4d3'; for(let k=0;k<7;k++) c.fillRect(20+k*152,yG-120,120,70); c.fillStyle='#1971c2'; c.fillRect(0,yG-34,1056,36); c.fillStyle='#d8eefb'; c.fillRect(0,yG,1056,720); }
/* Un BALAI de curling, de la main (x, y) au sol (x1, y1) */
function balaiDV39(c,x,y,x1,y1){ const a=Math.atan2(y1-y,x1-x); c.save(); c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=11; c.beginPath(); c.moveTo(x-Math.cos(a)*70,y-Math.sin(a)*70); c.lineTo(x1,y1); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d0b'; c.lineWidth=4; c.beginPath(); c.roundRect(x1-44,y1-8,88,24,8); c.fill(); c.stroke(); c.restore(); }

FILMS['moitie-impair']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.605,'01-question':16.28,'01b-reponse':13.04,'02-commentaire':5.595,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['moitie-impair'];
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
  const finTitre=m0('Au')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV39(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV39(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ salleDV39(c,330); const u=entreE(T,m0('fais'),m0('mètres')+1), e=1-(1-u)*(1-u), px=430+330*e; c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=8; c.beginPath(); c.moveTo(0,640); c.lineTo(px-100,640); c.moveTo(0,655); c.lineTo(px-120,655); c.stroke(); margoDV39(c,190,665,1.5,{coiffe:'bonnet',teinte:'#1c7ed6',echarpe:'#e03131'}); balaiDV39(c,272,470,330,648); pierreDV39(c,px,665,230);
      et(m0('curling'),'le curling',200,70,60,BLEU); et(m0('pierre'),'une lourde pierre',760,420,54,ORANGE); et(m0('quarante-cinq'),`piste de glace : 45${NBSP}m`,690,200,62,ROSE,{lueur:1,maxW:680}); tab.maj(); return; }
    salleDV39(c,90); const X0=70, X1=986, XM=(X0+X1)/2;
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,70,58,ORANGE); pisteDV39(c,X0,X1,330,190); dessusDV39(c,XM-120,330,56); coteDV39(c,X0,X1,470); if(T>=mc('vingt-neuf')) et(mc('vingt-neuf'),'29',XG,530,62,BLEU); fo([[mc('moitié'),'la moitié de '],[mc('vingt-neuf'),'29 = ?',ROSE]],XG,650,68,{lueur:1}); tab.maj(); return; }
    if(!enR){ const tm=mq('pile'), u=entreE(T,q+.3,tm); pisteDV39(c,X0,X1,245,200); if(T>=mq('moitié')){ c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([16,12]); c.beginPath(); c.moveTo(XM,122); c.lineTo(XM,368); c.stroke(); c.setLineDash([]); } dessusDV39(c,X0+60+(XM-X0-60)*(1-(1-u)*(1-u)),245,54); coteDV39(c,X0,X1,400); et(q,`45${NBSP}m`,XG,455,62,BLEU); if(T>=mq('combien')) coteDV39(c,X0,XM,555,'#c2255c'); et(mq('combien'),`? m`,(X0+XM)/2,620,66,ROSE,{lueur:1}); et(mq('moitié'),'pile à la moitié',780,600,54,ORANGE); tab.maj(); return; }
    const a=mr('quarante-quatre'), u=mr('un'), m=mr('vingt-deux'), z=mr('zéro'), F=mr('vingt-deux',2), tX=mr('oublie')-.2; c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    pisteDV39(c,X0,X1,95,120); dessusDV39(c,XM,95,34); fo([[mr('Quarante-cinq'),'45'],[mr("c'est"),' = '],[a,'44',BLEU],[mr('plus'),' + '],[u,'1',ORANGE]],XG,230,78);
    coupeDV39(c,T,XG,365,960,120,['44','22','1','0,5'],[a,u,m,z],T>=F&&T<tX?1:0); fo([[m,'22',BLEU],[mr('plus',2),' + '],[z,'0,5',ORANGE],[F,` = 22,5${NBSP}m`,VERT]],XG,522,88,{lueur:T>=F&&T<tX?1:0});
    et(tX,'✗ B : il manque 0,5',262,655,42,ROUGE,{maxW:490}); et(mr('dépasse')-.4,'✗ C : 23 + 23 = 46, trop',785,655,42,ROUGE,{maxW:510});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Arrêt pile à la moitié',[mq("s'arrête"),mq('pile'),mq('pile'),mq('moitié'),mq('moitié')]),phraseE('de la piste.',[mq('de'),mq('la',2),mq('piste')])]; qd.jusque('combien'); phraseQ.push(phraseE(`À combien de mètres${NBSP}?`,[mq('combien'),mq('combien'),mq('mètres'),mq('mètres')]));
  const rep=[phraseE('22 + 0,5 = 22,5 m',[mr('vingt-deux'),mr('plus',2),mr('zéro'),mr('vingt-deux',2),mr('vingt-deux',2),mr('mètres')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`La moitié<br>de 45 mètres${NBSP}?`,ardoiseMini([["45 ÷ 2","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le curling",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["22,5","22","23"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','A'),'A !']],reponse:rep,suite:[] },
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
