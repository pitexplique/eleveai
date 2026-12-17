/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 28 : « Les chauves-souris », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-5-50-short.json.
   36 chauves-souris, 50 moustiques chacune : A 86, B 1 800, C 180 → B (36 × 100 = 3 600, la moitié 1 800) ; ✗ A 36 + 50 ; ✗ C × 5. À toi : 24 × 50.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU28).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU28(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU28(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoMU28(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une CHAUVE-SOURIS en vol, de face, (x, y) = le corps, ≈ 200 px d'envergure à s = 1 */
function chauveMU28(c,x,y,s,T,{ph=0,lueur=0,det=1}={}){ const b=Math.sin(T*7+ph); c.save(); c.translate(x,y+b*4*s); c.scale(s,s); c.lineJoin='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,0,112,62,0,0,7); c.fill(); }
  for(const d of [-1,1]){ c.save(); c.scale(d,1); c.fillStyle='#8a6a9c'; c.strokeStyle='#3c2a48'; c.lineWidth=3.5; const h=-26-b*20; c.beginPath(); c.moveTo(12,-14); c.quadraticCurveTo(34,h-18,54,h); c.quadraticCurveTo(84,h-2,100,8-b*16); c.quadraticCurveTo(84,2-b*8,74,20-b*8); c.quadraticCurveTo(60,6,46,26-b*4); c.quadraticCurveTo(32,12,12,22); c.closePath(); c.fill(); c.stroke(); if(det){ c.lineWidth=2; c.beginPath(); c.moveTo(54,h); c.lineTo(74,20-b*8); c.moveTo(54,h); c.lineTo(46,26-b*4); c.stroke(); } c.restore(); }
  c.fillStyle='#5b3f6b'; c.strokeStyle='#2e1e38'; c.lineWidth=3.5; for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*4,-34); c.lineTo(d*17,-58); c.lineTo(d*21,-28); c.closePath(); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,6,19,29,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-24,21,0,7); c.fill(); c.stroke(); if(det){ c.fillStyle='#b79bc7'; c.beginPath(); c.ellipse(0,10,11,18,0,0,7); c.fill(); }
  for(const d of [-8,8]){ c.fillStyle='#fff'; c.beginPath(); c.arc(d,-27,6.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(d+1,-27,3.6,0,7); c.fill(); } if(det){ c.strokeStyle='#f8f9fa'; c.lineWidth=2.5; c.beginPath(); c.arc(0,-19,7,.2,Math.PI-.2); c.stroke(); } c.restore(); }
/* Un MOUSTIQUE */
function moustiqueMU28(c,x,y,s,T){ c.save(); c.translate(x+Math.sin(T*5+x)*5,y+Math.cos(T*6+y)*4); c.scale(s,s); c.strokeStyle='#e9ecef'; c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); for(const k of [-6,0,6]){ c.moveTo(k,2); c.lineTo(k-5,15); } c.moveTo(12,-2); c.lineTo(23,5); c.stroke(); c.fillStyle='rgba(206,231,255,.75)'; const b=Math.sin(T*30)*.2; c.beginPath(); c.ellipse(-4,-10,14,5,-.6+b,0,7); c.ellipse(5,-10,14,5,-1.1-b,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(-4,0,14,4.5,.15,0,7); c.fill(); c.beginPath(); c.arc(11,-2,5,0,7); c.fill(); c.restore(); }
/* La NUIT : ciel, lune, étoiles, herbe ; arbre = le grand arbre à droite */
function nuitMU28(c,T,arbre=0){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#14213d'); g.addColorStop(1,'#35507a'); c.fillStyle=g; c.fillRect(0,0,1056,720); c.fillStyle='#fff'; for(let k=0;k<34;k++){ c.globalAlpha=.4+.5*Math.abs(Math.sin(T*.8+k)); c.beginPath(); c.arc((k*313)%1056,(k*97)%430,1.6+k%3*.7,0,7); c.fill(); } c.globalAlpha=1;
  if(arbre){ c.fillStyle='#fff3bf'; c.beginPath(); c.arc(130,190,62,0,7); c.fill(); c.fillStyle='#efe0a0'; for(const [a,b,r] of [[110,175,11],[150,205,15],[135,160,7]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } }
  c.fillStyle='#1c4a35'; c.beginPath(); c.moveTo(0,640); c.quadraticCurveTo(500,590,1056,635); c.lineTo(1056,720); c.lineTo(0,720); c.fill();
  if(arbre){ c.fillStyle='#3b2618'; c.beginPath(); c.moveTo(800,650); c.quadraticCurveTo(850,480,830,330); c.lineTo(925,330); c.quadraticCurveTo(905,480,975,650); c.fill(); for(const [x,y,r] of [[760,250,110],[880,180,140],[990,260,120],[860,300,115]]){ c.fillStyle='#1f5c3b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#2a7049'; for(const [x,y,r] of [[740,225,60],[880,140,75],[985,225,58]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } } }
/* Ti Margo, lampe frontale allumée */
function lampeMU28(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); const g=c.createLinearGradient(50,-205,330,-300); g.addColorStop(0,'rgba(255,243,191,.6)'); g.addColorStop(1,'rgba(255,243,191,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(58,-212); c.lineTo(330,-390); c.lineTo(350,-220); c.closePath(); c.fill(); c.restore(); margoMU28(c,x,yBas,s); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#e03131'; c.lineWidth=9; c.beginPath(); c.moveTo(-14,-182); c.quadraticCurveTo(22,-206,58,-188); c.stroke(); c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=3; c.beginPath(); c.roundRect(20,-214,30,22,6); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(52,-203,6,11,0,0,7); c.fill(); c.stroke(); c.restore(); }

FILMS['multiplier-5-50']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.145,'01-question':16.9,'01b-reponse':10.94,'02-commentaire':5.505,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-5-50'];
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
  const finTitre=m0('Une')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU28(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU28(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    nuitMU28(c,T,T<q?1:0); const vol=(n,par,x0,y0,dx,dy,s)=>{ for(let k=0;k<n;k++) chauveMU28(c,x0+(k%par)*dx,y0+Math.floor(k/par)*dy,s,T,{ph:k*1.3,det:0}); };
    if(T<q){ lampeMU28(c,170,690,1.5); chauveMU28(c,520+20*Math.sin(T),365,1.5,T,{}); chauveMU28(c,330+15*Math.sin(T*1.2),268,.75,T,{ph:2}); chauveMU28(c,900+15*Math.cos(T),400,.85,T,{ph:4});
      if(T>=m0('cinquante')) for(let k=0;k<50;k++) moustiqueMU28(c,425+(k%10)*62,495+Math.floor(k/10)*31,.95,T+k);
      et(m0('chauve-souris'),'1 chauve-souris :',300,65,50,BLEU,{maxW:560}); et(m0('cinquante'),'50 moustiques par heure',690,160,50,ORANGE,{maxW:700}); if(T>=m0('Merci')) et(m0('Merci'),'merci !',885,680,44,VERT); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,70,58,ORANGE); if(T>=mc('vingt-quatre')){ vol(24,8,112,215,119,125,.54); } et(mc('vingt-quatre'),'24 chauves-souris',XG,540,48,BLEU); fo([[mc('vingt-quatre')+.5,`24 × 50 = ?`]],XG,654,56,{coul:ROSE,lueur:1}); tab.maj(); return; }
    if(!enR){ vol(36,9,96,205,108,100,.48); et(q,'36 chauves-souris',245,70,50,BLEU,{maxW:430}); et(q,'50 moustiques chacune',775,70,50,ORANGE,{maxW:500}); fo([[mq('Combien'),`36 × 50 = ?`]],XG,642,66,{coul:ROSE,lueur:1}); tab.maj(); return; }
    const t3=mr('trois'), tm=mr('moitié'), t1=mr('mille',2); chauveMU28(c,XG-70,78,1,T,{ph:1}); ecrire(c,'× 36',XG+110,80,62);
    fo([[mr('Trente-six'),'36'],[mr('fois'),' × '],[mr('cent'),'100'],[t3,` = 3${NBSP}600`,ORANGE]],XG,215,80);
    if(T>=t3){ const x=178,y=300,w=700,h=84,u=entreE(T,tm,tm+.6); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); if(u>0){ c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x,y,w/2*u,h,12); c.fill(); } c.strokeStyle='#1c5d99'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,12); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); if(u>=.6) ecrire(c,T>=t1?`1${NBSP}800`:'la moitié',x+w/4,y+h/2+3,54,'#17303f'); }
    fo([[tm,`3${NBSP}600 ÷ 2`],[t1,` = 1${NBSP}800`,VERT]],XG,490,80,{lueur:T>=t1&&T<mr('ajoute')?1:0});
    et(mr('ajoute')-.2,'✗ A : 36 + 50',265,650,48,ROUGE); et(mr('multiplie')-.2,'✗ C : × 5, pas × 50',765,650,48,ROUGE,{maxW:520});
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Trente-six'); const phraseQ=[qd('Trente-six chauves-souris.')]; phraseQ[0][2]='36 chauves-souris.'; qd.jusque('Combien'); phraseQ.push(qd('Combien de moustiques'),qd(`mangent-elles${NBSP}?`));
  const rep=[phraseE(`3${NBSP}600 ÷ 2 = 1${NBSP}800`,[mr('trois'),mr('moitié'),mr('moitié'),mr('mille',2),mr('mille',2)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`36 chauves-souris,<br>50 moustiques${NBSP}?`,ardoiseMini([["36 × 50","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les chauves-souris",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["86","1 800","180"]),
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
