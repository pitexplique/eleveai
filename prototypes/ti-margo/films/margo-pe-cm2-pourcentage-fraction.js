/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — SHORT 67 : « L'iceberg » (micro pourcentage_fraction_decimal), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-fraction-short.json.
   Environ 90 % de l'iceberg sous l'eau : A 9/10, B 1/10, C 1/2 → A. ✗ B : la pointe ; ✗ C : 50 %. À toi : 30 %.
   L'iceberg est coupé en 10 parts de même AIRE, 1 au-dessus de l'eau, 9 dessous. Fractions EMPILÉES. Ceinture blanche. Dessins propres à l'épisode (suffixe PE67).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE67(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE67(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE67(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE67(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE67(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE67(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE67(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE67(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* Une FORMULE dans un carton clair, morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ; réduite pour tenir dans maxW */
function formulePE67(c,T,parts,x,y,taille,{lueur=0,maxW=2000,coul='#212529'}={}){ if(T<parts[0][0]) return; const F=.78, lg=(p,t)=>Array.isArray(p)?Math.max(...p.map(s=>textePE67(c,String(s),0,0,t*F,'','',false)))+t*.26:textePE67(c,p,0,0,t,'','',false);
  let W=parts.reduce((a,p)=>a+lg(p[1],taille),0); taille*=Math.min(1,maxW/(W+taille*.8)); W=parts.reduce((a,p)=>a+lg(p[1],taille),0); const w=W+taille*.8, h=taille*(parts.some(p=>Array.isArray(p[1]))?2.15:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); } c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; for(const [t,p,k=coul] of parts){ const l=lg(p,taille); if(T>=t){ if(Array.isArray(p)){ const q=taille*F, m=xx+l/2; p.forEach((s,i)=>{ const r=textePE67(c,String(s),0,0,q,'','',false); textePE67(c,String(s),m-r/2,y+(i?q*.6:-q*.56),q,k); }); c.strokeStyle=k; c.lineWidth=Math.max(4,taille*.075); c.lineCap='butt'; c.beginPath(); c.moveTo(xx+taille*.06,y); c.lineTo(xx+l-taille*.06,y); c.stroke(); } else textePE67(c,p,xx,y+taille*.04,taille,k); } xx+=l; } }
/* Une fraction EMPILÉE pour la carte (HTML) */
function fracPE67(n,d){ return `<span class="frPE67"><span>${n}</span><span>${d}</span></span>`; }
/* Le profil de l'iceberg : la hauteur (0 en haut, 1 en bas), le bord gauche, le bord droit ; les 10 parts de même aire sont calculées */
const ICEPE67=[[0,-.02,.05],[.06,-.1,.13],[.13,-.22,.2],[.2,-.3,.36],[.3,-.46,.42],[.45,-.5,.5],[.6,-.4,.46],[.75,-.34,.3],[.9,-.14,.18],[1,-.02,.04]];
function bordPE67(v,i){ let k=0; while(k<ICEPE67.length-2&&v>ICEPE67[k+1][0]) k++; const a=ICEPE67[k], b=ICEPE67[k+1], t=(v-a[0])/(b[0]-a[0]); return a[i]+(b[i]-a[i])*t; }
const PARTSPE67=(()=>{ const n=2000; let s=0; const l=[]; for(let k=0;k<n;k++){ s+=bordPE67((k+.5)/n,2)-bordPE67((k+.5)/n,1); l.push(s); } const r=[0]; for(let j=1;j<10;j++) r.push((l.findIndex(a=>a>=s*j/10)+1)/n); return [...r,1]; })();
/* L'ICEBERG : (x, y) = le haut, H = la hauteur, W = la largeur ; n = les parts tracées (0 à 10) ; coul(k) = la couleur de la part k (la ligne d'eau passe entre la part 0 et la part 1) */
function icebergPE67(c,x,y,H,W,{n=0,coul=k=>k?'#a5d8ff':'#f1fbff'}={}){ c.lineJoin='round'; const P=(a,b)=>{ const l=[a,...ICEPE67.map(p=>p[0]).filter(v=>v>a&&v<b),b]; c.beginPath(); l.forEach(v=>c.lineTo(x+bordPE67(v,1)*W,y+v*H)); l.reverse().forEach(v=>c.lineTo(x+bordPE67(v,2)*W,y+v*H)); c.closePath(); }; for(let k=0;k<10;k++){ P(PARTSPE67[k],PARTSPE67[k+1]+(k<9?.002:0)); c.fillStyle=coul(k); c.fill(); } for(let k=0;k<n;k++){ P(PARTSPE67[k],PARTSPE67[k+1]); c.strokeStyle='#1864ab'; c.lineWidth=3; c.stroke(); } P(0,1); c.strokeStyle='#4a7fa8'; c.lineWidth=5; c.stroke(); }
/* Ti Margo dans sa BARQUE, gros bonnet : (x, y) = la ligne de flottaison */
function barquePE67(c,x,y,s,T){ c.save(); c.translate(x,y+Math.sin(T*1.8)*4); c.scale(s,s); c.save(); c.beginPath(); c.rect(-200,-320,400,310); c.clip(); margoPE67(c,-6,22,1,{coiffe:'bonnet',mains:[[-44,-100],[62,-116]],haut:'#e8590c'}); c.restore(); c.fillStyle='#b5793e'; c.strokeStyle='#5c3a1a'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-135,-42); c.lineTo(135,-42); c.quadraticCurveTo(112,24,70,24); c.lineTo(-70,24); c.quadraticCurveTo(-112,24,-135,-42); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-122,-14); c.lineTo(122,-14); c.stroke(); c.restore(); }
/* Le CIEL et la MER glacée ; yE = le niveau de l'eau */
function cielPE67(c,yE){ const g=c.createLinearGradient(0,0,0,yE); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,yE+2); }
function eauPE67(c,yE){ const m=c.createLinearGradient(0,yE,0,720); m.addColorStop(0,'#2b87bd'); m.addColorStop(1,'#0b3f6b'); c.fillStyle=m; c.fillRect(0,yE,1056,720-yE); }
function vaguePE67(c,yE){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,yE); for(let k=0;k<11;k++) c.quadraticCurveTo(k*96+48,yE+(k%2?9:-9),(k+1)*96,yE); c.stroke(); }

FILMS['pourcentage-fraction']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.225, '01-question':15.89, '01b-reponse':12.32, '02-commentaire':6, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage-fraction'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const cssF=document.createElement('style'); cssF.textContent='.frPE67{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.8em;} .frPE67 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frPE67 span:last-child{padding-top:2px;}'; document.head.append(cssF);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XC=528;
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('De')-.08, BONNE='A', PC=NBSP+'%';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE67(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE67(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 10 parts, 9 sous l'eau */
      ardoise(c); const t=mr('Quatre-vingt-dix'), t9=mr('neuf'), tf=mr('neuf',2), tB=R('B'), tC=R('C'), yE=24+PARTSPE67[1]*450; c.fillStyle='#1f6f9f'; c.fillRect(20,yE,380,490-yE); icebergPE67(c,210,24,450,340,{n:T>=t9-.2?10:0,coul:k=>k&&T>=t9+k*.07?'#4dabf7':k?'#a5d8ff':'#f1fbff'}); if(T>=t9+.7){ c.fillStyle='rgba(255,255,255,.88)'; c.beginPath(); c.roundRect(430,390,270,76,18); c.fill(); ecrire(c,'← 9 parts',565,428,54,'#0b3558'); }; if(T>=t9-.2) ecrire(c,'1 part',68,52,40,'#f1fbff');
      formulePE67(c,T,[[t,'90'+PC,BLEU],[mr('sur')-.1,' = '],[mr('sur')-.1,[90,100],ORANGE],[tf-.1,' = '],[tf-.1,[9,10],VERT]],722,230,98,{maxW:560,lueur:T>=tf&&T<tB?1:0}); et(tB,'✗ B : la pointe',270,615,58,ROUGE); et(tC,'✗ C : 50'+PC,790,615,58,ROUGE); tab.maj(); return; }
    if(T>=com){ const yE=250+PARTSPE67[1]*900; cielPE67(c,yE); icebergPE67(c,800,250,900,760); eauPE67(c,yE); vaguePE67(c,yE); barquePE67(c,290,yE+20,1.05,T); et(mc('toi'),`À toi${NBSP}!`,180,85,66,ORANGE); et(mc('trente'),'30'+PC+' = ?',XC,615,110,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<q){ const y0=90, H=1500, yE=y0+PARTSPE67[1]*H; cielPE67(c,yE); icebergPE67(c,720,y0,H,900); eauPE67(c,yE); vaguePE67(c,yE); barquePE67(c,215,yE+70,1.2,T); et(m0('pointe'),'la pointe',300,75,62,BLEU); et(m0('cachée'),"presque tout est caché sous l'eau",XC,655,54,ORANGE); tab.maj(); return; }
    { const y0=40, H=650, yE=y0+PARTSPE67[1]*H; cielPE67(c,yE); eauPE67(c,yE); icebergPE67(c,748,y0,H,570); vaguePE67(c,yE); et(mq('quatre-vingt-dix'),["sous l'eau :",'90'+PC],215,335,62,BLEU); et(mq('Quelle'),'fraction ?',215,550,64,ROSE,{lueur:1}); }
    tab.maj();
  }

  const phraseQ=[ph('Quelle fraction',mq('Quelle'),mq('fraction')),ph(`est sous l'eau${NBSP}?`,mq('fraction')+.3,mq('fraction')+.4,mq('fraction')+.5)], choix=[fracPE67(9,10),fracPE67(1,10),fracPE67(1,2)];
  const rep=[ph('90 sur 100',mr('Quatre-vingt-dix'),mr('sur'),mr('cent')),ph('= 9 sur 10',mr("c'est"),mr('neuf'),mr('sur',2),mr('dix'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`90&nbsp;% sous l'eau&nbsp;:<br>quelle fraction&nbsp;?`,ardoiseMini([['90 %','#ffd43b'],['= ?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'iceberg",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf(BONNE),tBon:lettre('01b-reponse',BONNE)-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse',BONNE),BONNE+' !']],reponse:rep,suite:[] },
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
