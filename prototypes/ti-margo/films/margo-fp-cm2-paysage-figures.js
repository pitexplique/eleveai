/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 87 : « Les logos du graphiste », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-figures-paysage.json.
   Rayan, graphiste : polygone = figure fermée faite de segments ; nommer par les côtés (3 → 6) ; le cercle n'en est pas un.
   Q1 la maison du logo (5 côtés) → B pentagone ; Q2 lequel n'est pas un polygone → C le demi-disque.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP87P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP87P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP87P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP87P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP87P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP87P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP87P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP87P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP87P(c,txt,0,0,taille,'','',false); texteFP87P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP87P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP87P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R, tourné de rot ; renvoie ses sommets */
function polyFP87P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceFP87P(c,P,{fond=null,trait='#212529',lw=8}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* LES CÔTÉS qui clignotent (rose) */
function clignoteFP87P(c,P,T){ c.strokeStyle=`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`; c.lineWidth=12; c.lineCap='round'; P.forEach((p,i)=>{ c.beginPath(); c.moveTo(...p); c.lineTo(...P[(i+1)%P.length]); c.stroke(); }); }
/* LE NUMÉRO du côté i (de P[i] à P[i+1]), dans une pastille posée à l'extérieur, à d px du milieu du côté ; le côté passe en rose */
function numFP87P(c,P,i,{d=46,r=30,taille=40}={}){ const n=P.length, cx=P.reduce((a,p)=>a+p[0],0)/n, cy=P.reduce((a,p)=>a+p[1],0)/n, p=P[i], q=P[(i+1)%n];
  const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, L=Math.hypot(q[0]-p[0],q[1]-p[1]); let ux=(q[1]-p[1])/L, uy=-(q[0]-p[0])/L; if(ux*(mx-cx)+uy*(my-cy)<0){ ux=-ux; uy=-uy; }
  c.strokeStyle='#e64980'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke();
  c.fillStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(mx+ux*d,my+uy*d,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#c2255c'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i+1),mx+ux*d,my+uy*d+2); }
/* LES LOGOS : triangle, carré, hexagone (côtés droits) et rond ; k = taille */
const LOGOS_FP87P={tri:(x,y,R)=>polyFP87P(3,x,y+R*.18,R*1.12), car:(x,y,R)=>polyFP87P(4,x,y,R*1.15,-Math.PI/4), hex:(x,y,R)=>polyFP87P(6,x,y,R,0), pen:(x,y,R)=>polyFP87P(5,x,y+R*.08,R)};
function logoFP87P(c,genre,x,y,R,{fond,lw=8,T=0,clig=false}={}){ if(genre==='rond'){ c.fillStyle=fond; c.strokeStyle='#212529'; c.lineWidth=lw; c.beginPath(); c.arc(x,y,R*.95,0,7); c.fill(); c.stroke(); return null; }
  const P=LOGOS_FP87P[genre](x,y,R); traceFP87P(c,P,{fond,lw}); if(clig) clignoteFP87P(c,P,T); return P; }

FILMS['figures']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.79,'01-polygone':7.67,'02-nommer':13.33,'03-cercle':7.34,'04-question':18.665,'04b-reponse':12.505,'05-question':14.34,'05b-reponse':11.87,'06-appris':10.995,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-polygone':1.2,'02-nommer':1.2,'03-cercle':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['figures'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-polygone'), m2=M('02-nommer'), m3=M('03-cercle'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Rayan')-.08;
  const COUL={tri:'#ffa94d',car:'#74c0fc',hex:'#8ce99a',rond:'#ffd43b',pen:'#e599f7'};
  /* la maison du logo : sol, 2 murs, 2 pans de toit (pentagone, symétrique) */
  const MAISON=[[90,470],[90,310],[240,150],[390,310],[390,470]];

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP87P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP87P(c,T,mA('polygone'),'polygone : fermé, fait de segments',-60,170,56,CRAIE.jaune,1180);
      ligneFP87P(c,T,mA('compte'),'je compte ses côtés pour le nommer',-60,320,56,CRAIE.jaune,1180);
      ligneFP87P(c,T,mA('triangle'),'3 : triangle',-60,470,52,CRAIE.blanc||'#f8f9fa',520); ligneFP87P(c,T,mA('quadrilatère'),'4 : quadrilatère',520,470,52,CRAIE.blanc||'#f8f9fa',600);
      ligneFP87P(c,T,mA('pentagone'),'5 : pentagone',-60,600,52,CRAIE.blanc||'#f8f9fa',520); ligneFP87P(c,T,mA('hexagone'),'6 : hexagone',520,600,52,CRAIE.blanc||'#f8f9fa',600);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : lequel n'est pas un polygone */
      c.fillStyle='#f8f9fa'; c.fillRect(-120,0,640,720);
      logoFP87P(c,'hex',0,330,80,{fond:COUL.hex}); logoFP87P(c,'tri',200,330,80,{fond:COUL.tri});
      c.fillStyle=COUL.rond; c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.moveTo(325,380); c.arc(410,380,85,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke();
      if(!rep){ et(n2('polygone'),`pas un polygone${NBSP}?`,190,110,54,ROSE,{lueur:1,maxW:560}); }
      else { if(T>=p2('bord')&&T<p2('Un')+1){ c.strokeStyle=`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`; c.lineWidth=14; c.beginPath(); c.arc(410,380,85,Math.PI,2*Math.PI); c.stroke(); }
        et(p2('arrondi'),['un bord arrondi','→ pas un polygone'],190,110,46,ROUGE,{maxW:580});
        et(p2("L'hexagone"),['hexagone et triangle :','des polygones'],190,600,44,VERT,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : la maison du logo */
      c.fillStyle='#f8f9fa'; c.fillRect(-120,0,640,720); traceFP87P(c,MAISON,{fond:'#ffd8a8',lw:9});
      c.fillStyle='#a0642c'; c.fillRect(212,425,56,45);
      if(!rep){ if(T>=n1('murs')&&T<n1('Quel')){ c.strokeStyle='#e64980'; c.lineWidth=12; for(const [p,q] of [[0,1],[3,4],[4,0],[1,2],[2,3]].filter((_,i)=>T>=[n1('murs'),n1('murs'),n1('sol'),n1('toit'),n1('toit')][i])){ c.beginPath(); c.moveTo(...MAISON[p]); c.lineTo(...MAISON[q]); c.stroke(); } }
        et(n1('murs'),'2 murs',240,360,40,BLEU); et(n1('sol'),'1 sol',240,552,42,BLEU); et(n1('toit'),'2 pans de toit',240,90,44,BLEU,{maxW:560}); }
      else { const ord=[4,0,1,2,3]; ['un','deux','trois','quatre','cinq'].forEach((w,i)=>{ if(T>=p1(w)) numFP87P(c,MAISON,ord[i]); });
        et(p1('pentagone'),`5 côtés${NBSP}: pentagone`,240,90,46,VERT,{lueur:T<p1('Un')?1:0,maxW:560});
        et(p1('quadrilatère'),'✗ A : 4 côtés',240,604,36,ROUGE); et(p1('hexagone'),'✗ C : 6 côtés',240,668,36,ROUGE); }
    } else if(T>=l3){ /* le cercle */
      const g=.5+.5*Math.sin(T*5); c.fillStyle=`rgba(255,212,59,${.25*g})`; c.beginPath(); c.arc(260,370,215,0,7); c.fill();
      c.fillStyle=COUL.rond; c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.beginPath(); c.arc(260,370,180,0,7); c.fill(); c.stroke();
      et(m3('rond'),['cercle :','aucun côté droit'],830,260,52,BLEU,{maxW:600}); et(m3("n'est"),'✗ pas un polygone',830,480,52,ROUGE,{lueur:1,maxW:600});
    } else if(T>=l2){ /* nommer : compter les côtés */
      et(m2('compte'),'je compte ses côtés',530,80,52,ORANGE);
      [['tri','Trois','3 côtés : triangle',-80,250],['car','Quatre','4 côtés : quadrilatère',520,250],['pen','Cinq','5 côtés : pentagone',-80,500],['hex','Six','6 côtés : hexagone',520,500]].forEach(([g,w,txt,x,y])=>{ if(T<m2(w)) return;
        logoFP87P(c,g,x+20,y,62,{fond:COUL[g],lw:7}); ligneFP87P(c,T,m2(w),txt,x+110,y,40,'#f8f9fa',440); });
    } else if(T>=l1){ /* polygone */
      const clig=T>=m1('segments')&&T<m1('segments')+1.6||T>=m1('côtés');
      [['tri',-10],['car',300],['hex',610]].forEach(([g,x])=>logoFP87P(c,g,x,300,105,{fond:COUL[g],T,clig}));
      c.save(); c.globalAlpha=.7; logoFP87P(c,'rond',930,300,105,{fond:COUL.rond}); c.restore();
      et(m1('polygone'),['polygone :','figure fermée, faite de segments'],450,560,50,VERT,{lueur:T<m1('Ses')?1:0,maxW:900});
      et(m1('côtés'),'ses segments = ses côtés',450,80,48,ORANGE,{maxW:900});
    } else { /* l'accroche : le bureau du graphiste */
      c.fillStyle='#f1f3f5'; c.fillRect(-120,0,1300,720); c.fillStyle='#ced4da'; c.fillRect(-120,600,1300,120);
      c.fillStyle='#343a40'; c.beginPath(); c.roundRect(520,110,620,380,18); c.fill(); c.fillStyle='#fff'; c.fillRect(544,134,572,332); c.fillStyle='#495057'; c.fillRect(800,490,60,70); c.fillRect(730,555,200,18);
      const z=T>=m0('logos')?1:0; if(z){ logoFP87P(c,'tri',690,215,62,{fond:COUL.tri,lw:6}); logoFP87P(c,'car',970,215,62,{fond:COUL.car,lw:6}); logoFP87P(c,'hex',690,385,62,{fond:COUL.hex,lw:6}); logoFP87P(c,'rond',970,385,62,{fond:COUL.rond,lw:6}); }
      persoFP87P(c,200,720,.98,{peau:'#c68642',cheveux:'#1a1008',haut:'#f76707',bas:'#343a40',mains:[[-70,-250],[110,-330]]});
      /* le casque audio autour du cou */
      c.strokeStyle='#212529'; c.lineWidth=10; c.beginPath(); c.arc(200,720-.98*402,46,.15*Math.PI,.85*Math.PI); c.stroke(); c.fillStyle='#212529'; for(const dx of [-44,44]){ c.beginPath(); c.ellipse(200+dx,720-.98*388,15,21,0,0,7); c.fill(); }
      et(m0('Rayan'),'Rayan',200,60,54,BLEU); et(m0('graphiste'),'graphiste',830,60,48,VERT); et(m0('figures'),'des figures !',830,650,48,ORANGE,{lueur:1});
    }
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[phraseE('2 murs, 1 sol,',[n1('deux'),n1('murs'),n1('un'),n1('sol')]),phraseE('2 pans de toit.',[n1('deux',2),n1('pans'),n1('de'),n1('toit')]),phraseE(`Quel est ce polygone${NBSP}?`,[n1('Quel'),n1('est'),n1('ce'),n1('polygone')])],['<span class="deux">un<br>quadrilatère</span>','<span class="deux">un<br>pentagone</span>','<span class="deux">un<br>hexagone</span>'],[phraseE('1, 2, 3, 4, 5 côtés',[p1('un'),p1('deux'),p1('trois'),p1('quatre'),p1('cinq'),p1('côtés')]),phraseE(`${NBSP}: un pentagone`,[p1("C'est"),p1('un',2),p1('pentagone')])]),
    question('05-question','05b-reponse','C',[phraseE('Lequel de ces 3 logos',[n2('Lequel'),n2('de'),n2('ces'),n2('trois'),n2('logos')]),phraseE(`n'est pas un polygone${NBSP}?`,[n2("n'est"),n2('pas'),n2('un'),n2('polygone')])],['<span class="deux">l\'hexagone</span>','<span class="deux">le triangle</span>','<span class="deux">le<br>demi-disque</span>'],[phraseE('un bord arrondi',[p2('un'),p2('bord'),p2('arrondi')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-polygone')-.3,'C\'est un<br>polygone&nbsp;?');
  return { clips,FIN,titre:"Les logos du graphiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
