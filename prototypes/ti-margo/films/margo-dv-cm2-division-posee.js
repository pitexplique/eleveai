/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 32 : « Le golf » (micro division_posee), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-posee-short.json.
   618 balles dans 3 seaux : 618 ÷ 3. A 206, B 26, C 615 → A (potence, le 0 du quotient en rouge) ; ✗ B le 0 oublié ; ✗ C 618 − 3. À toi : 6 seaux.
   Dessins propres à l'épisode (suffixe DV32). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV32(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV32(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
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
function potenceDV32(c,T,x,y,t0,{div,par,quot=[],restes=[],prises=[],extra=0,rangs=0,rougeV=1e9,largeQ=0}){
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
function margoDV32(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],baudrier=0,pieds=[[-22,0],[22,0]],apres=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une BALLE de golf */
function balleDV32(c,x,y,r=16){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; for(const [a,b] of [[-5,-4],[4,-6],[0,3],[7,3],[-7,5]]){ c.beginPath(); c.arc(x+a*r/16,y+b*r/16,1.9*r/16,0,7); c.fill(); } }
/* Un SEAU de practice, (x, yBas) */
function seauDV32(c,x,yBas,w,coul,bord){ const h=w*.95; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.arc(x,yBas-h,w*.46,Math.PI,0); c.stroke(); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x-w*.36,yBas); c.lineTo(x+w*.36,yBas); c.lineTo(x+w/2,yBas-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x,yBas-h,w/2,w*.11,0,0,7); c.fill(); c.stroke(); }
/* Le PRACTICE : ciel, arbres, gazon rayé, drapeaux */
function practiceDV32(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,300); for(let k=0;k<9;k++){ c.fillStyle=k%2?'#2f9e44':'#37b24d'; c.beginPath(); c.arc(k*138-14,246,74+(k%3)*10,0,7); c.fill(); }
  c.fillStyle='#74c365'; c.fillRect(0,250,1056,470); c.fillStyle='#82d173'; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(430+k*70,250); c.lineTo(465+k*70,250); c.lineTo(-60+k*330,720); c.lineTo(-230+k*330,720); c.closePath(); c.fill(); }
  for(const [x,y,h] of [[700,300,96],[930,330,116]]){ c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x+48,y-h+17); c.lineTo(x,y-h+34); c.closePath(); c.fill(); } }

FILMS['division-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.88, '01-question':16.09, '01b-reponse':16.88, '02-commentaire':4.58, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-posee'];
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
  const pile=[]; for(let j=0;j<11;j++) for(let i=0;i<20-j*1.7;i++) pile.push([(i-(20-j*1.7-1)/2)*25+(j%2)*5,-j*21]);
  const tas=(c,x,y,k=1)=>pile.forEach(p=>balleDV32(c,x+p[0]*k,y+p[1]*k,14.5*k));

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV32(c,T,t,txt,x,y,taille,coul,o);
    if(T>=r&&T<com){ /* la réponse : la potence, rang par rang */
      ardoise(c); const t6=mr('Six'), t1=mr('Une'), t18=mr('Dix-huit'), tf=mr('Deux',2);
      potenceDV32(c,T,315,150,112,{div:[r,'618'],par:[r,'3'],quot:[[mr('deux'),'2'],[mr('zéro'),'0',CRAIE.faux],[mr('six',2),'6']],largeQ:200,prises:[{a:0,b:0,t0:t6,t1:t1},{a:1,b:1,t0:t1,t1:t18},{a:1,b:2,t0:t18,t1:tf}]});
      formuleDV32(c,T,[[t6,'6 ÷ 3'],[mr('deux'),' = 2',VERT]],822,90,56);
      if(T>=t1) etiqDV32(c,T,t1,T>=mr('zéro')?['1 dizaine :','moins que 3 → 0']:['1 dizaine :','moins que 3'],830,224,50,BLEU,{maxW:400});
      formuleDV32(c,T,[[t18,'18 ÷ 3'],[mr('six',2),' = 6',VERT]],822,358,56);
      et(tf,'206 balles par seau',XG,490,66,VERT,{lueur:T<mr('oublie')?1:0});
      et(mr('oublie'),'✗ B : le 0 oublié',285,640,50,ROUGE,{maxW:480}); et(mr('soustrait')-.3,'✗ C : 618 − 3',800,640,50,ROUGE);
      tab.maj(); return; }
    practiceDV32(c);
    if(T<q){ margoDV32(c,215,640,2,{coiffe:'casquette',mains:[[-30,-84],[62,-112]],apres:x=>{ x.strokeStyle='#495057'; x.lineWidth=6; x.beginPath(); x.moveTo(62,-128); x.lineTo(84,-8); x.stroke(); x.fillStyle='#343a40'; x.beginPath(); x.ellipse(92,-5,17,8,0,0,7); x.fill(); x.fillStyle=VERT; x.beginPath(); x.arc(62,-112,9,0,7); x.fill(); }});
      tas(c,700,600,1.12); et(m0('golf')-.5,'le practice de golf',330,75,52,VERT); et(m0('six'),'618 balles',820,75,60,BLEU,{lueur:1}); tab.maj(); return; }
    const n=T>=com?6:3, t0=T>=com?mc('six'):mq('trois'), w=n===3?190:140;
    tas(c,XG,395,.98); if(T>=t0) for(let j=0;j<n;j++) seauDV32(c,XG+(j-(n-1)/2)*(n===3?290:170),602,w,['#4dabf7','#ff922b','#b197fc'][j%3],['#1864ab','#b35309','#6741d9'][j%3]);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,75,58,ORANGE); formuleDV32(c,T,[[mc('six'),'618 ÷ 6 = ?']],XG,665,60,{coul:ROSE,lueur:1}); tab.maj(); return; }
    et(q,'618 balles',T>=mq('trois')?300:XG,75,60,BLEU); et(mq('trois'),'3 seaux',770,75,60,ORANGE); formuleDV32(c,T,[[mq('Combien'),'618 ÷ 3 = ?']],XG,665,60,{coul:ROSE,lueur:1});
    tab.maj();
  }

  const rep=[phraseE('618 ÷ 3 = 206',[mr('Six'),mr('divisé'),mr('trois'),mr('Deux',2),mr('Deux',2)]),phraseE('206 balles par seau',[mr('Deux',2),mr('balles'),mr('balles'),mr('balles')])];
  poserMiniature(outils,q-.3,`618 balles,<br>3 seaux${NBSP}?`,ardoiseMini([['618 ÷ 3 = ?','#ffd43b'],['206, 26, 615 ?']]));
  const qd=dit('01-question'); qd(`Question${NBSP}!`);
  qd.jusque('autant'); const phraseQ=[qd('Autant dans chacun.'),qd(`Combien par seau${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'Le golf',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['206','26','615']),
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
