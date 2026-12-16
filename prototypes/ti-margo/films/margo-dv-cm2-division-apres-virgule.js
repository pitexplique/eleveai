/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 33 : « Les pandas » (micro division_decimale_posee), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-apres-virgule-short.json.
   9 kg de bambou pour 4 pandas : 9 ÷ 4. A 2,25, B 2, C 2,1 → A (potence : reste 1 = 10 dixièmes, reste 2 = 20 centièmes) ;
   ✗ B arrêté au reste ; ✗ C le reste écrit après la virgule. À toi : 2 pandas. Dessins propres à l'épisode (suffixe DV33) ; la potence est celle du 32.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV33(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV33(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* La POTENCE de la division posée (même dessin dans les épisodes 32, 33 et 34) : dividende à gauche, diviseur en haut à droite, quotient dessous.
   x = le trait vertical, y = le milieu de la ligne du dividende, t0 = la hauteur des chiffres ; extra = colonnes gardées après le dividende (dixièmes, centièmes) ;
   div, par = [instant, 'texte'] ; quot = [[instant, 'chiffre ou virgule', couleur?], …] ;
   restes = [{i: colonne, t, txt, d:{t, txt, src?}}] : le reste en petit et en rouge, puis le chiffre descendu à côté (src = il descend du dividende) ;
   prises = [{a, b, t0, t1, r?}] : les chiffres que l'on divise s'éclairent (r = la ligne de reste, sinon le dividende) ; rougeV = la virgule du dividende rougit. */
function potenceDV33(c,T,x,y,t0,{div,par,quot=[],restes=[],prises=[],extra=0,rangs=0,rougeV=1e9,largeQ=0}){
  const col=t0*.66, vir=t0*.34, esp=t0*.24, X=[], car=[...div[1]], tr=t0*.8, pas=t0*.98, yR=k=>y+pas*(k+1);
  const large=car.reduce((a,ch)=>a+(ch===','?vir:/\d/.test(ch)?col:esp),0); let xx=x-t0*.28-extra*col-large; const pos=[];
  car.forEach(ch=>{ const w=ch===','?vir:/\d/.test(ch)?col:esp; pos.push(xx+w/2); if(/\d/.test(ch)) X.push(xx+w/2); xx+=w; });
  for(let k=0;k<extra;k++) X.push(xx+col*(k+.5));
  for(const p of prises) if(T>=p.t0&&T<p.t1){ const yy=p.r==null?y:yR(p.r); c.fillStyle='rgba(255,212,59,.32)'; c.beginPath(); c.roundRect(X[p.a]-col*.52,yy-t0*.5,X[p.b]-X[p.a]+col*1.04,t0*1.0,t0*.16); c.fill(); }
  if(T>=div[0]) car.forEach((ch,i)=>{ if(ch===','&&T>=rougeV) ecrire(c,ch,pos[i],y,t0*1.15*Math.min(1.3,zoom(T,rougeV,.5)),CRAIE.faux); else ecrire(c,ch,pos[i],y,t0,CRAIE.blanc); });
  if(T<par[0]) return X;
  const wQ=Math.max(largeQ,quot.reduce((a,q)=>a+(q[1]===','?vir:col),0),par[1].length*col)+t0*.5;
  c.save(); c.strokeStyle=CRAIE.jaune; c.lineWidth=Math.max(5,t0*.065); c.lineCap='round'; c.beginPath(); c.moveTo(x,y-t0*.58); c.lineTo(x,Math.max(y+t0*1.75,rangs?yR(rangs-1)+t0*.45:0)); c.moveTo(x,y+t0*.62); c.lineTo(x+wQ,y+t0*.62); c.stroke(); c.restore();
  [...par[1]].forEach((ch,i)=>ecrire(c,ch,x+t0*.3+col*(i+.5),y,t0*Math.min(1.1,zoom(T,par[0],.4)),CRAIE.r0));
  let q=x+t0*.3; for(const [t,ch,coul] of quot){ const w=ch===','?vir:col; if(T>=t) ecrire(c,ch,q+w/2,y+t0*1.22,(ch===','?1.15:1)*t0*Math.min(1.3,zoom(T,t,.5)),coul||CRAIE.ok); q+=w; }
  restes.forEach((r,k)=>{ if(T>=r.t) ecrire(c,r.txt,X[r.i],yR(k),tr*Math.min(1.25,zoom(T,r.t,.5)),CRAIE.faux);
    if(r.d&&T>=r.d.t){ const u=entreE(T,r.d.t,r.d.t+.55), e=u*u*(3-2*u), y0=r.d.src?y:yR(k); ecrire(c,r.d.txt,X[r.i+1],y0+(yR(k)-y0)*e,r.d.src?t0+(tr-t0)*e:tr*Math.min(1.25,zoom(T,r.d.t,.5)),CRAIE.blanc); } });
  return X; }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : 'casquette' ou 'bonnet' */
function margoDV33(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],baudrier=0,pieds=[[-22,0],[22,0]],apres=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=baudrier?'#e8590c':(i?V:VF); c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); });
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  if(baudrier){ c.strokeStyle='#c92a2a'; c.lineWidth=9; c.beginPath(); c.moveTo(-32,-76); c.quadraticCurveTo(0,-66,33,-78); c.moveTo(-18,-70); c.lineTo(-12,-52); c.moveTo(18,-70); c.lineTo(14,-52); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(4,-70,7,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='casquette'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(16,-207,34,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(14,-213,62,10,5); c.fill(); c.stroke(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke();
  if(apres) apres(c); c.restore(); }
/* Un PANDA assis, de face : (x, yBas) ; ≈ 190 px à s = 1 ; tige = il mâche une tige de bambou */
function pandaDV33(c,x,yBas,s=1,T=0,tige=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.rotate(.02*Math.sin(T*2+x)); c.strokeStyle='#212529'; c.lineWidth=3.5; c.lineCap='round';
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-58,58,56,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(-44,-14,27,18,-.2,0,7); c.ellipse(44,-14,27,18,.2,0,7); c.fill(); c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-50,-14,12,9,0,0,7); c.ellipse(50,-14,12,9,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-40,-184,18,0,7); c.arc(40,-184,18,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-142,56,48,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-22,-146,14,18,.5,0,7); c.ellipse(22,-146,14,18,-.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-20,-148,6,0,7); c.arc(20,-148,6,0,7); c.fill(); c.fillStyle='#212529'; for(const d of [-19,19]){ c.beginPath(); c.arc(d,-147,3.4,0,7); c.fill(); } c.beginPath(); c.ellipse(0,-126,9,6,0,0,7); c.fill();
  c.lineWidth=3; c.beginPath(); c.arc(0,-118,9+1.5*Math.sin(T*8),.15*Math.PI,.85*Math.PI); c.stroke();
  if(tige){ c.strokeStyle='#5c940d'; c.lineWidth=10; c.beginPath(); c.moveTo(-58,-42); c.lineTo(34,-112); c.stroke(); c.strokeStyle='#82c91e'; c.lineWidth=6; c.stroke(); c.fillStyle='#66a80f'; for(const [a,b,r] of [[-50,-62,-.9],[-24,-84,-.9]]){ c.beginPath(); c.ellipse(a,b,17,6,r,0,7); c.fill(); } }
  c.strokeStyle='#212529'; c.lineWidth=20; c.beginPath(); c.moveTo(-46,-92); c.lineTo(-24,-62); c.moveTo(46,-92); c.lineTo(18,-70); c.stroke(); c.restore(); }
/* Une BOTTE de bambou liée, (x, y) = le milieu */
function botteDV33(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.12); c.lineCap='round'; for(let k=0;k<7;k++){ const yy=(k-3)*13; c.strokeStyle='#4c7a0a'; c.lineWidth=14; c.beginPath(); c.moveTo(-110+(k%3)*8,yy); c.lineTo(110-(k%2)*12,yy); c.stroke(); c.strokeStyle=k%2?'#94d82d':'#82c91e'; c.lineWidth=10; c.stroke(); c.strokeStyle='#4c7a0a'; c.lineWidth=2.5; for(const a of [-60,0,60]){ c.beginPath(); c.moveTo(a+(k%3)*7,yy-5); c.lineTo(a+(k%3)*7,yy+5); c.stroke(); } }
  c.fillStyle='#5c940d'; for(const [a,b,r] of [[112,-40,-.5],[122,-10,0],[112,26,.5],[94,-54,-.9]]){ c.beginPath(); c.ellipse(a,b,26,8,r,0,7); c.fill(); } c.strokeStyle='#e8590c'; c.lineWidth=11; c.beginPath(); c.moveTo(-34,-50); c.lineTo(-34,50); c.moveTo(36,-50); c.lineTo(36,50); c.stroke(); c.restore(); }
/* La FORÊT de bambous */
function foretDV33(c,T){ c.fillStyle='#e6fcd5'; c.fillRect(0,0,1056,720); for(let k=0;k<17;k++){ const x=14+k*65, w=16+(k%3)*6; c.fillStyle=['#8fce5a','#74b843','#a3d977'][k%3]; c.fillRect(x,0,w,480); c.fillStyle='rgba(43,94,16,.4)'; for(let y=40+(k%4)*24;y<480;y+=96) c.fillRect(x-2,y,w+4,5); c.fillStyle='#5fa52e'; c.beginPath(); c.ellipse(x+w+16,120+(k*71)%250,26,7,.5+.05*Math.sin(T+k),0,7); c.fill(); }
  c.fillStyle='#7bbf4f'; c.fillRect(0,470,1056,250); c.fillStyle='#8fce5a'; c.beginPath(); c.ellipse(300,475,420,26,0,0,7); c.ellipse(860,475,320,22,0,0,7); c.fill(); }

FILMS['division-apres-virgule']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.33, '01-question':15.37, '01b-reponse':20.5, '02-commentaire':5.12, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-apres-virgule'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', XG=528;
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0("J'apporte")-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV33(c,T,t,txt,x,y,taille,coul,o);
    if(T>=r&&T<com){ /* la réponse : la potence jusqu'aux centièmes */
      ardoise(c); const t9=mr('Neuf'), t10=mr('Dix'), t20=mr('Vingt'), tf=mr('Deux',4);
      potenceDV33(c,T,275,120,104,{div:[r,'9'],par:[r,'4'],extra:2,rangs:2,largeQ:235,quot:[[mr('deux'),'2'],[t10-.35,',',CRAIE.faux],[mr('deux',2),'2'],[mr('cinq'),'5']],
        restes:[{i:0,t:mr('un'),txt:'1',d:{t:t10,txt:'0'}},{i:1,t:mr('deux',3),txt:'2',d:{t:t20,txt:'0'}}],prises:[{a:0,b:0,t0:t9,t1:t10-.35},{a:0,b:1,t0:t10,t1:t20,r:0},{a:1,b:2,t0:t20,t1:tf,r:1}]});
      formuleDV33(c,T,[[t9,'9 ÷ 4'],[mr('deux'),' = 2, '],[mr('un'),'reste 1',ROUGE]],815,75,52,{maxW:430});
      formuleDV33(c,T,[[t10,'10 dixièmes ÷ 4']],815,178,46,{maxW:430}); formuleDV33(c,T,[[mr('deux',2),'= 2, '],[mr('deux',3),'reste 2',ROUGE]],815,262,52,{maxW:430});
      formuleDV33(c,T,[[t20,'20 centièmes ÷ 4']],815,365,46,{maxW:430}); formuleDV33(c,T,[[mr('cinq'),'= 5',VERT]],815,449,52,{maxW:430});
      et(tf,'2,25 kg',290,470,66,VERT,{lueur:T<mr("s'arrête")?1:0});
      et(mr("s'arrête"),['✗ B : arrêté','trop tôt'],270,630,46,ROUGE,{maxW:480}); et(mr('écrit'),['✗ C : le reste écrit','après la virgule'],775,630,46,ROUGE,{maxW:500});
      tab.maj(); return; }
    foretDV33(c,T);
    if(T>=com){ for(const x of [330,726]) pandaDV33(c,x,590,1.5,T); et(mc('toi'),`À toi${NBSP}!`,XG,75,58,ORANGE); et(mc('deux'),'2 pandas',XG,180,56,BLEU); formuleDV33(c,T,[[mc('deux'),'9 kg ÷ 2 = ?']],XG,660,62,{coul:ROSE,lueur:1}); tab.maj(); return; }
    for(let j=0;j<4;j++) pandaDV33(c,130+j*(T<q?190:265),T<q?470:555,T<q?1:1.22,T);
    if(T<q){ margoDV33(c,930,690,1.75,{mains:[[-62,-112],[-30,-96]]}); botteDV33(c,740,545,1.05);
      et(m0('neuf'),'9 kg de bambou',300,630,58,VERT,{lueur:1}); et(m0('quatre'),'4 pandas',420,80,58,BLEU); tab.maj(); return; }
    botteDV33(c,XG,185,.95); et(mq('même'),'la même part',225,80,50,ORANGE); et(q,'9 kg',880,80,60,VERT);
    formuleDV33(c,T,[[mq('Combien'),'9 ÷ 4 = ?']],XG,655,64,{coul:ROSE,lueur:1});
    tab.maj();
  }

  const rep=[phraseE('9 ÷ 4 = 2,25',[mr('Neuf'),mr('divisé'),mr('quatre'),mr('Deux',4),mr('Deux',4)]),phraseE('2,25 kg par panda',[mr('Deux',4),mr('kilos'),mr('kilos'),mr('kilos')])];
  poserMiniature(outils,q-.3,`9 kg de bambou,<br>4 pandas${NBSP}?`,ardoiseMini([['9 ÷ 4 = ?','#ffd43b'],['2,25 ou 2,1 ?']]));
  const qd=dit('01-question'); qd(`Question${NBSP}!`);
  qd.jusque('Combien'); const phraseQ=[qd('Combien de kilos'),qd(`par panda${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'Les pandas',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['2,25','2','2,1']),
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
