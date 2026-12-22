/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 68 : « La chouette » (micro duree_positionner_aiguilles), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-placer-aiguilles-short.json.
   21 h 00, horloge sans petite aiguille : A sur le 11, B sur le 1, C sur le 9 → C (21 − 12 = 9 ; A : 21 − 10 ; B : le 1 de 21). Commentaire : 23 h 00, où va la petite aiguille (non dit).
   Horloges : horlogeDO {h, m} (petite BLEUE, grande ROUGE) ; « 21 h » : le cadran montre 9 h. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd68).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd68(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauPd68(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* L'HORLOGE dont les CHIFFRES restent lisibles : horlogeDO, puis chaque chiffre redessiné PAR-DESSUS les aiguilles, sur un petit disque du fond
   (un petit disque du fond sous le chiffre que montre la grande aiguille : elle passe SOUS ce chiffre), avec les nombres qui brillent (nb), puis le bouchon central. Mêmes réglages que horlogeDO. */
function horlogePd68(c,x,y,r,o={}){ horlogeDO(c,x,y,r,o); const z=o.z??1, nombres=o.nombres||'tous'; if(z<=0||nombres==='aucun') return; const k=Math.min(1.12,z), nb=o.nb||{}, fond=o.fond||'#fffdf5';
  c.save(); c.translate(x,y); c.scale(k,k); const nums=nombres==='quarts'?[12,3,6,9]:[12,1,2,3,4,5,6,7,8,9,10,11], tf=Math.round(r*(nombres==='quarts'?.26:.2));
  const vm=(o.vis&&o.vis.m!=null)?o.vis.m:1, gm=vm<=0?null:(o.h!=null?(((o.h*60+(o.m||0))%60)/5):(o.nm??null));
  c.font=`800 ${tf}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(const n of nums){ const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, l=Math.min(1,nb[n]||0);
    if(gm!==null&&Math.abs(((gm-n)%12+18)%12-6)<.6){ c.fillStyle=fond; c.beginPath(); c.arc(px,py,r*(nombres==='quarts'?.17:.13),0,7); c.fill(); }
    if(l>.05){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.fillText(String(n),px,py+r*.01); }
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill(); c.restore(); }
/* La CHOUETTE BLANCHE : (x, y) le centre du corps, s ; vol = 0 (posée, ailes repliées) ou 1 (en vol, ailes ouvertes) ; a = le battement. Hauteur posée ≈ 150 × s. */
function chouettePd68(c,x,y,s,{vol=0,a=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(vol){ const h=Math.sin(a); for(const sg of [-1,1]){ c.save(); c.scale(sg,1); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(18,-14); c.quadraticCurveTo(70,-40-50*h,124,-30-70*h); c.quadraticCurveTo(100,-6-30*h,96,10-20*h); c.quadraticCurveTo(60,16,18,18); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#ced4da'; for(const k of [.45,.65,.85]){ c.beginPath(); c.moveTo(18+(124-18)*k,-14-(40+60*h)*k*.8); c.lineTo(18+(96-18)*k,16-(30*h)*k); c.stroke(); } c.restore(); } }
  else { c.strokeStyle='#f59f00'; c.lineWidth=5; for(const k of [-12,12]){ c.beginPath(); c.moveTo(k,52); c.lineTo(k-6,64); c.moveTo(k,52); c.lineTo(k,66); c.moveTo(k,52); c.lineTo(k+6,64); c.stroke(); } }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(0,8,40,52,0,0,7); c.fill(); c.stroke();
  if(!vol){ c.strokeStyle='#ced4da'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*36,-10); c.quadraticCurveTo(sg*44,30,sg*20,54); c.stroke(); } }
  c.fillStyle='#adb5bd'; for(const [p,q] of [[-14,20],[10,28],[-4,40],[16,12],[-20,36]]){ c.beginPath(); c.arc(p,q,2.6,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.beginPath(); c.arc(-15,-40,22,0,7); c.arc(15,-40,22,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-34,30,16,0,0,7); c.fill();
  for(const sg of [-1,1]){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(sg*14,-40,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sg*14,-40,6.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*14+2,-43,2,0,7); c.fill(); }
  c.fillStyle='#e67700'; c.beginPath(); c.moveTo(-5,-30); c.lineTo(5,-30); c.lineTo(0,-20); c.closePath(); c.fill(); c.restore(); }
/* Le CLOCHER sous la lune : ciel étoilé, lune, tour de pierre, fenêtre en arc (centre (620, 380)) */
function nuitPd68(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#10173a'); g.addColorStop(1,'#364fc7'); c.fillStyle=g; c.fillRect(-50,-50,1160,830);
  for(let i=0;i<40;i++){ const x=(i*263)%1056, y=(i*97)%420+10, a=.5+.5*Math.sin(T*3+i); c.fillStyle=`rgba(255,244,200,${.35+.6*a})`; c.beginPath(); c.arc(x,y,2+(i%3),0,7); c.fill(); }
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(900,130,62,0,7); c.fill(); c.fillStyle='#1a2350'; c.beginPath(); c.arc(928,112,56,0,7); c.fill();
  c.fillStyle='#2b3a55'; c.fillRect(-50,640,1160,140);
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(540,250,160,480); c.fill(); c.stroke();
  c.strokeStyle='rgba(73,80,87,.5)'; c.lineWidth=3; for(let y=290;y<720;y+=40){ c.beginPath(); c.moveTo(540,y); c.lineTo(700,y); c.stroke(); }
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(526,252); c.lineTo(620,110); c.lineTo(714,252); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#fcc419'; c.lineWidth=5; c.beginPath(); c.moveTo(620,110); c.lineTo(620,70); c.moveTo(606,86); c.lineTo(634,86); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(620,350,46,Math.PI,0); c.rect(574,350,92,80); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(620,350,46,Math.PI,0); c.lineTo(666,430); c.lineTo(574,430); c.closePath(); c.stroke(); }
/* Ti Margo et sa LAMPE DE POCHE (bras tendu) : (x, yBas), s ; vers = [x, y] du point éclairé (ou null) */
function margoLampePd68(c,x,yBas,s,vers=null){ const lx=x+80*s, ly=yBas-104*s;
  if(vers){ const [vx,vy]=vers, d=Math.hypot(vx-lx,vy-ly), nx=-(vy-ly)/d, ny=(vx-lx)/d, w=d*.22; c.save(); c.fillStyle='rgba(255,236,153,.32)'; c.beginPath(); c.moveTo(lx,ly); c.lineTo(vx+nx*w,vy+ny*w); c.lineTo(vx-nx*w,vy-ny*w); c.closePath(); c.fill(); c.restore(); }
  margoPd68(c,x,yBas,s,{guidon:true,coiffe:'bonnet',teinte:'#1c7ed6'});
  c.save(); c.translate(lx,ly); c.rotate(vers?Math.atan2(vers[1]-ly,vers[0]-lx):-.2); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-30*s,-9*s,42*s,18*s,5*s); c.fill(); c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(10*s,-13*s,12*s,26*s,4*s); c.fill(); c.restore(); }

FILMS['placer-aiguilles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.165, '01-question':15.25, '01b-reponse':12.14, '02-commentaire':7.69, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['placer-aiguilles'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787';
  const finTitre=m0('La')-.08, tNu=m0('nuit'), tCh=m0('chouette'), tCs=m0('chasser'), tHe=m0("l'heure"), tSo=m0('soir');
  const q21=mq('vingt'), qH=mq('heures'), qPe=mq('petite');
  const r21=mr('Vingt'), rMo=mr('moins'), r12=mr('douze'), r9=mr('neuf'), rPe=mr('petite'), r9b=mr('neuf',2), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), rEn=mr('enlève'), r12b=mr('douze',2), rRe=mr('regarde'), rCh=mr('chiffre');
  const c23=mc('vingt-trois'), cH=mc('heures'), cPe=mc('petite');
  /* le vol de la chouette : posée dans la fenêtre, puis elle s'envole (u 0 → 1) et tourne sous la lune */
  const vol=T=>{ const u=lu(T,tCh,2.2); if(u<=0) return [620,388,0]; const e=u*u*(3-2*u), x0=620+(330-620)*e, y0=388+(270-388)*e; if(u<1) return [x0,y0,1]; const k=(T-tCh-2.2)*.8; return [330+Math.sin(k)*90,270-Math.sin(2*k)*30,1]; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le clocher sous la lune */
      nuitPd68(c,T); const [ox,oy,v]=vol(T);
      margoLampePd68(c,190,700,1.3,T>=tCh?[ox,oy]:[560,330]);
      chouettePd68(c,ox,oy,v?.9:.62,{vol:v,a:T*9});
      if(T<tCh) et(c,T,tNu,'la nuit',300,72,70,BLEU); else if(T<tHe) et(c,T,tCh,'la chouette',300,72,70,ROSE); else et(c,T,tHe,`chaque soir${NBSP}!`,300,72,70,ORANGE,1); }
    else if(T>=com){ /* à toi : 23 h 00, la petite aiguille ? (non dit) */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,190,[['23',c23],['h',cH],['00',cH]],104);
      margoLampePd68(c,160,690,1,null);
      horlogePd68(c,560,470,170,{h:11,m:0,vis:{h:0},coque:'#495057'}); /* 23 h 00 sans petite aiguille : la grande pile sur le 12 */
      if(T>=cPe) ecrire(c,'?',880,470,180*Math.min(1.08,zoom(T,cPe,.35)),'#ffd43b'); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['21',q,OK],['−',q,OK],['12',q,OK],['=',q,OK],['9',q,OK]],130);
      piegeTA(c,T,'A',130,350,['21 − 10 = 11'],LA,rEn,r12b+.3,{taille:84,r:44,maxW:800,faux:true}); piegeTA(c,T,'B',130,560,['le 1 de 21'],LB,rRe,rCh+.3,{taille:84,r:44,maxW:800}); }
    else if(T>=r){ /* 21 − 12 = 9 : la petite sur le 9 */
      ardoise(c);
      horlogePd68(c,330,440,190,{h:9,m:0,vis:{h:lu(T,rPe,.6)},lueur:{h:lu(T,rPe)},nb:{9:lu(T,r9b)},coque:'#495057'}); /* 21 h = 9 h du soir : la petite pile sur le 9, la grande sur le 12 */
      if(T>=rPe) ecrire(c,'petite aiguille',800,330,58*Math.min(1.08,zoom(T,rPe,.35)),HB);
      if(T>=r9b) ecrire(c,'sur le 9',800,420,80*Math.min(1.08,zoom(T,r9b,.35)),OK);
      chouettePd68(c,820,600,.95);
      bandeauPd68(c,T,[['21',r21],['−',rMo,J],['12',r12],['=',r9-.05],['9',r9,HB]],96); }
    else { /* la question : 21 h 00, horloge sans petite aiguille */
      ardoise(c); margoLampePd68(c,160,690,1,null); chouettePd68(c,925,610,1.25);
      horlogePd68(c,560,440,210,{h:9,m:0,vis:{h:0},coque:'#495057'}); /* 21 h 00 sans petite aiguille : la grande pile sur le 12 */
      bandeauPd68(c,T,[['21',q21],['h',qH],['00',qH]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Où va la petite',mq('Où'),mq('place-t-on'),mq('la'),qPe),ph(`aiguille${NBSP}?`,mq('aiguille'))],pause:pauseQ,
    choix:[['Sur le 11','onze'],['Sur le 1','un'],['Sur le 9','neuf']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph('Sur le 9',r9b)],suite:[] };
  poserMiniature(outils,q-.3,`Où va<br>la petite${NBSP}?`,ardoiseMini([['la chouette','#ffd43b'],[`21${NBSP}h 00`],[`la petite${NBSP}: ?`]],560,310));
  return { clips,FIN,titre:"La chouette",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
