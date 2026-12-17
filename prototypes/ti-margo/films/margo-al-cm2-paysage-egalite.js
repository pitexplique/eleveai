/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 58 : « Les colis de la postière », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-egalite-paysage.json.
   Farida : 12 + 8 = 15 + 5 (20 kg de chaque côté, la balance est à plat) ; « = » veut dire « autant des deux côtés » ; 18 + 7 = 30 − 5 : 25 et 25, vraie.
   Q1 : 9 × 4 : A 36 + 4, B 40 − 4, C 30 + 4 → B. Q2 : 4,5 + 3,5 = 8 et 6,2 + 1,9 = 8,1 : A elle penche à droite, B équilibre, C à gauche → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL58P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL58P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL58P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL58P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL58P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL58P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL58P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAL58P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAL58P(c,txt,0,0,taille,'','',false); texteAL58P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladeAL58P(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL58P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Un texte centré en (x, y), à la craie */
function centreAL58P(c,s,x,y,taille,coul='#f8f9fa'){ texteAL58P(c,s,x-texteAL58P(c,s,0,0,taille,'','',false)/2,y,taille,coul,'#ff6b6b'); }
/* La BALANCE à deux plateaux (même dessin au 58 et au 65) : x = le pivot, y = le fléau, L = la demi-longueur, a = l'angle (> 0 : elle penche à droite), w = la largeur d'un plateau, bas = le sol ; renvoie le dessus des deux plateaux [[xG, yG], [xD, yD]] */
function balanceAL58P(c,x,y,L,a,w,bas){ const k=L/300, P=[-1,1].map(s=>[x+s*L*Math.cos(a),y+s*L*Math.sin(a)]); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle='#868e96'; c.strokeStyle='#dee2e6'; c.lineWidth=4; c.beginPath(); c.moveTo(x-20*k,y); c.lineTo(x+20*k,y); c.lineTo(x+34*k,bas-20*k); c.lineTo(x-34*k,bas-20*k); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-110*k,bas-24*k,220*k,24*k,8*k); c.fill(); c.stroke();
  c.strokeStyle='#dee2e6'; c.lineWidth=24*k; c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=15*k; c.stroke();
  const haut=P.map(([px,py])=>{ const h=py-44*k; c.strokeStyle='#868e96'; c.lineWidth=12*k; c.beginPath(); c.moveTo(px,py); c.lineTo(px,h); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.moveTo(px-w/2,h-14*k); c.lineTo(px+w/2,h-14*k); c.lineTo(px+w/2-18*k,h+10*k); c.lineTo(px-w/2+18*k,h+10*k); c.closePath(); c.fill(); c.stroke(); return [px,h-14*k-2]; });
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.arc(x,y,19*k,0,7); c.fill(); c.stroke(); return haut; }
/* Un COLIS en carton, (x, yBas) = le milieu du bas ; s = sa masse écrite sur l'étiquette */
function colisAL58P(c,x,yBas,w,s,{h=w*.8,t=w*.23}={}){ c.save(); c.fillStyle='#d9a566'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,5); c.fill(); c.stroke(); c.fillStyle='#f3dcae'; c.fillRect(x-w*.08,yBas-h+2,w*.16,h*.3); c.fillStyle='rgba(0,0,0,.08)'; c.fillRect(x-w/2+2,yBas-h*.12,w-4,h*.12-2);
  if(s){ const l=texteAL58P(c,s,0,0,t,'','',false)+t*.5; c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(x-l/2,yBas-h*.6,l,t*1.4,5); c.fill(); c.stroke(); centreAL58P(c,s,x,yBas-h*.6+t*.72,t,'#212529'); } c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL58P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une FEUILLE de 4 timbres (2 × 2), (x, y) = coin haut gauche */
function feuilleAL58P(c,x,y,w){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,w*1.08); c.fill(); c.stroke(); for(let k=0;k<4;k++){ const a=x+w*(.07+(k%2)*.45), b=y+w*(.07+Math.floor(k/2)*.49), l=w*.41, h=w*.44; c.fillStyle=['#ff8787','#74c0fc','#8ce99a','#ffc078'][k]; c.strokeStyle='#495057'; c.lineWidth=2.5; c.setLineDash([5,4]); c.beginPath(); c.rect(a,b,l,h); c.fill(); c.stroke(); c.setLineDash([]); c.fillStyle='#fff'; c.beginPath(); c.arc(a+l/2,b+h/2,l*.24,0,7); c.fill(); } }
function lettreAL58P(c,x,y,w,co='#fff'){ c.fillStyle=co; c.strokeStyle='#868e96'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); c.rect(x,y,w,w*.62); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x,y); c.lineTo(x+w/2,y+w*.36); c.lineTo(x+w,y); c.stroke(); }
/* Le RIDEAU rouge de x0 à x1 ; u = son ouverture (0 fermé, 1 ouvert) */
function rideauAL58P(c,x0,x1,y,h,u){ const W=(x1-x0)/2, w=W-(W-34)*u; for(const s of [0,1]){ const a=s?x1-w:x0, n=5; for(let k=0;k<n;k++){ c.fillStyle=k%2?'#c92a2a':'#e03131'; c.fillRect(a+k*w/n,y,w/n+1,h); } } c.fillStyle='#7a1010'; c.beginPath(); c.roundRect(x0-6,y-14,x1-x0+12,22,8); c.fill(); }

FILMS['egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.925,'01-balance':10.7,'02-signe':11.13,'03-verifier':11.5,'04-question':20.725,'04b-reponse':15.53,'05-question':22.545,'05b-reponse':13.085,'06-appris':11.18,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-balance':1.2,'02-signe':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['egalite'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix{font-size:50px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-balance'), m2=M('02-signe'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Farida')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAL58P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL58P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAL58P(c,T,mA('signe'),'1.  =  veut dire : autant des deux côtés',-40,80,60,CRAIE.jaune);
      if(T>=mA('autant')){ const P=balanceAL58P(c,528,250,215,0,190,325); colisAL58P(c,P[0][0],P[0][1],84,'25',{t:34}); colisAL58P(c,P[1][0],P[1][1],84,'25',{t:34}); }
      ligneAL58P(c,T,mA('vérifier'),'2. je calcule chaque côté',-40,395,60,CRAIE.jaune); fo([[mA('calcule'),'18 + 7'],[mA('calcule'),' = '],[mA('calcule'),'30 − 5']],528,500,62); if(T>=mA('côté')){ ecrire(c,'25',215,502,62,'#74c0fc'); ecrire(c,'25',841,502,62,'#74c0fc'); }
      ligneAL58P(c,T,mA('trouve'),'3. même nombre : égalité vraie',-40,632,60,CRAIE.jaune); if(T>=mA('vraie')) ecrire(c,'✔',1010,628,90,CRAIE.ok);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const X=[-22,121,289,432], cs=(y,t)=>[['4,5 kg',t?0:n2('quatre')],['3,5 kg',t?0:n2('trois')],['6,2 kg',t?0:n2('six')],['1,9 kg',t?0:n2('un')]].forEach(([s,tt],k)=>{ if(T>=tt) colisAL58P(c,X[k],y,126,s,{t:31}); });
      if(!rep){ et(n2('gauche'),'à gauche',50,48,46,BLEU); et(n2('droite'),'à droite',360,48,46,ORANGE); cs(200); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(205,20); c.lineTo(205,205); c.stroke(); rideauAL58P(c,-70,480,255,300,0); ecrire(c,'?',205,405,170,'#fff'); et(n2('Que'),`que fait la balance${NBSP}?`,205,638,50,ROSE,{lueur:1}); }
      else { const t8=p2('huit'), tv=p2('huit',2), tu=p2('un'), to=p2("c'est")-.3, u=entreE(T,to,to+.8), a=.1*entreE(T,to+.7,to+1.5);
        fo([[p2('gauche'),'4,5 + 3,5'],[t8,' = 8 kg']],205,52,52,{coul:BLEU}); fo([[p2('droite'),'6,2 + 1,9'],[tv,' = 8'],[tu,',1'],[tu,' kg']].map((p,i,l)=>i===2?null:i===1?[tv,T>=tu?' = 8,1':' = 8  ']:p).filter(Boolean),205,148,52,{coul:ORANGE});
        c.save(); c.beginPath(); c.rect(-76,200,562,370); c.clip(); const P=balanceAL58P(c,205,440,156,a,158,548); colisAL58P(c,P[0][0]-38,P[0][1],72,'4,5',{t:29}); colisAL58P(c,P[0][0]+38,P[0][1],72,'3,5',{t:29}); colisAL58P(c,P[1][0]-38,P[1][1],72,'6,2',{t:29}); colisAL58P(c,P[1][0]+38,P[1][1],72,'1,9',{t:29}); c.restore(); rideauAL58P(c,-70,480,222,338,u);
        et(p2('oublie'),'✗ B : 8,1, et pas 8',205,610,40,ROUGE); et(p2('choisit'),'✗ C : le côté le plus léger',205,680,38,ROUGE,{maxW:570}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t=n1('neuf'); for(let k=0;k<9;k++) if(T>=t+k*.07) feuilleAL58P(c,-80+(k%5)*115+(k>4?57:0),30+Math.floor(k/5)*125,102); et(n1('quatre'),'9 feuilles de 4 timbres',205,350,50,BLEU,{maxW:570}); et(n1('Quelle'),['quelle égalité',`est vraie${NBSP}?`],205,525,60,ROSE,{lueur:1}); }
      else { fo([[p1('Neuf'),'9'],[p1('fois'),' × '],[p1('quatre'),'4'],[p1('trente-six'),' = 36',VERT]],205,70,70); fo([[p1('Quarante'),'40'],[p1('moins'),' − '],[p1('quatre',2),'4'],[p1('trente-six',2),' = 36',VERT]],205,200,70); fo([[p1('aussi'),'9 × 4 = 40 − 4']],205,350,72,{coul:VERT,lueur:T<p1('écrit')-.2?1:0});
        et(p1('quarante',2),'✗ A : 36 + 4 = 40',205,505,50,ROUGE); et(p1('trente-quatre'),'✗ C : 30 + 4 = 34',205,612,50,ROUGE); }
    } else if(T>=l3){
      const y=150, z=T>=m3('côté'); if(T>=m3('Dix-huit')){ c.save(); fo([[m3('Dix-huit'),'18'],[m3('plus'),' + '],[m3('sept'),'7'],[m3('égale'),' = '],[m3('trente'),'30'],[m3('moins'),' − '],[m3('cinq'),'5']],528,y,120); c.restore(); }
      et(m3('est-ce'),`est-ce vrai${NBSP}?`,528,338,48,ROSE); const tg=m3('Vingt-cinq'), td=m3('vingt-cinq',2), tV=m3('vraie'); if(T>=tg) accoladeAL58P(c,130,440,262,'25',96,'#74c0fc'); if(T>=td) accoladeAL58P(c,625,930,262,'25',96,'#74c0fc');
      if(T>=m3('calcule')){ const u=entreE(T,tg,tg+.5)-entreE(T,td,td+.5), P=balanceAL58P(c,528,590,260,-.11*u,210,690); if(T>=tg) colisAL58P(c,P[0][0],P[0][1],100,'25',{t:40}); if(T>=td) colisAL58P(c,P[1][0],P[1][1],100,'25',{t:40}); }
      et(tV,'vraie ✔',528,455,64,VERT,{lueur:1});
    } else if(T>=l2){
      const tA=m2('autant'), k=1+.75*entreE(T,tA,tA+.6); fo([[m2('douze'),'12'],[m2('plus'),' + '],[m2('huit'),'8']],215,120,110,{coul:BLEU}); fo([[m2('quinze'),'15'],[m2('plus',2),' + '],[m2('cinq'),'5']],841,120,110,{coul:ORANGE}); if(T>=m2('égale')){ if(T>=tA){ c.fillStyle='rgba(255,212,59,.28)'; c.beginPath(); c.arc(528,124,98,0,7); c.fill(); } ecrire(c,'=',528,120,130*k,T>=tA?CRAIE.jaune:CRAIE.blanc); }
      et(m2('voici'),'✗ « voici le résultat »',528,278,54,ROUGE); et(tA,'autant des deux côtés',528,392,70,VERT,{lueur:1}); if(T>=tA){ const P=balanceAL58P(c,528,634,300,0,250,708); colisAL58P(c,P[0][0]-55,P[0][1],108,'12 kg',{h:74}); colisAL58P(c,P[0][0]+58,P[0][1],92,'8 kg',{h:62}); colisAL58P(c,P[1][0]-60,P[1][1],118,'15 kg',{h:80}); colisAL58P(c,P[1][0]+55,P[1][1],84,'5 kg',{h:54}); }
    } else if(T>=l1){
      const e=t=>entreE(T,t,t+.6), tt=['douze','huit','quinze','cinq'].map(w=>m1(w)), d=15*e(tt[2])+5*e(tt[3])-12*e(tt[0])-8*e(tt[1]), P=balanceAL58P(c,528,430,330,.13*d/20,380,610), B=(i,dx,w,s)=>{ if(T>=tt[i]){ const p=P[i>>1]; colisAL58P(c,p[0]+dx,p[1]-60*(1-e(tt[i])),w,s); } };
      B(0,-78,165,'12 kg'); B(1,88,135,'8 kg'); B(2,-72,185,'15 kg'); B(3,96,115,'5 kg'); const t20=m1('Vingt'); et(t20,`12 + 8 = 20${NBSP}kg`,205,662,52,BLEU); et(t20,`15 + 5 = 20${NBSP}kg`,851,662,52,ORANGE); et(m1('équilibre'),'la balance est en équilibre',528,78,58,VERT,{lueur:1});
    } else { /* l'accroche */
      c.fillStyle='#fff3bf'; c.fillRect(-120,0,1300,720); c.fillStyle='#e9d8a6'; c.fillRect(-120,575,1300,145); c.fillStyle='#a47148'; c.strokeStyle='#5f3b1c'; c.lineWidth=5; c.beginPath(); c.rect(940,245,215,290); c.fill(); c.stroke(); for(let j=0;j<4;j++) for(let i=0;i<2;i++){ c.fillStyle='#6b4423'; c.fillRect(952+i*100,257+j*69,90,58); for(let q=0;q<2;q++) lettreAL58P(c,960+i*100+q*8,266+j*69+(1-q)*9,58,['#fff','#d0ebff','#ffe3e3','#d3f9d8'][(i+j+q)%4]); }
      c.fillStyle='#1c5fb8'; c.strokeStyle='#0b3d7a'; c.beginPath(); c.rect(345,590,825,130); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.fillRect(345,612,825,22); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(325,568,855,26,6); c.fill(); c.stroke();
      const h=12*Math.sin(T*2), P=balanceAL58P(c,640,480,160,-.02-.02*Math.sin(T*2),170,570); colisAL58P(c,P[1][0],P[1][1],112,''); colisAL58P(c,P[0][0]+8,P[0][1]-16+h*.6,120,''); persoAL58P(c,215,700,1,{peau:'#c68642',cheveux:'#2b1a10',coupe:'queue',haut:'#a5d8ff',bas:'#1f3a68',gilet:'#1c5fb8',bandes:'#ffd43b',mains:[[-78,-240],[205,-320+h*.6]]});
      et(m0('Farida'),'Farida',30,62,58,BLEU); et(m0('postière'),'postière',300,62,54,VERT); et(m0('colis'),'les colis',458,175,44,ORANGE); et(m0('timbres'),'les timbres',712,175,44,ROSE); et(m0('courrier'),'le courrier',998,175,44,BLEU); if(T>=m0('timbres')) feuilleAL58P(c,690,220,70);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('Quelle égalité',[n1('Quelle'),n1('égalité')]),phraseE(`est vraie${NBSP}?`,[n1('est'),n1('vraie')])],['9 × 4 = 36 + 4','9 × 4 = 40 − 4','9 × 4 = 30 + 4'],[phraseE('9 × 4 = 40 − 4',[p1('aussi'),p1('aussi'),p1('aussi'),p1('aussi'),p1('aussi'),p1('aussi'),p1('aussi')])]),
    question('05-question','05b-reponse','A',[phraseE('À gauche :',[n2('gauche'),n2('gauche'),n2('gauche')]),phraseE(`4,5${NBSP}kg et 3,5${NBSP}kg.`,[n2('quatre'),n2('et'),n2('trois')]),phraseE('À droite :',[n2('droite'),n2('droite'),n2('droite')]),phraseE(`6,2${NBSP}kg et 1,9${NBSP}kg.`,[n2('six'),n2('et',2),n2('un')])],['Elle penche<br>à droite','Elle est<br>en équilibre','Elle penche<br>à gauche'],[phraseE('8 < 8,1',[p2("c'est"),p2("c'est"),p2("c'est")])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-verifier')-.3,'18 + 7 = 30 − 5<br>est-ce vrai&nbsp;?');
  return { clips,FIN,titre:"Les colis de la postière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
