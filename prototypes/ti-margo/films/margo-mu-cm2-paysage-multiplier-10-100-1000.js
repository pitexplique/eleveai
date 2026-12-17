/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 24 : « Les écheveaux de la teinturière » (micro multiplication_puissance_dix), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-10-100-1000-paysage.json.
   Un écheveau : 48 m. 48 × 10 = 480, × 100 = 4 800, × 1 000 = 48 000 : les chiffres montent d'1, 2, 3 colonnes vers la gauche ; 2,35 × 10 = 23,5 ; la virgule reste fixe.
   Q1 : 0,25 × 100 ? A 2,5, B 25, C 0,0025 → B. Q2 : 3,7 × 1 000 ? A 3 700, B 370, C 37 000 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU24P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU24P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU24P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU24P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU24P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU24P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU24P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU24P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi dm m c d u di ce ;
   chif = [[t, 'chiffre', colonne, {vers, t0, t1, coul, fin}], …] (il monte vers la colonne « vers » entre t0 et t1 ; fin = l'instant où il s'efface) ; la virgule, rouge et fixe, entre unités et dixièmes. */
function tableauMU24P(c,T,x,y,w,rangs,chif,{tE=42,hM=190}={}){
  const N={dm:'dizaines de mille',m:'milliers',c:'centaines',d:'dizaines',u:'unités',di:'dixièmes',ce:'centièmes'}, K={dm:'#ffa8a8',m:'#b197fc',c:'#faa2c1',d:'#ffc078',u:'#74c0fc',di:'#63e6be',ce:'#e599f7'};
  const n=rangs.length, h=Math.min(w*1.12,hM), x0=x-n*w/2, X=i=>x0+w*(i+.5); c.save(); c.font=`800 ${tE}px "Segoe UI"`;
  const etages=Math.max(...rangs.map(r=>c.measureText(N[r]).width))>w*.92?2:1, hE=tE*1.4, haut=y-h/2-hE*etages; c.restore();
  const yN=i=>etages===2&&i%2===0?y-h/2-hE*1.52:y-h/2-hE*.5, iu=rangs.indexOf('u'), V=rangs.includes('di');
  c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0,y-h/2,n*w,h); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y-h/2,n*w,h); c.lineWidth=3.5; c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2); c.lineTo(x0+i*w,V&&i===iu+1?y+h*.1:y+h/2); } c.stroke();
  if(etages===2){ c.lineWidth=3; rangs.forEach((r,i)=>{ if(i%2===0){ c.strokeStyle=K[r]; c.beginPath(); c.moveTo(X(i),y-h/2-hE*.98); c.lineTo(X(i),y-h/2-5); c.stroke(); } }); }
  rangs.forEach((r,i)=>ecrire(c,N[r],X(i),yN(i),tE,K[r]));
  const td=Math.min(w*.86,h*.84); for(const [t,s,i,{vers=null,t0=0,t1=1,coul='#f8f9fa',fin=1e9}={}] of chif) if(T>=t&&T<fin+.35){ const q=vers==null?0:entreE(T,t0,t1), e=q*q*(3-2*q), xx=X(i)+(vers==null?0:(X(vers)-X(i))*e); c.save(); c.globalAlpha=T<fin?1:Math.max(0,1-(T-fin)/.35); ecrire(c,s,xx,y+h*.03-Math.sin(e*Math.PI)*h*.1,td*Math.min(1.12,zoom(T,t,.4)),coul); c.restore(); }
  if(V){ const xv=x0+(iu+1)*w; ecrire(c,',',xv,y+h*.06,td*1.15,'#ff6b6b'); }
  return {X,haut,bas:y+h/2}; }
/* Les SAUTS : n colonnes vers la GAUCHE, sous le tableau, depuis la colonne i ; u = de 0 à n */
function sautsMU24P(c,X,y,i,n,u,coul='#ffa94d'){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let k=0;k<n&&u>k;k++){ const a=X(i-k)-8, b=X(i-k-1)+8, p=Math.min(1,u-k), m=(a+b)/2, r=(a-b)/2; c.beginPath(); c.ellipse(m,y,r,30,0,0,p*Math.PI); c.stroke(); if(p>=1){ c.beginPath(); c.moveTo(b-3,y-21); c.lineTo(b+19,y+5); c.lineTo(b-9,y+7); c.closePath(); c.fill(); } } }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU24P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle='#ff7a00'; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle='#e9ff70'; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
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
/* Un ÉCHEVEAU de laine suspendu : (x, y) = le haut de la boucle, h = la hauteur ; coul, bord = la laine et ses fils */
function echeveauMU24P(c,x,y,h,coul,bord,{a=0,txt=null}={}){ c.save(); c.translate(x,y); c.rotate(a); const w=h*.4; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=Math.max(2.5,h*.018); c.beginPath(); c.moveTo(-w*.3,h*.04); c.quadraticCurveTo(0,-h*.05,w*.3,h*.04); c.quadraticCurveTo(w*.75,h*.5,w*.42,h*.95); c.quadraticCurveTo(0,h*1.06,-w*.42,h*.95); c.quadraticCurveTo(-w*.75,h*.5,-w*.3,h*.04); c.closePath(); c.fill(); c.stroke();
  c.lineWidth=Math.max(1.5,h*.011); for(const u of [-.66,-.33,0,.33,.66]){ c.beginPath(); c.moveTo(u*w*.28,h*.03); c.quadraticCurveTo(u*w*.74,h*.5,u*w*.42,h*.98); c.stroke(); } c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(2,h*.012); c.beginPath(); c.roundRect(-w*.52,h*.4,w*1.04,h*.2,h*.03); c.fill(); c.stroke(); if(txt) ecrire(c,txt,0,h*.505,h*.14,'#212529'); c.restore(); }
/* Une CUVE de teinture : (x, yBas) = le milieu du bas */
function cuveMU24P(c,x,yBas,w,h,eau,T){ c.fillStyle='#9aa5b1'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x-w*.44,yBas); c.lineTo(x+w*.44,yBas); c.lineTo(x+w/2,yBas-h); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=7; c.beginPath(); c.moveTo(x-w*.475,yBas-h*.6); c.lineTo(x+w*.475,yBas-h*.6); c.stroke(); c.fillStyle=eau; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yBas-h,w/2,w*.12,0,0,7); c.fill(); c.stroke(); for(let k=0;k<3;k++){ const u=(T*.3+k*.33)%1; c.fillStyle=`rgba(255,255,255,${.45*(1-u)})`; c.beginPath(); c.arc(x-w*.25+k*w*.25+Math.sin(T*2+k)*6,yBas-h-10-u*90,9+u*14,0,7); c.fill(); } }
/* Un RUBAN enroulé, (x, y) = le centre */
function rubanMU24P(c,x,y,r,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+r*.72); c.lineTo(x+r*1.65,y+r*.72); c.lineTo(x+r*1.45,y+r*.86); c.lineTo(x+r*1.65,y+r); c.lineTo(x,y+r); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.6)'; for(const k of [.78,.58]){ c.beginPath(); c.arc(x,y,r*k,0,7); c.stroke(); } c.fillStyle='#f1f3f5'; c.strokeStyle='rgba(0,0,0,.4)'; c.beginPath(); c.arc(x,y,r*.34,0,7); c.fill(); c.stroke(); }

FILMS['multiplier-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.47, '01-fois10':11.26, '02-fois100-1000':8.99, '03-decimal':17.445, '04-question':18.265, '04b-reponse':12.75, '05-question':19.205, '05b-reponse':16.08, '06-appris':15.06, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-10-100-1000'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XG=205;
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Inès')-.08, OR='#ffc078', RO='#faa2c1', VE='#8ce99a', ZE={coul:'#ff8787'}, LAINE=[['#4dabf7','#1864ab'],['#ff8787','#c92a2a'],['#ffd43b','#e67700']];
  const ines=(c,x,y,s,mains)=>persoMU24P(c,x,y,s,{peau:'#b07a4a',haut:'#f783ac',bas:'#495057',tablier:'#e9ecef',taches:'#1c7ed6',bottes:1,chauss:'#2b8a3e',gants:'#ffd43b',cheveux:'#2b1a10',coupe:'long',coiffe:'foulard',mains});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU24P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU24P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const L=[[mA('dix'),'× 10 : ',mA("d'une"),'1 colonne'],[mA('cent'),'× 100 : ',mA('deux'),'2 colonnes'],[mA('mille'),`× 1${NBSP}000 : `,mA('trois'),'3 colonnes']];
      et(mA('chaque'),'chaque chiffre monte vers la gauche',528,105,62,ORANGE,{maxW:1180}); L.forEach(([t,a,t2,b],k)=>li([[t,a],[t2,b,VERT]],200,[270,420,570][k],62,{maxW:580}));
      li([[mA('Quarante-huit'),'48 × 100'],[mA('quatre'),' = '],[mA('quatre'),`4${NBSP}800`,VERT]],845,320,84,{maxW:590}); li([[mA('Deux',2),'2,35 × 10'],[mA('vingt-trois'),' = '],[mA('vingt-trois'),'23,5',VERT]],845,520,84,{maxW:590,lueur:T>=mA('vingt-trois')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 1 000 rubans de 3,7 m ; réponse : 3 700 */
      ardoise(c);
      if(T<r2){ const t=n2('mille'); for(let k=0;k<24;k++) if(T>=t-.2+k*.03) rubanMU24P(c,-60+(k%6)*98,240+Math.floor(k/6)*84,32,['#4dabf7','#ff8787','#ffd43b','#69db7c','#b197fc'][(k*2+Math.floor(k/6))%5]); et(t,`1${NBSP}000 rubans`,XG,54,56,BLEU); et(n2('trois'),'de 3,7 m chacun',XG,150,50,ORANGE); if(T>=n2('Combien')) li([[n2('Combien'),`3,7 × 1${NBSP}000 = ?`,ROSE]],XG,630,76,{lueur:1,maxW:535}); }
      else { const tm=p2('monte'), t1=tm+1.5, tz=p2('zéros'), tf=p2('Trois',3), tB=P2('B'), tC=P2('C'), t3=p2('trois',2), t7=p2('sept'); const {X,bas}=tableauMU24P(c,T,XG,212,104,['m','c','d','u','di'],[[r2,'3',3,{vers:0,t0:tm,t1,coul:T>=t3&&T<t7?'#ffd43b':OR}],[r2,'7',4,{vers:1,t0:tm+.15,t1:t1+.15,coul:T>=t7&&T<tz?'#ffd43b':RO}],[tz,'0',2,ZE],[tz+.25,'0',3,ZE]],{tE:36});
        sautsMU24P(c,X,bas+16,3,3,entreE(T,tm,t1)*3); et(p2('trois'),'3 colonnes',XG,bas+80,38,ORANGE); li([[r2,`3,7 × 1${NBSP}000`],[tf,' = '],[tf,`3${NBSP}700`,VERT]],XG,466,72,{maxW:535,lueur:T>=tf&&T<tB?1:0});
        et(tB,'✗ B : × 100',XG,580,50,ROUGE); et(tC,`✗ C : × 10${NBSP}000`,XG,670,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 100 écheveaux de 0,25 kg ; réponse : 25 */
      ardoise(c);
      if(T<r1){ const t=n1('cent'); c.strokeStyle='#c98f4d'; c.lineWidth=12; c.lineCap='round'; for(const y of T>=t?[140,335]:[190]){ c.beginPath(); c.moveTo(-95,y); c.lineTo(505,y); c.stroke(); } if(T<t) echeveauMU24P(c,XG,180,330,...LAINE[0]); else for(let k=0;k<14;k++) if(T>=t+k*.05) echeveauMU24P(c,-58+(k%7)*86,k<7?132:327,170,...LAINE[k%3]);
        li([[n1('Un'),'1 écheveau : '],[n1('zéro'),'0,25 kg']],XG,65,56,{coul:BLEU,maxW:580}); if(T>=t) li([[t,'0,25 × 100 = ?',ROSE]],XG,630,80,{lueur:1,maxW:535}); }
      else { const tm=p1('monte'), t1=tm+1.4, tz=p1('zéro'), tf=p1('devient'), tA=P1('A'), tC=P1('C'); const {X,bas}=tableauMU24P(c,T,XG,200,128,['d','u','di','ce'],[[r1,'0',1,{fin:tm+.1}],[r1,'2',2,{vers:0,t0:tm,t1,coul:OR}],[r1,'5',3,{vers:1,t0:tm+.15,t1:t1+.15,coul:RO}]],{tE:38});
        sautsMU24P(c,X,bas+16,2,2,entreE(T,tm,t1)*2); et(p1('deux'),'2 colonnes',XG,bas+80,38,ORANGE); li([[r1,'0,25 × 100'],[tf,' = '],[tf,'25',VERT]],XG,470,74,{maxW:535,lueur:T>=tf&&T<tA?1:0});
        et(tA,'✗ A : une seule colonne',XG,580,50,ROUGE,{maxW:556}); et(tC,'✗ C : divisé, pas multiplié',XG,668,50,ROUGE,{maxW:556}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : avec un décimal, la virgule reste fixe */
      ardoise(c); const t=m3('deux'), t10=m3('dix'), tf=m3('vingt-trois'), t100=m3('cent'), tg=m3('deux',2), tv=m3('virgule',3), B=T>=t100-.1;
      const ch=B?[[t100-.1,'2',2,{vers:0,t0:t100+.25,t1:t100+1.2,coul:OR}],[t100-.1,'3',3,{vers:1,t0:t100+.3,t1:t100+1.25,coul:RO}],[t100-.1,'5',4,{vers:2,t0:t100+.35,t1:t100+1.3,coul:VE}]]:[[t,'2',2,{vers:1,t0:t10,t1:t10+.9,coul:OR}],[t+.2,'3',3,{vers:2,t0:t10+.05,t1:t10+.95,coul:RO}],[t+.4,'5',4,{vers:3,t0:t10+.1,t1:t10+1,coul:VE}]];
      const {X,bas}=tableauMU24P(c,T,528,225,200,['c','d','u','di','ce'],ch,{tE:46}); if(T>=tv){ const u=.5+.5*Math.sin(T*6); c.strokeStyle=`rgba(255,212,59,${.5+.5*u})`; c.lineWidth=8; c.beginPath(); c.arc(528-500+600,250,52,0,7); c.stroke(); }
      if(B) sautsMU24P(c,X,bas+16,2,2,entreE(T,t100+.25,t100+1.2)*2); else if(T>=t10) sautsMU24P(c,X,bas+16,2,1,entreE(T,t10,t10+.9));
      if(T<t10) et(t,'1 cuve : 2,35 kg de poudre de couleur',528,470,60,BLEU,{maxW:1180}); else { li([[t10,'2,35 × 10'],[tf,' = '],[tf,'23,5',VERT]],220,480,74,{maxW:590}); li([[t100,'2,35 × 100'],[tg,' = '],[tg,'235',VERT]],845,480,74,{maxW:600}); }
      et(tv,'la virgule ne bouge pas : les chiffres montent',528,635,58,ORANGE,{maxW:1120}); tab.maj(); return; }

    if(T>=l1){ /* 01, 02 : 48 × 10, × 100, × 1 000 dans le tableau */
      ardoise(c); const R5=['dm','m','c','d','u'], t48=m1('Quarante-huit'), tm=m1('monte'), tf=m1('Quatre'), a=m2('monte'), fa=m2('quatre'), b=m2('mille',2), b3=m2('trois'), fb=m2('quarante-huit'); let ch, k=1, u=0;
      if(T<l2){ ch=[[t48,'4',3,{vers:2,t0:tm,t1:tm+1,coul:OR}],[t48,'8',4,{vers:3,t0:tm+.1,t1:tm+1.1,coul:RO}],[tf,'0',4,ZE]]; u=entreE(T,tm,tm+1); }
      else if(T<b-.15){ k=2; ch=[[l2,'4',3,{vers:1,t0:a,t1:a+1.5,coul:OR}],[l2,'8',4,{vers:2,t0:a+.1,t1:a+1.6,coul:RO}],[fa,'0',3,ZE],[fa+.2,'0',4,ZE]]; u=entreE(T,a,a+1.5)*2; }
      else { k=3; ch=[[b-.15,'4',3,{vers:0,t0:b3-.2,t1:b3+1.2,coul:OR}],[b-.15,'8',4,{vers:1,t0:b3-.1,t1:b3+1.3,coul:RO}],[fb,'0',2,ZE],[fb+.2,'0',3,ZE],[fb+.4,'0',4,ZE]]; u=entreE(T,b3-.2,b3+1.2)*3; }
      const {X,bas}=tableauMU24P(c,T,528,225,205,R5,ch,{tE:46}); sautsMU24P(c,X,bas+16,3,k,u);
      if(T<l2){ li([[t48,'48 × 10'],[tf,' = '],[tf,'480',VERT],[m1('mètres'),' m']],528,610,112,{lueur:T>=tf?1:0}); if(T<tm) et(m1('devient'),'chaque chiffre : 10 fois plus grand',528,460,56,ORANGE); else et(m1("d'une"),"il monte d'une colonne",528,460,56,ORANGE); }
      else { if(T<b-.15) et(m2('deux'),'2 colonnes',528,460,58,ORANGE); else et(b3,'3 colonnes',528,460,58,ORANGE); li([[m2('cent'),'48 × 100'],[fa,' = '],[fa,`4${NBSP}800`,VERT]],205,615,76,{maxW:590}); li([[b,`48 × 1${NBSP}000`],[fb,' = '],[fb,`48${NBSP}000`,VERT]],842,615,76,{maxW:585,lueur:T>=fb?1:0}); }
      tab.maj(); return; }

    /* l'accroche : l'atelier de teinture, les cuves, les écheveaux qui sèchent */
    c.fillStyle='#e9eef3'; c.fillRect(-120,0,1300,560); c.fillStyle='#d5dde5'; for(let j=0;j<7;j++) for(let i=0;i<14;i++) if((i+j)%2) c.fillRect(-120+i*96,j*80,96,80); c.fillStyle='#a9b4bf'; c.fillRect(-120,560,1300,160);
    const bl=m0('bleue'), ro=m0('rouge'), ja=m0('jaune'), tE=m0('écheveau'); c.strokeStyle='#8a5a2b'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(590,172); c.lineTo(1165,172); c.stroke(); [bl,ro,ja].forEach((t,k)=>{ if(T>=t) for(const d of [0,1]) echeveauMU24P(c,650+k*180+d*82,162,210,...LAINE[k],{a:Math.sin(T*1.4+k*2+d)*.03}); });
    cuveMU24P(c,690,690,230,230,'#1c7ed6',T); cuveMU24P(c,930,690,230,230,'#e03131',T); cuveMU24P(c,1110,700,150,200,'#fcc419',T);
    const u=.5+.5*Math.sin(T*1.5); echeveauMU24P(c,588,330+u*26,190,...(T<bl?['#f8f9fa','#adb5bd']:LAINE[0])); ines(c,410,706,1.06,[[-84,-250],[168,-350-u*24]]); cuveMU24P(c,600,700,180,170,'#1c7ed6',T);
    if(T>=tE){ et(m0('quarante-huit'),'1 écheveau : 48 m',112,205,50,ORANGE,{lueur:1,maxW:392}); } et(m0('Inès'),'Inès',20,75,62,BLEU); et(m0('teinturière'),'teinturière',320,75,58,VERT); et(m0('laine')-.2,'la laine',820,75,54,ROSE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[ph('Combien pèsent',n1('Combien'),n1('pèsent')),ph(`100 écheveaux${NBSP}?`,n1('cent'),n1('écheveaux'))],['2,5','25','0,0025'],[ph('× 100 : chaque chiffre',p1('Fois'),p1('cent'),p1('cent'),p1('chaque'),p1('chiffre')),ph('monte de 2 colonnes',p1('monte'),p1('de'),p1('deux'),p1('colonnes'))]),
    question('05-question','05b-reponse','A',[ph('Combien',n2('Combien')),ph(`de mètres en tout${NBSP}?`,n2('de',2),n2('mètres',2),n2('en'),n2('tout'))],[`3${NBSP}700`,'370',`37${NBSP}000`],[ph(`× 1${NBSP}000 : chaque chiffre`,p2('Fois'),p2('mille'),p2('mille'),p2('chaque'),p2('chiffre')),ph('monte de 3 colonnes',p2('monte'),p2('de'),p2('trois'),p2('colonnes'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'× 10, × 100,<br>× 1&nbsp;000&nbsp;:<br>ça monte&nbsp;!');
  return { clips,FIN,titre:"Les écheveaux de la teinturière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
