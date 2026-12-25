/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 16 : « Compter les cubes » (vision_denombrer), ceinture verte, 25/12/2026.
   Voix : manim/voix/6e-cubes-denombrer.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Olivier, cariste : avec son chariot élévateur, il empile des caisses dans un grand entrepôt ; le chat dort tout en haut.
   Méthode : compter les faces ne marche pas (une caisse montre 3 faces, ou aucune) ; je compte par étages
   (4 × 3 = 12, deux étages : 2 × 12 = 24) ; les caisses du dessous portent celles du dessus (cachées, mais là).
   Q1 → C (5 × 2 = 10, 3 × 10 = 30 ; A = 22 = les caisses qu'on voit, B = 10 = le sol seul) ;
   piège : une pyramide, je compte chaque étage et j'additionne ;
   Q2 → A (9 + 4 + 1 = 14 ; B = le sol, C = 3 × 9 = 27) ; défi : 16 + 9 + 4 + 1 = 30 caisses.
   ⛔ Les empilements sont VRAIS : chaque caisse est posée (smC16Pose : rien ne flotte, rien ne se chevauche),
   les nombres de caisses sont vérifiés (pavés, pyramides, 22 caisses visibles du bloc 5 × 2 × 3).
   Perspective cavalière (fuyantes à 45°, coefficient 0,5), dessin du fond vers l'avant, étage par étage.
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smC16.
   ⛔ Tout dessin composé paraît en fondu sur une TOILE À PART (smC16Fondu) : jamais de fantôme pièce par pièce.
   ============================================================ */
/* Un fondu propre : le dessin f(o) est fait sur une toile à part (même transformation), puis posé avec l'opacité al */
const smC16Toiles=[]; let smC16Prof=0;
function smC16Fondu(c,al,f){ if(al<=0) return; if(al>=1){ f(c); return; }
  const W=c.canvas.width, H=c.canvas.height; let t=smC16Toiles[smC16Prof]; if(!t) t=smC16Toiles[smC16Prof]=document.createElement('canvas');
  if(t.width!==W||t.height!==H){ t.width=W; t.height=H; }
  const o=t.getContext('2d'); o.setTransform(1,0,0,1,0,0); o.globalAlpha=1; o.clearRect(0,0,W,H); o.setTransform(c.getTransform());
  smC16Prof++; try{ f(o); } finally { smC16Prof--; }
  c.save(); c.setTransform(1,0,0,1,0,0); c.globalAlpha*=al; c.drawImage(t,0,0); c.restore(); }

/* ── Les empilements de caisses (cubes) en perspective cavalière ──
   repère : x vers la droite, y vers le haut, z vers le fond ; o = {e (px par caisse), ox, oy (le coin avant bas gauche)} */
const smC16D=.3536;
function smC16P(o,x,y,z){ return [o.ox+(x+smC16D*z)*o.e, o.oy-(y+smC16D*z)*o.e]; }
function smC16Teinte(hex,f){ const n=parseInt(hex.slice(1),16), m=v=>Math.round(f>=0?v+(255-v)*f:v*(1+f));
  return `rgb(${m(n>>16&255)},${m(n>>8&255)},${m(n&255)})`; }
function smC16Mix(a,b,u){ if(u<=0) return a; if(u>=1) return b; const pa=parseInt(a.slice(1),16), pb=parseInt(b.slice(1),16);
  return '#'+[16,8,0].map(s=>Math.round(((pa>>s)&255)*(1-u)+((pb>>s)&255)*u).toString(16).padStart(2,'0')).join(''); }
/* Vérifie un empilement : chaque caisse au-dessus du sol repose ENTIÈREMENT sur des caisses de l'étage du dessous ; aucune ne se chevauche */
function smC16Pose(pos,nom){
  for(const [x,y,z] of pos){ if(y<=0) continue; let a=0;
    for(const [x2,y2,z2] of pos) if(Math.abs(y2-(y-1))<1e-6) a+=Math.max(0,Math.min(x+1,x2+1)-Math.max(x,x2))*Math.max(0,Math.min(z+1,z2+1)-Math.max(z,z2));
    if(a<.999) throw new Error(`${nom} : la caisse ${x},${y},${z} flotte`); }
  for(let i=0;i<pos.length;i++) for(let j=i+1;j<pos.length;j++){ const p=pos[i], q=pos[j];
    if(Math.abs(p[0]-q[0])<.999&&Math.abs(p[1]-q[1])<.999&&Math.abs(p[2]-q[2])<.999) throw new Error(`${nom} : deux caisses au même endroit`); }
  return pos; }
const smC16Pave=(L,H,P,x0=0,z0=0)=>{ const r=[]; for(let y=0;y<H;y++) for(let z=0;z<P;z++) for(let x=0;x<L;x++) r.push([x0+x,y,z0+z]); return r; };
/* Une pyramide de n étages : au sol n × n, puis (n − 1) × (n − 1) posé au milieu (décalé d'une demi-caisse), … , 1 en haut */
const smC16Pyramide=n=>{ const r=[]; for(let k=0;k<n;k++) for(let z=0;z<n-k;z++) for(let x=0;x<n-k;x++) r.push([k*.5+x,k,k*.5+z]); return r; };
/* Les faces visibles d'un empilement plein (pavé) : devant (z − 1 libre), dessus (y + 1 libre), droite (x + 1 libre) */
function smC16Vues(pos){ const S=new Set(pos.map(p=>p.join(','))), r=[];
  for(const [x,y,z] of pos){ const f=[]; if(!S.has([x,y,z-1].join(','))) f.push('av'); if(!S.has([x,y+1,z].join(','))) f.push('haut'); if(!S.has([x+1,y,z].join(','))) f.push('dr');
    if(f.length) r.push([[x,y,z],f]); } return r; }
function smC16Face(o,[x,y,z],f){ const Q=(a,b,d)=>smC16P(o,x+a,y+b,z+d);
  return f==='av'?[Q(0,0,0),Q(1,0,0),Q(1,1,0),Q(0,1,0)]:f==='haut'?[Q(0,1,0),Q(1,1,0),Q(1,1,1),Q(0,1,1)]:[Q(1,0,0),Q(1,0,1),Q(1,1,1),Q(1,1,0)]; }
function smC16Poly(c,pts){ c.beginPath(); pts.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q)); c.closePath(); }
/* Les caisses, opaques, dessinées étage par étage (du bas vers le haut), puis du fond vers l'avant, puis de gauche à droite.
   coul : une couleur, ou une fonction (x, y, z) → couleur ; planches dessinées sur chaque face */
function smC16Cubes(c,pos,o,{coul='#d9a066',trait='#4a2c0a',lw=4}={}){
  const tri=[...pos].sort((a,b)=>(a[1]-b[1])||(b[2]-a[2])||(a[0]-b[0]));
  for(const p of tri){ const [x,y,z]=p, Q=(a,b,d)=>smC16P(o,x+a,y+b,z+d), col=typeof coul==='function'?coul(x,y,z):coul;
    c.save(); c.lineJoin='round';
    for(const [f,t] of [['av',0],['haut',.3],['dr',-.25]]){ c.fillStyle=smC16Teinte(col,t); c.strokeStyle=trait; c.lineWidth=lw; smC16Poly(c,smC16Face(o,p,f)); c.fill(); c.stroke(); }
    c.strokeStyle='rgba(74,44,10,.45)'; c.lineWidth=Math.max(1.5,lw*.55); c.lineCap='round';
    for(const v of [1/3,2/3]){ for(const [a,b] of [[Q(.08,v,0),Q(.92,v,0)],[Q(.08,1,v),Q(.92,1,v)],[Q(1,v,.08),Q(1,v,.92)]]){ c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } }
    c.restore(); } }
/* Une caisse CACHÉE, montrée en transparence : ses 12 arêtes en pointillé, un voile de couleur sur sa silhouette */
function smC16Fantome(c,p,o,coul,al=1){ if(al<=0) return; const [x,y,z]=p, Q=(a,b,d)=>smC16P(o,x+a,y+b,z+d);
  c.save(); c.globalAlpha*=Math.min(1,al); c.save(); c.globalAlpha*=.3; c.fillStyle=coul; smC16Poly(c,[Q(0,0,0),Q(1,0,0),Q(1,0,1),Q(1,1,1),Q(0,1,1),Q(0,1,0)]); c.fill(); c.restore();
  c.strokeStyle=coul; c.lineWidth=4; c.setLineDash([10,7]); c.lineCap='round';
  for(const [a,b] of [[[0,0,0],[1,0,0]],[[1,0,0],[1,1,0]],[[1,1,0],[0,1,0]],[[0,1,0],[0,0,0]],[[0,0,1],[1,0,1]],[[1,0,1],[1,1,1]],[[1,1,1],[0,1,1]],[[0,1,1],[0,0,1]],
    [[0,0,0],[0,0,1]],[[1,0,0],[1,0,1]],[[1,1,0],[1,1,1]],[[0,1,0],[0,1,1]]]){ c.beginPath(); c.moveTo(...Q(...a)); c.lineTo(...Q(...b)); c.stroke(); }
  c.restore(); }
/* Le contour d'une caisse VISIBLE (sa silhouette), pour la montrer */
function smC16Contour(c,p,o,coul,lw=6,al=1){ if(al<=0) return; const [x,y,z]=p, Q=(a,b,d)=>smC16P(o,x+a,y+b,z+d);
  c.save(); c.globalAlpha*=Math.min(1,al); c.strokeStyle=coul; c.lineWidth=lw; c.lineJoin='round'; smC16Poly(c,[Q(0,0,0),Q(1,0,0),Q(1,0,1),Q(1,1,1),Q(0,1,1),Q(0,1,0)]); c.stroke(); c.restore(); }
/* Le milieu du dessus de la caisse p (pour y poser le chat) */
const smC16Dessus=(o,[x,y,z])=>smC16P(o,x+.5,y+1,z+.5);

/* Olivier, cariste : casque jaune, gilet orange à bandes grises, pantalon sombre ; un lecteur de codes-barres (bras 'bas') */
function smC16Olivier(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#4a2c0a',coiffure:'court',haut:'#fd7e14',bas:'#343a40',chaussures:'#212529',bras,T,
  tete:c=>{ c.fillStyle='#ced4da'; for(const yy of [-205,-170]) c.fillRect(-44,yy,88,10);
    c.fillStyle='#fcc419'; c.strokeStyle='#a07c00'; c.lineWidth=3; c.beginPath(); c.arc(0,-302,39,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,-301,50,7,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.fillRect(-5,-340,10,36); },
  outil:(c,x,y)=>{ if(bras!=='bas') return; c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=2.5;
    c.beginPath(); c.roundRect(x-4,y+6,14,30,4); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-6,y+30,40,20,5); c.fill(); c.stroke();
    c.fillStyle='#ff6b6b'; c.fillRect(x+30,y+34,5,12); }}); }
/* Le chariot élévateur (de profil, fourche à droite) : (x, yBas) = l'arrière au sol ; hF = la hauteur de la fourche (px) ;
   caisse(c, xg, yb) = la caisse posée sur la fourche (xg = son bord gauche, yb = son bas), dessinée devant le mât */
function smC16Chariot(c,x,yBas,s,hF,caisse=null){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#495057'; c.fillRect(250,-345,12,335); c.fillRect(268,-345,12,335); c.fillStyle='#343a40'; c.fillRect(246,-352,38,12); c.fillRect(246,-190,38,10);
  const yF=-hF; c.fillStyle='#212529'; c.fillRect(280,yF-72,10,72); c.fillRect(280,yF-9,112,9);
  c.fillStyle='#fab005'; c.strokeStyle='#7c5800'; c.lineWidth=4;
  c.beginPath(); c.moveTo(0,-40); c.lineTo(0,-128); c.quadraticCurveTo(0,-150,22,-150); c.lineTo(96,-150); c.lineTo(96,-100); c.lineTo(246,-100); c.lineTo(246,-40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.fillRect(4,-122,88,12);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(112,-172,48,72,10); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(208,-100); c.lineTo(192,-150); c.stroke(); c.beginPath(); c.ellipse(190,-154,18,6,-.4,0,7); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(102,-150); c.lineTo(102,-292); c.lineTo(234,-292); c.lineTo(240,-100); c.stroke();
  c.fillStyle='#ff922b'; c.beginPath(); c.arc(168,-298,11,Math.PI,0); c.closePath(); c.fill();
  for(const [wx,r] of [[58,34],[206,38]]){ c.fillStyle='#212529'; c.beginPath(); c.arc(wx,-r,r,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,-r,r*.42,0,7); c.fill(); }
  if(caisse) caisse(c,296,yF-9);
  c.restore(); }
/* Un rayonnage de l'entrepôt, au fond (pâle) : deux montants, une lisse, des cartons posés dessus */
function smC16Rayon(c,x0,x1,yH,yBas){ c.save(); c.fillStyle='#1c7ed6'; c.fillRect(x0,yH,14,yBas-yH); c.fillRect(x1-14,yH,14,yBas-yH);
  c.fillStyle='#f76707'; c.fillRect(x0,yH+80,x1-x0,12);
  for(let k=0;k<4;k++){ const bx=x0+26+k*((x1-x0-52)/4); c.fillStyle='#c08550'; c.strokeStyle='#7c4a03'; c.lineWidth=3; c.fillRect(bx,yH+30,(x1-x0-52)/4-14,50); c.strokeRect(bx,yH+30,(x1-x0-52)/4-14,50);
    c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(bx+10,yH+42,26,8); }
  c.restore(); }
/* Le chat de l'entrepôt, couché (tête à gauche si dir = 1) : (x, yBas) = le milieu du ventre posé ; eveil = yeux ouverts */
function smC16Chat(c,x,yBas,s=1,T=0,dir=1,eveil=false){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  const G='#adb5bd', B='#343a40', b=1+.03*Math.sin(T*2);
  c.strokeStyle=B; c.lineWidth=17; c.beginPath(); c.moveTo(62,-14); c.quadraticCurveTo(44,4,-26,-5); c.stroke(); c.strokeStyle=G; c.lineWidth=10; c.stroke();
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(10,-32*b,64,32*b,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(52,58,64,.55)'; c.lineWidth=5; for(const px of [0,22,44]){ c.beginPath(); c.moveTo(px,-62*b+2); c.quadraticCurveTo(px+8,-50*b,px+2,-38*b); c.stroke(); }
  c.strokeStyle=B; c.lineWidth=4; c.fillStyle=G;
  for(const [a,t,b2] of [[[-70,-48],[-72,-76],[-54,-60]],[[-44,-62],[-30,-80],[-28,-54]]]){ c.beginPath(); c.moveTo(...a); c.lineTo(...t); c.lineTo(...b2); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(-48,-36,27,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(-66,-54); c.lineTo(-68,-68); c.lineTo(-57,-58); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-48,-25,12,8,0,0,7); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.moveTo(-52,-31); c.lineTo(-44,-31); c.lineTo(-48,-26); c.closePath(); c.fill();
  if(eveil){ for(const ex of [-59,-38]){ c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(ex,-41,5.5,6.5,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex,-41,2,5,0,0,7); c.fill(); } }
  else { c.strokeStyle=B; c.lineWidth=3; for(const ex of [-59,-38]){ c.beginPath(); c.arc(ex,-41,6,.15*Math.PI,.85*Math.PI); c.stroke(); } }
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(-22,-5,15,6,0,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Les « z » du sommeil, au-dessus de (x, y) : ils battent doucement, sans s'envoler */
function smC16Zzz(c,x,y,T,a=1,k0=1){ if(a<=0) return; c.save(); for(let k=0;k<3;k++){ const p=.75+.25*Math.sin(T*2.4-k*.9);
  c.globalAlpha=a*p; ecrire(c,'z',x+k*20*k0,y-k*22*k0,(20+k*7)*k0,'#e9ecef'); } c.restore(); }

FILMS['cubes-denombrer']=function(outils){
  const DUR={'00-garde':9.74,'01-situation':12.165,'02-faces':10.13,'03-etages':12.08,'04-caches':9.67,'05-question':18.465,'05b-reponse':14.5,
    '06-piege':12.085,'07-question':20.085,'07b-reponse':14.065,'08-defi':17.845,'08b-correction':18.885,'09-finale':15.42,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, N='\u00a0', SF='rgba(0,0,0,0)';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const fondu=smC16Fondu, BOIS='#d9a066', E0='#74c0fc', E1='#8ce99a', E2='#ffd43b', E3='#f783ac', ETG=[E0,E1,E2,E3];
  const parEtage=(u=[1,1,1,1])=>(x,y,z)=>smC16Mix(BOIS,ETG[y],u[y]??1);

  /* les empilements, vérifiés (rien ne flotte, les bons nombres) */
  const FACES=smC16Pose(smC16Pave(3,2,2),'faces'), ETA=smC16Pave(4,2,3), ETA1=ETA.filter(p=>p[1]===0), ETA2=ETA.filter(p=>p[1]===1);
  const CACH=smC16Pose([...smC16Pave(3,2,1),[0,0,1],[0,1,1],[0,2,1],[1,0,1],[1,1,1],[2,0,1],[2,1,1]],'caches');
  const BLOC=smC16Pose(smC16Pave(5,3,2),'bloc 5 × 2 × 3'), VUS=smC16Vues(BLOC), BCACHE=BLOC.filter(p=>!VUS.some(([q])=>q.join()===p.join()));
  const PYR3=smC16Pose(smC16Pyramide(3),'pyramide 3'), PYR4=smC16Pose(smC16Pyramide(4),'pyramide 4'), SITU=smC16Pose(smC16Pave(2,3,2),'situation');
  smC16Pose(ETA,'étages'); const FIN4=smC16Pose([[0,0,0],[1,0,0],[0,0,1],[1,0,1],[0,1,1]],'finale');
  if(ETA1.length!==12||ETA.length!==24||BLOC.length!==30||VUS.length!==22||BCACHE.length!==8||PYR3.length!==14||PYR4.length!==30
    ||PYR3.filter(p=>p[1]===0).length!==9||PYR3.filter(p=>p[1]===1).length!==4||smC16Vues(FACES).length!==10) throw new Error('cubes-denombrer : nombre de caisses faux');

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Compter les cubes d’un empilement', ceinture:3,
    mini:'Pyramide<br>de caisses\u00a0:<br>combien\u00a0?', tMini:S=>S.q2+10,
    questions:[
      { choix:['22'+N+'caisses','10'+N+'caisses','30'+N+'caisses'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('05-question',i); return [ph('5 de long, 2 de large,',q(7),q(8),q(9),q(10),q(11),q(12)),ph('3 étages.',q(14),q(15)),ph('Combien de caisses en tout ?',q(16),q(17),q(18),q(19),q(20),q(20))]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('Un étage : 5 × 2 = 10 ;',r(2),r(3),r(3),r(4),r(5),r(6),r(7),r(7),r(7)),ph('3 × 10 = 30 caisses.',r(11),r(12),r(13),r(14),r(14),r(15))]; } },
      { choix:['14'+N+'caisses','9'+N+'caisses','27'+N+'caisses'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('07-question',i); return [ph('9 au sol, 4 au 1er étage,',q(5),q(6),q(7),q(8),q(9),q(10),q(11)),ph('1 en haut, avec le chat.',q(13),q(15),q(16),q(17),q(18),q(19)),ph('Combien de caisses ?',q(21),q(22),q(23),q(23))]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('J’additionne les étages :',r(2),r(3),r(4),r(4)),ph('9 + 4 + 1 = 14 caisses.',r(5),r(6),r(7),r(8),r(9),r(10),r(10),r(11))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6 et 7) : les cartes de la garde et de « Ce que tu as appris » décalées, la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':'';
      if(T>=S.ap){ /* ce que tu as appris : pas les faces, les cubes étage par étage ; pavé = un étage × le nombre d'étages ; les cachés portent le dessus */
        const kf=i=>K('09-finale',i);
        fondu(c,ap(T,kf(5),.5),o=>smC16Cubes(o,smC16Pave(2,1,2),{e:52,ox:70,oy:300},{coul:BOIS,lw:3}));
        fondu(c,ap(T,kf(20),.5),o=>smC16Cubes(o,smC16Pave(2,3,1),{e:44,ox:80,oy:470},{coul:parEtage(),lw:3}));
        fondu(c,ap(T,kf(31),.5),o=>{ const q={e:50,ox:75,oy:665}; smC16Cubes(o,FIN4,q,{coul:BOIS,lw:3}); smC16Fantome(o,[0,0,1],q,E1); });
        alProg(c,[[kf(5),'je ne compte pas'],[kf(10),'je ne compte pas les faces']],T,650,190,44,RO);
        alProg(c,[[kf(12),'je compte les cubes'],[kf(15),'les cubes, étage par étage']],T,650,265,44,JA);
        alProg(c,[[kf(20),'pavé'],[kf(22),'pavé : un étage'],[kf(26),'pavé : un étage × nombre d’étages']],T,650,400,40,E0);
        alProg(c,[[kf(31),'cubes cachés'],[kf(34),'les cachés portent ceux du dessus']],T,650,575,40,OK);
        return; }
      if(T>=S.co){ /* correction : 4 × 4 = 16 ; 3 × 3 = 9 ; 2 × 2 = 4 ; et 1 ; 16 + 9 + 4 + 1 = 30 caisses ; le chat a une belle vue */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), o={e:76,ox:80,oy:600};
        const u=[ap(T,kc(4),.5),ap(T,kc(8),.5),ap(T,kc(12),.5),ap(T,kc(17),.5)];
        c.fillStyle='#8a5a2b'; c.fillRect(40,600,500,12);
        smC16Cubes(c,PYR4,o,{coul:parEtage(u)});
        if(T>=kc(30)){ const [cx,cy]=smC16Dessus(o,[1.5,3,1.5]); smC16Fondu(c,ap(T,kc(30),.5),q=>smC16Chat(q,cx+4,cy,.5,T,1,true)); }
        rsLigne(c,T,[{s:'4',t:kc(4)},{s:'×',t:kc(5)},{s:'4',t:kc(6)},{s:'=',t:kc(7)},{s:'16',t:kc(7)}],800,170,46,E0);
        rsLigne(c,T,[{s:'3',t:kc(8)},{s:'×',t:kc(9)},{s:'3',t:kc(10)},{s:'=',t:kc(11)},{s:'9',t:kc(11)}],800,245,46,E1);
        rsLigne(c,T,[{s:'2',t:kc(12)},{s:'×',t:kc(13)},{s:'2',t:kc(14)},{s:'=',t:kc(15)},{s:'4',t:kc(15)}],800,320,46,E2);
        rsLigne(c,T,[{s:'et',t:kc(16)},{s:'1',t:kc(17)}],800,395,46,E3);
        rsLigne(c,T,[{s:'16',t:kc(20),coul:E0},{s:'+',t:kc(21)},{s:'9',t:kc(22),coul:E1},{s:'+',t:kc(23)},{s:'4',t:kc(24),coul:E2},{s:'+',t:kc(25)},{s:'1',t:kc(26),coul:E3}],800,480,48);
        rsLigne(c,T,[{s:'=',t:kc(27)},{s:'30 caisses',t:kc(27),coul:OK}],800,560,52);
        return; }
      if(T>=S.de){ /* le défi : une pyramide de 4 étages ; 4 sur 4, 3 sur 3, 2 sur 2, 1 en haut ; combien de caisses ? */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), o={e:80,ox:80,oy:572};
        c.fillStyle='#8a5a2b'; c.fillRect(-120,572,640,12);
        smC16Olivier(c,-45,572,.6,T,'bas');
        const u=[ap(T,kd(16),.5),ap(T,kd(21),.5),ap(T,kd(25),.5),ap(T,kd(29),.5)];
        fondu(c,ap(T,kd(5),.5),q=>smC16Cubes(q,PYR4,o,{coul:parEtage(u)}));
        rsLigne(c,T,[{s:'4',t:kd(9)},{s:'étages',t:kd(10)}],800,160,46,JA);
        rsLigne(c,T,[{s:'au sol :',t:kd(12)},{s:'4',t:kd(16)},{s:'×',t:kd(18)},{s:'4',t:kd(19)}],800,235,44,E0);
        rsLigne(c,T,[{s:'puis',t:kd(20)},{s:'3',t:kd(21)},{s:'×',t:kd(22)},{s:'3',t:kd(23)}],800,305,44,E1);
        rsLigne(c,T,[{s:'puis',t:kd(24)},{s:'2',t:kd(25)},{s:'×',t:kd(26)},{s:'2',t:kd(27)}],800,375,44,E2);
        rsLigne(c,T,[{s:'et',t:kd(28)},{s:'1',t:kd(29)},{s:'en haut',t:kd(31)}],800,445,44,E3);
        if(T>=kd(35)) etiqCraie(c,'combien de caisses ?',800,520,40*zz(T,kd(35)),AL_BLANC,SF);
        return; }
      if(T>=S.q2){ /* question 2 : la pyramide 9 + 4 + 1, le chat dessus ; réponse : 9 + 4 + 1 = 14 */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), o={e:70,ox:110,oy:400}, enRep=T>=S.r2;
        c.fillStyle='#8a5a2b'; c.fillRect(70,400,370,12);
        const L=[PYR3.filter(p=>p[1]===0),PYR3.filter(p=>p[1]===1),PYR3.filter(p=>p[1]===2)];
        fondu(c,ap(T,kq(5),.5),q=>smC16Cubes(q,L[0],o,{coul:parEtage()}));
        fondu(c,ap(T,kq(8),.5),q=>smC16Cubes(q,L[1],o,{coul:parEtage()}));
        fondu(c,ap(T,kq(13),.5),q=>smC16Cubes(q,L[2],o,{coul:parEtage()}));
        const [cx,cy]=smC16Dessus(o,[1,2,1]);
        fondu(c,ap(T,kq(19),.5),q=>{ smC16Chat(q,cx+3,cy,.48,T,1); smC16Zzz(q,cx+40,cy-52,T,1,.8); });
        if(!enRep){ smC16Olivier(c,-45,700,.62,T,'bas');
          if(T>=kq(7)) etiqCraie(c,'9 au sol',270,460,38*zz(T,kq(7)),E0,SF);
          if(T>=kq(11)) etiqCraie(c,'4 au 1er étage',270,520,38*zz(T,kq(11)),E1,SF);
          if(T>=kq(16)) etiqCraie(c,'1 en haut',270,586,38*zz(T,kq(16)),E2,SF);
          if(T>=kq(23)) etiqCraie(c,'combien de caisses ?',270,645,36*zz(T,kq(23)),AL_BLANC,SF);
          return; }
        rsLigne(c,T,[{s:'9',t:kr(5),coul:E0},{s:'+',t:kr(6)},{s:'4',t:kr(7),coul:E1},{s:'+',t:kr(8)},{s:'1',t:kr(9),coul:E2},{s:'=',t:kr(10)},{s:'14 caisses',t:kr(10),coul:OK}],260,475,38);
        if(T>=kr(14)) etiqCraie(c,'B : que le sol ✗',260,550,32*zz(T,kr(14)),RO,SF);
        if(T>=kr(25)) etiqCraie(c,'C : 9 à chaque étage ✗',260,615,32*zz(T,kr(25)),RO,SF);
        return; }
      if(T>=S.pi){ /* le piège : dans une pyramide, chaque étage est plus petit ; je ne multiplie pas, j'additionne */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), o={e:95,ox:100,oy:640};
        c.fillStyle='#8a5a2b'; c.fillRect(60,640,470,12);
        fondu(c,ap(T,kp(5),.5),q=>smC16Cubes(q,PYR3,o,{coul:parEtage()}));
        if(T>=kp(6)) etiqCraie(c,'chaque étage',790,180,42*zz(T,kp(6)),AL_BLANC,SF);
        if(T>=kp(10)) etiqCraie(c,'est plus petit',790,245,42*zz(T,kp(10)),AL_BLANC,SF);
        if(T>=kp(17)) etiqCraie(c,'je ne multiplie pas ✗',790,350,40*zz(T,kp(17)),RO,SF);
        if(T>=kp(20)) etiqCraie(c,'je compte chaque étage',790,445,38*zz(T,kp(20)),JA,SF);
        if(T>=kp(24)) etiqCraie(c,'puis j’additionne : +',790,525,40*zz(T,kp(24)),OK,SF);
        return; }
      if(T>=S.q1){ /* question 1 : un bloc de 5 × 2 × 3 ; réponse : 5 × 2 = 10 par étage, 3 × 10 = 30 */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), o={e:64,ox:90,oy:380}, enRep=T>=S.r1;
        c.fillStyle='#8a5a2b'; c.fillRect(50,380,440,12);
        const bas=BLOC.filter(p=>p[1]===0), haut=BLOC.filter(p=>p[1]>0);
        const seul=enRep?(T<kr(9)?ap(T,kr(2),.4):(T<kr(25)?1-ap(T,kr(9),.4):ap(T,kr(25),.4))):0;
        const coul=enRep?parEtage([ap(T,kr(2),.4),ap(T,kr(9),.4),ap(T,kr(9),.4)]):BOIS;
        fondu(c,ap(T,kq(4),.5),q=>{ smC16Cubes(q,bas,o,{coul,lw:3}); smC16Fondu(q,1-.7*seul,q2=>smC16Cubes(q2,haut,o,{coul,lw:3})); });
        if(T>=kq(7)) etiqCraie(c,'5',250,425,36*zz(T,kq(7)),JA,SF);
        if(T>=kq(10)) etiqCraie(c,'2',72,128,36*zz(T,kq(10)),JA,SF);
        if(T>=kq(14)) etiqCraie(c,'3',55,284,36*zz(T,kq(14)),JA,SF);
        if(!enRep){ smC16Olivier(c,-45,700,.62,T,'bas');
          if(T>=kq(12)) etiqCraie(c,'5 de long, 2 de large',280,486,36*zz(T,kq(12)),AL_BLANC,SF);
          if(T>=kq(15)) etiqCraie(c,'3 étages',280,555,38*zz(T,kq(15)),JA,SF);
          if(T>=kq(20)) etiqCraie(c,'combien en tout ?',280,625,38*zz(T,kq(20)),AL_BLANC,SF);
          return; }
        /* A : les 8 caisses cachées, oubliées (elles paraissent en pointillé, de « ne compte » à « B ») */
        if(T>=kr(18)&&T<kr(25)){ const a=ap(T,kr(18),.5)*(T<kr(24)?1:1-ap(T,kr(24),.4)); for(const p of BCACHE) smC16Fantome(c,p,o,RO,a); }
        rsLigne(c,T,[{s:'un étage :',t:kr(2)},{s:'5',t:kr(4)},{s:'×',t:kr(5)},{s:'2',t:kr(6)},{s:'=',t:kr(7)},{s:'10',t:kr(7),coul:E0}],270,488,36);
        rsLigne(c,T,[{s:'3',t:kr(11)},{s:'×',t:kr(12)},{s:'10',t:kr(13)},{s:'=',t:kr(14)},{s:'30 caisses',t:kr(14),coul:OK}],270,552,40);
        if(T>=kr(18)) etiqCraie(c,'A : celles qu’on voit ✗',270,620,32*zz(T,kr(18)),RO,SF);
        if(T>=kr(25)) etiqCraie(c,'B : oublie le dessus ✗',270,682,32*zz(T,kr(25)),RO,SF);
        return; }
      if(T>=S.e3){ /* les caisses du dessous portent celles du dessus : sous la caisse du haut, deux caisses cachées */
        const ka=i=>K('04-caches',i), o={e:90,ox:120,oy:640};
        c.fillStyle='#8a5a2b'; c.fillRect(80,640,420,12);
        fondu(c,ap(T,ka(0),.5),q=>smC16Cubes(q,CACH,o));
        if(T>=ka(12)) smC16Contour(c,[0,2,1],o,JA,7,ap(T,ka(12),.4));
        if(T>=ka(14)) etiqCraie(c,'en haut',375,300,40*zz(T,ka(14)),JA,SF);
        smC16Fantome(c,[0,1,1],o,OK,ap(T,ka(20),.4)); smC16Fantome(c,[0,0,1],o,OK,ap(T,ka(21),.4));
        if(T>=ka(4)) etiqCraie(c,'le dessous porte',790,170,42*zz(T,ka(4)),AL_BLANC,SF);
        if(T>=ka(7)) etiqCraie(c,'le dessus',790,242,42*zz(T,ka(7)),AL_BLANC,SF);
        alProg(c,[[ka(12),'une caisse en haut']],T,790,335,40,JA);
        alProg(c,[[ka(18),'forcément'],[ka(20),'forcément des caisses'],[ka(22),'forcément des caisses sous elle']],T,790,425,34,OK);
        if(T>=ka(28)) etiqCraie(c,'on ne les voit pas !',790,505,38*zz(T,ka(28)),AL_BLANC,SF);
        return; }
      if(T>=S.e2){ /* je compte par étages : 4 × 3 = 12 ; deux étages pareils : 2 × 12 = 24 */
        const ke=i=>K('03-etages',i), o={e:100,ox:70,oy:620};
        c.fillStyle='#8a5a2b'; c.fillRect(30,620,580,12);
        if(T>=ke(4)) etiqCraie(c,'par étages',820,150,50*zz(T,ke(4)),JA,SF);
        fondu(c,ap(T,ke(6),.5),q=>smC16Cubes(q,ETA1,o,{coul:E0}));
        fondu(c,ap(T,ke(17),.5),q=>smC16Cubes(q,ETA2,o,{coul:E1}));
        if(T>=ke(8)) etiqCraie(c,'4',270,668,40*zz(T,ke(8)),JA,SF);
        if(T>=ke(11)) etiqCraie(c,'3',600,560,40*zz(T,ke(11)),JA,SF);
        rsLigne(c,T,[{s:'4',t:ke(12)},{s:'×',t:ke(13)},{s:'3',t:ke(14)},{s:'=',t:ke(15)},{s:'12 caisses',t:ke(15),coul:E0}],820,300,42);
        rsLigne(c,T,[{s:'2',t:ke(20)},{s:'×',t:ke(21)},{s:'12',t:ke(22)},{s:'=',t:ke(23)},{s:'24 caisses',t:ke(23),coul:E1}],820,420,42);
        return; }
      if(T>=S.e1){ /* sur le dessin, des faces ; une caisse en montre 3, une autre aucune ; compter les faces ne marche pas */
        const kf=i=>K('02-faces',i), o={e:110,ox:90,oy:600}, VF=smC16Vues(FACES);
        c.fillStyle='#8a5a2b'; c.fillRect(50,600,500,12);
        fondu(c,ap(T,kf(2),.5),q=>smC16Cubes(q,FACES,o));
        if(T>=kf(6)&&T<kf(16)){ const a=ap(T,kf(6),.5)*(T<kf(9)?1:.35); c.save(); c.globalAlpha=a; c.lineJoin='round';
          for(const [p,fs] of VF) for(const f of fs){ c.fillStyle='rgba(255,212,59,.28)'; c.strokeStyle=JA; c.lineWidth=5; smC16Poly(c,smC16Face(o,p,f)); c.fill(); c.stroke(); } c.restore(); }
        if(T>=kf(9)){ const a=ap(T,kf(9),.4); c.save(); c.globalAlpha=a; c.lineJoin='round'; for(const f of ['av','haut','dr']){ c.fillStyle='rgba(140,233,154,.45)'; c.strokeStyle=OK; c.lineWidth=6; smC16Poly(c,smC16Face(o,[2,1,0],f)); c.fill(); c.stroke(); } c.restore(); }
        if(T>=kf(13)) etiqCraie(c,'3 faces',612,380,42*zz(T,kf(13)),OK,SF);
        smC16Fantome(c,[0,0,1],o,RO,ap(T,kf(15),.4));
        if(T>=kf(15)) etiqCraie(c,'aucune face !',220,660,40*zz(T,kf(15)),RO,SF);
        if(T>=kf(6)) etiqCraie(c,'je vois des faces',800,175,46*zz(T,kf(6)),JA,SF);
        if(T>=kf(16)) etiqCraie(c,'compter les faces :',800,520,42*zz(T,kf(16)),AL_BLANC,SF);
        if(T>=kf(21)) etiqCraie(c,'ça ne marche pas ✗',800,592,42*zz(T,kf(21)),RO,SF);
        return; }
      if(T>=S.sit-.35){ /* Olivier, cariste : son chariot élévateur, les caisses empilées, l'entrepôt, le chat tout en haut */
        const ks=i=>K('01-situation',i), yB=690, o={e:90,ox:735,oy:yB};
        c.fillStyle='#8a5a2b'; c.fillRect(-90,yB,1150,12);
        fondu(c,ap(T,ks(17),.6)*.55,q=>smC16Rayon(q,700,1040,120,yB));
        smC16Olivier(c,40,yB,1.2,T,T>=ks(7)&&T<ks(19)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'cariste',430,60,52*zz(T,ks(6)),JA);
        const lev=T<ks(12)?0:Math.min(1,(T-ks(12))/Math.max(.8,ks(18)-ks(12))), hF=12+178*lev*lev*(3-2*lev);
        fondu(c,ap(T,ks(9),.5),q=>smC16Chariot(q,250,yB,1,hF,(q2,xg,yb)=>smC16Cubes(q2,[[0,0,0]],{e:90,ox:xg,oy:yb},{lw:4})));
        if(T>=ks(10)) etiqCraie(c,'chariot élévateur',440,235,44*zz(T,ks(10)),AL_BLANC);
        fondu(c,ap(T,ks(13),.5),q=>smC16Cubes(q,SITU,o));
        if(T>=ks(21)){ const [cx,cy]=smC16Dessus(o,[.5,2,.5]); smC16Fondu(c,ap(T,ks(21),.5),q=>smC16Chat(q,cx,cy,.62,T,1));
          smC16Zzz(c,cx+50,cy-74,T,ap(T,ks(25),.5)); }
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A et B) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
