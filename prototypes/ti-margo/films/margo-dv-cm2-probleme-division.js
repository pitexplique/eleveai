/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 36 : « Les marmottes », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-probleme-division-short.json.
   180 jours de sommeil, 1 mois ≈ 30 jours : A 150, B 6, C 5 400 → B (180 ÷ 30 = 6 ; 30 × 6 = 180). À toi : un ours, 90 jours.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DV36).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV36(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV36(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoDV36(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une MARMOTTE debout, (x, yBas), ≈ 200 px à s = 1 */
function marmotteDV36(c,x,yBas,s,d=1,T=0){ c.save(); c.translate(x,yBas); c.scale(d*s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#4a2c12'; c.lineWidth=4; c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(-48,-16,34,13,-.35,0,7); c.fill(); c.stroke(); c.fillStyle='#b07c43'; c.beginPath(); c.ellipse(0,-66,46,66,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e8c48d'; c.beginPath(); c.ellipse(9,-58,27,46,0,0,7); c.fill(); c.fillStyle='#5c3a1c'; for(const a of [-18,22]){ c.beginPath(); c.ellipse(a,-5,20,9,0,0,7); c.fill(); } const h=Math.sin(T*1.6+x)*2; c.translate(0,h); c.fillStyle='#8a5a2b'; for(const a of [-30,18]){ c.beginPath(); c.arc(a,-170,11,0,7); c.fill(); c.stroke(); } c.fillStyle='#b07c43'; c.beginPath(); c.ellipse(0,-142,42,36,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e8d3b0'; c.beginPath(); c.ellipse(22,-130,24,18,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(38,-140,9,7,0,0,7); c.fill(); c.beginPath(); c.arc(6,-152,5.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(8,-154,2,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=2; c.fillStyle='#fff'; c.beginPath(); c.roundRect(26,-124,12,13,2); c.fill(); c.stroke(); c.beginPath(); c.moveTo(32,-124); c.lineTo(32,-111); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=13; c.beginPath(); c.moveTo(-20,-96); c.quadraticCurveTo(2,-70,20,-80); c.moveTo(32,-94); c.quadraticCurveTo(42,-72,28,-76); c.stroke(); c.restore(); }
/* Une MARMOTTE roulée en boule qui dort, (x, yBas), ≈ 190 px de large à s = 1 */
function dortDV36(c,x,yBas,s,T,{corps='#b07c43',clair='#e8c48d',bord='#4a2c12',z=1}={}){ const r=1+.03*Math.sin(T*1.7+x); c.save(); c.translate(x,yBas); c.scale(s,s*r); c.strokeStyle=bord; c.lineWidth=4; c.lineCap='round'; c.fillStyle=corps; c.beginPath(); c.ellipse(0,-55,96,56,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(38,-74,10,0,7); c.arc(76,-76,10,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(58,-42,42,34,.15,0,7); c.fill(); c.stroke(); c.fillStyle=clair; c.beginPath(); c.ellipse(76,-28,22,15,.15,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(92,-32,8,6,0,0,7); c.fill(); c.strokeStyle='#212529'; c.beginPath(); c.arc(56,-50,9,.15*Math.PI,.85*Math.PI); c.stroke(); c.strokeStyle=bord; c.beginPath(); c.arc(-30,-30,42,.6*Math.PI,1.25*Math.PI); c.stroke(); c.restore();
  if(z) for(let k=0;k<3;k++){ const u=(T*.28+k/3+x*.001)%1; c.globalAlpha=Math.sin(u*Math.PI); ecrire(c,'z',x+s*(84+u*40),yBas-s*(84+u*80),s*(24+u*26),'#fff'); c.globalAlpha=1; } }
/* Un CALENDRIER d'un mois, (x, y) = le centre, w ; haut = le texte du bandeau */
function moisDV36(c,x,y,w,{haut='1 mois',txt='30',bas='jours',lueur=0}={}){ const h=w*1.02; c.save(); c.translate(x,y); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-h/2-10,w+20,h+20,18); c.fill(); } c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,12); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h*.28,[12,12,0,0]); c.fill(); c.stroke(); ecrire(c,haut,0,-h*.35,w*.19,'#fff'); ecrire(c,txt,0,h*.07,w*.4,'#212529'); ecrire(c,bas,0,h*.36,w*.2,'#495057'); c.restore(); }
/* La COUPE : montagnes, sol à ySol, la terre et le terrier ; n = la neige (0 → 1) */
function coupeDV36(c,T,{ySol=300,n=0,cx=560,cy=525,rx=380,ry=125,xT=975}={}){ c.fillStyle=n>.5?'#c3d5e6':'#a5d8ff'; c.fillRect(0,0,1056,ySol+40); c.fillStyle=n>.5?'#e9f1f8':'#8fb7a0'; c.beginPath(); c.moveTo(0,ySol); c.lineTo(190,90); c.lineTo(370,250); c.lineTo(600,60); c.lineTo(800,240); c.lineTo(930,120); c.lineTo(1056,230); c.lineTo(1056,ySol+20); c.lineTo(0,ySol+20); c.fill(); if(n<=.5){ c.fillStyle='#fff'; for(const [a,b] of [[190,90],[600,60],[930,120]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a-34,b+40); c.lineTo(a-8,b+32); c.lineTo(a+10,b+46); c.lineTo(a+38,b+38); c.fill(); } }
  c.fillStyle='#8a5f3a'; c.fillRect(0,ySol,1056,720); c.fillStyle='#795131'; for(let k=0;k<26;k++){ c.beginPath(); c.ellipse((k*211)%1056,ySol+60+(k*97)%330,16,8,0,0,7); c.fill(); } c.strokeStyle='#4a2f1a'; c.lineWidth=70; c.lineCap='round'; c.beginPath(); c.moveTo(cx+rx*.8,cy-30); c.quadraticCurveTo(xT+10,ySol+120,xT,ySol-2); c.stroke(); c.fillStyle='#4a2f1a'; c.beginPath(); c.ellipse(cx,cy,rx,ry,0,0,7); c.fill(); c.strokeStyle='#e3b95c'; c.lineWidth=6; for(let k=0;k<46;k++){ const a=cx-rx*.72+k*rx*1.44/45, b=cy+ry*.55+((k*13)%5-2)*4; c.beginPath(); c.moveTo(a-22,b+((k*7)%9-4)); c.lineTo(a+22,b-((k*5)%9-4)); c.stroke(); }
  c.fillStyle='#69a84f'; c.beginPath(); c.moveTo(0,ySol-10); for(let a=0;a<=xT-55;a+=40) c.lineTo(a,ySol-10-(a/40%2)*5); c.lineTo(xT-40,ySol+24); c.lineTo(0,ySol+24); c.fill(); c.fillRect(xT+39,ySol-10,1060-xT,34); if(n>0){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-20,ySol-12-26*n,1100,26*n+20,14); c.fill(); for(let k=0;k<40;k++){ const a=(k*137+Math.sin(T+k)*20)%1056, b=(k*83+T*60)%(ySol-20); c.beginPath(); c.arc(a,b,3+k%3,0,7); c.fill(); } } }

FILMS['probleme-division']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.05,'01-question':16.225,'01b-reponse':13.975,'02-commentaire':7.99,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-division'];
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
  const finTitre=m0('Les')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV36(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV36(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ const tH=m0("l'hiver"), n=entreE(T,tH-.2,tH+.8), tD=m0('dorment'); coupeDV36(c,T,{n}); margoDV36(c,140,294,.92,{coiffe:'bonnet'}); if(T<tD) marmotteDV36(c,470,294,.95,1,T), marmotteDV36(c,700,294,.85,-1,T); else { const x=[315,560,795]; x.forEach((a,k)=>dortDV36(c,a,594,[1.05,1.2,1][k],T)); }
      if(T<tD) et(m0('marmottes'),'les marmottes',600,60,56,BLEU); else et(tD,T>=tH?"elles dorment tout l'hiver":'elles dorment',600,60,56,BLEU,{maxW:840}); if(T>=m0('cent')) et(m0('cent'),'environ 180 jours !',600,190,68,ROSE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ const t9=mc('quatre-vingt-dix'); c.fillStyle='#7b8794'; c.fillRect(0,0,1056,720); c.fillStyle='#5f6b76'; for(let k=0;k<14;k++){ c.beginPath(); c.ellipse((k*173)%1056,(k*131)%720,60,24,.2,0,7); c.fill(); } c.fillStyle='#343a40'; c.beginPath(); c.ellipse(XG,600,430,330,0,Math.PI,0); c.lineTo(958,720); c.lineTo(98,720); c.fill(); dortDV36(c,XG-20,550,1.85,T,{corps:'#7a4f2b',clair:'#b98a5b',bord:'#2b1a10'}); et(mc('toi'),`À toi${NBSP}!`,XG,62,58,ORANGE); et(mc('ours'),T>=t9?'un ours dort 90 jours':'un ours dort',XG,165,54,BLEU); if(T>=mc('Combien')) fo([[mc('Combien'),`90 jours = ? mois`]],XG,638,64,{coul:ROSE,lueur:1}); tab.maj(); return; }
    if(!enR){ coupeDV36(c,T,{n:1,cx:370,cy:480,rx:330,ry:110,xT:690}); dortDV36(c,230,545,1.1,T); dortDV36(c,490,545,1.25,T); const tm=mq('mois'); et(q,'180 jours de sommeil',XG,62,60,BLEU); if(T>=tm) moisDV36(c,880,480,220,{txt:T>=mq('trente')?'30':'?'}); et(mq('trente'),'1 mois ≈ 30 jours',XG,172,56,ORANGE); et(mq('Combien'),`combien de mois${NBSP}?`,XG,656,50,ROSE,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#8a5f3a'; c.fillRect(0,0,1056,720); c.fillStyle='#795131'; for(let k=0;k<30;k++){ c.beginPath(); c.ellipse((k*211)%1056,(k*97)%720,16,8,0,0,7); c.fill(); } c.fillStyle='#4a2f1a'; c.beginPath(); c.ellipse(215,518,185,78,0,0,7); c.fill(); dortDV36(c,205,578,.8,T);
    const t6=mr('Six'), tv=mr('trente',2), tT=mr('cent'); for(let k=0;k<6;k++) if(T>=tT+k*.28) moisDV36(c,108+k*168,222,146,{haut:'mois '+(k+1),lueur:T>=t6&&T<tv?1:0});
    fo([[tT,'180'],[tT+.3,' ÷ '],[mr('trente'),'30'],[t6,' = 6',VERT]],XG,68,74,{lueur:T>=t6&&T<tv?1:0}); fo([[tv,'30'],[mr('fois',2),' × '],[mr('six',2),'6'],[mr('cent',2),' = 180 ✔',VERT]],XG,374,66);
    et(mr('Six',3),'6 mois de sommeil !',738,515,52,ORANGE,{lueur:T<mr('soustrait')-.2?1:0}); et(mr('soustrait')-.2,'✗ A : 180 − 30',270,655,50,ROUGE); et(mr('multiplie')-.2,'✗ C : 180 × 30',790,655,50,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('1 mois ≈ 30 jours.',[mq('Un'),mq('mois'),mq('peu'),mq('trente'),mq('jours')])]; qd.jusque('Combien'); phraseQ.push(qd('Combien de mois'),qd(`dorment-elles${NBSP}?`));
  const rep=[phraseE('180 ÷ 30 = 6 mois',[mr('cent'),mr('cent'),mr('cent'),mr('Six'),mr('Six'),mr('mois')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`180 jours<br>de sommeil${NBSP}!`,ardoiseMini([["180 ÷ 30","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les marmottes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["150","6","5 400"]),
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
