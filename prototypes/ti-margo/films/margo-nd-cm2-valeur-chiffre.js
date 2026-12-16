/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 16 : « Le patinage de vitesse », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-valeur-chiffre-short.json.
   34,08 s : que vaut le 8 ? A 8 dixièmes, B 8 centièmes, C 8 unités → B (0 aux dixièmes, 8 aux centièmes).
   ✗ A le 0 oublié ; ✗ C après la virgule. À toi : et le 3 ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND16).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND16(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND16(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND16(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND16(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND16(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND16(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND16(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND16(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
  const N={c:'centaines',d:'dizaines',u:'unités',di:'dixièmes',ce:'centièmes',mi:'millièmes'}, K={c:'#faa2c1',d:'#ffc078',u:'#74c0fc',di:'#63e6be',ce:'#e599f7',mi:'#ffe066'};
  const n=rangs.length, h=Math.min(w*1.12,190), x0=x-n*w/2, X=i=>x0+w*(i+.5); c.save(); c.font='800 100px "Segoe UI"'; const tM=w*90/Math.max(...rangs.map(r=>c.measureText(N[r]).width)); if(tM<tE&&tM>=tE*.8) tE=tM; c.font=`800 ${tE}px "Segoe UI"`;
  const etages=Math.max(...rangs.map(r=>c.measureText(N[r]).width))>w*.92?2:1, hE=tE*1.4, haut=y-h/2-hE*etages; c.restore();
  const yN=i=>etages===2&&i%2?y-h/2-hE*1.52:y-h/2-hE*.5, iu=rangs.indexOf('u'); c.save(); c.font=`800 ${tE}px "Segoe UI"`;
  rangs.forEach((r,i)=>{ c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0+i*w,y-h/2,w,h); if(lu[r]){ const lg=c.measureText(N[r]).width+16; c.fillStyle='rgba(255,212,59,.34)'; c.fillRect(x0+i*w,y-h/2,w,h); c.beginPath(); c.roundRect(X(i)-lg/2,yN(i)-tE*.62,lg,tE*1.2,9); c.fill(); } }); c.restore();
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y-h/2,n*w,h); c.lineWidth=3.5; c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2); c.lineTo(x0+i*w,i===iu+1&&T>=tV?y+h*.1:y+h/2); } c.stroke();
  if(etages===2){ c.lineWidth=3; rangs.forEach((r,i)=>{ if(i%2){ c.strokeStyle=K[r]; c.beginPath(); c.moveTo(X(i),y-h/2-hE*.98); c.lineTo(X(i),y-h/2-5); c.stroke(); } }); }
  rangs.forEach((r,i)=>ecrire(c,N[r],X(i),yN(i),tE,K[r]));
  const td=Math.min(w*.86,h*.84); for(const [t,s,i,v,t0,t1,coul] of chif) if(T>=t){ const q=v==null?0:entreE(T,t0,t1), e=q*q*(3-2*q), xx=X(i)+(v==null?0:(X(v)-X(i))*e); ecrire(c,s,xx,y+h*.03-Math.sin(e*Math.PI)*h*.1,td*Math.min(1.12,zoom(T,t,.4)),coul||K[rangs[i]]); }
  if(T>=tV){ const xv=x0+(iu+1)*w; ecrire(c,',',xv,y+h*.06,td*1.15*Math.min(1.2,zoom(T,tV,.4)),'#ff6b6b'); }
  return {X,haut,bas:y+h/2}; }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : casque (sa couleur) ou 'bandeau' ; maillot = sa couleur */
function margoND16(c,x,yBas,s,{coiffe=null,maillot=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); });
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-35,-138,69,70,18); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=7; c.beginPath(); c.moveTo(-31,-100); c.lineTo(30,-100); c.stroke(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bandeau'){ c.strokeStyle='#e03131'; c.lineWidth=10; c.beginPath(); c.moveTo(-26,-180); c.quadraticCurveTo(16,-192,58,-178); c.stroke(); }
  else if(coiffe){ c.fillStyle=coiffe; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-32,-204); c.quadraticCurveTo(-30,-254,18,-254); c.quadraticCurveTo(66,-252,66,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const dx of [-10,18,44]){ c.beginPath(); c.moveTo(dx,-242); c.lineTo(dx+4,-212); c.stroke(); } }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); c.restore(); }
/* L'ANNEAU de glace, ses tribunes et sa ligne d'arrivée */
function anneauND16(c){ c.fillStyle='#364fc7'; c.fillRect(0,0,1056,250); for(let j=0;j<4;j++) for(let k=0;k<30;k++){ c.fillStyle=['#e03131','#74c0fc','#fcc419','#f8f9fa','#8ce99a'][(k*7+j*3)%5]; c.globalAlpha=.7; c.beginPath(); c.arc(18+k*36+(j%2)*16,60+j*44,12,0,7); c.fill(); } c.globalAlpha=1; c.fillStyle='#f8f9fa'; c.fillRect(0,232,1056,60); c.fillStyle='#1c7ed6'; c.fillRect(0,250,1056,14);
  c.fillStyle='#dff3ff'; c.fillRect(0,292,1056,428); c.strokeStyle='#4dabf7'; c.lineWidth=7; c.beginPath(); c.moveTo(0,400); c.lineTo(1056,400); c.moveTo(0,660); c.lineTo(1056,660); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(760,292); c.lineTo(784,292); c.lineTo(884,720); c.lineTo(848,720); c.closePath(); c.fill(); }
/* La PATINEUSE en combinaison, penchée, qui glisse vers la droite : (x, yBas) = le patin d'appui */
function patineuseND16(c,x,yBas,s,T){ const b=Math.sin(T*3.2); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const m=(l,w,k)=>{ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...l[0]); for(const p of l.slice(1)) c.lineTo(...p); c.stroke(); };
  m([[-30,-96],[-92,-62+b*8],[-158,-34+b*12]],25,'#c2255c'); m([[-180,-18+b*12],[-128,-20+b*12]],6,'#495057'); m([[34,-156],[-24,-166-b*8],[-62,-140-b*8]],17,'#c2255c'); m([[-30,-100],[26,-70],[4,-16]],27,'#e64980'); m([[-26,-4],[44,-4]],6,'#495057'); m([[-30,-108],[46,-160]],46,'#e64980'); m([[-22,-98],[50,-148]],8,'#fff'); m([[44,-152],[72,-102],[104,-112+b*8]],17,'#e64980');
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(92,-180,27,0,7); c.fill(); c.fillStyle='#e64980'; c.beginPath(); c.arc(90,-183,30,.75*Math.PI,1.86*Math.PI); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(98,-192,24,10,5); c.fill(); c.restore(); }
/* Un BONNET de laine à pompon : (x, y) = le bas du bonnet, s */
function bonnetND16(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#7d1a1a'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,0); c.quadraticCurveTo(-38,-58,0,-60); c.quadraticCurveTo(38,-58,40,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-47,-12,94,20,9); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-66,14,0,7); c.fill(); c.stroke(); c.restore(); }
/* Le CHRONO : un afficheur noir, (x, y) = le centre ; c8 = la couleur du 8 */
function afficheurND16(c,T,x,y,w,h,t,taille,c8='#8ce99a'){ c.fillStyle='#343a40'; c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,24); c.fill(); c.stroke(); c.fillStyle='#0b1a10'; c.beginPath(); c.roundRect(x-w/2+18,y-h/2+18,w-36,h-36,14); c.fill(); if(T<t) return;
  const a='34,0', b='8', d='\u00a0s', W=k=>texteVND16(c,k,0,0,taille,'','',false); let xx=x-(W(a)+W(b)+W(d))/2; texteVND16(c,a,xx,y+4,taille,'#8ce99a','#ff6b6b'); xx+=W(a); texteVND16(c,b,xx,y+4,taille,c8); xx+=W(b); texteVND16(c,d,xx,y+4,taille,'#8ce99a'); }

FILMS['valeur-chiffre']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.545,'01-question':12.925,'01b-reponse':10.775,'02-commentaire':5.815,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['valeur-chiffre'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Sur')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND16(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND16(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ ardoise(c); const z=mr('Zéro'), h=mr('huit'), h2=mr('huit',2), a=R('A'), d=R('C');
      tableauND16(c,T,528,245,220,['d','u','di','ce'],[[r,'3',0],[r,'4',1],[r,'0',2],[r,'8',3]],{tE:48,lu:{di:(T>=z&&T<h)||(T>=a&&T<d),ce:T>=h&&T<a}});
      li([[h2,'le 8 → '],[h2,'8 centièmes',VERT]],528,428,84,{maxW:1000,lueur:T<a?1:0}); et(a,'✗ A : le 0 oublié',528,552,56,ROUGE); et(d,`✗ C : après la virgule${NBSP}!`,528,655,56,ROUGE); tab.maj(); return; }
    anneauND16(c);
    if(T<q){ patineuseND16(c,-120+Math.min(1,(T-acc)/(m0('secondes')-acc))*700,620,1.35,T); afficheurND16(c,T,360,135,620,190,m0('trente-quatre'),128); margoND16(c,960,690,1.15,{maillot:'#1c7ed6',mains:[[-40,-104],[40,-94]]}); bonnetND16(c,978,442,1.15); c.fillStyle='#343a40'; c.beginPath(); c.arc(912,566,24,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(912,566,17,0,7); c.fill(); et(m0('patineuse'),'la patineuse',862,130,48,ROSE); tab.maj(); return; }
    patineuseND16(c,225+15*Math.sin(T*.7),668,1.05,T);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,160,75,62,ORANGE); afficheurND16(c,T,528,268,820,225,com,160); et(mc('trois'),`et le 3${NBSP}?`,780,540,84,ROSE,{lueur:1}); tab.maj(); return; }
    afficheurND16(c,T,528,200,860,260,q,180,T>=mq('huit')?'#ffd43b':'#8ce99a'); et(mq('huit'),`que vaut le 8${NBSP}?`,740,540,72,ROSE,{lueur:1,maxW:590}); tab.maj();
  }

  const phraseQ=[ph('Dans 34,08, que vaut',mq('Que'),mq('Que'),mq('Que'),mq('vaut')),ph(`le chiffre 8${NBSP}?`,mq('le'),mq('chiffre'),mq('huit'))], choix=['8 dixièmes','8 centièmes','8 unités'];
  const rep=[ph('Le 8 est au rang',mr('huit')),ph('des centièmes.',mr('centièmes'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`34,08 s :<br>que vaut<br>le 8 ?`,ardoiseMini([["8 dixièmes ?","#ffd43b"],["8 centièmes ?"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le patinage de vitesse",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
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
