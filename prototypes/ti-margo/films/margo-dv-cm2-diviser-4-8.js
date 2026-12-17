/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 38 : « Le poulpe », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-diviser-4-8-short.json.
   8 bras, 1 600 ventouses : A 200, B 1 592, C 400 → A (1 600 → 800 → 400 → 200 : trois moitiés). À toi : 2 000 ventouses.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DV38).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV38(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV38(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoDV38(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* La CHAÎNE des moitiés : items = [[t, '1 600'], …], une flèche « ÷ 2 » entre deux nombres ; (x, y) = le milieu, pas = l'écart */
function chaineDV38(c,T,items,x,y,taille,pas){ const n=items.length; items.forEach(([t,s],i)=>{ if(T<t) return; const a=x+(i-(n-1)/2)*pas; if(i){ const x0=a-pas+pas*.2, x1=a-pas*.16, yy=y-taille*.92; c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x0,yy); c.quadraticCurveTo((x0+x1)/2,yy-taille*.6,x1,yy); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x1+taille*.1,yy+taille*.17); c.lineTo(x1-taille*.24,yy+taille*.02); c.lineTo(x1+taille*.1,yy-taille*.24); c.closePath(); c.fill(); ecrire(c,'÷ 2',(x0+x1)/2,yy-taille*.68,taille*.62,'#ffd43b'); }
  etiqDV38(c,T,t,s,a,y,taille,i===n-1?'#2b8a3e':'#212529',{lueur:i===n-1?1:0}); }); }
/* Un POULPE : (x, y) = la base des bras, ≈ 720 px d'envergure à s = 1 ; vifs = le nombre de bras allumés (les autres pâlissent) */
function poulpeDV38(c,x,y,s,T,{vifs=8,coul='#ff922b',fonce='#b34700'}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const ordre=[3,4,2,5,1,6,0,7];
  for(let i=7;i>=0;i--){ const k=ordre[i], d=k-3.5, sg=Math.sign(d), o=Math.abs(d), w=Math.sin(T*1.3+k)*14, vif=k<vifs; const P=[[d*17,0],[d*62,60+o*4],[d*70+w,175-o*22],[d*98,160-o*34+w*.6]]; const pt=u=>{ const v=1-u; return [0,1].map(j=>v*v*v*P[0][j]+3*v*v*u*P[1][j]+3*v*u*u*P[2][j]+u*u*u*P[3][j]); };
    c.globalAlpha=1; for(const [e,kk] of [[5,vif?fonce:'#6b7b8c'],[0,vif?coul:'#a9b8c6']]){ c.fillStyle=kk; for(let u=0;u<=1.001;u+=.02){ const p=pt(u); c.beginPath(); c.arc(p[0],p[1],25-17*u+e,0,7); c.fill(); } }
    c.fillStyle=vif?'#ffe8cc':'#dbe4ec'; c.strokeStyle=vif?fonce:'#6b7b8c'; c.lineWidth=1.8; for(let j=0;j<9;j++){ const u=.2+j*.092, p=pt(u), r=(25-17*u)*.36; for(const q of [-.42,.42]){ c.beginPath(); c.arc(p[0]+q*(25-17*u)*1.0,p[1]+q*4,r,0,7); c.fill(); c.stroke(); } } }
  c.fillStyle=coul; c.strokeStyle=fonce; c.lineWidth=6; c.beginPath(); c.moveTo(-62,12); c.bezierCurveTo(-74,-40,-112,-80,-96,-150); c.bezierCurveTo(-80,-222,80,-222,96,-150); c.bezierCurveTo(112,-80,74,-40,62,12); c.quadraticCurveTo(0,40,-62,12); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(-44,-162,26,16,-.5,0,7); c.fill(); for(const a of [-31,31]){ c.fillStyle='#fff'; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.arc(a,-62,23,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(a+3,-60,11,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(a+7,-65,4,0,7); c.fill(); } c.strokeStyle='#7a2e00'; c.lineWidth=5; c.beginPath(); c.arc(0,-30,15,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Le FOND marin */
function merDV38(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#2f9ed1'); g.addColorStop(1,'#0b4f80'); c.fillStyle=g; c.fillRect(0,0,1056,720); c.fillStyle='#d8c08a'; c.beginPath(); c.moveTo(0,640); c.quadraticCurveTo(270,600,540,640); c.quadraticCurveTo(800,675,1056,625); c.lineTo(1056,720); c.lineTo(0,720); c.fill(); for(const [a,h,k] of [[30,150,'#e64980'],[1010,170,'#e64980'],[960,90,'#f783ac']]){ c.strokeStyle=k; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(a,670); c.lineTo(a,670-h); c.moveTo(a,670-h*.35); c.lineTo(a-26,670-h*.75); c.moveTo(a,670-h*.5); c.lineTo(a+26,670-h*.9); c.stroke(); } c.fillStyle='rgba(255,255,255,.5)'; for(let k=0;k<10;k++){ const u=(T*.08+k*.1)%1; c.beginPath(); c.arc(50+(k*313)%960,640-u*640,5+k%4*2,0,7); c.fill(); } }
/* Ti Margo, masque et tuba */
function plongeurDV38(c,x,yBas,s){ margoDV38(c,x,yBas,s); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; for(const [k,e] of [['#8a3a00',15],['#ffd43b',9]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(20,-146); c.quadraticCurveTo(-34,-138,-36,-190); c.lineTo(-38,-262); c.stroke(); } c.strokeStyle='#0b3a5c'; c.lineWidth=6; c.beginPath(); c.moveTo(-14,-196); c.lineTo(-34,-190); c.stroke(); c.fillStyle='rgba(190,235,255,.35)'; c.strokeStyle='#e03131'; c.lineWidth=8; c.beginPath(); c.roundRect(-17,-219,81,47,17); c.fill(); c.stroke(); c.restore(); }

FILMS['diviser-4-8']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.985,'01-question':13.71,'01b-reponse':11.76,'02-commentaire':7.72,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['diviser-4-8'];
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
  const finTitre=m0('Un')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV38(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV38(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    merDV38(c,T);
    if(T<q){ plongeurDV38(c,135,690,1.2); poulpeDV38(c,650,412,1.05,T); et(m0('poulpe'),'le poulpe',210,70,58,BLEU); et(m0('huit'),'8 bras',925,70,60,ORANGE,{maxW:220}); et(m0('mille'),T>=m0('ventouses')?`1${NBSP}600 ventouses`:`1${NBSP}600`,650,660,64,ROSE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,200,70,58,ORANGE); poulpeDV38(c,XG,385,1.02,T,{coul:'#e8590c',fonce:'#8a2c00'}); et(mc('géant'),'un poulpe géant',760,70,54,BLEU); if(T>=mc('deux')) fo([[mc('deux'),`2${NBSP}000 ventouses`],[mc('Combien'),' ÷ 8 = ?',ROSE]],XG,650,62,{lueur:1}); tab.maj(); return; }
    if(!enR){ poulpeDV38(c,XG,385,1.1,T); et(q,`1${NBSP}600 ventouses, 8 bras`,XG,70,58,BLEU); fo([[mq('Combien'),`1${NBSP}600 ÷ 8 = ?`]],XG,655,72,{coul:ROSE,lueur:1}); tab.maj(); return; }
    const a=mr('Huit'), b=mr('quatre'), d=mr('deux'), tX=mr('soustrait')-.25; poulpeDV38(c,XG,448,.9,T,{vifs:T>=d?1:T>=b?2:T>=a?4:8}); c.fillStyle='rgba(8,50,84,.62)'; c.fillRect(0,0,1056,212);
    chaineDV38(c,T,[[r,`1${NBSP}600`],[a,'800'],[b,'400'],[d,'200']],XG,155,64,262);
    if(T<tX){ if(T<mr('Deux',2)) et(mr('trois'),'trois moitiés',XG,655,62,ROSE); else et(mr('Deux',2),'200 ventouses par bras',XG,655,62,VERT,{lueur:1}); } et(tX,`✗ B : 1${NBSP}600 − 8`,255,660,46,ROUGE,{maxW:470}); et(mr("s'arrête")-.2,'✗ C : deux moitiés, ÷ 4',765,660,46,ROUGE,{maxW:530});
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Combien'); const phraseQ=[qd('Combien de ventouses'),qd(`sur un bras${NBSP}?`)];
  const rep=[phraseE(`1${NBSP}600 ÷ 8 = 200`,[r+.3,r+.3,mr('trois'),mr('Deux',2),mr('Deux',2)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`1 600 ventouses,<br>8 bras${NBSP}!`,ardoiseMini([["1 600 ÷ 8","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le poulpe",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["200","1 592","400"]),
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
