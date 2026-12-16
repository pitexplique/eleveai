/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 11 : « La fourmi » (micro decimal_fraction), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-fraction-decimale-short.json.
   Une fourmi sur la règle : 7 mm = 7/10 cm. A 0,07, B 0,7, C 0,007 → B (sur 10 : un seul chiffre après la virgule).
   ✗ A 7/100 ; ✗ C 7/1000. À toi : 5/10 cm.
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND11).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND11(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND11(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND11(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND11(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND11(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND11(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND11(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND11(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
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
/* La RÈGLE agrandie : le centimètre de 0 à 1, en 10 millimètres ; (x, y) = le 0, en haut ; L = un centimètre à l'écran */
function regleND11(c,x,y,L){ c.fillStyle='#ffe8a3'; c.strokeStyle='#8a5a1d'; c.lineWidth=5; c.beginPath(); c.roundRect(x-60,y,L+120,130,10); c.fill(); c.stroke(); c.strokeStyle='#5c3d0a'; for(let k=0;k<=10;k++){ c.lineWidth=k%10?4:7; c.beginPath(); c.moveTo(x+k*L/10,y+2); c.lineTo(x+k*L/10,y+(k%10?k===5?46:32:58)); c.stroke(); } ecrire(c,'0',x,y+92,52,'#5c3d0a'); ecrire(c,'1 cm',x+L-22,y+92,52,'#5c3d0a'); }
/* Une FOURMI de profil (tête à droite) : de x0 à x0 + L, les pattes posées en yBas */
function fourmiND11(c,x0,yBas,L,T){ const s=L/300; c.save(); c.translate(x0,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#3b1d10'; c.lineWidth=7; for(let k=0;k<3;k++) for(const g of [0,1]){ const a=Math.sin(T*7+k*2+g*3)*8, px=150+k*22, bx=100+k*52+g*14+a; c.globalAlpha=g?1:.65; c.beginPath(); c.moveTo(px,-58); c.lineTo((px+bx)/2+(k-1)*14,-86); c.lineTo(bx,0); c.stroke(); } c.globalAlpha=1;
  c.fillStyle='#7a3b1e'; c.strokeStyle='#3b1d10'; c.lineWidth=5; c.beginPath(); c.ellipse(62,-62,62,40,-.08,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(133,-58,12,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(174,-64,36,24,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(240,-76,36,30,.1,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(48,-78,30,11,-.15,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(252,-84,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(255,-84,6,0,7); c.fill(); c.strokeStyle='#3b1d10'; c.lineWidth=5; c.beginPath(); c.arc(252,-66,12,.1*Math.PI,.7*Math.PI); c.stroke(); for(const k of [0,1]){ const b=Math.sin(T*4+k)*5; c.beginPath(); c.moveTo(246+k*10,-102); c.quadraticCurveTo(250+k*14,-142+b,274+k*18,-138+b); c.stroke(); } c.restore(); }
/* L'herbe : ciel clair, brins qui bougent à peine */
function herbeND11(c,T){ c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,470,1056,250); c.lineCap='round'; for(let k=0;k<44;k++){ const x=k*25+((k*37)%13), h=90+(k*53)%130, b=Math.sin(T*1.5+k)*7; c.strokeStyle=['#2f9e44','#40c057','#37b24d'][k%3]; c.lineWidth=11; c.beginPath(); c.moveTo(x,500); c.quadraticCurveTo(x+4,500-h*.6,x+b+(k%2?20:-16),500-h); c.stroke(); } }

FILMS['fraction-decimale']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.925, '01-question':16.835, '01b-reponse':12.115, '02-commentaire':9.47, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-decimale'];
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
  const finTitre=m0('Une')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND11(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND11(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : sur 10, un seul chiffre après la virgule */
      ardoise(c); const tz=mr('Zéro'), ts=mr('sept'), t1=mr('un'), tA=R('A'), tC=R('C');
      tableauND11(c,T,528,215,225,['u','di','ce','mi'],[[tz,'0',0],[ts,'7',1]],{tE:46,tV:mr('virgule'),lu:{di:T>=t1&&T<tA}});
      li([[r,['7','10'],ORANGE],[r,' cm'],[tz,' = '],[tz,'0,7',VERT],[tz,' cm']],528,425,88,{lueur:T>=ts&&T<tA?1:0});
      li([[tA,'✗ A : '],[mr('centièmes'),['7','100']]],270,618,62,{coul:ROUGE}); li([[tC,'✗ C : '],[mr('millièmes'),['7','1000']]],780,618,62,{coul:ROUGE});
      tab.maj(); return; }
    herbeND11(c,T); const L=820, x0=118, y0=545;
    regleND11(c,x0,y0,L);
    if(T<q){ const u=entreE(T,m0('marche')-.3,m0('mesure')), x=x0-700*(1-u); fourmiND11(c,x,y0,L*.7,u<1?T:0);
      et(m0('fourmi'),'une fourmi',225,58,56,ROUGE); li([[m0('sept'),`7${NBSP}mm`,BLEU],[m0('sept',2),' = '],[m0('sept',2),['7','10'],ORANGE],[m0('centimètre'),' cm']],680,205,78,{lueur:1}); tab.maj(); return; }
    if(T>=com){ if(T>=mc('autre')) fourmiND11(c,x0,y0,L*.5,0); et(mc('toi'),`À toi${NBSP}!`,190,85,62,ORANGE); li([[mc('cinq'),['5','10'],BLEU],[mc('centimètre'),' cm'],[mc('Écris-le'),' = ?',ROSE]],630,190,96,{lueur:1}); tab.maj(); return; }
    fourmiND11(c,x0,y0,L*.7,0); li([[mq('Sept'),['7','10'],ORANGE],[mq('centimètre'),' cm'],[mq('nombre'),' = ?',ROSE]],528,170,104,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('7 dixièmes de cm,',mq('Sept'),mq('dixièmes'),mq('de'),mq('centimètre')),ph(`en décimal${NBSP}?`,mq('nombre'),mq('décimal'))], choix=['0,07','0,7','0,007'];
  const rep=[ph('sur 10 : 1 chiffre',mr('Sur'),mr('dix'),mr('un'),mr('un'),mr('chiffre')),ph('après la virgule',mr('après'),mr('la'),mr('virgule'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`7/10 cm<br>= 0,7 ou 0,07${NBSP}?`,ardoiseMini([["7 mm","#ffd43b"],["= ? cm"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La fourmi",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
