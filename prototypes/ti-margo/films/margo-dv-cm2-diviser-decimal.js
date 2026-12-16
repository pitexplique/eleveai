/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 34 : « Le biathlon » (micro division_decimale_dividende), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-diviser-decimal-short.json.
   12,5 km en 5 tours : 12,5 ÷ 5. A 25, B 2,5, C 7,5 → B (12 ÷ 5 = 2 reste 2, virgule, 25 dixièmes ÷ 5 = 5) ; ✗ A virgule oubliée ; ✗ C 12,5 − 5.
   À toi : 2 tours. Dessins propres à l'épisode (suffixe DV34) ; la potence est celle du 32. Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV34(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV34(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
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
function potenceDV34(c,T,x,y,t0,{div,par,quot=[],restes=[],prises=[],extra=0,rangs=0,rougeV=1e9,largeQ=0}){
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
function margoDV34(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],baudrier=0,pieds=[[-22,0],[22,0]],apres=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* La PISTE de neige : ciel, montagnes, sapins, les cinq cibles du pas de tir */
function pisteDV34(c,T){ c.fillStyle='#c5e4fb'; c.fillRect(0,0,1056,360); c.fillStyle='#e7f5ff'; c.strokeStyle='#a5c8e4'; c.lineWidth=4; for(const [x,h,w] of [[170,240,300],[520,300,380],[900,230,320]]){ c.beginPath(); c.moveTo(x-w/2,372); c.lineTo(x,372-h); c.lineTo(x+w/2,372); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.fillRect(0,350,1056,370); for(const [x,y,s] of [[50,400,.9],[330,386,.7],[990,400,.9]]) sapinE(c,x,y,s);
  c.strokeStyle='#c5d9ea'; c.lineWidth=6; for(const y of [606,632]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y-14); c.stroke(); } neigeE(c,T,1056,720,24); }
function ciblesDV34(c,x,y){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-170,y-40,340,80,10); c.fill(); c.stroke(); for(let k=0;k<5;k++){ c.fillStyle='#212529'; c.beginPath(); c.arc(x-128+k*64,y,23,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x-128+k*64,y,6,0,7); c.fill(); } c.fillStyle='#495057'; c.fillRect(x-140,y+42,10,50); c.fillRect(x+130,y+42,10,50); }
/* Ti Margo à skis de fond, bâtons et carabine dans le dos */
function skieurDV34(c,x,y,s,T){ const a=Math.sin(T*4)*14; c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#5c3a1e'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-52,-168); c.lineTo(-18,-62); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.moveTo(-70,-222); c.lineTo(-50,-164); c.stroke(); c.restore();
  margoDV34(c,x,y,s,{coiffe:'bonnet',mains:[[-46+a,-96],[62-a,-104]],pieds:[[-30+a*.5,0],[28-a*.5,0]]});
  c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#e8590c'; c.lineWidth=7; for(const [p,q] of [[-30+a*.5,0],[28-a*.5,5]]){ c.beginPath(); c.moveTo(p-66,q+4); c.lineTo(p+72,q+4); c.quadraticCurveTo(p+88,q+3,p+90,q-9); c.stroke(); } c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-46+a,-104); c.lineTo(-80+a,2); c.moveTo(62-a,-112); c.lineTo(40-a,2); c.stroke(); c.restore(); }
/* La BOUCLE de la course vue de haut : n tours égaux côte à côte, le j-ième s'éclaire */
function toursDV34(c,x,y,n,dx,r,lu=-1){ for(let j=0;j<n;j++){ const xx=x+(j-(n-1)/2)*dx; c.strokeStyle=j===lu?'#f59f00':'#1c7ed6'; c.lineWidth=15; c.beginPath(); c.ellipse(xx,y,r,r*.62,0,0,7); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=3; c.setLineDash([10,10]); c.beginPath(); c.ellipse(xx,y,r,r*.62,0,0,7); c.stroke(); c.setLineDash([]); c.fillStyle='#e03131'; c.fillRect(xx-3,y-r*.62-44,5,44); c.beginPath(); c.moveTo(xx+2,y-r*.62-44); c.lineTo(xx+30,y-r*.62-33); c.lineTo(xx+2,y-r*.62-22); c.closePath(); c.fill(); } }

FILMS['diviser-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.65, '01-question':14.3, '01b-reponse':17.05, '02-commentaire':6.07, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['diviser-decimal'];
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
  const finTitre=m0('Au')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV34(c,T,t,txt,x,y,taille,coul,o);
    if(T>=r&&T<com){ /* la réponse : la potence, la virgule passe au quotient */
      ardoise(c); const t12=mr('Douze'), tV=mr('Virgule'), t25=mr('Vingt-cinq'), tf=mr('Deux',3);
      potenceDV34(c,T,335,135,108,{div:[r,'12,5'],par:[r,'5'],rangs:1,largeQ:170,rougeV:tV,quot:[[mr('deux'),'2'],[tV,',',CRAIE.faux],[mr('cinq',3),'5']],restes:[{i:1,t:mr('deux',2),txt:'2',d:{t:t25-.3,txt:'5',src:1}}],
        prises:[{a:0,b:1,t0:t12,t1:tV},{a:1,b:2,t0:t25,t1:tf,r:0}]});
      formuleDV34(c,T,[[t12,'12 ÷ 5'],[mr('deux'),' = 2, '],[mr('deux',2),'reste 2',ROUGE]],815,90,54,{maxW:430});
      et(tV,['la virgule','au quotient'],815,218,50,ROUGE,{maxW:430});
      formuleDV34(c,T,[[t25,'25 dixièmes ÷ 5'],[mr('cinq',3),' = 5',VERT]],815,346,54,{maxW:430});
      et(tf,'2,5 km par tour',XG,480,70,VERT,{lueur:T<mr('oublie')?1:0});
      et(mr('oublie'),'✗ A : virgule oubliée',280,635,48,ROUGE,{maxW:490}); et(mr('soustrait')-.3,'✗ C : 12,5 − 5',805,635,48,ROUGE);
      tab.maj(); return; }
    pisteDV34(c,T);
    if(T<q){ ciblesDV34(c,770,330); skieurDV34(c,330+40*Math.sin(T*.7),650,1.75,T); et(m0('ski'),'du ski',170,80,54,BLEU); et(m0('tir'),'et du tir',800,205,54,ORANGE);
      et(m0('cinq')-.1,'12,5 km',760,470,62,VERT,{lueur:1}); et(m0('cinq',2),'en 5 tours égaux',800,580,50,ROSE); tab.maj(); return; }
    if(T>=com){ if(T>=mc('deux')-.3) toursDV34(c,XG,440,2,390,150); et(mc('toi'),`À toi${NBSP}!`,XG,75,58,ORANGE); et(mc('deux'),'12,5 km en 2 tours',XG,195,58,BLEU); formuleDV34(c,T,[[mc('deux')+.3,'12,5 ÷ 2 = ?']],XG,655,62,{coul:ROSE,lueur:1}); tab.maj(); return; }
    toursDV34(c,XG,420,5,200,78,T>=mq('tour')?0:-1); et(q,'12,5 km en 5 tours',XG,80,60,BLEU); et(mq('tour'),'?',128,420,60,ROSE); formuleDV34(c,T,[[mq('Combien'),'12,5 ÷ 5 = ?']],XG,640,66,{coul:ROSE,lueur:1});
    tab.maj();
  }

  const rep=[phraseE('12,5 ÷ 5 = 2,5',[mr('Douze'),mr('divisé'),mr('cinq'),mr('Deux',3),mr('Deux',3)]),phraseE('2,5 km par tour',[mr('Deux',3),mr('kilomètres'),mr('kilomètres'),mr('kilomètres')])];
  poserMiniature(outils,q-.3,`12,5 km<br>en 5 tours${NBSP}?`,ardoiseMini([['12,5 ÷ 5 = ?','#ffd43b'],['25 ou 2,5 ?']]));
  const qd=dit('01-question'); qd(`Question${NBSP}!`);
  const phraseQ=[qd('Combien de kilomètres'),qd(`mesure un tour${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'Le biathlon',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['25','2,5','7,5']),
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
