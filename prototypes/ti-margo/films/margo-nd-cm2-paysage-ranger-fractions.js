/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 14 : « Les fromages de l'affineur » (micro fraction_decimale_ordonner), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-ranger-fractions-paysage.json.
   Louis range ses fromages : 28/100 = 280/1000 < 3/10 = 300/1000 < 305/1000.
   Q1 : 125/100, 12/10, 1300/1000 kg, la plus légère ? A 12/10, B 1300/1000, C 125/100 → A. Q2 : 6/10, 55/100, 610/1000 du plus léger au plus lourd ? → C (55/100 ; 6/10 ; 610/1000).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND14P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND14P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND14P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND14P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND14P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND14P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND14P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND14P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieLND14P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND14P(c,txt,0,0,taille,'','',false); texteVND14P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND14P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-42,-110,38,14); c.fillRect(4,-110,38,14); }
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,combi?225:205,28); c.fill(); c.stroke();
  if(combi){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-165); c.stroke(); }
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-61,-290,122,16); c.fillRect(-61,-225,122,16); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='casquette'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='pompier'){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-466,60,12,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-470,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-8,-524,16,50,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-486,10,0,7); c.fill(); }
  if(coiffe==='velo'){ c.fillStyle='#e8590c'; c.strokeStyle='#7c2d12'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-462); c.quadraticCurveTo(-48,-520,0,-522); c.quadraticCurveTo(50,-520,52,-462); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const d of [-24,0,24]){ c.beginPath(); c.moveTo(d*.8,-512); c.lineTo(d*1.3,-472); c.stroke(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  if(masque){ c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-436,52,32,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-428); c.lineTo(-42,-438); c.moveTo(26,-428); c.lineTo(42,-438); c.stroke(); }
  else { c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); } c.restore(); }
/* Une fraction empilée, pour les choix de la carte (HTML) */
function fracHND14P(n,d,k=.86){ return `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:${k}em;margin:2px 6px"><span style="padding:0 8px 2px;border-bottom:5px solid currentColor">${n}</span><span style="padding-top:2px">${d}</span></span>`; }
/* Un FROMAGE rond, vu de trois quarts : (x, yBas), r = le demi-diamètre ; croute = sa couleur */
function fromageND14P(c,x,yBas,r,croute='#f1d19a',lueur=0){ const h=r*.55; if(lueur){ c.fillStyle='rgba(255,212,59,.5)'; c.beginPath(); c.ellipse(x,yBas-h*.6-r*.15,r*1.25,r*.85,0,0,7); c.fill(); } c.strokeStyle='#8a5a1d'; c.lineWidth=4; c.fillStyle=croute; c.beginPath(); c.moveTo(x-r,yBas-h); c.lineTo(x-r,yBas-r*.12); c.quadraticCurveTo(x,yBas+r*.28,x+r,yBas-r*.12); c.lineTo(x+r,yBas-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff3d6'; c.beginPath(); c.ellipse(x,yBas-h,r,r*.3,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(138,90,29,.4)'; c.lineWidth=3; c.beginPath(); c.ellipse(x,yBas-h,r*.62,r*.18,0,0,7); c.stroke(); }
/* Un MORCEAU de fromage : une part en triangle, avec des trous */
function partND14P(c,x,yBas,w,coul='#ffd43b'){ c.strokeStyle='#b7791f'; c.lineWidth=4; c.lineJoin='round'; c.fillStyle=coul; c.beginPath(); c.moveTo(x-w/2,yBas-w*.18); c.lineTo(x+w/2,yBas-w*.46); c.lineTo(x+w/2,yBas); c.lineTo(x-w/2,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.beginPath(); c.moveTo(x-w/2,yBas-w*.18); c.lineTo(x+w*.2,yBas-w*.62); c.lineTo(x+w/2,yBas-w*.46); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e8a91c'; for(const [a,b,r] of [[.28,.16,.06],[.02,.1,.045],[.36,.3,.04]]){ c.beginPath(); c.arc(x+a*w,yBas-b*w,r*w,0,7); c.fill(); } }
/* La CAVE : murs de pierre, voûte, planches chargées de fromages */
function caveND14P(c){ c.fillStyle='#adb5bd'; c.fillRect(-120,0,1300,720); c.strokeStyle='#868e96'; c.lineWidth=4; for(let j=0;j<10;j++) for(let k=0;k<10;k++){ c.fillStyle=['#b9c0c7','#a5adb5','#c4cad0'][(j*3+k)%3]; c.beginPath(); c.roundRect(-140+k*142+(j%2)*70,j*64,138,60,12); c.fill(); c.stroke(); } c.fillStyle='#7b6a58'; c.fillRect(-120,600,1300,120); }
function plancheND14P(c,x,y,w){ c.fillStyle='#b98450'; c.strokeStyle='#6b4423'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y,w,22,5); c.fill(); c.stroke(); }

FILMS['ranger-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.83, '01-trois':9.68, '02-milliemes':6.035, '03-ranger':6.67, '04-question':20.395, '04b-reponse':17.675, '05-question':31.22, '05b-reponse':11.595, '06-appris':14.95, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ranger-fractions'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;min-height:112px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Louis')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND14P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND14P(c,T,parts,x,y,taille,o);
    const CA='#0b7285', CB='#9c36b5', CC='#b35c00';
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      craieLND14P(c,T,mA('même'),'1. tout avec le même dénominateur',-60,95,60,'#ffd43b'); li([[mA('trois'),['3','10'],CA],[mA("c'est"),' = '],[mA('trois',2),['300','1000'],CA]],528,240,88);
      craieLND14P(c,T,mA('compare'),'2. je compare les numérateurs',-60,410,60,'#ffd43b'); li([[mA('vingt-huit'),['28','100'],CB],[mA('trois',3)-.1,' < '],[mA('trois',3),['3','10'],CA],[mA('trois',4)-.1,' < '],[mA('trois',4),['305','1000'],CC]],528,575,88,{lueur:T>=mA('trois',4)?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : trois morceaux à ranger ; réponse : 55/100 ; 6/10 ; 610/1000 */
      ardoise(c); const F=[['6','10'],['55','100'],['610','1000']], CL=[CA,CB,CC];
      if(T<r2){ const t=[n2('six'),n2('cinquante-cinq'),n2('six',2)]; for(let j=0;j<3;j++){ const y=130+j*185; partND14P(c,20,y+62,190,['#ffd43b','#ffe8a3','#ffc078'][j]); li([[t[j],F[j],CL[j]],[t[j],' kg',CL[j]]],330,y,70); } if(T>=n2('ordre')) et(n2('ordre'),'du plus léger au plus lourd',205,658,42,ROSE,{maxW:570}); }
      else { const ta=p2('cinq'), tb=p2('six'), td=p2('six',2), tA=P2('A'), tB=P2('B');
        li([[ta,['550','1000'],CB],[tb,' < '],[tb,['600','1000'],CA],[td,' < '],[td,['610','1000'],CC]],205,130,76,{maxW:580});
        li([[ta,['55','100'],CB],[tb,' < '],[tb,['6','10'],CA],[td,' < '],[td,['610','1000'],CC]],205,310,76,{maxW:580,lueur:T>=td&&T<tA?1:0});
        et(tA,"✗ A : l'ordre de l'énoncé",205,480,50,ROUGE,{maxW:570}); et(tB,['✗ B : du plus lourd','au plus léger'],205,616,50,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : trois tommes ; réponse : 12/10 */
      ardoise(c); const F=[['125','100'],['12','10'],['1300','1000']], CL=[CB,CA,CC], D=['1,25','1,2','1,3'];
      if(T<r1){ const t=[n1('cent'),n1('douze'),n1('mille')]; for(let j=0;j<3;j++){ const y=125+j*232; fromageND14P(c,10,y+62,96,['#d9a066','#f1d19a','#c98b4b'][j]); li([[t[j],F[j],CL[j]],[t[j],' kg',CL[j]]],325,y,76); } }
      else { const o=[1,0,2], t=[p1('Douze'),p1('cent'),p1('mille')], td=[p1('un'),p1('un',2),p1('un',3)], tf=p1('légère'), tB=P1('B'); o.forEach((k,j)=>{ const y=90+j*155; li([[t[j],F[k],CL[k]],[td[j],' = '],[td[j],D[k],CL[k]]],240,y,64,{lueur:j===0&&T>=tf&&T<tB?1:0}); fromageND14P(c,-40,y+34,46,['#d9a066','#f1d19a','#c98b4b'][k]); });
        et(tf,'12/10 : la plus légère',205,530,50,VERT,{maxW:570}); et(tB,['✗ B : grand numérateur,','mais la plus lourde'],205,643,44,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : les fromages se rangent sur la planche */
      ardoise(c); const t=[m3('vingt-huit'),m3('trois'),m3('trois',2)], F=[['28','100'],['3','10'],['305','1000']], CL=[CB,CA,CC], X0=[528,140,916], X1=[140,528,916], cr=['#d9a066','#f1d19a','#c98b4b']; plancheND14P(c,528,300,1180); const u=entreE(T,m3('Du'),m3('vingt-huit')-.1), e=u*u*(3-2*u);
      for(const j of [1,0,2]) fromageND14P(c,X0[j]+(X1[j]-X0[j])*e,302-(j===1?Math.sin(e*Math.PI)*90:0),120,cr[j]);
      et(m3('léger'),'le plus léger',140,400,50,VERT); et(m3('lourd'),'le plus lourd',916,400,50,ROUGE);
      li([[t[0],F[0],CL[0]],[t[1],' < '],[t[1],F[1],CL[1]],[t[2],' < '],[t[2],F[2],CL[2]]],528,580,116,{maxW:1180,lueur:T>=t[2]?1:0});
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02 : les trois fromages, puis tout en millièmes */
      ardoise(c); const cr=['#f1d19a','#d9a066','#c98b4b'], F=[['3','10'],['28','100'],['305','1000']], CL=[CA,CB,CC];
      if(T<l2){ const t=[m1('trois',2),m1('vingt-huit'),m1('trois',3)]; plancheND14P(c,528,270,1180); for(let j=0;j<3;j++){ fromageND14P(c,140+j*388,272,120,cr[j]); li([[t[j],F[j],CL[j]],[t[j],' kg',CL[j]]],140+j*388,425,j===2?74:82); } et(m1('léger'),'du plus léger au plus lourd',528,635,62,ROSE,{lueur:1}); }
      else { const t=[m2('trois'),m2('deux'),m2('trois',2)], K=[['300','1000'],['280','1000'],null]; for(let j=0;j<3;j++){ const y=125+j*232; fromageND14P(c,60,y+60,108,cr[j]); if(K[j]) li([[l2,F[j],CL[j]],[t[j],' = '],[t[j],K[j],CL[j]]],640,y,100,{lueur:T>=t[j]&&T<(t[j+1]||1e9)?1:0}); else li([[l2,F[j],CL[j]]],640,y,100,{lueur:T>=t[j]?1:0}); } }
      tab.maj(); return; }

    /* l'accroche : la cave de Louis */
    caveND14P(c); for(const [x,y] of [[60,215],[60,400],[60,585],[900,330],[900,530]]){ plancheND14P(c,x,y,300); for(let k=0;k<2;k++) fromageND14P(c,x-72+k*144,y+2,62,['#f1d19a','#d9a066','#e8c07a'][(x+y+k)%3|0]); }
    const d=16*Math.sin(T*3.4); persoND14P(c,440,706,1.1,{peau:'#b07a4a',haut:'#f8f9fa',bas:'#495057',bottes:1,chauss:'#f8f9fa',tablier:'#fff',coiffe:'casquette',cheveux:'#2b1a10',mains:[[-70,-236],[118+d,-282]]});
    c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2a0f'; c.lineWidth=4; c.beginPath(); c.roundRect(530+d,386,110,24,8); c.fill(); c.stroke(); c.lineWidth=3.5; for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(540+d+k*11.5,410); c.lineTo(538+d+k*11.5,430); c.stroke(); } fromageND14P(c,610,520,86,'#e8c07a'); c.fillStyle='#8a5a2b'; c.fillRect(560,512,14,190); c.fillRect(646,512,14,190); plancheND14P(c,610,510,220);
    et(m0('Louis'),'Louis',430,62,62,BLEU); et(m0('affineur'),'affineur',708,62,58,VERT); et(m0('retourne'),'il retourne',930,148,46,ORANGE); et(m0('brosse'),'et brosse les fromages',870,224,42,ORANGE,{maxW:560});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const oND14P=(...f)=>f.map(([n,d])=>fracHND14P(n,d,.74)).join(' ; ');
  const questions=[
    question('04-question','04b-reponse','A',[ph('Laquelle est',n1('Laquelle'),n1('est')),ph(`la plus légère${NBSP}?`,n1('la'),n1('plus'),n1('légère'))],[fracHND14P(12,10,.8)+' kg',fracHND14P(1300,1000,.8)+' kg',fracHND14P(125,100,.8)+' kg'],[ph('1,2 < 1,25 < 1,3',p1('un'),p1('un',2),p1('un',2),p1('un',3))]),
    question('05-question','05b-reponse','C',[ph('Quel est le',n2('Quel'),n2('est'),n2('le')),ph(`bon ordre${NBSP}?`,n2('bon'),n2('ordre'))],[oND14P([6,10],[55,100],[610,1000]),oND14P([610,1000],[6,10],[55,100]),oND14P([55,100],[6,10],[610,1000])],[ph('en millièmes :',p2('En'),p2('millièmes')),ph('550, 600, 610',p2('cinq'),p2('six'),p2('six',2))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-trois')-.3,'Ranger<br>3/10, 28/100,<br>305/1000');
  return { clips,FIN,titre:"Les fromages de l'affineur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
