/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — SHORT 120 : « La voile » (micro fraction_representer), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-dessiner-short.json.
   Trois voiles en 4 bandes : A pas pareilles (3 bleues), B pareilles (3 bleues), C pareilles (1 bleue) → B (3/4). À toi : 6 bandes, 5/6 en bleu, combien de blanches ?
   Voiles RECTANGULAIRES (bandes verticales : des bandes pareilles ont vraiment la même aire). Dessins propres à l'épisode (suffixe FR120). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR120(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
  const large=(p,t)=>{ if(Array.isArray(p)){ c.font=`800 ${t*.84}px "Segoe UI"`; return Math.max(c.measureText(String(p[0])).width,c.measureText(String(p[1])).width)+t*.5; } c.font=`800 ${t}px "Segoe UI"`; return c.measureText(p).width; };
  let ws=parts.map(p=>large(p[1],taille)), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,maxW/(W+(fond?taille*.8:0)));
  if(k<1){ taille*=k; ws=parts.map(p=>large(p[1],taille)); W=ws.reduce((a,b)=>a+b,0); }
  const fr=parts.some(p=>Array.isArray(p[1])), w=W+taille*.8, h=taille*(fr?2.35:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,taille*.4); c.fill(); }
  if(fond){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ const co=p[2]||coul;
      if(Array.isArray(p[1])){ const xm=xx+ws[i]/2, t=taille*.84; ecrire(c,String(p[1][0]),xm,y-t*.6,t,p[3]||co); ecrire(c,String(p[1][1]),xm,y+t*.68,t,p[4]||co);
        c.strokeStyle=co; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(xm-ws[i]/2+taille*.16,y); c.lineTo(xm+ws[i]/2-taille*.16,y); c.stroke(); }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etFR120(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR120, sans carton ; réduite pour tenir dans maxW */
function liFR120(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR120(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR120(n,d){ return `<span class="frFR120"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR120(){ return `.frFR120{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR120 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR120 span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR120(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-520,80,48,8); c.fill(); c.stroke(); for(const a of [-26,0,26]){ c.beginPath(); c.arc(a,-524,24,0,7); c.fill(); c.stroke(); } c.fillRect(-38,-512,76,36); }
  if(coiffe==='casquette'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.arc(0,-462,46,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-468,74,12,6); c.fill(); c.stroke(); }
  if(coiffe==='chapeau'){ c.fillStyle='#8f6a3a'; c.strokeStyle='#5c4320'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-474,78,14,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-38,-526,76,54,14); c.fill(); c.stroke(); c.fillStyle='#2b8a3e'; c.fillRect(-38,-490,76,10); }
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke();
  if(tenu) tenu(c); c.restore(); }
/* L'accessoire de Ti Margo (3D, colonne « Image » du script) : 'jumelles' (autour du cou), 'gilet' (de sauvetage), 'rocher' et 'souche' (derrière lui),
   'bouteille' (d'eau, posée à ses pieds) ; petit, loin de la bouche et des yeux ; posé une fois, il le garde tout le film */
function accessoireFR120(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  if(type==='jumelles'){ tronc.add(g); const noir=toon(0x343a40), verre=toon(0x74c0fc), gris=toon(0x868e96); /* suspendues : deux tubes verticaux, gros objectifs en bas */
    for(const s of [-1,1]){ piece(g,new THREE.CylinderGeometry(.068,.088,.26,18),noir,[s*.095,.86,.32],CONTOUR_FIN);
      piece(g,new THREE.CylinderGeometry(.093,.093,.05,18),gris,[s*.095,.72,.32],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.05,.06,.06,14),gris,[s*.095,1.01,.31],CONTOUR_FIN);
      piece(g,new THREE.SphereGeometry(.07,14,10).scale(1,.25,1),verre,[s*.095,.695,.32],null);
      new Tube(g,()=>.017,noir,{seg:12,rad:6,trait:null}).maj([V3(s*.15,1.0,.3),V3(s*.2,1.08,.2),V3(s*.15,1.12,.06)]); }
    piece(g,new THREE.BoxGeometry(.08,.2,.07),noir,[0,.88,.33],null); }
  if(type==='gilet'){ tronc.add(g); const or=toon(0xff7a00), fonce=toon(0x343a40);
    piece(g,ell(.405,.47,.355),or,[0,.7,.0],CONTOUR_SOMBRE);
    const s=piece(g,new THREE.TorusGeometry(.4,.022,8,40),fonce,[0,.48,0],null); s.rotation.x=Math.PI/2; s.scale.set(1.02,.9,1);
    piece(g,new THREE.BoxGeometry(.1,.07,.04),toon(0xadb5bd),[0,.48,.335],CONTOUR_FIN); }
  if(type==='rocher'){ racine.add(g); const m=piece(g,new THREE.DodecahedronGeometry(.62,1),toon(0x868e96),[.05,.42,-.78],CONTOUR_SOMBRE); m.scale.set(1.25,.68,.8); }
  if(type==='souche'){ racine.add(g); const b=toon(0x8d5a2b);
    piece(g,new THREE.CylinderGeometry(.5,.6,.85,24),b,[.05,.425,-.8],CONTOUR_SOMBRE); piece(g,new THREE.CylinderGeometry(.47,.47,.02,24),toon(0xe8c08a),[.05,.855,-.8],null);
    piece(g,new THREE.TorusGeometry(.26,.015,6,30),b,[.05,.87,-.8],null).rotation.x=Math.PI/2; }
  if(type==='bouteille'){ racine.add(g); const v=toon(0x74c0fc,{transparent:true,opacity:.85});
    piece(g,new THREE.CylinderGeometry(.13,.13,.46,18),v,[-.62,.23,.3],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.07,.12,.1,18),v,[-.62,.51,.3],CONTOUR_FIN);
    piece(g,new THREE.CylinderGeometry(.065,.065,.07,14),toon(0x1c7ed6),[-.62,.59,.3],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.135,.135,.14,18),toon(0xffffff),[-.62,.25,.3],null); }
  return g; }
/* LA MER et le ciel du short */
function merFR120(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#ffe066'; c.beginPath(); c.arc(960,80,40,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(0,470,1056,250); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4;
  for(let k=0;k<3;k++){ const y=520+k*60; c.beginPath(); for(let x=0;x<=1056;x+=20) c.lineTo(x,y+6*Math.sin(x/40+T*2+k)); c.stroke(); } }
/* UN VOILIER : (x, y) = le milieu de la coque ; la voile rectangulaire w × h au-dessus, en n bandes verticales (inegal = proportions), pris = bandes bleues ; lueur 0 → 1 */
function voilierFR120(c,x,y,T,{w=210,h=240,n=4,pris=0,inegal=null,lueur=0}={}){ const yv=y-40-h/2, b=2*Math.sin(T*2);
  c.save(); c.translate(0,b);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-22,yv-h/2-22,w+44,h+44,24); c.fill(); }
  c.strokeStyle='#5c3d1e'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2-8,y-10); c.lineTo(x-w/2-8,yv-h/2-24); c.stroke();
  bandePartsE(c,x,yv,w,h,n,pris,{fond:'#fff',bord:'#495057',coul:'#4dabf7',inegal,rayon:4});
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-w/2-8,yv-h/2-24); c.lineTo(x-w/2+30,yv-h/2-14); c.lineTo(x-w/2-8,yv-h/2-4); c.fill();
  c.fillStyle='#c92a2a'; c.strokeStyle='#7a1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2-40,y-26); c.lineTo(x+w/2+40,y-26); c.lineTo(x+w/2+10,y+22); c.lineTo(x-w/2-10,y+22); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(x-w/2-26,y-16,w+52,8); c.restore(); }
/* LA SKIPPEUSE sur son bateau, le pinceau à la main */
function skippeuseFR120(c,x,yBas,s){ persoFR120(c,x,yBas,s,{peau:'#c68642',cheveux:'#1b1b1b',coupe:'queue',haut:'#ffd43b',bas:'#1864ab',mains:[[-110,-330],[90,-250]],
  tenu:c=>{ c.strokeStyle='#8f6a3a'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(-110,-330); c.lineTo(-150,-400); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(-158,-414,12,20,-.5,0,7); c.fill();
    c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(72,-252,56,52,6); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.fillRect(76,-234,48,30); }}); }

FILMS['fraction-dessiner']=function(outils){
  const NBSP='\u00A0';
  const DUR={"00-accroche":5.275,"01-question":16.89,"01b-reponse":10.355,"02-commentaire":11.4,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-dessiner'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; accessoireFR120('gilet'); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:40px!important;line-height:1.08;} ${cssFrFR120()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Cette')-.08, tB=lettre('01b-reponse','B'), tRepC=mc('Réponds');
  const X=[180,528,876], INEG=[1,2.1,1.3,.6];
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR120(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR120(c,T,parts,x,y,taille,o); merFR120(c,T);
    if(T<q){ /* l'accroche : le voilier à la voile blanche, la skippeuse et son pinceau */
      voilierFR120(c,400,560,T,{w:300,h:300,n:1}); skippeuseFR120(c,560,534,.5);
      e(m0('skippeuse'),'une skippeuse',840,230,46,BLEU,{maxW:320});
      F([[m0('quarts'),[3,4],BLEU],[m0('bleu'),' en bleu']],840,410,56,{lueur:1}); tab.maj(); return; }
    if(T<com){ const rep=T>=r, lu=rep?Math.min(1,Math.max(0,(T-mr('Quatre'))/.4)):0;
      voilierFR120(c,X[0],470,T,{pris:3,inegal:INEG}); voilierFR120(c,X[1],470,T,{pris:3,lueur:lu}); voilierFR120(c,X[2],470,T,{pris:1});
      ['A','B','C'].forEach((L,i)=>e(lettre('01-question',L),L,X[i],552,46,'#212529',{fond:'#fff'}));
      if(!rep){ F([[mq('trois'),[3,4],BLEU],[mq('bleu'),` en bleu${NBSP}?`]],528,80,46,{lueur:1}); tab.maj(); return; }
      F([[mr('Quatre'),'3 bandes sur 4 pareilles = '],[mr('quarts'),[3,4],VERT]],528,80,44,{lueur:T>=mr('quarts')?1:0,maxW:1000});
      e(lettre('01b-reponse','A'),'✗ A : pas pareilles',X[0]+26,636,34,ROUGE,{maxW:330});
      F([[lettre('01b-reponse','C'),'✗ C : ',ROUGE],[lettre('01b-reponse','C'),[1,4],ROUGE]],X[2],638,30,{maxW:330});
      tab.maj(); return; }
    /* à toi : une voile en 6 bandes pareilles */
    voilierFR120(c,640,560,T,{w:330,h:330,n:6});
    e(mc('toi'),`À toi${NBSP}!`,180,90,56,ORANGE);
    e(tRepC,`Réponds en commentaire${NBSP}!`,622,90,38,BLEU,{maxW:600});
    e(mc('six'),'6 bandes pareilles',180,230,38,BLEU,{maxW:300});
    F([[mc('sixièmes'),[5,6],BLEU],[mc('bleu'),' en bleu']],180,380,44);
    e(mc('Combien'),['combien de','bandes','blanches ?'],180,560,38,ROSE,{lueur:1,maxW:300});
    tab.maj();
  }
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const phraseQ=[phraseE(`Quelle voile montre`,[mq('Quelle'),mq('voile'),mq('montre')]),phraseE(`trois quarts en bleu${NBSP}?`,[mq('trois'),mq('quarts'),mq('en'),mq('bleu')])];
  const rep=[phraseE(`4 bandes pareilles, 3${NBSP}bleues${NBSP}:`,[mr('Quatre'),mr('bandes'),mr('pareilles'),mr('trois')]),phraseE('trois quarts',[mr('trois',2),mr('quarts')])];
  poserMiniature(outils,q-.3,`Dessiner<br>une fraction`,ardoiseMini([['4 bandes pareilles','#f8f9fa'],['3 quarts en bleu ?','#74c0fc']]));
  return { clips,FIN,titre:'La voile',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',[`4 bandes pas pareilles, 3${NBSP}bleues`,`4 bandes pareilles, 3${NBSP}bleues`,`4 bandes pareilles, 1${NBSP}bleue`]),
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
