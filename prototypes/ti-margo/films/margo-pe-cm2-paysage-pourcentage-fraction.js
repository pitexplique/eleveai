/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 67 : « Les tablettes de l'informaticien » (micro pourcentage_fraction_decimal), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-fraction-paysage.json.
   50 % = 50/100 = 1/2 = 0,5 ; 25 % = 25/100 = 1/4 = 0,25 ; 10 % = 10/100 = 1/10 = 0,1 (fractions EMPILÉES).
   Q1 : 75 % : A 1/4, B 7/5, C 3/4 → C. Q2 : 20 % : A 20, B 0,2, C 2 → B.
   Batteries et barres à l'échelle. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE67P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE67P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE67P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE67P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE67P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE67P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE67P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE67P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE67P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une FORMULE dans un carton clair, morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ; réduite pour tenir dans maxW */
function formulePE67P(c,T,parts,x,y,taille,{lueur=0,maxW=2000,coul='#212529'}={}){ if(T<parts[0][0]) return; const F=.78, lg=(p,t)=>Array.isArray(p)?Math.max(...p.map(s=>textePE67P(c,String(s),0,0,t*F,'','',false)))+t*.26:textePE67P(c,p,0,0,t,'','',false);
  let W=parts.reduce((a,p)=>a+lg(p[1],taille),0); taille*=Math.min(1,maxW/(W+taille*.8)); W=parts.reduce((a,p)=>a+lg(p[1],taille),0); const w=W+taille*.8, h=taille*(parts.some(p=>Array.isArray(p[1]))?2.15:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); } c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; for(const [t,p,k=coul] of parts){ const l=lg(p,taille); if(T>=t){ if(Array.isArray(p)){ const q=taille*F, m=xx+l/2; p.forEach((s,i)=>{ const r=textePE67P(c,String(s),0,0,q,'','',false); textePE67P(c,String(s),m-r/2,y+(i?q*.6:-q*.56),q,k); }); c.strokeStyle=k; c.lineWidth=Math.max(4,taille*.075); c.lineCap='butt'; c.beginPath(); c.moveTo(xx+taille*.06,y); c.lineTo(xx+l-taille*.06,y); c.stroke(); } else textePE67P(c,p,xx,y+taille*.04,taille,k); } xx+=l; } }
/* Une fraction EMPILÉE pour la carte (HTML) */
function fracPE67P(n,d){ return `<span class="frPE67P"><span>${n}</span><span>${d}</span></span>`; }
/* La BATTERIE : (x, y) = le coin en haut à gauche, w × h ; p = la part pleine (0 à 1, à l'échelle) ; n = les parts égales tracées (0 : aucune) */
function batteriePE67P(c,x,y,w,h,p,n,coul='#51cf66'){ c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(x+w,y+h*.3,h*.16,h*.4,[0,10,10,0]); c.fill(); c.fillStyle='#16241c'; c.fillRect(x,y,w,h); c.fillStyle=coul; c.fillRect(x,y,w*p,h); if(n){ c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); for(let k=1;k<n;k++){ c.moveTo(x+w*k/n,y); c.lineTo(x+w*k/n,y+h); } c.stroke(); } c.strokeStyle='#dee2e6'; c.lineWidth=h>60?11:4; c.lineJoin='round'; c.strokeRect(x,y,w,h); }
/* Un ORDINATEUR portable : (x, y) = le milieu du haut de l'écran, w × h = l'écran */
function ordiPE67P(c,x,y,w,h){ c.fillStyle='#343a40'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.roundRect(x-w/2-13,y-13,w+26,h+26,14); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.fillRect(x-w/2,y,w,h); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(x-w/2-13,y+h+15); c.lineTo(x+w/2+13,y+h+15); c.lineTo(x+w/2+32,y+h+42); c.lineTo(x-w/2-32,y+h+42); c.closePath(); c.fill(); c.stroke(); }
/* Une TABLETTE : (x, y) = le milieu, w × h ; p = sa batterie */
function tablettePE67P(c,x,y,w,h,p){ c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,12); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.fillRect(x-w/2+10,y-h/2+10,w-20,h-20); batteriePE67P(c,x-w*.26,y-h*.13,w*.46,h*.26,p,0); }

FILMS['pourcentage-fraction']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.62, '01-moitie':11.27, '02-quart':11.655, '03-dixieme':6.17, '04-question':18.465, '04b-reponse':14.11, '05-question':16.045, '05b-reponse':12.285, '06-appris':15.16, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage-fraction'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const cssF=document.createElement('style'); cssF.textContent='.frPE67P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.8em;} .frPE67P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frPE67P span:last-child{padding-top:2px;}'; document.head.append(cssF);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XG=205;
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Loïc')-.08, PC=NBSP+'%', VI='#7048e8';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE67P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE67P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); [['cinquante','demi',mA('zéro'),'50',[1,2],'0,5'],['vingt-cinq','quart',mA('zéro',2),'25',[1,4],'0,25'],['dix','dixième',mA('zéro',3),'10',[1,10],'0,1']].forEach(([a,b,d,s,fr,dec],j)=>formulePE67P(c,T,[[mA(a),s+PC,BLEU],[mA(b)-.1,' = '],[mA(b)-.1,fr,ORANGE],[d,' = '],[d,dec,VI]],528,132+j*228,88)); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 20 % ; réponse : 0,2 */
      ardoise(c);
      if(T<r2){ c.fillStyle='#495057'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,50,550,300,20); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; for(const [a,b] of [[-48,72],[458,72],[-48,328],[458,328]]){ c.beginPath(); c.arc(a,b,9,0,7); c.fill(); } ecrire(c,'disque dur',XG,110,52,'#f8f9fa'); c.fillStyle='#16241c'; c.fillRect(-35,170,480,90); if(T>=n2('vingt')-.2){ c.fillStyle='#b197fc'; c.fillRect(-35,170,96,90); } c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(-35,170,480,90); if(T>=n2('vingt')) ecrire(c,'20'+PC,XG+60,216,66,'#f8f9fa'); et(n2('Quel'),['20'+PC+' = ?','(nombre décimal)'],XG,510,54,ROSE,{lueur:1}); }
      else { const t=p2('Vingt'), t2=p2('deux'), tf=p2('Zéro'), tA=P2('A'), tC=P2('C'); c.fillStyle='#16241c'; c.fillRect(-55,30,520,96); c.fillStyle='#b197fc'; c.fillRect(-55,30,104,96); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(-55,30,520,96); if(T>=t2){ c.beginPath(); for(let k=1;k<10;k++){ c.moveTo(-55+52*k,30); c.lineTo(-55+52*k,126); } c.stroke(); }
        formulePE67P(c,T,[[t,'20'+PC,BLEU],[t,' = '],[t,[20,100],ORANGE]],XG,222,66); formulePE67P(c,T,[[t2,'= '],[t2,[2,10],ORANGE],[tf,' = '],[p2('deux',2),'0,2',VI]],XG,382,66,{lueur:T>=p2('deux',2)&&T<tA?1:0}); et(tA,'✗ A : « sur 100 » oublié',XG,505,42,ROUGE); et(tC,['✗ C : ÷ 10','au lieu de ÷ 100'],XG,628,46,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 75 % du logiciel ; réponse : 3/4 */
      ardoise(c); const barre=(y,h,n)=>{ c.fillStyle='#ced4da'; c.fillRect(-35,y,480,h); c.fillStyle='#51cf66'; c.fillRect(-35,y,360,h); c.strokeStyle='#212529'; c.lineWidth=5; if(n){ c.beginPath(); for(let k=1;k<4;k++){ c.moveTo(-35+120*k,y); c.lineTo(-35+120*k,y+h); } c.stroke(); } c.strokeRect(-35,y,480,h); };
      if(T<r1){ ordiPE67P(c,XG,45,530,300); ecrire(c,'installation…',XG,108,50,'#1864ab'); barre(165,82,0); if(T>=n1('soixante-quinze')-.1) ecrire(c,'75'+PC,XG,298,68,'#212529'); et(n1('Quelle'),'quelle fraction ?',XG,530,62,ROSE,{lueur:1}); }
      else { const t=p1('Soixante-quinze'), t3=p1('trois'), tf=p1('trois',2), tA=P1('A'), tB=P1('B'); ordiPE67P(c,XG,30,530,150); barre(60,90,T>=t3-.2); if(T>=t3-.2) for(let k=0;k<4;k++) if(T>=t3+k*.15) ecrire(c,'25'+PC,-35+60+120*k,107,42,'#212529'); formulePE67P(c,T,[[t,'75'+PC,BLEU],[t3-.1,' = '],[t3-.1,'3 × 25'+PC]],XG,280,62,{maxW:535}); formulePE67P(c,T,[[tf-.1,'75'+PC,BLEU],[tf-.1,' = '],[tf-.1,[3,4],ORANGE]],XG,420,72,{maxW:535,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : ce qui reste',XG,558,50,ROUGE); et(tB,'✗ B : plus que 1 !',XG,656,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 : la batterie à 50 %, 25 %, 10 % */
      ardoise(c); const N=T>=l3?3:T>=l2?2:1;
      const [n,tn,parts]=N===1?[2,m1('moitié')-.2,[[m1('cinquante'),'50'+PC,BLEU],[m1('cinquante',2),' = '],[m1('cinquante',2),[50,100],ORANGE],[m1('demi')-.1,' = '],[m1('demi')-.1,[1,2],ORANGE],[m1('zéro'),' = '],[m1('zéro'),'0,5',VI]]]:N===2?[4,m2('coupe'),[[m2('vingt-cinq'),'25'+PC,BLEU],[m2('centièmes')-.5,' = '],[m2('centièmes')-.5,[25,100],ORANGE],[m2('quart')-.1,' = '],[m2('quart')-.1,[1,4],ORANGE],[m2('zéro'),' = '],[m2('zéro'),'0,25',VI]]]:[10,m3('dixième')-.6,[[m3('dix'),'10'+PC,BLEU],[m3('dix',2),' = '],[m3('dix',2),[10,100],ORANGE],[m3('dixième')-.1,' = '],[m3('dixième')-.1,[1,10],ORANGE],[m3('zéro'),' = '],[m3('zéro'),'0,1',VI]]];
      const plein=N===1?.5:N===2?.5-.25*entreE(T,l2-.1,m2('vingt-cinq')+.6):.25-.15*entreE(T,l3-.1,m3('dix')+.5); batteriePE67P(c,60,40,900,190,plein,T>=tn?n:0,N===3?'#ffa94d':'#51cf66'); if(T>=tn) et(tn,N===1?'la moitié':N===2?'4 parts pareilles':'10 parts pareilles',510,290,52,NOIR); formulePE67P(c,T,parts,528,510,112,{maxW:1200,lueur:T>=parts[5][0]?1:0}); tab.maj(); return; }

    /* l'accroche : l'atelier de l'informaticien */
    c.fillStyle='#e3fafc'; c.fillRect(-120,0,1300,720); c.fillStyle='#adb5bd'; c.fillRect(640,250,480,14); c.lineWidth=6; c.lineCap='round'; for(const [a,k] of [[700,'#e03131'],[760,'#1c7ed6'],[820,'#212529']]){ c.strokeStyle=k; c.beginPath(); c.moveTo(a,258); c.bezierCurveTo(a-30,270,a+40,280,a+6,296); c.stroke(); c.fillStyle='#495057'; c.fillRect(a-3,294,18,18); } c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.rect(930,150,150,100); c.fill(); c.stroke(); for(const b of [176,210]){ c.fillStyle='#343a40'; c.fillRect(946,b,84,12); c.fillStyle='#51cf66'; c.beginPath(); c.arc(1056,b+6,7,0,7); c.fill(); }
    persoPE67P(c,300,790,1.16,{peau:'#f1c9a5',haut:'#20c997',bas:'#343a40',cheveux:'#8a4b1d',mains:[[-92,-222],[94,-250]]}); { const y=790-1.16*444; c.strokeStyle='#212529'; c.lineWidth=4.5; for(const s of [-17,17]){ c.beginPath(); c.arc(300+s,y,13,0,7); c.stroke(); } c.beginPath(); c.moveTo(296,y); c.lineTo(304,y); c.moveTo(270,y); c.lineTo(254,y-4); c.moveTo(330,y); c.lineTo(346,y-4); c.stroke(); }
    c.fillStyle='#c98f52'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.rect(-130,590,1320,150); c.fill(); c.stroke(); c.beginPath(); c.rect(-130,566,1320,28); c.fill(); c.stroke(); ordiPE67P(c,820,340,270,180); c.fillStyle='#51cf66'; c.fillRect(720,410,200,20); c.fillStyle='#1864ab'; c.fillRect(720,380,120,14); ordiPE67P(c,55,440,150,82); tablettePE67P(c,500,480,200,150,.25+.25*Math.abs(Math.sin(T*.8))); c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(612,480); c.bezierCurveTo(660,480,600,620,690,640); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(598,468,24,24,5); c.fill(); c.fillStyle='#f1c9a5'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(408,500,19,0,7); c.fill(); c.stroke();
    et(m0('Loïc'),'Loïc',-10,72,48,ROSE); et(m0('informaticien'),'informaticien',240,72,44,VERT); et(m0('répare'),'il répare',540,72,40,ORANGE); et(m0('installe'),'il installe',780,72,38,ORANGE); et(m0('dépanne'),'il dépanne',1018,72,38,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('Quelle fraction',n1('Quelle'),n1('fraction')),ph(`est déjà faite${NBSP}?`,n1('est'),n1('déjà',2),n1('faite'))],[fracPE67P(1,4),fracPE67P(7,5),fracPE67P(3,4)],[ph('75 = 3 × 25',p1('Soixante-quinze'),p1("c'est"),p1('trois'),p1('fois'),p1('vingt-cinq')),ph('trois quarts',p1('trois',2),p1('quarts'))]),
    question('05-question','05b-reponse','B',[ph('Quel nombre',n2('Quel'),n2('nombre')),ph('décimal est égal',n2('décimal'),n2('est',2),n2('égal')),ph('à 20'+PC+`${NBSP}?`,n2('à',2),n2('vingt',2))],['20','0,2','2'],[ph('20 centièmes',p2('vingt',2),p2('centièmes')),ph('= 2 dixièmes',p2("c'est"),p2('deux'),p2('dixièmes')),ph('= 0,2',p2('Zéro'),p2('deux',2))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'50&nbsp;%, 25&nbsp;%, 10&nbsp;%<br>en fractions<br>et en décimaux');
  return { clips,FIN,titre:"Les tablettes de l'informaticien",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
