/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 09 : « Les pailles-en-queue » (micro fraction_quantite), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-fraction-quantite-short.json.
   À La Réunion, 32 pailles-en-queue, 3/4 sont des adultes : A 24, B 8, C 29 → A (32 ÷ 4 = 8 ; 3 × 8 = 24). À toi : combien de jeunes ?
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe EF09). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton ; gauche = x est le bord gauche ; barre = l'instant où un trait rouge la barre ; 6e élément d'une fraction = l'instant où son dénominateur est entouré */
function formuleEF09(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000,gauche=false,barre=1e9}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
  const large=(p,t)=>{ if(Array.isArray(p)){ c.font=`800 ${t*.84}px "Segoe UI"`; return Math.max(c.measureText(String(p[0])).width,c.measureText(String(p[1])).width)+t*.5; } c.font=`800 ${t}px "Segoe UI"`; return c.measureText(p).width; };
  let ws=parts.map(p=>large(p[1],taille)), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,maxW/(W+(fond?taille*.8:0)));
  if(k<1){ taille*=k; ws=parts.map(p=>large(p[1],taille)); W=ws.reduce((a,b)=>a+b,0); }
  const fr=parts.some(p=>Array.isArray(p[1])), w=W+taille*.8, h=taille*(fr?2.35:1.45); if(gauche) x+=W/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,taille*.4); c.fill(); }
  if(fond){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ const co=p[2]||coul;
      if(Array.isArray(p[1])){ const xm=xx+ws[i]/2, t=taille*.84; ecrire(c,String(p[1][0]),xm,y-t*.6,t,p[3]||co); ecrire(c,String(p[1][1]),xm,y+t*.68,t,p[4]||co);
        c.strokeStyle=co; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(xm-ws[i]/2+taille*.16,y); c.lineTo(xm+ws[i]/2-taille*.16,y); c.stroke();
        if(p[5]&&T>=p[5]){ c.strokeStyle='#4dabf7'; c.lineWidth=Math.max(5,taille*.08); c.beginPath(); c.arc(xm,y+t*.685,t*.57,0,7); c.stroke(); } }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  if(T>=barre){ const u=Math.min(1,(T-barre)/.4), a=x-w/2+10, b=y+h*.3; c.strokeStyle='#e03131'; c.lineWidth=Math.max(7,taille*.13); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(a+(w-20)*u,b-h*.6*u); c.stroke(); }
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqEF09(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* TI MARGO dessiné (même dessin que dans les films 30-34) : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; apres(c) : ce qu'il porte */
function margoEF09(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],baudrier=0,pieds=[[-22,0],[22,0]],apres=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Un PAILLE-EN-QUEUE en vol : oiseau blanc, bec jaune, deux brins de queue très longs et fins ; (x, y) = le corps, ≈ 150 px de long à s = 1 ; d = 1 vers la droite */
function pailleEF09(c,x,y,s,T,d=1,k=0){ const a=Math.sin(T*5+k)*.5; c.save(); c.translate(x,y+Math.sin(T*1.6+k)*5*s); c.scale(d*s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(-24,2); c.quadraticCurveTo(-70,-4,-112,14+6*Math.sin(T*2+k)); c.moveTo(-24,5); c.quadraticCurveTo(-66,8,-100,28+6*Math.sin(T*2+k)); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=3.4; c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=2.6; c.fillStyle='#e9ecef'; c.beginPath(); c.moveTo(6,-6); c.quadraticCurveTo(-6,-34-30*a,-40,-58-34*a); c.quadraticCurveTo(-30,-24-12*a,-16,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,0,29,13,-.08,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(27,-7,11,0,7); c.fill(); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(37,-10); c.lineTo(54,-5); c.lineTo(37,-2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(10,0); c.quadraticCurveTo(10,-30-34*a,-18,-66-44*a); c.quadraticCurveTo(-22,-26-14*a,-12,4); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-15,-56-38*a); c.lineTo(-17,-30-18*a); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(30,-9,2.6,0,7); c.fill(); c.restore(); }
/* La FALAISE au-dessus de la mer */
function falaiseEF09(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#1c7ed6'; c.fillRect(0,560,1056,160); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<12;k++){ const x=(k*137+T*12)%1120-40, y=584+(k*41)%120; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-8,x+38,y); c.stroke(); }
  c.fillStyle='#5c4a3d'; c.strokeStyle='#33271e'; c.lineWidth=5; c.beginPath(); c.moveTo(-20,740); c.lineTo(-20,380); c.lineTo(206,392); c.lineTo(250,440); c.lineTo(234,520); c.lineTo(276,600); c.lineTo(256,740); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#7a6555'; c.lineWidth=7; for(const [a,b,d,e] of [[30,470,90,620],[130,450,160,560],[200,470,190,640],[80,640,140,700]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); }
  c.fillStyle='#37b24d'; c.beginPath(); c.moveTo(-20,400); c.lineTo(-20,356); c.quadraticCurveTo(100,344,212,374); c.quadraticCurveTo(232,392,206,404); c.closePath(); c.fill(); }

FILMS['fraction-quantite']=function(outils){
  const NBSP='\u00A0', DUR={'00-accroche':11.88,'01-question':11.9,'01b-reponse':12.19,'02-commentaire':6.66,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:110px;font-size:54px!important;} 
    .frEF09{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;}
    .frEF09 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frEF09 span:last-child{padding-top:2px;}`; document.head.append(css);

  /* l'instant du k-ième mot dit dans chaque clip */
  const m00=(w,k=1)=>mot('00-accroche',w,k),
    m01=(w,k=1)=>mot('01-question',w,k),
    m01b=(w,k=1)=>mot('01b-reponse',w,k),
    m02=(w,k=1)=>mot('02-commentaire',w,k);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529';
  const et=(c,T,t,txt,x,y,taille,coul,o)=>etiqEF09(c,T,t,txt,x,y,taille,coul,o), fo=(c,T,parts,x,y,taille,o)=>formuleEF09(c,T,parts,x,y,taille,o);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const J4='#ffd43b';
  /* 32 oiseaux au-dessus de la mer : 8 colonnes × 4 rangs, un peu décalés ; n = combien sont là */
  const vol=(c,T,n)=>{ for(let k=0;k<n;k++){ const i=k%7, j=Math.floor(k/7); const x=k<28?330+i*108+(j%2)*34:420+(k-28)*140, y=170+j*92+((k*29)%22); pailleEF09(c,x,y,.6,T,1,k*1.7); } };
  const finTitre=m00('je')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<r||T>=com){ falaiseEF09(c,T); const co=T>=com;
      vol(c,T,T<q?Math.max(3,Math.floor(32*entreE(T,m00('compte'),m00('Trente-deux')+.4)+.001)):32);
      margoEF09(c,118,374,.92,{mains:[[4,-150],[56,-150]],apres:c=>{ c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=3; for(const [a,b] of [[-2,-196],[36,-195]]){ c.beginPath(); c.roundRect(a-10,b-13,44,26,8); c.fill(); c.stroke(); } c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(66,-204,10,18,4); c.fill(); }});
      if(T<q){ et(c,T,m00('Trente-deux'),'32 oiseaux',300,66,56,BLEU); fo(c,T,[[m00('trois'),[3,4],ORANGE],[m00('adultes'),' : des adultes']],740,647,50,{lueur:T>=m00('adultes')?1:0}); }
      else if(!co){ fo(c,T,[[q,[3,4],ORANGE],[q,' de 32']],180,74,56); et(c,T,m01('Combien'),`combien d'adultes${NBSP}?`,690,640,60,ROSE,{lueur:1}); }
      else { et(c,T,m02('toi'),`À toi${NBSP}!`,300,66,60,ORANGE); et(c,T,m02('jeunes'),`et combien de jeunes${NBSP}?`,670,640,58,ROSE,{lueur:1}); }
      tab.maj(); return; }
    /* la réponse : 4 parts de 8 oiseaux, on en prend 3 */
    ardoise(c); const n4=T>=m01b('par'), tp=m01b('Trois');
    for(let p=0;p<4;p++){ const x=22+p*256, l=p<3&&T>=tp+p*.2; c.fillStyle=l?'#4c6b2a':'#1864ab'; if(n4){ c.strokeStyle=l?J4:'#a5d8ff'; c.lineWidth=l?8:4; c.beginPath(); c.roundRect(x,26,244,268,20); c.fill(); c.stroke(); }
      for(let k=0;k<8;k++) pailleEF09(c,x+78+(k%2)*114,70+Math.floor(k/2)*64,.52,T,1,p*8+k); }
    fo(c,T,[[m01b('Trente-deux'),'32'],[m01b('divisé'),' ÷ '],[m01b('quatre'),'4',BLEU],[m01b('huit'),' = 8']],270,396,78); fo(c,T,[[m01b('Trois'),'3',ORANGE],[m01b('parts'),' × 8'],[m01b('vingt-quatre'),' = 24',VERT]],786,396,78,{lueur:T>=m01b('vingt-quatre')&&T<m01b('B')?1:0});
    et(c,T,m01b('B'),'✗ B : une seule part',528,536,54,ROUGE); et(c,T,m01b('C'),'✗ C : 32 − 3',528,642,54,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd(`Combien d'adultes${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:m01b('A')-r,
    phrase:phraseQ,pause:pauseQ,
    choix:[['24',m01('A')-q,m01('vingt-quatre')-q],['8',m01('B')-q,m01('huit')-q],['29',m01('C')-q,m01('vingt-neuf')-q]],
    tete:[[r+.1,'Réponse '],[m01b('A'),'A !']],reponse:[phraseE(`vingt-quatre adultes${NBSP}!`,[m01b('vingt-quatre'),m01b('adultes')])],suite:[] };

  poserMiniature(outils,q-.3,'Fraction<br>d’une quantité',ardoiseMini([['3 quarts','#ffd43b'],['de 32 ?']]));
  return { clips,FIN,titre:"Les pailles-en-queue",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
      else if(T<f){ T<m02('Réponds')?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
