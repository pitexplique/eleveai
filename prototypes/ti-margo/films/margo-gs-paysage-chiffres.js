/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 04 : « Les lettres de la factrice » (notion « Voir et compter jusqu'à 10 »,
   micro gs_quantite_chiffres), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-chiffres-paysage.json.
   Léa, factrice : une rue, dix maisons, un chiffre sur chaque porte (1 → 10, chacun apparaît quand la voix le dit).
   Q1 : la lettre pour la maison 8 → A (porte rouge « 8 ») ; B bleue « 3 », C verte « 6 ». La voix dit la COULEUR des portes, jamais leurs nombres.
   Le 8 (deux boucles), le 3 (ouvert), le 6 (une boucle en bas) ; le 6 et le 9 (ventre en bas, tête en haut) ; le doigt les trace dans l'air.
   Q2 : la carte pour la maison 7 → C (porte verte « 7 ») ; A rouge « 1 », B bleue « 4 ». Le trait plat du 7, le 1 sans lui.
   Les chiffres sont TRACÉS en traits (pas une police) : le 1 avec son petit trait, le 7 au trait plat, le ventre du 6 en bas,
   la tête du 9 en haut, les deux boucles du 8. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Pendant une question, la carte est à droite : on dessine à GAUCHE (caméra rapprochée).
   ============================================================ */

/* ---- Les chiffres tracés : des traits (points dans une boîte 0,6 × 1, centre (0, 0), y vers le bas), chacun nommé pour l'allumer ---- */
const arcCH=(cx,cy,rx,ry,a0,a1,n=30)=>Array.from({length:n+1},(_,k)=>{ const a=a0+(a1-a0)*k/n; return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]; });
function traitsCH(n){ const P=Math.PI;
  switch(n){
    case 0: return [{nom:'rond',p:arcCH(0,0,.27,.5,-P/2,-P/2-2*P)}];
    case 1: return [{nom:'petit',p:[[-.19,-.28],[.06,-.5]]},{nom:'tige',p:[[.06,-.5],[.06,.5]]}];
    case 2: return [{nom:'haut',p:[...arcCH(0,-.22,.26,.27,P*1.08,P*2.25),[-.27,.5]]},{nom:'bas',p:[[-.27,.5],[.3,.5]]}];
    case 3: return [{nom:'haut',p:arcCH(0,-.25,.23,.25,-2.6,P/2)},{nom:'bas',p:arcCH(0,.25,.27,.25,-P/2,2.6)}];
    case 4: return [{nom:'coin',p:[[.13,-.5],[-.3,.17],[.33,.17]]},{nom:'tige',p:[[.13,-.5],[.13,.5]]}];
    case 5: return [{nom:'ventre',p:[[-.2,-.5],[-.22,0],...arcCH(0,.19,.27,.29,-2.5,2.55)]},{nom:'chapeau',p:[[-.2,-.5],[.28,-.5]]}];
    case 6: return [{nom:'tige',p:arcCH(.22,.2,.48,.69,-1.72,-P)},{nom:'ventre',p:arcCH(0,.22,.26,.27,P,-P,40)}];
    case 7: return [{nom:'plat',p:[[-.28,-.5],[.3,-.5]]},{nom:'descend',p:[[.3,-.5],[-.06,.5]]}];
    case 8: return [{nom:'haut',p:arcCH(0,-.27,.2,.23,P/2,P/2+2*P,36)},{nom:'bas',p:arcCH(0,.23,.26,.27,-P/2,-P/2+2*P,40)}];
    case 9: return traitsCH(6).reverse().map(t=>({nom:t.nom==='ventre'?'tete':'tige',p:t.p.map(([x,y])=>[-x,-y]).reverse()}));
  } return []; }
const lgCH=p=>{ let s=0; for(let i=1;i<p.length;i++) s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]); return s; };
/* Les traits d'un nombre de 1 à 10 (10 = un 1 et un 0 côte à côte), décalés */
function traitsNbCH(n){ if(n!==10) return traitsCH(n).map(t=>({...t,lu:t.nom}));
  return [...traitsCH(1).map(t=>({...t,lu:'un',p:t.p.map(([x,y])=>[x-.34,y])})),...traitsCH(0).map(t=>({...t,lu:'zero',p:t.p.map(([x,y])=>[x+.3,y])}))]; }
/* La part de la longueur faite après les k premiers traits */
function partCH(n,k){ const T=traitsNbCH(n), L=T.reduce((s,t)=>s+lgCH(t.p),0); return T.slice(0,k).reduce((s,t)=>s+lgCH(t.p),0)/L; }
function cheminCH(c,p,reste){ c.beginPath(); c.moveTo(...p[0]); let bout=p[0];
  for(let i=1;i<p.length&&reste>0;i++){ const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
    if(d<=reste){ c.lineTo(...p[i]); bout=p[i]; reste-=d; } else { const v=reste/d; bout=[p[i-1][0]+(p[i][0]-p[i-1][0])*v,p[i-1][1]+(p[i][1]-p[i-1][1])*v]; c.lineTo(...bout); reste=0; } }
  return bout; }
/* Dessine le nombre n (1 → 10) centré sur (x, y), de hauteur h. u (0 → 1) = la part tracée ; lueur = {nom du trait : 0 → 1} ;
   lumineux = un halo doré sous le trait (le doigt qui trace dans l'air). Renvoie le bout du trait (pour y poser le doigt). */
function chiffreCH(c,n,x,y,h,coul,{u=1,z=1,lueur={},ep=.14,lumineux=false,ombre=true,alpha=1}={}){
  if(z<=0||u<=0) return null; const k=Math.min(1.3,z), s=k*h;
  const T=traitsNbCH(n), L=T.reduce((a,t)=>a+lgCH(t.p),0);
  c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  /* les halos des parties allumées (la boucle, le trait plat…) */
  T.forEach(t=>{ const a=lueur[t.lu]||0; if(a<=0) return; c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,a)})`; c.lineWidth=ep*2.3; cheminCH(c,t.p,9); c.stroke(); });
  if(lueur.ouvert>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur.ouvert)})`; c.beginPath(); c.ellipse(-.2,0,.17,.27,0,0,7); c.fill(); }
  const passe=(fn)=>{ let reste=u*L, bout=null; for(const t of T){ if(reste<=0) break; const l=lgCH(t.p); bout=cheminCH(c,t.p,reste); fn(); reste-=l; } return bout; };
  if(lumineux){ c.strokeStyle='rgba(255,212,59,.55)'; c.lineWidth=ep*2.4; passe(()=>c.stroke()); }
  if(ombre){ c.save(); c.translate(.025,.035); c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=ep; passe(()=>c.stroke()); c.restore(); }
  c.strokeStyle=coul; c.lineWidth=ep; const bout=passe(()=>c.stroke());
  c.restore(); return bout?[x+bout[0]*s,y+bout[1]*s]:null; }
/* Le même chiffre en SVG (pour la carte des choix) */
function chiffreSvgCH(n,coul,h=90){ const W=n===10?1.35:.8, T=traitsNbCH(n);
  const lignes=T.map(t=>`<polyline points="${t.p.map(([x,y])=>`${(x+W/2).toFixed(3)},${(y+.6).toFixed(3)}`).join(' ')}" fill="none" stroke="${coul}" stroke-width=".15" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<svg width="${Math.round(h*W/1.2)}" height="${h}" viewBox="0 0 ${W} 1.2" style="vertical-align:middle">${lignes}</svg>`; }
/* Une porte de couleur en SVG, son chiffre sur une plaque blanche (les choix A, B, C) */
function porteSvgCH(coul,n,h=112){ const T=traitsNbCH(n), d=38;
  const lignes=T.map(t=>`<polyline points="${t.p.map(([x,y])=>`${(40+x*d).toFixed(1)},${(38+y*d).toFixed(1)}`).join(' ')}" fill="none" stroke="#212529" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<svg width="${Math.round(h*80/112)}" height="${h}" viewBox="0 0 80 112" style="vertical-align:middle"><rect x="4" y="4" width="72" height="106" rx="10" fill="${coul}" stroke="#343a40" stroke-width="3"/>`+
    `<circle cx="40" cy="38" r="27" fill="#fff" stroke="#343a40" stroke-width="2"/>${lignes}<circle cx="64" cy="76" r="4.5" fill="#ffd43b" stroke="#343a40" stroke-width="1.5"/></svg>`; }

/* ---- Le décor : la rue, les maisons, les portes, Léa la factrice, son vélo, la lettre, le colis, la carte ---- */
function rueCH(c,{yRoute=null,nuages=true}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  if(nuages) for(const [x,y,r] of [[160,70,34],[205,60,42],[250,72,32],[760,90,30],[800,78,40],[842,92,30]]){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  if(yRoute!==null){ c.fillStyle='#ced4da'; c.fillRect(-200,yRoute,1456,22); c.fillStyle='#868e96'; c.fillRect(-200,yRoute+22,1456,86);
    c.strokeStyle='#fff'; c.lineWidth=6; c.setLineDash([46,34]); c.beginPath(); c.moveTo(-40,yRoute+65); c.lineTo(1100,yRoute+65); c.stroke(); c.setLineDash([]);
    c.fillStyle='#ced4da'; c.fillRect(-200,yRoute+108,1456,22); } }
/* Une maison : (x, yBas) = le milieu du bas ; n = le chiffre de sa porte (zn = son zoom d'apparition) */
function maisonCH(c,x,yBas,w,mur,toit,porte,{n=null,zn=0,lueur=0,lueurN={}}={}){ const hm=w*.75;
  c.fillStyle=mur; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.rect(x-w/2,yBas-hm,w,hm); c.fill(); c.stroke();
  c.fillStyle=toit; c.beginPath(); c.moveTo(x-w/2-12,yBas-hm); c.lineTo(x,yBas-hm-w*.4); c.lineTo(x+w/2+12,yBas-hm); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e7f5ff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w*.42,yBas-hm*.82,w*.2,w*.2,4); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w*.32,yBas-hm*.82); c.lineTo(x-w*.32,yBas-hm*.82+w*.2); c.stroke();
  const dw=w*.46, dh=hm*.8, dx=x+w*.1;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(dx-dw/2-12,yBas-dh-12,dw+24,dh+12,14); c.fill(); }
  c.fillStyle=porte; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(dx-dw/2,yBas-dh,dw,dh,[10,10,0,0]); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(dx+dw*.34,yBas-dh*.4,4,0,7); c.fill();
  const pw=dw*.84, ph=dh*.62, py=yBas-dh+6;
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(dx-pw/2,py,pw,ph,8); c.fill(); c.stroke();
  if(n) chiffreCH(c,n,dx,py+ph/2,ph*(n===10?.7:.8),'#212529',{z:zn,lueur:lueurN}); }
/* Une porte en gros plan : (x, yBas) = le milieu du bas ; son chiffre sur une plaque ronde ; la fente pour les lettres */
function porteCH(c,x,yBas,w,h,coul,n,{zn=1,lueur=0,lueurN={},a=1}={}){ c.save(); c.globalAlpha=a;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-18,yBas-h-18,w+36,h+18,24); c.fill(); }
  c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2-10,yBas-h-10,w+20,h+10,[18,18,0,0]); c.fill(); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,[14,14,0,0]); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.42,w*.72,h*.34,6); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w*.22,yBas-h*.56,w*.44,10,4); c.fill();
  c.fillStyle='#ffd43b'; c.strokeStyle='#343a40'; c.lineWidth=2; c.beginPath(); c.arc(x+w*.33,yBas-h*.32,w*.055,0,7); c.fill(); c.stroke();
  const r=w*.4, py=yBas-h+r+w*.1;
  c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(x,py,r,0,7); c.fill(); c.stroke();
  if(n) chiffreCH(c,n,x,py,r*1.36,'#212529',{z:zn,lueur:lueurN});
  c.restore(); return {fente:[x,yBas-h*.56+5]}; }
function enveloppeCH(c,x,y,w,{a=0,alpha=1}={}){ if(alpha<=0) return; const h=w*.64; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.rotate(a);
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,4); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-w/2,-h/2); c.lineTo(0,h*.08); c.lineTo(w/2,-h/2); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(w/2-w*.2,-h/2+w*.05,w*.14,w*.16); c.restore(); }
function carteCH(c,x,y,w,{a=0,alpha=1}={}){ if(alpha<=0) return; const h=w*.68; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.rotate(a);
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,6); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.fillRect(-w*.42,-h*.36,w*.84,h*.5); c.fillStyle='#4dabf7'; c.fillRect(-w*.42,-h*.02,w*.84,h*.16);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(w*.2,-h*.16,w*.09,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(-w*.42,h*.14); c.lineTo(-w*.2,-h*.12); c.lineTo(0,h*.14); c.closePath(); c.fill(); c.restore(); }
function colisCH(c,x,y,w,{a=0}={}){ const h=w*.72; c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,5); c.fill(); c.stroke();
  c.fillStyle='#ffe8a3'; c.fillRect(-w*.07,-h/2,w*.14,h); c.fillRect(-w/2,-h*.08,w,h*.16); c.restore(); }
/* Léa la factrice : veste bleue, bande jaune, sacoche ; tient = 'lettre' | 'colis' | 'carte' dans la main droite levée */
function factriceCH(c,x,yBas,s=1,{bras=0,tient=null}={}){
  personneGS(c,x,yBas,s,{haut:'#1971c2',tablier:false,cheveux:'#5c3b1e',bras});
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#ffd43b'; c.fillRect(-49,-205,98,14);
  c.strokeStyle='#6b3e1e'; c.lineWidth=7; c.beginPath(); c.moveTo(-36,-288); c.lineTo(46,-160); c.stroke();
  c.fillStyle='#8b5a2b'; c.strokeStyle='#5c3b1e'; c.lineWidth=3; c.beginPath(); c.roundRect(22,-182,70,62,10); c.fill(); c.stroke();
  c.fillStyle='#a8703a'; c.beginPath(); c.roundRect(22,-182,70,26,[10,10,4,4]); c.fill(); c.stroke();
  c.fillStyle='#1971c2'; c.beginPath(); c.ellipse(0,-372,48,13,0,0,7); c.fill(); c.beginPath(); c.roundRect(-40,-400,80,30,[14,14,2,2]); c.fill();
  c.fillStyle='#ffd43b'; c.fillRect(-40,-380,80,7);
  c.restore();
  const hx=x+(62+30*bras)*s, hy=yBas+(-190-70*bras)*s;
  if(tient==='lettre') enveloppeCH(c,hx+10*s,hy-20*s,70*s,{a:-.15});
  if(tient==='colis') colisCH(c,hx+8*s,hy-28*s,80*s,{a:-.08});
  if(tient==='carte') carteCH(c,hx+10*s,hy-22*s,72*s,{a:-.15});
  return [hx,hy]; }
function veloCH(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#343a40'; c.lineWidth=7; for(const dx of [-75,75]){ c.beginPath(); c.arc(dx,-46,44,0,7); c.stroke(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=2; for(const dx of [-75,75]) for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.moveTo(dx,-46); c.lineTo(dx+40*Math.cos(a),-46+40*Math.sin(a)); c.stroke(); }
  c.strokeStyle='#fab005'; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-75,-46); c.lineTo(-12,-46); c.lineTo(-30,-122); c.lineTo(-75,-46); c.moveTo(-12,-46); c.lineTo(52,-120); c.lineTo(75,-46); c.moveTo(-30,-122); c.lineTo(52,-120); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.moveTo(-46,-134); c.lineTo(-14,-134); c.moveTo(52,-120); c.lineTo(46,-150); c.lineTo(68,-156); c.stroke(); c.lineCap='butt';
  c.fillStyle='#e3b778'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(62,-142,70,48,6); c.fill(); c.stroke();
  c.restore(); enveloppeCH(c,x+(86)*s,yBas-150*s,40*s,{a:-.2}); enveloppeCH(c,x+(108)*s,yBas-146*s,40*s,{a:.15}); }
/* La main de Léa qui entre par la gauche, une lettre (ou une carte) dans les doigts */
function mainLeaCH(c,x,y,quoi){ c.lineCap='round'; c.strokeStyle='#1971c2'; c.lineWidth=50; c.beginPath(); c.moveTo(-80,y+90); c.lineTo(x-52,y+22); c.stroke();
  c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.moveTo(x-70,y+6); c.lineTo(x-48,y+46); c.stroke(); c.lineCap='butt';
  (quoi==='carte'?carteCH:enveloppeCH)(c,x+30,y-14,120,{a:-.1});
  c.fillStyle='#e0a370'; c.strokeStyle='#a0612b'; c.lineWidth=3; c.beginPath(); c.ellipse(x-22,y+18,30,24,-.4,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(x-2,y-2,9,20,.9,0,7); c.fill(); c.stroke(); }

/* Un chiffre = une ardoise à lui (jamais deux chiffres collés : ils se liraient comme UN nombre, « 83 », « 17 »…) */
function cadreCH(c,x,y,w,h,bord,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(-w/2+6,-h/2+8,w,h,26); c.fill();
  c.fillStyle='#fff'; c.strokeStyle=bord; c.lineWidth=8; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,26); c.fill(); c.stroke(); c.restore(); }
const COUL_CH={rouge:'#e03131',bleue:'#1c7ed6',verte:'#2f9e44'};

FILMS['chiffres']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.715,'01-rue':15.575,'02-question':16.975,'02b-reponse':11.14,'03-six-neuf':12.255,'04-tracer':11.75,
    '05-question':17.2,'05b-reponse':11.53,'06-appris':13.455,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-rue':1.4,'02-question':10.4,'02b-reponse':1.4,'03-six-neuf':1.2,
    '04-tracer':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,rue,q1,r1,sn,tr,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:118px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRue0=m0('rue'), tLea0=m0('Léa'), tFactrice0=m0('factrice'), tLettres0=m0('lettres'), tMaisons0=m0('maisons'), tChiffres0=m0('chiffres');
  const m1=(w,k=1)=>mot('01-rue',w,k), tPorte1=m1('porte'), tChiffre1=m1('chiffre'), tRegarde1=m1('regarde');
  const NB=['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'];
  const dits1=NB.map(w=>w==='un'?m1(w,2):m1(w)), tDixB1=m1('dix',2), tDeuxB1=m1('deux',2), tChiffresB1=m1('chiffres');
  const mq1=(w,k=1)=>mot('02-question',w,k), tLettreQ1=mq1('lettre'), tHuitQ1=mq1('huit'), tDessineQ1=mq1('Dessine'), tPorteQ1=mq1('porte');
  const mr1=(w,k=1)=>mot('02b-reponse',w,k), tA1=mr1('A'), tHuit1=mr1('huit'), tBoucles1=mr1('boucles'), tUne1=mr1("l'une"), tAutre1=mr1("l'autre"),
    tTrois1=mr1('trois'), tOuvert1=mr1('ouvert'), tSix1=mr1('six'), tBoucle1=mr1('boucle'), tBas1=mr1('bas');
  const ms=(w,k=1)=>mot('03-six-neuf',w,k), tColis3=ms('colis'), tSix3=ms('six'), tNeuf3=ms('neuf'), tVentre3=ms('ventre'), tTete3=ms('tête');
  const mt=(w,k=1)=>mot('04-tracer',w,k), tSix4=mt('six'), tDescends4=mt('descends'), tFais4=mt('fais'), tBas4=mt('bas'),
    tNeuf4=mt('neuf'), tFaisB4=mt('fais',2), tHaut4=mt('haut'), tEtB4=mt('et',2), tDescendsB4=mt('descends',2), tEssaie4=mt('Essaie');
  const mq2=(w,k=1)=>mot('05-question',w,k), tCarteQ2=mq2('carte'), tSeptQ2=mq2('sept'), tDessineQ2=mq2('Dessine'), tPorteQ2=mq2('porte');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tSept2=mr2('sept'), tTrait2=mr2('trait'), tHaut2=mr2('haut'), tEt2=mr2('et'), tDescend2=mr2('descend'),
    tUn2=mr2('un',3), tDescendB2=mr2('descend',2), tSans2=mr2('sans');
  const mA=(w,k=1)=>mot('06-appris',w,k), tChiffreA=mA('chiffre'), tFormeA=mA('forme'), tBouclesA=mA('boucles'), tVentreA=mA('ventre'), tDessinerA=mA('dessiner'), tDoigtA=mA('doigt');
  const finTitre=tRue0-.1;

  /* la rue : deux rangées de cinq maisons ; les portes 1 → 5 en haut, 6 → 10 en bas */
  const MURS=['#ffe066','#ffc9c9','#b2f2bb','#d0bfff','#a5d8ff','#ffd8a8','#c3fae8','#fcc2d7','#e9ecef','#ffec99'];
  const TOITS=['#c92a2a','#5f3dc4','#e8590c','#1864ab','#2b8a3e','#a61e4d','#862e9c','#0b7285','#c92a2a','#5c940d'];
  const PORTES=['#1c7ed6','#2f9e44','#e03131','#f08c00','#7048e8','#0c8599','#c2255c','#e8590c','#2f9e44','#1c7ed6'];
  const MX=k=>k%5<3?170+(k%5)*346:343+(k%5-3)*346, MY=k=>k%5<3?346:704;   // cinq maisons par page : trois, puis deux
  const allume=(T,t)=>T>=t&&T<t+1.1?1-(T-t)/1.1:0;

  /* Les trois portes d'une question (caméra rapprochée) : la lettre ou la carte arrive dans les doigts de Léa */
  const PX=[40,308,576], PW=192, PH=458, PB=690;
  function troisPortes(c,T,{nums,tPorte,enR,tBon,bon,quoi,tQuoi}){
    rueCH(c,{nuages:false}); c.fillStyle='#ced4da'; c.fillRect(-200,PB,1456,60);
    const coul=[COUL_CH.rouge,COUL_CH.bleue,COUL_CH.verte];
    PX.forEach((x,i)=>{ if(T<tPorte) return; porteCH(c,x,PB,PW,PH,coul[i],nums[i],{zn:zoom(T,tPorte,.35),lueur:enR&&T>=tBon&&i===bon?1:0,a:enR&&T>=tBon&&i!==bon?.55:1}); });
    if(T>=tQuoi&&!enR) mainLeaCH(c,250,92,quoi);
    if(enR){ const u=douxE(entreE(T,tBon,tBon+1.1)), fx=PX[bon], fy=PB-PH*.56+5;
      const [x,y]=sautE([280,78],[fx,fy],u,30); if(u<1) (quoi==='carte'?carteCH:enveloppeCH)(c,x,y,120*(1-.55*u),{a:-.1*(1-u)}); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : une porte et son 8 ; le 6 et le 9 ; un doigt qui trace un 7 — sans texte */
      rueCH(c,{nuages:false}); c.fillStyle='#ced4da'; c.fillRect(-200,670,1456,60);
      if(T<tFormeA-.7) porteCH(c,528,670,270,590,COUL_CH.rouge,8,{zn:1,lueur:T>=tChiffreA?.8:0});
      else if(T<tDessinerA-.5){ const z=Math.min(1.06,zoom(T,tFormeA-.7,.4));
        cadreCH(c,290,360,380,540,'#e8590c',{z}); cadreCH(c,766,360,380,540,'#7048e8',{z});
        chiffreCH(c,6,290,360,400,'#e8590c',{z,lueur:T>=tBouclesA?{ventre:T>=tVentreA?1:.6}:{}});
        chiffreCH(c,9,766,360,400,'#7048e8',{z,lueur:T>=tBouclesA&&T<tVentreA?{tete:.6}:{}}); }
      else { const u=entreE(T,tDessinerA,tDoigtA+.9); cadreCH(c,528,350,460,590,'#2f9e44',{z:Math.min(1.06,zoom(T,tDessinerA-.5,.3))});
        const b=chiffreCH(c,7,528,350,430,'#2f9e44',{u:Math.max(.01,u),lumineux:true}); if(b&&u<1) mainToucheGS(c,b[0],b[1],1.5); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=tr){ /* 04 : le doigt trace un grand 6, puis un grand 9, dans l'air */
      rueCH(c,{nuages:false});
      const f6=partCH(6,1), f9=partCH(9,1);
      const u6=T<tDescends4+.6?f6*entreE(T,tSix4,tDescends4+.6):f6+(1-f6)*entreE(T,tFais4,tBas4+.8);
      const u9=T<tEtB4?f9*entreE(T,tFaisB4,tHaut4+.35):f9+(1-f9)*entreE(T,tEtB4,tDescendsB4+.9);
      const ess=T>=tEssaie4?.55+.45*Math.sin((T-tEssaie4)*5):0;
      cadreCH(c,235,362,430,630,'#e8590c',{z:Math.min(1.03,zoom(T,tr+.1,.3))}); cadreCH(c,821,362,430,630,'#7048e8',{z:Math.min(1.03,zoom(T,tr+.1,.3))});
      const b6=chiffreCH(c,6,235,362,490,'#e8590c',{u:Math.max(u6,T>=tSix4?.004:0),lumineux:true,lueur:{ventre:ess||(T>=mt('ventre')&&T<tNeuf4?.6:0)}});
      const b9=T>=tNeuf4?chiffreCH(c,9,821,362,490,'#7048e8',{u:Math.max(u9,.004),lumineux:true,lueur:{tete:ess||(T>=mt('tête')&&T<tEtB4?.6:0)}}):null;
      if(b6&&u6<1&&T<tNeuf4) mainToucheGS(c,b6[0],b6[1],1.35);
      if(b9&&u9<1) mainToucheGS(c,b9[0],b9[1],1.35);
      tab.maj(); return; }
    if(T>=sn){ /* 03 : le colis pour la maison 6 ; le 6 et le 9 se ressemblent */
      rueCH(c); c.fillStyle='#ced4da'; c.fillRect(-200,680,1456,60);
      factriceCH(c,900,700,1.3,{bras:T>=tColis3?.55:0,tient:T>=tColis3?'colis':null});
      porteCH(c,60,690,250,580,'#1c7ed6',6,{zn:zoom(T,tSix3,.4),lueurN:{ventre:T>=tVentre3?1:0}});
      porteCH(c,410,690,250,580,'#f08c00',9,{zn:zoom(T,tNeuf3,.4),lueurN:{tete:T>=tTete3?1:0}});
      tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=rue){ /* 01 : sur chaque porte, un chiffre ; il apparaît quand la voix le dit */
      rueCH(c); c.fillStyle='#ced4da'; c.fillRect(-200,340,1456,16); c.fillRect(-200,698,1456,40);
      const n=nbDitGS(T,dits1);
      const v=douxE(entreE(T,dits1[5]-.75,dits1[5]-.15));
      for(let k=0;k<10;k++){ const dx=1100*((k<5?0:1)-v); if(Math.abs(dx)>=1099) continue; const t=dits1[k], dix=k===9&&T>=tDixB1;
        maisonCH(c,MX(k)+dx,MY(k),284,MURS[k],TOITS[k],PORTES[k],{n:T>=t?k+1:null,zn:zoom(T,t,.5),lueur:allume(T,t)||(dix?1:0),
          lueurN:dix?{un:T>=tDeuxB1?1:0,zero:T>=tDeuxB1+.45?1:0}:{}}); }
      if(T>=tDixB1){ const z=zoom(T,tDixB1,.4); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4;
        c.beginPath(); c.roundRect(528-210,180,420,360,32); c.fill(); c.stroke();
        chiffreCH(c,10,528,360,250,'#1c7ed6',{z,lueur:{un:T>=tDeuxB1?1:0,zero:T>=tDeuxB1+.45?1:0}}); }
      tab.maj(); return; }
    /* l'accroche : la rue, Léa la factrice et son vélo jaune */
    c.save();
    rueCH(c); c.fillStyle='#ced4da'; c.fillRect(-200,430,1456,400);
    [0,1,2].forEach(k=>maisonCH(c,72+k*310,430,262,MURS[k],TOITS[k],PORTES[k],{lueur:T>=tMaisons0&&T<tMaisons0+1.2?.8:0}));
    if(T>=tLea0){ veloCH(c,330,692,1.5); factriceCH(c,930,705,1.4,{bras:T>=tLettres0?.55:(T>=tFactrice0&&T<tFactrice0+1.4?.3:0),tient:T>=tLettres0?'lettre':null}); }
    c.restore(); tab.maj();
  }

  /* Q1 (caméra rapprochée) : la lettre pour la maison 8 ; A rouge 8, B bleue 3, C verte 6. Réponse : le 8 (deux boucles), le 3 (ouvert), le 6 (une boucle en bas) */
  function question1(c,T){ const enR=T>=r1;
    if(!enR||T<tHuit1-.05){ troisPortes(c,T,{nums:[8,3,6],tPorte:Math.min(tPorteQ1,q1+.4),enR,tBon:tA1,bon:0,quoi:'lettre',tQuoi:tLettreQ1}); return; }
    rueCH(c,{nuages:false}); c.fillStyle='#ced4da'; c.fillRect(-200,680,1456,60);
    /* un seul chiffre à la fois, sur son ardoise (côte à côte, « 8 3 6 » se lirait comme un nombre) */
    const [n,coul,t0,lu]=T>=tSix1?[6,COUL_CH.verte,tSix1,{ventre:T>=tBoucle1?1:0}]:T>=tTrois1?[3,COUL_CH.bleue,tTrois1,{ouvert:T>=tOuvert1?1:0}]
      :[8,COUL_CH.rouge,tHuit1,{haut:T>=tBoucles1?(T>=tAutre1?.5:1):0,bas:T>=tBoucles1?(T>=tUne1&&T<tAutre1?.5:1):0}];
    const z=zoom(T,t0,.25); const zb=Math.min(1.04,z); cadreCH(c,308,360,470,620,coul,{z:zb}); chiffreCH(c,n,308,360,450,coul,{z:zb,lueur:lu});
  }
  /* Q2 (caméra rapprochée) : la carte pour la maison 7 ; A rouge 1, B bleue 4, C verte 7. Réponse : le doigt trace le 7 ; puis le 1, sans le trait plat */
  function question2(c,T){ const enR=T>=r2;
    if(!enR||T<tSept2-.05){ troisPortes(c,T,{nums:[1,4,7],tPorte:Math.min(tPorteQ2,q2+.4),enR,tBon:tC2,bon:2,quoi:'carte',tQuoi:tCarteQ2}); return; }
    rueCH(c,{nuages:false}); c.fillStyle='#ced4da'; c.fillRect(-200,680,1456,60);
    const f7=partCH(7,1), u7=T<tEt2?f7*entreE(T,tTrait2,tHaut2+.3):f7+(1-f7)*entreE(T,tEt2,tDescend2+.5);
    /* un seul chiffre à la fois, sur son ardoise : le 7, puis le 1 (côte à côte, « 1 7 » se lirait dix-sept) */
    if(T<tUn2){ cadreCH(c,308,360,470,620,COUL_CH.verte);
      chiffreCH(c,7,308,360,450,COUL_CH.verte,{u:1,alpha:.18,ombre:false});
      const b7=chiffreCH(c,7,308,360,450,COUL_CH.verte,{u:Math.max(.004,u7),lumineux:u7<1,lueur:{plat:T>=tTrait2&&u7>=f7?1:0}});
      if(b7&&u7<1&&T>=tTrait2-.3) mainToucheGS(c,b7[0],b7[1],1.5); }
    else { const f1=partCH(1,1), u1=f1+(1-f1)*entreE(T,tUn2+.3,tDescendB2+.5), z=zoom(T,tUn2,.3);
      cadreCH(c,308,360,470,620,COUL_CH.rouge,{z:Math.min(1.04,z)});
      const b1=chiffreCH(c,1,308,360,450,COUL_CH.rouge,{u:Math.max(f1,u1),z:Math.min(1.04,z),lueur:{tige:T>=tDescendB2&&T<tSans2?.7:0}});
      if(b1&&u1<1) mainToucheGS(c,b1[0],b1[1],1.5); }
  }

  const tqa=(w,k=1)=>mot('02-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'02-question',rc:'02b-reponse',finR:fin('02b-reponse')+.8,cpt:fin('02-question')+.1,rebours:10,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('✉️ 🏠 ?',[tLettreQ1,tHuitQ1,tHuitQ1])],pause:[phraseE('☝️',[tDessineQ1])],
      choix:[[porteSvgCH(COUL_CH.rouge,8),tqa('A',2),tqa('rouge')],[porteSvgCH(COUL_CH.bleue,3),tqa('B'),tqa('bleue')],[porteSvgCH(COUL_CH.verte,6),tqa('C'),tqa('verte')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('✉️ 8',[tHuit1,tHuit1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:10,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('💌 🏠 ?',[tCarteQ2,tSeptQ2,tSeptQ2])],pause:[phraseE('☝️',[tDessineQ2])],
      choix:[[porteSvgCH(COUL_CH.rouge,1),tqb('A',2),tqb('rouge')],[porteSvgCH(COUL_CH.bleue,4),tqb('B'),tqb('bleue')],[porteSvgCH(COUL_CH.verte,7),tqb('C'),tqb('verte')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('💌 7',[tSept2,tSept2])],suite:[] }
  ];

  miniPaysageE(outils,tVentre3+1.5,`Le 6<br>ou le 9${NBSP}?<div style="margin-top:14px;display:flex;justify-content:center;gap:120px"><span style="border:6px solid #1c7ed6;border-radius:24px;padding:8px 18px">${chiffreSvgCH(6,'#1c7ed6',150)}</span><span style="border:6px solid #f08c00;border-radius:24px;padding:8px 18px">${chiffreSvgCH(9,'#f08c00',150)}</span></div>`);
  return { clips,FIN,titre:'Les lettres de la factrice',ceinture:0,finTitre,groupes:[],finClip:'07-abonne',
    cuts:[finTitre,rue,q1,r1,sn,tr,q2,r2,ap,f],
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

      /* pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ */
      if((T>=q1&&T<sn||T>=q2&&T<ap)&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; }
      else scene.cacherOmbre=false;

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
